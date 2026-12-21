# MEZGroup — Architecture

**Version:** 1.3 · **Date:** 2026-12-21 · **Status:** Approved baseline + audit revisions

Ревизия документации 1.1 не меняет продуктовый scope v1: уточняет конфигурацию, контроль качества и ручной релиз. `REQUIREMENTS.md` — что строим; этот документ — как строим; `ROADMAP.md` — порядок и статус; `AGENTS.md` — правила работы агентов.

## 1. Architectural intent

Единое модульное frontend-приложение, статическая публикация, локальный типизированный контент. Согласованный scope и структура страниц — в `REQUIREMENTS.md`. Начинаем с Home; не строим гипотетический магазин заранее.

Принципы: Separation of Concerns, Loose Coupling, YAGNI. Минимальное число зависимостей и абстракций. Не создавать пустые слои для будущего Django.

## 2. Technology stack

| Layer | Decision |
|---|---|
| Language | TypeScript |
| UI | React |
| Application framework | React Router Framework Mode |
| Build tool | Vite (React Router Vite plugin) |
| Rendering | SSG (pre-render) + client-side hydration/navigation; request-time SSR disabled |
| Styling | Tailwind CSS v4 CSS-first architecture + native CSS + CSS variables; `@tailwindcss/vite` |
| Class composition | `clsx` + `tailwind-merge` via `cn.ts` |
| Content | Local typed TypeScript files + static media |
| i18n | URL-based, no external i18n library |
| Package manager | pnpm, lockfile committed |
| Version control | Git / GitHub |
| Hosting | Static hosting/CDN; compatibility checked at Foundation, provider/purchase deferred |
| Analytics | None in v1; GA4 and tracking deferred |
| Animation | Library/architecture deferred until functional prototype |

Точные версии пакетов не зафиксированы: выбирать совместимые стабильные версии при инициализации, проверить официальную документацию и сохранить lockfile. Не переходить на Next.js/Astro/другой режим Router без согласования.

Почему так: Vite + React Router даёт привычную React-архитектуру с предварительным HTML для SEO, без работающего Node.js-сервера. Django совместим и с Next.js, и с обычным React; выбор Framework Mode обусловлен текущим SSG, а не необходимостью будущего Python backend.

## 3. System boundaries and rendering

```mermaid
flowchart TD
    A[Typed local content + React routes + styles] --> B[Vite + React Router build / Node.js]
    B --> C[Pre-rendered HTML + JS + CSS + public media]
    C --> D[Static hosting / CDN]
    D --> E[Browser: HTML + hydration + client navigation]
    E --> F[WhatsApp external link]
    E --> G[Verified social links]
```

### Build time

- React Router Framework Mode с `ssr: false` и явным `prerender` для известных URL (или функцией, возвращающей их из общей конфигурации).
- Генерировать все готовые языковые маршруты; при полном scope — 24 основных URL. Маршрут с `:lang` не должен оставаться единственной шаблонной записью в списке prerender: перечислить реальные языки и пути.
- Node.js используется локально при разработке/сборке. Итоговая клиентская директория — `build/client/` при стандартной конфигурации; проверить фактический путь после первого build.
- Локальные данные, которые нужны для исходного HTML, разрешаются при сборке. Не откладывать основные тексты, ссылки и SEO до `useEffect`/клиентского fetch.

### Runtime

- Хостинг отдаёт готовые файлы; React гидратирует HTML и обеспечивает интерактивность (меню, слайдер, смена языка, последующие анимации).
- Не обращаться к `window`, `document`, `localStorage`, браузерным API или случайным/зависящим от времени значениям без защиты в первоначальном рендере. Браузерная логика — после mount или в событиях; избегать hydration mismatch.
- Переходы между pre-rendered страницами должны работать и при прямом открытии/обновлении URL; проверить также артефакты данных маршрутов, создаваемые Framework Mode.
- Не добавлять request-time loaders/actions, которым нужен работающий сервер, пока архитектура статическая. Build-time loader допустим, если работает при prerender. Не строить API в React Router.
- Ни отдельного backend, ни БД, ни CMS, ни serverless-функций.

## 4. Project structure

Базовая структура согласована; это целевой ориентир, а не требование создать все пустые папки сразу. Названия отдельных файлов компонентов можно уточнять без изменения границ слоёв.

