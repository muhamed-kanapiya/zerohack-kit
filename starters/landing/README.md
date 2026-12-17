# landing — project landing page in one file

[Русский](README.ru.md)

One `index.html`, no build, no dependencies. Edit one config object at the top and you have a landing page for your hackathon project: hero, problem, how it works, demo video, team.

## Use it

1. Copy `index.html` into your project (for example into `docs/` or the repo root).
2. Open it and edit `window.CONFIG` at the top: name, accent color, tagline, problem, features, team, links.
3. Open the file in a browser to check. That's it.

Add `screenshot: 'screenshot.png'` and `demoVideo: 'https://www.youtube.com/embed/VIDEO_ID'` when you have them.

## Deploy for free

- **GitHub Pages:** repo **Settings → Pages → Deploy from a branch** → pick the folder with `index.html`.
- **Netlify Drop:** drag the folder to [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel / Cloudflare Pages:** import the repo, no build command.

Tip: put the landing link in your Devpost / Devfolio submission and on your last slide.
