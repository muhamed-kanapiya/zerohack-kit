# telegram-bot — AI Telegram bot starter

[Русский](README.ru.md)

A Telegram bot that answers with free AI and remembers the last few messages. Zero dependencies, Node 18+.

## Run it

1. Open [@BotFather](https://t.me/BotFather) in Telegram → `/newbot` → copy the token.
2. Set up:
   ```bash
   cd starters/telegram-bot
   cp .env.example .env      # Windows: copy .env.example .env
   # paste TELEGRAM_BOT_TOKEN and at least one free AI key
   npm start
   ```
3. Open your bot in Telegram and say hi.

No AI key yet? Set `AI_DEMO=1` and the bot answers from `demo/answers.json`.

## Make it yours

Edit the `BOT` object at the top of `bot.js`:

- `system` — the bot's role and tone. This is the most important line.
- `start` / `help` — texts for `/start` and `/help`.
- `HISTORY` — how many past messages the AI remembers per chat.

Ideas: add commands (`/quiz`, `/translate`), buttons with `reply_markup`, or `askJSON()` from `server/ai.js` for structured answers.

## Where to run it

The bot uses long polling, so it works from any computer with internet, no public URL needed.

- **During the hackathon:** run it on your laptop. It's the simplest option.
- **After:** any service that can run a Node process 24/7. Free plans change often, so check current limits.

## Test

```bash
npm test   # fake Telegram server, no internet needed
```
