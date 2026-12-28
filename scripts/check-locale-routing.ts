/**
 * Self-check for the /el and /en locale routing.
 *   node --experimental-strip-types scripts/check-locale-routing.ts
 *
 * Covers the parts that fail silently rather than loudly: a language toggle
 * that drops the current page, a sitemap that stops covering both locales,
 * and legacy paths losing their redirect (which would turn the three URLs
 * Google already indexed into 404s).
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LANGS, isLang, swapLocale } from "../src/lib/i18n.ts";

// ── locale guard ─────────────────────────────────────────────────────────
assert.deepEqual(LANGS, ["el", "en"], "Greek must stay first: it is x-default");
assert.ok(isLang("el") && isLang("en"));
assert.ok(!isLang("de") && !isLang("") && !isLang("EL"), "guard must reject non-locales");

// ── swapLocale keeps you on the same page ────────────────────────────────
assert.equal(swapLocale("/el", "en"), "/en");
assert.equal(swapLocale("/en", "el"), "/el");
assert.equal(
  swapLocale("/el/sectors/hotels", "en"),
  "/en/sectors/hotels",
  "the toggle must stay on the same page, not reset to the homepage"
);
assert.equal(swapLocale("/en/request", "el"), "/el/request");
assert.equal(swapLocale("/el/", "en"), "/en", "a trailing slash must not create an empty segment");
// A path that somehow has no locale segment gets one, rather than losing its tail.
assert.equal(swapLocale("/request", "el"), "/el/request");
assert.equal(swapLocale("/", "el"), "/el");
// Idempotent: swapping to the locale already in the path changes nothing.
assert.equal(swapLocale("/el/terms", "el"), "/el/terms");

// ── every legacy path still redirects ────────────────────────────────────
const { redirectFor, rewriteFor } = await import("../src/lib/routes.mjs");
for (const p of ["/work", "/about", "/request", "/espa", "/privacy", "/terms", "/sectors/food"]) {
  assert.equal(redirectFor(p), `/el${p}`, `${p} must keep its redirect to /el${p}, or an indexed URL becomes a 404`);
}
assert.equal(redirectFor("/"), "/el", "the bare root must redirect to the default locale");
assert.equal(redirectFor("/divine-forest/d/book"), "/divineforest", "the old Divine Forest mockups point to the preview");
assert.equal(redirectFor("/divineforest"), null, "the preview itself is not redirected");
assert.equal(rewriteFor("/divineforest"), "/divineforest/index.html", "the preview opens on its Greek home");
assert.equal(rewriteFor("/divineforest/en/villa/aria"), "/divineforest/en/villa/aria/index.html", "every preview page is a folder index");
assert.equal(rewriteFor("/divineforest/_astro/x.css"), null, "preview files are served as they are");
assert.equal(redirectFor("/7mero"), "/7mero.ai", "the old offer URL keeps its history");
assert.equal(redirectFor("/en/work"), null, "the work index is a real page again, not a redirect to the homepage");
assert.equal(redirectFor("/el/services/"), "/el/services", "one URL per page: no trailing slash");
assert.equal(redirectFor("/el/services"), null, "a real page must not redirect");

// ── the sitemap covers both locales ──────────────────────────────────────
const sitemap = readFileSync(new URL("../src/pages/sitemap.xml.ts", import.meta.url), "utf8");
assert.ok(sitemap.includes("LANGS.flatMap"), "sitemap must emit every path in every locale");
assert.ok(
  sitemap.includes("/privacy") && sitemap.includes("/terms"),
  "legal pages belong in the sitemap: they are routine sitelink material"
);
assert.ok(sitemap.includes('hreflang="x-default"'), "every sitemap URL declares the Greek x-default");

// ── pitch mockups expire one month after they go up ──────────────────────
const { expired, EXPIRES } = await import("../src/lib/routes.mjs");
const at = (iso: string) => Date.parse(iso);
assert.ok(!("/7mero.ai" in EXPIRES), "7mero.ai is the product page: it never expires");
assert.ok(!expired("/x-svolis.gr", at("2026-12-04T23:59:00+02:00")), "a mockup stays up until its day");
assert.ok(expired("/x-svolis.gr", at("2026-12-05T00:00:01+02:00")), "a mockup goes down on its day, Athens time");
assert.ok(expired("/x-svolis.gr/img/logo.png", at("2026-12-06T12:00:00+02:00")), "its images go down with it");
assert.ok(!expired("/x-svolis.grx", at("2030-01-01")), "lookalike paths are not part of the folder");
assert.ok(!expired("/aspire-transfer", at("2026-12-11T23:59:00+02:00")) && expired("/aspire-transfer/img/hero.jpg", at("2026-12-12T00:00:01+02:00")), "aspire-transfer runs one month");
assert.ok(!expired("/ges-private-tours", at("2026-12-11T23:59:00+02:00")) && expired("/ges-private-tours/img/logo.png", at("2026-12-12T00:00:01+02:00")), "ges-private-tours runs one month");
assert.ok(!expired("/divine-forest/a/villa", at("2027-01-14T23:59:00+02:00")) && expired("/divine-forest/assets/css/a.css", at("2027-01-15T00:00:01+02:00")), "divine-forest runs one month");
assert.ok(!expired("/divineforest/en", at("2027-01-20T23:59:00+02:00")) && expired("/divineforest/assets/js/p.js", at("2027-01-21T00:00:01+02:00")), "the divineforest preview runs one month");
assert.ok(!expired("/7mero.ai", at("2030-01-01")) && !expired("/el", at("2030-01-01")), "the site itself never expires");

console.log("✓ locale routing OK");
