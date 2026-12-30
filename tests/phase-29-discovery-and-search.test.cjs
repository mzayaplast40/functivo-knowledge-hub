"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

const siteCfgCtx = { window: {} };
vm.runInNewContext(read("src/site-config.js"), siteCfgCtx);
const SUPPORTED_LOCALES = [...siteCfgCtx.window.FUNCTIVO_SITE_CONFIG.supportedLocales];

function loadDiscovery(userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)") {
  const code = read("src/discovery.js");
  const noop = () => {};
  const sandbox = {
    window: {
      location: { search: "", href: "http://localhost:3000/index.html", origin: "http://localhost:3000", assign: noop },
      localStorage: { getItem: () => null },
      addEventListener: noop,
      requestAnimationFrame: (cb) => cb(),
      setTimeout,
      clearTimeout,
      matchMedia: () => ({ matches: false })
    },
    document: {
      readyState: "loading",
      documentElement: { lang: "en", dir: "ltr" },
      addEventListener: noop,
      querySelector: () => null,
      getElementById: () => null,
      createElement: () => ({ setAttribute: noop, appendChild: noop, classList: { add: noop, remove: noop }, style: {} }),
      body: { appendChild: noop }
    },
    navigator: { platform: userAgent, userAgent },
    URL,
    URLSearchParams,
    MutationObserver: class { observe() {} },
    KeyboardEvent: class {},
    Map,
    Set,
    Math,
    Date,
    Object,
    Array,
    String,
    Boolean,
    Number,
    console
  };
  sandbox.window.document = sandbox.document;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox.window.FUNCTIVO_DISCOVERY;
}

test("discovery.js defines complete COPY across all 14 languages with no Arabic leakage in non-Arabic locales", () => {
  const api = loadDiscovery();
  assert.ok(api, "FUNCTIVO_DISCOVERY global must exist");
  const requiredKeys = Object.keys(api.COPY.en);
  assert.ok(requiredKeys.length >= 12);
  for (const lang of SUPPORTED_LOCALES) {
    assert.ok(api.COPY[lang], `Missing COPY for locale: ${lang}`);
    for (const key of requiredKeys) {
      const value = api.COPY[lang][key];
      assert.equal(typeof value, "string", `COPY.${lang}.${key} must be a string`);
      assert.ok(value.trim().length > 0, `COPY.${lang}.${key} must be non-empty`);
      if (lang !== "ar" && lang !== "ur") {
        assert.doesNotMatch(value, /[\u0600-\u06FF]/, `Unexpected Arabic character in COPY.${lang}.${key}: ${value}`);
      }
    }
  }
});

test("pickDailyRecord is deterministic per UTC date and pickRandomRecord excludes current ID", () => {
  const api = loadDiscovery();
  const sampleRecords = Array.from({ length: 40 }, (_, i) => ({
    id: `rec-${i}`,
    type: "definition",
    category: "definitions",
    title: `Title ${i}`,
    titleEn: `English ${i}`,
    summary: `Summary ${i}`,
    summaryEn: `English summary ${i}`
  }));

  const pickA1 = api.pickDailyRecord(sampleRecords, "2026-12-27");
  const pickA2 = api.pickDailyRecord(sampleRecords, "2026-12-27");
  assert.ok(pickA1 && pickA2);
  assert.equal(pickA1.id, pickA2.id, "Same date must always yield the same daily record");

  const distinct = new Set();
  for (let day = 1; day <= 20; day += 1) {
    const key = `2026-12-${String(day).padStart(2, "0")}`;
    distinct.add(api.pickDailyRecord(sampleRecords, key).id);
  }
  assert.ok(distinct.size > 5, "Daily picks should vary across dates");

  const excludeId = sampleRecords[0].id;
  for (let i = 0; i < 30; i += 1) {
    const rand = api.pickRandomRecord(sampleRecords, excludeId);
    assert.ok(rand && rand.id !== excludeId, "pickRandomRecord must exclude the requested ID");
  }

  assert.equal(api.buildRecordHref({ id: "js", type: "definition" }, "tr"), "record.html?type=definition&id=js&lang=tr");
});

test("getShortcutLabel detects macOS ⌘K vs non-Mac Ctrl K", () => {
  assert.equal(loadDiscovery("MacIntel").getShortcutLabel(), "⌘K");
  assert.equal(loadDiscovery("Win32").getShortcutLabel(), "Ctrl K");
  assert.equal(loadDiscovery("Linux x86_64").getShortcutLabel(), "Ctrl K");
});

test("phase9-search.js supports macOS ⌘K label and grouped instant search results with sequential indices", () => {
  const src = read("src/phase9-search.js");
  assert.match(src, /isMacPlatform/, "phase9-search.js must detect macOS platform");
  assert.match(src, /⌘K/, "phase9-search.js must include ⌘K label");
  assert.match(src, /limit:\s*10/, "phase9-search.js should fetch up to 10 results for grouping");
  assert.match(src, /phase9-search-group-header/, "phase9-search.js must render group headers");
  assert.match(src, /groupOrder\s*=\s*\["category",\s*"topic",\s*"record",\s*"directory"\]/, "Groups must render in stable order");
  assert.match(src, /data-result-index="\$\{index\}"/, "Sequential data-result-index must be preserved");
  assert.match(src, /currentResults\s*=\s*ordered;/, "currentResults must align with grouped display order");
});

test("discovery.css covers preview card, daily strip, group headers, shortcut hint, light mode, reduced motion, and print", () => {
  const css = read("src/discovery.css");
  for (const selector of [
    ".fkh-preview-card",
    ".fkh-daily-strip",
    ".fkh-daily-random",
    ".phase9-search-group-header",
    ".fkh-search-kbd-hint",
    "html.phase8-light .fkh-preview-card",
    "html.phase8-light .fkh-daily-inner",
    "html.phase8-light .phase9-search-group-header",
    "prefers-reduced-motion: reduce",
    "@media print"
  ]) {
    assert.ok(css.includes(selector), `discovery.css missing ${selector}`);
  }
});

test("All 19 public browsing pages wire discovery.css and discovery.js with valid quoted tags", () => {
  const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html")).sort().filter((f) => {
    const s = read(f);
    return s.includes("src/theme.css") && s.includes("src/phase9-search.js");
  });
  assert.equal(pages.length, 19, `Expected 19 browsing pages, got ${pages.length}`);
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /<link rel="stylesheet" href="src\/discovery\.css\?v=[A-Za-z0-9._-]+">/, `${page} missing discovery.css`);
    assert.match(html, /<script src="src\/discovery\.js\?v=[A-Za-z0-9._-]+"><\/script>/, `${page} missing discovery.js`);
    assert.match(html, /<script src="src\/phase9-search\.js\?v=[A-Za-z0-9._-]+"><\/script>/, `${page} missing bumped phase9-search.js`);
    assert.doesNotMatch(html, /<(script|link)\s+(src|href)\//, `${page} contains malformed script/link tag`);
  }
});
