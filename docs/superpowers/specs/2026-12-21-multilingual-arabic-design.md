# Āfāq (آفاق) Multilingual & Arabic Localization Design

## 1. Intent & Why

Transform **Āfāq (آفاق)** from a monolingual English Next.js application into a **multilingual** platform built for future language expansion, with immediate focus on delivering a **100% accurate, idiomatic Modern Standard Arabic (العربية الفصحى)** experience across UI, scientific astronomy content, and Qur'an & Space reflections—complete with full RTL support and a Globe-icon language switcher in the Navbar.

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Extensible i18n foundation:** Support `ar` (Arabic) and `en` (English) immediately through a typed locale registry and modular dictionary/data architecture so additional languages can be added later without refactoring pages or routes.
- **100% Modern Standard Arabic accuracy:** Translate all static UI copy, navigation, metadata, errors/404, and all static astronomy/Qur'an datasets into accurate, scholarly Modern Standard Arabic (الفصحى) using proper astronomical terminology (e.g., الكواكب القزمة، السدم، الثقوب السوداء، الانزياح الأحمر، المدار الإهليلجي).
- **Navbar Globe switcher:** Add a planet/globe icon (`Globe` from `lucide-react`) in the Navbar (accessible on both desktop and mobile) allowing users to switch languages cleanly.
- **Full RTL & Arabic typography:** Dynamically set `<html lang dir>`, load an Arabic Google Font (`Cairo`) alongside `Inter` and `Space Grotesk`, adapt sidebar side (`right` in RTL, `left` in LTR), mirror directional icons/borders/spacing using logical CSS (`start`/`end`, `ps`/`pe`, `rtl:rotate-180`), and neutralize `letter-spacing` on Arabic text so glyphs never separate.
- **Default to English (`en`):** Keep `"en"` as the default locale when no language cookie is set, with `"ar"` (and any future languages) one click away via the Navbar Globe icon.

### Non-Goals
- **Sub-path URL routing (`/ar/...`, `/en/...`):** Excluded to avoid relocating 27+ pages and rewriting every `<Link>` across the codebase; routes remain `/missions`, `/quran`, `/solarSystem/planets/[planetName]`, etc.
- **Live machine translation of external API prose:** Dynamic responses from NASA/external APIs (NASA APOD descriptions, Space News articles, OSDR research abstracts, external mission prose) are **not** passed through a third-party translation API. All surrounding UI labels, headings, filters, units, and states are localized, while untranslated external source text is rendered inside an explicit `dir="ltr" lang="en"` container when active locale is `ar`.
- **Canonical slug / API query changes:** Internal URL slugs (`mercury`, `m87-star`, `orion`) and internal API parameters (`/api/planets?name=Mars`) stay English/canonical so routing, `localStorage` saved items (`lib/exploration/storage.ts`), and API lookups never break across language switches.

### Anti-Goals
- Broken or disconnected Arabic glyphs caused by Tailwind `tracking-[0.2em]` / `tracking-[0.35em]` classes in RTL mode.
- Literal, unnatural, or colloquial Arabic translations of scientific astronomy concepts or Qur'anic commentary.
- Hardcoded `left-0` / `border-r` / unflipped directional arrows breaking the layout in RTL.

## 3. Constraints

- **Next.js 16.3.0 App Router:** `cookies()` from `next/headers` is asynchronous (`await cookies()`). Server Components read locale via an async helper; Client Components read locale from React Context.
- **Mixed Server & Client Pages:** Of ~33 `page.*` files under `app/`, roughly half are Server Components and half are `"use client"` pages. Both must receive the same active locale on initial SSR render and update cleanly on language switch without hydration mismatches.
- **Qur'anic Verses Integrity:** `data/QuranData.ts` contains Arabic Qur'anic verses (`verse`). These must remain verbatim in Arabic in all locales; only metadata/titles/questions/summaries/tafsirNote/scienceNote/boundary/reference are localized.
- **API-Backed Stat Keys:** Dynamic planet/moon/weather endpoints (e.g., `/api/planets?name=...`, `/api/moon`, `/api/sun`, `/api/space-weather`, `/api/solar-wind`, `/api/iss`, `/api/celestial-events`, `/api/meteor-showers`) return English JSON keys/labels; UI label mappings must translate known field labels/enums/units without changing API routes.

## 4. Approaches Considered & Selected

1. **Selected — Cookie + Server Helper + Client Context (`afaq_locale`):**
   - Stores selected locale in a client-readable cookie (`afaq_locale`, path `/`, max-age 1 year) and reads it on the server via `getServerLocale()` in `app/layout.tsx` and Server Component pages.
   - `LanguageProvider` wraps the app in `app/layout.tsx`, hydrates with `initialLocale` from the server (preventing hydration mismatch), updates the cookie + `<html lang>` + `<html dir>` on change, and triggers `router.refresh()` so Server Components re-render in the new locale.
   - **Why:** Fast and low-risk across 129 files, preserves all existing URLs and `localStorage` exploration bookmarks, works identically for SSR and Client Components, and scales trivially to additional languages.
