#!/usr/bin/env node
/**
 * Safe, non-scraping official source/version & link-health check pipeline.
 * - Uses official GitHub Releases API, official JSON release feeds, official RSS/Atom feeds,
 *   and HTTP HEAD status checks only (never scrapes HTML).
 * - Never auto-publishes or overwrites historical snapshots.
 * - Logs proposed updates into server/private/pending-updates.json with reviewStatus: "Needs Review".
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, "..");
const require = createRequire(import.meta.url);
const { hasPublicHostnameSyntax } = require("./site-origin.cjs");

export const DEFAULT_OUTPUT_PATH = path.join(ROOT, "server", "private", "pending-updates.json");
const USER_AGENT = "FunctivoKnowledgeHub-SourceChecker/1.0 (+https://knowledge.functivo.com/policies.html)";
const REQUEST_TIMEOUT_MS = 8000;

export const OFFICIAL_RELEASE_FEEDS = Object.freeze([
  {
    recordId: "visual-studio-code-150",
    catalog: "software",
    title: "Visual Studio Code",
    method: "github-releases-api",
    url: "https://api.github.com/repos/microsoft/vscode/releases/latest",
    officialPage: "https://code.visualstudio.com/updates/"
  },
  {
    recordId: "obs-studio-33-0",
    catalog: "software",
    title: "OBS Studio",
    method: "github-releases-api",
    url: "https://api.github.com/repos/obsproject/obs-studio/releases/latest",
    officialPage: "https://obsproject.com/download"
  },
  {
    recordId: "keepassxc-2-8-0",
    catalog: "software",
    title: "KeePassXC",
    method: "github-releases-api",
    url: "https://api.github.com/repos/keepassxreboot/keepassxc/releases/latest",
    officialPage: "https://keepassxc.org"
  },
  {
    recordId: "audacity-4-0-2",
    catalog: "software",
    title: "Audacity",
    method: "github-releases-api",
    url: "https://api.github.com/repos/audacity/audacity/releases/latest",
    officialPage: "https://www.audacityteam.org/download/"
  },
  {
    recordId: "git-2-98-0",
    catalog: "software",
    title: "Git",
    method: "github-releases-api",
    url: "https://api.github.com/repos/git-for-windows/git/releases/latest",
    officialPage: "https://git-scm.com/downloads"
  },
  {
    recordId: "mozilla-firefox-162",
    catalog: "software",
    title: "Mozilla Firefox",
    method: "official-json-feed",
    url: "https://product-details.mozilla.org/1.0/firefox_versions.json",
    jsonKey: "LATEST_FIREFOX_VERSION",
    officialPage: "https://www.firefox.com/"
  },
  {
    recordId: "nodejs-26-13-0-lts",
    catalog: "software",
    title: "Node.js (LTS — Lithium)",
    method: "official-json-feed",
    url: "https://nodejs.org/dist/index.json",
    jsonSelector: "latest-lts-26",
    officialPage: "https://nodejs.org/en/download"
  },
  {
    recordId: "software-postgresql",
    catalog: "software",
    title: "PostgreSQL",
    method: "official-rss",
    url: "https://www.postgresql.org/versions.rss",
    officialPage: "https://www.postgresql.org/support/versioning/"
  },
  {
    recordId: "google-chrome-159",
    catalog: "software",
    title: "Google Chrome",
    method: "official-rss",
    url: "https://chromereleases.googleblog.com/feeds/posts/default?alt=rss",
    officialPage: "https://chromereleases.googleblog.com/"
  }
]);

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
      const code = fs.readFileSync(path.join(rootDir, rel), "utf8");
      vm.runInNewContext(code, ctx, { filename: rel, timeout: 5000 });
    }
    return prop ? ctx.window[prop] : ctx.window;
  };

  const phase4 = readWindowData(["src/phase4-data.js", "src/os-updates-data.js"], "FUNCTIVO_PHASE4");
  const privateRecords = JSON.parse(fs.readFileSync(path.join(rootDir, "server/private/records-data.json"), "utf8"));

  return { phase4, records: privateRecords.records || [] };
}

export function collectHeadTargets(snapshots, { limit = 60 } = {}) {
  const seen = new Set();
  const targets = [];

  const pushTarget = (catalog, item, url) => {
    const checked = validateOfficialUrl(url);
    if (!checked.valid || seen.has(checked.url)) return;
    seen.add(checked.url);
    targets.push({
      catalog,
      recordId: item.id,
      title: item.titleEn || item.title || item.id,
      recordedVersion: item.version || "",
      url: checked.url
    });
  };

  for (const sw of snapshots.phase4?.software || []) {
    pushTarget("software", sw, sw.officialUrl);
    if (sw.releaseNotesUrl) pushTarget("software", sw, sw.releaseNotesUrl);
  }
  for (const osItem of snapshots.phase4?.operatingSystems || []) {
    pushTarget("operatingSystems", osItem, osItem.officialUrl);
    if (osItem.infoUrl) pushTarget("operatingSystems", osItem, osItem.infoUrl);
  }
  for (const drv of snapshots.phase4?.drivers || []) {
    pushTarget("drivers", drv, drv.officialUrl);
  }
  for (const rec of snapshots.records || []) {
    if (targets.length >= limit) break;
    if (rec.primaryUrl) pushTarget("records", rec, rec.primaryUrl);
  }

  return targets.slice(0, limit);
}

export function evaluateFeedProposal({ feed, recordedItem, payloadText, detectedAt }) {
  if (!recordedItem) return null;
  let proposedVersion = null;
  let releaseDate = null;
  let feedTitle = feed.title;
  let notes = "";

  if (feed.method === "github-releases-api") {
    const json = JSON.parse(payloadText);
    if (json.prerelease || json.draft) return null;
    proposedVersion = normalizeVersion(json.tag_name || json.name || "");
    releaseDate = json.published_at ? String(json.published_at).slice(0, 10) : null;
    notes = `GitHub official release detected (${json.tag_name || proposedVersion}). Historical version (${recordedItem.version}) preserved pending editorial review.`;
  } else if (feed.method === "official-json-feed") {
    const json = JSON.parse(payloadText);
    if (feed.jsonKey) {
      proposedVersion = normalizeVersion(json[feed.jsonKey]);
      notes = `Official JSON version feed (${feed.jsonKey}) reports ${proposedVersion}.`;
    } else if (feed.jsonSelector === "latest-lts-26" && Array.isArray(json)) {
      const ltsEntry = json.find((entry) => entry && entry.lts && /^v?26\./.test(String(entry.version || "")));
      if (ltsEntry) {
        proposedVersion = normalizeVersion(ltsEntry.version);
        releaseDate = ltsEntry.date || null;
        notes = `Official Node.js release index reports ${ltsEntry.version} (LTS ${ltsEntry.lts}).`;
      }
    }
  } else if (feed.method === "official-rss") {
    const latest = extractRssLatestItem(payloadText);
    if (!latest || !latest.title) return null;
    feedTitle = latest.title;
    const extracted = normalizeVersion(latest.title);
    if (extracted && /\d+\.\d+/.test(extracted)) proposedVersion = extracted;
    notes = `Official RSS entry: "${latest.title}". Requires editorial review before updating release notes.`;
  }

  if (!proposedVersion) return null;
  const cmp = compareVersionStrings(recordedItem.version, proposedVersion);
  if (cmp <= 0) return null;

  return {
    dedupeKey: `version:${feed.recordId}:${proposedVersion}`,
    reviewStatus: "Needs Review",
    autoPublish: false,
    overwriteHistorical: false,
    kind: "version-candidate",
    catalog: feed.catalog,
    recordId: feed.recordId,
    title: feedTitle,
    recordedVersion: recordedItem.version || "",
    proposedVersion,
    releaseDate,
    officialSourceUrl: feed.officialPage || feed.url,
    feedEndpoint: feed.url,
    checkMethod: feed.method,
    httpStatus: 200,
    detectedAt,
    notes
  };
}

async function fetchWithTimeout(url, options = {}) {
  const checked = validateOfficialUrl(url);
  if (!checked.valid) {
    throw new Error(`Refused unsafe URL (${url}): ${checked.reason}`);
  }
  return fetch(checked.url, {
    ...options,
    redirect: "follow",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      "user-agent": USER_AGENT,
      accept: "application/vnd.github+json, application/json, application/rss+xml, application/xml;q=0.9, */*;q=0.8",
      ...(options.headers || {})
    }
  });
}

