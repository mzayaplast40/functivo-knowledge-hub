const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");

test("homepage exposes all Phase 01 editorial collections and FAQ sections", () => {
  const html = read("index.html");
  for (const id of [
    "homeLatestDefinitions", "homeLatestCompanies", "homeLatestDevices",
    "homeFeaturedSoftware", "homeWindowsReleases", "homeRelatedRecords", "homeBrandsCount",
    "homeProductsCount", "homeAllRecordsCount", "faq"
  ]) assert.match(html, new RegExp(`id=["']${id}["']`));
  for (const key of ["homeFaqQ1", "homeFaqQ2", "homeFaqQ3", "homeFaqQ4", "homeFaqQ5"]) assert.ok(html.includes(`data-i18n="${key}"`));
});

test("home collections are rendered from real project datasets, not fabricated records", () => {
  const app = read("src/app.js");
  assert.match(app, /RECORDS\.filter\(\(record\) => record\.type === "definition"\)/);
  assert.match(app, /RECORDS\.filter\(\(record\) => record\.type === "company"\)/);
  assert.match(app, /RECORDS\.filter\(\(record\) => record\.type === "device" && hasOfficialVerifiedSource\(record\)\)/);
  assert.match(app, /RECORDS\.filter\(hasDatedHttpsSource\)/);
  assert.match(app, /homeAllRecordsCount/);
  const records = JSON.parse(read("server/private/records-data.json")).records;
  const officialDevices = records.filter(record => record.type === "device" && record.sources?.some(source => source.status === "official" && String(source.url || "").startsWith("https://") && source.verifiedAt));
  assert.ok(officialDevices.length >= 3, "at least three device profiles have dated official HTTPS evidence for the documented-devices panel");
  assert.match(app, /PHASE4\.software/);
  assert.match(app, /PHASE4\.operatingSystems/);
  assert.match(app, /relatedIds/);
  assert.match(app, /lastVerified/);
});

test("homepage modules have Arabic and English labels and responsive layouts", () => {
  const i18n = read("src/i18n.js");
  const vm = require("node:vm");
  const siteCtx = { window: {} };
  vm.runInNewContext(read("src/site-config.js"), siteCtx);
  const localeCount = siteCtx.window.FUNCTIVO_SITE_CONFIG.supportedLocales.length;
  for (const key of ["homeLibraryTitle", "homeFeaturedSoftwareTitle", "homeWindowsTitle", "homeRelatedTitle", "homeFaqTitle", "homeFaqQ5", "homeFaqA5"]) {
    assert.equal((i18n.match(new RegExp(`${key}:`, "g")) || []).length, localeCount, `${key} should exist in all ${localeCount} locale dictionaries`);
  }
  const css = read("src/styles.css");
  assert.match(css, /\.home-update-grid\s*\{[^}]*grid-template-columns:repeat\(3/);
  assert.match(css, /@media\s*\(max-width:780px\)/);
  assert.match(css, /\.home-faq-list\s*\{[^}]*grid-template-columns:1fr/);
});

test("FAQ copy accurately describes local saves and non-hosted installers", () => {
  const i18n = read("src/i18n.js");
  assert.match(i18n, /لا تتوفر مزامنة حسابات بين الأجهزة/);
  assert.match(i18n, /لا تستضيف هذه النسخة ملفات التثبيت/);
  assert.match(i18n, /account-based synchronization between devices is not available/);
  assert.match(i18n, /does not host installer files/);
});
