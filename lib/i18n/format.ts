import { LOCALE_META, type Locale } from "./config.ts";

function toValidDate(input: Date | string | number): Date | null {
  const date = input instanceof Date ? input : new Date(input);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatNumber(
  value: number,
  locale: Locale,
  options?: Intl.NumberFormatOptions
): string {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat(LOCALE_META[locale].intlLocale, options).format(
    value
  );
}

export function formatDate(
  dateInput: Date | string | number,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  }
): string {
  const date = toValidDate(dateInput);
  if (!date) return "—";
  return new Intl.DateTimeFormat(LOCALE_META[locale].intlLocale, options).format(
    date
  );
}

export function formatTime(
  dateInput: Date | string | number,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
  }
): string {
  const date = toValidDate(dateInput);
  if (!date) return "—";
  return new Intl.DateTimeFormat(LOCALE_META[locale].intlLocale, options).format(
    date
  );
}
