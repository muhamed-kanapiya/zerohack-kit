// POST /api/ask  { "prompt": "..." }  ->  { text, provider, demo }
// Works in the Vite dev server, in server/index.js and as a Vercel function (api/ask.js).
import { askDetailed } from './ai.js';

// Change this to fit your project. It's what makes your app "yours".
const SYSTEM = 'You are a helpful assistant inside a hackathon project. Answer clearly and briefly.';

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body; // Vercel already parsed it
  let raw = '';
  for await (const chunk of req) raw += chunk;
  try { return JSON.parse(raw || '{}'); } catch { return {}; }
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ error: 'Use POST' }));
  }
  const { prompt } = await readBody(req);
  if (!prompt || typeof prompt !== 'string' || prompt.length > 4000) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ error: 'Send { "prompt": "..." } up to 4000 characters' }));
  }
  try {
    const r = await askDetailed(prompt, { system: SYSTEM });
    res.end(JSON.stringify({ text: r.text, provider: r.provider, demo: r.demo }));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ error: 'AI is not available right now. Try again.' }));
  }
}
