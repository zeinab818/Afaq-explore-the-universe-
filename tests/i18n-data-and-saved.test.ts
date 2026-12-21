import test from "node:test";
import assert from "node:assert/strict";
import {
  PLANETS_AR,
  COSMIC_ITEMS_AR,
  DISCOVERIES_AR,
  BLACK_HOLES_AR,
  CONSTELLATIONS_AR,
  QURAN_ARTICLES_AR,
  QURAN_MORE_VERSES_AR,
} from "../lib/i18n/data/overlays.ts";
import { resolveSavedItemTitle } from "../lib/i18n/savedItems.ts";

test("Arabic dataset overlays cover every canonical planet, discovery, black hole, constellation, and Qur'an entry", () => {
  assert.equal(Object.keys(PLANETS_AR).length, 8);
  assert.equal(PLANETS_AR.mercury.name, "عطارد");
  assert.equal(PLANETS_AR.mars.name, "المريخ");

  assert.equal(Object.keys(COSMIC_ITEMS_AR).length, 6);
  assert.equal(COSMIC_ITEMS_AR["/solarSystem"].title, "المجموعة الشمسية");

  assert.equal(Object.keys(DISCOVERIES_AR).length, 12);
  assert.equal(DISCOVERIES_AR["black-holes"].name, "الثقوب السوداء");

  assert.equal(Object.keys(BLACK_HOLES_AR).length, 2);
  assert.equal(BLACK_HOLES_AR["sagittarius-a-star"].name, "الرامي أ* (Sagittarius A*)");

  assert.equal(Object.keys(CONSTELLATIONS_AR).length, 10);
  assert.equal(CONSTELLATIONS_AR.orion.name, "الجبار");

  assert.equal(Object.keys(QURAN_ARTICLES_AR).length, 19);
  assert.equal(QURAN_MORE_VERSES_AR.length, 6);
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
  assert.equal(
    resolveSavedItemTitle({ id: "black-holes", type: "discovery", title: "Black Holes" }, "ar"),
    "الثقوب السوداء"
  );
  assert.equal(
    resolveSavedItemTitle({ id: "sun", type: "solar_system_category", title: "Sun" }, "ar"),
    "الشمس"
  );
  assert.equal(
    resolveSavedItemTitle({ id: "01", type: "quran", title: "The Expanding Universe" }, "ar"),
    "توسّع الكون"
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
