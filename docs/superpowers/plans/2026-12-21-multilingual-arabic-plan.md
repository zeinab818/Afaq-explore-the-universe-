# Āfāq (آفاق) Multilingual & Arabic Localization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an extensible multilingual i18n architecture (`en` default, `ar` Modern Standard Arabic) with a Globe language switcher in the Navbar, full RTL + `Cairo` typography, cross-language saved item resolution, Western (`0-9`) numerals, and 100% accurate Modern Standard Arabic translations across all static pages, components, and datasets.

**Architecture:** Cookie-backed locale (`afaq_locale`) read on the server via async `cookies()` (`lib/i18n/server.ts`) and synchronized to Client Components via `LanguageProvider` (`lib/i18n/context.tsx`), with `router.refresh()` on toggle from a `Globe` switcher in `Navbar.tsx`. Static datasets keep canonical English slugs/IDs and expose `Locale`-aware getters, while typed domain dictionaries supply UI copy for both Server and Client Components.

**Tech Stack:** Next.js 16.3.0 (App Router), React 19.2.8, TypeScript 5, Tailwind CSS v4, `lucide-react`, `next/font/google` (`Inter`, `Space_Grotesk`, `Cairo`), Node `v22.14.0` built-in test runner (`node --test --experimental-strip-types`).

**Spec:** [docs/superpowers/specs/2026-12-21-multilingual-arabic-design.md](../specs/2026-12-21-multilingual-arabic-design.md)

## Global Constraints

- `DEFAULT_LOCALE = "en"` when `afaq_locale` cookie is absent or invalid; `SUPPORTED_LOCALES = ["en", "ar"] as const`.
- `cookies()` from `next/headers` is asynchronous in Next.js 16.3.0 (`await cookies()`).
- URLs, dynamic route slugs (`/solarSystem/planets/mercury`, `/missions/[mission]`, `/research/[id]`), and internal API query values (`/api/planets?name=Mars`) stay English/canonical across locales.
- Qur'anic verses (`verse` in `data/QuranData.ts`) remain verbatim in Arabic in all locales.
- External API prose (NASA APOD explanation, Space News summaries, OSDR abstracts) is NOT machine-translated; wrap external English paragraphs in `dir="ltr" lang="en"` when active locale is `"ar"`, while localizing all surrounding UI chrome, labels, filters, units, and states.
- Arabic numerals must render as `0-9` (`ar-EG-u-nu-latn`), and Arabic dates must use Gregorian calendar with Arabic month names.
- All Arabic copy must be accurate, scholarly Modern Standard Arabic (العربية الفصحى) with proper astronomical terminology—never colloquial or broken literal translations.
- Modules under `lib/i18n/` that are tested directly by `node --test --experimental-strip-types` must use relative imports internally (or avoid `@/` aliases inside pure TypeScript modules tested outside Next.js) so Node executes them directly without extra bundler config.

## Review Focus

- **Arabic glyph disconnection from Tailwind `tracking-*` classes:** `html[dir="rtl"]` in `app/globals.css` must neutralize CSS `letter-spacing` so headings/eyebrows using `tracking-[0.2em]`–`tracking-[0.35em]` render connected Arabic script.
- **Eastern Arabic (`٠–٩`) digits leaking from OS/browser defaults:** `lib/i18n/format.ts` must explicitly use `ar-EG-u-nu-latn` and tests must assert `0–9` output for numbers and dates.
- **SSR / Client hydration mismatch on cookie locale:** `RootLayout` reads `getServerLocale()` and passes `initialLocale` to `LanguageProvider`; `setLocale` updates cookie + `document.documentElement.lang/dir` + calls `router.refresh()`.
- **Cross-language `my-exploration` titles & canonical IDs:** Saving an item in one language and switching to the other must dynamically translate static saved item titles via `(item.type, item.id)` while falling back to `item.title` for external API items.
- **RTL Sidebar & Navbar layout:** `AppSidebar` and Shadcn `Sheet` must anchor to `right` in RTL, logical spacing/borders (`start`/`end`) must prevent overlap, and the `Globe` language switcher must be accessible on both desktop and mobile Navbars.

---

### Task 1: Core i18n Config, Locale Formatters, Server Helper & Client Provider

**Files:**
- Create: `lib/i18n/config.ts`
- Create: `lib/i18n/format.ts`
- Create: `lib/i18n/server.ts`
- Create: `lib/i18n/context.tsx`
- Test: `tests/i18n-core.test.ts`

