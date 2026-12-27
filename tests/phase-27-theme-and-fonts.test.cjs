const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

function runThemeScript({ search = "", storedPrefs = null, storedLang = null, htmlLang = "ar" } = {}) {
  const store = new Map();
  if (storedPrefs !== null) store.set("functivo-knowledge-hub:phase08:preferences-v1", JSON.stringify(storedPrefs));
  if (storedLang !== null) store.set("functivo-knowledge-hub:language-v1", storedLang);

  const appended = [];
  const meta = {
    attrs: { name: "theme-color", content: "#0A0A0D" },
    getAttribute(k) { return this.attrs[k] ?? null; },
    setAttribute(k, v) { this.attrs[k] = String(v); }
  };

  const classSet = new Set();
  const docEl = {
    lang: htmlLang,
    dataset: {},
    classList: {
      toggle(cls, force) {
        if (force === undefined) {
          if (classSet.has(cls)) { classSet.delete(cls); return false; }
          classSet.add(cls); return true;
        }
        if (force) classSet.add(cls);
        else classSet.delete(cls);
        return Boolean(force);
      },
      contains(cls) { return classSet.has(cls); }
    },
    getAttribute(k) { return k === "lang" ? this.lang : null; },
    setAttribute(k, v) { if (k.startsWith("data-")) this.dataset[k.slice(5)] = String(v); }
  };

  const bodyClassSet = new Set();
  const body = {
    classList: {
      toggle(cls, force) {
        if (force) bodyClassSet.add(cls);
        else bodyClassSet.delete(cls);
        return Boolean(force);
      },
      contains(cls) { return bodyClassSet.has(cls); }
    }
  };

  const document = {
    documentElement: docEl,
    body,
    head: {
      appendChild(el) { appended.push(el); return el; }
    },
    createElement(tag) {
      const el = {
        tagName: tag.toUpperCase(),
        attrs: {},
        rel: "",
        href: "",
        setAttribute(k, v) { this.attrs[k] = String(v); },
        getAttribute(k) { return this.attrs[k] ?? null; }
      };
      return el;
    },
    querySelector(sel) {
      if (sel === 'meta[name="theme-color"]') return meta;
      const m = sel.match(/^link\[data-fkh-script-font="([^"]+)"\]$/);
      if (m) return appended.find((el) => el.attrs["data-fkh-script-font"] === m[1]) || null;
      return null;
    },
    addEventListener() {}
  };

  const window = {
    location: { search },
    localStorage: {
      getItem(k) { return store.has(k) ? store.get(k) : null; },
      setItem(k, v) { store.set(k, String(v)); }
    }
  };

  const code = read("src/theme-fonts.js");
  vm.runInNewContext(code, { window, document, URLSearchParams, console });

  return { window, docEl, body, meta, appended, store };
}

