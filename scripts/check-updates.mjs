#!/usr/bin/env node
/**
 * Safe, zero-fabrication Official Release Update Checker & In-Place SEO-Safe Updater.
 *
 * Modes:
 *   1. Check mode (read-only):
 *      node scripts/check-updates.mjs --check [--offline] [--json]
 *      Queries verified official release APIs/JSON/RSS endpoints only (never scrapes HTML,
 *      never mutates repository files). Unreachable or non-API vendor pages are marked
 *      "manual-check-required".
 *
 *   2. Apply mode (in-place owner-approved update):
 *      node scripts/check-updates.mjs --apply <record-id> --version <new-ver> --date <YYYY-MM-DD> --source <official-url>
 *      Preserves canonical record ID & URL, archives the previous { version, releaseDate, sourceUrl }
 *      into `versionHistory`, updates `version` + `lastVerified` / `releaseDate` + source metadata,
 *      preserves all 16-language descriptions/summaries, rebuilds `src/records-data.js` (when updating
 *      private records), regenerates `sitemap.xml` (`lastmod`), and refreshes `SHA256SUMS.txt`.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, "..");
const require = createRequire(import.meta.url);
const { hasPublicHostnameSyntax } = require("./site-origin.cjs");

const USER_AGENT = "FunctivoKnowledgeHub-ReleaseChecker/1.0 (+https://functivo.com/hub/policies.html)";
const REQUEST_TIMEOUT_MS = 8000;

export const CHECKER_RELEASE_FEEDS = Object.freeze({
  "visual-studio-code-150": {
    method: "github-releases-api",
    url: "https://api.github.com/repos/microsoft/vscode/releases/latest",
    officialPage: "https://code.visualstudio.com/updates/"
  },
  "obs-studio-33-0": {
    method: "github-releases-api",
    url: "https://api.github.com/repos/obsproject/obs-studio/releases/latest",
    officialPage: "https://obsproject.com/download"
  },
  "keepassxc-2-8-0": {
    method: "github-releases-api",
    url: "https://api.github.com/repos/keepassxreboot/keepassxc/releases/latest",
    officialPage: "https://keepassxc.org"
  },
  "audacity-4-0-2": {
    method: "github-releases-api",
    url: "https://api.github.com/repos/audacity/audacity/releases/latest",
    officialPage: "https://www.audacityteam.org/download/"
  },
  "git-2-98-0": {
    method: "github-releases-api",
    url: "https://api.github.com/repos/git-for-windows/git/releases/latest",
    officialPage: "https://git-scm.com/downloads"
  },
  "mozilla-firefox-162": {
    method: "official-json-feed",
    url: "https://product-details.mozilla.org/1.0/firefox_versions.json",
    jsonKey: "LATEST_FIREFOX_VERSION",
    officialPage: "https://www.firefox.com/"
  },
  "nodejs-26-13-0-lts": {
    method: "official-json-feed",
    url: "https://nodejs.org/dist/index.json",
    jsonSelector: "latest-lts-26",
    officialPage: "https://nodejs.org/en/download"
  },
  "software-postgresql": {
    method: "official-rss",
    url: "https://www.postgresql.org/versions.rss",
    officialPage: "https://www.postgresql.org/support/versioning/"
  },
  "google-chrome-159": {
    method: "official-rss",
    url: "https://chromereleases.googleblog.com/feeds/posts/default?alt=rss",
    officialPage: "https://chromereleases.googleblog.com/"
  },
  "software-docker": {
    method: "official-rss",
    url: "https://docs.docker.com/desktop/release-notes/index.xml",
    officialPage: "https://docs.docker.com/desktop/release-notes/"
  },
  "python-3-15-3": {
    method: "official-rss",
    url: "https://www.python.org/downloads/feed.rss",
    officialPage: "https://www.python.org/downloads/"
  }
});

export function validateOfficialUrl(rawUrl) {
  const input = String(rawUrl || "").trim();
  if (!input) return { valid: false, reason: "Empty URL." };
  let parsed;
  try {
    parsed = new URL(input);
  } catch {
    return { valid: false, reason: "Malformed URL." };
  }
  if (parsed.protocol !== "https:") {
    return { valid: false, reason: "Only HTTPS URLs are permitted." };
  }
  if (parsed.username || parsed.password) {
    return { valid: false, reason: "Credential-bearing URLs are forbidden." };
  }
  if (!hasPublicHostnameSyntax(parsed.hostname)) {
    return { valid: false, reason: "Non-public or local hostname rejected." };
  }
  return { valid: true, url: parsed.href, hostname: parsed.hostname };
}

export function isValidDateOnly(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function normalizeVersion(raw) {
  const text = String(raw || "").trim();
  const match = text.match(/(\d+(?:\.\d+){1,3})/);
  return match ? match[1] : text.replace(/^v/i, "").trim();
}

export function compareVersionStrings(recordedRaw, candidateRaw) {
  const a = normalizeVersion(recordedRaw);
  const b = normalizeVersion(candidateRaw);
  if (!a || !b) return 0;
  const pa = a.split(".").map((n) => Number.parseInt(n, 10));
  const pb = b.split(".").map((n) => Number.parseInt(n, 10));
  if (pa.some(Number.isNaN) || pb.some(Number.isNaN)) {
    return a === b ? 0 : 1;
  }
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i += 1) {
    const va = pa[i] || 0;
    const vb = pb[i] || 0;
    if (vb > va) return 1;
    if (vb < va) return -1;
  }
  return 0;
}

export function extractRssLatestItem(xmlText) {
  const source = String(xmlText || "");
  const itemMatch = source.match(/<item\b[^>]*>([\s\S]*?)<\/item>/i) || source.match(/<entry\b[^>]*>([\s\S]*?)<\/entry>/i);
  if (!itemMatch) return null;
  const block = itemMatch[1];
  const unwrap = (tag) => {
    const m = block.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
    if (!m) return "";
    return m[1].replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, "$1").trim();
  };
  const linkAttr = block.match(/<link\b[^>]*href=["']([^"']+)["']/i)?.[1] || "";
  return {
    title: unwrap("title"),
    link: unwrap("link") || linkAttr,
    publishedAt: unwrap("pubDate") || unwrap("updated") || unwrap("published") || ""
  };
}

export function loadCatalogSnapshots(rootDir = ROOT) {
  const readWindowData = (files, prop) => {
    const ctx = { window: {} };
    for (const rel of files) {
      const fullPath = path.join(rootDir, rel);
      if (!fs.existsSync(fullPath)) continue;
      const code = fs.readFileSync(fullPath, "utf8");
      vm.runInNewContext(code, ctx, { filename: rel, timeout: 5000 });
    }
    return prop ? ctx.window[prop] : ctx.window;
  };

  const basePhase4 = readWindowData(["src/phase4-data.js"], "FUNCTIVO_PHASE4") || { software: [], operatingSystems: [], drivers: [], compatibility: [] };
  const mergedPhase4 = readWindowData(["src/phase4-data.js", "src/os-updates-data.js"], "FUNCTIVO_PHASE4") || basePhase4;
  const privatePath = path.join(rootDir, "server/private/records-data.json");
  const privatePayload = fs.existsSync(privatePath) ? JSON.parse(fs.readFileSync(privatePath, "utf8")) : { records: [] };

  return {
    basePhase4,
    phase4: mergedPhase4,
    recordsPayload: privatePayload,
    records: privatePayload.records || []
  };
}

export function parseFeedVersion(feed, payloadText) {
  if (!feed || !payloadText) return null;
  if (feed.method === "github-releases-api") {
    const json = JSON.parse(payloadText);
    if (json.prerelease || json.draft) return null;
    const version = normalizeVersion(json.tag_name || json.name || "");
    if (!version || !/\d+\.\d+/.test(version)) return null;
    return {
      version,
      releaseDate: json.published_at ? String(json.published_at).slice(0, 10) : null,
      sourceUrl: validateOfficialUrl(json.html_url || feed.officialPage || feed.url).url || feed.officialPage || feed.url
    };
  }
  if (feed.method === "official-json-feed") {
    const json = JSON.parse(payloadText);
    if (feed.jsonKey) {
      const version = normalizeVersion(json[feed.jsonKey]);
      if (!version || !/\d+\.\d+/.test(version)) return null;
      return {
        version,
        releaseDate: null,
        sourceUrl: feed.officialPage || feed.url
      };
    }
    if (feed.jsonSelector === "latest-lts-26" && Array.isArray(json)) {
      const ltsEntry = json.find((entry) => entry && entry.lts && /^v?26\./.test(String(entry.version || "")))
        || json.find((entry) => entry && entry.lts);
      if (!ltsEntry) return null;
      const version = normalizeVersion(ltsEntry.version);
      if (!version || !/\d+\.\d+/.test(version)) return null;
      return {
        version,
        releaseDate: ltsEntry.date || null,
        sourceUrl: feed.officialPage || feed.url
      };
    }
  }
  if (feed.method === "official-rss") {
    const latest = extractRssLatestItem(payloadText);
    if (!latest || !latest.title) return null;
    const extracted = normalizeVersion(latest.title);
    if (!extracted || !/\d+\.\d+/.test(extracted)) return null;
    const parsedDate = latest.publishedAt ? new Date(latest.publishedAt) : null;
    const isoDate = parsedDate && Number.isFinite(parsedDate.getTime()) ? parsedDate.toISOString().slice(0, 10) : null;
    return {
      version: extracted,
      releaseDate: isoDate,
      sourceUrl: validateOfficialUrl(latest.link).url || feed.officialPage || feed.url
    };
  }
  return null;
}

function collectScannableEntries(snapshots) {
  const items = [];
  for (const sw of snapshots.phase4?.software || []) {
    items.push({
      id: sw.id,
      catalog: "software",
      title: sw.titleEn || sw.title || sw.id,
      currentVersion: sw.version || "",
      releaseDate: sw.releaseDate || "",
      lastVerified: sw.lastVerified || "",
      officialUrl: sw.officialUrl || sw.sources?.[0]?.url || ""
    });
  }
  for (const osItem of snapshots.phase4?.operatingSystems || []) {
    items.push({
      id: osItem.id,
      catalog: "operatingSystems",
      title: osItem.titleEn || osItem.title || osItem.id,
      currentVersion: osItem.version || "",
      releaseDate: osItem.releaseDate || "",
      lastVerified: osItem.lastVerified || "",
      officialUrl: osItem.officialUrl || osItem.sources?.[0]?.url || ""
    });
  }
  for (const drv of snapshots.phase4?.drivers || []) {
    items.push({
      id: drv.id,
      catalog: "drivers",
      title: drv.titleEn || drv.title || drv.id,
      currentVersion: drv.version || "",
      releaseDate: drv.releaseDate || "",
      lastVerified: drv.lastVerified || "",
      officialUrl: drv.officialUrl || drv.sources?.[0]?.url || ""
    });
  }
  for (const rec of snapshots.records || []) {
    const ver = rec.version || rec.domainProfile?.version || "";
    if (!ver && rec.historyType !== "revision") continue;
    items.push({
      id: rec.id,
      catalog: "records",
      title: rec.titleEn || rec.title || rec.id,
      currentVersion: ver || rec.revisions?.[0]?.code || "",
      releaseDate: rec.releaseDate || "",
      lastVerified: rec.lastVerified || "",
      officialUrl: rec.primaryUrl || rec.sources?.[0]?.url || ""
    });
  }
  return items;
}

async function defaultFetch(url) {
  const checked = validateOfficialUrl(url);
  if (!checked.valid) {
    throw new Error(`Refused unsafe URL (${url}): ${checked.reason}`);
  }
  return fetch(checked.url, {
    redirect: "follow",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      "user-agent": USER_AGENT,
      accept: "application/vnd.github+json, application/json, application/rss+xml, application/xml;q=0.9, */*;q=0.8"
    }
  });
}

