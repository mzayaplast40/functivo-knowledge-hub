import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const auditPath = path.join(root, "scripts/audit-i18n-leakage.mjs");
let content = fs.readFileSync(auditPath, "utf8");

const section12 = `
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
        pushFinding("script", \`records-fr:\${mapName}\`, "fr", k, "arabic-script-in-fr", v);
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
      pushFinding("phase4", \`drivers:\${d.id}\`, "fr", "operatingSystemsFr", "arabic-script-in-fr", d.operatingSystemsFr.join(", "));
    }
  }

  for (const u of p4d.osUpdates || []) {
    if (!u) continue;
    for (const k of ["titleFr", "summaryFr"]) {
      if (u[k] && ARABIC_SCRIPT_RE.test(String(u[k]))) {
        pushFinding("phase4", \`osUpdates:\${u.id}\`, "fr", k, "arabic-script-in-fr", u[k]);
      }
    }
  }
`;

const target = "return {\n    checkedRecords: priv.records.length,";
const pos = content.indexOf(target);
if (pos >= 0) {
  content = content.slice(0, pos) + section12 + "\n  " + content.slice(pos);
  fs.writeFileSync(auditPath, content, "utf8");
  console.log("Added Section 12 for fr audit into scripts/audit-i18n-leakage.mjs successfully.");
} else {
  console.error("Could not find audit return anchor in scripts/audit-i18n-leakage.mjs");
}
