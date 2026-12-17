"""ZeroHack Kit: free AI layer for hackathons (Python, zero dependencies).

    from ai import ask
    print(ask("Give me 3 hackathon ideas about clean cities"))

Tries free providers in order, skips the ones without a key, moves on when one
fails or hits a limit, caches answers, and falls back to demo answers so your
demo never dies on stage. Run on a server, never ship keys to the frontend.
"""
from __future__ import annotations

import json
import os
import re
import urllib.error
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent


def _load_env() -> None:
    for p in (Path.cwd() / ".env", HERE.parent / ".env"):
        if not p.exists():
            continue
        for line in p.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


_load_env()


def env(k: str, d: str = "") -> str:
    return os.environ.get(k) or d


# Every provider speaks the OpenAI-compatible chat API.
# Model names change often: override them in .env.
PROVIDERS = {
    "gemini": {
        "url": lambda: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
        "key": lambda: env("GEMINI_API_KEY"),
        "model": lambda: env("GEMINI_MODEL", "gemini-flash-latest"),
    },
    "groq": {
        "url": lambda: "https://api.groq.com/openai/v1/chat/completions",
        "key": lambda: env("GROQ_API_KEY"),
        "model": lambda: env("GROQ_MODEL", "openai/gpt-oss-120b"),
    },
    "openrouter": {
        "url": lambda: "https://openrouter.ai/api/v1/chat/completions",
        "key": lambda: env("OPENROUTER_API_KEY"),
        "model": lambda: env("OPENROUTER_MODEL", "openrouter/free"),
    },
    "github": {
        "url": lambda: "https://models.github.ai/inference/chat/completions",
        "key": lambda: env("GITHUB_TOKEN"),
        "model": lambda: env("GITHUB_MODEL", "openai/gpt-4.1-mini"),
    },
    "ollama": {
        "url": lambda: env("OLLAMA_URL", "http://localhost:11434") + "/v1/chat/completions",
        "key": lambda: "ollama" if env("OLLAMA_ENABLED") == "1" else "",
        "model": lambda: env("OLLAMA_MODEL", "llama3.2"),
    },
}
DEFAULT_ORDER = ["gemini", "groq", "openrouter", "github", "ollama"]


def _order() -> list[str]:
    raw = env("AI_PROVIDERS")
    names = [s.strip() for s in raw.split(",")] if raw else DEFAULT_ORDER
    return [n for n in names if n in PROVIDERS]


# ---------- cache ----------
_cache: dict | None = None


def _cache_file() -> Path:
    return Path(env("AI_CACHE_FILE", str(Path.cwd() / ".ai-cache.json")))


def _load_cache() -> dict:
    global _cache
    if _cache is None:
        try:
            _cache = json.loads(_cache_file().read_text(encoding="utf-8"))
        except Exception:
            _cache = {}
    return _cache


