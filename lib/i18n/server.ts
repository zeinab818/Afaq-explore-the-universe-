import { cookies, headers } from "next/headers";
import {
  LOCALE_COOKIE_NAME,
  getDirection,
  isRtlLocale,
  resolveLocale,
  type Locale,
} from "./config";
import { getDictionary } from "./dictionaries";

export async function getServerLocale(): Promise<Locale> {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()]);
  const savedLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;

  if (savedLocale) return resolveLocale(savedLocale);

  const browserLanguages = requestHeaders.get("accept-language") ?? "";
  return /^\s*ar(?:-|,|;|$)/i.test(browserLanguages) ? "ar" : "en";
}

export async function getServerI18n() {
  const locale = await getServerLocale();
  return {
    locale,
    dir: getDirection(locale),
    isRtl: isRtlLocale(locale),
    dict: getDictionary(locale),
  };
}
