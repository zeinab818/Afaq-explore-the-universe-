import { cookies } from "next/headers";
import {
  LOCALE_COOKIE_NAME,
  getDirection,
  isRtlLocale,
  resolveLocale,
  type Locale,
} from "./config";
import { getDictionary } from "./dictionaries";

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  return resolveLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value);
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
