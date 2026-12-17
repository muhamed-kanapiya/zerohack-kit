# ai/ — бесплатный ИИ-слой

[English](README.md)

Одна функция. Пять бесплатных провайдеров. Работает, даже если на защите отвалился Wi-Fi.

```js
import { ask } from './ai/js/ai.js';
const answer = await ask('Дай 3 идеи для хакатона про чистые города');
```

```python
from ai import ask
answer = ask("Дай 3 идеи для хакатона про чистые города")
```

**Что умеет**

- **Фолбэк.** Пробует по очереди Gemini → Groq → OpenRouter → GitHub Models → Ollama. Нет ключа — пропускает. Кончился лимит — берёт следующий.
- **Кэш.** Один и тот же вопрос дважды не тратит лимит.
- **Demo mode.** Заготовленные ответы из `demo/answers.json`. Включаешь перед питчем или он сам срабатывает, если упали все провайдеры.
- **JSON.** `askJSON()` / `ask_json()` возвращает готовый объект, даже если модель добавила лишний текст.
- **Без зависимостей.** Node 18+ или Python 3.8+. Ничего ставить не нужно.

---

## 1. Бесплатные ключи (5 минут, без карты)

Нужен **один** ключ. Два-три — и демо не упадёт.

| Провайдер | Где взять | Переменная |
| --- | --- | --- |
| Google AI Studio (Gemini) | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) — войди через Google, нажми **Create API key** | `GEMINI_API_KEY` |
| Groq | [console.groq.com/keys](https://console.groq.com/keys) — регистрация, **Create API Key** | `GROQ_API_KEY` |
| OpenRouter | [openrouter.ai/keys](https://openrouter.ai/keys) — регистрация, **Create Key**. Модель `openrouter/free` сама выбирает бесплатную | `OPENROUTER_API_KEY` |
| GitHub Models | [github.com/settings/personal-access-tokens](https://github.com/settings/personal-access-tokens) — новый fine-grained токен с правом **Models: read** | `GITHUB_TOKEN` |
| Ollama (офлайн) | [ollama.com/download](https://ollama.com/download), потом `ollama pull llama3.2`. Работает на ноутбуке без ключа и лимитов, нужно ~4 ГБ свободной памяти | `OLLAMA_ENABLED=1` |

Лимиты и названия моделей часто меняются. Если модель перестала работать, укажи новую в `.env` (например `GROQ_MODEL=...`) и проверь страницу моделей у провайдера.

## 2. Настройка

```bash
cp ai/.env.example ai/.env     # Windows: copy ai\.env.example ai\.env
# вставь ключи в ai/.env
node ai/js/check.js            # или: python ai/python/ai.py
```

Скрипт покажет, какие провайдеры работают.

## 3. Использование

### JavaScript (Node)

```js
import { ask, askDetailed, askJSON } from './ai/js/ai.js';

const text = await ask('Объясни RAG в 2 предложениях');

const r = await askDetailed('Оцени мой питч: ...', {
  system: 'Ты строгий судья хакатона.',
  temperature: 0.3,
});
console.log(r.text, r.provider, r.cached, r.demo);

const data = await askJSON('Верни JSON {"tags": []} для текста: ...');
```

### Python

```python
from ai import ask, ask_detailed, ask_json

text = ask("Объясни RAG в 2 предложениях")
r = ask_detailed("Оцени мой питч: ...", system="Ты строгий судья хакатона.")
data = ask_json('Верни JSON {"tags": []} для текста: ...')
```

Скопируй `ai/python/ai.py` рядом со своим приложением (Streamlit, FastAPI, бот) и импортируй.

### В веб-приложении (React, Vue, HTML)

**Никогда не клади ключи во фронтенд.** Их видно в DevTools. Вызывай `ask()` из маленького бэкенда: serverless-функции (Vercel, Netlify), роута Express/FastAPI или сервера бота. Браузер обращается к твоему эндпоинту, эндпоинт вызывает `ask()`.

## 4. Demo mode — страховка

Wi-Fi на хакатонах плохой, а бесплатные лимиты кончаются в самый неудобный момент. Перед питчем:

1. Впиши точные запросы, которые будешь показывать, в `ai/demo/answers.json` с хорошими ответами.
2. Поставь `AI_DEMO=1` в `.env`, чтобы отвечать только из файла, или оставь `AI_DEMO_FALLBACK=1` (по умолчанию) — тогда он сработает, только если упали все провайдеры.

Ответ может быть текстом или JSON-объектом (для `askJSON`). Срабатывает первая запись, слово из `match` которой есть в запросе.

Будь честен с жюри: demo mode — это запасной вариант, а не фейковый продукт. Если спросят, так и скажи.

## 5. Настройки

Все необязательные, в `ai/.env`. Список и значения по умолчанию — в [английской версии](README.md#5-settings) и в `.env.example`.

## 6. Тесты

```bash
cd ai && npm test
```

## Ещё в этой папке

- [`prompts/`](prompts/) — набор промптов для бесплатных чатов (ChatGPT, Claude, Gemini)
- [`CONTEXT.md`](CONTEXT.md) — заполни один раз, вставляй в любой чат, и ИИ сразу понимает твой проект
