import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

function normalizeBasePath(value) {
  const raw = String(value ?? "").trim();
  if (!raw || raw === "/") return "";
  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  const cleaned = withLeading.replace(/\/+$/, "");
  if (!/^\/[A-Za-z0-9._~/-]*$/.test(cleaned) || cleaned.split("/").some((part) => part === "." || part === "..")) {
    throw new Error(`Invalid base path: ${raw}`);
  }
  return cleaned;
}

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const arg = process.argv.find((value) => value.startsWith("--origin="))?.slice("--origin=".length) || "";
const basePathArg = process.argv.find((value) => value.startsWith("--base-path="))?.slice("--base-path=".length);
const useDefaultOrigin = process.argv.includes("--default-origin");
const defaultHubOrigin = process.env.PUBLIC_SITE_ORIGIN || "https://functivo.com";
const requestedOrigin = arg || process.env.PUBLIC_SITE_ORIGIN || (useDefaultOrigin ? defaultHubOrigin : "");
const basePath = normalizeBasePath(basePathArg !== undefined ? basePathArg : (process.env.BASE_PATH ?? "/hub"));
const mainSiteUrl = String(process.env.MAIN_SITE_URL || "https://functivo.com").trim().replace(/\/+$/, "");
const require = createRequire(import.meta.url);
const { normalizeOrigin } = require("./site-origin.cjs");
const originResult = normalizeOrigin(requestedOrigin);

if (!originResult.valid) {
  console.error("Usage: node scripts/build-seo.mjs --origin=https://functivo.com --base-path=/hub (or set PUBLIC_SITE_ORIGIN / BASE_PATH / pass --default-origin)");
  console.error(originResult.reason || "A real public HTTPS origin is required; no domain is assumed or fabricated.");
  process.exit(2);
}

const origin = originResult.value;
const hubOrigin = `${origin}${basePath}`;

function readBrowserData(relativePath, globalName) {
  const context = { window: {} };
  const source = fs.readFileSync(path.join(root, relativePath), "utf8");
  vm.runInNewContext(source, context, { filename: relativePath, timeout: 5000 });
  const value = context.window[globalName];
  if (!value || typeof value !== "object") throw new Error(`Unable to load ${globalName} from ${relativePath}`);
  return value;
}

const data = readBrowserData("src/data.js", "FUNCTIVO_DATA");
const taxonomy = readBrowserData("src/taxonomy.js", "FUNCTIVO_TAXONOMY");
const recordsData = readBrowserData("src/records-data.js", "FUNCTIVO_RECORDS");
const phase4Context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "src/phase4-data.js"), "utf8"), phase4Context, { filename: "src/phase4-data.js", timeout: 5000 });
vm.runInNewContext(fs.readFileSync(path.join(root, "src/os-updates-data.js"), "utf8"), phase4Context, { filename: "src/os-updates-data.js", timeout: 5000 });
const phase4 = phase4Context.window.FUNCTIVO_PHASE4;
const releaseNotes = readBrowserData("src/software-release-notes-data.js", "FUNCTIVO_SOFTWARE_RELEASE_NOTES");
const translations = readBrowserData("src/i18n.js", "FUNCTIVO_I18N");
const siteConfig = readBrowserData("src/site-config.js", "FUNCTIVO_SITE_CONFIG");
const configuredLocales = Array.isArray(siteConfig.supportedLocales) ? siteConfig.supportedLocales.map(String).filter(Boolean) : [];
const locales = [...new Set(configuredLocales.length ? configuredLocales : ["ar", "en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"] )];
const implementedContentLocales = new Set(["ar", "en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"]);
const unsupportedLocales = locales.filter(locale =>
  !implementedContentLocales.has(locale) || !translations[locale] || typeof translations[locale] !== "object"
);
if (unsupportedLocales.length) {
  console.error(`Refusing to publish hreflang for locale(s) that are not fully implemented in the current UI/content renderers: ${unsupportedLocales.join(", ")}. Complete and review all translations before adding them to supportedLocales.`);
  process.exit(2);
}
const configuredDefaultLocale = String(siteConfig.defaultLocale || "");
if (!locales.includes(configuredDefaultLocale)) {
  console.error(`The default locale '${configuredDefaultLocale || "(empty)"}' must be included in supportedLocales.`);
  process.exit(2);
}
for (const locale of locales) {
  const keys = Object.keys(translations[locale] || {});
  if (!keys.length || keys.some(key => typeof translations[locale][key] !== "string" || !translations[locale][key].trim())) {
    console.error(`Locale '${locale}' has missing or empty interface translations; refusing to generate SEO files.`);
    process.exit(2);
  }
}
const defaultLocale = configuredDefaultLocale;