```text
mezgroup/
├── app/
│   ├── root.tsx
│   ├── routes.ts
│   ├── routes/
│   │   ├── site.tsx             # общая оболочка
│   │   ├── page.tsx             # Home и оставшиеся черновики
│   │   ├── start.tsx
│   │   └── not-found.tsx
│   ├── config/
│   │   ├── site.ts              # SITE_URL и общие технические настройки
│   │   ├── locales.ts           # допустимые locale и default
│   │   └── pages.ts             # ID, пути, статус публикации
│   ├── components/
│   │   ├── AboutCompany.tsx
│   │   ├── OurTeam.tsx
│   │   ├── Culture.tsx
│   │   ├── layout/               # Header, BurgerMenu, Footer, AboutLayout, CompanyNavigation
│   │   ├── ui/                   # reusable primitives
│   │   └── sections/
│   │       ├── shared/              # Statistics, CompanyOverview, Workflow, StorySplits, FeaturedProjects, ContactCTA
│   │       ├── team/TeamHierarchy.tsx
│   │       ├── culture/CultureStory.tsx
│   │       └── home/
│   │           ├── VideoHero/
│   │           ├── SecondHero/
│   │           ├── CompanyValues/
│   │           ├── CustomerSegments/
│   │           ├── FeaturedProjects/
│   │           ├── ProductCategories/
│   │           ├── BrandCulture/
│   │           ├── Team/
│   │           └── ContactCTA/
│   ├── content/
│   │   ├── az.ts
│   │   ├── ru.ts
│   │   ├── en.ts
│   │   ├── shared.ts
│   │   └── index.ts
│   ├── styles/
│   │   ├── globals.css
│   │   ├── home.css
│   │   ├── company.css
│   │   └── components.css
│   ├── lib/                      # cn, route/SEO helpers as needed
│   │   └── cn.ts
│   ├── hooks/                    # only when needed
│   └── types/                    # shared content contracts as needed
├── public/
│   ├── images/
│   ├── videos/
│   ├── fonts/
│   └── icons/
├── scripts/
│   ├── build-images.ts
│   ├── validate-content.ts
│   ├── media.ts                 # allowed optimized files and fonts
│   ├── generate-sitemap.ts      # sitemap.xml + robots.txt in build/client
│   └── verify-build.ts
├── tests/
│   └── smoke.spec.ts            # Playwright после рабочего каркаса
├── react-router.config.ts
├── vite.config.ts
├── tsconfig.json
├── package.json
├── pnpm-lock.yaml
├── .gitignore
├── README.md
├── REQUIREMENTS.md
├── ARCHITECTURE.md
├── ROADMAP.md
└── AGENTS.md
```

Допустимо добавить минимальный locale-layout и служебный route/404 для реализации маршрутизации. Вложенность layout в коде не меняет Flat Architecture публичных страниц. `sitemap.xml` генерируется на этапе сборки или подготовки публикации из общего источника URL, а не поддерживается вручную отдельно от маршрутов.

### Single route and site registry

- `config/site.ts`: единственный источник точного публичного `SITE_URL` (или чтение публичной переменной конфигурации). Не хранит бизнес-тексты, контакты или секреты.
- `config/locales.ts`: список `az`, `ru`, `en`, default `az`, тип Locale и проверка допустимости.
- `config/pages.ts`: стабильные ID восьми страниц, общие сегменты URL, порядок навигации и статус готовности к публикации. Статус учитывает полноту всех языковых версий; пока страница не утверждена, не считать её опубликованной. Подписи берутся из `content/` по ID.
- `routes.ts` использует общую конфигурацию, связывая записи с фактическими route modules. Prerender, меню, Footer, переключатель языка, canonical/hreflang и sitemap используют те же ID и URL. Не создавать собственный routing engine и не дублировать списки путей в разных файлах.
- Для локального прототипа допустимы все восемь маршрутов с явно временным контентом. Релизный режим формирует только согласованные публичные маршруты: черновики исключаются из production prerender, sitemap, hreflang и публичной навигации; их прямое открытие на хостинге не должно отдавать публичный контент с HTTP 200. Если владелец отдельно разрешит доступный черновик, требуется noindex и отсутствие в публичной навигации/sitemap/hreflang. Не блокировать noindex через robots.txt.
- На Home ссылки на ещё не опубликованные страницы сохраняются в прототипе; перед релизом исключить нерабочие переходы (не вести на 404), не менять утверждённую структуру секций без согласия. Разделение режимов — локальная проверка/релиз, не отдельное staging-окружение.
- Состояние готовности задаётся явно владельцем/после проверки материалов; не вычислять автоматически из наличия текста. В `config/pages.ts` полный список называется `registry`, а `pages` учитывает режим сборки. Все потребители маршрутов используют этот список. Восемь пунктов меню включают Our Team.

### Режимы статической сборки

