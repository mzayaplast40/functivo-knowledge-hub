const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");

function makeNode(tagName) {
  const attributes = {};
  return {
    tagName: String(tagName).toUpperCase(), attributes,
    rel: "", href: "", hreflang: "", content: "", textContent: "",
    setAttribute(key, value) { attributes[key] = String(value); this[key] = String(value); },
    remove() { this.removed = true; }
  };
}

function runSeo({ pathname, search = "", origin = "https://functivo-test-site.com", supportedLocales = ["ar", "en"] }) {
  const nodes = [];
  const description = makeNode("meta"); description.setAttribute("name", "description"); description.content = "Test description"; nodes.push(description);
  const robots = makeNode("meta"); robots.setAttribute("name", "robots"); robots.content = "index,follow"; nodes.push(robots);
  const schema = makeNode("script"); schema.setAttribute("type", "application/ld+json"); nodes.push(schema);
  const document = {
    title: "Functivo Test",
    documentElement: { lang: "ar", dir: "rtl" },
    body: { dataset: { seoName: "Functivo Test" } },
    head: { append(node) { nodes.push(node); } },
    createElement: makeNode,
    querySelector(selector) {
      if (selector === 'link[rel="canonical"]') return nodes.find((node) => !node.removed && node.tagName === "LINK" && node.rel === "canonical") || null;
      if (selector === 'meta[name="description"]') return description;
      if (selector === 'meta[name="robots"]') return robots;
      if (selector === 'script[type="application/ld+json"]') return schema;
      const match = selector.match(/^meta\[(name|property)="([^"]+)"\]$/);
      if (match) return nodes.find((node) => !node.removed && node.tagName === "META" && node.attributes[match[1]] === match[2]) || null;
      return null;
    },
    querySelectorAll(selector) {
      if (selector === 'link[rel="alternate"][hreflang]') return nodes.filter((node) => !node.removed && node.tagName === "LINK" && node.rel === "alternate" && node.hreflang);
      return [];
    }
  };
  const window = {
    FUNCTIVO_I18N: { ar: { langName: "العربية" }, en: { langName: "English" } },
    FUNCTIVO_SITE_CONFIG: { origin, defaultLocale: "ar", supportedLocales }
  };
  const context = { window, document, location: { pathname, search, origin }, URL, URLSearchParams, console };
  vm.runInNewContext(fs.readFileSync(path.join(root, "src/seo.js"), "utf8"), context, { filename: "src/seo.js" });
  return { window, document, nodes, description, robots };
}

// Canonical identifiers must survive, while tracking and interface-only query keys are removed.
{
  const result = runSeo({
    pathname: "/record.html",
    search: "?utm_source=mail&type=device&id=hp-laserjet-4103fdw&q=irrelevant&lang=en"
  });
  const canonical = result.document.querySelector('link[rel="canonical"]');
  assert.equal(canonical.href, "https://functivo-test-site.com/record.html?type=device&id=hp-laserjet-4103fdw&lang=en");
  assert.equal(result.document.querySelector('meta[property="og:title"]').content, "Functivo Test");
  assert.equal(result.document.querySelector('meta[name="twitter:title"]').content, "Functivo Test");
  assert.equal(result.document.querySelector('meta[name="twitter:description"]').content, "Test description");
  assert.equal(result.document.querySelector('meta[name="twitter:image"]').content, "https://functivo-test-site.com/api/og?lang=en&id=hp-laserjet-4103fdw&type=device");
  const alternates = result.document.querySelectorAll('link[rel="alternate"][hreflang]');
  assert.equal(alternates.find((node) => node.hreflang === "ar").href, "https://functivo-test-site.com/record.html?type=device&id=hp-laserjet-4103fdw");
  assert.equal(alternates.find((node) => node.hreflang === "en").href, "https://functivo-test-site.com/record.html?type=device&id=hp-laserjet-4103fdw&lang=en");
  assert.equal(alternates.find((node) => node.hreflang === "x-default").href, "https://functivo-test-site.com/record.html?type=device&id=hp-laserjet-4103fdw");
  result.window.FUNCTIVO_UPDATE_SEO({ lang: "ar" });
  assert.equal(result.document.querySelector('link[rel="canonical"]').href, "https://functivo-test-site.com/record.html?type=device&id=hp-laserjet-4103fdw");
}

