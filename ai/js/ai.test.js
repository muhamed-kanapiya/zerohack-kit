// Run: node --test ai/js/   (no network, fetch is mocked)
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';

const KEYS = ['GEMINI_API_KEY', 'GROQ_API_KEY', 'OPENROUTER_API_KEY', 'GITHUB_TOKEN', 'OLLAMA_ENABLED', 'AI_DEMO', 'AI_PROVIDERS'];
process.env.AI_CACHE_FILE = path.join(os.tmpdir(), `zh-cache-${process.pid}.json`);
const { askDetailed, askJSON } = await import('./ai.js');

const ok = (text) => ({ ok: true, json: async () => ({ choices: [{ message: { content: text } }] }) });
const fail = (status) => ({ ok: false, status, text: async () => 'rate limited' });

beforeEach(() => { for (const k of KEYS) delete process.env[k]; });

test('falls back to the next provider when one fails', async () => {
  process.env.GEMINI_API_KEY = 'a';
  process.env.GROQ_API_KEY = 'b';
  const calls = [];
  globalThis.fetch = async (url) => { calls.push(url); return url.includes('googleapis') ? fail(429) : ok('hello from groq'); };
  const r = await askDetailed('fallback test', { cache: false });
  assert.equal(r.provider, 'groq');
  assert.equal(r.text, 'hello from groq');
  assert.equal(calls.length, 2);
  assert.match(r.errors[0], /gemini HTTP 429/);
});

test('skips providers without keys', async () => {
  process.env.OPENROUTER_API_KEY = 'c';
  const calls = [];
  globalThis.fetch = async (url) => { calls.push(url); return ok('hi'); };
  const r = await askDetailed('skip test', { cache: false });
  assert.equal(r.provider, 'openrouter');
  assert.equal(calls.length, 1);
});

test('uses demo answers when everything fails', async () => {
  process.env.GROQ_API_KEY = 'b';
  globalThis.fetch = async () => fail(500);
  const r = await askDetailed('give me a hackathon idea', { cache: false });
  assert.equal(r.demo, true);
  assert.match(r.text, /CleanMap/);
});

test('demo mode works with no keys at all', async () => {
  process.env.AI_DEMO = '1';
  const r = await askDetailed('what is an MVP?');
  assert.equal(r.provider, 'demo');
  assert.match(r.text, /smallest version/);
});

test('caches answers', async () => {
  process.env.GROQ_API_KEY = 'b';
  let n = 0;
  globalThis.fetch = async () => { n++; return ok('cached answer'); };
  await askDetailed('cache test unique prompt');
  const r = await askDetailed('cache test unique prompt');
  assert.equal(n, 1);
  assert.equal(r.cached, true);
});

test('askJSON parses JSON even inside extra text', async () => {
  process.env.GROQ_API_KEY = 'b';
  globalThis.fetch = async () => ok('Sure! {"ideas":[{"title":"X"}]} Hope it helps');
  const j = await askJSON('json test', { cache: false });
  assert.deepEqual(j, { ideas: [{ title: 'X' }] });
});
