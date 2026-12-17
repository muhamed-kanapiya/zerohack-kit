# ai/ — free AI layer

[Русский](README.ru.md)

One function. Five free providers. Works even when the Wi-Fi dies on stage.

```js
import { ask } from './ai/js/ai.js';
const answer = await ask('Give me 3 hackathon ideas about clean cities');
```

```python
from ai import ask
answer = ask("Give me 3 hackathon ideas about clean cities")
```

**What it does for you**

- **Fallback.** Tries Gemini → Groq → OpenRouter → GitHub Models → Ollama. No key? Skipped. Limit hit? Next one.
- **Cache.** Same question twice = zero extra requests. Saves your free limits during testing.
- **Demo mode.** Prerecorded answers from `demo/answers.json`. Turn it on before you go on stage, or let it kick in automatically when every provider fails.
- **JSON helper.** `askJSON()` / `ask_json()` returns a parsed object, even if the model wraps it in extra text.
- **Zero dependencies.** Node 18+ or Python 3.8+. Nothing to install.

---

## 1. Get free keys (5 minutes, no card)

You need **one** key. Two or three make your demo bulletproof.

| Provider | Where to get it | Env variable |
| --- | --- | --- |
| Google AI Studio (Gemini) | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) — sign in with Google, click **Create API key** | `GEMINI_API_KEY` |
| Groq | [console.groq.com/keys](https://console.groq.com/keys) — sign up, **Create API Key** | `GROQ_API_KEY` |
| OpenRouter | [openrouter.ai/keys](https://openrouter.ai/keys) — sign up, **Create Key**. Default model `openrouter/free` picks a free model for you | `OPENROUTER_API_KEY` |
| GitHub Models | [github.com/settings/personal-access-tokens](https://github.com/settings/personal-access-tokens) — new fine-grained token with **Models: read** | `GITHUB_TOKEN` |
| Ollama (offline) | [ollama.com/download](https://ollama.com/download), then `ollama pull llama3.2`. Runs on your laptop, no key, no limits, but needs ~4 GB RAM free | `OLLAMA_ENABLED=1` |

Free tier limits and model names change often. If a model stops working, set a new one in `.env` (for example `GROQ_MODEL=...`) and check the provider's models page.

## 2. Set up

```bash
cp ai/.env.example ai/.env     # Windows: copy ai\.env.example ai\.env
# paste your keys into ai/.env
node ai/js/check.js            # or: python ai/python/ai.py
```

You'll see which providers are ready:

```
  OK gemini      gemini-flash-latest
  -  groq        no key (skipped)
  OK openrouter  openrouter/free
```

## 3. Use it

### JavaScript (Node)

```js
import { ask, askDetailed, askJSON } from './ai/js/ai.js';

// text
const text = await ask('Explain RAG in 2 sentences');

// with a system prompt + metadata
const r = await askDetailed('Review my pitch: ...', {
  system: 'You are a strict hackathon judge.',
  temperature: 0.3,
});
console.log(r.text, r.provider, r.cached, r.demo);

// structured data for your UI
const data = await askJSON('Return JSON {"tags": []} for this text: ...');
```

### Python

```python
from ai import ask, ask_detailed, ask_json

text = ask("Explain RAG in 2 sentences")
r = ask_detailed("Review my pitch: ...", system="You are a strict hackathon judge.")
data = ask_json('Return JSON {"tags": []} for this text: ...')
```

Copy `ai/python/ai.py` next to your app (Streamlit, FastAPI, a bot) and import it.

### In a web app (React, Vue, plain HTML)

**Never put keys in frontend code.** Anyone can open DevTools and steal them. Call `ask()` from a tiny backend instead: a serverless function (Vercel, Netlify), an Express/FastAPI route, or your bot's server. The browser calls your endpoint, your endpoint calls `ask()`.

## 4. Demo mode: your safety net

Hackathon Wi-Fi is bad and free limits run out at the worst moment. Before the pitch:

1. Put the exact prompts you'll show into `ai/demo/answers.json` with good answers.
2. Set `AI_DEMO=1` in `.env` to answer only from that file, or leave `AI_DEMO_FALLBACK=1` (default) so it kicks in only if every provider fails.

Answers can be text or JSON objects (for `askJSON`). The first entry whose `match` word appears in the prompt wins.

Be honest with judges: demo mode is a backup, not a fake product. If they ask, say so.

## 5. Settings

All optional, in `ai/.env`:

| Variable | Default | What it does |
| --- | --- | --- |
| `AI_PROVIDERS` | `gemini,groq,openrouter,github,ollama` | Order to try |
| `*_MODEL` | see `.env.example` | Model per provider |
| `AI_DEMO` | `0` | `1` = always answer from demo file |
| `AI_DEMO_FALLBACK` | `1` | Use demo file when all providers fail |
| `AI_CACHE` | `1` | Cache answers in `.ai-cache.json` |
| `AI_TIMEOUT_MS` | `30000` | Per-provider timeout |
| `AI_DEBUG` | `0` | Print provider errors |

## 6. Tests

```bash
cd ai && npm test     # JS (mocked network) + Python (local fake server)
```

## Also in this folder

- [`prompts/`](prompts/) — prompt pack for free chat apps (ChatGPT, Claude, Gemini free plans)
- [`CONTEXT.md`](CONTEXT.md) — fill it once, paste it into any chat, and the AI understands your project
