import type { Locale } from "../config.ts";
import { arDictionary } from "./ar.ts";
import { enDictionary } from "./en.ts";
import type { Dictionary } from "./types.ts";

const dictionaries: Record<Locale, Dictionary> = {
  en: enDictionary,
  ar: arDictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