- `pnpm dev` и `pnpm build` задают `MEZ_BUILD=draft` независимо от `NODE_ENV` и игнорируют `SITE_URL`. Все 24 URL имеют noindex. Локально доступны неподтверждённые материалы черновиков. `pnpm preview` раздаёт последнюю сборку из `build/client/`, `pnpm verify:build` по умолчанию проверяет локальный режим.
- `pnpm build:release` явно задаёт `MEZ_BUILD=release`, проверяет контент, собирает SSG, генерирует sitemap.xml и robots.txt и проверяет результат. Для повторной проверки этого же артефакта использовать `MEZ_BUILD=release pnpm verify:build` с тем же `SITE_URL`. Не публиковать содержимое каталога после неуспешной команды. Обе сборки используют один каталог.
- Пустой список и отсутствие Home блокируют релиз из-за перенаправления корня на /az. Частичный выпуск также заблокирован до согласования разделения словарей и медиа. Фильтрация маршрутов сама по себе оставляет неопубликованные материалы в клиентском JS и файлах public. Блокировка действует до запуска сборщика, включая случаи с недоступной целью CTA.
- В браузер через Vite передаются только режим и проверенный публичный origin. Сохранены ограничения `server.fs.deny`, включая `MEZ_Photos/`. Исходники и приватные данные запрещены и в public. Карта использует no-referrer, WhatsApp при клике получает origin и зарегистрированный путь без query и fragment.

### Phase 3.1 — About (16.12.2026)

Владелец расширил ADR-012 с семи до восьми страниц и уточнил ADR-014, 042 и 047. Ранее все страницы входили в основную навигацию. Теперь `showInMenu` и `footerColumn` задают видимость независимо от `published`. Team включена в меню и колонку Company Footer (решение владельца 18.12.2026). Поле `companyOrder` задаёт состав и порядок ссылок внутри About. Публичный релиз по-прежнему требует одобрения контента.

Два layout-маршрута без сегмента сохраняют плоские URL. SiteLayout проверяет язык и конечный ID, рендерит Header, Outlet и Footer. AboutLayout сохраняет CompanyNavigation и передаёт контекст страницы через Outlet. Конечные модули определяют H1. Root формирует метаданные по ID и языку через `content/seo.ts` в исходном HTML. Для релиза добавляются canonical, три взаимных hreflang и Open Graph. В `socialImages` добавляются только согласованные превью. Страницы ошибок и служебный index.html сохраняют noindex. Смена контента следует за URL, включая прямой вход, историю и выбор языка.

Общие данные команды и историй связываются с переводами по ID. Уровни строятся по `level` и `order`, пропорции десктопных изображений Culture задаёт `ratio`. Home и About получают единый набор показателей через `getStatisticsContent`. Общая Statistics использует CountUp и собственный контракт. Стили раздела изолированы в `company.css`. About Company (18.12.2026) собирается через `getAboutContent`: направления, этапы поставки и заказчики связаны с переводами по ID (`aboutDirections`, `supplySteps`, `aboutClients`), иконки выбирает страница. Этапы поставки и процесс Services используют общий модуль `Workflow`, стили которого лежат в `components.css`; при шести шагах и более на десктопе шаги идут двумя рядами по три.

## 5. Content architecture and dependencies

### Single content directory

| File | Responsibility |
|---|---|
| `az.ts`, `ru.ts`, `en.ts` | Одинаковая типизированная форма: navigation, company (about, team, culture), footer и остальные общие подписи; метаданные SEO соответствующих страниц |
| `images.ts` | Генерируемый реестр путей, размеров и ширин WebP. Входит в Git вместе с оптимизированными файлами |
| `shared.ts` | Языконезависимые данные: стабильные ID категорий и проектов, ссылки на медиа, подтверждённые числовые показатели, публичный WhatsApp, соцсети, контакты |
| `index.ts` | Единая точка выбора и сборки нужного локализованного контента |

Данные локализуемых сущностей связываются по стабильным ID, не по переведённому заголовку или индексу массива. Для изображений локализуем alt/подписи при необходимости. Общие поля не дублировать в трёх файлах; общая схема TypeScript проверяет обязательные переводы. Совпадение ID и полнота переводов обязательны. Общие ID выводятся из единого источника в `shared.ts` (`as const` и производные union types); локализованные словари категорий/проектов проверяются через `Record<Id, Copy>` и `satisfies` либо эквивалентную строгую схему. Не обходить проверку через небезопасные assertions. `pnpm typecheck` обязателен перед релизом: сам Vite не гарантирует проверку типов. Не использовать выдуманные факты как fallback.

Не хранить всю языковую базу в глобальном state. При небольшом объёме достаточно простого доступа по языку. Измерить фактический bundle после сборки: проверить, не включены ли без нужды все три локали. Если объём или сопровождение действительно станут проблемой, можно разделить `content/` по страницам/языкам и при необходимости загружать их раздельно, не меняя публичные маршруты. Сейчас структуру не усложнять.

### Content validation

