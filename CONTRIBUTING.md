# Contributing to ZeroHack Kit

Thanks for helping make hackathons fair. Русская версия ниже.

## The one rule

Everything in this kit must work **for $0, without a bank card**. If a tool needs a paid plan or a card to sign up, it doesn't go in (you can mention it as optional).

## Ways to contribute

### 1. Add a winner story (no Git needed)
Open the **[Add a winner story](../../issues/new?template=add-winner-story.yml)** form. A maintainer turns it into a file in `library/stories/`.

Prefer a PR? Copy `library/stories/_TEMPLATE.md` to `library/stories/<year>-<short-name>.md`, fill it in and open a pull request.

Stories must be real and have at least one public link (Devpost, GitHub, post, article, video).

### 2. Add a free resource or community
Edit `library/resources.yml` or `library/communities.yml`, or use the **[Suggest a resource](../../issues/new?template=add-resource.yml)** form.

### 3. Add free credits or an article
Edit `library/perks.yml` or `library/articles.yml`, or use the **[Add a perk](../../issues/new?template=add-perk.yml)** / **[Suggest an article](../../issues/new?template=add-article.yml)** forms. Perks: official programs only, no referral links. Articles: summary in your own words.

### 4. Templates, prompts, guides
Starters, pitch decks, Figma templates, prompts, playbooks: open an issue first to say what you're building, then send a PR.

### 5. Translations
English is the main language; the site and README are also in Russian and Kazakh.

- **Kazakh (most wanted):** module texts are not translated yet. Add `README.kk.md` next to a module's `README.md` (e.g. `pitch/README.kk.md`) and the site picks it up at `/kk/m/<module>/` automatically. Each module page in Kazakh has a link to start this file.
- **Site UI strings** live in `site/src/lib/i18n.js` (`en`, `ru`, `kk`).
- Other languages are welcome: open an issue first.

## Running the website locally

```bash
cd site
npm install
npm run dev
```

The site reads data straight from `library/`, so any change there shows up on the next build.

---

## Как помочь (RU)

**Главное правило:** всё в ките должно работать **за $0 и без банковской карты**.

- **История победы** — заполни форму [Add a winner story](../../issues/new?template=add-winner-story.yml), Git не нужен. Или скопируй `library/stories/_TEMPLATE.md` и сделай PR. История должна быть реальной и с публичной ссылкой.
- **Ресурс или комьюнити** — добавь в `library/resources.yml` / `library/communities.yml` или через форму [Suggest a resource](../../issues/new?template=add-resource.yml).
- **Бесплатные кредиты и статьи** — добавь в `library/perks.yml` / `library/articles.yml` или через формы [Add a perk](../../issues/new?template=add-perk.yml) и [Suggest an article](../../issues/new?template=add-article.yml). Только официальные программы без реферальных ссылок, описание статьи своими словами.
- **Шаблоны, промпты, гайды** — сначала открой issue с описанием, потом PR.
- **Переводы** — основной язык английский, второй русский, другие тоже приветствуются.