export async function runCheckUpdates({
  rootDir = ROOT,
  offline = false,
  fetchImpl = defaultFetch,
  feeds = CHECKER_RELEASE_FEEDS,
  now = () => new Date().toISOString()
} = {}) {
  const checkedAt = now();
  const snapshots = loadCatalogSnapshots(rootDir);
  const scannable = collectScannableEntries(snapshots);
  const results = [];

  for (const entry of scannable) {
    const feed = feeds[entry.id] || null;
    if (!feed || offline) {
      results.push({
        id: entry.id,
        catalog: entry.catalog,
        title: entry.title,
        currentVersion: entry.currentVersion,
        latestVerifiedVersion: null,
        latestVerifiedDate: null,
        status: "manual-check-required",
        officialUrl: entry.officialUrl,
        feedUrl: feed ? feed.url : null,
        checkedMethod: feed ? (offline ? "offline" : feed.method) : "manual",
        note: offline && feed ? "Offline check requested; live feed query skipped." : "No official structured API/RSS feed configured; verify vendor page manually."
      });
      continue;
    }

    const validFeed = validateOfficialUrl(feed.url);
    if (!validFeed.valid) {
      results.push({
        id: entry.id,
        catalog: entry.catalog,
        title: entry.title,
        currentVersion: entry.currentVersion,
        latestVerifiedVersion: null,
        latestVerifiedDate: null,
        status: "manual-check-required",
        officialUrl: entry.officialUrl,
        feedUrl: feed.url,
        checkedMethod: feed.method,
        note: `Invalid feed URL (${validFeed.reason}).`
      });
      continue;
    }

    try {
      const response = await fetchImpl(validFeed.url);
      if (!response || !response.ok) {
        results.push({
          id: entry.id,
          catalog: entry.catalog,
          title: entry.title,
          currentVersion: entry.currentVersion,
          latestVerifiedVersion: null,
          latestVerifiedDate: null,
          status: "manual-check-required",
          officialUrl: feed.officialPage || entry.officialUrl,
          feedUrl: validFeed.url,
          checkedMethod: feed.method,
          note: `Feed returned HTTP ${response?.status || "error"}; manual check required.`
        });
        continue;
      }
      const payloadText = await response.text();
      const parsed = parseFeedVersion(feed, payloadText);
      if (!parsed || !parsed.version) {
        results.push({
          id: entry.id,
          catalog: entry.catalog,
          title: entry.title,
          currentVersion: entry.currentVersion,
          latestVerifiedVersion: null,
          latestVerifiedDate: null,
          status: "manual-check-required",
          officialUrl: feed.officialPage || entry.officialUrl,
          feedUrl: validFeed.url,
          checkedMethod: feed.method,
          note: "Feed response did not yield a stable release version; manual check required."
        });
        continue;
      }
      const cmp = compareVersionStrings(entry.currentVersion, parsed.version);
      results.push({
        id: entry.id,
        catalog: entry.catalog,
        title: entry.title,
        currentVersion: entry.currentVersion,
        latestVerifiedVersion: parsed.version,
        latestVerifiedDate: parsed.releaseDate,
        status: cmp > 0 ? "update-available" : "up-to-date",
        officialUrl: parsed.sourceUrl || feed.officialPage || entry.officialUrl,
        feedUrl: validFeed.url,
        checkedMethod: feed.method
      });
    } catch (error) {
      results.push({
        id: entry.id,
        catalog: entry.catalog,
        title: entry.title,
        currentVersion: entry.currentVersion,
        latestVerifiedVersion: null,
        latestVerifiedDate: null,
        status: "manual-check-required",
        officialUrl: feed.officialPage || entry.officialUrl,
        feedUrl: validFeed.url,
        checkedMethod: feed.method,
        note: `Feed unreachable (${error?.message || "network error"}); manual check required.`
      });
    }
  }

  const countBy = (fn) => results.filter(fn).length;
  return {
    checkedAt,
    mode: "check",
    offline: Boolean(offline),
    summary: {
      totalScanned: results.length,
      software: countBy((x) => x.catalog === "software"),
      operatingSystems: countBy((x) => x.catalog === "operatingSystems"),
      drivers: countBy((x) => x.catalog === "drivers"),
      records: countBy((x) => x.catalog === "records"),
      upToDate: countBy((x) => x.status === "up-to-date"),
      updateAvailable: countBy((x) => x.status === "update-available"),
      manualCheckRequired: countBy((x) => x.status === "manual-check-required")
    },
    items: results
  };
}

