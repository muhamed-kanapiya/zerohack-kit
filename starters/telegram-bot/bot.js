// ZeroHack Kit: Telegram bot starter. Zero dependencies, Node 18+.
//   1. Get a token from @BotFather, put it in .env as TELEGRAM_BOT_TOKEN
//   2. npm start
import { askDetailed } from './server/ai.js';

// ---- make it yours ----
const BOT = {
  name: 'My Hackathon Bot',
  system: 'You are a friendly assistant inside a Telegram bot built at a hackathon. Answer briefly, use simple language.',
  start: 'Hi! I am an AI bot built with ZeroHack Kit. Ask me anything.',
  help: 'Just send a message. Commands: /start, /help, /reset',
};
const HISTORY = 6; // how many past messages per chat the AI remembers
// ------------------------

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const API_BASE = process.env.TELEGRAM_API || 'https://api.telegram.org';
if (!TOKEN) {
  console.error('Missing TELEGRAM_BOT_TOKEN. Get one from @BotFather and put it in .env');
  process.exit(1);
}
const api = async (method, body) => {
  const res = await fetch(`${API_BASE}/bot${TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(`${method}: ${data.description}`);
  return data.result;
};

const memory = new Map(); // chatId -> [{role, content}]

export async function handle(msg) {
  const chatId = msg.chat.id;
  const text = (msg.text || '').trim();
  if (!text) return api('sendMessage', { chat_id: chatId, text: 'I can read text messages for now.' });
  if (text === '/start') { memory.delete(chatId); return api('sendMessage', { chat_id: chatId, text: BOT.start }); }
  if (text === '/help') return api('sendMessage', { chat_id: chatId, text: BOT.help });
  if (text === '/reset') { memory.delete(chatId); return api('sendMessage', { chat_id: chatId, text: 'Memory cleared.' }); }

  api('sendChatAction', { chat_id: chatId, action: 'typing' }).catch(() => {});
  const history = memory.get(chatId) ?? [];
  const messages = [{ role: 'system', content: BOT.system }, ...history, { role: 'user', content: text }];
  const r = await askDetailed(messages, { cache: false });
  memory.set(chatId, [...history, { role: 'user', content: text }, { role: 'assistant', content: r.text }].slice(-HISTORY));

  // Telegram limit is 4096 characters per message
  for (let i = 0; i < r.text.length; i += 4000) {
    await api('sendMessage', { chat_id: chatId, text: r.text.slice(i, i + 4000) });
  }
  return r;
}

export async function poll({ once = false } = {}) {
  let offset = 0;
  const me = await api('getMe');
  console.log(`@${me.username} is running. Press Ctrl+C to stop.`);
  do {
    try {
      const updates = await api('getUpdates', { offset, timeout: once ? 0 : 30 });
      for (const u of updates) {
        offset = u.update_id + 1;
        if (u.message) await handle(u.message).catch((e) => console.error('[bot]', e.message));
      }
    } catch (e) {
      console.error('[bot]', e.message);
      await new Promise((r) => setTimeout(r, 3000));
    }
  } while (!once);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) poll();
