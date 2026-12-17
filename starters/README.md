# starters/ — ready project templates

[Русский](README.ru.md)

Pick one, copy the folder, rename, build. Every starter works on free tiers only and already talks to the [free AI layer](../ai/) with fallback and demo mode.

| Starter | Best for | Stack | Free deploy |
| --- | --- | --- | --- |
| [`web-react`](web-react/) | Web apps with an AI screen | React + Vite, Node API | Vercel |
| [`telegram-bot`](telegram-bot/) | Bots, assistants, quick MVPs people use from their phone | Node, zero dependencies | Your laptop / any Node host |
| [`python-streamlit`](python-streamlit/) | Data, ML, "AI assistant for X" | Python + Streamlit | Streamlit Community Cloud |
| [`landing`](landing/) | A landing page for any project | One HTML file | GitHub Pages, Netlify Drop |

## Start a project

```bash
git clone https://github.com/muhamed-kanapiya/zerohack-kit
cp -r zerohack-kit/starters/web-react my-project     # Windows: xcopy /E /I zerohack-kit\starters\web-react my-project
cd my-project
```

Then follow the starter's README. Every one of them runs without any AI key in demo mode (`AI_DEMO=1`), so you can start building UI right away.

`server/ai.js` and `ai.py` inside the starters are copies of [`ai/`](../ai/). If you update the main module, copy the file again.

Want another starter (Next.js, Vue, Flutter, Discord bot)? Open an issue or send a PR.
