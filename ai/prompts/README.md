# Prompt pack for free AI chats

[Русский](README.ru.md)

Copy-paste prompts for ChatGPT, Claude and Gemini free plans. Start every new chat by pasting your filled [`CONTEXT.md`](../CONTEXT.md), then one of these. Replace `[...]`.

**Save your free limits:** one task per chat, paste only the file you're changing, ask for short answers, start a new chat when the old one gets long.

---

## 1. Idea

**Generate ideas for a case**
```
Hackathon case: [paste the case]. Track: [...]. Our team: [skills].
Give 5 project ideas we can build in [24/48] hours with free tools only.
For each: one-line pitch, the user, the "wow" demo moment, and difficulty 1-5.
Then pick the best one for winning and explain why in 3 sentences.
```

**Kill a bad idea early**
```
Be a tough hackathon judge. Here is our idea: [...].
List the 5 biggest weaknesses, then say if we should change the idea. Be blunt.
```

**Cut scope to an MVP**
```
Idea: [...]. We have [N] hours and [N] people.
Define the smallest MVP that still shows the main value. List only must-have features,
and a "cut list" of things we should NOT build.
```

## 2. Build

**Plan the code**
```
Using the context above, break the MVP into tasks of max 1 hour each,
in the order we should build them. Mark which tasks can be done in parallel.
```

**Write a component / function**
```
Write [component / function] that [does X].
Input: [...]. Output: [...]. Use [stack]. Give the full file and where to put it.
```

**Fix a bug**
```
This code throws an error. Explain the cause in 1-2 sentences, then give the fixed code.
Error:
[paste error]
Code:
[paste only the relevant file]
```

**Simplify**
```
This works but it's messy. Make it simpler and shorter without changing behavior:
[paste code]
```

**Connect AI to the app**
```
I use `ask(prompt, { system })` from ZeroHack Kit (Node). Write a [Express route /
Vercel serverless function / FastAPI endpoint] that takes [input] from the frontend,
calls ask(), and returns [output] as JSON. Keys must stay on the server.
```

## 3. Design & copy

**Landing / UI text**
```
Write short UI text for our app: headline (max 8 words), subheadline (max 20 words),
3 feature bullets, button text. Audience: [...]. Tone: simple and confident.
```

**Make it look decent fast**
```
Give me a simple, clean CSS (or Tailwind classes) for: [describe the screen].
Dark theme, one accent color, mobile-friendly. No frameworks we don't already use.
```

## 4. Pitch

**3-minute pitch script**
```
Write a 3-minute pitch for our project using the context above.
Structure: hook (15s), problem (30s), solution + live demo steps (90s), why us / next steps (30s), ask (15s).
Mark exactly what to click during the demo.
```

**Judges Q&A**
```
Act as 3 hackathon judges (technical, business, user). Ask us the 10 hardest questions about [project].
Then give a short, honest answer for each.
```

**README for judges**
```
Write a README for our hackathon repo: one-line pitch, screenshot placeholder, problem, solution,
how it works, tech stack, how to run in 3 commands, team, what's next. Keep it scannable.
```

## 5. When stuck

```
We're stuck on [problem] and have [N] hours left. Give 3 options, from fastest hack to proper fix,
with time estimate for each. Recommend one.
```