// An unimplemented locale must never appear in runtime hreflang links, even if accidentally configured.
{
  const result = runSeo({ pathname: "/catalog.html", supportedLocales: ["ar", "en", "fr"] });
  const alternates = result.document.querySelectorAll('link[rel="alternate"][hreflang]');
  assert.deepEqual(alternates.map(node => node.hreflang).sort(), ["ar", "en", "x-default"]);
}

// Other entity routes retain only the identifier they actually use.
{
  const category = runSeo({ pathname: "/category.html", search: "?id=devices&q=search-context&lang=ar" });
  assert.equal(category.document.querySelector('link[rel="canonical"]').href, "https://functivo-test-site.com/category.html?id=devices");
  const topic = runSeo({ pathname: "/topic.html", search: "?id=scientific-terminology&ref=homepage" });
  assert.equal(topic.document.querySelector('link[rel="canonical"]').href, "https://functivo-test-site.com/topic.html?id=scientific-terminology");
  const incomplete = runSeo({ pathname: "/record.html", search: "?id=apple-inc" });
  assert.equal(incomplete.document.querySelector('link[rel="canonical"]').href, "https://functivo-test-site.com/record.html");
}

// Software release-note pages preserve the software ID in canonical and language alternates.
{
  const releasePage = runSeo({ pathname: "/software-release-notes.html", search: "?id=7zip-26-06&lang=en&utm_source=mail" });
  assert.equal(releasePage.document.querySelector('link[rel="canonical"]').href, "https://functivo-test-site.com/software-release-notes.html?id=7zip-26-06&lang=en");
  const alternates = releasePage.document.querySelectorAll('link[rel="alternate"][hreflang]');
  assert.equal(alternates.find((node) => node.hreflang === "ar").href, "https://functivo-test-site.com/software-release-notes.html?id=7zip-26-06");
  assert.equal(alternates.find((node) => node.hreflang === "en").href, "https://functivo-test-site.com/software-release-notes.html?id=7zip-26-06&lang=en");
}

// Technical update detail pages retain both the content type and record ID across language alternates.
{
  const detail = runSeo({ pathname: "/technical-update-center.html", search: "?type=os&id=windows-11-26h2&lang=en&utm_source=mail" });
  assert.equal(detail.document.querySelector('link[rel="canonical"]').href, "https://functivo-test-site.com/technical-update-center.html?type=os&id=windows-11-26h2&lang=en");
  const alternates = detail.document.querySelectorAll('link[rel="alternate"][hreflang]');
  assert.equal(alternates.find((node) => node.hreflang === "ar").href, "https://functivo-test-site.com/technical-update-center.html?type=os&id=windows-11-26h2");
  assert.equal(alternates.find((node) => node.hreflang === "en").href, "https://functivo-test-site.com/technical-update-center.html?type=os&id=windows-11-26h2&lang=en");
}

// OS update detail routes preserve their record ID; collection filters are not canonical identifiers.
{
  const update = runSeo({ pathname: "/os-updates.html", search: "?id=windows-kb5143899-2026-12&release=windows-11-26h2&lang=en&utm_source=mail" });
  assert.equal(update.document.querySelector('link[rel="canonical"]').href, "https://functivo-test-site.com/os-updates.html?id=windows-kb5143899-2026-12&lang=en");
  const alternates = update.document.querySelectorAll('link[rel="alternate"][hreflang]');
  assert.equal(alternates.find((node) => node.hreflang === "ar").href, "https://functivo-test-site.com/os-updates.html?id=windows-kb5143899-2026-12");
  assert.equal(alternates.find((node) => node.hreflang === "en").href, "https://functivo-test-site.com/os-updates.html?id=windows-kb5143899-2026-12&lang=en");
}