function upsertSourceEntry(item, { title, publisher, url, date, isKnowledgeRecord }) {
  if (!Array.isArray(item.sources)) item.sources = [];
  const existing = item.sources.find((s) => s && s.url === url);
  if (existing) {
    existing.verifiedAt = date;
    return;
  }
  const sourceEntry = {
    ...(isKnowledgeRecord ? { id: `src-update-${date.replaceAll("-", "")}`, status: "official" } : {}),
    title,
    publisher: publisher || "Official publisher",
    url,
    usedFor: `توثيق الإصدار المحدث (${title}) بتاريخ ${date}.`,
    ...(isKnowledgeRecord ? { usedForEn: `Verified updated release (${title}) on ${date}.` } : {}),
    verifiedAt: date
  };
  item.sources.push(sourceEntry);
}

function pushVersionHistoryEntry(item, prevVersion, prevDate, prevSourceUrl) {
  const versionText = String(prevVersion || "").trim();
  if (!versionText) return;
  if (!Array.isArray(item.versionHistory)) item.versionHistory = [];
  const validPrevSource = validateOfficialUrl(prevSourceUrl);
  const entry = {
    version: versionText,
    releaseDate: String(prevDate || "").trim(),
    ...(validPrevSource.valid ? { sourceUrl: validPrevSource.url } : {})
  };
  const alreadyPresent = item.versionHistory.some(
    (h) => h && h.version === entry.version && (h.releaseDate || "") === entry.releaseDate
  );
  if (!alreadyPresent) {
    item.versionHistory.unshift(entry);
  }
}

