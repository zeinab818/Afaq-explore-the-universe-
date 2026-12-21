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