В `app/content/shared.ts` значения `companyFacts` задают год основания, число контрактов, заказчиков, направлений и границы периода закупок. Период меняется вручную. `companyMetrics` определяет порядок, ID и суффиксы счётчиков. Словари AZ/RU/EN используют те же факты для текста и SEO. Количество карточек Products и год в копирайте независимы от показателей.

В `scripts/validate-content.ts` карта `pageMaterials` связывает страницы с флагами `confirmedContent`. Флаг `metrics` обязателен для Home и About (Statistics), Services (текст) и Portfolio (текст, SEO и общая секция проектов). Повторное использование материалов Home учитывается через `homeContent`. Для всех страниц требуются права на медиа, логотип и шрифты (`mediaRights`). Изменять подтверждения и `published` только по решению владельца. При изменении фактов повторно согласовать их до выпуска.

`pnpm validate:content` запускает небольшой `scripts/validate-content.ts` средствами Node/TypeScript без дополнительных validation frameworks. Проверки: уникальные стабильные ID, соответствие словарей общим ID, обязательные поля и непустые SEO-тексты опубликованных страниц, наличие локальных медиафайлов по указанным путям, очевидные placeholder-значения. В локальном прототипе временный контент допустим и явно помечен; в релизной проверке ошибки опубликованного контента блокируют публикацию. Скрипт не может подтвердить правдивость текста, номера, проектов, авторских прав или качество переводов — это проверяет владелец/клиент. Достаточно одного небольшого валидатора, не создавать CMS или схемный движок.

```mermaid
flowchart LR
    A[URL / locale] --> B[Route / layout]
    C[Local content] --> D[Content access]
    D --> B
    B -->|Typed props| E[Section components]
    E --> F[Reusable UI]
```

### Dependency direction

- Route/layout выбирает язык и контент, компонует секции и метаданные.
- Секции получают типизированные props, используют общие UI-компоненты и стили. Не импортируют целиком `az.ts`, не определяют язык самостоятельно, не зависят от Django или HTTP.
- UI-примитивы не зависят от конкретных страниц или бизнес-данных. Общие helpers не импортируют страницы.
- Content содержит данные, а не JSX, обработчики событий или представление. Избегать циклических импортов.
- Локальный `useState` подходит для меню/слайдера. Глобальное управление состоянием (Redux, Zustand) не требуется.

### Future Django migration

Сегодня: `local files -> content/index.ts -> route -> props -> UI`.
В будущем: `Django + DRF -> API client / mapping -> route or client data loader -> props -> UI`.

Стабильные ID и типизированные контракты позволят переиспользовать UI. Если форма API отличается, преобразовывать ответ в нужную модель на границе доступа к данным. При динамических запросах добавятся loading/error states и, возможно, новые правила рендеринга; отсутствие изменений UI не гарантируется.

API client, repository interfaces, mock backend, ORM и серверную авторизацию сейчас не создавать. При появлении каталога оценить SSG с пересборкой, CSR для актуальных данных или SSR для динамических публичных страниц. Django отвечает за бизнес-логику и данные; DRF — HTTP API. PostgreSQL, Django Admin и Docker — кандидаты будущего этапа, не текущие зависимости.

## 6. Styling architecture

Сохраняем CSS-first подход из предыдущего проекта владельца, но адаптируем под Vite вместо Next.js. Конкретные версии прежнего проекта не копируем.

- `globals.css`: импорт Tailwind и `components.css` (корректный порядок CSS imports), `@theme` для utility-токенов, `:root` с семантическими CSS-переменными, `@layer base` для общих стилей. Подключение один раз в root.
- `components.css`: `@layer components`, семантические классы повторяемой типографики, кнопок, контейнеров и состояний; `@apply` там, где он упрощает повторное использование; native CSS для нестандартных эффектов.
- JSX: Tailwind utilities для layout, flex/grid, spacing, sizing, breakpoints и адаптивности. Не дублировать дизайн-токены хардкодом по компонентам.
- `cn.ts`: `clsx` + `tailwind-merge` для условных классов и переопределений Tailwind utilities. Не ожидать автоматического разрешения конфликтов произвольных семантических CSS-классов. Для Tailwind v4 выбрать совместимую ветку `tailwind-merge` (v3+ при подтверждённой совместимости конкретных версий); проверить custom tokens и сохранить lockfile. Не дублировать одну визуальную ответственность между семантическими классами и utilities без причины; осознанные локальные переопределения допустимы. Число семантических классов не ограничиваем искусственно.
- `@tailwindcss/vite` — интеграция CSS-first Tailwind с Vite; без отдельного tailwind.config и без дублирующего PostCSS-пайплайна, если нет реальной необходимости.
- Шрифты — локальные WOFF2 через CSS, при наличии разрешённых файлов и поддержки AZ/RU/EN. Не использовать `next/font`.
- Dark mode не входит в текущий scope. Не вводить его автоматически из примера прошлого проекта.
- Сначала базовый layout и доступность; сложные motion/scroll effects, GSAP/Motion и архитектуру анимаций обсудить после прототипа. Простые CSS-состояния и функциональный слайдер допустимы сразу.