export function refreshSha256Sums(rootDir = ROOT) {
  const sumsPath = path.join(rootDir, "SHA256SUMS.txt");
  if (!fs.existsSync(sumsPath)) return { updated: 0 };
  const lines = fs.readFileSync(sumsPath, "utf8").split(/\r?\n/).filter(Boolean);
  const seen = new Set();
  const nextLines = [];
  let updated = 0;

  for (const line of lines) {
    const match = line.match(/^([a-f0-9]{64})\s+\*?(\.\/)?(.+)$/i);
    if (!match) continue;
    const rel = match[3].trim();
    if (seen.has(rel)) continue;
    const full = path.join(rootDir, rel);
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) continue;
    seen.add(rel);
    const digest = crypto.createHash("sha256").update(fs.readFileSync(full)).digest("hex");
    nextLines.push(`${digest}  ./${rel}`);
    if (digest !== match[1].toLowerCase()) updated += 1;
  }

  for (const candidateRel of ["scripts/check-updates.mjs", "tests/phase-63-update-checker.test.cjs"]) {
    if (seen.has(candidateRel)) continue;
    const full = path.join(rootDir, candidateRel);
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) continue;
    seen.add(candidateRel);
    const digest = crypto.createHash("sha256").update(fs.readFileSync(full)).digest("hex");
    nextLines.push(`${digest}  ./${candidateRel}`);
    updated += 1;
  }

  nextLines.sort((a, b) => a.slice(68).localeCompare(b.slice(68)));
  fs.writeFileSync(sumsPath, `${nextLines.join("\n")}\n`, "utf8");
  return { updated, total: nextLines.length };
}

