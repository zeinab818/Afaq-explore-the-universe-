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