## 7. Internationalization

- Supported locales: `az | ru | en`; default `az`.
- URL — единственный источник текущего языка. Все ссылки на внутренние страницы сохраняют префикс. Переключатель в Header меняет только locale, оставляя страницу; использовать реальные ссылки для навигации.
- `/` направляет на `/az` независимо от языка браузера; механизм host redirect уточняется при публикации. Не использовать автоматическое перенаправление по Accept-Language.
- Неизвестные языки и пути не превращать в молчаливый fallback; показывать 404. Не допускать дублированного индексируемого контента без префикса.
- Устанавливать `<html lang>` в `root.tsx` при первоначальном рендере каждого URL, опираясь на валидированный locale из активного маршрута или URL. Не полагаться на наличие `params.lang` в корневом маршруте: выбрать поддерживаемый установленной версией механизм. Для неизвестного/отсутствующего locale и ErrorBoundary использовать безопасный default `az`; это только язык ошибки, а не перенаправление неизвестного URL на существующую страницу. Проверить исходный HTML всех трёх языков и 404 без JS. Локализовать title/description/alt.
- Не нужна отдельная i18n-библиотека, глобальный Language Context или localStorage. Общие layout-компоненты получают locale через параметры/данные маршрута.
- Burger Menu и Footer используют реальные ссылки с `href` на опубликованные страницы. Ссылки меню присутствуют в исходном HTML даже при закрытом меню; не удалять весь nav условным рендером по `isOpen`. Закрытое меню скрывать CSS и исключать из клавиатурного фокуса/дерева доступности подходящим способом (например `inert`); при открытии восстановить доступность, синхронизировать `aria-expanded`, управлять фокусом и Escape. Footer дополнительно содержит доступные ссылки на опубликованные страницы с назначенной колонкой. Burger Menu сохраняется на десктопе и мобильных.

## 8. SEO architecture

| Requirement | Implementation / rationale |
|---|---|
| SSG | Смысловой HTML и навигация доступны в исходном документе; не полагаться на выполнение JS поисковиком |
| Metadata | Уникальные title, description, OG title/description/image при наличии; хранить текст рядом с локализованной страницей |
| Canonical | Абсолютный self-referencing URL каждой опубликованной языковой страницы; единая политика trailing slash |
| Hreflang | Взаимные ссылки на опубликованные эквиваленты AZ/RU/EN, включая саму страницу; x-default допустим на AZ при согласованной схеме |
| Sitemap | `scripts/generate-sitemap.ts`: генерировать в статический output из реестра готовых canonical URL и подтверждённого `SITE_URL` |
| Robots | Разрешать обход публичных страниц и необходимых ресурсов; robots.txt не использовать как замену noindex |
| Empty / draft pages | Исключать из sitemap и hreflang опубликованных страниц; noindex при необходимости доступности черновика. Не блокировать краулинг noindex-страницы через robots.txt |
| Semantics | h1 по смыслу страницы, последовательная иерархия, main/nav/header/footer, реальные ссылки, описательные alt |
| Structured data | Organization (или более точный тип при подтверждённых данных); не добавлять фиктивные отзывы, рейтинги, товары и цены |
| 404 | Понятная страница ошибки и HTTP 404 на выбранном хостинге; не маскировать отсутствующие URL глобальным SPA fallback с 200 |
| Search Console | После публикации и подтверждения владения доменом; sitemap submission, индексация, диагностика SEO |

Не обещать конкретные позиции Google. При подготовке текстов учитывать ключевые фразы из брифа естественно и только по реально представленным категориям. Точный публичный домен не указан в архитектурных обсуждениях; не подставлять пример как подтверждённый адрес.

**GA4, GTM, события аналитики и маркетинговые трекеры не устанавливать.** Search Console — отдельная SEO-задача и не требует GA4.

В `app/config/site.ts` поле `approvedOrigin` пустое до подтверждения владельца. После согласования указать точный HTTPS origin без завершающего слеша. Переменная окружения `SITE_URL` обязательна для релиза и должна совпадать с ним после удаления единственного допустимого конечного слеша. Не допускаются IP, localhost, демонстрационные и тестовые домены, нестандартный порт, credentials, путь, query или fragment. Проверка синтаксиса не подтверждает владение DNS. Canonical URL без конечного слеша, поведение редиректов проверить у хостинга. Список URL sitemap строится из реестра без дат. Robots разрешает обход и указывает абсолютный адрес sitemap.