export async function runUpdateCheck({
  rootDir = ROOT,
  outputPath = DEFAULT_OUTPUT_PATH,
  offline = false,
  dryRun = false,
  limit = 40,
  now = () => new Date().toISOString()
} = {}) {
  const detectedAt = now();
  const snapshots = loadCatalogSnapshots(rootDir);
  const byCatalog = {
    software: new Map((snapshots.phase4.software || []).map((item) => [item.id, item])),
    operatingSystems: new Map((snapshots.phase4.operatingSystems || []).map((item) => [item.id, item])),
    drivers: new Map((snapshots.phase4.drivers || []).map((item) => [item.id, item]))
  };

  let existingItems = [];
  if (fs.existsSync(outputPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(outputPath, "utf8"));
      if (Array.isArray(parsed.items)) existingItems = parsed.items;
    } catch {
      existingItems = [];
    }
  }

  const headTargets = collectHeadTargets(snapshots, { limit });
  const proposals = [];
  const checkErrors = [];
  let feedsChecked = 0;
  let linksChecked = 0;

  if (!offline) {
    for (const feed of OFFICIAL_RELEASE_FEEDS) {
      const validation = validateOfficialUrl(feed.url);
      if (!validation.valid) {
        checkErrors.push({ target: feed.url, reason: validation.reason });
        continue;
      }
      feedsChecked += 1;
      try {
        const res = await fetchWithTimeout(feed.url);
        if (!res.ok) {
          if (res.status === 404 || res.status >= 410) {
            proposals.push({
              dedupeKey: `feed-http:${feed.recordId}:${res.status}`,
              reviewStatus: "Needs Review",
              autoPublish: false,
              overwriteHistorical: false,
              kind: "link-health",
              catalog: feed.catalog,
              recordId: feed.recordId,
              title: feed.title,
              recordedVersion: byCatalog[feed.catalog]?.get(feed.recordId)?.version || "",
              proposedVersion: null,
              officialSourceUrl: feed.officialPage || feed.url,
              feedEndpoint: feed.url,
              checkMethod: feed.method,
              httpStatus: res.status,
              detectedAt,
              notes: `Official release feed returned HTTP ${res.status}; verify vendor endpoint.`
            });
          } else {
            checkErrors.push({ target: feed.url, status: res.status });
          }
          continue;
        }
        const payloadText = await res.text();
        const recordedItem = byCatalog[feed.catalog]?.get(feed.recordId);
        const proposal = evaluateFeedProposal({ feed, recordedItem, payloadText, detectedAt });
        if (proposal) proposals.push(proposal);
      } catch (err) {
        checkErrors.push({ target: feed.url, reason: err.message });
      }
    }

    for (const target of headTargets) {
      linksChecked += 1;
      try {
        const res = await fetchWithTimeout(target.url, { method: "HEAD" });
        if (res.status === 404 || res.status === 410) {
          proposals.push({
            dedupeKey: `head:${target.catalog}:${target.recordId}:${target.url}`,
            reviewStatus: "Needs Review",
            autoPublish: false,
            overwriteHistorical: false,
            kind: "link-health",
            catalog: target.catalog,
            recordId: target.recordId,
            title: target.title,
            recordedVersion: target.recordedVersion,
            proposedVersion: null,
            officialSourceUrl: target.url,
            checkMethod: "http-head",
            httpStatus: res.status,
            detectedAt,
            notes: `Official source URL responded HTTP ${res.status} to HEAD request. Review before modifying record.`
          });
        }
      } catch (err) {
        checkErrors.push({ target: target.url, reason: err.message });
      }
    }
  }

  const mergedByKey = new Map();
  for (const item of existingItems) {
    if (item && item.dedupeKey) mergedByKey.set(item.dedupeKey, item);
  }
  for (const item of proposals) {
    const prev = mergedByKey.get(item.dedupeKey);
    if (prev && prev.reviewStatus && prev.reviewStatus !== "Needs Review") continue;
    mergedByKey.set(item.dedupeKey, item);
  }

  const mergedItems = [...mergedByKey.values()];
  const pendingCount = mergedItems.filter((item) => item.reviewStatus === "Needs Review").length;
  const manifest = {
    schemaVersion: 1,
    policy: {
      mode: offline ? "offline-preflight" : "official-api-rss-head",
      autoPublish: false,
      overwriteHistorical: false,
      htmlScrapingAllowed: false,
      humanReviewRequired: true
    },
    lastRunAt: detectedAt,
    summary: {
      feedsConfigured: OFFICIAL_RELEASE_FEEDS.length,
      feedsChecked,
      headTargetsConfigured: headTargets.length,
      linksChecked,
      newProposals: proposals.length,
      pendingReviewCount: pendingCount,
      networkWarningsCount: checkErrors.length
    },
    networkWarnings: checkErrors.slice(0, 25),
    items: mergedItems
  };

  if (!dryRun) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  }

  return manifest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const offline = args.includes("--offline");
  const dryRun = args.includes("--dry-run");
  const limitArg = args.find((a) => a.startsWith("--limit="));
  const limit = limitArg ? Math.max(1, Math.min(200, Number.parseInt(limitArg.slice("--limit=".length), 10) || 40)) : 40;
  const outputArg = args.find((a) => a.startsWith("--output="));
  const outputPath = outputArg ? path.resolve(outputArg.slice("--output=".length)) : DEFAULT_OUTPUT_PATH;

  runUpdateCheck({ offline, dryRun, limit, outputPath })
    .then((manifest) => {
      process.stdout.write(
        `Source check (${manifest.policy.mode}): ${manifest.summary.feedsChecked}/${manifest.summary.feedsConfigured} feeds, ` +
        `${manifest.summary.linksChecked}/${manifest.summary.headTargetsConfigured} HEAD targets, ` +
        `${manifest.summary.newProposals} new, ${manifest.summary.pendingReviewCount} Needs Review` +
        `${dryRun ? " [dry-run]" : ` -> ${path.relative(ROOT, outputPath)}`}.\n`
      );
    })
    .catch((error) => {
      process.stderr.write(`Source update check failed: ${error.message}\n`);
      process.exitCode = 1;
    });
}
