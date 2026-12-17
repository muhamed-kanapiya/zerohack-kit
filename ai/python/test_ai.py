"""Run: python -m unittest discover ai/python   (no internet, uses a local fake server)"""
import json
import os
import sys
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
os.environ["AI_CACHE_FILE"] = str(Path(tempfile.gettempdir()) / f"zh-py-cache-{os.getpid()}.json")
import ai  # noqa: E402

KEYS = ["GEMINI_API_KEY", "GROQ_API_KEY", "OPENROUTER_API_KEY", "GITHUB_TOKEN", "OLLAMA_ENABLED", "AI_DEMO", "AI_PROVIDERS"]


class Fake(BaseHTTPRequestHandler):
    status = 200
    hits = 0

    def do_POST(self):
        Fake.hits += 1
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        self.send_response(Fake.status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        if Fake.status == 200:
            out = {"choices": [{"message": {"content": f"local:{body['model']}"}}]}
        else:
            out = {"error": "busy"}
        self.wfile.write(json.dumps(out).encode())

    def log_message(self, *a):
        pass


class AiTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.srv = HTTPServer(("127.0.0.1", 0), Fake)
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()
        cls.url = f"http://127.0.0.1:{cls.srv.server_port}"

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()

    def setUp(self):
        for k in KEYS:
            os.environ.pop(k, None)
        Fake.status, Fake.hits = 200, 0
        os.environ["OLLAMA_URL"] = self.url
        os.environ["OLLAMA_ENABLED"] = "1"
        os.environ["AI_PROVIDERS"] = "ollama"

    def test_real_http_call(self):
        r = ai.ask_detailed("hello", cache=False)
        self.assertEqual(r["provider"], "ollama")
        self.assertEqual(r["text"], "local:llama3.2")

    def test_fallback_to_demo(self):
        Fake.status = 503
        r = ai.ask_detailed("give me a hackathon idea", cache=False)
        self.assertTrue(r["demo"])
        self.assertIn("CleanMap", r["text"])
        self.assertIn("HTTP 503", r["errors"][0])

    def test_unreachable_provider_then_next(self):
        os.environ["GROQ_API_KEY"] = "x"  # groq will fail to authenticate or be unreachable offline
        os.environ["AI_PROVIDERS"] = "groq,ollama"
        os.environ["AI_TIMEOUT_MS"] = "3000"
        r = ai.ask_detailed("hello 2", cache=False)
        self.assertEqual(r["provider"], "ollama")
        self.assertEqual(len(r["errors"]), 1)

    def test_cache(self):
        ai.ask_detailed("py cache test")
        r = ai.ask_detailed("py cache test")
        self.assertEqual(Fake.hits, 1)
        self.assertTrue(r["cached"])

    def test_demo_mode(self):
        os.environ["AI_DEMO"] = "1"
        self.assertIn("smallest version", ai.ask("what is an MVP"))

    def test_json(self):
        self.assertEqual(ai._safe_json('ok {"a": 1} bye'), {"a": 1})


if __name__ == "__main__":
    unittest.main()