def _save_cache() -> None:
    try:
        _cache_file().write_text(json.dumps(_cache, ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception:
        pass


# ---------- demo ----------
def _demo_answer(prompt: str) -> str:
    file = Path(env("AI_DEMO_FILE", str(HERE.parent / "demo" / "answers.json")))
    data = {"answers": [], "fallback": "Demo mode: the AI is offline right now, this is a sample answer."}
    try:
        data = json.loads(file.read_text(encoding="utf-8"))
    except Exception:
        pass
    p = prompt.lower()
    for a in data.get("answers", []):
        if any(m.lower() in p for m in a["match"]):
            ans = a["answer"]
            return ans if isinstance(ans, str) else json.dumps(ans, ensure_ascii=False)
    return data.get("fallback", "")


# ---------- core ----------
def _call(name: str, messages: list, opts: dict) -> str:
    pr = PROVIDERS[name]
    body = {"model": pr["model"](), "messages": messages}
    if opts.get("temperature") is not None:
        body["temperature"] = opts["temperature"]
    if opts.get("json"):
        body["response_format"] = {"type": "json_object"}
    req = urllib.request.Request(
        pr["url"](),
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {pr['key']()}"},
        method="POST",
    )
    timeout = opts.get("timeout", float(env("AI_TIMEOUT_MS", "30000")) / 1000)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as res:
            data = json.loads(res.read().decode())
    except urllib.error.HTTPError as e:
        detail = e.read().decode(errors="ignore")[:200]
        raise RuntimeError(f"{name} HTTP {e.code} {detail}") from None
    except Exception as e:  # timeouts, DNS, connection refused
        raise RuntimeError(f"{name} {type(e).__name__}: {e}") from None
    text = (data.get("choices") or [{}])[0].get("message", {}).get("content")
    if not text:
        raise RuntimeError(f"{name} returned an empty answer")
    return text


def _safe_json(text: str):
    try:
        return json.loads(text)
    except Exception:
        m = re.search(r"\{[\s\S]*\}|\[[\s\S]*\]", text)
        try:
            return json.loads(m.group(0)) if m else None
        except Exception:
            return None


def ask_detailed(prompt, system: str | None = None, json_mode: bool = False, temperature=None,
                 providers: list[str] | None = None, cache: bool = True, demo: bool = False,
                 timeout: float | None = None) -> dict:
    """Ask the AI. Returns {text, provider, cached, demo, errors, json?}."""
    if isinstance(prompt, list):
        messages = prompt
    else:
        messages = ([{"role": "system", "content": system}] if system else []) + [
            {"role": "user", "content": str(prompt)}]
    last_user = next((m["content"] for m in reversed(messages) if m["role"] == "user"), "")
    opts = {"json": json_mode, "temperature": temperature}
    if timeout is not None:
        opts["timeout"] = timeout

    def finish(r: dict) -> dict:
        if json_mode:
            r["json"] = _safe_json(r["text"])
        return r

    if demo or env("AI_DEMO") == "1":
        return finish({"text": _demo_answer(last_user), "provider": "demo", "cached": False, "demo": True, "errors": []})

    use_cache = cache and env("AI_CACHE", "1") != "0"
    key = json.dumps([messages, json_mode, temperature], ensure_ascii=False)
    if use_cache and key in _load_cache():
        hit = _load_cache()[key]
        return finish({**hit, "cached": True, "demo": False, "errors": []})

    errors: list[str] = []
    names = [n for n in (providers or _order()) if n in PROVIDERS and PROVIDERS[n]["key"]()]
    if not names:
        errors.append("No API keys found. See ai/README.md to get free keys in 5 minutes.")
    for name in names:
        try:
            text = _call(name, messages, opts)
            if use_cache:
                _load_cache()[key] = {"text": text, "provider": name}
                _save_cache()
            return finish({"text": text, "provider": name, "cached": False, "demo": False, "errors": errors})
        except RuntimeError as e:
            errors.append(str(e))
            if env("AI_DEBUG") == "1":
                print(f"[ai] {e}")

    if env("AI_DEMO_FALLBACK", "1") == "1":
        return finish({"text": _demo_answer(last_user), "provider": "demo", "cached": False, "demo": True, "errors": errors})
    raise RuntimeError("All AI providers failed:\n- " + "\n- ".join(errors))


def ask(prompt, **kw) -> str:
    """Ask the AI and get back just the text."""
    return ask_detailed(prompt, **kw)["text"]


def ask_json(prompt, **kw):
    """Ask for JSON and get back a parsed object (or None)."""
    return ask_detailed(prompt, json_mode=True, **kw)["json"]


if __name__ == "__main__":  # quick check: python ai/python/ai.py
    print("ZeroHack Kit: checking AI providers...\n")
    ok = 0
    for n in PROVIDERS:
        if not PROVIDERS[n]["key"]():
            print(f"  -  {n:<11} no key (skipped)")
            continue
        r = ask_detailed("Reply with just: OK", providers=[n], cache=False, timeout=20)
        if r["demo"]:
            print(f"  !! {n:<11} {(r['errors'] or ['failed'])[-1][:120]}")
        else:
            ok += 1
            print(f"  OK {n:<11} {PROVIDERS[n]['model']()}")
    print(f"\n{ok} provider(s) ready." if ok else "\nNo working providers yet. See ai/README.md. Demo mode still works.")