2. **Rejected — Sub-path Locale Routing (`app/[lang]/...`):**
   - Requires moving every page under `app/[lang]/`, adding `proxy.ts` redirect logic, and updating every `<Link>` and `usePathname()` active-route check. Better for multi-URL SEO, but too invasive for the current scope.

## 5. Architecture & Technical Design

### 5.1 Core i18n Module (`lib/i18n/`)
- `lib/i18n/config.ts`:
  - `export const SUPPORTED_LOCALES = ["ar", "en"] as const;`
  - `export type Locale = (typeof SUPPORTED_LOCALES)[number];`
  - `export const DEFAULT_LOCALE: Locale = "en";`
  - `export const LOCALE_COOKIE_NAME = "afaq_locale";`
  - `export const LOCALE_META: Record<Locale, { label: string; nativeName: string; dir: "rtl" | "ltr" }>`
  - `hasLocale(value)` and `getDirection(locale)` helpers.
- `lib/i18n/server.ts`:
  - `getServerLocale(): Promise<Locale>` using `await cookies()` from `next/headers`.
  - `getServerTranslations()` returning `{ locale, dir, isRtl, dict }` for Server Components and metadata helpers.
- `lib/i18n/context.tsx`:
  - `"use client"` `LanguageProvider` accepting `initialLocale: Locale`.
  - `useLanguage()` hook exposing `{ locale, dir, isRtl, setLocale, dict }`.
  - `setLocale(nextLocale)`: writes `afaq_locale` cookie, updates `document.documentElement.lang` & `dir`, updates React state, and calls `router.refresh()`.
- `lib/i18n/dictionaries/`:
  - Modular domain files (`common`, `nav`, `home`, `about`, `explore`, `discover`, `solarSystem`, `missions`, `live`, `events`, `news`, `picOfDay`, `research`, `quran`, `myExploration`, `errors`) compiled into typed `ar` and `en` dictionaries so every key is compile-time typechecked against the English/Arabic schema.

### 5.2 Localized Datasets (`data/` & `lib/`)
- Keep canonical identifiers (`slug`, `id`, `href`, `image`, numeric coordinates/measurements) shared once in existing data modules, and layer localized copy via `Locale`-keyed helper getters (e.g., `getLocalizedPlanets(locale)`, `getLocalizedDiscoveries(locale)`, `getLocalizedQuranArticles(locale)`, `getLocalizedConstellations(locale)`, `getLocalizedBlackHoles(locale)`, etc.) or localized dictionary overlays mapped by `slug`/`id`/`number`.
- Audit and cover all 20 files in `data/` (including checking whether `CometsData.ts` vs `CometsDataa.ts` are both used and localizing whichever are active) plus `lib/black-holes/catalog.ts` and `lib/astronomy/constellations.ts`.
- Keep existing exported English arrays available if any route/component expects default imports during incremental migration, or migrate all consumers cleanly to localized getters.

### 5.3 Navbar Globe Switcher (`components/ui/Navbar/LanguageSwitcher.tsx` + `Navbar.tsx`)
- Add a dedicated `LanguageSwitcher` component rendered in `Navbar.tsx`:
  - Uses the `Globe` icon from `lucide-react`, styled to match the Navbar's cosmic glass/purple aesthetic (`rounded-full`, subtle glow/border).
  - Visible in the desktop Navbar actions (beside the navigation/Explore button) **and** in the mobile top bar (next to the menu toggle) so it is always reachable without opening a drawer.
  - Clicking opens a clean dropdown menu listing supported languages (`العربية` / `English`, extensible automatically from `SUPPORTED_LOCALES`) with the active locale highlighted and checkmarked.

### 5.4 Typography, RTL Layout & CSS (`app/layout.tsx`, `app/globals.css`, UI Components)
- **Fonts (`app/layout.tsx`):** Import `Cairo` (`subsets: ["arabic", "latin"]`, `variable: "--font-cairo"`) via `next/font/google` alongside `Inter` and `Space_Grotesk`. Apply `${inter.variable} ${spaceGrotesk.variable} ${cairo.variable}` to `<body>`.
- **Root HTML (`app/layout.tsx`):** Read `const locale = await getServerLocale()` and render `<html lang={locale} dir={getDirection(locale)}>`. Wrap children with `<LanguageProvider initialLocale={locale}>`.
- **CSS Rules (`app/globals.css`):**
  - Under `html[dir="rtl"]`, set `--font-sans: var(--font-cairo), var(--font-inter), sans-serif` and `--font-display: var(--font-cairo), var(--font-space-grotesk), sans-serif` so headings, buttons, and body automatically use `Cairo`.
  - Under `html[dir="rtl"]`, reset wide Tailwind tracking (`[class*="tracking-"] { letter-spacing: 0 !important; }`) or provide a clean opt-out class `.font-latin-code` for Latin identifiers/codes so Arabic ligatures never break.
