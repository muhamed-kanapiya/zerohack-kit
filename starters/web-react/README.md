# web-react — AI web app starter

[Русский](README.ru.md)

React + Vite app with an AI screen, wired to the ZeroHack Kit free AI layer. One command to run, one click to deploy.

```
starters/web-react/
├─ src/App.jsx        ← your UI. Start here: rename the project, change examples
├─ server/handler.js  ← POST /api/ask. Change SYSTEM to shape the AI
├─ server/ai.js       ← copy of ai/js/ai.js (free providers + fallback + demo mode)
├─ demo/answers.json  ← backup answers for the demo
├─ api/ask.js         ← the same endpoint as a Vercel function
└─ server/index.js    ← production server for any Node host
```

## Run it

```bash
cd starters/web-react
npm install
cp .env.example .env        # Windows: copy .env.example .env  — add one free key
npm run check               # see which AI providers work
npm run dev                 # open http://localhost:5173
```

No key yet? Set `AI_DEMO=1` in `.env` and the app answers from `demo/answers.json`.

## Make it yours

1. Edit `PROJECT` in `src/App.jsx`: name, pitch, example prompts.
2. Edit `SYSTEM` in `server/handler.js`: tell the AI its role, tone and output format.
3. Change `--accent` in `src/styles.css` to your brand color.
4. Need structured data? Use `askJSON()` from `server/ai.js` in the handler.

## Deploy for free

**Vercel (recommended):** push to GitHub → [vercel.com/new](https://vercel.com/new) → import the repo → set **Root Directory** to `starters/web-react` (or your project folder) → add your keys in **Environment Variables** → Deploy. The `/api` folder becomes a serverless function automatically.

**Any Node host** (Render, Railway, your laptop + a tunnel): `npm run build && npm start`.

Keys live only on the server. The browser never sees them.
