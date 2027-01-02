#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const LOCALES_16 = ["en", "ar", "es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
export const LOCALES_14 = ["es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
export const NON_AR_UR_LOCALES = ["en", "es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id"];
const NON_LATIN_SCRIPT_LOCALES = new Set(["ru", "zh", "ja", "ko", "hi", "bn", "ur"]);
const ARABIC_SCRIPT_RE = /[\u0600-\u06FF]/;
const ARABIC_ONLY_LETTERS_RE = /[أإةىيك]/;
const RAW_MSA_IN_UR_RE = /(المجتمع المعرفي|مجتمع المعرفة قيد الإعداد|استكشف خطة المجتمع|لم يُفعّل بعد|الرياضة الدولية|معدات)/;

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

const TRANSLATABLE_TITLE_RE = /\b(driver|drivers|display driver|print driver|scanner driver|controller software|driver pack|package|for windows|processor|graphics card|portable ssd|printer|scanner|projector|router|monitor|laptop|smartphone|camera|series|chip|inch|risk management framework|cybersecurity framework|geodetic system|domain name system|content delivery network|transfer protocol|gateway protocol|authorization framework|support assistant|system bios|device software|adrenalin edition|version\s+[a-z0-9]+)\b/i;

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

  if (en && loc === en) {
    if ((fieldName === "title" || fieldName === "sectionTitle") && isShortOrTechnicalTitle(loc)) {
      return { leaked: false };
    }
    return { leaked: true, reason: "identical-to-english" };
  }

  for (const re of ENGLISH_LEAK_PHRASES) {
    const m = loc.match(re);
    if (m) return { leaked: true, reason: `english-phrase:${m[0]}` };
  }

  const cleaned = stripTechnicalTokens(loc);
  const enMatches = cleaned.match(EN_WORD_RE) || [];

  if (NON_LATIN_SCRIPT_LOCALES.has(lang)) {
    const nonTechnicalMatches = enMatches.filter((w) => {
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
    for (const lang of LOCALES_16) {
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

function checkCrossScript(value, lang) {
  const s = String(value ?? "");
  if (!s) return null;
  if (lang !== "ar" && lang !== "ur" && ARABIC_SCRIPT_RE.test(s)) {
    return "arabic-script-leak";
  }
  if (lang === "ur") {
    if (ARABIC_ONLY_LETTERS_RE.test(s)) return "arabic-only-letters-in-ur";
    if (RAW_MSA_IN_UR_RE.test(s)) return "raw-msa-in-ur";
  }
  return null;
}

function loadPagesTagLocalizer(rootDir, privRecords) {
  const read = (rel) => fs.readFileSync(path.join(rootDir, rel), "utf8");
  const pagesSrc = read("src/pages.js");
  // Extract AR_TAG_MAP, EXTRA_AR_TO_EN_TAG, EN_FROM_AR_TAG, TAG_KEYS_16, TAG_LANG_INDEX, TAG_LOOKUP, AR_ONLY_LETTERS, isTagAcronymOrCode, localizeRecordTags
  const startIdx = pagesSrc.indexOf("const AR_TAG_MAP=");
  const endIdx = pagesSrc.indexOf("window.FUNCTIVO_LOCALIZE_RECORD_TAGS=localizeRecordTags;");
  if (startIdx < 0 || endIdx < 0) return null;
  const snippet = pagesSrc.slice(startIdx, endIdx + "window.FUNCTIVO_LOCALIZE_RECORD_TAGS=localizeRecordTags;".length);

  const dataCtx = { window: {} };
  vm.runInNewContext(read("src/data.js"), dataCtx);
  const trCtx = { window: {} };
  vm.runInNewContext(read("src/records-tr.js"), trCtx);

  const cats = dataCtx.window.FUNCTIVO_DATA?.categories || [];
  const norm = (v) => String(v || "").toLocaleLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670]/g, "").replace(/[\u0300-\u036f]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[ـ]/g, "").replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, " ").replace(/\s+/g, " ").trim();

  const ctx = {
    window: { FUNCTIVO_RECORDS_TR: trCtx.window.FUNCTIVO_RECORDS_TR },
    state: { lang: "en" },
    norm,
    cat: (id) => cats.find((c) => c.id === id),
    catName: (c) => {
      const l = ctx.state.lang;
      if (l === "ar") return c?.name || "";
      if (l === "ur") return c?.nameUr || c?.en || "";
      if (l === "id") return c?.nameId || c?.en || "";
      return c?.[l] || c?.en || "";
    },
    typeLabel: (t) => {
      const m = { definition: "Definition", company: "Company", brand: "Brand", device: "Device", product: "Product" };
      if (ctx.state.lang === "ar") return ({ definition: "تعريف", company: "شركة", brand: "علامة تجارية", device: "جهاز", product: "منتج" })[t] || t;
      if (ctx.state.lang === "ur") return ({ definition: "تعریف", company: "کمپنی", brand: "برانڈ", device: "آلہ", product: "مصنوع" })[t] || t;
      return m[t] || t;
    }
  };
  vm.runInNewContext(snippet, ctx, { filename: "src/pages.js#tags" });
  return {
    localize: (rec, lang) => {
      ctx.state.lang = lang;
      return ctx.window.FUNCTIVO_LOCALIZE_RECORD_TAGS(rec);
    },
    records: privRecords
  };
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

  const i18nCtx = { window: {} };
  vm.runInNewContext(read("src/i18n.js"), i18nCtx, { filename: "src/i18n.js" });
  const I18N = i18nCtx.window.FUNCTIVO_I18N;

  const overlays = {};
  for (const lang of LOCALES_14) {
    const ctx = { window: {} };
    vm.runInNewContext(read(`src/records-${lang}.js`), ctx, { filename: `src/records-${lang}.js` });
    overlays[lang] = ctx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`].byId || {};
  }

  const findings = [];
  const perLocale = Object.fromEntries(
    LOCALES_16.map((l) => [l, { overlay: 0, privateRecord: 0, phase4: 0, ui: 0, tags: 0, script: 0, html: 0, total: 0 }])
  );

  const pushFinding = (scope, id, lang, field, reason, value) => {
    findings.push({ scope, id, lang, field, reason, sample: String(value).slice(0, 120) });
    if (perLocale[lang]) {
      perLocale[lang][scope]++;
      perLocale[lang].total++;
    }
  };

  // 1. Check records overlays & private record fields (14 non-EN/non-AR locales + script check)
  for (const rec of priv.records) {
    const pub = pubById.get(rec.id) || rec;
    const enTitle = rec.titleEn || pub.titleEn || rec.title;
    const enSummary = rec.summaryEn || pub.summaryEn || rec.summary;
    const enDesc = rec.descriptionEn || enSummary;

    const enScriptErr = checkCrossScript([enTitle, enSummary, enDesc].join(" "), "en");
    if (enScriptErr) pushFinding("script", rec.id, "en", "enFields", enScriptErr, enTitle);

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
        for (const [fk, fv] of Object.entries(ov)) {
          const sc = checkCrossScript(Array.isArray(fv) ? fv.join(" ") : fv, lang);
          if (sc) pushFinding("script", rec.id, lang, `overlay.${fk}`, sc, Array.isArray(fv) ? fv.join(" ") : fv);
        }
      }

      const descKey = `description${cap}`;
      if (rec[descKey]) {
        const dCheck = detectEnglishLeak(rec[descKey], enDesc, lang, "description");
        if (dCheck.leaked) pushFinding("privateRecord", rec.id, lang, descKey, dCheck.reason, rec[descKey]);
        const sc = checkCrossScript(rec[descKey], lang);
        if (sc) pushFinding("script", rec.id, lang, descKey, sc, rec[descKey]);
      }
      if (Array.isArray(rec.sections)) {
        rec.sections.forEach((sec, idx) => {
          const tk = `title${cap}`;
          const bk = `body${cap}`;
          if (sec[tk]) {
            const stc = detectEnglishLeak(sec[tk], sec.titleEn || sec.title, lang, "sectionTitle");
            if (stc.leaked) pushFinding("privateRecord", rec.id, lang, `sections[${idx}].${tk}`, stc.reason, sec[tk]);
            const sc = checkCrossScript(sec[tk], lang);
            if (sc) pushFinding("script", rec.id, lang, `sections[${idx}].${tk}`, sc, sec[tk]);
          }
          if (sec[bk]) {
            const sbc = detectEnglishLeak(sec[bk], sec.bodyEn || sec.body, lang, "body");
            if (sbc.leaked) pushFinding("privateRecord", rec.id, lang, `sections[${idx}].${bk}`, sbc.reason, sec[bk]);
            const sc = checkCrossScript(sec[bk], lang);
            if (sc) pushFinding("script", rec.id, lang, `sections[${idx}].${bk}`, sc, sec[bk]);
          }
        });
      }
    }
  }

  // 2. Check phase4-i18n.js (including ar & en script checks)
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
          const scr = checkCrossScript(`${t} ${s}`, lang);
          if (scr) pushFinding("script", `${bucket}:${id}`, lang, "phase4", scr, `${t} ${s}`);
        }
      }
      if (Array.isArray(locObj.en)) {
        const scr = checkCrossScript(locObj.en.join(" "), "en");
        if (scr) pushFinding("script", `${bucket}:${id}`, "en", "phase4", scr, locObj.en.join(" "));
      }
    }
  }

  const rnEntries = [];
  collectReleaseNotesStrings(p4i.releaseNotes || {}, "releaseNotes", rnEntries);
  for (const item of rnEntries) {
    if (item.lang !== "ar" && item.lang !== "en") {
      const rc = detectEnglishLeak(item.value, item.enValue, item.lang, "body");
      if (rc.leaked) pushFinding("phase4", item.field, item.lang, "body", rc.reason, item.value);
    }
    const scr = checkCrossScript(item.value, item.lang);
    if (scr) pushFinding("script", item.field, item.lang, "releaseNotes", scr, item.value);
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

  // 3. Check src/i18n.js across ALL 16 locales (completeness, script purity, Arabic leaks)
  const arKeys = Object.keys(I18N.ar || {});
  for (const lang of LOCALES_16) {
    const dict = I18N[lang];
    if (!dict) {
      pushFinding("ui", "src/i18n.js", lang, "locale", "missing-locale", "");
      continue;
    }
    for (const k of arKeys) {
      const v = dict[k];
      if (typeof v !== "string" || !v.trim()) {
        pushFinding("ui", "src/i18n.js", lang, k, "missing-or-empty-key", "");
        continue;
      }
      if (k === "langName") continue;
      const scr = checkCrossScript(v, lang);
      if (scr) pushFinding("script", "src/i18n.js", lang, k, scr, v);
    }
  }

  // 4. Check src/phase11-community.js covers ALL 16 locales with zero Arabic fallback
  const commSrc = read("src/phase11-community.js");
  if (/return COPY\[l\] \? l : 'ar'/.test(commSrc)) {
    pushFinding("ui", "src/phase11-community.js", "en", "activeLang", "fallback-to-arabic", "return COPY[l] ? l : 'ar'");
  }
  const copyMatch = commSrc.match(/const COPY = (\{[\s\S]*?\n  \});/);
  if (copyMatch) {
    const copyObj = vm.runInNewContext(`(${copyMatch[1]})`);
    for (const lang of LOCALES_16) {
      const entry = copyObj[lang];
      if (!entry) {
        pushFinding("ui", "src/phase11-community.js", lang, "COPY", "missing-community-locale", "");
        continue;
      }
      for (const [k, v] of Object.entries(entry)) {
        const scr = checkCrossScript(v, lang);
        if (scr) pushFinding("script", "src/phase11-community.js", lang, `COPY.${k}`, scr, v);
      }
    }
  }

  // 5. Check src/technical-update-center.js for hardcoded English kickers (esp. in ar)
  const tucSrc = read("src/technical-update-center.js");
  if (/ar:\{kicker:type==="os"\?"OPERATING SYSTEMS/.test(tucSrc)) {
    pushFinding("ui", "src/technical-update-center.js", "ar", "kicker", "english-kicker-in-ar", "OPERATING SYSTEMS");
  }
  for (const bannedKicker of ["OFFICIAL WEBSITE · OFFICIAL DOWNLOAD", "OFFICIAL UPDATE HISTORY", "RECORD COMPARISON", "OFFICIAL REFERENCES", "RELATED KNOWLEDGE"]) {
    if (new RegExp(`<div class="rn-kicker">${bannedKicker}</div>`).test(tucSrc)) {
      pushFinding("ui", "src/technical-update-center.js", "ar", "rn-kicker", "hardcoded-english-kicker", bannedKicker);
    }
  }

  // 6. Check src/app.js pickLang calls have all 16 locale args
  const appSrc = read("src/app.js");
  const plRe = /\bpickLang\(/g;
  let plm;
  while ((plm = plRe.exec(appSrc)) !== null) {
    if (appSrc.slice(plm.index, plm.index + 16).startsWith("pickLang(ar,")) continue;
    let depth = 0, commas = 0, inStr = false, q = "", esc = false;
    for (let i = plm.index + 8; i < appSrc.length; i++) {
      const ch = appSrc[i];
      if (esc) { esc = false; continue; }
      if (inStr) { if (ch === "\\") esc = true; else if (ch === q) inStr = false; continue; }
      if (ch === '"' || ch === "'" || ch === "`") { inStr = true; q = ch; continue; }
      if (ch === "(") depth++;
      else if (ch === ")") { depth--; if (depth === 0) break; }
      else if (ch === "," && depth === 1) commas++;
    }
    if (commas < 15) {
      pushFinding("ui", "src/app.js", "ur", `pickLang@${appSrc.slice(0, plm.index).split("\n").length}`, "missing-ur-arg", appSrc.slice(plm.index, plm.index + 80));
    }
  }

  // 7. Check ALL *.html files for bilingual or unlocalized skip links
  for (const file of fs.readdirSync(rootDir).filter((x) => x.endsWith(".html")).sort()) {
    const html = read(file);
    if (/تجاوز إلى المحتوى الرئيسي\s*\/\s*Skip to main content/.test(html)) {
      pushFinding("html", file, "en", "fkh-skip-link", "bilingual-skip-link", "تجاوز إلى المحتوى الرئيسي / Skip to main content");
    }
    const skipMatch = html.match(/<a[^>]*class="[^"]*fkh-skip-link[^"]*"[^>]*>/);
    if (skipMatch && !/data-i18n="skipToContent"/.test(skipMatch[0])) {
      pushFinding("html", file, "en", "fkh-skip-link", "missing-data-i18n-skip-link", skipMatch[0]);
    }
  }

  // 8. Check localizeRecordTags() across ALL 682 records x 16 locales
  const tagEnv = loadPagesTagLocalizer(rootDir, priv.records);
  if (tagEnv) {
    for (const rec of tagEnv.records) {
      for (const lang of LOCALES_16) {
        const tags = tagEnv.localize(rec, lang);
        for (const tag of tags) {
          const scr = checkCrossScript(tag, lang);
          if (scr) pushFinding("tags", rec.id, lang, "tags", scr, tag);
        }
      }
    }
  }

  // 9. Strict English (en) deep-purity check across *En fields, phase4-data, os-updates-data, and taxonomy tagsEn
  const FOREIGN_SCRIPT_IN_EN_RE = /[\u0600-\u06FF\u0400-\u04FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0900-\u097F\u0980-\u09FF]/;
  const checkEnField = (scope, id, field, value) => {
    const s = Array.isArray(value) ? value.join(" ") : String(value ?? "");
    if (s && FOREIGN_SCRIPT_IN_EN_RE.test(s)) {
      pushFinding(scope, id, "en", field, "foreign-script-in-en", s);
    }
  };
  for (const rec of priv.records) {
    for (const k of ["titleEn", "summaryEn", "descriptionEn", "imageNoteEn", "imageAltEn"]) {
      checkEnField("privateRecord", rec.id, k, rec[k]);
    }
    if (Array.isArray(rec.fields)) {
      rec.fields.forEach((f, idx) => {
        checkEnField("privateRecord", rec.id, `fields[${idx}].labelEn`, f.labelEn);
        checkEnField("privateRecord", rec.id, `fields[${idx}].valueEn`, f.valueEn);
        if (ARABIC_SCRIPT_RE.test(String(f.value || "")) && !f.valueEn) {
          pushFinding("privateRecord", rec.id, "en", `fields[${idx}].valueEn`, "missing-en-for-ar-value", f.value);
        }
      });
    }
    if (Array.isArray(rec.sections)) {
      rec.sections.forEach((sec, idx) => {
        checkEnField("privateRecord", rec.id, `sections[${idx}].titleEn`, sec.titleEn);
        checkEnField("privateRecord", rec.id, `sections[${idx}].bodyEn`, sec.bodyEn);
      });
    }
    if (Array.isArray(rec.sources)) {
      rec.sources.forEach((src, idx) => {
        checkEnField("privateRecord", rec.id, `sources[${idx}].titleEn`, src.titleEn);
        checkEnField("privateRecord", rec.id, `sources[${idx}].publisherEn`, src.publisherEn);
        checkEnField("privateRecord", rec.id, `sources[${idx}].usedForEn`, src.usedForEn);
      });
    }
  }
  for (const rec of pubRecords) {
    for (const k of ["titleEn", "summaryEn", "descriptionEn", "imageNoteEn", "imageAltEn"]) {
      checkEnField("script", rec.id, `pub.${k}`, rec[k]);
    }
    if (Array.isArray(rec.fields)) {
      rec.fields.forEach((f, idx) => checkEnField("script", rec.id, `pub.fields[${idx}].valueEn`, f.valueEn));
    }
    if (Array.isArray(rec.sections)) {
      rec.sections.forEach((sec, idx) => checkEnField("script", rec.id, `pub.sections[${idx}].bodyEn`, sec.bodyEn));
    }
    if (Array.isArray(rec.sources)) {
      rec.sources.forEach((src, idx) => {
        checkEnField("script", rec.id, `pub.sources[${idx}].titleEn`, src.titleEn);
        checkEnField("script", rec.id, `pub.sources[${idx}].publisherEn`, src.publisherEn);
      });
    }
  }
  for (const d of p4d.drivers || []) {
    if (ARABIC_SCRIPT_RE.test(String(d.version || "")) && !d.versionEn) {
      pushFinding("phase4", `drivers:${d.id}`, "en", "versionEn", "missing-en-version", d.version);
    }
    if (ARABIC_SCRIPT_RE.test(String(d.fileSize || "")) && !d.fileSizeEn) {
      pushFinding("phase4", `drivers:${d.id}`, "en", "fileSizeEn", "missing-en-fileSize", d.fileSize);
    }
    if (Array.isArray(d.architectures) && ARABIC_SCRIPT_RE.test(d.architectures.join(" ")) && !(Array.isArray(d.architecturesEn) && d.architecturesEn.length)) {
      pushFinding("phase4", `drivers:${d.id}`, "en", "architecturesEn", "missing-en-architectures", d.architectures.join(", "));
    }
    checkEnField("phase4", `drivers:${d.id}`, "versionEn", d.versionEn);
    checkEnField("phase4", `drivers:${d.id}`, "fileSizeEn", d.fileSizeEn);
    checkEnField("phase4", `drivers:${d.id}`, "architecturesEn", d.architecturesEn);
  }
  for (const sw of p4d.software || []) {
    if (Array.isArray(sw.architectures) && ARABIC_SCRIPT_RE.test(sw.architectures.join(" ")) && !(Array.isArray(sw.architecturesEn) && sw.architecturesEn.length)) {
      pushFinding("phase4", `software:${sw.id}`, "en", "architecturesEn", "missing-en-architectures", sw.architectures.join(", "));
    }
    checkEnField("phase4", `software:${sw.id}`, "architecturesEn", sw.architecturesEn);
  }
  for (const row of p4d.compatibility || []) {
    if (ARABIC_SCRIPT_RE.test(String(row.operatingSystem || "")) && !row.operatingSystemEn) {
      pushFinding("phase4", `compatibility:${row.id || row.device}`, "en", "operatingSystemEn", "missing-en-os", row.operatingSystem);
    }
    if (ARABIC_SCRIPT_RE.test(String(row.architecture || "")) && !row.architectureEn) {
      pushFinding("phase4", `compatibility:${row.id || row.device}`, "en", "architectureEn", "missing-en-arch", row.architecture);
    }
    checkEnField("phase4", `compatibility:${row.id || row.device}`, "operatingSystemEn", row.operatingSystemEn);
    checkEnField("phase4", `compatibility:${row.id || row.device}`, "architectureEn", row.architectureEn);
  }
  vm.runInNewContext(read("src/os-updates-data.js"), p4dCtx, { filename: "src/os-updates-data.js" });
  for (const u of p4d.osUpdates || []) {
    if (!u || !Array.isArray(u.sources)) continue;
    u.sources.forEach((src, idx) => {
      checkEnField("phase4", `osUpdates:${u.id}`, `sources[${idx}].titleEn`, src.titleEn);
      checkEnField("phase4", `osUpdates:${u.id}`, `sources[${idx}].publisherEn`, src.publisherEn);
      checkEnField("phase4", `osUpdates:${u.id}`, `sources[${idx}].usedForEn`, src.usedForEn);
    });
  }
  const taxCtx = { window: {} };
  vm.runInNewContext(read("src/taxonomy.js"), taxCtx, { filename: "src/taxonomy.js" });
  for (const topic of taxCtx.window.FUNCTIVO_TAXONOMY?.topics || []) {
    if (Array.isArray(topic.tags) && ARABIC_SCRIPT_RE.test(topic.tags.join(" ")) && !(Array.isArray(topic.tagsEn) && topic.tagsEn.length)) {
      pushFinding("tags", topic.id, "en", "tagsEn", "missing-en-topic-tags", topic.tags.join(", "));
    }
    checkEnField("tags", topic.id, "tagsEn", topic.tagsEn);
  }

  // 10. Strict Arabic (ar) deep-purity check across data files, usedFor, versionAr, kickers, and foreign scripts
  const FOREIGN_NON_AR_RE = /[\u0400-\u04FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0900-\u097F\u0980-\u09FF]/;
  const AR_LEAKED_EN_FRAG_RE = /(as of \d{4}-\d{2}-\d{2}|Latest,\s*as of|needs version re-check|Patch Tuesday|upstream release tarballs)/i;
  const checkArField = (scope, id, field, value) => {
    const s = Array.isArray(value) ? value.join(" ") : String(value ?? "");
    if (!s) return;
    if (FOREIGN_NON_AR_RE.test(s)) {
      pushFinding(scope, id, "ar", field, "foreign-script-in-ar", s);
    }
    if (AR_LEAKED_EN_FRAG_RE.test(s)) {
      pushFinding(scope, id, "ar", field, "english-fragment-in-ar", s);
    }
  };
  for (const rec of priv.records) {
    for (const k of ["title", "summary", "description", "imageNote", "imageAlt"]) {
      checkArField("privateRecord", rec.id, k, rec[k]);
    }
    if (Array.isArray(rec.sections)) {
      rec.sections.forEach((sec, idx) => {
        checkArField("privateRecord", rec.id, `sections[${idx}].title`, sec.title);
        checkArField("privateRecord", rec.id, `sections[${idx}].body`, sec.body);
      });
    }
    if (Array.isArray(rec.sources)) {
      rec.sources.forEach((src, idx) => {
        if (src.usedFor) {
          checkArField("privateRecord", rec.id, `sources[${idx}].usedFor`, src.usedFor);
          if (!ARABIC_SCRIPT_RE.test(src.usedFor)) {
            pushFinding("privateRecord", rec.id, "ar", `sources[${idx}].usedFor`, "english-only-usedFor-in-ar", src.usedFor);
          }
        }
      });
    }
  }
  for (const rec of pubRecords) {
    for (const k of ["title", "summary", "description", "imageNote", "imageAlt"]) {
      checkArField("script", rec.id, `pub.${k}`, rec[k]);
    }
    if (Array.isArray(rec.sections)) {
      rec.sections.forEach((sec, idx) => {
        checkArField("script", rec.id, `pub.sections[${idx}].title`, sec.title);
        checkArField("script", rec.id, `pub.sections[${idx}].body`, sec.body);
      });
    }
  }
  for (const bucket of ["software", "operatingSystems", "drivers"]) {
    for (const item of p4d[bucket] || []) {
      for (const k of ["title", "summary", "notes", "versionAr", "requirements", "supportUntil", "fileSize", "device", "driverName"]) {
        checkArField("phase4", `${bucket}:${item.id}`, k, item[k]);
      }
      if (Array.isArray(item.architecture)) {
        for (const a of item.architecture) {
          if (/^Vendor\/device dependent$/i.test(String(a).trim())) {
            pushFinding("phase4", `${bucket}:${item.id}`, "ar", "architecture", "duplicate-english-arch-in-ar", a);
          }
          checkArField("phase4", `${bucket}:${item.id}`, "architecture", a);
        }
      }
      if (Array.isArray(item.sources)) {
        item.sources.forEach((src, idx) => {
          if (src.usedFor) {
            checkArField("phase4", `${bucket}:${item.id}`, `sources[${idx}].usedFor`, src.usedFor);
            if (!ARABIC_SCRIPT_RE.test(src.usedFor)) {
              pushFinding("phase4", `${bucket}:${item.id}`, "ar", `sources[${idx}].usedFor`, "english-only-usedFor-in-ar", src.usedFor);
            }
          }
        });
      }
    }
  }
  for (const u of p4d.osUpdates || []) {
    if (!u) continue;
    for (const k of ["title", "summary"]) checkArField("phase4", `osUpdates:${u.id}`, k, u[k]);
    (u.changes || []).forEach((c, idx) => checkArField("phase4", `osUpdates:${u.id}`, `changes[${idx}].text`, c.text));
    (u.knownIssues || []).forEach((ki, idx) => checkArField("phase4", `osUpdates:${u.id}`, `knownIssues[${idx}].text`, ki.text));
    (u.sources || []).forEach((src, idx) => {
      if (src.usedFor) {
        checkArField("phase4", `osUpdates:${u.id}`, `sources[${idx}].usedFor`, src.usedFor);
        if (!ARABIC_SCRIPT_RE.test(src.usedFor)) {
          pushFinding("phase4", `osUpdates:${u.id}`, "ar", `sources[${idx}].usedFor`, "english-only-usedFor-in-ar", src.usedFor);
        }
      }
    });
  }
  for (const [k, v] of Object.entries(I18N.ar || {})) {
    if (k === "langName") continue;
    checkArField("ui", "src/i18n.js", k, v);
  }
  for (const topic of taxCtx.window.FUNCTIVO_TAXONOMY?.topics || []) {
    checkArField("tags", topic.id, "title", topic.title);
    checkArField("tags", topic.id, "summary", topic.summary);
  }
  for (const bucket of ["software", "operatingSystems", "drivers", "osUpdates"]) {
    for (const [id, locObj] of Object.entries(p4i[bucket] || {})) {
      if (Array.isArray(locObj.ar)) {
        checkArField("phase4", `phase4-i18n:${bucket}:${id}`, "ar", locObj.ar.join(" "));
      }
    }
  }
  const p4Src = read("src/phase4.js");
  const p4ArMatch = p4Src.match(/const labels = \{\s*ar:\s*(\{[\s\S]*?\n    \}),\s*en:/);
  if (p4ArMatch && /kicker:\s*"(?:SOFTWARE|DRIVERS|OPERATING SYSTEMS|DEVICE SUPPORT)\s*·/.test(p4ArMatch[1])) {
    pushFinding("ui", "src/phase4.js", "ar", "kicker", "english-kicker-in-phase4-ar", "SOFTWARE/DEVICE SUPPORT/OPERATING SYSTEMS");
  }
  if (/<div class="p4-kicker">COMPATIBILITY MATRIX<\/div>/.test(p4Src)) {
    pushFinding("ui", "src/phase4.js", "ar", "compatibilityTable", "hardcoded-english-kicker", "COMPATIBILITY MATRIX");
  }

  // 11. Strict Spanish (es) deep-purity check across records-es.js, taxonomy-es.js, topic-details.js, os-updates-data.js, and UI
  const esCtx = { window: {} };
  vm.runInNewContext(read("src/records-es.js"), esCtx, { filename: "src/records-es.js" });
  const esObj = esCtx.window.FUNCTIVO_RECORDS_ES || {};
  const esById = esObj.byId || {};
  for (const rec of priv.records) {
    const entry = esById[rec.id];
    if (!entry) {
      pushFinding("overlay", rec.id, "es", "byId", "missing-es-overlay-record", "");
      continue;
    }
    const tCheck = detectEnglishLeak(entry.title, rec.titleEn || rec.title, "es", "title");
    if (tCheck.leaked) pushFinding("overlay", rec.id, "es", "title", tCheck.reason, entry.title);
    const sCheck = detectEnglishLeak(entry.summary, rec.summaryEn || rec.summary, "es", "summary");
    if (sCheck.leaked) pushFinding("overlay", rec.id, "es", "summary", sCheck.reason, entry.summary);
    if (ARABIC_SCRIPT_RE.test(String(entry.title || ""))) {
      pushFinding("script", rec.id, "es", "title", "arabic-script-in-es", entry.title);
    }
    if (ARABIC_SCRIPT_RE.test(String(entry.summary || ""))) {
      pushFinding("script", rec.id, "es", "summary", "arabic-script-in-es", entry.summary);
    }
  }

  for (const mapName of ["fieldLabels", "factValues", "sourceUsedForMap", "searchTermsMap", "sectionTitleMap", "jurisdictionMap", "limitations", "imageNotes"]) {
    const m = esObj[mapName] || {};
    for (const [k, v] of Object.entries(m)) {
      if (typeof v === "string" && ARABIC_SCRIPT_RE.test(v)) {
        pushFinding("script", `records-es:${mapName}`, "es", k, "arabic-script-in-es", v);
      }
    }
  }

  const taxEsCtx = { window: {} };
  vm.runInNewContext(read("src/taxonomy-es.js"), taxEsCtx, { filename: "src/taxonomy-es.js" });
  for (const [id, t] of Object.entries(taxEsCtx.window.FUNCTIVO_TAXONOMY_ES?.byId || {})) {
    for (const k of ["titleEs", "summaryEs", "groupEs", "contentEs"]) {
      if (t[k] && ARABIC_SCRIPT_RE.test(String(t[k]))) {
        pushFinding("tags", id, "es", k, "arabic-script-in-es", t[k]);
      }
    }
  }

  const tdEsCtx = { window: {} };
  vm.runInNewContext(read("src/topic-details.js"), tdEsCtx, { filename: "src/topic-details.js" });
  for (const [id, t] of Object.entries(tdEsCtx.window.FUNCTIVO_TOPIC_DETAILS || {})) {
    for (const k of ["overviewEs", "pointsEs", "usesEs", "noteEs"]) {
      const val = Array.isArray(t[k]) ? t[k].join(" ") : String(t[k] || "");
      if (val && ARABIC_SCRIPT_RE.test(val)) {
        pushFinding("tags", id, "es", k, "arabic-script-in-es", val);
      }
    }
  }

  for (const d of p4d.drivers || []) {
    if (Array.isArray(d.operatingSystemsEs) && ARABIC_SCRIPT_RE.test(d.operatingSystemsEs.join(" "))) {
      pushFinding("phase4", `drivers:${d.id}`, "es", "operatingSystemsEs", "arabic-script-in-es", d.operatingSystemsEs.join(", "));
    }
  }

  for (const u of p4d.osUpdates || []) {
    if (!u) continue;
    for (const k of ["titleEs", "summaryEs"]) {
      if (u[k] && ARABIC_SCRIPT_RE.test(String(u[k]))) {
        pushFinding("phase4", `osUpdates:${u.id}`, "es", k, "arabic-script-in-es", u[k]);
      }
    }
  }

  
  // 12. Strict French (fr) deep-purity check across records-fr.js, taxonomy-fr.js, topic-details.js, os-updates-data.js, and UI
  const frCtx = { window: {} };
  vm.runInNewContext(read("src/records-fr.js"), frCtx, { filename: "src/records-fr.js" });
  const frObj = frCtx.window.FUNCTIVO_RECORDS_FR || {};
  const frById = frObj.byId || {};
  for (const rec of priv.records) {
    const entry = frById[rec.id];
    if (!entry) {
      pushFinding("overlay", rec.id, "fr", "byId", "missing-fr-overlay-record", "");
      continue;
    }
    const tCheck = detectEnglishLeak(entry.title, rec.titleEn || rec.title, "fr", "title");
    if (tCheck.leaked) pushFinding("overlay", rec.id, "fr", "title", tCheck.reason, entry.title);
    const sCheck = detectEnglishLeak(entry.summary, rec.summaryEn || rec.summary, "fr", "summary");
    if (sCheck.leaked) pushFinding("overlay", rec.id, "fr", "summary", sCheck.reason, entry.summary);
    if (ARABIC_SCRIPT_RE.test(String(entry.title || ""))) {
      pushFinding("script", rec.id, "fr", "title", "arabic-script-in-fr", entry.title);
    }
    if (ARABIC_SCRIPT_RE.test(String(entry.summary || ""))) {
      pushFinding("script", rec.id, "fr", "summary", "arabic-script-in-fr", entry.summary);
    }
  }

  for (const mapName of ["fieldLabels", "factValues", "sourceUsedForMap", "searchTermsMap", "sectionTitleMap", "jurisdictionMap", "limitations", "imageNotes"]) {
    const m = frObj[mapName] || {};
    for (const [k, v] of Object.entries(m)) {
      if (typeof v === "string" && ARABIC_SCRIPT_RE.test(v)) {
        pushFinding("script", `records-fr:${mapName}`, "fr", k, "arabic-script-in-fr", v);
      }
    }
  }

  const taxFrCtx = { window: {} };
  vm.runInNewContext(read("src/taxonomy-fr.js"), taxFrCtx, { filename: "src/taxonomy-fr.js" });
  for (const [id, t] of Object.entries(taxFrCtx.window.FUNCTIVO_TAXONOMY_FR?.byId || {})) {
    for (const k of ["titleFr", "summaryFr", "groupFr", "contentFr"]) {
      if (t[k] && ARABIC_SCRIPT_RE.test(String(t[k]))) {
        pushFinding("tags", id, "fr", k, "arabic-script-in-fr", t[k]);
      }
    }
  }

  const tdFrCtx = { window: {} };
  vm.runInNewContext(read("src/topic-details.js"), tdFrCtx, { filename: "src/topic-details.js" });
  for (const [id, t] of Object.entries(tdFrCtx.window.FUNCTIVO_TOPIC_DETAILS || {})) {
    for (const k of ["overviewFr", "pointsFr", "usesFr", "noteFr"]) {
      const val = Array.isArray(t[k]) ? t[k].join(" ") : String(t[k] || "");
      if (val && ARABIC_SCRIPT_RE.test(val)) {
        pushFinding("tags", id, "fr", k, "arabic-script-in-fr", val);
      }
    }
  }

  for (const d of p4d.drivers || []) {
    if (Array.isArray(d.operatingSystemsFr) && ARABIC_SCRIPT_RE.test(d.operatingSystemsFr.join(" "))) {
      pushFinding("phase4", `drivers:${d.id}`, "fr", "operatingSystemsFr", "arabic-script-in-fr", d.operatingSystemsFr.join(", "));
    }
  }

  for (const u of p4d.osUpdates || []) {
    if (!u) continue;
    for (const k of ["titleFr", "summaryFr"]) {
      if (u[k] && ARABIC_SCRIPT_RE.test(String(u[k]))) {
        pushFinding("phase4", `osUpdates:${u.id}`, "fr", k, "arabic-script-in-fr", u[k]);
      }
    }
  }

  return {
    checkedRecords: priv.records.length,
    checkedDrivers: (p4d.drivers || []).length,
    checkedSoftware: (p4d.software || []).length,
    checkedLocales: LOCALES_16.length,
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
    console.log(`i18n Zero-Tolerance Audit: ${report.checkedRecords} records, ${report.checkedDrivers} drivers, ${report.checkedSoftware} software, ${report.checkedLocales} locales`);
    console.log(`Total findings: ${report.totalFindings}`);
    console.table(report.perLocale);
    if (report.totalFindings > 0) {
      console.log("Sample findings (first 20):");
      console.log(report.findings.slice(0, 20));
    }
  }
  if (process.argv.includes("--fail-on-leak") && report.totalFindings > 0) {
    process.exit(1);
  }
}