test("theme.css defines warm paper light mode tokens, module overrides, and native script font stacks", () => {
  const css = read("src/theme.css");
  assert.match(css, /#F7F4ED/i, "warm paper background token missing");
  assert.match(css, /#1E1A2B/i, "warm dark ink token missing");
  assert.match(css, /#5235A3/i, "high-contrast violet accent missing");

  for (const selector of [
    ".site-header",
    ".hero-core-card",
    ".category-banner",
    ".record-article-panel",
    ".device-hero",
    ".phase10-explorer-page",
    ".osu-hero",
    ".rn-hero",
    ".card-showcase-hero",
    ".phase9-search-dialog"
  ]) {
    assert.ok(css.includes(selector), `Missing light-mode override for ${selector}`);
  }

  for (const [lang, family] of [
    ["ja", "Noto Sans JP"],
    ["ko", "Noto Sans KR"],
    ["zh", "Noto Sans SC"],
    ["hi", "Noto Sans Devanagari"],
    ["bn", "Noto Sans Bengali"]
  ]) {
    assert.ok(css.includes(`html[lang="${lang}"]`), `Missing font rule for ${lang}`);
    assert.ok(css.includes(family), `Missing font family ${family}`);
  }
});

test("theme-fonts.js defaults to dark mode with zero extra font links for Arabic/Latin/Cyrillic/Turkish", () => {
  for (const lang of ["ar", "en", "es", "fr", "de", "it", "pt", "ru", "tr"]) {
    const env = runThemeScript({ search: `?lang=${lang}`, htmlLang: lang });
    assert.equal(env.docEl.classList.contains("phase8-light"), false);
    assert.equal(env.docEl.dataset.theme, "dark");
    assert.equal(env.meta.getAttribute("content"), "#0A0A0D");
    assert.equal(env.appended.length, 0, `Should not inject script font for ${lang}`);
  }
});

test("theme-fonts.js restores persisted light mode synchronously and preserves existing reader prefs", () => {
  const initialPrefs = { theme: "light", fontScale: 1.15, width: "wide", lineHeight: "relaxed", focus: true };
  const env = runThemeScript({ storedPrefs: initialPrefs, htmlLang: "ar" });

  assert.equal(env.docEl.classList.contains("phase8-light"), true);
  assert.equal(env.body.classList.contains("phase8-light"), true);
  assert.equal(env.docEl.dataset.theme, "light");
  assert.equal(env.meta.getAttribute("content"), "#F7F4ED");

  const next = env.window.FUNCTIVO_THEME.toggleTheme();
  assert.equal(next, "dark");
  assert.equal(env.docEl.classList.contains("phase8-light"), false);
  assert.equal(env.docEl.dataset.theme, "dark");
  assert.equal(env.meta.getAttribute("content"), "#0A0A0D");

  const saved = JSON.parse(env.store.get("functivo-knowledge-hub:phase08:preferences-v1"));
  assert.equal(saved.theme, "dark");
  assert.equal(saved.fontScale, 1.15);
  assert.equal(saved.width, "wide");
  assert.equal(saved.lineHeight, "relaxed");
  assert.equal(saved.focus, true);
});

test("theme-fonts.js loads native Google Font on demand only for ja, ko, zh, hi, bn and deduplicates", () => {
  for (const [lang, expected] of [
    ["ja", "Noto+Sans+JP"],
    ["ko", "Noto+Sans+KR"],
    ["zh", "Noto+Sans+SC"],
    ["hi", "Noto+Sans+Devanagari"],
    ["bn", "Noto+Sans+Bengali"]
  ]) {
    const env = runThemeScript({ search: `?lang=${lang}` });
    assert.equal(env.appended.length, 1, `Expected 1 font link for ${lang}`);
    assert.equal(env.appended[0].attrs["data-fkh-script-font"], lang);
    assert.ok(env.appended[0].href.includes(expected), `Font URL for ${lang} should include ${expected}`);

    const addedAgain = env.window.FUNCTIVO_THEME.ensureLocaleFont(lang);
    assert.equal(addedAgain, false, `Duplicate font link should not be injected for ${lang}`);
    assert.equal(env.appended.length, 1);
  }
});

test("all 22 public HTML pages load theme-fonts.js before stylesheets and theme.css before </head> with zero malformed tags", () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html")).sort();
  let publicCount = 0;

  for (const file of htmlFiles) {
    const html = read(file);
    assert.doesNotMatch(html, /<script\s+src\/[^>]*>/i, `Malformed script tag in ${file}`);
    assert.doesNotMatch(html, /<link\s+href\/[^>]*>/i, `Malformed link tag in ${file}`);

    if (!html.includes("src/styles.css") || !html.includes("phase8.js")) continue;
    publicCount++;

    const earlyScriptIdx = html.indexOf("src/theme-fonts.js");
    const firstCssIdx = html.indexOf('<link rel="stylesheet"');
    const themeCssIdx = html.indexOf("src/theme.css");
    const headCloseIdx = html.indexOf("</head>");

    assert.ok(earlyScriptIdx !== -1, `${file} missing src/theme-fonts.js`);
    assert.ok(earlyScriptIdx < firstCssIdx, `${file} should load theme-fonts.js before first stylesheet`);
    assert.ok(themeCssIdx !== -1, `${file} missing src/theme.css`);
    assert.ok(themeCssIdx < headCloseIdx, `${file} should load theme.css inside <head>`);
    if (html.includes("src/phase8.css")) {
      assert.ok(themeCssIdx > html.indexOf("src/phase8.css"), `${file} should load theme.css after phase8.css`);
    }
  }

  assert.equal(publicCount, 22, "Expected 22 public HTML pages wired with theme-fonts.js and theme.css");
});

test("phase8.js keeps dataset.theme and ensureLocaleFont synced and supports all 14 languages", () => {
  const src = read("src/phase8.js");
  assert.ok(src.includes("document.documentElement.dataset.theme"), "phase8.js should sync dataset.theme");
  assert.ok(src.includes("ensureLocaleFont"), "phase8.js should call FUNCTIVO_THEME.ensureLocaleFont");
  for (const lang of ["tr", "bn", "hi", "ko", "ja", "zh", "ru", "pt", "it", "de", "fr", "es", "en"]) {
    assert.ok(src.includes(`"${lang}"`), `phase8.js missing language code ${lang}`);
  }
});