WhatsApp: ссылка `https://wa.me/<number>?text=...` строится из подтверждённого публичного номера и URL-encoded локализованной стартовой фразы (AZ/RU/EN) с указанием сайта и исходной страницы. Тексты — в `content/`, общий номер — в `shared.ts`. Пользователь может изменить сообщение; это не отслеживание кликов и не полноценная аналитика. Без подтверждённого номера не активировать CTA в прототипе и не публиковать неработающий контакт.

## 9. Performance and accessibility

- Hero video — основной риск: оптимизированный MP4 (WebM при необходимости), poster, разумная политика preload, muted/playsInline для фонового autoplay; предусмотреть fallback при запрете autoplay и reduced motion. Не блокировать основной текст загрузкой видео.
- MP4 подготавливать с `ffmpeg -movflags +faststart` (или эквивалентным размещением метаданных в начале); облегчённое мобильное видео либо статичный poster, в том числе при доступном сигнале save-data и reduced motion. Preload poster с `as="image"`/высоким приоритетом применять только если измерения подтверждают его роль как важного LCP-ресурса; избегать двойной загрузки. Если автоанимация/видео длится более пяти секунд параллельно с другим контентом, предусмотреть доступный механизм паузы/остановки/скрытия согласно применимым требованиям WCAG; reduced motion не заменяет такой контроль.
- Решение владельца от 18.12.2026. Локальные мастера `MEZ_Photos/` остаются вне Git. При замене материалов запустить `pnpm images` (Node, macOS `sips` для размеров и `cwebp` для кропа и кодирования). Карта в `scripts/build-images.ts`, результат в `public/images/<модуль>/<имя>-<ширина>.webp` и `app/content/images.ts`. Обычная сборка обходится без мастеров.
- WebP 640, 960, 1280, 1920 px, для двух Hero также 2560 px и вертикальные источники через `picture`. Предел — ширина подготовленного файла после кропа. Для портретов 4:5 включается и точная ширина кропа. Валидатор проверяет каждый файл из `srcset`.
- Hero video: мастера в `MEZ_Photos/Videos/` (HLG, BT.2020). `pnpm videos` (ffmpeg из Homebrew) пишет `public/videos/hero-{desktop,tablet,mobile}.mp4` (H.264, BT.709, 30 fps, без звука, faststart) и первый кадр каждого варианта в `MEZ_Photos/Videos/posters/`; затем `pnpm images` строит WebP-постеры. Вариант выбирается по пропорциям экрана: до 2:3 — 9:16, до 6:5 — 4:5, шире — 16:9. Видео подгружается после гидрации, при reduced motion и Save-Data только по кнопке воспроизведения; кнопка паузы видна всегда.
- Hero poster/LCP-ресурс не lazy-load; остальные фотографии — lazy loading где уместно; responsive `srcset`/`sizes`, WebP, корректные размеры/aspect-ratio для предотвращения layout shift.
- Шрифты WOFF2, разумное число начертаний, `font-display`; SVG для подходящих иконок. Не тянуть лишние библиотеки/медиа.
- Использовать route-based code splitting фреймворка. Не внедрять искусственный глобальный state или network caching library без потребности.
- Клавиатурное управление меню и слайдером, видимый focus, корректные aria-атрибуты, управление фокусом при открытии/закрытии меню, достаточный контраст.
- Цели CWV: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Lighthouse и DevTools — локальная диагностика; INP/CWV в реальных условиях оцениваются после публикации по доступным полевым данным. Проверять мобильное устройство, не только быстрый desktop.
- Детальная анимационная оптимизация после функционального прототипа.

### Performance budget (предварительные ориентиры)

| Resource | Target |
|---|---:|
| Initial JavaScript (gzip, включая нужные chunks) | ≤ 200 КБ |
| Initial CSS (gzip) | ≤ 50 КБ |
| Hero poster | ≤ 200 КБ |
| Hero video — mobile | ≤ 2 МБ |
| Hero video — desktop | ≤ 5 МБ |
| Загружаемые шрифты | ≤ 150 КБ |

Проверять реальные размеры после получения медиа и на этапе оптимизации. Превышение — предупреждение и повод для обоснования/оптимизации, не автоматический запрет сборки. Не жертвовать читаемостью, доступностью или утверждённым качеством изображения ради формальной цифры.

## 10. Security

