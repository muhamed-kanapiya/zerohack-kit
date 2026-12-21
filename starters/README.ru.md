# starters/ — готовые шаблоны проектов

[English](README.md)

Выбери шаблон, скопируй папку, переименуй и строй. Все шаблоны работают только на бесплатных тарифах и уже подключены к [бесплатному ИИ-слою](../ai/) с фолбэком и demo mode.

| Шаблон | Для чего | Стек | Бесплатный деплой |
| --- | --- | --- | --- |
| [`web-react`](web-react/) | Веб-приложения с экраном ИИ | React + Vite, Node API | Vercel |
| [`telegram-bot`](telegram-bot/) | Боты, ассистенты, быстрые MVP для телефона | Node, без зависимостей | Ноутбук / любой Node-хостинг |
| [`python-streamlit`](python-streamlit/) | Данные, ML, «ИИ-ассистент для X» | Python + Streamlit | Streamlit Community Cloud |
| [`landing`](landing/) | Лендинг для любого проекта | Один HTML-файл | GitHub Pages, Netlify Drop |

## Старт в один клик

**Одна команда** (Node 18+, ничего ставить заранее не нужно):

```bash
npx github:muhamed-kanapiya/zerohack-kit my-app
```

Спросит, что ты хочешь сделать, и скачает только этот шаблон. Можно сразу указать: `--template web-react | telegram-bot | python-streamlit | landing`.

**Вообще без терминала:**

| Шаблон | Открыть в браузере | Бесплатный деплой |
| --- | --- | --- |
| `web-react` | [![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/muhamed-kanapiya/zerohack-kit/tree/main/starters/web-react) | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmuhamed-kanapiya%2Fzerohack-kit%2Ftree%2Fmain%2Fstarters%2Fweb-react&project-name=my-hackathon-app&repository-name=my-hackathon-app) |
| `landing` | [![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/muhamed-kanapiya/zerohack-kit/tree/main/starters/landing) | Netlify Drop / GitHub Pages |
| любой | [![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/muhamed-kanapiya/zerohack-kit) (60 бесплатных часов в месяц) | — |

После деплоя на Vercel добавь один бесплатный ключ ИИ в **Settings → Environment Variables** (`GEMINI_API_KEY` или `GROQ_API_KEY`) или поставь `AI_DEMO=1`, чтобы работать на демо-ответах.

Другие способы: `npx degit muhamed-kanapiya/zerohack-kit/starters/web-react my-app` или ручное копирование ниже.

## Ручной старт

```bash
git clone https://github.com/muhamed-kanapiya/zerohack-kit
cp -r zerohack-kit/starters/web-react my-project     # Windows: xcopy /E /I zerohack-kit\starters\web-react my-project
cd my-project
```

Дальше — по README шаблона. Каждый запускается вообще без ключа ИИ в demo mode (`AI_DEMO=1`), так что можно сразу делать интерфейс.

`server/ai.js` и `ai.py` внутри шаблонов — копии [`ai/`](../ai/). Если обновил основной модуль, скопируй файл заново.

Нужен другой шаблон (Next.js, Vue, Flutter, Discord-бот)? Открой issue или пришли PR.
