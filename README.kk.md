<div align="center">

<img src="site/public/og.png" alt="ZeroHack Kit" width="720" />

# ZeroHack Kit

### Кез келген хакатонға $0-мен қатыс. Тек ноутбук жетеді.

**Әр хакерге тең бастау: тегін ЖИ, тегін хостинг, тегін шаблондар.**

[![Stars](https://img.shields.io/github/stars/muhamed-kanapiya/zerohack-kit?style=flat&color=c6ff3d&labelColor=0b0d10)](https://github.com/muhamed-kanapiya/zerohack-kit/stargazers)
[![License: MIT](https://img.shields.io/badge/license-MIT-c6ff3d?labelColor=0b0d10)](LICENSE)
[![Website](https://img.shields.io/github/actions/workflow/status/muhamed-kanapiya/zerohack-kit/deploy.yml?label=website&labelColor=0b0d10)](https://muhamed-kanapiya.github.io/zerohack-kit/)
[![Hackathons autopilot](https://img.shields.io/github/actions/workflow/status/muhamed-kanapiya/zerohack-kit/hackathons-autopilot.yml?label=hackathons%20autopilot&labelColor=0b0d10)](https://muhamed-kanapiya.github.io/zerohack-kit/hackathons/)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-c6ff3d?labelColor=0b0d10)](CONTRIBUTING.md)
![Languages](https://img.shields.io/badge/lang-EN%20%C2%B7%20RU%20%C2%B7%20KZ-c6ff3d?labelColor=0b0d10)

[Сайт](https://muhamed-kanapiya.github.io/zerohack-kit/kk/) · [English](README.md) · [Русский](README.ru.md) · [Жеңіс оқиғасын қосу](../../issues/new?template=add-winner-story.yml) · [Қалай көмектесуге болады](CONTRIBUTING.md)

</div>

---

> **Ақылы ЖИ — артықшылық. Жеңіс олай болмауы керек.**
>
> Кейбір командалар Cursor, Claude Max және ақылы кредиттермен келеді. Басқалары тек ноутбукпен келеді.
> ZeroHack Kit осы алшақтықты жабады: хакатон жобасын жасауға, іске қосуға және питч жасауға қажеттінің бәрі, тек тегін тарифтерде. Жазылымсыз. Картасыз.

<div align="center">

<img src="docs/demo.gif" alt="Сайтқа шолу: лендинг, хакатон күнтізбесі, бонустар, іздеу, қазақша нұсқа" width="800" />

</div>

## Ішінде не бар

| Модуль | Не аласың | Күйі |
| --- | --- | --- |
| [`starters/`](starters/) | React веб-қосымша, Telegram-бот, Python Streamlit, бір файлдық лендинг. Барлығында тегін ЖИ бар | Жұмыс істейді |
| [`ai/`](ai/) | Тегін ЖИ қабаты: тегін провайдерлер арасында фолбэгі бар бір `ai.ask()`, офлайн demo mode, тегін чаттарға промпттар | Жұмыс істейді |
| [`pitch/`](pitch/) | Декті 4 құрылым, дайын Marp-дек, 3 минуттық демо сценарийі, README шаблоны, жюри сұрақтары | Жұмыс істейді |
| [`design/`](design/) | Тегін дизайн құралдары, өлшемдер шпаргалкасы, 15 минуттық бренд-кит, баннер шаблондары + [Figma: питч-дек және баннерлер](https://www.figma.com/design/YeT3FjS14pVgVBDCUrDqWj) | Жұмыс істейді |
| [`playbook/`](playbook/) | 24/48 сағаттық таймлайн, командадағы рөлдер, қорғау алдындағы чек-лист | Жұмыс істейді |
| [`library/`](library/) | Жеңімпаздар тарихы, жақын хакатондар, тегін кредиттер, мақалалар банкі, ресурстар, комьюнитилер. Әр үлеспен өседі | Жұмыс істейді |

Модульдердің толық мәтіні әзірге ағылшын және орыс тілдерінде. Аударуға көмектесу оңай: модуль папкасында `README.kk.md` файлын жасап, PR жібер.

## Жақын хакатондар

Сүзгісі бар күнтізбе: [сайтта ашу](https://muhamed-kanapiya.github.io/zerohack-kit/kk/hackathons/). Күні, түрі, форматы және «Қазақстанда» сүзгілері бар. Аптасына екі рет 14 дереккөзден (DoraHacks, Devpost, hackathon.kz, artificial.kz, MLH, Devfolio, Cerebral Valley, ETHGlobal және басқалары) автоматты жаңарады. Google Күнтізбеге жазылуға болады, сонда жаңа хакатондар өзі пайда болады. Хакатон білесің бе? **[Қос](../../issues/new?template=add-hackathon.yml)**.

## Тегін кредиттер мен бонустар

Тегін ЖИ-API, бұлт пен стартап кредиттері, студенттік пакеттер, кім екеніңе қарай сүзгі (әзірлеуші, студент, стартап): [сайтта ашу](https://muhamed-kanapiya.github.io/zerohack-kit/kk/perks/). Деректер: [`library/perks.yml`](library/perks.yml). **[Бонус қосу](../../issues/new?template=add-perk.yml)**.

## Мақалалар банкі

Питч, төрешілік, команда, идеялар, сабмит, жеңімпаздар тарихы, хакатоннан шыққан стартаптар және өткен хакатондар қорытындысы туралы 70+ мақала, тақырып, кезең және тіл бойынша сүзгісімен: [сайтта ашу](https://muhamed-kanapiya.github.io/zerohack-kit/kk/articles/). **[Мақала ұсыну](../../issues/new?template=add-article.yml)**.

## Кімге арналған

- Алғашқы хакатонына баратын студенттер мен оқушылар
- Ақылы ЖИ жазылымы немесе бұлтқа арналған банк картасы жоқтардың бәріне
- Демалыс күндерін баптауға емес, өнім жасауға жұмсағысы келетін командаларға

## Жылдам бастау

```bash
npx github:muhamed-kanapiya/zerohack-kit my-app
```

Шаблонды таңдап, жүктеп алады. Терминалсыз ба? [StackBlitz, Codespaces-те ашу немесе Vercel-ге бір басумен деплой](starters/#start-in-one-click).

1. Немесе **Use this template** бас / репоны клондап, [`starters/`](starters/) ішінен шаблон таңда.
2. [`ai/`](ai/README.md) гайды бойынша 5 минутта тегін ЖИ кілтін ал да, `node ai/js/check.js` іске қос.
3. [`playbook/`](playbook/) таймлайнымен жүріп, жобаны тапсыр.

## Жеңімпаздар тарихы

Хакатонда жеңген (немесе көп нәрсе үйренген) адамдардың сілтемесі бар нақты оқиғалары. [Сайтта](https://muhamed-kanapiya.github.io/zerohack-kit/kk/) немесе [`library/stories/`](library/stories/) ішінде қара.

Хакатонда жеңдің бе? **[2 минутта қос](../../issues/new?template=add-winner-story.yml)**, Git керек емес.

## Қалай көмектесуге болады

Шаблондар, промпттар, оқиғалар, аудармалар (әсіресе қазақшаға) және түзетулер — бәрі керек. Толығырақ: [CONTRIBUTING.md](CONTRIBUTING.md).

Көмектесетін барлық адамға рақмет:

<a href="https://github.com/muhamed-kanapiya/zerohack-kit/graphs/contributors"><img src="https://contrib.rocks/image?repo=muhamed-kanapiya/zerohack-kit" alt="Contributors" /></a>

## Жобаны қолдау

Кит мәңгі тегін. Донаттар ZeroHack Cup жүлде қорына, студенттердің жол гранттарына және толық қазақша аудармаға жұмсалады, әр шығын ашық: **[ZeroHack Kit-ті қолдау](https://muhamed-kanapiya.github.io/zerohack-kit/kk/donate/)**. Компаниялар мақсатқа демеуші бола алады: [Telegram-ға жазу](https://t.me/muhamed_kanapiya).

## Лицензия

[MIT](LICENSE). Қолдан, форк жаса, жең.

---

<div align="center">

Жасаған [Kanapiya.tech](https://kanapiya.tech) және контрибьюторлар · [Telegram](https://t.me/muhamed_kanapiya)

</div>
