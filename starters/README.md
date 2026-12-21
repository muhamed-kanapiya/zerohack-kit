# starters/ — ready project templates

[Русский](README.ru.md)

Pick one, copy the folder, rename, build. Every starter works on free tiers only and already talks to the [free AI layer](../ai/) with fallback and demo mode.

| Starter | Best for | Stack | Free deploy |
| --- | --- | --- | --- |
| [`web-react`](web-react/) | Web apps with an AI screen | React + Vite, Node API | Vercel |
| [`telegram-bot`](telegram-bot/) | Bots, assistants, quick MVPs people use from their phone | Node, zero dependencies | Your laptop / any Node host |
| [`python-streamlit`](python-streamlit/) | Data, ML, "AI assistant for X" | Python + Streamlit | Streamlit Community Cloud |
| [`landing`](landing/) | A landing page for any project | One HTML file | GitHub Pages, Netlify Drop |

## Start in one click

**One command** (Node 18+, nothing to install first):

```bash
npx github:muhamed-kanapiya/zerohack-kit my-app
```

It asks what you want to build and downloads only that starter. Or pick it right away: `--template web-react | telegram-bot | python-streamlit | landing`.

**No terminal at all:**

| Starter | Open in the browser | Deploy for free |
| --- | --- | --- |
| `web-react` | [![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/muhamed-kanapiya/zerohack-kit/tree/main/starters/web-react) | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmuhamed-kanapiya%2Fzerohack-kit%2Ftree%2Fmain%2Fstarters%2Fweb-react&project-name=my-hackathon-app&repository-name=my-hackathon-app) |
| `landing` | [![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/muhamed-kanapiya/zerohack-kit/tree/main/starters/landing) | Netlify Drop / GitHub Pages |
| any | [![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/muhamed-kanapiya/zerohack-kit) (60 free hours a month) | — |

After deploying on Vercel, add one free AI key in **Settings → Environment Variables** (`GEMINI_API_KEY` or `GROQ_API_KEY`), or set `AI_DEMO=1` to run on demo answers.

Other ways: `npx degit muhamed-kanapiya/zerohack-kit/starters/web-react my-app`, or the manual copy below.

## Start a project manually

```bash
git clone https://github.com/muhamed-kanapiya/zerohack-kit
cp -r zerohack-kit/starters/web-react my-project     # Windows: xcopy /E /I zerohack-kit\starters\web-react my-project
cd my-project
```

Then follow the starter's README. Every one of them runs without any AI key in demo mode (`AI_DEMO=1`), so you can start building UI right away.

`server/ai.js` and `ai.py` inside the starters are copies of [`ai/`](../ai/). If you update the main module, copy the file again.

Want another starter (Next.js, Vue, Flutter, Discord bot)? Open an issue or send a PR.