- HTTPS при публикации; HSTS после проверки HTTPS. Security headers на хостинге: CSP (в том числе frame-ancestors), X-Content-Type-Options, Referrer-Policy. CSP проверить на реальных ресурсах, не копировать непротестированную политику.
- Только публичные данные в frontend bundle, `public/` и Git-репозитории. Никаких приватных ключей, токенов, внутренних документов, клиентских персональных данных; `.env` и секреты не коммитить. Переменные, попавшие в client bundle, публичны.
- Не вставлять непроверенный HTML из контента; внешние ссылки проверять, при открытии новой вкладки использовать безопасное rel.
- `pnpm audit` перед релизом; анализировать находки, не выполнять слепой major upgrade/force fix.
- Нет форм, БД, авторизации: CAPTCHA, JWT/OAuth, rate limiting приложения и серверная бизнес-защита сейчас не требуются.

## 11. Infrastructure and deployment

```text
Local VS Code / localhost -> GitHub (source) -> manual build
-> local check of build/client -> manual upload -> static hosting + domain + HTTPS
```

- Разработка локально, GitHub для контроля версий; `pnpm-lock.yaml` коммитить, сборку и node_modules игнорировать.
- CI/CD, GitHub Actions, Docker, staging/отдельная тестовая инфраструктура не нужны.
- Проверка production build локально обязательна; это не отдельное окружение и не работающий production Node.js сервер.
- Команды (ориентир для scripts при инициализации): `pnpm dev`, `pnpm typecheck`, `pnpm build`. Для preview выбрать способ локальной раздачи именно статического output; не полагаться только на dev-server.
- Хостинг выбирается и покупается позднее; уже на Foundation составить короткий список потенциально совместимых провайдеров и проверить их возможности по документации. Не настраивать DNS, аккаунты или deployment. Требования: static output целиком (включая `.data`), чистые прямые URL и согласованный trailing slash, HTTP 301/308 `/` → `/az`, настоящие HTTP 404 (включая неизвестный locale и отсутствующие файлы), HTTPS, security headers, раздача медиа и поддержка восстановления версии. Проверка на реальном провайдере — при публикации. Домен уже есть; точное имя и DNS-доступ подтвердить. Ничего не деплоить автоматически.

### Static hosting contract

| Request | Expected on public host |
|---|---|
| `/` | 301/308 → `/az` |
| `/az`, `/ru/about`, `/en/products` (если опубликованы) | 200, соответствующий HTML |
| Альтернативная форма trailing slash | Единый canonical URL; redirect при поддержке хостингом |
| `/de/products`, `/unknown`, неопубликованная страница | 404, не SPA fallback с 200 |
| Существующий `.data`/asset | 200, правильный файл и тип содержимого |
| Отсутствующий `.data`/asset | 404, не HTML с 200 |

На Foundation сначала собрать минимальный каркас с несколькими реальными локализованными маршрутами, раздать весь `build/client/` обычным статическим сервером (не `pnpm dev` и не catch-all SPA). Проверить прямой вход, F5, переходы, View Source/curl, `<html lang>`, `.data` и отсутствие hydration errors. Если локальный сервер не имитирует redirects/404 хостинга, явно указать границу теста, не заявлять, что production проверен. При полном релизе повторить проверку всех опубликованных URL и реального хостинга.

### Release and rollback

Ручной релиз: фиксируем commit/tag по разрешению владельца → релизные проверки → сохраняем версионированный полный артефакт статической сборки (с HTML, JS, CSS, `.data`, медиа и релизной конфигурацией/инструкцией хостинга) → ручная публикация → smoke-check на домене. Хранить хотя бы предыдущую проверенную сборку отдельно от исходников или пользоваться версионированием хостинга. При критической ошибке восстановить предыдущую версию вместе с соответствующими redirects/headers и проверить сайт повторно. При первом релизе предыдущего артефакта ещё нет. Не вводить CI/CD, автоматический rollback или staging.

## 12. Quality gates and testing

Три уровня, запускаются локально. Не нужны сотни unit-тестов, Jest, моки и дополнительная инфраструктура.

1. Static checks: `pnpm typecheck` (полноценная проверка типов и route type generation при необходимости), `pnpm lint` (ESLint с минимальной конфигурацией), `pnpm validate:content`. Проверки должны завершаться ненулевым кодом при реальных ошибках.
2. Build verification. `scripts/verify-build.ts` сверяет HTML, lang, H1, метаданные, навигацию, ссылки и ресурсы с реестром. В релизе проверяются sitemap, robots, Open Graph, соответствие медиа файлам public и признаки заглушек или приватных данных. Разрешены только ожидаемые документы, ресурсы манифеста и перечень `scripts/media.ts`. Сейчас нет loaders, поэтому неожиданные `.data` и другие дополнительные файлы блокируют сборку. При изменении формата манифеста или появлении данных обновить проверку. Проверка ориентирована на разметку текущего SSG и не гарантирует обнаружение всех секретов. HTTP-статусы проверяются отдельно. `pnpm check:release` запускает typecheck, lint, `build:release` и один `test:smoke` в режиме release. Команда допустима только после отдельного разрешения владельца на финальный smoke-прогон всего сайта. Остальные команды сборки и проверки Playwright не запускают.
3. Browser smoke tests: минимальный Playwright (`tests/smoke.spec.ts`, команда `pnpm test:smoke`). Один прогон на финальной сборке всего сайта по подтверждению владельца. Тестировать статический output: прямой вход/F5, переходы по опубликованным ссылкам, смена языка с сохранением страницы, открытие/закрытие меню (включая клавиатуру), слайдер при наличии данных, корректность WhatsApp href без отправки сообщений, отсутствие console/hydration errors и критичных проблем мобильной навигации. Unknown URL/locale и отсутствующий ресурс проверять на корректном статическом сервере/хостинге. Ручная проверка Chrome и Safari, визуального качества и доступности остаётся обязательной перед релизом.

