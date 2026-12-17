# design/ — look good for $0

[Русский](README.ru.md)

You don't need a designer to look professional. You need one font, one accent color, and the right sizes.

## Free tools

| Tool | Use it for |
| --- | --- |
| [Figma](https://www.figma.com) | Banners, UI mockups, slides. Free plan is enough |
| [Canva](https://www.canva.com) | Fast social posts and slides from templates |
| [Penpot](https://penpot.app) | Open-source Figma alternative, runs in the browser |
| [Photopea](https://www.photopea.com) | Photoshop-like editor in the browser |
| [Excalidraw](https://excalidraw.com) | Hand-drawn architecture diagrams for slides |
| [Google Fonts](https://fonts.google.com) | Free fonts (Inter, Manrope, Space Grotesk work everywhere) |
| [Lucide](https://lucide.dev) / [Heroicons](https://heroicons.com) | Free icon sets |
| [unDraw](https://undraw.co) | Free illustrations you can recolor |
| [Coolors](https://coolors.co) | Pick a color palette in a minute |

## Sizes cheat sheet

| What | Size (px) |
| --- | --- |
| Slides | 1920 × 1080 (16:9) |
| GitHub social preview (repo settings) | 1280 × 640 |
| Link preview / Open Graph image | 1200 × 630 |
| Instagram post | 1080 × 1080 or 1080 × 1350 |
| Instagram / TikTok story, Reels, Shorts | 1080 × 1920 |
| YouTube thumbnail | 1280 × 720 |
| LinkedIn post image | 1200 × 627 |
| X (Twitter) post image | 1600 × 900 |
| App icon / logo | 512 × 512 (export SVG too) |

Hackathon platforms (Devpost, Devfolio and others) have their own cover sizes. Check the submission page.

## 15-minute brand kit

1. **Name + logo.** Logo = project name in a bold font + one simple icon from Lucide. Done.
2. **Colors.** One dark, one light, one accent. Use the accent only for buttons and highlights.
3. **Font.** One font family, two weights (regular and bold).
4. **Banner.** Logo, one-line pitch, a product screenshot. Make it once at 1920 × 1080, then crop to other sizes.
5. **Screenshots.** Take them at 125% zoom on a clean browser window. Add a soft shadow and a solid background.

## Rules that make anything look better

- Big headline, short text. If you can't read it from 3 meters away, it's too small.
- Lots of empty space. Don't fill every corner.
- Align everything to the left or to the center, not both.
- Max 2 fonts, max 3 colors.
- Real screenshots beat stock photos.

## Logo

Brand files in [`brand/`](brand/): mark (dark and lime), horizontal logo (dark and light), SVG + PNG. Colors: `#0b0d10` background, `#c6ff3d` accent, `#e9eef3` text.

## Templates

### Figma

**[Open the Figma file →](https://www.figma.com/design/YeT3FjS14pVgVBDCUrDqWj)** — editable templates for your hackathon project:

- **Pitch deck, 15 slides:** title, problem, solution, live demo, how it works, impact, team & ask, plus hook (demo-first), story, architecture, challenge, results, business model, competition, thank you.
- **11 banners:** project cover (Devpost / Devfolio / Taikai), gallery thumbnail, “we’re building” post, demo-day story, GitHub social preview, link preview, demo video thumbnail, result post, wide X/LinkedIn post, “looking for teammates”, app icon.
- **Components:** logo, tag, browser and phone screenshot frames, team member, stat, step, card, quote, QR, arrow, slide footer. Colors are variables: change `accent` and everything recolors.

Duplicate it to your drafts, edit, present or export PDF/PNG.

![Templates preview](templates/preview.png)

Free SVG templates in [`templates/`](templates/). Open them in Figma (drag the file onto the canvas), Penpot, Canva or any browser, replace the text and the screenshot, export PNG.

| File | Size | Use it for |
| --- | --- | --- |
| [`banner-1920x1080.svg`](templates/banner-1920x1080.svg) | 1920 × 1080 | Devpost / Devfolio cover, first slide, LinkedIn |
| [`social-post-1080x1080.svg`](templates/social-post-1080x1080.svg) | 1080 × 1080 | Instagram, Threads, Telegram post |
| [`story-1080x1920.svg`](templates/story-1080x1920.svg) | 1080 × 1920 | Stories, Reels cover |
| [`github-social-1280x640.svg`](templates/github-social-1280x640.svg) | 1280 × 640 | Repo **Settings → Social preview** |

Change the accent color: find `#c6ff3d` and replace it with yours. Made a nicer one? Send a PR.

Back to: [playbook](../playbook/) · [pitch kit](../pitch/)