const toDateOnly = (value, fallback) => {
  const match = String(value || "").match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : fallback;
};
const datasetLastmod = toDateOnly(recordsData.updatedAt || recordsData.generatedAt, "2026-12-23");
const staticPages = [
  { path: "/", lastmod: datasetLastmod, changefreq: "weekly", priority: "1.0" },
  { path: "/catalog.html", lastmod: datasetLastmod, changefreq: "weekly", priority: "0.9" },
  { path: "/devices.html", lastmod: datasetLastmod, changefreq: "weekly", priority: "0.8" },
  { path: "/software.html", lastmod: datasetLastmod, changefreq: "weekly", priority: "0.8" },
  { path: "/drivers.html", lastmod: datasetLastmod, changefreq: "weekly", priority: "0.8" },
  { path: "/operating-systems.html", lastmod: datasetLastmod, changefreq: "weekly", priority: "0.8" },
  { path: "/os-updates.html", lastmod: datasetLastmod, changefreq: "weekly", priority: "0.8" },
  { path: "/policies.html", lastmod: datasetLastmod, changefreq: "yearly", priority: "0.4" }
];
const explicitLastmod = {
  "mozilla-firefox-162": "2027-01-01",
  "tls-1-3": "2027-01-01",
  "device-pulse-oximeter": "2027-01-01",
  "definition-zero-knowledge-proof": "2027-01-01",
  "definition-differential-privacy": "2027-01-01",
  "definition-post-quantum-cryptography": "2027-01-01",
  "definition-purchasing-power-parity": "2027-01-01",
  "definition-liquidity-trap": "2027-01-01",
  "definition-gravitational-waves": "2027-01-01",
  "definition-prime-editing": "2027-01-01"
};
const pickLastmod = (id, itemDate, fallback) => {
  const staticDate = explicitLastmod[id] || "";
  const dynamicDate = toDateOnly(itemDate, "");
  if (staticDate && dynamicDate) return dynamicDate > staticDate ? dynamicDate : staticDate;
  return staticDate || dynamicDate || fallback;
};
const releaseNotePages = (phase4.software || [])
  .filter((item) => (releaseNotes.programs?.[item.id]?.releases || []).length >= 2)
  .map((item) => ({ path: "/software-release-notes.html", params: { id: item.id }, lastmod: pickLastmod(item.id, item.lastVerified || item.releaseDate, datasetLastmod), changefreq: "monthly", priority: "0.7" }));
const osUpdatePages = (phase4.osUpdates || [])
  .filter((item) => (item.sources || []).length >= 1 && String(item.summary || item.summaryEn || "").trim().length >= 40)
  .map((item) => ({ path: "/os-updates.html", params: { id: item.id }, lastmod: pickLastmod(item.id, item.releaseDate || item.lastVerified, datasetLastmod), changefreq: "monthly", priority: "0.7" }));
