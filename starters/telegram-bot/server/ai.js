// ZeroHack Kit: free AI layer for hackathons.
// Zero dependencies. Node 18+ (uses global fetch).
//
//   import { ask } from './ai.js';
//   const text = await ask('Give me 3 hackathon ideas about clean cities');
//
// Tries free providers in order, skips the ones without a key,
// moves on when one fails or hits a limit, caches answers,
// and falls back to demo answers so your demo never dies on stage.
//
// SECURITY: run this on a server or in a serverless function.
// Never ship API keys inside frontend code.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

// Load .env from the current folder, then from ai/ (Node 20.12+).
for (const p of [path.resolve('.env'), path.join(HERE, '..', '.env')]) {
  try { if (fs.existsSync(p)) process.loadEnvFile?.(p); } catch { /* ignore */ }
}

const env = (k, d) => process.env[k] || d;

// Every provider below speaks the OpenAI-compatible chat API.
// Model names change often: override them in .env without touching code.
export const PROVIDERS = {
  gemini: {
    url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    key: () => env('GEMINI_API_KEY'),
    model: () => env('GEMINI_MODEL', 'gemini-flash-latest'),
  },
  groq: {
    url: 'https://api.groq.com/openai/v1/chat/completions',
    key: () => env('GROQ_API_KEY'),
    model: () => env('GROQ_MODEL', 'openai/gpt-oss-120b'),
  },
  openrouter: {
    url: 'https://openrouter.ai/api/v1/chat/completions',
    key: () => env('OPENROUTER_API_KEY'),
    model: () => env('OPENROUTER_MODEL', 'openrouter/free'),
  },
  github: {
    url: 'https://models.github.ai/inference/chat/completions',
    key: () => env('GITHUB_TOKEN'),
    model: () => env('GITHUB_MODEL', 'openai/gpt-4.1-mini'),
  },
  ollama: {
    url: () => `${env('OLLAMA_URL', 'http://localhost:11434')}/v1/chat/completions`,
    key: () => (env('OLLAMA_ENABLED') === '1' ? 'ollama' : ''),
    model: () => env('OLLAMA_MODEL', 'llama3.2'),
  },
};

const DEFAULT_ORDER = ['gemini', 'groq', 'openrouter', 'github', 'ollama'];
const order = () =>
  (env('AI_PROVIDERS') ? env('AI_PROVIDERS').split(',').map((s) => s.trim()) : DEFAULT_ORDER)
    .filter((name) => PROVIDERS[name]);

// ---------- cache ----------
const CACHE_FILE = env('AI_CACHE_FILE', path.resolve('.ai-cache.json'));
let cache = null;
function loadCache() {
  if (cache) return cache;
  try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')); } catch { cache = {}; }
  return cache;
}
function saveCache() {
  try { fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2)); } catch { /* read-only FS is fine */ }
}
const cacheKey = (messages, opts) => JSON.stringify([messages, opts.json ?? false, opts.temperature ?? null]);

// ---------- demo mode ----------
function demoAnswer(prompt) {
  const file = env('AI_DEMO_FILE', path.join(HERE, '..', 'demo', 'answers.json'));
  let data = { answers: [], fallback: 'Demo mode: the AI is offline right now, this is a sample answer.' };
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* use default */ }
  const p = prompt.toLowerCase();
  const hit = data.answers.find((a) => a.match.some((m) => p.includes(m.toLowerCase())));
  const ans = hit ? hit.answer : data.fallback;
  return typeof ans === 'string' ? ans : JSON.stringify(ans);
}

// ---------- core ----------
async function callProvider(name, messages, opts) {
  const pr = PROVIDERS[name];
  const url = typeof pr.url === 'function' ? pr.url() : pr.url;
  const body = { model: pr.model(), messages };
  if (opts.temperature != null) body.temperature = opts.temperature;
  if (opts.json) body.response_format = { type: 'json_object' };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? Number(env('AI_TIMEOUT_MS', 30000)));
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${pr.key()}` },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const detail = (await res.text().catch(() => '')).slice(0, 200);
      throw new Error(`${name} HTTP ${res.status} ${detail}`);
    }
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    if (!text) throw new Error(`${name} returned an empty answer`);
    return text;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Ask the AI and get back details.
 * @param {string|Array} input  A prompt string, or OpenAI-style messages array.
 * @param {object} [opts]
 * @param {string}  [opts.system]       System prompt.
 * @param {boolean} [opts.json]         Ask for a JSON object (parsed into `json`).
 * @param {number}  [opts.temperature]
 * @param {string[]}[opts.providers]    Override provider order for this call.
 * @param {boolean} [opts.cache=true]   Use the answer cache.
 * @param {boolean} [opts.demo]         Force demo mode for this call.
 * @returns {Promise<{text:string, provider:string, cached:boolean, demo:boolean, json?:any, errors:string[]}>}
 */
export async function askDetailed(input, opts = {}) {
  const messages = Array.isArray(input)
    ? input
    : [...(opts.system ? [{ role: 'system', content: opts.system }] : []), { role: 'user', content: String(input) }];
  const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.content ?? '';
  const finish = (r) => (opts.json ? { ...r, json: safeJson(r.text) } : r);

  if (opts.demo || env('AI_DEMO') === '1') {
    return finish({ text: demoAnswer(lastUser), provider: 'demo', cached: false, demo: true, errors: [] });
  }

  const useCache = opts.cache !== false && env('AI_CACHE') !== '0';
  const key = cacheKey(messages, opts);
  if (useCache && loadCache()[key]) {
    return finish({ ...loadCache()[key], cached: true, demo: false, errors: [] });
  }

  const errors = [];
  const names = (opts.providers ?? order()).filter((n) => PROVIDERS[n]?.key());
  if (names.length === 0) errors.push('No API keys found. See ai/README.md to get free keys in 5 minutes.');

  for (const name of names) {
    try {
      const text = await callProvider(name, messages, opts);
      if (useCache) { loadCache()[key] = { text, provider: name }; saveCache(); }
      return finish({ text, provider: name, cached: false, demo: false, errors });
    } catch (e) {
      errors.push(e.name === 'AbortError' ? `${name} timed out` : e.message);
      if (env('AI_DEBUG') === '1') console.warn(`[ai] ${errors.at(-1)}`);
    }
  }

  if (env('AI_DEMO_FALLBACK', '1') === '1') {
    return finish({ text: demoAnswer(lastUser), provider: 'demo', cached: false, demo: true, errors });
  }
  throw new Error(`All AI providers failed:\n- ${errors.join('\n- ')}`);
}

/** Ask the AI and get back just the text. */
export async function ask(input, opts = {}) {
  return (await askDetailed(input, opts)).text;
}

/** Ask for JSON and get back a parsed object (or null). */
export async function askJSON(input, opts = {}) {
  return (await askDetailed(input, { ...opts, json: true })).json;
}

function safeJson(text) {
  try { return JSON.parse(text); } catch { /* try to cut a JSON block out of the text */ }
  const m = text.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
  try { return m ? JSON.parse(m[0]) : null; } catch { return null; }
}
