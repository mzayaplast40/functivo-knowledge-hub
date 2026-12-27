const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

function loadReaderSandbox(lang = "en") {
  const window = {
    location: {
      href: `https://knowledge.functivo.com/record.html?type=definition&id=ai&lang=${lang}`,
      pathname: "/record.html",
      search: `?type=definition&id=ai&lang=${lang}`
    },
    setTimeout: () => 0
  };
  const document = {
    readyState: "loading",
    documentElement: { lang },
    title: "Artificial Intelligence | Functivo Knowledge Hub",
    body: { classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} },
    addEventListener() {},
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => []
  };
  const code = read("src/record-reader.js");
  vm.runInNewContext(code, { window, document, URL, URLSearchParams, Date, Promise, console });
  return window.FUNCTIVO_READER;
}

test("record-reader.js provides full localized copy for all 14 supported languages", () => {
  const reader = loadReaderSandbox("en");
  const expectedLangs = ["ar", "en", "es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr"];
  for (const lang of expectedLangs) {
    const entry = reader.COPY[lang];
    assert.ok(entry, `Missing COPY for ${lang}`);
    assert.ok(entry.onThisPage, `Missing onThisPage for ${lang}`);
    assert.ok(entry.cite, `Missing cite for ${lang}`);
    assert.ok(entry.copyCitation, `Missing copyCitation for ${lang}`);
    assert.ok(entry.copied, `Missing copied for ${lang}`);
    assert.ok(entry.minRead(3).includes("3"), `minRead should include minutes for ${lang}`);
  }
});

test("record-reader.js estimates reading time accurately for alphabetic and CJK text", () => {
  const reader = loadReaderSandbox("en");
  assert.equal(reader.estimateReadingMinutes("", "en"), 1);
  assert.equal(reader.estimateReadingMinutes("word ".repeat(600), "en"), 3);
  assert.equal(reader.estimateReadingMinutes("漢".repeat(840), "zh"), 2);
  assert.equal(reader.estimateReadingMinutes("あ".repeat(1260), "ja"), 3);
  assert.equal(reader.estimateReadingMinutes("가".repeat(720), "ko"), 2);
});

test("record-reader.js formats APA 7, MLA 9, Plain Text, and BibTeX citations cleanly", () => {
  const reader = loadReaderSandbox("en");
  const meta = {
    title: "Artificial Intelligence",
    id: "ai-def",
    url: "https://knowledge.functivo.com/record.html?type=definition&id=ai-def&lang=en",
    year: "2026",
    lastVerified: "2026-12-20",
    accessedDate: "2026-12-27",
    lang: "en"
  };

  const apa = reader.formatCitation("apa", meta);
  assert.ok(apa.includes("Functivo Knowledge Hub. (2026). Artificial Intelligence."));
  assert.ok(apa.includes("Retrieved 2026-12-27"));
  assert.ok(apa.includes(meta.url));

  const mla = reader.formatCitation("mla", meta);
  assert.ok(mla.includes('"Artificial Intelligence." Functivo Knowledge Hub, 2026-12-20'));

  const plain = reader.formatCitation("plain", meta);
  assert.ok(plain.includes("Artificial Intelligence — Functivo Knowledge Hub (2026-12-20)."));

  const bibtex = reader.formatCitation("bibtex", meta);
  assert.ok(bibtex.startsWith("@misc{functivo_ai-def,"));
  assert.ok(bibtex.includes("title        = {Artificial Intelligence}"));
  assert.ok(bibtex.includes("year         = {2026}"));
  assert.ok(bibtex.includes(`url          = {${meta.url}}`));

  const arApa = reader.formatCitation("apa", { ...meta, title: "الذكاء الاصطناعي", lang: "ar" });
  assert.ok(arApa.includes("تاريخ الاطلاع 2026-12-27"));
});

test("record-reader.css covers sticky sidebar TOC, reading bar, anchor links, citation modal, light mode, and print", () => {
  const css = read("src/record-reader.css");
  for (const selector of [
    ".phase8-reading-progress",
    ".fkh-heading-anchor",
    ".fkh-read-meta",
    ".fkh-cite-btn",
    ".fkh-sticky-toc",
    ".fkh-sticky-toc-item a.is-active",
    ".fkh-cite-backdrop",
    ".fkh-cite-dialog",
    "html.phase8-light .fkh-cite-dialog",
    "html.phase8-light .fkh-sticky-toc-item a.is-active",
    "@media print"
  ]) {
    assert.ok(css.includes(selector), `Missing CSS rule for ${selector}`);
  }
});

test("record.html and topic.html wire record-reader.css and record-reader.js cleanly with zero malformed tags", () => {
  for (const file of ["record.html", "topic.html"]) {
    const html = read(file);
    assert.ok(html.includes("src/record-reader.css"), `${file} missing record-reader.css`);
    assert.ok(html.includes("src/record-reader.js"), `${file} missing record-reader.js`);
    assert.ok(html.indexOf("src/record-reader.css") > html.indexOf("src/theme.css"), `${file} should load record-reader.css after theme.css`);
    assert.ok(html.indexOf("src/record-reader.js") > html.indexOf("src/phase8.js"), `${file} should load record-reader.js after phase8.js`);
    assert.doesNotMatch(html, /<script\s+src\/[^>]*>/i, `Malformed script tag in ${file}`);
  }
});
