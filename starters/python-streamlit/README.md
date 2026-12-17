# python-streamlit — AI chat app in Python

[Русский](README.ru.md)

A chat app with free AI in ~60 lines of Python. Good for data, ML and "AI assistant for X" ideas. Deploys free on Streamlit Community Cloud.

## Run it

```bash
cd starters/python-streamlit
pip install -r requirements.txt
cp .env.example .env        # Windows: copy .env.example .env — add one free key
python ai.py                # check which providers work
streamlit run app.py        # opens http://localhost:8501
```

No key yet? Set `AI_DEMO=1` in `.env`.

## Make it yours

Edit `PROJECT` at the top of `app.py`: name, pitch, icon, `system` prompt, example prompts. Add your own widgets above the chat: file upload (`st.file_uploader`), charts (`st.line_chart`), tables (`st.dataframe`).

`ai.py` is a copy of `ai/python/ai.py`: `ask()`, `ask_detailed()`, `ask_json()` with free providers, fallback and demo mode.

## Deploy for free

1. Push your project to GitHub.
2. Go to [share.streamlit.io](https://share.streamlit.io) → **Create app** → pick the repo and `app.py`.
3. In **Advanced settings → Secrets**, add your keys:
   ```toml
   GEMINI_API_KEY = "..."
   GROQ_API_KEY = "..."
   ```
   Streamlit puts secrets into environment variables, so `ai.py` picks them up.

## Test

```bash
pip install pytest && python -m pytest test_app.py
```
