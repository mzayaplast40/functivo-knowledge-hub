#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const LOCALES_14 = ["es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
const NON_LATIN_SCRIPT_LOCALES = new Set(["ru", "zh", "ja", "ko", "hi", "bn", "ur"]);

const CAP_MAP = {
  es: "Es", fr: "Fr", de: "De", it: "It", pt: "Pt",
  ru: "Ru", zh: "Zh", ja: "Ja", ko: "Ko", hi: "Hi",
  bn: "Bn", tr: "Tr", id: "Id", ur: "Ur"
};

const ENGLISH_SENTENCE_WORDS = [
  "the", "and", "that", "this", "with", "from", "into", "between", "through", "during",
  "which", "where", "when", "without", "within", "provides", "designed", "includes",
  "allows", "supports", "features", "official", "latest", "released", "release", "available",
  "desktop", "processor", "processors", "display", "inch", "cores", "threads", "memory",
  "graphics", "architecture", "operating", "system", "software", "utility", "open-source",
  "platform", "device", "devices", "application", "applications", "management", "storage",
  "security", "network", "standard", "protocol", "framework", "measured", "defined",
  "governed", "refers", "used", "built", "based", "compatible", "supported", "download",
  "driver", "drivers", "installer", "package", "update", "updates", "series", "check",
  "whether", "because", "while", "whose", "before", "after", "other", "such", "both", "each"
];
const EN_WORD_RE = new RegExp(`\\b(${ENGLISH_SENTENCE_WORDS.join("|")})\\b`, "gi");

// Generic English nouns/descriptors that should be localized in titles/prose (excluding pure brand/model names)
const TRANSLATABLE_TITLE_RE = /\b(driver|drivers|display driver|print driver|scanner driver|controller software|driver pack|package|for windows|processor|graphics card|portable ssd|printer|scanner|projector|router|monitor|laptop|smartphone|camera|series|chip|inch|risk management framework|cybersecurity framework|geodetic system|domain name system|content delivery network|transfer protocol|gateway protocol|authorization framework|support assistant|system bios|device software|adrenalin edition|version\s+[a-z0-9]+)\b/i;

// High-signal English leak phrases inside localized summaries/descriptions
const ENGLISH_LEAK_PHRASES = [
  /\bas of\s+\d{4}-\d{2}-\d{2}\b/i,
  /\binch display\b/i,
  /\bdesktop processor\b/i,
  /\bmobile processor\b/i,
  /\bperformance-cores\b/i,
  /\befficient-cores\b/i,
  /\(series\s*2\)/i,
  /\btensor cores\b/i,
  /\brt cores\b/i,
  /\bfull driver\s*&\s*software\b/i,
  /\bfor windows\b/i,
  /\bsupported products\b/i,
  /\brelease notes\b/i,
  /\bgeneral information only\b/i,
  /\beducational information only\b/i,
  /\bnot medical advice\b/i,
  /\bnot investment advice\b/i,
  /\bfull-featured\b/i,
  /\bhigh-performance\b/i,
  /\bopen-source tool\b/i,
  /\bofficial release\b/i
];

