import { useState } from 'react';

// 1. Rename your project and pitch here.
const PROJECT = {
  name: 'My Hackathon Project',
  pitch: 'One sentence: what it does and for whom.',
  placeholder: 'Ask something about your topic…',
  examples: ['Give me a hackathon idea about clean cities', 'What is an MVP?'],
};

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function ask(text) {
    const q = (text ?? prompt).trim();
    if (!q) return;
    setPrompt(q);
    setLoading(true);
    setError('');
    setAnswer(null);
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: q }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setAnswer(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header>
        <h1>{PROJECT.name}</h1>
        <p className="pitch">{PROJECT.pitch}</p>
      </header>

      <form onSubmit={(e) => { e.preventDefault(); ask(); }}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={PROJECT.placeholder}
          rows={4}
          onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) ask(); }}
        />
        <div className="row">
          <div className="examples">
            {PROJECT.examples.map((ex) => (
              <button type="button" key={ex} onClick={() => ask(ex)}>{ex}</button>
            ))}
          </div>
          <button className="primary" disabled={loading || !prompt.trim()}>
            {loading ? 'Thinking…' : 'Ask AI'}
          </button>
        </div>
      </form>

      {error && <p className="error" role="alert">{error}</p>}

      {answer && (
        <section className="answer" aria-live="polite">
          <div className="meta">
            <span className="badge">{answer.provider}</span>
            {answer.demo && <span className="badge warn">demo mode</span>}
          </div>
          <p>{answer.text}</p>
        </section>
      )}

      <footer>Built with <a href="https://github.com/muhamed-kanapiya/zerohack-kit">ZeroHack Kit</a></footer>
    </main>
  );
}
