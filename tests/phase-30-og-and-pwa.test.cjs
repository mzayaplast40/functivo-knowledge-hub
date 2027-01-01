"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { pathToFileURL } = require("node:url");

const ROOT = path.resolve(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const siteCfgCtx = { window: {} };
vm.runInNewContext(read("src/site-config.js"), siteCfgCtx);
const SUPPORTED_LOCALES = [...siteCfgCtx.window.FUNCTIVO_SITE_CONFIG.supportedLocales];

test("og-image.mjs generates valid, escaped 1200x630 SVGs for records, topics, and RTL/LTR locales", async () => {
  const mod = await import(pathToFileURL(path.join(ROOT, "server", "og-image.mjs")).href);
  const store = mod.createOgImageStore(ROOT);

  // Record in Arabic (RTL)
  const arSvg = store.renderSvg({ id: "javascript-language", type: "definition", lang: "ar" });
  assert.match(arSvg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="1200" height="630"/);
  assert.match(arSvg, /direction="rtl"/);
  assert.match(arSvg, /JavaScript/i);
  assert.match(arSvg, /تعريف · AR/);

  // Record in Turkish (LTR, no Arabic leakage)
  const trSvg = store.renderSvg({ id: "javascript-language", type: "definition", lang: "tr" });
  assert.match(trSvg, /TANIM · TR/);
  assert.doesNotMatch(trSvg, /direction="rtl"/);
  assert.doesNotMatch(trSvg, /[\u0600-\u06FF]/);

  // Topic in English
  const topicSvg = store.renderSvg({ id: "scientific-terminology", kind: "topic", lang: "en" });
  assert.match(topicSvg, /TOPIC · EN/);
  assert.match(topicSvg, /Scientific terminology/i);

  // Invalid / XSS-like ID falls back safely to site copy with zero raw angle brackets
  const safeSvg = store.renderSvg({ id: "<script>alert(1)</script>", lang: "en" });
  assert.doesNotMatch(safeSvg, /<script>/i);
  assert.match(safeSvg, /KNOWLEDGE HUB · EN/);

  // XML escaping helper
  assert.equal(mod.escapeXml(`a<b&c>"'`), "a&lt;b&amp;c&gt;&quot;&#39;");
});

test("manifest.json meets PWA standards with separate any and maskable icons and shortcuts", () => {
  const manifest = JSON.parse(read("manifest.json"));
  assert.equal(manifest.id, "/hub/");
  assert.equal(manifest.start_url, "/hub/");
  assert.equal(manifest.scope, "/hub/");
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.short_name.length <= 12, "short_name must be <= 12 characters");
  const purposes = manifest.icons.map((i) => i.purpose);
  assert.ok(purposes.includes("any"));
  assert.ok(purposes.includes("maskable"));
  assert.ok(!purposes.includes("any maskable"), "any and maskable must be separate icon entries");
  assert.ok(fs.existsSync(path.join(ROOT, "assets", "icon-maskable.svg")));
  assert.ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 2);
});