После небольшого изменения запускать релевантные проверки. После значимых изменений конфигурации, маршрутов или контракта контента выполнять статические проверки и проверку сборки. Не ослаблять проверки ради зелёного результата. `pnpm audit` и Lighthouse/DevTools — перед публикацией; бюджеты производительности рекомендательные. Реализацию scripts и тестов добавлять по этапам из `ROADMAP.md`, а не создавать пустые файлы заранее.

## 13. Architecture Decision Log

Approved — действует для v1; Deferred — решение отложено; Future — только возможное развитие.

| ADR | Decision | Status |
|---|---|---|
| 001 | Corporate Showcase Website | Approved |
| 002 | AZ / RU / EN | Approved |
| 003 | No CMS / admin panel | Approved |
| 004 | No e-commerce | Approved |
| 005 | No database | Approved |
| 006 | Product categories only | Approved |
| 007 | No backend | Approved |
| 008 | WhatsApp only for inquiries | Approved |
| 009 | File-based content | Approved |
| 010 | No site search | Approved |
| 011 | Flat Architecture | Approved |
| 012 | Eight main pages (previously seven) | Approved |
| 013 | Home section structure | Approved |
| 014 | Burger Menu navigation — seven entries | Approved |
| 015 | Home-first development | Approved |
| 016 | Vite + React | Approved |
| 017 | TypeScript | Approved |
| 018 | React Router Framework Mode | Approved |
| 019 | SSG + CSR, no request-time SSR | Approved |
| 020 | Modular frontend | Approved |
| 021 | Python + Django + DRF | Future |
| 022 | Animation architecture after prototype | Deferred |
| 023 | Project folder architecture | Approved |
| 024 | Content inside project | Approved |
| 025 | Data-driven components | Approved |
| 026 | Hybrid CSS architecture | Approved |
| 027 | Tailwind + CSS variables + component layer | Approved |
| 028 | No separate i18n library | Approved |
| 029 | Unified content directory | Approved |
| 030 | Locale URL prefixes /az, /ru, /en | Approved |
| 031 | AZ default | Approved |
| 032 | SEO architecture | Approved |
| 033 | Performance architecture | Approved |
| 034 | Security architecture | Approved |
| 035 | GitHub | Approved |
| 036 | Manual build and deployment | Approved |
| 037 | No CI/CD / staging | Approved |
| 038 | Hosting provider | Deferred |
| 039 | Home-first implementation roadmap | Approved |
| 040 | Google Search Console for SEO after launch | Approved |
| 041 | No GA4 / analytics in v1 (latest scope change) | Approved |
| 042 | Central site / locale / page registry with navigation visibility | Approved |
| 043 | Strict translation ID contracts and mandatory typecheck | Approved |
| 044 | Local content validation and release gate | Approved |
| 045 | Foundation static smoke test and early hosting compatibility review | Approved |
| 046 | Initial HTML lang, safe error locale and true HTTP 404 | Approved |
| 047 | Crawlable accessible Burger Menu and Footer links, Team via About and Home | Approved |
| 048 | Compatible Tailwind / tailwind-merge and explicit styling boundaries | Approved |
| 049 | Localized WhatsApp prefilled text, no tracking | Approved |
| 050 | SITE_URL validation and generated sitemap/build verification | Approved |
| 051 | Minimal local testing: static checks, build checks, Playwright smoke | Approved |
| 052 | Manual release artifact retention and rollback | Approved |
| 053 | Advisory performance budget and accessible optimized video | Approved |
| 054 | Agent quality rules and single-source documentation | Approved |
| 055 | Split content by page/locale only when measured need arises | Future |

Неутверждённые детали реализации: точные версии, хостинг, production domain/redirect/header config, фактический контент, анимационная библиотека и детальные страницы кроме Home. Утверждённые решения меняются только с разрешения владельца проекта.
