/* Functivo Knowledge Hub — Side-by-Side Comparison Tool (Phase 14B)
 * Plain JS, zero dependencies, UMD-compatible (window.FUNCTIVO_COMPARE + module.exports).
 * Reads ONLY verified device and software data from existing globals/datasets.
 * Never invents or guesses missing specifications, prices, or ratings.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === "object") {
    root.FUNCTIVO_COMPARE = api;
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const MIN_ITEMS = 2;
  const MAX_ITEMS = 4;
  const STORAGE_KEY = "functivo-knowledge-hub:compare-v1";
  const VALID_TYPES = ["device", "software"];

  const DEFAULT_EN = {
    cmpButton: "Compare",
    cmpButtonActive: "Selected",
    cmpBarLabel: "Comparison tray",
    cmpSelectedCount: "selected",
    cmpOpen: "Compare",
    cmpRemove: "Remove",
    cmpClearAll: "Clear all",
    cmpClose: "Close",
    cmpDialogTitle: "Side-by-side comparison",
    cmpDiffToggle: "Highlight differences",
    cmpDiffBadge: "Diff",
    cmpSameBadge: "Same",
    cmpNotVerified: "Not verified / N/A",
    cmpMaxError: "You can compare up to 4 items at a time.",
    cmpTypeError: "You can only compare items of the same type (devices with devices, or software with software).",
    cmpMinError: "Select at least 2 items to compare.",
    cmpDuplicateError: "This item is already selected.",
    cmpEmptyHint: "Select 2 to 4 devices or software items to compare.",
    cmpAttribute: "Attribute",
    cmpTypeDevice: "Devices",
    cmpTypeSoftware: "Software",
    cmpGroupGeneral: "Overview & Identity",
    cmpGroupSpecs: "Specifications",
    cmpGroupConnectivity: "Ports & Connectivity",
    cmpGroupPlatform: "License, Platforms & Requirements",
    cmpGroupVerification: "Sources & Verification",
    cmpShareLink: "Copy comparison link",
    cmpLinkCopied: "Comparison link copied",
    cmpAnnounceAdded: "Added to comparison",
    cmpAnnounceRemoved: "Removed from comparison",
    cmpAnnounceCleared: "Comparison cleared",
    cmpOpenDetail: "View details"
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isBlank(value) {
    if (value == null) return true;
    if (Array.isArray(value)) return value.filter((v) => !isBlank(v)).length === 0;
    const str = String(value).trim();
    return str === "" || str === "—" || str === "–";
  }

  function resolveCatalog(sources) {
    const src = sources || {};
    const rawRecords = Array.isArray(src.records)
      ? src.records
      : (typeof window !== "undefined" && Array.isArray(window.FUNCTIVO_RECORDS?.records) ? window.FUNCTIVO_RECORDS.records : []);
    const rawSoftware = Array.isArray(src.software)
      ? src.software
      : (Array.isArray(src.phase4?.software)
        ? src.phase4.software
        : (typeof window !== "undefined" && Array.isArray(window.FUNCTIVO_PHASE4?.software) ? window.FUNCTIVO_PHASE4.software : []));

    const devices = rawRecords.filter((item) => item && item.type === "device" && typeof item.id === "string" && item.id.trim() !== "");
    const software = rawSoftware.filter((item) => item && typeof item.id === "string" && item.id.trim() !== "");

    const byId = new Map();
    for (const item of devices) {
      byId.set(item.id, { type: "device", id: item.id, item });
      if (item.slug && item.slug !== item.id && !byId.has(item.slug)) {
        byId.set(item.slug, { type: "device", id: item.id, item });
      }
    }
    for (const item of software) {
      byId.set(item.id, { type: "software", id: item.id, item });
    }

    return {
      devices,
      software,
      counts: {
        devices: devices.length,
        software: software.length
      },
      byId
    };
  }

  function parseToggleToken(token) {
    const str = String(token || "").trim();
    if (!str) return null;
    const idx = str.indexOf(":");
    if (idx > 0) {
      const maybeType = str.slice(0, idx).trim();
      const id = str.slice(idx + 1).trim();
      if (VALID_TYPES.includes(maybeType) && id) {
        return { type: maybeType, id };
      }
    }
    return { type: null, id: str };
  }

  function createSelectionState(initial) {
    const raw = initial && typeof initial === "object" ? initial : {};
    const type = VALID_TYPES.includes(raw.type) ? raw.type : null;
    const ids = Array.isArray(raw.ids) ? [...new Set(raw.ids.map((id) => String(id).trim()).filter(Boolean))].slice(0, MAX_ITEMS) : [];
    return { type: ids.length ? type : null, ids };
  }

  function lookupEntry(catalog, idOrToken) {
    const parsed = parseToggleToken(idOrToken);
    if (!parsed || !parsed.id || !catalog || !catalog.byId) return null;
    const found = catalog.byId.get(parsed.id);
    if (!found) return null;
    if (parsed.type && found.type !== parsed.type) return null;
    return found;
  }

  function addToSelection(state, catalog, idOrToken) {
    const current = createSelectionState(state);
    const entry = lookupEntry(catalog, idOrToken);
    if (!entry) {
      return { ok: false, state: current, error: "not_found", item: null };
    }
    if (current.ids.includes(entry.id)) {
      return { ok: false, state: current, error: "duplicate", item: entry };
    }
    if (current.type && current.type !== entry.type) {
      return { ok: false, state: current, error: "type_mismatch", item: entry };
    }
    if (current.ids.length >= MAX_ITEMS) {
      return { ok: false, state: current, error: "max", item: entry };
    }
    return {
      ok: true,
      state: { type: entry.type, ids: [...current.ids, entry.id] },
      error: null,
      item: entry
    };
  }

  function removeFromSelection(state, idOrToken) {
    const current = createSelectionState(state);
    const parsed = parseToggleToken(idOrToken);
    const targetId = parsed ? parsed.id : String(idOrToken || "").trim();
    if (!current.ids.includes(targetId)) {
      return { ok: false, state: current, removed: null };
    }
    const nextIds = current.ids.filter((id) => id !== targetId);
    return {
      ok: true,
      state: { type: nextIds.length ? current.type : null, ids: nextIds },
      removed: targetId
    };
  }

  function clearSelection() {
    return { type: null, ids: [] };
  }

  function canOpenComparison(state) {
    const current = createSelectionState(state);
    return Boolean(current.type) && current.ids.length >= MIN_ITEMS && current.ids.length <= MAX_ITEMS;
  }

  function extractRawCompareValue(input) {
    const str = String(input || "").trim();
    if (!str) return "";
    // Support full URL, query string (?compare=...), hash (#compare=...), or bare comma list
    if (str.includes("?") || str.includes("#")) {
      const hashIdx = str.indexOf("#");
      const hashPart = hashIdx >= 0 ? str.slice(hashIdx + 1) : "";
      const queryPart = str.includes("?")
        ? str.slice(str.indexOf("?") + 1, hashIdx >= 0 ? hashIdx : str.length)
        : "";
      const qParams = new URLSearchParams(queryPart);
      if (qParams.has("compare")) return qParams.get("compare") || "";
      if (hashPart.includes("compare=")) {
        const cleanedHash = hashPart.startsWith("?") ? hashPart.slice(1) : hashPart;
        const hParams = new URLSearchParams(cleanedHash);
        if (hParams.has("compare")) return hParams.get("compare") || "";
      }
      return "";
    }
    if (str.startsWith("compare=")) {
      return new URLSearchParams(str).get("compare") || "";
    }
    return str;
  }

  function parseCompareParam(searchOrHash, catalog) {
    const raw = extractRawCompareValue(searchOrHash);
    if (!raw) return { type: null, ids: [], ignoredCount: 0 };
    const tokens = raw.split(",").map((t) => t.trim()).filter(Boolean);
    let state = clearSelection();
    let ignoredCount = 0;
    for (const token of tokens) {
      const safe = token.replace(/[^A-Za-z0-9._:-]/g, "");
      if (!safe || safe !== token) {
        ignoredCount += 1;
        continue;
      }
      const res = addToSelection(state, catalog, safe);
      if (res.ok) {
        state = res.state;
      } else {
        ignoredCount += 1;
      }
    }
    return { type: state.type, ids: state.ids, ignoredCount };
  }

  function serializeCompareParam(ids) {
    if (!Array.isArray(ids)) return "";
    return ids.map((id) => String(id).trim()).filter(Boolean).slice(0, MAX_ITEMS).join(",");
  }

  function normalizeValue(raw) {
    if (Array.isArray(raw)) {
      const parts = raw.map((v) => String(v == null ? "" : v).trim()).filter(Boolean);
      return normalizeValue(parts.join(", "));
    }
    if (raw == null) return "";
    let s = String(raw).trim();
    if (!s || s === "—" || s === "–") return "";
    s = s.toLowerCase();
    // Collapse whitespace and normalize multiplication symbols
    s = s.replace(/\s+/g, " ").replace(/[×]/g, "x");
    // Remove thousands commas inside digits (e.g., 1,024 -> 1024)
    s = s.replace(/(\d),(?=\d{3}\b)/g, "$1");
    // Unit-aware spacing normalization: 16 GB <-> 16GB, 120 Hz <-> 120Hz, 14.2-inch <-> 14.2inch, etc.
    const unitPattern = /(\d+(?:\.\d+)?)\s*[-\s]?\s*(ghz|mhz|khz|hz|tb|gb|mb|kb|gib|mib|ppi|dpi|wh|mah|mm|cm|kg|g|w|v|a|ms|ns|fps|nits|inch|inches|in|nm|gt\/s|gb\/s|mb\/s|bit|bits)\b/gi;
    s = s.replace(unitPattern, function (_, num, unit) {
      const normUnit = unit === "inches" || unit === "in" ? "inch" : unit;
      return num + normUnit;
    });
    // Trim spacing around slashes and semicolons for clean comparison
    s = s.replace(/\s*([/;])\s*/g, "$1");
    return s.trim();
  }

  function classifyDeviceFieldGroup(labelEn) {
    const lbl = String(labelEn || "").toLowerCase();
    if (/\b(manufacturer|brand|model|series|year|release|introduced|sku|mpn|part number|product code|family|category|type|official support|support)\b/.test(lbl)) {
      return "general";
    }
    if (/\b(port|ports|connectivity|wi-fi|wifi|bluetooth|ethernet|lan|wan|usb|thunderbolt|hdmi|displayport|audio jack|wireless|cellular|5g|nfc|network|radio|output|outputs|input|inputs|slot|slots)\b/.test(lbl)) {
      return "connectivity";
    }
    return "specs";
  }

  function formatDisplayValue(raw, missingText) {
    if (isBlank(raw)) return { raw: "", display: missingText, missing: true };
    if (Array.isArray(raw)) {
      const joined = raw.map((v) => String(v == null ? "" : v).trim()).filter(Boolean).join(", ");
      if (!joined) return { raw: "", display: missingText, missing: true };
      return { raw: joined, display: joined, missing: false };
    }
    const text = String(raw).trim();
    return { raw: text, display: text, missing: false };
  }

  function evaluateRow(key, label, rawValues, missingText, isUrl) {
    const values = rawValues.map((rv) => {
      const formatted = formatDisplayValue(rv, missingText);
      if (isUrl && !formatted.missing) {
        formatted.isUrl = /^https:\/\//i.test(formatted.raw);
      }
      return formatted;
    });
    const allMissing = values.every((v) => v.missing);
    const normalized = values.map((v) => (v.missing ? "" : normalizeValue(v.raw)));
    const differs = !allMissing && new Set(normalized).size > 1;
    return { key, label, values, differs, allMissing };
  }

  function localizeFieldLabel(field, lang) {
    if (!field) return "";
    if (lang === "ar") return field.label || field.labelEn || "";
    if (lang === "ur" && typeof window !== "undefined") {
      const urMap = window.FUNCTIVO_RECORDS_UR?.fieldLabels;
      if (urMap && field.labelEn && urMap[field.labelEn]) return urMap[field.labelEn];
    }
    if (lang === "id" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_ID?.translateFieldLabel) {
      return window.FUNCTIVO_RECORDS_ID.translateFieldLabel(field.labelEn, field.label) || field.labelEn || field.label || "";
    }
    if (lang === "tr" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_TR?.translateFieldLabel) {
      return window.FUNCTIVO_RECORDS_TR.translateFieldLabel(field.labelEn, field.label) || field.labelEn || field.label || "";
    }
    if (lang === "bn" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_BN?.translateFieldLabel) {
      return window.FUNCTIVO_RECORDS_BN.translateFieldLabel(field.labelEn, field.label) || field.labelEn || field.label || "";
    }
    if (lang === "ru" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_RU?.translateFieldLabel) {
      return window.FUNCTIVO_RECORDS_RU.translateFieldLabel(field.labelEn, field.label) || field.labelEn || field.label || "";
    }
    if (lang === "it" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_IT?.translateFieldLabel) {
      return window.FUNCTIVO_RECORDS_IT.translateFieldLabel(field.labelEn, field.label) || field.labelEn || field.label || "";
    }
    if (lang === "pt" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_PT?.translateFieldLabel) {
      return window.FUNCTIVO_RECORDS_PT.translateFieldLabel(field.labelEn, field.label) || field.labelEn || field.label || "";
    }
    if (lang === "de" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_DE?.translateFieldLabel) {
      return window.FUNCTIVO_RECORDS_DE.translateFieldLabel(field.labelEn, field.label) || field.labelEn || field.label || "";
    }
    if (lang === "fr" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_FR?.translateFieldLabel) {
      return window.FUNCTIVO_RECORDS_FR.translateFieldLabel(field.labelEn, field.label) || field.labelEn || field.label || "";
    }
    if (lang === "es" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_ES?.translateFieldLabel) {
      return window.FUNCTIVO_RECORDS_ES.translateFieldLabel(field.labelEn, field.label) || field.labelEn || field.label || "";
    }
    return field.labelEn || field.label || "";
  }

  function localizeFieldValue(field, lang) {
    if (!field) return "";
    // Preserve product specs, model numbers, units, and non-Arabic values accurately.
    if (lang === "ar") return field.value || field.valueEn || "";
    if (lang === "ru" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_RU?.translateFactValue) {
      return window.FUNCTIVO_RECORDS_RU.translateFactValue(field.valueEn, field.value) || field.valueEn || field.value || "";
    }
    if (lang === "it" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_IT?.translateFactValue) {
      return window.FUNCTIVO_RECORDS_IT.translateFactValue(field.valueEn, field.value) || field.valueEn || field.value || "";
    }
    if (lang === "pt" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_PT?.translateFactValue) {
      return window.FUNCTIVO_RECORDS_PT.translateFactValue(field.valueEn, field.value) || field.valueEn || field.value || "";
    }
    if (lang === "de" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_DE?.translateFactValue) {
      return window.FUNCTIVO_RECORDS_DE.translateFactValue(field.valueEn, field.value) || field.valueEn || field.value || "";
    }
    if (lang === "fr" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_FR?.translateFactValue) {
      return window.FUNCTIVO_RECORDS_FR.translateFactValue(field.valueEn, field.value) || field.valueEn || field.value || "";
    }
    if (lang === "es" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_ES?.translateFactValue) {
      return window.FUNCTIVO_RECORDS_ES.translateFactValue(field.valueEn, field.value) || field.valueEn || field.value || "";
    }
    return field.valueEn || field.value || "";
  }

  function localizeRecordTitle(item, lang) {
    if (!item) return "";
    if (lang === "ar") return item.title || item.titleEn || item.id || "";
    if (lang === "ru" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_RU?.byId?.[item.id]?.title) {
      return window.FUNCTIVO_RECORDS_RU.byId[item.id].title;
    }
    if (lang === "it" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_IT?.byId?.[item.id]?.title) {
      return window.FUNCTIVO_RECORDS_IT.byId[item.id].title;
    }
    if (lang === "pt" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_PT?.byId?.[item.id]?.title) {
      return window.FUNCTIVO_RECORDS_PT.byId[item.id].title;
    }
    if (lang === "de" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_DE?.byId?.[item.id]?.title) {
      return window.FUNCTIVO_RECORDS_DE.byId[item.id].title;
    }
    if (lang === "fr" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_FR?.byId?.[item.id]?.title) {
      return window.FUNCTIVO_RECORDS_FR.byId[item.id].title;
    }
    if (lang === "es" && typeof window !== "undefined" && window.FUNCTIVO_RECORDS_ES?.byId?.[item.id]?.title) {
      return window.FUNCTIVO_RECORDS_ES.byId[item.id].title;
    }
    const cap = lang ? lang.charAt(0).toUpperCase() + lang.slice(1) : "";
    const keyed = cap && item["title" + cap];
    if (keyed && typeof keyed === "string" && keyed.trim()) return keyed.trim();
    return item.titleEn || item.title || item.id || "";
  }

  function localizeProp(item, prop, lang) {
    if (!item) return "";
    if (lang === "ar") return item[prop] != null && !isBlank(item[prop]) ? item[prop] : item[prop + "En"];
    const cap = lang ? lang.charAt(0).toUpperCase() + lang.slice(1) : "";
    if (cap && item[prop + cap] != null && !isBlank(item[prop + cap])) return item[prop + cap];
    return item[prop + "En"] != null && !isBlank(item[prop + "En"]) ? item[prop + "En"] : item[prop];
  }

  function buildComparisonModel(items, type, lang, tFn) {
    const safeLang = lang || "en";
    const t = typeof tFn === "function" ? tFn : (key) => DEFAULT_EN[key] || key;
    const missingText = t("cmpNotVerified");
    const safeItems = Array.isArray(items) ? items.filter(Boolean).slice(0, MAX_ITEMS) : [];

    if (!safeItems.length || !VALID_TYPES.includes(type)) {
      return { type: type || null, items: [], groups: [], rowCount: 0, diffCount: 0 };
    }

    const groups = [];
    if (type === "device") {
      const fieldMeta = new Map();
      const groupBuckets = { general: [], specs: [], connectivity: [] };

      for (const dev of safeItems) {
        for (const f of Array.isArray(dev.fields) ? dev.fields : []) {
          const rawKey = String(f.labelEn || f.label || "").trim();
          if (!rawKey) continue;
          const canonKey = rawKey.toLowerCase();
          if (!fieldMeta.has(canonKey)) {
            const groupId = classifyDeviceFieldGroup(f.labelEn || f.label);
            const meta = {
              key: canonKey,
              rawKey,
              label: localizeFieldLabel(f, safeLang),
              groupId
            };
            fieldMeta.set(canonKey, meta);
            groupBuckets[groupId].push(meta);
          }
        }
      }

      const deviceGroupOrder = [
        ["general", t("cmpGroupGeneral")],
        ["specs", t("cmpGroupSpecs")],
        ["connectivity", t("cmpGroupConnectivity")]
      ];

      for (const [gid, gLabel] of deviceGroupOrder) {
        const rows = groupBuckets[gid].map((meta) => {
          const vals = safeItems.map((dev) => {
            const match = (Array.isArray(dev.fields) ? dev.fields : []).find(
              (f) => String(f.labelEn || f.label || "").trim().toLowerCase() === meta.key
            );
            return match ? localizeFieldValue(match, safeLang) : "";
          });
          return evaluateRow(meta.key, meta.label, vals, missingText, false);
        });
        if (rows.length) {
          groups.push({ id: gid, label: gLabel, rows });
        }
      }

      const rowLabel = (arText, esText, ruText, enText) => safeLang === "ar" ? arText : safeLang === "ru" ? ruText : safeLang === "es" ? esText : enText;
      const verificationRows = [
        evaluateRow("lastVerified", rowLabel("آخر تحقق", "Última verificación", "Последняя проверка", "Last verified"), safeItems.map((d) => d.lastVerified || ""), missingText, false),
        evaluateRow(
          "sources",
          rowLabel("عدد المصادر", "Fuentes verificadas", "Проверенные источники", "Verified sources"),
          safeItems.map((d) => {
            const count = Array.isArray(d.sources) ? d.sources.length : 0;
            return count > 0 ? String(count) : "";
          }),
          missingText,
          false
        )
      ];
      groups.push({ id: "verification", label: t("cmpGroupVerification"), rows: verificationRows });
    } else {
      // Software comparison — uniform schema fields grouped logically
      const rowLabel = (arText, esText, ruText, enText) => safeLang === "ar" ? arText : safeLang === "ru" ? ruText : safeLang === "es" ? esText : enText;
      const statusDisplay = (s) => {
        if (safeLang === "ru") {
          if (s.statusRu) return s.statusRu;
          const mapRu = { stable: "Стабильная", "listed-by-vendor": "Указана производителем", "os-selector": "Официальный селектор", versioned: "С указанной версией" };
          return mapRu[String(s.status || "").toLowerCase()] || s.status;
        }
        if (safeLang !== "es") return s.status;
        if (s.statusEs) return s.statusEs;
        const map = { stable: "Estable", "listed-by-vendor": "Confirmado por fabricante", "os-selector": "Selector oficial", versioned: "Con versión definida" };
        return map[String(s.status || "").toLowerCase()] || s.status;
      };
      const generalRows = [
        evaluateRow("publisher", rowLabel("الناشر", "Editor", "Издатель", "Publisher"), safeItems.map((s) => localizeProp(s, "publisher", safeLang)), missingText, false),
        evaluateRow("version", rowLabel("الإصدار", "Versión", "Версия", "Version"), safeItems.map((s) => safeLang === "ru" ? (s.versionRu || s.version) : safeLang === "es" ? (s.versionEs || s.version) : s.version), missingText, false),
        evaluateRow("releaseDate", rowLabel("تاريخ الإصدار", "Fecha de lanzamiento", "Дата выпуска", "Release date"), safeItems.map((s) => s.releaseDate), missingText, false),
        evaluateRow("status", rowLabel("الحالة", "Estado", "Статус", "Status"), safeItems.map(statusDisplay), missingText, false)
      ];
      const platformRows = [
        evaluateRow("license", rowLabel("الترخيص", "Licencia", "Лицензия", "License"), safeItems.map((s) => localizeProp(s, "license", safeLang)), missingText, false),
        evaluateRow("platforms", rowLabel("المنصات", "Plataformas", "Платформы", "Platforms"), safeItems.map((s) => safeLang === "ru" ? (s.platformsRu || s.platforms) : safeLang === "es" ? (s.platformsEs || s.platforms) : s.platforms), missingText, false),
        evaluateRow("architectures", rowLabel("المعمارية", "Arquitecturas", "Архитектуры", "Architectures"), safeItems.map((s) => safeLang === "ru" ? (s.architecturesRu || s.architecturesEn || s.architectures) : safeLang === "es" ? (s.architecturesEs || s.architecturesEn || s.architectures) : s.architectures), missingText, false),
        evaluateRow("requirements", rowLabel("المتطلبات", "Requisitos", "Требования", "Requirements"), safeItems.map((s) => localizeProp(s, "requirements", safeLang)), missingText, false),
        evaluateRow("notes", rowLabel("ملاحظات", "Notas", "Примечания", "Notes"), safeItems.map((s) => localizeProp(s, "notes", safeLang)), missingText, false)
      ];
      const verificationRows = [
        evaluateRow("lastVerified", rowLabel("آخر تحقق", "Última verificación", "Последняя проверка", "Last verified"), safeItems.map((s) => s.lastVerified), missingText, false),
        evaluateRow("officialUrl", rowLabel("الصفحة الرسمية", "Página oficial", "Официальная страница", "Official page"), safeItems.map((s) => s.officialUrl), missingText, true),
        evaluateRow("releaseNotesUrl", rowLabel("ملاحظات الإصدار", "Notas de versión", "Примечания к выпуску", "Release notes"), safeItems.map((s) => s.releaseNotesUrl), missingText, true),
        evaluateRow(
          "sources",
          rowLabel("عدد المصادر", "Fuentes verificadas", "Проверенные источники", "Verified sources"),
          safeItems.map((s) => {
            const count = Array.isArray(s.sources) ? s.sources.length : 0;
            return count > 0 ? String(count) : "";
          }),
          missingText,
          false
        )
      ];

      groups.push({ id: "general", label: t("cmpGroupGeneral"), rows: generalRows });
      groups.push({ id: "platform", label: t("cmpGroupPlatform"), rows: platformRows });
      groups.push({ id: "verification", label: t("cmpGroupVerification"), rows: verificationRows });
    }

    let rowCount = 0;
    let diffCount = 0;
    for (const g of groups) {
      rowCount += g.rows.length;
      for (const r of g.rows) {
        if (r.differs) diffCount += 1;
      }
    }

    return {
      type,
      items: safeItems.map((item) => ({
        id: item.id,
        type,
        title: localizeRecordTitle(item, safeLang),
        href: type === "device"
          ? `record.html?type=device&id=${encodeURIComponent(item.slug || item.id)}&lang=${encodeURIComponent(safeLang)}`
          : `software.html?id=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(safeLang)}#item-${encodeURIComponent(item.id)}`,
        raw: item
      })),
      groups,
      rowCount,
      diffCount
    };
  }

  // ---------- Browser UI Controller ----------
  let runtimeInitialized = false;
  let selection = clearSelection();
  let highlightDiff = true;
  let drawerOpen = false;
  let lastTriggerEl = null;
  let alertTimer = null;

  function getLang() {
    if (typeof document === "undefined") return "en";
    const docLang = document.documentElement?.lang;
    const paramLang = new URLSearchParams(window.location?.search || "").get("lang");
    const i18n = window.FUNCTIVO_I18N || {};
    if (paramLang && i18n[paramLang]) return paramLang;
    if (docLang && i18n[docLang]) return docLang;
    return "ar";
  }

  function translate(key) {
    const lang = getLang();
    const i18n = (typeof window !== "undefined" && window.FUNCTIVO_I18N) || {};
    return i18n[lang]?.[key] || i18n.en?.[key] || i18n.ar?.[key] || DEFAULT_EN[key] || key;
  }

  function getCatalog() {
    return resolveCatalog();
  }

  function readSessionState(catalog) {
    try {
      const raw = window.sessionStorage?.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.ids)) return null;
      return parseCompareParam(parsed.ids.join(","), catalog);
    } catch {
      return null;
    }
  }

  function persistState() {
    try {
      if (!selection.ids.length) {
        window.sessionStorage?.removeItem(STORAGE_KEY);
      } else {
        window.sessionStorage?.setItem(STORAGE_KEY, JSON.stringify(selection));
      }
    } catch {
      // sessionStorage may be blocked in restricted contexts
    }
    try {
      const url = new URL(window.location.href);
      if (selection.ids.length) {
        url.searchParams.set("compare", serializeCompareParam(selection.ids));
      } else {
        url.searchParams.delete("compare");
      }
      window.history?.replaceState({}, "", url.toString());
    } catch {
      // history API may be unavailable
    }
  }

  function ensureShell() {
    if (typeof document === "undefined" || !document.body) return {};
    let announcer = document.getElementById("cmpAnnouncer");
    if (!announcer) {
      announcer = document.createElement("div");
      announcer.id = "cmpAnnouncer";
      announcer.className = "cmp-sr-only";
      announcer.setAttribute("aria-live", "polite");
      announcer.setAttribute("aria-atomic", "true");
      document.body.appendChild(announcer);
    }

    let bar = document.getElementById("cmpBar");
    if (!bar) {
      bar = document.createElement("aside");
      bar.id = "cmpBar";
      bar.className = "cmp-bar";
      bar.hidden = true;
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", translate("cmpBarLabel"));
      document.body.appendChild(bar);
    }

    let backdrop = document.getElementById("cmpBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "cmpBackdrop";
      backdrop.className = "cmp-backdrop";
      backdrop.hidden = true;
      backdrop.innerHTML = `<div class="cmp-drawer" id="cmpDrawer" role="dialog" aria-modal="true" aria-labelledby="cmpDialogTitle" tabindex="-1"></div>`;
      backdrop.addEventListener("click", (ev) => {
        if (ev.target === backdrop) closeDrawer();
      });
      document.body.appendChild(backdrop);
    }

    return { announcer, bar, backdrop, drawer: document.getElementById("cmpDrawer") };
  }

  function announce(message) {
    const { announcer } = ensureShell();
    if (!announcer) return;
    announcer.textContent = "";
    window.setTimeout(() => {
      announcer.textContent = String(message || "");
    }, 10);
  }

  function showBarAlert(message) {
    const { bar } = ensureShell();
    if (!bar) return;
    bar.hidden = false;
    let alertEl = bar.querySelector(".cmp-bar-alert");
    if (!alertEl) {
      alertEl = document.createElement("div");
      alertEl.className = "cmp-bar-alert";
      alertEl.setAttribute("role", "alert");
      bar.appendChild(alertEl);
    }
    alertEl.textContent = message;
    alertEl.hidden = false;
    announce(message);
    if (alertTimer) window.clearTimeout(alertTimer);
    alertTimer = window.setTimeout(() => {
      if (alertEl) alertEl.hidden = true;
      if (!selection.ids.length && bar) bar.hidden = true;
    }, 4200);
  }

  function syncButtons() {
    if (typeof document === "undefined") return;
    const buttons = document.querySelectorAll("[data-cmp-toggle]");
    const activeSet = new Set(selection.ids);
    const labelDefault = translate("cmpButton");
    const labelActive = translate("cmpButtonActive");
    buttons.forEach((btn) => {
      const parsed = parseToggleToken(btn.getAttribute("data-cmp-toggle"));
      const isSelected = Boolean(parsed && activeSet.has(parsed.id) && (!selection.type || !parsed.type || selection.type === parsed.type));
      btn.classList.toggle("is-selected", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
      const textNode = btn.querySelector(".cmp-toggle-label");
      const iconNode = btn.querySelector(".cmp-toggle-icon");
      if (textNode) {
        textNode.textContent = isSelected ? labelActive : labelDefault;
      } else {
        btn.textContent = `${isSelected ? "✓" : "⇄"} ${isSelected ? labelActive : labelDefault}`;
      }
      if (iconNode) {
        iconNode.textContent = isSelected ? "✓" : "⇄";
      }
    });
  }

  function renderBar() {
    const { bar } = ensureShell();
    if (!bar) return;
    const lang = getLang();
    const catalog = getCatalog();
    bar.setAttribute("aria-label", translate("cmpBarLabel"));
    bar.setAttribute("dir", window.FUNCTIVO_I18N?.[lang]?.direction || document.documentElement?.dir || "rtl");

    if (!selection.ids.length) {
      bar.innerHTML = "";
      bar.hidden = true;
      return;
    }

    const items = selection.ids
      .map((id) => catalog.byId.get(id))
      .filter(Boolean);
    const typeLabel = selection.type === "software" ? translate("cmpTypeSoftware") : translate("cmpTypeDevice");
    const canCompare = canOpenComparison(selection);

    bar.hidden = false;
    bar.innerHTML = `
      <div class="cmp-bar-top">
        <div class="cmp-bar-info">
          <span class="cmp-bar-count">${esc(typeLabel)} · ${items.length}/${MAX_ITEMS} ${esc(translate("cmpSelectedCount"))}</span>
          <ul class="cmp-bar-items">
            ${items.map((entry) => {
              const name = localizeRecordTitle(entry.item, lang);
              return `<li class="cmp-chip"><span class="cmp-chip-name">${esc(name)}</span><button type="button" class="cmp-chip-remove" data-cmp-remove="${esc(entry.id)}" aria-label="${esc(translate("cmpRemove"))}: ${esc(name)}">×</button></li>`;
            }).join("")}
          </ul>
        </div>
        <div class="cmp-bar-actions">
          <button type="button" class="cmp-btn-secondary" data-cmp-clear>${esc(translate("cmpClearAll"))}</button>
          <button type="button" class="cmp-btn-primary" data-cmp-open ${canCompare ? "" : "disabled"}>${esc(translate("cmpOpen"))} (${items.length})</button>
        </div>
      </div>
      <div class="cmp-bar-alert" role="alert" hidden></div>
    `;
  }

  function renderDrawerContent() {
    const { drawer } = ensureShell();
    if (!drawer) return;
    const lang = getLang();
    const catalog = getCatalog();
    drawer.setAttribute("dir", window.FUNCTIVO_I18N?.[lang]?.direction || document.documentElement?.dir || "rtl");

    const entries = selection.ids
      .map((id) => catalog.byId.get(id))
      .filter((entry) => entry && entry.type === selection.type);
    const items = entries.map((e) => e.item);
    const model = buildComparisonModel(items, selection.type, lang, translate);
    const typeLabel = selection.type === "software" ? translate("cmpTypeSoftware") : translate("cmpTypeDevice");

    const bodyHtml = model.items.length < MIN_ITEMS
      ? `<div class="cmp-empty">${esc(translate("cmpEmptyHint"))}</div>`
      : `<div class="cmp-table-wrap ${highlightDiff ? "cmp-highlight-on" : "cmp-highlight-off"}" id="cmpTableWrap">
          <table class="cmp-table" aria-label="${esc(translate("cmpDialogTitle"))}">
            <thead>
              <tr>
                <th scope="col" class="cmp-attr-col">${esc(translate("cmpAttribute"))}</th>
                ${model.items.map((col) => `
                  <th scope="col">
                    <div class="cmp-item-head">
                      <div class="cmp-item-head-top">
                        <span class="cmp-item-name">${esc(col.title)}</span>
                        <button type="button" class="cmp-col-remove" data-cmp-remove="${esc(col.id)}" aria-label="${esc(translate("cmpRemove"))}: ${esc(col.title)}">×</button>
                      </div>
                      <div class="cmp-item-links">
                        <a class="cmp-item-link" href="${esc(col.href)}">${esc(translate("cmpOpenDetail"))} ↗</a>
                      </div>
                    </div>
                  </th>
                `).join("")}
              </tr>
            </thead>
            <tbody>
              ${model.groups.map((group) => `
                <tr class="cmp-group-row">
                  <th scope="colgroup" colspan="${model.items.length + 1}">${esc(group.label)}</th>
                </tr>
                ${group.rows.map((row) => `
                  <tr class="${row.differs ? "cmp-row-diff" : "cmp-row-same"}">
                    <th scope="row" class="cmp-attr-col">
                      <span class="cmp-attr-label-wrap">
                        <span>${esc(row.label)}</span>
                        ${row.differs ? `<span class="cmp-diff-badge" aria-label="${esc(translate("cmpDiffBadge"))}">≠ ${esc(translate("cmpDiffBadge"))}</span>` : ""}
                      </span>
                    </th>
                    ${row.values.map((val) => {
                      if (val.missing) {
                        return `<td class="cmp-val-missing">${esc(val.display)}</td>`;
                      }
                      if (val.isUrl) {
                        return `<td><a class="cmp-source-link" href="${esc(val.raw)}" target="_blank" rel="noopener noreferrer">${esc(val.display)}</a></td>`;
                      }
                      return `<td>${esc(val.display)}</td>`;
                    }).join("")}
                  </tr>
                `).join("")}
              `).join("")}
            </tbody>
          </table>
        </div>`;

    drawer.innerHTML = `
      <div class="cmp-drawer-head">
        <div class="cmp-drawer-title-group">
          <h2 class="cmp-drawer-title" id="cmpDialogTitle">${esc(translate("cmpDialogTitle"))}</h2>
          <p class="cmp-drawer-subtitle">${esc(typeLabel)} · ${model.items.length} ${esc(translate("cmpSelectedCount"))} · ${model.diffCount} ${esc(translate("cmpDiffBadge"))}</p>
        </div>
        <button type="button" class="cmp-close-btn" data-cmp-close aria-label="${esc(translate("cmpClose"))}">×</button>
      </div>
      <div class="cmp-drawer-controls">
        <label class="cmp-diff-control">
          <input type="checkbox" id="cmpDiffToggle" ${highlightDiff ? "checked" : ""}>
          <span>${esc(translate("cmpDiffToggle"))}</span>
        </label>
        <div class="cmp-drawer-actions">
          <button type="button" class="cmp-btn-secondary" data-cmp-copy-link>${esc(translate("cmpShareLink"))}</button>
          <button type="button" class="cmp-btn-secondary" data-cmp-clear>${esc(translate("cmpClearAll"))}</button>
        </div>
      </div>
      <div class="cmp-drawer-body">
        ${bodyHtml}
      </div>
    `;
  }

  function openDrawer(triggerEl) {
    if (!canOpenComparison(selection)) {
      showBarAlert(translate("cmpMinError"));
      return;
    }
    lastTriggerEl = triggerEl || document.activeElement;
    const { backdrop, drawer } = ensureShell();
    if (!backdrop || !drawer) return;
    drawerOpen = true;
    renderDrawerContent();
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = drawer.querySelector("[data-cmp-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!drawerOpen) return;
    const { backdrop } = ensureShell();
    drawerOpen = false;
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function" && document.contains(lastTriggerEl)) {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function trapFocus(ev) {
    if (!drawerOpen || ev.key !== "Tab") return;
    const drawer = document.getElementById("cmpDrawer");
    if (!drawer) return;
    const focusable = [...drawer.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (ev.shiftKey && document.activeElement === first) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && document.activeElement === last) {
      ev.preventDefault();
      first.focus();
    }
  }

  function handleToggle(idOrToken, triggerEl) {
    const catalog = getCatalog();
    const entry = lookupEntry(catalog, idOrToken);
    if (!entry) return;
    const lang = getLang();
    const name = localizeRecordTitle(entry.item, lang);

    if (selection.ids.includes(entry.id)) {
      const res = removeFromSelection(selection, entry.id);
      if (res.ok) {
        selection = res.state;
        persistState();
        renderBar();
        syncButtons();
        if (drawerOpen) {
          if (selection.ids.length < MIN_ITEMS) {
            renderDrawerContent();
          } else {
            renderDrawerContent();
          }
        }
        announce(`${translate("cmpAnnounceRemoved")}: ${name}`);
      }
      return;
    }

    const res = addToSelection(selection, catalog, idOrToken);
    if (!res.ok) {
      const msg = res.error === "max"
        ? translate("cmpMaxError")
        : res.error === "type_mismatch"
          ? translate("cmpTypeError")
          : res.error === "duplicate"
            ? translate("cmpDuplicateError")
            : translate("cmpNotVerified");
      showBarAlert(msg);
      return;
    }

    selection = res.state;
    persistState();
    renderBar();
    syncButtons();
    announce(`${translate("cmpAnnounceAdded")}: ${name} (${selection.ids.length}/${MAX_ITEMS})`);
    if (triggerEl && typeof triggerEl.focus === "function" && drawerOpen) {
      renderDrawerContent();
    }
  }

  async function copyShareLink() {
    persistState();
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      announce(translate("cmpLinkCopied"));
      const btn = document.querySelector("[data-cmp-copy-link]");
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = `✓ ${translate("cmpLinkCopied")}`;
        window.setTimeout(() => { btn.textContent = prev; }, 2200);
      }
    } catch {
      // Clipboard API unavailable
    }
  }

  function init() {
    if (runtimeInitialized || typeof document === "undefined") return;
    runtimeInitialized = true;

    const catalog = getCatalog();
    const fromUrl = parseCompareParam(window.location.search || window.location.hash, catalog);
    const fromSession = !fromUrl.ids.length ? readSessionState(catalog) : null;
    if (fromUrl.ids.length) {
      selection = { type: fromUrl.type, ids: fromUrl.ids };
    } else if (fromSession && fromSession.ids.length) {
      selection = { type: fromSession.type, ids: fromSession.ids };
    }

    ensureShell();
    renderBar();
    syncButtons();

    document.addEventListener("click", (ev) => {
      const target = ev.target;
      if (!(target instanceof Element)) return;

      const toggleBtn = target.closest("[data-cmp-toggle]");
      if (toggleBtn) {
        ev.preventDefault();
        handleToggle(toggleBtn.getAttribute("data-cmp-toggle"), toggleBtn);
        return;
      }

      const removeBtn = target.closest("[data-cmp-remove]");
      if (removeBtn) {
        ev.preventDefault();
        const id = removeBtn.getAttribute("data-cmp-remove");
        const entry = catalog.byId.get(id) || getCatalog().byId.get(id);
        const name = entry ? localizeRecordTitle(entry.item, getLang()) : id;
        const res = removeFromSelection(selection, id);
        if (res.ok) {
          selection = res.state;
          persistState();
          renderBar();
          syncButtons();
          if (drawerOpen) {
            if (selection.ids.length === 0) closeDrawer();
            else renderDrawerContent();
          }
          announce(`${translate("cmpAnnounceRemoved")}: ${name}`);
        }
        return;
      }

      if (target.closest("[data-cmp-clear]")) {
        ev.preventDefault();
        selection = clearSelection();
        persistState();
        renderBar();
        syncButtons();
        if (drawerOpen) closeDrawer();
        announce(translate("cmpAnnounceCleared"));
        return;
      }

      const openBtn = target.closest("[data-cmp-open]");
      if (openBtn) {
        ev.preventDefault();
        openDrawer(openBtn);
        return;
      }

      if (target.closest("[data-cmp-close]")) {
        ev.preventDefault();
        closeDrawer();
        return;
      }

      if (target.closest("[data-cmp-copy-link]")) {
        ev.preventDefault();
        copyShareLink();
      }
    });

    document.addEventListener("change", (ev) => {
      const target = ev.target;
      if (target && target.id === "cmpDiffToggle") {
        highlightDiff = Boolean(target.checked);
        const wrap = document.getElementById("cmpTableWrap");
        if (wrap) {
          wrap.classList.toggle("cmp-highlight-on", highlightDiff);
          wrap.classList.toggle("cmp-highlight-off", !highlightDiff);
        }
      }
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && drawerOpen) {
        ev.preventDefault();
        closeDrawer();
        return;
      }
      trapFocus(ev);
    });

    // Re-sync button states when pages dynamically re-render (e.g., search, filters, tabs)
    let syncQueued = false;
    if (typeof MutationObserver !== "undefined") {
      const observer = new MutationObserver(() => {
        if (syncQueued) return;
        syncQueued = true;
        window.requestAnimationFrame(() => {
          syncQueued = false;
          syncButtons();
        });
      });
      observer.observe(document.body, { childList: true, subtree: true });
      const langObserver = new MutationObserver(() => {
        renderBar();
        syncButtons();
        if (drawerOpen) renderDrawerContent();
      });
      langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
    }

    // Open automatically if a valid 2–4 item compare link is opened directly
    if (fromUrl.ids.length >= MIN_ITEMS && canOpenComparison(selection)) {
      window.setTimeout(() => openDrawer(null), 60);
    }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }

  return {
    MIN_ITEMS,
    MAX_ITEMS,
    STORAGE_KEY,
    VALID_TYPES,
    resolveCatalog,
    createSelectionState,
    addToSelection,
    removeFromSelection,
    clearSelection,
    canOpenComparison,
    parseCompareParam,
    serializeCompareParam,
    normalizeValue,
    classifyDeviceFieldGroup,
    buildComparisonModel,
    getState: () => createSelectionState(selection),
    syncButtons,
    renderBar,
    openDrawer,
    closeDrawer
  };
});