test("sw.js defines versioned caches, offline saved fallback, bypasses sensitive APIs, and handles messages", () => {
  const sw = read("sw.js");
  const shellMatch = sw.match(/SHELL_CACHE\s*=\s*"(fkh-shell-v(\d+))"/);
  const runtimeMatch = sw.match(/RUNTIME_CACHE\s*=\s*"(fkh-runtime-v(\d+))"/);
  assert.ok(shellMatch && Number(shellMatch[2]) >= 1, "sw.js must define versioned SHELL_CACHE");
  assert.ok(runtimeMatch && Number(runtimeMatch[2]) >= 1, "sw.js must define versioned RUNTIME_CACHE");
  assert.equal(shellMatch[2], runtimeMatch[2], "SHELL_CACHE and RUNTIME_CACHE major versions must stay in sync");
  assert.match(sw, /SAVED_CACHE\s*=\s*"fkh-saved-v\d+"/);
  assert.match(sw, /\/api\/auth\//);
  assert.match(sw, /\/api\/assistant/);
  assert.match(sw, /\/api\/og/);
  assert.match(sw, /CACHE_SAVED_URLS/);
  assert.match(sw, /REMOVE_SAVED_URL/);
  assert.match(sw, /GET_SAVED_CACHE_COUNT/);
});

test("pwa.js defines complete COPY across all 14 languages and collects saved record/topic URLs", () => {
  const code = read("src/pwa.js");
  const noop = () => {};
  const store = new Map([
    ["functivo-knowledge-hub:saved-records-v1", JSON.stringify(["javascript-language"])],
    ["functivo-knowledge-hub:saved-topics-v2", JSON.stringify(["scientific-terminology"])]
  ]);
  const sandbox = {
    window: {
      location: { search: "", href: "http://localhost:3000/saved.html", pathname: "/saved.html", hostname: "localhost", protocol: "http:" },
      localStorage: { getItem: (k) => store.get(k) || null, setItem: (k, v) => store.set(k, v) },
      sessionStorage: { getItem: () => null, setItem: noop },
      addEventListener: noop,
      matchMedia: () => ({ matches: false }),
      setTimeout,
      clearTimeout,
      FUNCTIVO_RECORDS: { records: [{ id: "javascript-language", type: "definition" }] }
    },
    document: {
      readyState: "loading",
      documentElement: { lang: "en", dir: "ltr" },
      addEventListener: noop,
      getElementById: () => null,
      createElement: () => ({ setAttribute: noop, appendChild: noop, addEventListener: noop, querySelector: () => null, style: {} }),
      body: { appendChild: noop }
    },
    navigator: { onLine: true, userAgent: "Mozilla/5.0" },
    URL,
    URLSearchParams,
    MutationObserver: class { observe() {} },
    Map,
    Set,
    Object,
    Array,
    String,
    Boolean,
    Number,
    JSON,
    console
  };
  sandbox.window.document = sandbox.document;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  const api = sandbox.window.FUNCTIVO_PWA;
  assert.ok(api);

  for (const lang of SUPPORTED_LOCALES) {
    assert.ok(api.COPY[lang], `Missing pwa COPY for ${lang}`);
    assert.equal(typeof api.COPY[lang].offlineCount(3), "string");
    assert.equal(typeof api.COPY[lang].offlineDone(3), "string");
    if (lang !== "ar" && lang !== "ur") {
      assert.doesNotMatch(api.COPY[lang].offlineTitle, /[\u0600-\u06FF]/);
      assert.doesNotMatch(api.COPY[lang].installTitle, /[\u0600-\u06FF]/);
    }
  }

  const urls = api.collectSavedUrls("tr");
  assert.ok(urls.includes("/hub/saved.html"));
  assert.ok(urls.includes("/hub/src/records-data.js"));
  assert.ok(urls.includes("/hub/src/records-tr.js"));
  assert.ok(urls.includes("/hub/record.html?type=definition&id=javascript-language&lang=tr"));
  assert.ok(urls.includes("/hub/topic.html?id=scientific-terminology&lang=tr"));
});

test("seo.js emits dynamic /api/og metadata and all 19 browsing pages wire pwa.css and pwa.js cleanly", () => {
  const seo = read("src/seo.js");
  assert.match(seo, /\/api\/og\?/);
  assert.match(seo, /addMeta\("og:image:type", "image\/svg\+xml"/);
  assert.match(seo, /addMeta\("og:image:width", "1200"/);
  assert.match(seo, /addMeta\("og:image:height", "630"/);

  const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html")).sort().filter((f) => {
    const s = read(f);
    return s.includes("src/theme.css") && s.includes("src/phase9-search.js");
  });
  assert.equal(pages.length, 19);
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /<link rel="stylesheet" href="src\/pwa\.css\?v=[A-Za-z0-9._-]+">/, `${page} missing pwa.css`);
    assert.match(html, /<script src="src\/pwa\.js\?v=[A-Za-z0-9._-]+"><\/script>/, `${page} missing pwa.js`);
    if (html.includes("src/seo.js")) {
      assert.match(html, /<script src="src\/seo\.js\?v=[A-Za-z0-9._-]+"><\/script>/, `${page} missing bumped seo.js`);
    }
    assert.doesNotMatch(html, /<(script|link)\s+(src|href)\//, `${page} malformed tag`);
  }
  for (const corePage of ["index.html", "record.html", "topic.html"]) {
    assert.match(read(corePage), /<script src="src\/seo\.js\?v=[A-Za-z0-9._-]+"><\/script>/, `${corePage} must load bumped seo.js`);
  }
});
