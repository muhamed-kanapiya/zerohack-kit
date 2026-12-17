---
marp: true
size: 16:9
paginate: true
style: |
  section {
    background: #0b0d10;
    color: #e9eef3;
    font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    font-size: 30px;
    padding: 72px 88px;
    justify-content: flex-start;
  }
  h1 { font-size: 76px; line-height: 1.05; letter-spacing: -0.03em; margin: 0 0 24px; color: #e9eef3; }
  h2 { font-size: 52px; letter-spacing: -0.02em; margin: 0 0 28px; color: #e9eef3; }
  strong { color: #c6ff3d; }
  p, li { color: #b7c1cc; }
  em { color: #8d99a6; font-style: normal; }
  a { color: #c6ff3d; }
  code { background: #12161b; color: #c6ff3d; border-radius: 6px; padding: 2px 8px; }
  section::after { color: #5b6876; font-size: 18px; }
  section.title { justify-content: center; }
  section.title h1 { font-size: 92px; }
  section.big { justify-content: center; text-align: center; }
  .stat { font-size: 140px; font-weight: 800; color: #c6ff3d; line-height: 1; margin: 0; }
  .tag { display: inline-block; border: 2px solid #c6ff3d; color: #c6ff3d; border-radius: 999px; padding: 4px 18px; font-size: 22px; margin-bottom: 28px; }
  .flow { display: flex; gap: 20px; align-items: center; margin-top: 40px; }
  .box { flex: 1; background: #12161b; border: 2px solid #232a33; border-radius: 18px; padding: 26px; font-size: 26px; text-align: center; }
  .box.ai { border-color: #c6ff3d; }
  .arrow { color: #c6ff3d; font-size: 40px; }
  .team { display: flex; gap: 28px; margin-top: 32px; }
  .member { flex: 1; background: #12161b; border: 2px solid #232a33; border-radius: 18px; padding: 26px; }
  .member b { display: block; color: #e9eef3; font-size: 30px; }
  .member span { color: #8d99a6; font-size: 22px; }
---

<!--
ZeroHack Kit pitch deck template (Marp).

How to use (free):
  • VS Code: install the "Marp for VS Code" extension, open this file, click the preview icon,
    then "Export Slide Deck" → PDF or PPTX.
  • Terminal: npx @marp-team/marp-cli deck-template.md --pdf   (or --pptx)

Replace everything in [brackets]. Keep 5–7 slides. One idea per slide.
-->

<!-- _class: title -->
<!-- _paginate: false -->

<span class="tag">[Hackathon name] · [Track]</span>

# [Project name]

## [One-line pitch: what it does and for whom]

*[Team name] · [city / online] · [date]*

---

## The problem

- **[Who]** struggles with **[what]**
- It happens **[how often]**, and today they **[current bad solution]**
- *[One real quote, story or source]*

---

<!-- _class: big -->

<p class="stat">[73%]</p>

## [of students / users / people] [face this problem]

*Source: [where the number comes from]. Use a real number or remove this slide.*

---

## Our solution

**[Project name]** lets **[user]** **[do the main thing]** in **[time / steps]**.

- [Key benefit 1]
- [Key benefit 2]
- [Key benefit 3]

![bg right:40% contain](screenshot-placeholder.svg)

---

<!-- _class: big -->

# Live demo

*[Switch to the app. Show one flow, end to end.]*

---

## How it works

<div class="flow">
  <div class="box">[User input]</div>
  <div class="arrow">→</div>
  <div class="box">[Our app]</div>
  <div class="arrow">→</div>
  <div class="box ai">Free AI<br><em>ZeroHack Kit ask()</em></div>
  <div class="arrow">→</div>
  <div class="box">[Result]</div>
</div>

*Stack: [React / Python / bot] · [Supabase] · [Vercel] · total cost $0*

---

## What's next

- **Next 2 weeks:** [pilot with X users / a school / a company]
- **Next feature:** [the one thing you'd build next]
- **Model:** [free for users, paid for B2B / grants / subscription]

---

## Team

<div class="team">
  <div class="member"><b>[Name]</b><span>[Role] · [one fact]</span></div>
  <div class="member"><b>[Name]</b><span>[Role] · [one fact]</span></div>
  <div class="member"><b>[Name]</b><span>[Role] · [one fact]</span></div>
</div>

**Our ask:** [what you want from judges: pilot, mentor, feedback]

*[demo link] · [GitHub link] · [contact]*
