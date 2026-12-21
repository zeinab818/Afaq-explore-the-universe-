export const SUPPORTED_LOCALES = ["en", "ar"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_COOKIE_NAME = "afaq_locale";

export interface LocaleMetadata {
  code: Locale;
  nativeName: string;
  englishName: string;
  dir: "ltr" | "rtl";
  intlLocale: string;
}

export const LOCALE_META: Record<Locale, LocaleMetadata> = {
  en: {
    code: "en",
    nativeName: "English",
    englishName: "English",
    dir: "ltr",
    intlLocale: "en-US",
  },
  ar: {
    code: "ar",
    nativeName: "العربية",
    englishName: "Arabic",
    dir: "rtl",
    intlLocale: "ar-EG-u-nu-latn",
  },
};

export function hasLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

export function resolveLocale(value: unknown): Locale {
  return hasLocale(value) ? value : DEFAULT_LOCALE;
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return LOCALE_META[locale].dir;
}

export function isRtlLocale(locale: Locale): boolean {
  return getDirection(locale) === "rtl";
}
