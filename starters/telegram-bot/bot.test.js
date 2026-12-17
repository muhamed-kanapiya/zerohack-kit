// Run: npm test   (no internet: fake Telegram server + demo mode)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

const sent = [];
const server = http.createServer((req, res) => {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    const method = req.url.split('/').pop();
    const data = body ? JSON.parse(body) : {};
    let result = true;
    if (method === 'getMe') result = { username: 'test_bot' };
    if (method === 'getUpdates') result = data.offset ? [] : [
      { update_id: 1, message: { chat: { id: 42 }, text: '/start' } },
      { update_id: 2, message: { chat: { id: 42 }, text: 'what is an MVP?' } },
    ];
    if (method === 'sendMessage') sent.push(data);
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: true, result }));
  });
});
await new Promise((r) => server.listen(0, r));
process.env.TELEGRAM_API = `http://127.0.0.1:${server.address().port}`;
process.env.TELEGRAM_BOT_TOKEN = 'test';
process.env.AI_DEMO = '1';
const { poll } = await import('./bot.js');

test('answers /start and a question', async () => {
  await poll({ once: true });
  assert.equal(sent.length, 2);
  assert.match(sent[0].text, /AI bot/);
  assert.match(sent[1].text, /smallest version/);
  server.close();
});