function updatePhase4DataFile(rootDir, bucket, id, { version, date, sourceUrl }) {
  const phase4Path = path.join(rootDir, "src/phase4-data.js");
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(phase4Path, "utf8"), ctx, { filename: "src/phase4-data.js", timeout: 5000 });
  const data = ctx.window.FUNCTIVO_PHASE4;
  const list = data?.[bucket];
  if (!Array.isArray(list)) return null;
  const item = list.find((entry) => entry && entry.id === id);
  if (!item) return null;

  const prevVersion = item.version || "";
  const prevDate = item.releaseDate || item.lastVerified || "";
  const prevSource = item.latestUpdateUrl || item.officialUrl || item.sources?.[0]?.url || "";

  if (prevVersion && prevVersion !== version) {
    pushVersionHistoryEntry(item, prevVersion, prevDate, prevSource);
  }

  item.version = version;
  item.releaseDate = date;
  item.lastVerified = date;
  upsertSourceEntry(item, {
    title: `${item.titleEn || item.title} (${version})`,
    publisher: item.publisherEn || item.publisher || item.manufacturerEn || item.manufacturer || item.familyEn || item.family || "Official publisher",
    url: sourceUrl,
    date,
    isKnowledgeRecord: false
  });

  const banner = "/* Phase 04 — software, device drivers, operating-system releases and compatibility.\n   Version facts are source snapshots, not live feeds. Re-check vendor pages before deployment. */\n";
  fs.writeFileSync(phase4Path, `${banner}window.FUNCTIVO_PHASE4 = ${JSON.stringify(data, null, 2)};\n`, "utf8");
  return {
    id: item.id,
    catalog: bucket,
    previousVersion: prevVersion,
    version: item.version,
    releaseDate: item.releaseDate,
    lastVerified: item.lastVerified,
    versionHistoryCount: item.versionHistory?.length || 0,
    modifiedFiles: ["src/phase4-data.js"]
  };
}