- **Sidebar & Directional Components:**
  - `AppSidebar.tsx` & `components/ui/sidebar.tsx`: Pass `side={isRtl ? "right" : "left"}`, convert `left-0` / `border-r` to logical `start-0` / `border-e` (or directional variants), and ensure Sheet mobile drawer opens from the right in RTL.
  - Replace hardcoded `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-`/`text-left` in UI components with logical utilities (`ms-`/`me-`/`ps-`/`pe-`/`start-`/`end-`/`text-start`) where layout depends on reading direction, and flip directional arrows (`→`, `ArrowRight`, `ArrowLeft`) in RTL (`rtl:rotate-180` or `<ArrowLeft>`/`<ArrowRight>`).

### 5.5 Dynamic Metadata & Client-Only Considerations
- Convert static `export const metadata` in `app/layout.tsx` (and any page `metadata` exports) to `generateMetadata()` using `getServerLocale()` so `<title>` and `<meta name="description">` reflect the active language (`آفاق — استكشف الكون` vs `Āfāq — Explore the Universe`).
- For external API-driven pages (`/news`, `/picOfDay`, `/research`, `/research/[id]`, `/missions`, `/missions/[mission]`, `/live`, `/events`, `/solarSystem/planets/[planetName]`, `/solarSystem/moons`):
  - Localize all static headings, tabs, buttons, search placeholders, filter labels, stat titles, units, empty states, loading skeletons, and error pages.
  - Map known API enum/category values (e.g., moon phases, planet classifications, solar wind/space weather statuses, meteor shower names/months, constellation regions) to Arabic labels.
  - Render untranslated external English paragraphs (APOD explanation, NASA news summaries, research abstracts) with `dir="ltr"` and `lang="en"` styling so English text renders cleanly inside the RTL page.

### 5.6 Cross-Language Saved Items (`lib/exploration/` & `app/(pages)/my-exploration/page.tsx`)
- Keep `localStorage` (`afaq_saved_items`) storage format backwards-compatible (`id`, `type`, `title`, `href`, `savedAt`, etc.).
- Create a centralized `(type, id) -> localizedTitle` resolver (`lib/i18n/savedItems.ts` or within `lib/exploration/`) covering all savable static datasets (planets, solar system categories, galaxies, stars, nebulae, moons, comets, dwarf planets, black holes, constellations, telescopes, cosmic items, Qur'an articles, etc.).
- On `/my-exploration`, resolve each saved item's display title dynamically from the active `locale` using `(item.type, item.id)`. If no static dictionary entry exists (e.g., an external NASA news article or research paper), fall back cleanly to the stored `item.title` snapshot.

### 5.7 Number & Date Formatting (`lib/i18n/format.ts`)
- **Numerals:** Use standard Arabic/Western digits (`0-9`) in Arabic mode by configuring `Intl.NumberFormat` and `Intl.DateTimeFormat` with `ar-EG-u-nu-latn` (and `en-US` in English mode) so digits are guaranteed `0-9` consistently across browsers and operating systems.
- **Dates:** Use Gregorian calendar dates with Arabic month names (e.g., `21 ديسمبر 2026`) via `Intl.DateTimeFormat("ar-EG-u-nu-latn", ...)`.
- Replace hardcoded `"en-US"` / `"en"` formatting calls in `MoonClient.tsx`, `SpaceWeather.tsx`, `SolarWind.tsx`, `ISSTracker.tsx`, `events/page.tsx`, `news/page.tsx`, `my-exploration/page.tsx`, and `lib/black-holes/formatters.ts` with shared locale-aware helpers.

## 6. Calls Made During Design (For Review)

- **Default language = English (`"en"`):** Visitors land on the English version by default when no `afaq_locale` cookie exists, with Arabic (`"ar"`) one click away in the Navbar Globe switcher.
- **Typography = `Cairo`:** Loaded via `next/font/google` (`arabic`, `latin`) for clean cosmic legibility in both headings and body text.
- **Navbar Globe placement:** Visible in both the desktop Navbar and the mobile top header bar so switching languages never requires opening a drawer.
- **Gregorian dates with Arabic month names:** Used across lunar, events, news, and saved-item timestamps.
- **External API prose:** NASA/OSDR dynamic English summaries remain in English inside an explicit `dir="ltr" lang="en"` block, while all UI labels, units, filters, and statuses around them are translated into Modern Standard Arabic.

## 7. Left to the Builder

- Exact dictionary key structure and file splitting inside `lib/i18n/dictionaries/`.
- Component-by-component refactoring order across `components/` and `app/(pages)/`.
- Verification via `npm run lint` and `npm run build` (and checking `next/headers` dynamic rendering behavior during `next build`).
