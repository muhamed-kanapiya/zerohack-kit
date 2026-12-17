# pitch/ — pitch kit

[Русский](README.ru.md)

Most hackathons are won in the last 3 minutes. This kit gives you deck structures, a demo script, a README judges like, and answers to the questions they'll ask.

## 1. Pick a deck structure

Keep it to **5–7 slides**. Big text, one idea per slide, a screenshot beats a paragraph.

### A. Classic (works for most tracks)
1. **Title** — name, one-line pitch, team
2. **Problem** — who suffers, how often, one real number or story
3. **Solution** — what you built, in one sentence + one screenshot
4. **Live demo** — switch to the product
5. **How it works** — simple diagram: input → AI / logic → output, the stack in one line
6. **Impact & next steps** — who uses it, what you'd build next, business model if asked
7. **Team & ask** — who you are, what you want (pilot, mentor, prize track)

### B. Demo-first (when your product is visual or has a "wow" moment)
1. **Title + hook** — one surprising sentence
2. **Live demo** — straight away, 60–90 seconds
3. **Problem** — now they understand why it matters
4. **How it works**
5. **Next steps & team**

### C. Story (social impact, education, local problems)
1. **A person** — "Meet Aigerim, a student who..."
2. **Her problem** — what happens today, why it hurts
3. **What changes with our product** — show her journey in the demo
4. **Scale** — how many people like her exist
5. **How it works & team**

### D. Technical (dev tools, AI/ML tracks, technical judges)
1. **Problem for developers**
2. **Architecture** — one clean diagram
3. **Live demo** — real input, real output
4. **What's hard here and how we solved it**
5. **Benchmarks / limits / next steps**

Free tools for slides: Google Slides, Canva (free plan), Figma Slides, or Markdown with Marp.

**Figma deck:** [15 editable slides](https://www.figma.com/design/YeT3FjS14pVgVBDCUrDqWj) for every structure above (Duplicate → edit → present).

**Ready deck:** [`deck-template.md`](deck-template.md) is the Classic structure as a Marp deck in the ZeroHack style. Open it in VS Code with the free *Marp for VS Code* extension and export to PDF or PPTX, or run `npx @marp-team/marp-cli deck-template.md --pdf`.

## 2. Demo script (3 minutes)

| Time | Say / do |
| --- | --- |
| 0:00–0:15 | **Hook.** One sentence: the problem or a surprising fact |
| 0:15–0:45 | **Problem.** Who, what hurts, why now |
| 0:45–2:15 | **Demo.** Show one flow end to end. Say what you click before you click it. Narrate the result, not the code |
| 2:15–2:45 | **Why it works / what's next.** Tech in one sentence, next feature, who'd use it |
| 2:45–3:00 | **Close.** Repeat the one-line pitch. Thank the judges |

**Demo tips**
- Use real-looking data, never "test123".
- Zoom the browser to 125–150% so the back row can read.
- Close notifications, other tabs and chats.
- Prepare inputs in a text file and paste them, don't type live.
- Have `ai/demo/answers.json` ready and the backup video one click away.

## 3. README judges like

Copy [`README-template.md`](README-template.md) into your project root and fill it in. Judges often open the repo before or during the pitch. A clear README with a screenshot and a live link makes a strong first impression.

## 4. Judges' questions and how to answer

| They ask | Good answer covers |
| --- | --- |
| "Who is this for?" | One specific user group, not "everyone" |
| "How is this different from X?" | One real difference. Don't trash the competitor |
| "What did you build during the hackathon?" | Be honest about what was prepared before and what's new |
| "Does the AI actually work or is it mocked?" | The truth. If demo mode was used, say it's a backup for bad Wi-Fi |
| "How would you make money?" | One simple model (subscription, B2B, grants). It's fine to say it's early |
| "What was the hardest part?" | One technical challenge and how you solved it |
| "What's next?" | 1–2 concrete steps, not a 5-year roadmap |
| "How does it scale?" | What breaks first and how you'd fix it |

If you don't know: "Good question, we haven't tested that yet. Our guess is... and we'd check it by...". Honest beats confident and wrong.

## 5. After the pitch

- Post your project on LinkedIn / Threads / Telegram the same day with the demo video.
- Add your story to ZeroHack Kit: [Add a winner story](https://github.com/muhamed-kanapiya/zerohack-kit/issues/new?template=add-winner-story.yml). Win or not, the next team will learn from it.

Next: [design](../design/) for banners and covers.
