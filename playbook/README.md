# playbook/ — how to run your hackathon

[Русский](README.ru.md)

A plan for the whole event: who does what, what's done by which hour, and how not to break everything 20 minutes before the demo.

## Golden rules

1. **One flow, end to end.** Judges remember one thing that works, not ten that half-work.
2. **Deploy early.** Put a "Hello world" online in the first 2 hours. Then you deploy small changes, not a miracle at the end.
3. **Feature freeze.** No new features in the last 25% of the time. Only fixes, polish and pitch.
4. **Demo > code.** A clean demo of a simple product beats a broken demo of a smart one.
5. **Sleep a little.** A 90-minute nap beats a team that can't speak at the pitch.

## Team roles (3–4 people)

| Role | Owns | During the last hours |
| --- | --- | --- |
| **Captain / product** | Idea, scope, priorities, talks to mentors, says "no" to extra features | Pitch and demo script |
| **Frontend** | Screens, user flow, how it looks | Polish the demo flow, screenshots |
| **Backend / AI** | API, data, `ask()` integration, deploy | Demo mode, stability, backup video |
| **Design / pitch** | Logo, banner, slides, texts, README | Slides, rehearse with captain |

Solo or two people? Merge roles: one builds, one does product + pitch + design.

## 24-hour timeline

| Hour | Goal | Done when |
| --- | --- | --- |
| 0–1 | Read the case, pick idea, cut scope | One-line pitch + MVP list written down |
| 1–2 | Set up repo, starter, AI keys, deploy "Hello world" | Live URL works, `node ai/js/check.js` shows OK |
| 2–8 | Build the main flow | A user can go through it end to end (ugly is fine) |
| 8–9 | Checkpoint with a mentor | Feedback noted, scope adjusted |
| 9–15 | Make it work well, add the "wow" moment | Main flow is stable on the live URL |
| 15–16 | Rest | Seriously |
| 16–18 | **Feature freeze.** Polish UI, fix bugs | No new features from here |
| 18–20 | Slides, README, screenshots, demo answers | `ai/demo/answers.json` filled |
| 20–22 | Rehearse the pitch 3 times, record backup video | Pitch fits in time |
| 22–24 | Submit early, buffer for surprises | Submitted at least 30 min before deadline |

## 48-hour timeline

| Time | Goal |
| --- | --- |
| Day 1, 0–3h | Idea, scope, repo, deploy "Hello world", keys |
| Day 1, 3–12h | Main flow end to end |
| Day 1, night | Sleep at least 4–5 hours (in shifts if needed) |
| Day 2, 0–8h | Make it stable, add the "wow" moment, mentor checkpoint |
| Day 2, 8–12h | Second feature only if the first is solid |
| Day 2, night | Sleep |
| Day 3, 0–3h | **Feature freeze.** Polish, bug fixes |
| Day 3, 3–6h | Slides, README, demo answers, backup video, rehearse |
| Before deadline | Submit early |

## Pre-demo checklist

- [ ] Live URL opens on a phone and on a judge's laptop (not just yours)
- [ ] Demo account / test data ready, no "lorem ipsum"
- [ ] `ai/demo/answers.json` has answers for the exact prompts you'll show
- [ ] Backup video of the demo (1–2 min, screen recording)
- [ ] Slides exported as PDF (in case their laptop has no internet)
- [ ] README has: pitch, screenshot, how to run, team
- [ ] Repo is public (if the rules ask for it) and has no keys in it
- [ ] Phone hotspot ready in case of bad Wi-Fi
- [ ] Pitch rehearsed with a timer
- [ ] Submitted on the platform before the deadline

## When things go wrong

| Problem | Do this |
| --- | --- |
| AI provider hit its limit | `ask()` switches to the next one. All down? Demo mode kicks in |
| Wi-Fi dies on stage | Phone hotspot. No internet at all? Play the backup video |
| A feature won't work in time | Cut it. Mention it in "what's next" |
| Team is arguing about scope | Captain decides. Ship the smaller version |
| Deploy broke | Roll back to the last working commit, don't debug on stage |

Next: [pitch kit](../pitch/) for slides and the demo script.
