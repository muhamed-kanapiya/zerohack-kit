# python-streamlit — чат с ИИ на Python

[English](README.md)

Чат-приложение с бесплатным ИИ примерно в 60 строк Python. Подходит для идей с данными, ML и «ИИ-ассистент для X». Бесплатный деплой на Streamlit Community Cloud.

## Запуск

```bash
cd starters/python-streamlit
pip install -r requirements.txt
cp .env.example .env        # Windows: copy .env.example .env — добавь один бесплатный ключ
python ai.py                # какие провайдеры работают
streamlit run app.py        # откроется http://localhost:8501
```

Ключа пока нет? Поставь `AI_DEMO=1` в `.env`.

## Сделай своим

Поменяй `PROJECT` в начале `app.py`: название, питч, иконку, `system`-промпт, примеры. Добавь свои виджеты над чатом: загрузку файлов (`st.file_uploader`), графики (`st.line_chart`), таблицы (`st.dataframe`).

`ai.py` — копия `ai/python/ai.py`: `ask()`, `ask_detailed()`, `ask_json()` с бесплатными провайдерами, фолбэком и demo mode.

## Бесплатный деплой

1. Запушь проект в GitHub.
2. Зайди на [share.streamlit.io](https://share.streamlit.io) → **Create app** → выбери репо и `app.py`.
3. В **Advanced settings → Secrets** добавь ключи:
   ```toml
   GEMINI_API_KEY = "..."
   GROQ_API_KEY = "..."
   ```
   Streamlit кладёт секреты в переменные окружения, и `ai.py` их подхватывает.

## Тест

```bash
pip install pytest && python -m pytest test_app.py
```
