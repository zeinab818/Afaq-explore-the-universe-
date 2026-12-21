import type { Locale } from "./config.ts";
import {
  DISCOVERIES_AR,
  DISCOVERIES_EN,
  PLANETS_AR,
  PLANETS_EN,
  QURAN_ARTICLES_AR,
  QURAN_ARTICLES_EN,
  SOLAR_CATEGORIES_AR,
  SOLAR_CATEGORIES_EN,
} from "./data/overlays.ts";

export interface SavableItemIdentity {
  id: string;
  type: string;
  title: string;
}

const STATIC_SAVED_TITLES_AR: Record<string, Record<string, string>> = {
  planet: Object.fromEntries(
    Object.entries(PLANETS_AR).map(([slug, val]) => [slug, val.name])
  ),
  solar_system_category: Object.fromEntries(
    Object.entries(SOLAR_CATEGORIES_AR).map(([slug, val]) => [slug, val.title])
  ),
  discovery: Object.fromEntries(
    Object.entries(DISCOVERIES_AR).map(([slug, val]) => [slug, val.name])
  ),
  quran: Object.fromEntries(
    Object.entries(QURAN_ARTICLES_AR).map(([num, val]) => [num, val.title])
  ),
};

const STATIC_SAVED_TITLES_EN: Record<string, Record<string, string>> = {
  planet: Object.fromEntries(
    Object.entries(PLANETS_EN).map(([slug, val]) => [slug, val.name])
  ),
  solar_system_category: Object.fromEntries(
    Object.entries(SOLAR_CATEGORIES_EN).map(([slug, val]) => [slug, val.title])
  ),
  discovery: Object.fromEntries(
    Object.entries(DISCOVERIES_EN).map(([slug, val]) => [slug, val.name])
  ),
  quran: Object.fromEntries(
    Object.entries(QURAN_ARTICLES_EN).map(([num, val]) => [num, val.title])
  ),
};

const EXTRA_STATIC_TITLES: Record<
  string,
  Record<string, { en: string; ar: string }>
> = {
  solar_system_category: {
    "the-sun": { en: "The Sun", ar: "الشمس" },
  },
  discovery: {
    "black-holes": { en: "Black Holes", ar: "الثقوب السوداء" },
  },
};

export function resolveSavedItemTitle(
  item: SavableItemIdentity,
  locale: Locale
): string {
  const normalizedId = item.id.toLowerCase();
  const table = locale === "ar" ? STATIC_SAVED_TITLES_AR : STATIC_SAVED_TITLES_EN;
  const directMatch = table[item.type]?.[item.id] ?? table[item.type]?.[normalizedId];
  if (directMatch) return directMatch;

  const extraMatch =
    EXTRA_STATIC_TITLES[item.type]?.[item.id] ??
    EXTRA_STATIC_TITLES[item.type]?.[normalizedId];
  if (extraMatch) return extraMatch[locale];

  return item.title;
}