function stripTechnicalTokens(text) {
  return String(text || "")
    .replace(/Intel Chipset (?:Device )?Software(?: Installation Utility)?/gi, " ")
    .replace(/[\u2066\u2069]/g, "")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\b[A-Z0-9][A-Z0-9.+_-]{1,}\b/g, " ")
    .replace(/\b\d+(?:\.\d+)*(?:-[A-Za-z0-9]+)?\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isShortOrTechnicalTitle(text) {
  const s = String(text || "").replace(/[\u2066\u2069]/g, "").trim();
  if (!s) return true;
  if (TRANSLATABLE_TITLE_RE.test(s)) return false;
  const words = s.split(/\s+/).filter(Boolean);
  if (words.length <= 6 && !/\b(and|with|for|of|the|in|on|to)\b/i.test(s)) {
    return true;
  }
  return !stripTechnicalTokens(s);
}

export function countNativeChars(str, lang) {
  if (lang === "ru") return (str.match(/[\u0400-\u04FF]/g) || []).length;
  if (lang === "zh") return (str.match(/[\u4E00-\u9FFF]/g) || []).length;
  if (lang === "ja") return (str.match(/[\u3040-\u30FF\u4E00-\u9FFF]/g) || []).length;
  if (lang === "ko") return (str.match(/[\uAC00-\uD7AF]/g) || []).length;
  if (lang === "hi") return (str.match(/[\u0900-\u097F]/g) || []).length;
  if (lang === "bn") return (str.match(/[\u0980-\u09FF]/g) || []).length;
  if (lang === "ur") return (str.match(/[\u0600-\u06FF]/g) || []).length;
  return 0;
}

export function detectEnglishLeak(localizedText, englishSourceText, lang, fieldName) {
  const loc = String(localizedText ?? "").replace(/[\u2066\u2069]/g, "").trim();
  const en = String(englishSourceText ?? "").replace(/[\u2066\u2069]/g, "").trim();
  if (!loc) return { leaked: true, reason: "empty" };

  // 1. Exact equality to English source
  if (en && loc === en) {
    if ((fieldName === "title" || fieldName === "sectionTitle") && isShortOrTechnicalTitle(loc)) {
      return { leaked: false };
    }
    // Note: in Indonesian/Italian/French/Spanish/German/Portuguese/Turkish, single proper names or exact protocol titles might match if pure proper noun
    return { leaked: true, reason: "identical-to-english" };
  }

  // 2. Untranslated English stub phrases inside any field (except legitimate proper nouns where noted)
  for (const re of ENGLISH_LEAK_PHRASES) {
    const m = loc.match(re);
    if (m) {
      // "Tensor Cores" / "RT Cores" / "(Series 2)" / "Performance-cores" / "Efficient-cores" should also be translated/adapted natively
      return { leaked: true, reason: `english-phrase:${m[0]}` };
    }
  }

  // 3. Heuristic detection of untranslated English sentence content
  const cleaned = stripTechnicalTokens(loc);
  const enMatches = cleaned.match(EN_WORD_RE) || [];

  if (NON_LATIN_SCRIPT_LOCALES.has(lang)) {
    const nonTechnicalMatches = enMatches.filter((w) => {
      // In driver strings, allow brand/product edition names only when not untranslated descriptors
      if (/^(windows|linux|macos|ubuntu|fedora|debian|chromeos|android|ios|nvidia|amd|intel)$/i.test(w)) return false;
      return true;
    });
    if (nonTechnicalMatches.length >= 2) {
      return { leaked: true, reason: `mixed-english-in-${lang}:${nonTechnicalMatches.slice(0, 4).join(",")}` };
    }
    const nativeCount = countNativeChars(loc, lang);
    if (fieldName !== "title" && fieldName !== "sectionTitle" && loc.split(/\s+/).length >= 5 && nativeCount < 4) {
      return { leaked: true, reason: `missing-native-script-${lang}` };
    }
    if (fieldName === "sectionTitle" && loc.split(/\s+/).length >= 3 && nativeCount < 2) {
      return { leaked: true, reason: `missing-native-script-${lang}` };
    }
  } else {
    const filtered = enMatches.filter((raw) => {
      const w = raw.toLowerCase();
      if (lang === "id" && (w === "driver" || w === "software" || w === "system" || w === "platform" || w === "network" || w === "standard" || w === "protocol")) return false;
      if (lang === "it" && (w === "driver" || w === "software" || w === "standard" || w === "display" || w === "series" || w === "desktop" || w === "framework")) return false;
      if (lang === "fr" && (w === "standard" || w === "architecture" || w === "applications" || w === "support")) return false;
      if (lang === "de" && (w === "display" || w === "software" || w === "desktop" || w === "framework" || w === "standard" || w === "system" || w === "memory" || w === "update" || w === "updates")) return false;
      if (lang === "es" && (w === "software" || w === "standard" || w === "display")) return false;
      if (lang === "pt" && (w === "software" || w === "display" || w === "design")) return false;
      if (lang === "tr" && (w === "platform" || w === "software" || w === "standard")) return false;
      return true;
    });
    if (filtered.length >= 4) {
      return { leaked: true, reason: `english-prose(${filtered.slice(0, 5).join(",")})` };
    }
  }

  return { leaked: false };
}

function collectReleaseNotesStrings(obj, prefix, out) {
  if (!obj || typeof obj !== "object") return;
  const keys = Object.keys(obj);
  const looksLikeLocaleMap = LOCALES_14.some((l) => Object.prototype.hasOwnProperty.call(obj, l));
  if (looksLikeLocaleMap) {
    for (const lang of LOCALES_14) {
      if (typeof obj[lang] === "string") {
        out.push({ field: prefix, lang, value: obj[lang], enValue: obj.en || "" });
      }
    }
    return;
  }
  for (const k of keys) {
    if (Array.isArray(obj[k])) {
      obj[k].forEach((item, idx) => collectReleaseNotesStrings(item, `${prefix}.${k}[${idx}]`, out));
    } else if (obj[k] && typeof obj[k] === "object") {
      collectReleaseNotesStrings(obj[k], `${prefix}.${k}`, out);
    }
  }
}

export function runAudit(rootDir = ROOT) {
  const read = (rel) => fs.readFileSync(path.join(rootDir, rel), "utf8");
  const priv = JSON.parse(read("server/private/records-data.json"));

  const pubCtx = { window: {} };
  vm.runInNewContext(read("src/records-data.js"), pubCtx, { filename: "src/records-data.js" });
  const pubRecords = pubCtx.window.FUNCTIVO_RECORDS.records;
  const pubById = new Map(pubRecords.map((r) => [r.id, r]));

  const p4dCtx = { window: {} };
  vm.runInNewContext(read("src/phase4-data.js"), p4dCtx, { filename: "src/phase4-data.js" });
  const p4d = p4dCtx.window.FUNCTIVO_PHASE4;

  const p4iCtx = { window: {} };
  vm.runInNewContext(read("src/phase4-i18n.js"), p4iCtx, { filename: "src/phase4-i18n.js" });
  const p4i = p4iCtx.window.FUNCTIVO_PHASE4_I18N;

  const overlays = {};
  for (const lang of LOCALES_14) {
    const ctx = { window: {} };
    vm.runInNewContext(read(`src/records-${lang}.js`), ctx, { filename: `src/records-${lang}.js` });
    overlays[lang] = ctx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`].byId || {};
  }

  const findings = [];
  const perLocale = Object.fromEntries(LOCALES_14.map((l) => [l, { overlay: 0, privateRecord: 0, phase4: 0, total: 0 }]));

  const pushFinding = (scope, id, lang, field, reason, value) => {
    findings.push({ scope, id, lang, field, reason, sample: String(value).slice(0, 120) });
    perLocale[lang][scope]++;
    perLocale[lang].total++;
  };

  for (const rec of priv.records) {
    const pub = pubById.get(rec.id) || rec;
    const enTitle = rec.titleEn || pub.titleEn || rec.title;
    const enSummary = rec.summaryEn || pub.summaryEn || rec.summary;
    const enDesc = rec.descriptionEn || enSummary;

    for (const lang of LOCALES_14) {
      const cap = CAP_MAP[lang];
      const ov = overlays[lang][rec.id];
      if (!ov) {
        pushFinding("overlay", rec.id, lang, "entry", "missing-overlay-entry", "");
      } else {
        const tCheck = detectEnglishLeak(ov.title, enTitle, lang, "title");
        if (tCheck.leaked) pushFinding("overlay", rec.id, lang, "title", tCheck.reason, ov.title);
        const sCheck = detectEnglishLeak(ov.summary, enSummary, lang, "summary");
        if (sCheck.leaked) pushFinding("overlay", rec.id, lang, "summary", sCheck.reason, ov.summary);
        if (ov.description) {
          const dCheck = detectEnglishLeak(ov.description, enDesc, lang, "description");
          if (dCheck.leaked) pushFinding("overlay", rec.id, lang, "description", dCheck.reason, ov.description);
        }
        if (Array.isArray(ov.highlights) && Array.isArray(rec.highlightsEn)) {
          const joined = ov.highlights.join(" ");
          const hCheck = detectEnglishLeak(joined, rec.highlightsEn.join(" "), lang, "highlights");
          if (hCheck.leaked) pushFinding("overlay", rec.id, lang, "highlights", hCheck.reason, joined);
        }
      }

      const descKey = `description${cap}`;
      if (rec[descKey]) {
        const dCheck = detectEnglishLeak(rec[descKey], enDesc, lang, "description");
        if (dCheck.leaked) pushFinding("privateRecord", rec.id, lang, descKey, dCheck.reason, rec[descKey]);
      }
      if (Array.isArray(rec.sections)) {
        rec.sections.forEach((sec, idx) => {
          const tk = `title${cap}`;
          const bk = `body${cap}`;
          if (sec[tk]) {
            const stc = detectEnglishLeak(sec[tk], sec.titleEn || sec.title, lang, "sectionTitle");
            if (stc.leaked) pushFinding("privateRecord", rec.id, lang, `sections[${idx}].${tk}`, stc.reason, sec[tk]);
          }
          if (sec[bk]) {
            const sbc = detectEnglishLeak(sec[bk], sec.bodyEn || sec.body, lang, "body");
            if (sbc.leaked) pushFinding("privateRecord", rec.id, lang, `sections[${idx}].${bk}`, sbc.reason, sec[bk]);
          }
        });
      }
    }
  }

  const enSources = new Map();
  for (const item of [...(p4d.software || []), ...(p4d.operatingSystems || []), ...(p4d.drivers || [])]) {
    enSources.set(item.id, {
      title: item.titleEn || item.title,
      summary: item.summaryEn || item.summary
    });
  }

  for (const bucket of ["software", "operatingSystems", "drivers", "osUpdates"]) {
    const map = p4i[bucket] || {};
    for (const [id, locObj] of Object.entries(map)) {
      const src = enSources.get(id) || {};
      for (const lang of LOCALES_14) {
        const val = locObj[lang];
        if (!val) {
          pushFinding("phase4", `${bucket}:${id}`, lang, "entry", "missing-locale-entry", "");
          continue;
        }
        if (Array.isArray(val)) {
          const [t, s] = val;
          const tc = detectEnglishLeak(t, src.title, lang, "title");
          if (tc.leaked) pushFinding("phase4", `${bucket}:${id}`, lang, "title", tc.reason, t);
          const sc = detectEnglishLeak(s, src.summary, lang, "summary");
          if (sc.leaked) pushFinding("phase4", `${bucket}:${id}`, lang, "summary", sc.reason, s);
        }
      }
    }
  }

  // Properly walk releaseNotes nested locale maps
  const rnEntries = [];
  collectReleaseNotesStrings(p4i.releaseNotes || {}, "releaseNotes", rnEntries);
  for (const item of rnEntries) {
    const rc = detectEnglishLeak(item.value, item.enValue, item.lang, "body");
    if (rc.leaked) pushFinding("phase4", item.field, item.lang, "body", rc.reason, item.value);
  }

  for (const [bucket, items] of [["software", p4d.software || []], ["operatingSystems", p4d.operatingSystems || []], ["drivers", p4d.drivers || []]]) {
    for (const item of items) {
      const locObj = (p4i[bucket] || {})[item.id];
      if (!locObj) {
        for (const lang of LOCALES_14) {
          pushFinding("phase4", `${bucket}:${item.id}`, lang, "entry", "missing-item-in-phase4-i18n", item.titleEn || item.title);
        }
      }
    }
  }

  return {
    checkedRecords: priv.records.length,
    checkedDrivers: (p4d.drivers || []).length,
    checkedSoftware: (p4d.software || []).length,
    totalFindings: findings.length,
    perLocale,
    findings
  };
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  const report = runAudit(ROOT);
  if (process.argv.includes("--json")) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`i18n Leakage Audit: ${report.checkedRecords} records, ${report.checkedDrivers} drivers, ${report.checkedSoftware} software`);
    console.log(`Total findings: ${report.totalFindings}`);
    console.table(report.perLocale);
  }
  if (process.argv.includes("--fail-on-leak") && report.totalFindings > 0) {
    process.exit(1);
  }
}