const technicalUpdatePages = [
  ...(phase4.operatingSystems || []).filter((item) => (item.sources || []).length >= 2)
    .map((item) => ({ path: "/technical-update-center.html", params: { type: "os", id: item.id }, lastmod: pickLastmod(item.id, item.lastVerified || item.releaseDate, datasetLastmod), changefreq: "monthly", priority: "0.7" })),
  ...(phase4.drivers || []).filter((item) => item.status === "versioned" && (item.sources || []).length >= 1)
    .map((item) => ({ path: "/technical-update-center.html", params: { type: "driver", id: item.id }, lastmod: pickLastmod(item.id, item.lastVerified || item.releaseDate, datasetLastmod), changefreq: "monthly", priority: "0.7" }))
];
const entityPages = [
  ...(data.categories || []).map((item) => ({ path: "/category.html", params: { id: item.id }, lastmod: datasetLastmod, changefreq: "weekly", priority: "0.9" })),
  ...(taxonomy.topics || []).map((item) => ({ path: "/topic.html", params: { id: item.id }, lastmod: datasetLastmod, changefreq: "monthly", priority: "0.8" })),
  ...(recordsData.records || []).filter((item) => item?.contentStatus === "Published").map((item) => ({ path: "/record.html", params: { type: item.type, id: item.slug || item.id }, lastmod: pickLastmod(item.id, item.lastVerified || item.releaseDate, datasetLastmod), changefreq: "monthly", priority: "0.8" })),
  ...releaseNotePages,
  ...technicalUpdatePages,
  ...osUpdatePages
];

const xmlEscape = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");

function localizedUrl(page, locale) {
  const url = new URL(`${basePath}${page.path}`, origin);
  for (const [key, value] of Object.entries(page.params || {})) {
    if (value !== undefined && value !== null && String(value)) url.searchParams.set(key, String(value));
  }
  if (locale !== defaultLocale) url.searchParams.set("lang", locale);
  return url.href;
}

const seen = new Set();
const pages = [...staticPages, ...entityPages].filter((page) => {
  const key = localizedUrl(page, defaultLocale);
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

const entries = pages.map((page) => {
  const canonical = localizedUrl(page, defaultLocale);
  const lastmod = toDateOnly(page.lastmod, datasetLastmod);
  const changefreq = page.changefreq || "monthly";
  const priority = page.priority || "0.7";
  const alternates = locales.map((locale) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${xmlEscape(localizedUrl(page, locale))}"/>`).join("\n");
  return `  <url>\n    <loc>${xmlEscape(canonical)}</loc>\n    <lastmod>${xmlEscape(lastmod)}</lastmod>\n    <changefreq>${xmlEscape(changefreq)}</changefreq>\n    <priority>${xmlEscape(priority)}</priority>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(localizedUrl(page, defaultLocale))}"/>\n  </url>`;
}).join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), xml);
fs.writeFileSync(path.join(root, "robots.txt"), [
  "User-agent: *",
  `Allow: ${basePath || ""}/`,
  `Disallow: ${basePath}/api/`,
  `Disallow: ${basePath}/server/`,
  `Disallow: ${basePath}/admin.html`,
  `Disallow: ${basePath}/assistant-admin.html`,
  `Disallow: ${basePath}/cms.html`,
  `Disallow: ${basePath}/account.html`,
  `Disallow: ${basePath}/profile.html`,
  // Keep noindex pages (search.html, saved.html, my-updates.html) crawlable so search engines can read their page-level directive.
  // robots.txt is not an access-control mechanism; protected routes must be secured by the server.
  `Sitemap: ${hubOrigin}/sitemap.xml`,
  ""
].join("\n"));

const config = `/* Generated by scripts/build-seo.mjs. Keep the real origin in deployment configuration. */\nwindow.FUNCTIVO_SITE_CONFIG = Object.freeze({origin:${JSON.stringify(origin)},hubOrigin:${JSON.stringify(hubOrigin)},basePath:${JSON.stringify(basePath)},mainSiteUrl:${JSON.stringify(mainSiteUrl)},defaultLocale:${JSON.stringify(defaultLocale)},supportedLocales:${JSON.stringify(locales)}});\n`;
fs.writeFileSync(path.join(root, "src/site-config.js"), config);
console.log(`Generated sitemap.xml and robots.txt for ${hubOrigin} (${pages.length} canonical URLs; ${data.categories?.length || 0} categories, ${taxonomy.topics?.length || 0} topics, ${recordsData.records?.length || 0} records, ${releaseNotePages.length} software release-note pages, ${technicalUpdatePages.length} OS/driver detail pages, ${osUpdatePages.length} OS update pages; locales: ${locales.join(", ")}).`);
