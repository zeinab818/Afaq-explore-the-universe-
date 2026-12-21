
import { type Locale } from "@/lib/i18n/config";
import { formatNumber } from "@/lib/i18n/format";

export function formatMass(value: number | null, locale: Locale = "en") {
  if (value == null) {
    return locale === "ar" ? "غير مؤكَّد" : "Not confirmed";
  }

  const formatted = formatNumber(value, locale, { maximumFractionDigits: 2 });
  return locale === "ar" ? `${formatted} كتلة شمسية` : `${formatted} M☉`;
}

export function formatDistance(value: number | null, locale: Locale = "en") {
  if (value == null) {
    return locale === "ar" ? "غير مؤكَّد" : "Not confirmed";
  }

  const formatted = formatNumber(value, locale, { maximumFractionDigits: 2 });
  return locale === "ar"
    ? `${formatted} سنة ضوئية`
    : `${formatted} light-years`;
}

const ARABIC_BLACK_HOLE_CLASSES: Record<string, string> = {
  stellar: "ثقب أسود نجمي",
  intermediate: "ثقب أسود متوسط الكتلة",
  supermassive: "ثقب أسود فائق الكتلة",
};

export function formatClass(value: string, locale: Locale = "en") {
  if (locale === "ar") {
    return (
      ARABIC_BLACK_HOLE_CLASSES[value.toLowerCase()] ??
      value.replaceAll("-", " ")
    );
  }

  return value
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