function updateOsUpdatesDataFile(rootDir, id, { version, date, sourceUrl }) {
  const osPath = path.join(rootDir, "src/os-updates-data.js");
  if (!fs.existsSync(osPath)) return null;
  const raw = fs.readFileSync(osPath, "utf8");
  const startMarker = "const additions = [";
  const endMarker = "\n  const i18nOs =";
  const startIdx = raw.indexOf(startMarker);
  const endIdx = raw.indexOf(endMarker);
  if (startIdx < 0 || endIdx < 0) return null;

  const prefix = raw.slice(0, startIdx + "const additions = ".length);
  const arrText = raw.slice(startIdx + "const additions = ".length, endIdx).trim().replace(/;\s*$/, "");
  const suffix = raw.slice(endIdx);
  const additions = JSON.parse(arrText);
  const item = additions.find((entry) => entry && entry.id === id);
  if (!item) return null;

  const prevVersion = item.version || "";
  const prevDate = item.releaseDate || item.lastVerified || "";
  const prevSource = item.latestUpdateUrl || item.officialUrl || item.sources?.[0]?.url || "";

  if (prevVersion && prevVersion !== version) {
    pushVersionHistoryEntry(item, prevVersion, prevDate, prevSource);
  }

  item.version = version;
  item.releaseDate = date;
  item.lastVerified = date;
  upsertSourceEntry(item, {
    title: `${item.titleEn || item.title} (${version})`,
    publisher: item.familyEn || item.family || "Official publisher",
    url: sourceUrl,
    date,
    isKnowledgeRecord: false
  });

  fs.writeFileSync(osPath, `${prefix}${JSON.stringify(additions, null, 2)};${suffix}`, "utf8");
  return {
    id: item.id,
    catalog: "operatingSystems",
    previousVersion: prevVersion,
    version: item.version,
    releaseDate: item.releaseDate,
    lastVerified: item.lastVerified,
    versionHistoryCount: item.versionHistory?.length || 0,
    modifiedFiles: ["src/os-updates-data.js"]
  };
}

