"""Run: python -m pytest test_app.py  (or python test_app.py). Uses demo mode, no internet."""
import os
os.environ["AI_DEMO"] = "1"
from streamlit.testing.v1 import AppTest


def test_chat_answers_in_demo_mode():
    at = AppTest.from_file("app.py").run()
    at.chat_input[0].set_value("what is an MVP?").run()
    texts = [m.markdown[0].value for m in at.chat_message]
    assert any("smallest version" in t for t in texts)


if __name__ == "__main__":
    test_chat_answers_in_demo_mode()
    print("OK")