// The index file normalizes to the site root; no fake local canonical is emitted without a real origin.
{
  const home = runSeo({ pathname: "/index.html", search: "?lang=en&fbclid=123" });
  assert.equal(home.document.querySelector('link[rel="canonical"]').href, "https://functivo-test-site.com/?lang=en");
  const unconfigured = runSeo({ pathname: "/record.html", search: "?type=company&id=apple-inc", origin: "" });
  assert.equal(unconfigured.document.querySelector('link[rel="canonical"]'), null);
}

// Build-time sitemap includes current category, topic and record URLs, not only static pages.
{
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "functivo-seo-test-"));
  try {
    fs.mkdirSync(path.join(temp, "src"), { recursive: true });
    fs.mkdirSync(path.join(temp, "scripts"), { recursive: true });
    for (const file of ["data.js", "taxonomy.js", "records-data.js", "phase4-data.js", "os-updates-data.js", "software-release-notes-data.js", "site-config.js", "i18n.js"]) fs.copyFileSync(path.join(root, "src", file), path.join(temp, "src", file));
    fs.copyFileSync(path.join(root, "scripts/build-seo.mjs"), path.join(temp, "scripts/build-seo.mjs"));
    fs.copyFileSync(path.join(root, "scripts/site-origin.cjs"), path.join(temp, "scripts/site-origin.cjs"));
    const privateRecords = JSON.parse(fs.readFileSync(path.join(root, "server/private/records-data.json"), "utf8"));
    privateRecords.records.find(item => item.id === "apple-inc").contentStatus = "Published";
    const publishedIds = new Set(privateRecords.records.filter(item => item.contentStatus === "Published").map(item => item.id));
    const publicProjection = { ...privateRecords, records: privateRecords.records.filter(item => item.contentStatus === "Published").map(item => ({ ...item, relatedIds: (item.relatedIds || []).filter(id => publishedIds.has(id)) })) };
    const recordContext = { window: { FUNCTIVO_RECORDS: publicProjection } };
    fs.writeFileSync(path.join(temp, "src/records-data.js"), `window.FUNCTIVO_RECORDS = ${JSON.stringify(publicProjection)};\n`);

    const command = spawnSync(process.execPath, [path.join(temp, "scripts/build-seo.mjs"), "--origin=https://functivo-test-site.com"], { encoding: "utf8" });
    assert.equal(command.status, 0, command.stderr || command.stdout);

    const context = { window: {} };
    for (const file of ["data.js", "taxonomy.js", "records-data.js", "phase4-data.js", "os-updates-data.js", "software-release-notes-data.js"]) vm.runInNewContext(fs.readFileSync(path.join(root, "src", file), "utf8"), context);
    const technicalCount = context.window.FUNCTIVO_PHASE4.operatingSystems.filter(item => (item.sources || []).length >= 2).length + context.window.FUNCTIVO_PHASE4.drivers.filter(item => item.status === "versioned" && (item.sources || []).length >= 1).length;
    const releaseNoteCount = Object.values(context.window.FUNCTIVO_SOFTWARE_RELEASE_NOTES.programs).filter(item => (item.releases || []).length >= 2).length;
    const expectedCount = 8 + context.window.FUNCTIVO_DATA.categories.length + context.window.FUNCTIVO_TAXONOMY.topics.length + recordContext.window.FUNCTIVO_RECORDS.records.filter(item => item.contentStatus === 'Published').length + releaseNoteCount + technicalCount + context.window.FUNCTIVO_PHASE4.osUpdates.length;
    const sitemap = fs.readFileSync(path.join(temp, "sitemap.xml"), "utf8");
    assert.equal((sitemap.match(/<loc>/g) || []).length, expectedCount);
    assert.match(sitemap, /https:\/\/functivo-test-site\.com\/hub\/devices\.html/);
    assert.match(sitemap, /https:\/\/functivo-test-site\.com\/hub\/category\.html\?id=devices/);
    assert.match(sitemap, /https:\/\/functivo-test-site\.com\/hub\/topic\.html\?id=scientific-terminology/);
    assert.match(sitemap, /https:\/\/functivo-test-site\.com\/hub\/software-release-notes\.html\?id=7zip-26-06/);
    assert.match(sitemap, /hreflang="en" href="https:\/\/functivo-test-site\.com\/hub\/software-release-notes\.html\?id=7zip-26-06&amp;lang=en"/);
    assert.match(sitemap, /https:\/\/functivo-test-site\.com\/hub\/technical-update-center\.html\?type=os&amp;id=windows-11-26h2/);
    assert.match(sitemap, /https:\/\/functivo-test-site\.com\/hub\/os-updates\.html\?id=windows-kb5143899-2026-12/);
    assert.match(sitemap, /hreflang="en" href="https:\/\/functivo-test-site\.com\/hub\/os-updates\.html\?id=windows-kb5143899-2026-12&amp;lang=en"/);
    assert.match(sitemap, /https:\/\/functivo-test-site\.com\/hub\/technical-update-center\.html\?type=driver&amp;id=epson-l3250-printer-driver-38005/);
    assert.doesNotMatch(sitemap, /technical-update-center\.html\?type=driver&amp;id=(intel-driver-support-assistant|hp-laserjet-4103fdw-driver-selector)/);
    assert.match(sitemap, /software-release-notes\.html\?id=mozilla-firefox-162/);
    assert.doesNotMatch(sitemap, /software-release-notes\.html\?id=(google-chrome-159|visual-studio-code-150)/);
    assert.match(sitemap, /https:\/\/functivo-test-site\.com\/hub\/record\.html\?type=company&amp;id=apple-inc/);
    assert.match(sitemap, /record\.html\?type=definition&amp;id=javascript-language/, 'owner-published definitions must be represented in the generated sitemap');
    assert.match(sitemap, /hreflang="en" href="https:\/\/functivo-test-site\.com\/hub\/record\.html\?type=company&amp;id=apple-inc&amp;lang=en"/);

    const robots = fs.readFileSync(path.join(temp, "robots.txt"), "utf8");
    assert.match(robots, /Sitemap: https:\/\/functivo-test-site\.com\/hub\/sitemap\.xml/);
    for (const route of ["/admin.html", "/assistant-admin.html"]) {
      assert.match(robots, new RegExp(`Disallow: \\/hub${route.replaceAll("/", "\\/")}`), `${route} is disallowed in robots.txt by current build-seo policy`);
      const html = fs.readFileSync(path.join(root, route.slice(1)), "utf8");
      assert.match(html, /<meta[^>]+name=["']robots["'][^>]+noindex/i, `${route} must carry a page-level noindex directive`);
    }
    for (const route of ["/saved.html", "/search.html", "/community-preview.html"]) {
      assert.doesNotMatch(robots, new RegExp(`Disallow: ${route.replaceAll("/", "\\/")}`), `${route} must remain crawlable so its noindex directive can be read`);
      const html = fs.readFileSync(path.join(root, route.slice(1)), "utf8");
      assert.match(html, /<meta[^>]+name=["']robots["'][^>]+noindex/i, `${route} must carry a page-level noindex directive`);
    }
    assert.match(fs.readFileSync(path.join(root, "card-showcase.html"), "utf8"), /name="robots" content="noindex,follow"/);
    assert.match(fs.readFileSync(path.join(temp, "src/site-config.js"), "utf8"), /origin:"https:\/\/functivo-test-site\.com"/);

    fs.writeFileSync(path.join(temp, "src/site-config.js"), 'window.FUNCTIVO_SITE_CONFIG = Object.freeze({origin:"",defaultLocale:"ar",supportedLocales:["ar","en","xx"]});\n');
    fs.rmSync(path.join(temp, "sitemap.xml"), { force: true });
    const unsupportedLocaleBuild = spawnSync(process.execPath, [path.join(temp, "scripts/build-seo.mjs"), "--origin=https://functivo-test-site.com"], { encoding: "utf8" });
    assert.equal(unsupportedLocaleBuild.status, 2);
    assert.match(unsupportedLocaleBuild.stderr, /not fully implemented in the current UI\/content renderers/i);
    assert.equal(fs.existsSync(path.join(temp, "sitemap.xml")), false, "Unsupported locales must not produce a sitemap with false hreflang declarations");
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

console.log("PASS: canonical entity IDs, language alternates, no-origin behavior, and entity-aware sitemap generation.");