**Interfaces:**
- Produces in `lib/i18n/config.ts`:
  - `SUPPORTED_LOCALES = ["en", "ar"] as const`
  - `type Locale = (typeof SUPPORTED_LOCALES)[number]`
  - `DEFAULT_LOCALE: Locale = "en"`
  - `LOCALE_COOKIE_NAME = "afaq_locale"`
  - `LOCALE_META: Record<Locale, { code: Locale; nativeName: string; englishName: string; dir: "ltr" | "rtl"; intlLocale: string }>`
  - `hasLocale(value: unknown): value is Locale`
  - `resolveLocale(value: unknown): Locale`
  - `getDirection(locale: Locale): "ltr" | "rtl"`
  - `isRtlLocale(locale: Locale): boolean`
- Produces in `lib/i18n/format.ts`:
  - `formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions): string`
  - `formatDate(dateInput: Date | string | number, locale: Locale, options?: Intl.DateTimeFormatOptions): string`
  - `formatTime(dateInput: Date | string | number, locale: Locale, options?: Intl.DateTimeFormatOptions): string`
- Produces in `lib/i18n/server.ts`:
  - `getServerLocale(): Promise<Locale>`
  - `getServerI18n(): Promise<{ locale: Locale; dir: "ltr" | "rtl"; isRtl: boolean }>`
- Produces in `lib/i18n/context.tsx`:
  - `LanguageProvider({ initialLocale, children }: { initialLocale: Locale; children: React.ReactNode })`
  - `useLanguage(): { locale: Locale; dir: "ltr" | "rtl"; isRtl: boolean; setLocale: (next: Locale) => void }`

- [ ] **Step 1: Write the failing test**

Create `tests/i18n-core.test.ts`:
```ts
import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  hasLocale,
  resolveLocale,
  getDirection,
  isRtlLocale,
} from "../lib/i18n/config.ts";
import { formatNumber, formatDate, formatTime } from "../lib/i18n/format.ts";

test("config defaults to English and exposes Arabic + English locales", () => {
  assert.equal(DEFAULT_LOCALE, "en");
  assert.deepEqual([...SUPPORTED_LOCALES], ["en", "ar"]);
  assert.equal(hasLocale("ar"), true);
  assert.equal(hasLocale("en"), true);
  assert.equal(hasLocale("fr"), false);
  assert.equal(resolveLocale(undefined), "en");
  assert.equal(resolveLocale("invalid"), "en");
  assert.equal(resolveLocale("ar"), "ar");
  assert.equal(getDirection("ar"), "rtl");
  assert.equal(getDirection("en"), "ltr");
  assert.equal(isRtlLocale("ar"), true);
  assert.equal(isRtlLocale("en"), false);
});

test("formatNumber uses Western 0-9 digits in Arabic mode", () => {
  const formatted = formatNumber(12345.67, "ar", { maximumFractionDigits: 2 });
  assert.match(formatted, /[0-9]/);
  assert.doesNotMatch(formatted, /[٠-٩]/);
});

test("formatDate uses Gregorian Arabic month names with 0-9 digits", () => {
  const formatted = formatDate("2026-12-21T12:00:00Z", "ar", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  assert.match(formatted, /21/);
  assert.match(formatted, /2026/);
  assert.match(formatted, /ديسمبر/);
  assert.doesNotMatch(formatted, /[٠-٩]/);
});

test("formatTime handles invalid dates safely and uses 0-9 digits", () => {
  assert.equal(formatTime("not-a-date", "ar"), "—");
  const formatted = formatTime("2026-12-21T14:30:00Z", "ar", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
  assert.doesNotMatch(formatted, /[٠-٩]/);
  assert.match(formatted, /[0-9]/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test --experimental-strip-types tests/i18n-core.test.ts`
Expected: FAIL with module not found error for `../lib/i18n/config.ts`.

- [ ] **Step 3: Implement `config.ts`, `format.ts`, `server.ts`, and `context.tsx`**

