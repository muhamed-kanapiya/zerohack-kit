<div align="center">

<img src="site/public/og.png" alt="ZeroHack Kit" width="720" />

# ZeroHack Kit

### Участвуй в любом хакатоне за $0. Нужен только ноутбук.

**Равный старт для каждого: бесплатный ИИ, бесплатный хостинг, бесплатные шаблоны.**

[![Stars](https://img.shields.io/github/stars/muhamed-kanapiya/zerohack-kit?style=flat&color=c6ff3d&labelColor=0b0d10)](https://github.com/muhamed-kanapiya/zerohack-kit/stargazers)
[![License: MIT](https://img.shields.io/badge/license-MIT-c6ff3d?labelColor=0b0d10)](LICENSE)
[![Website](https://img.shields.io/github/actions/workflow/status/muhamed-kanapiya/zerohack-kit/deploy.yml?label=website&labelColor=0b0d10)](https://muhamed-kanapiya.github.io/zerohack-kit/)
[![Hackathons autopilot](https://img.shields.io/github/actions/workflow/status/muhamed-kanapiya/zerohack-kit/hackathons-autopilot.yml?label=hackathons%20autopilot&labelColor=0b0d10)](https://muhamed-kanapiya.github.io/zerohack-kit/hackathons/)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-c6ff3d?labelColor=0b0d10)](CONTRIBUTING.md)
![Languages](https://img.shields.io/badge/lang-EN%20%C2%B7%20RU%20%C2%B7%20KZ-c6ff3d?labelColor=0b0d10)

[Сайт](https://muhamed-kanapiya.github.io/zerohack-kit/ru/) · [English](README.md) · [Қазақша](README.kk.md) · [Добавить историю победы](../../issues/new?template=add-winner-story.yml) · [Как помочь проекту](CONTRIBUTING.md)

</div>

---

> **Платный ИИ — это привилегия. Победа не должна быть привилегией.**
>
> Одни команды приходят с Cursor, Claude Max и платными кредитами. Другие — только с ноутбуком.
> ZeroHack Kit сокращает этот разрыв: всё, чтобы собрать, задеплоить и запитчить проект на хакатоне, только на бесплатных тарифах. Без подписок. Без карты.

<div align="center">

<img src="docs/demo.gif" alt="Обзор сайта: лендинг, календарь хакатонов, бонусы, поиск, казахская версия" width="800" />

</div>

## Что внутри

| Модуль | Что даёт | Статус |
| --- | --- | --- |
| [`starters/`](starters/) | Веб-приложение на React, Telegram-бот, Python Streamlit, лендинг в одном файле. Во всех уже есть бесплатный ИИ | Работает |
| [`ai/`](ai/) | Бесплатный ИИ-слой: один `ai.ask()` с фолбэком между бесплатными провайдерами, офлайн demo mode, промпты для бесплатных чатов | Работает |
| [`pitch/`](pitch/) | 4 структуры деков, готовый Marp-дек, сценарий демо на 3 минуты, шаблон README, вопросы жюри | Работает |
| [`design/`](design/) | Бесплатные инструменты, шпаргалка по размерам, бренд-кит за 15 минут, шаблоны баннеров + [Figma: питч-дек и баннеры](https://www.figma.com/design/YeT3FjS14pVgVBDCUrDqWj) | Работает |
| [`playbook/`](playbook/) | Таймлайн на 24/48 часов, роли в команде, чек-лист перед защитой | Работает |
| [`library/`](library/) | Истории победителей, ближайшие хакатоны, бесплатные кредиты и бонусы, банк статей, бесплатные ресурсы, комьюнити. Растёт с каждым вкладом | Работает |

## Ближайшие хакатоны

Календарь с фильтрами по дате, типу, формату и «в Казахстане»: [открыть на сайте](https://muhamed-kanapiya.github.io/zerohack-kit/ru/hackathons/). Обновляется автоматически два раза в неделю из 14 источников (DoraHacks, Devpost, hackathon.kz, artificial.kz, MLH, Devfolio, Cerebral Valley, ETHGlobal и других), можно подписаться в Google Календаре. Данные — в [`library/hackathons.yml`](library/hackathons.yml). Знаешь хакатон? **[Добавь его](../../issues/new?template=add-hackathon.yml)**.

## Бесплатные кредиты и бонусы

Бесплатные ИИ-API, кредиты на облака и для стартапов, студенческие пакеты, с фильтром по тому, кто ты (любой разработчик, студент, стартап): [открыть на сайте](https://muhamed-kanapiya.github.io/zerohack-kit/ru/perks/). Данные — в [`library/perks.yml`](library/perks.yml). Знаешь программу? **[Добавь бонус](../../issues/new?template=add-perk.yml)**.

## Банк статей

70+ отобранных статей о питче, судействе, команде, идеях, сабмите, историях победителей, стартапах из хакатонов и итогах прошлых хакатонов, на английском и русском, с фильтрами по теме, этапу и языку: [открыть на сайте](https://muhamed-kanapiya.github.io/zerohack-kit/ru/articles/). Данные — в [`library/articles.yml`](library/articles.yml). **[Предложить статью](../../issues/new?template=add-article.yml)**.

## Для кого

- Студенты и школьники, которые идут на первый хакатон
- Все, у кого нет платной подписки на ИИ или банковской карты для облачных сервисов
- Команды, которые хотят строить продукт, а не тратить выходные на настройку

## Быстрый старт

```bash
npx github:muhamed-kanapiya/zerohack-kit my-app
```

Выбирает шаблон и скачивает его. Без терминала? [Открой в StackBlitz, Codespaces или задеплой на Vercel в один клик](starters/README.ru.md#старт-в-один-клик).

1. Или нажми **Use this template** / склонируй репо и выбери шаблон в [`starters/`](starters/).
2. Получи бесплатные ключи ИИ за 5 минут по [гайду в `ai/`](ai/README.ru.md) и запусти `node ai/js/check.js`.
3. Иди по таймлайну из [`playbook/`](playbook/) и сдавай проект.

## Истории победителей

Реальные истории людей, которые выиграли хакатон (или многому научились), со ссылками. Смотри на [сайте](https://muhamed-kanapiya.github.io/zerohack-kit/ru/) или в [`library/stories/`](library/stories/).

Выиграл хакатон или есть что рассказать? **[Добавь историю за 2 минуты](../../issues/new?template=add-winner-story.yml)**, Git не нужен.

## Как помочь

Шаблоны, промпты, истории, переводы и исправления — всё пригодится. Подробнее в [CONTRIBUTING.md](CONTRIBUTING.md).

Спасибо всем, кто помогает:

<a href="https://github.com/muhamed-kanapiya/zerohack-kit/graphs/contributors"><img src="https://contrib.rocks/image?repo=muhamed-kanapiya/zerohack-kit" alt="Contributors" /></a>

## Поддержать проект

Кит навсегда бесплатный. Донаты идут в призовой фонд ZeroHack Cup, на гранты на дорогу для студентов и полный перевод на казахский, каждая трата публичная: **[поддержать ZeroHack Kit](https://muhamed-kanapiya.github.io/zerohack-kit/ru/donate/)**. Компании могут спонсировать цель: [написать в Telegram](https://t.me/muhamed_kanapiya).

## Лицензия

[MIT](LICENSE). Используй, форкай, побеждай.

---

<div align="center">

Сделано [Kanapiya.tech](https://kanapiya.tech) и контрибьюторами · [Telegram](https://t.me/muhamed_kanapiya)

</div>
