# starters/ — готовые шаблоны проектов

[English](README.md)

Выбери шаблон, скопируй папку, переименуй и строй. Все шаблоны работают только на бесплатных тарифах и уже подключены к [бесплатному ИИ-слою](../ai/) с фолбэком и demo mode.

| Шаблон | Для чего | Стек | Бесплатный деплой |
| --- | --- | --- | --- |
| [`web-react`](web-react/) | Веб-приложения с экраном ИИ | React + Vite, Node API | Vercel |
| [`telegram-bot`](telegram-bot/) | Боты, ассистенты, быстрые MVP для телефона | Node, без зависимостей | Ноутбук / любой Node-хостинг |
| [`python-streamlit`](python-streamlit/) | Данные, ML, «ИИ-ассистент для X» | Python + Streamlit | Streamlit Community Cloud |
| [`landing`](landing/) | Лендинг для любого проекта | Один HTML-файл | GitHub Pages, Netlify Drop |

## Начать проект

```bash
git clone https://github.com/muhamed-kanapiya/zerohack-kit
cp -r zerohack-kit/starters/web-react my-project     # Windows: xcopy /E /I zerohack-kit\starters\web-react my-project
cd my-project
```

Дальше — по README шаблона. Каждый запускается вообще без ключа ИИ в demo mode (`AI_DEMO=1`), так что можно сразу делать интерфейс.

`server/ai.js` и `ai.py` внутри шаблонов — копии [`ai/`](../ai/). Если обновил основной модуль, скопируй файл заново.

Нужен другой шаблон (Next.js, Vue, Flutter, Discord-бот)? Открой issue или пришли PR.
