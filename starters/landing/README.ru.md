# landing — лендинг проекта в одном файле

[English](README.md)

Один `index.html`, без сборки и зависимостей. Меняешь один конфиг вверху файла — и у тебя лендинг проекта: первый экран, проблема, как работает, видео демо, команда.

## Как использовать

1. Скопируй `index.html` в свой проект (например в `docs/` или в корень репо).
2. Открой и поменяй `window.CONFIG` вверху: название, цвет, слоган, проблему, функции, команду, ссылки.
3. Открой файл в браузере и проверь. Всё.

Когда появятся, добавь `screenshot: 'screenshot.png'` и `demoVideo: 'https://www.youtube.com/embed/VIDEO_ID'`.

## Бесплатный деплой

- **GitHub Pages:** **Settings → Pages → Deploy from a branch** → папка с `index.html`.
- **Netlify Drop:** перетащи папку на [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel / Cloudflare Pages:** импорт репо, без команды сборки.

Совет: ссылку на лендинг добавь в заявку на Devpost / Devfolio и на последний слайд.