- `lib/i18n/config.ts`: Define `SUPPORTED_LOCALES`, `Locale`, `DEFAULT_LOCALE = "en"`, `LOCALE_COOKIE_NAME = "afaq_locale"`, `LOCALE_META` (`en` uses `intlLocale: "en-US"`, `ar` uses `intlLocale: "ar-EG-u-nu-latn"`), and pure helper functions `hasLocale`, `resolveLocale`, `getDirection`, `isRtlLocale`.
- `lib/i18n/format.ts`: Implement `formatNumber`, `formatDate`, `formatTime` using `LOCALE_META[locale].intlLocale` with safe invalid-date fallback (`"—"`).
- `lib/i18n/server.ts`: Import `cookies` from `next/headers`, `await cookies()`, read `LOCALE_COOKIE_NAME`, return `resolveLocale(...)`.
- `lib/i18n/context.tsx`: Client context provider storing `locale` state initialized from `initialLocale`, syncing `document.cookie = \`${LOCALE_COOKIE_NAME}=${next}; path=/; max-age=31536000; SameSite=Lax\``, setting `document.documentElement.lang` & `document.documentElement.dir`, and calling `router.refresh()` via `useRouter()`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test --experimental-strip-types tests/i18n-core.test.ts`
Expected: PASS (all tests in `tests/i18n-core.test.ts`).

- [ ] **Step 5: Commit**

```bash
git add lib/i18n/config.ts lib/i18n/format.ts lib/i18n/server.ts lib/i18n/context.tsx tests/i18n-core.test.ts
git commit -m "feat(i18n): add core locale config, formatters, server helper, and context"
```

---

### Task 2: Typed Dictionary Schema & Modular English / Modern Standard Arabic Dictionaries

**Files:**
- Create: `lib/i18n/dictionaries/types.ts`
- Create: `lib/i18n/dictionaries/en.ts` (or split per namespace under `lib/i18n/dictionaries/en/*.ts` re-exported by `en.ts`)
- Create: `lib/i18n/dictionaries/ar.ts` (or split per namespace under `lib/i18n/dictionaries/ar/*.ts` re-exported by `ar.ts`)
- Create: `lib/i18n/dictionaries/index.ts`
- Modify: `lib/i18n/server.ts` (expose `dict` in `getServerI18n()`)
- Modify: `lib/i18n/context.tsx` (expose `dict` in `useLanguage()`)
- Test: `tests/i18n-dictionaries.test.ts`

**Interfaces:**
- Consumes: `Locale` from `../config.ts`.
- Produces in `lib/i18n/dictionaries/types.ts`: `Dictionary` interface covering namespaces: `common`, `metadata`, `nav`, `sidebar`, `home`, `about`, `explore`, `discover`, `solarSystem`, `missions`, `live`, `events`, `news`, `picOfDay`, `research`, `quran`, `myExploration`, `errors`.
- Produces in `lib/i18n/dictionaries/index.ts`: `getDictionary(locale: Locale): Dictionary`.

- [ ] **Step 1: Write the failing test**

Create `tests/i18n-dictionaries.test.ts`:
```ts
import test from "node:test";
import assert from "node:assert/strict";
import { getDictionary } from "../lib/i18n/dictionaries/index.ts";

function collectLeafStrings(obj: unknown, prefix = ""): Array<[string, string]> {
  if (typeof obj === "string") return [[prefix, obj]];
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) => collectLeafStrings(item, `${prefix}[${idx}]`));
  }
  if (obj && typeof obj === "object") {
    return Object.entries(obj).flatMap(([k, v]) =>
      collectLeafStrings(v, prefix ? `${prefix}.${k}` : k)
    );
  }
  return [];
}

test("ar and en dictionaries have identical key structure and non-empty strings", () => {
  const en = getDictionary("en");
  const ar = getDictionary("ar");
  const enLeaves = collectLeafStrings(en);
  const arLeaves = collectLeafStrings(ar);

  assert.ok(enLeaves.length > 100, "expected substantial dictionary coverage");
  assert.deepEqual(
    arLeaves.map(([k]) => k),
    enLeaves.map(([k]) => k)
  );

  for (const [key, value] of arLeaves) {
    assert.ok(value.trim().length > 0, `Arabic key ${key} must be non-empty`);
  }
  for (const [key, value] of enLeaves) {
    assert.ok(value.trim().length > 0, `English key ${key} must be non-empty`);
  }
});

test("Arabic dictionary brand & switcher labels use Modern Standard Arabic", () => {
  const ar = getDictionary("ar");
  assert.equal(ar.common.brandName, "آفاق");
  assert.ok(ar.nav.languageSwitcherLabel.length > 0);
  assert.ok(ar.errors.notFoundTitle.length > 0);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test --experimental-strip-types tests/i18n-dictionaries.test.ts`
Expected: FAIL because `lib/i18n/dictionaries/index.ts` does not exist yet.

- [ ] **Step 3: Implement dictionary types, `en` and `ar` namespaces, and update `server.ts` / `context.tsx`**

- Author `lib/i18n/dictionaries/types.ts` with strong TypeScript types for every UI namespace (`common`, `metadata`, `nav`, `sidebar`, `home`, `about`, `explore`, `discover`, `solarSystem`, `missions`, `live`, `events`, `news`, `picOfDay`, `research`, `quran`, `myExploration`, `errors`).
- Author `en` and `ar` dictionaries (modularized cleanly per namespace so files remain focused and readable). Ensure every Arabic translation uses natural, scholarly Modern Standard Arabic (العربية الفصحى).
- Export `getDictionary(locale)` in `lib/i18n/dictionaries/index.ts`, and expose `dict: getDictionary(locale)` from both `getServerI18n()` and `useLanguage()`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test --experimental-strip-types tests/i18n-dictionaries.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/i18n/dictionaries lib/i18n/server.ts lib/i18n/context.tsx tests/i18n-dictionaries.test.ts
git commit -m "feat(i18n): add typed English and Modern Standard Arabic dictionaries"
```

---

### Task 3: Root Layout, `Cairo` Font, RTL CSS, Navbar Globe Switcher, Sidebar & Shell Pages

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Create: `components/ui/Navbar/LanguageSwitcher.tsx`
- Modify: `components/ui/Navbar/Navbar.tsx`
- Modify: `components/ui/Sidebar/AppSidebar.tsx`
- Modify: `components/ui/sidebar.tsx`
- Modify: `app/page.tsx`
- Modify: `app/(pages)/hero/page.tsx`
- Modify: `components/ui/Sections/CosmicOverview/CosmicOverview.tsx`
- Modify: `components/ui/cosmicQuestions/CosmicQuestions.tsx`
- Modify: `app/not-found.tsx`
- Modify: `app/error.tsx`
- Modify: `app/loading.tsx`

**Interfaces:**
- Consumes: `getServerI18n` from `@/lib/i18n/server`, `getDirection` / `LOCALE_META` / `SUPPORTED_LOCALES` from `@/lib/i18n/config`, `LanguageProvider` / `useLanguage` from `@/lib/i18n/context`.
- Produces: `LanguageSwitcher` component rendering the `Globe` icon in `Navbar.tsx`.

- [ ] **Step 1: Verify current TypeScript & lint baseline**

Run: `npx tsc --noEmit`
Expected: exits 0 (or baseline recorded before edits).

- [ ] **Step 2: Update `app/layout.tsx` and `app/globals.css`**

- In `app/layout.tsx`:
  - Load `Cairo` (`subsets: ["arabic", "latin"]`, `variable: "--font-cairo"`) via `next/font/google`.
  - Replace static `export const metadata` with `export async function generateMetadata(): Promise<Metadata>` reading `const { dict } = await getServerI18n()`.
  - Make `RootLayout` `async`, read `const { locale, dir } = await getServerI18n()`, set `<html lang={locale} dir={dir} className="h-full">`, include `${cairo.variable}` on `<body>`, and wrap `<SidebarProvider>` inside `<LanguageProvider initialLocale={locale}>`.
- In `app/globals.css`:
  - Add `--font-arabic: var(--font-cairo);` to `@theme inline`.
  - Add `html[dir="rtl"]` overrides setting `--font-sans: var(--font-cairo), var(--font-inter), sans-serif;`, `--font-display: var(--font-cairo), var(--font-space-grotesk), sans-serif;`, and `html[dir="rtl"] [class*="tracking-"] { letter-spacing: 0 !important; }` (plus `.apod-frame-caption` letter-spacing reset in `[dir="rtl"]`).

- [ ] **Step 3: Build `LanguageSwitcher.tsx` and integrate into `Navbar.tsx` + `AppSidebar.tsx` + `sidebar.tsx`**

- `components/ui/Navbar/LanguageSwitcher.tsx`:
  - Uses `Globe` and `Check` icons from `lucide-react` + `useLanguage()` (`locale`, `setLocale`, `dict`, `isRtl`).
  - Renders a pill/circle button with `Globe` icon (`aria-label={dict.nav.languageSwitcherLabel}`), opening an accessible dropdown listing `SUPPORTED_LOCALES` with `LOCALE_META[code].nativeName` (`English`, `العربية`), active checkmark, and click-outside / Escape close handling.
- `components/ui/Navbar/Navbar.tsx`:
  - Render `<LanguageSwitcher />` in the desktop right/end actions next to `Explore`, AND in the mobile header bar next to the mobile menu button so the planet/globe icon is always visible.
  - Localize all nav labels (`Planets`, `Discover`, `About`, `Explore`, dropdown headers/subtitles/CTAs) via `useLanguage()`, use localized planet & discovery getters (or `useLanguage()`), and flip `→` / margins using `rtl:rotate-180` / logical spacing (`ms-`, `me-`).
- `components/ui/Sidebar/AppSidebar.tsx` & `components/ui/sidebar.tsx`:
  - Pass `side={isRtl ? "right" : "left"}` to `<ShadcnSidebar>`.
  - Update hardcoded `left-0` / `border-r` / `pl-` / `pr-` in `AppSidebar.tsx` (and `sidebar.tsx` where needed) to logical CSS (`start-0`, `border-e`, `ps-`, `pe-`) or `side`-aware classes, and localize all sidebar section labels & items (`Universe`, `Space Missions`, `Live Space`, `Picture of the Day`, `Space Events`, `Space News`, `Research`, `Qur'an & Space`, `My Exploration`, etc.).

- [ ] **Step 4: Localize Home, Hero, CosmicOverview, CosmicQuestions, NotFound, Error & Loading**

- `app/(pages)/hero/page.tsx`, `components/ui/Sections/CosmicOverview/CosmicOverview.tsx`, `components/ui/cosmicQuestions/CosmicQuestions.tsx`, `app/not-found.tsx`, `app/error.tsx`, `app/loading.tsx` — wire `getServerI18n()` in Server Components and `useLanguage()` in Client Components, localize all copy, and fix directional icons (`ArrowLeft`/`ArrowRight` with `rtl:rotate-180`, `bottom-5 start-5`).

- [ ] **Step 5: Run TypeScript check and core tests**

Run: `npx tsc --noEmit && node --test --experimental-strip-types tests/i18n-core.test.ts tests/i18n-dictionaries.test.ts`
Expected: PASS with 0 errors.

- [ ] **Step 6: Commit**

```bash
git add app/layout.tsx app/globals.css app/page.tsx app/not-found.tsx app/error.tsx app/loading.tsx app/(pages)/hero/page.tsx components/ui/Navbar components/ui/Sidebar components/ui/sidebar.tsx components/ui/Sections/CosmicOverview components/ui/cosmicQuestions
git commit -m "feat(i18n): add RTL/Cairo layout, Navbar Globe switcher, and localize app shell"
```

---

### Task 4: Localized Static Datasets (`data/` & `lib/`) & Cross-Language Saved Items Registry

**Files:**
- Create: `lib/i18n/data/planets.ts`
- Create: `lib/i18n/data/solarSystem.ts` (covers `CosmicItemsData`, `dwarfPlanetsData`, `MoonsData`, `PlanetsMoons`, `CometsData`, `CometsDataa`, `SunImages` labels if any)
- Create: `lib/i18n/data/discoveries.ts` (covers `DiscoveriesData`, `BlackHolesStories`, `black-holes/catalog`, `constellations`, `SpaceFactsData`, `TelecopesData`, `CosmicQuestions`)
- Create: `lib/i18n/data/deepSpace.ts` (covers `GalaxiesData`, `StarsData`, `NebulaeData`, `MeteorsData`)
- Create: `lib/i18n/data/quran.ts` (covers `QuranData` — keeping Arabic `verse` verbatim, localizing `category`, `title`, `question`, `reference`, `summary`, `tag`, `tafsirNote`, `scienceNote`, `boundary`, and `moreVerses`)
- Create: `lib/i18n/data/index.ts`
- Create: `lib/i18n/savedItems.ts`
- Test: `tests/i18n-data-and-saved.test.ts`

**Interfaces:**
- Consumes: `Locale` from `../config.ts`, canonical arrays from `@/data/*` and `@/lib/*`, `SavedItem` from `@/lib/exploration/types`.
- Produces:
  - `getLocalizedPlanets(locale: Locale)`
  - `getLocalizedCosmicItems(locale: Locale)`
  - `getLocalizedDiscoveries(locale: Locale)`
  - `getLocalizedQuranData(locale: Locale)`
  - `getLocalizedBlackHolesCatalog(locale: Locale)`, `getLocalizedBlackHoleStories(locale: Locale)`
  - `getLocalizedConstellations(locale: Locale)`
  - `getLocalizedDwarfPlanets(locale: Locale)`
  - `getLocalizedMoonsData(locale: Locale)`
  - `getLocalizedCometsData(locale: Locale)` & `getLocalizedSolarSystemCometsData(locale: Locale)`
  - `getLocalizedSpaceFacts(locale: Locale)`
  - `getLocalizedTelescopes(locale: Locale)`
  - `getLocalizedGalaxiesData(locale: Locale)`
  - `getLocalizedStarsData(locale: Locale)`
  - `getLocalizedNebulaeData(locale: Locale)`
  - `getLocalizedMeteorsData(locale: Locale)`
  - `getLocalizedCosmicQuestions(locale: Locale)`
  - `resolveSavedItemTitle(item: Pick<SavedItem, "id" | "type" | "title">, locale: Locale): string`

- [ ] **Step 1: Write the failing test**

Create `tests/i18n-data-and-saved.test.ts`:
```ts
import test from "node:test";
import assert from "node:assert/strict";
import {
  getLocalizedPlanets,
  getLocalizedDiscoveries,
  getLocalizedQuranData,
  getLocalizedConstellations,
  getLocalizedBlackHolesCatalog,
} from "../lib/i18n/data/index.ts";
import { resolveSavedItemTitle } from "../lib/i18n/savedItems.ts";

test("all localized datasets preserve canonical slugs/ids and translate text into Arabic", () => {
  const planetsEn = getLocalizedPlanets("en");
  const planetsAr = getLocalizedPlanets("ar");
  assert.equal(planetsAr.length, planetsEn.length);
  assert.deepEqual(planetsAr.map((p) => p.slug), planetsEn.map((p) => p.slug));
  assert.equal(planetsAr[0].name, "عطارد");

  const discEn = getLocalizedDiscoveries("en");
  const discAr = getLocalizedDiscoveries("ar");
  assert.equal(discAr.length, discEn.length);

  const quranEn = getLocalizedQuranData("en");
  const quranAr = getLocalizedQuranData("ar");
  assert.equal(quranAr.articles.length, quranEn.articles.length);
  assert.equal(quranAr.articles[0].verse, quranEn.articles[0].verse);
  assert.notEqual(quranAr.articles[0].title, quranEn.articles[0].title);

  const bhAr = getLocalizedBlackHolesCatalog("ar");
  assert.equal(bhAr[0].slug, "m87-star");

  const constAr = getLocalizedConstellations("ar");
  assert.equal(constAr[0].id, "orion");
});

test("resolveSavedItemTitle dynamically translates static saved items across languages", () => {
  assert.equal(
    resolveSavedItemTitle({ id: "mars", type: "planet", title: "Mars" }, "ar"),
    "المريخ"
  );
  assert.equal(
    resolveSavedItemTitle({ id: "mars", type: "planet", title: "المريخ" }, "en"),
    "Mars"
  );
  // External API item falls back to stored snapshot title
  assert.equal(
    resolveSavedItemTitle(
      { id: "osd-123", type: "research", title: "Spaceflight Effects on Plants" },
      "ar"
    ),
    "Spaceflight Effects on Plants"
  );
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test --experimental-strip-types tests/i18n-data-and-saved.test.ts`
Expected: FAIL with module not found error.

- [ ] **Step 3: Implement all localized dataset overlays (`lib/i18n/data/*`) and `lib/i18n/savedItems.ts`**

- Inspect every data file in `data/` and `lib/black-holes/catalog.ts` & `lib/astronomy/constellations.ts` to ensure 100% of text fields (names, titles, descriptions, categories, questions, tafsir/science/boundary notes, facts, timelines, anatomy hotspots, mission names, units) have accurate Modern Standard Arabic translations.
- Note: Use relative imports inside `lib/i18n/data/*` (e.g., `../../../data/PlanetsData.ts`) — or structure clean pure-data overlay maps keyed by `slug`/`id`/`number` so `node --test --experimental-strip-types` can verify them directly without image-import issues from `.jpg` assets in Node! (Important: `PlanetsData.ts` imports `.jpg` files which Node's native test runner cannot import without a loader; therefore put the Arabic/English text overlay maps in pure `.ts` files under `lib/i18n/data/` that can be tested in Node AND merged with the image-bearing arrays in app runtime, OR separate image-free metadata!). Verify this cleanly when writing the modules.
- Implement `resolveSavedItemTitle` in `lib/i18n/savedItems.ts` using those pure text maps across all static `ExplorationType` entries (`planet`, `solar_system_category`, `discovery`, `quran`, `mission` static if any, etc.) with snapshot fallback.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test --experimental-strip-types tests/i18n-data-and-saved.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/i18n/data lib/i18n/savedItems.ts tests/i18n-data-and-saved.test.ts
git commit -m "feat(i18n): add Modern Standard Arabic dataset overlays and saved-item resolver"
```

---

### Task 5: Localize Static Exploration, Solar System, Discover, Qur'an & Shared UI Components

**Files:**
- Modify: `app/(pages)/about/page.tsx`, `app/(pages)/explore/page.tsx`, `app/(pages)/my-exploration/page.tsx`
- Modify: `app/(pages)/solarSystem/page.tsx`, `app/(pages)/solarSystem/planets/page.tsx`, `app/(pages)/solarSystem/planets/[planetName]/page.tsx`, `app/(pages)/solarSystem/sun/page.tsx`, `app/(pages)/solarSystem/moons/page.tsx`, `app/(pages)/solarSystem/moons/MoonClient.tsx`, `app/(pages)/solarSystem/dwarfPlanets/page.tsx`, `app/(pages)/solarSystem/asteroids/page.tsx`, `app/(pages)/solarSystem/comets/page.tsx`, `app/(pages)/comets/page.tsx`
- Modify: `app/(pages)/discover/page.tsx`, `app/(pages)/discover/black-holes/page.tsx`, `app/(pages)/discover/constellations/page.tsx`, `app/(pages)/discover/space-facts/page.tsx`, `app/(pages)/discover/telescopes/page.jsx`, `app/(pages)/galaxies/page.tsx`, `app/(pages)/stars/page.tsx`, `app/(pages)/nebulas/page.tsx`, `app/(pages)/meteors/page.tsx`, `app/(pages)/quran/page.tsx`
- Modify: `components/discover/constellations/ConstellationsExplorer.tsx`, `components/ui/exploration/SaveButton.tsx`, `components/ui/Planets/PlanetsMoons.tsx`, `components/ui/Moons/OthersMoons.tsx`, `components/ui/sun/SolarStatus.tsx`, `components/ui/sun/SunState.tsx`, `components/ui/SunStat/SunStat.tsx`, `components/ui/PlanetStat/PlanetStat.tsx`, `components/ui/Events/MeteorShower.tsx`, `components/ui/Events/MeteorsStoriesStyles.tsx`, `components/ui/black-holes/BlackHoleHero.tsx`, `lib/black-holes/formatters.ts` (and any remaining shared card/stat components in `components/ui/`).

**Interfaces:**
- Consumes: `useLanguage`, `getServerI18n`, `getLocalized*`, `resolveSavedItemTitle`, `formatNumber`, `formatDate`.

- [ ] **Step 1: Localize `/about`, `/explore`, `/my-exploration`, and `SaveButton.tsx`**

- Update `SaveButton.tsx` to translate its `aria-label` / tooltip / text (`Save` / `Saved` vs `حفظ` / `محفوظ`). Note: keep canonical `id`, `type`, `route`, `title` passed to `SaveButton` stable, and render `resolveSavedItemTitle(item, locale)` on `/my-exploration` alongside localized `categoryInfo`, `formatDate`, and empty/clear confirmation copy.
- Localize `app/(pages)/about/page.tsx` (Server Component using `getServerI18n()`) and `app/(pages)/explore/page.tsx` (Client Component using `useLanguage()`).

- [ ] **Step 2: Localize Solar System pages & components**

- Localize `/solarSystem`, `/solarSystem/planets`, `/solarSystem/planets/[planetName]` (translate stat labels, section headings, units, error/loading states while keeping `/api/planets?name=${formattedPlanetName}` canonical!), `/solarSystem/sun` (+ `SolarStatus`, `SunState`, `SunStat`), `/solarSystem/moons` + `MoonClient.tsx` + `PlanetsMoons` + `OthersMoons` (localize moon phases like Waxing Gibbous -> أحدب متزايد, Gregorian Arabic dates via `formatDate`, `0-9` digits), `/solarSystem/dwarfPlanets`, `/solarSystem/asteroids`, `/solarSystem/comets`, `/comets`.

- [ ] **Step 3: Localize Discover, Deep Space & Qur'an pages**

- Localize `/discover`, `/discover/black-holes` (+ `BlackHoleHero`, `lib/black-holes/formatters.ts` updated to accept `locale`), `/discover/constellations` + `ConstellationsExplorer.tsx`, `/discover/space-facts`, `/discover/telescopes`, `/galaxies`, `/stars`, `/nebulas`, `/meteors` (+ `MeteorShower`, `MeteorsStoriesStyles`), `/quran` (preserve Arabic `verse` verbatim; localize tabs, categories, search placeholder, `tafsirNote`, `scienceNote`, `boundary`, `moreVerses`, and layout/RTL spacing).

- [ ] **Step 4: Run TypeScript & tests**

Run: `npx tsc --noEmit && node --test --experimental-strip-types tests/*.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add app/(pages) components lib/black-holes/formatters.ts
git commit -m "feat(i18n): localize solar system, discovery, deep space, quran, and saved pages"
```

---

### Task 6: Localize Live Telemetry, Events, Missions, News, APOD & Research Pages + Full Verification

**Files:**
- Modify: `app/(pages)/live/page.tsx`, `components/ui/Live/ISSTracker.tsx`, `components/ui/Live/SolarWind.tsx`, `components/ui/Live/SpaceWeather.tsx`
- Modify: `app/(pages)/discover/space-station/page.tsx`, `app/(pages)/discover/space-station/SpaceStationTracker.tsx`
- Modify: `app/(pages)/events/page.tsx`, `app/(pages)/events/errors.tsx`, `app/(pages)/events/loading.tsx`
- Modify: `app/(pages)/missions/page.tsx`, `app/(pages)/missions/MissionExplorer.tsx`, `app/(pages)/missions/[mission]/page.tsx`, `app/(pages)/missions/loading.tsx`, `app/(pages)/missions/[mission]/loading.tsx`
- Modify: `app/(pages)/news/page.tsx`, `app/(pages)/picOfDay/page.tsx`
- Modify: `app/(pages)/research/page.tsx`, `app/(pages)/research/[id]/page.tsx`, `app/(pages)/research/_components/research-error.tsx`, `app/(pages)/research/_components/research-loading.tsx`

**Interfaces:**
- Consumes: `useLanguage`, `getServerI18n`, `formatNumber`, `formatDate`, `formatTime`.

- [ ] **Step 1: Localize Live Space, Space Station & Events**

- Update `live/page.tsx`, `ISSTracker.tsx`, `SolarWind.tsx`, `SpaceWeather.tsx`, `space-station/page.tsx`, `SpaceStationTracker.tsx`, `events/page.tsx`, `events/errors.tsx`, `events/loading.tsx`.
- Use `formatNumber` & `formatDate`/`formatTime` with `0-9` digits and localized telemetry labels/units (`كم/س`, `درجة`, `نانوتسلا`, etc.) and statuses.

- [ ] **Step 2: Localize Missions, News, Picture of the Day & Research**

- Update `missions/` (`page.tsx`, `MissionExplorer.tsx`, `[mission]/page.tsx`), `news/page.tsx`, `picOfDay/page.tsx`, and `research/` (`page.tsx`, `[id]/page.tsx`, `_components/research-error.tsx`, `_components/research-loading.tsx`).
- Localize all headings, search inputs, filter tabs, labels, empty/error states, and metadata buttons.
- Wrap dynamic external English prose (NASA APOD explanation, Space News article titles/summaries, OSDR mission/research abstracts) in `<div dir="ltr" lang="en">` (or `<p dir="ltr" lang="en">`) when `isRtl` is true so English paragraphs render cleanly inside RTL pages.

- [ ] **Step 3: Full verification suite**

Run:
1. `node --test --experimental-strip-types tests/i18n-core.test.ts tests/i18n-dictionaries.test.ts tests/i18n-data-and-saved.test.ts` — Expected: all tests PASS.
2. `npx tsc --noEmit` — Expected: 0 TypeScript errors.
3. `npm run lint` — Expected: 0 ESLint errors.
4. `npm run build` — Expected: clean production build with exit code 0.

- [ ] **Step 4: Commit**

```bash
git add app/(pages) components/ui/Live
git commit -m "feat(i18n): localize live telemetry, events, missions, news, apod, and research"
```