function updatePrivateRecordFile(rootDir, id, { version, date, sourceUrl }) {
  const privatePath = path.join(rootDir, "server/private/records-data.json");
  if (!fs.existsSync(privatePath)) return null;
  const payload = JSON.parse(fs.readFileSync(privatePath, "utf8"));
  const records = Array.isArray(payload.records) ? payload.records : [];
  const item = records.find((entry) => entry && (entry.id === id || entry.slug === id));
  if (!item) return null;

  const prevVersion = item.version || item.domainProfile?.version || "";
  const prevDate = item.releaseDate || item.lastVerified || "";
  const prevSource = item.primaryUrl || item.sources?.[0]?.url || "";

  if (prevVersion && prevVersion !== version) {
    pushVersionHistoryEntry(item, prevVersion, prevDate, prevSource);
  }

  item.version = version;
  if (item.domainProfile && typeof item.domainProfile === "object") {
    item.domainProfile.version = version;
  }
  item.releaseDate = date;
  item.lastVerified = date;
  item.updatedAt = `${date}T00:00:00Z`;
  upsertSourceEntry(item, {
    title: `${item.titleEn || item.title} (${version})`,
    publisher: item.sources?.[0]?.publisher || "Official source",
    url: sourceUrl,
    date,
    isKnowledgeRecord: true
  });

  payload.updatedAt = `${date}T00:00:00Z`;
  fs.writeFileSync(privatePath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");

  const publicBuilder = path.join(rootDir, "scripts/build-public-records.mjs");
  const buildRes = spawnSync(process.execPath, [publicBuilder], { cwd: rootDir, encoding: "utf8" });
  if (buildRes.status !== 0) {
    throw new Error(`build-public-records.mjs failed: ${buildRes.stderr || buildRes.stdout}`);
  }

  return {
    id: item.id,
    catalog: "records",
    previousVersion: prevVersion,
    version: item.version,
    releaseDate: item.releaseDate,
    lastVerified: item.lastVerified,
    versionHistoryCount: item.versionHistory?.length || 0,
    modifiedFiles: ["server/private/records-data.json", "src/records-data.js"]
  };
}

export function applyVersionUpdate({
  rootDir = ROOT,
  id,
  version,
  date,
  source,
  origin = "https://functivo.com",
  rebuildSeo = true,
  rebuildChecksums = true
} = {}) {
  const cleanId = String(id || "").trim();
  const cleanVersion = String(version || "").trim();
  const cleanDate = String(date || "").trim();
  const sourceCheck = validateOfficialUrl(source);

  if (!cleanId) throw new Error("Missing required <record-id> for --apply.");
  if (!cleanVersion) throw new Error("Missing required --version <new-ver> for --apply.");
  if (!isValidDateOnly(cleanDate)) throw new Error(`Invalid --date "${cleanDate}" (expected YYYY-MM-DD).`);
  if (!sourceCheck.valid) throw new Error(`Invalid --source URL: ${sourceCheck.reason}`);

  let updated = null;
  for (const bucket of ["software", "operatingSystems", "drivers"]) {
    updated = updatePhase4DataFile(rootDir, bucket, cleanId, {
      version: cleanVersion,
      date: cleanDate,
      sourceUrl: sourceCheck.url
    });
    if (updated) break;
  }

  if (!updated) {
    updated = updateOsUpdatesDataFile(rootDir, cleanId, {
      version: cleanVersion,
      date: cleanDate,
      sourceUrl: sourceCheck.url
    });
  }

  if (!updated) {
    updated = updatePrivateRecordFile(rootDir, cleanId, {
      version: cleanVersion,
      date: cleanDate,
      sourceUrl: sourceCheck.url
    });
  }

  if (!updated) {
    throw new Error(`Record ID not found in phase4 catalogs or records-data.json: ${cleanId}`);
  }

  if (rebuildSeo) {
    const seoScript = path.join(rootDir, "scripts/build-seo.mjs");
    if (fs.existsSync(seoScript)) {
      const seoRes = spawnSync(process.execPath, [seoScript, `--origin=${origin}`, "--base-path=/hub"], {
        cwd: rootDir,
        encoding: "utf8"
      });
      if (seoRes.status !== 0) {
        throw new Error(`build-seo.mjs failed: ${seoRes.stderr || seoRes.stdout}`);
      }
      updated.modifiedFiles.push("sitemap.xml", "robots.txt", "src/site-config.js");
    }
  }

  let checksumSummary = null;
  if (rebuildChecksums) {
    checksumSummary = refreshSha256Sums(rootDir);
    updated.modifiedFiles.push("SHA256SUMS.txt");
  }

  return {
    mode: "apply",
    ...updated,
    sourceUrl: sourceCheck.url,
    checksums: checksumSummary
  };
}

export function parseCliArgs(argv) {
  const args = [...argv];
  const parsed = {
    check: false,
    offline: false,
    json: false,
    applyId: "",
    version: "",
    date: "",
    source: "",
    origin: "https://functivo.com"
  };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--check") {
      parsed.check = true;
    } else if (arg === "--offline") {
      parsed.offline = true;
    } else if (arg === "--json") {
      parsed.json = true;
    } else if (arg === "--apply") {
      parsed.applyId = String(args[++i] || "").trim();
    } else if (arg.startsWith("--apply=")) {
      parsed.applyId = arg.slice("--apply=".length).trim();
    } else if (arg === "--version") {
      parsed.version = String(args[++i] || "").trim();
    } else if (arg.startsWith("--version=")) {
      parsed.version = arg.slice("--version=".length).trim();
    } else if (arg === "--date") {
      parsed.date = String(args[++i] || "").trim();
    } else if (arg.startsWith("--date=")) {
      parsed.date = arg.slice("--date=".length).trim();
    } else if (arg === "--source") {
      parsed.source = String(args[++i] || "").trim();
    } else if (arg.startsWith("--source=")) {
      parsed.source = arg.slice("--source=".length).trim();
    } else if (arg === "--origin") {
      parsed.origin = String(args[++i] || "").trim();
    } else if (arg.startsWith("--origin=")) {
      parsed.origin = arg.slice("--origin=".length).trim();
    }
  }
  return parsed;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.stdout.on("error", (err) => {
    if (err && err.code === "EPIPE") process.exit(0);
    throw err;
  });
  const cli = parseCliArgs(process.argv.slice(2));
  if (cli.applyId) {
    try {
      const result = applyVersionUpdate({
        id: cli.applyId,
        version: cli.version,
        date: cli.date,
        source: cli.source,
        origin: cli.origin
      });
      process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    } catch (error) {
      process.stderr.write(`Update apply failed: ${error.message}\n`);
      process.exitCode = 1;
    }
  } else if (cli.check || process.argv.slice(2).length === 0) {
    runCheckUpdates({ offline: cli.offline })
      .then((report) => {
        if (!cli.json) {
          process.stderr.write(
            `Release update check: ${report.summary.totalScanned} scanned ` +
            `(${report.summary.software} software, ${report.summary.operatingSystems} OS, ${report.summary.drivers} drivers, ${report.summary.records} records) | ` +
            `up-to-date=${report.summary.upToDate}, update-available=${report.summary.updateAvailable}, manual-check-required=${report.summary.manualCheckRequired}\n`
          );
        }
        process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
      })
      .catch((error) => {
        process.stderr.write(`Update check failed: ${error.message}\n`);
        process.exitCode = 1;
      });
  } else {
    process.stderr.write(
      "Usage:\n" +
      "  node scripts/check-updates.mjs --check [--offline] [--json]\n" +
      "  node scripts/check-updates.mjs --apply <record-id> --version <new-ver> --date <YYYY-MM-DD> --source <official-url>\n"
    );
    process.exitCode = 2;
  }
}
