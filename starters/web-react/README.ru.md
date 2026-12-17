# web-react — стартер веб-приложения с ИИ

[English](README.md)

Приложение на React + Vite с экраном ИИ, подключённое к бесплатному ИИ-слою ZeroHack Kit. Запуск одной командой, деплой в один клик.

```
starters/web-react/
├─ src/App.jsx        ← интерфейс. Начни отсюда: название, примеры запросов
├─ server/handler.js  ← POST /api/ask. Меняй SYSTEM, чтобы настроить ИИ
├─ server/ai.js       ← копия ai/js/ai.js (бесплатные провайдеры, фолбэк, demo mode)
├─ demo/answers.json  ← запасные ответы для демо
├─ api/ask.js         ← тот же эндпоинт как функция Vercel
└─ server/index.js    ← продакшен-сервер для любого Node-хостинга
```

## Запуск

```bash
cd starters/web-react
npm install
cp .env.example .env        # Windows: copy .env.example .env  — добавь один бесплатный ключ
npm run check               # какие провайдеры работают
npm run dev                 # открой http://localhost:5173
```

Ключа пока нет? Поставь `AI_DEMO=1` в `.env`, и приложение будет отвечать из `demo/answers.json`.

## Сделай своим

1. В `src/App.jsx` поменяй `PROJECT`: название, питч, примеры запросов.
2. В `server/handler.js` поменяй `SYSTEM`: роль ИИ, тон и формат ответа.
3. В `src/styles.css` поменяй `--accent` на свой цвет.
4. Нужны структурированные данные? Используй `askJSON()` из `server/ai.js` в обработчике.

## Бесплатный деплой

**Vercel (рекомендую):** пуш в GitHub → [vercel.com/new](https://vercel.com/new) → импорт репо → **Root Directory** = `starters/web-react` (или папка твоего проекта) → ключи в **Environment Variables** → Deploy. Папка `/api` сама станет serverless-функцией.

**Любой Node-хостинг** (Render, Railway, ноутбук + туннель): `npm run build && npm start`.

Ключи живут только на сервере, браузер их не видит.
