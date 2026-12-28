import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

export const SUPPORTED_LOCALES = ["ar", "en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
const OVERLAY_LOCALES = new Set(SUPPORTED_LOCALES.filter(l => l !== "ar"));
const ARABIC_RE = /[\u0600-\u06FF]/;
const SAFE_ID_RE = /^[a-z0-9][a-z0-9._-]{0,119}$/i;

const SITE_COPY = {
  ar: {
    brandSub: "مركز المعرفة",
    title: "اكتشف المعرفة، وافهم العالم من حولك.",
    summary: "مركز معرفي متعدد اللغات يجمع التعريفات والشركات والأجهزة والبرامج والتقنيات.",
    footer: "تصفّح المعرفة الموثقة",
    typeLabels: { definition: "تعريف", company: "شركة", device: "جهاز", brand: "علامة تجارية", product: "منتج", topic: "موضوع", record: "سجل معرفي" }
  },
  en: {
    brandSub: "KNOWLEDGE HUB",
    title: "Discover the knowledge.",
    summary: "Multilingual reference hub for definitions, companies, devices, software and technology.",
    footer: "Explore verified knowledge",
    typeLabels: { definition: "DEFINITION", company: "COMPANY", device: "DEVICE", brand: "BRAND", product: "PRODUCT", topic: "TOPIC", record: "ENTRY" }
  },
  es: {
    brandSub: "CENTRO DE CONOCIMIENTO",
    title: "Descubre el conocimiento.",
    summary: "Centro multilingüe de definiciones, empresas, dispositivos, software y tecnología.",
    footer: "Explorar conocimiento verificado",
    typeLabels: { definition: "DEFINICIÓN", company: "EMPRESA", device: "DISPOSITIVO", brand: "MARCA", product: "PRODUCTO", topic: "TEMA", record: "FICHA" }
  },
  fr: {
    brandSub: "CENTRE DE CONNAISSANCES",
    title: "Découvrez la connaissance.",
    summary: "Référentiel multilingue de définitions, entreprises, appareils, logiciels et technologies.",
    footer: "Explorer le savoir vérifié",
    typeLabels: { definition: "DÉFINITION", company: "ENTREPRISE", device: "APPAREIL", brand: "MARQUE", product: "PRODUIT", topic: "SUJET", record: "FICHE" }
  },
  de: {
    brandSub: "WISSENSDATENBANK",
    title: "Wissen entdecken.",
    summary: "Mehrsprachiges Wissenszentrum für Definitionen, Unternehmen, Geräte, Software und Technik.",
    footer: "Geprüftes Wissen entdecken",
    typeLabels: { definition: "DEFINITION", company: "UNTERNEHMEN", device: "GERÄT", brand: "MARKE", product: "PRODUKT", topic: "THEMA", record: "EINTRAG" }
  },
  it: {
    brandSub: "CENTRO CONOSCENZE",
    title: "Scopri la conoscenza.",
    summary: "Hub multilingue per definizioni, aziende, dispositivi, software e tecnologia.",
    footer: "Esplora la conoscenza verificata",
    typeLabels: { definition: "DEFINIZIONE", company: "AZIENDA", device: "DISPOSITIVO", brand: "MARCHIO", product: "PRODOTTO", topic: "ARGOMENTO", record: "SCHEDA" }
  },
  pt: {
    brandSub: "CENTRO DE CONHECIMENTO",
    title: "Descubra o conhecimento.",
    summary: "Plataforma multilingue de definições, empresas, dispositivos, software e tecnologia.",
    footer: "Explorar conhecimento verificado",
    typeLabels: { definition: "DEFINIÇÃO", company: "EMPRESA", device: "DISPOSITIVO", brand: "MARCA", product: "PRODUTO", topic: "TEMA", record: "REGISTO" }
  },
  ru: {
    brandSub: "ЦЕНТР ЗНАНИЙ",
    title: "Открывайте знания.",
    summary: "Многоязычная база знаний об определениях, компаниях, устройствах и технологиях.",
    footer: "Изучить проверенные данные",
    typeLabels: { definition: "ОПРЕДЕЛЕНИЕ", company: "КОМПАНИЯ", device: "УСТРОЙСТВО", brand: "БРЕНД", product: "ПРОДУКТ", topic: "ТЕМА", record: "ЗАПИСЬ" }
  },
  zh: {
    brandSub: "知识中心",
    title: "探索知识，理解世界。",
    summary: "涵盖定义、公司、设备、软件与技术的多语言知识参考平台。",
    footer: "探索经过验证的知识",
    typeLabels: { definition: "定义", company: "公司", device: "设备", brand: "品牌", product: "产品", topic: "主题", record: "条目" }
  },
  ja: {
    brandSub: "知識ハブ",
    title: "知識を発見し、世界を理解する。",
    summary: "定義、企業、デバイス、ソフトウェア、技術を集めた多言語知識プラットフォーム。",
    footer: "検証済みの知識を見る",
    typeLabels: { definition: "定義", company: "企業", device: "デバイス", brand: "ブランド", product: "製品", topic: "トピック", record: "項目" }
  },
  ko: {
    brandSub: "지식 허브",
    title: "지식을 발견하고 세상을 이해하세요.",
    summary: "정의, 기업, 기기, 소프트웨어, 기술을 아우르는 다국어 지식 플랫폼입니다.",
    footer: "검증된 지식 탐색",
    typeLabels: { definition: "정의", company: "기업", device: "기기", brand: "브랜드", product: "제품", topic: "주제", record: "항목" }
  },
  hi: {
    brandSub: "ज्ञान केंद्र",
    title: "ज्ञान खोजें, दुनिया को समझें।",
    summary: "परिभाषाओं, कंपनियों, उपकरणों, सॉफ़्टवेयर और तकनीक के लिए बहुभाषी ज्ञान मंच।",
    footer: "सत्यापित ज्ञान देखें",
    typeLabels: { definition: "परिभाषा", company: "कंपनी", device: "उपकरण", brand: "ब्रांड", product: "उत्पाद", topic: "विषय", record: "प्रविष्टि" }
  },
  bn: {
    brandSub: "জ্ঞান কেন্দ্র",
    title: "জ্ঞান আবিষ্কার করুন, বিশ্বকে বুঝুন।",
    summary: "সংজ্ঞা, কোম্পানি, ডিভাইস, সফটওয়্যার ও প্রযুক্তির বহুভাষিক জ্ঞান কেন্দ্র।",
    footer: "যাচাইকৃত জ্ঞান দেখুন",
    typeLabels: { definition: "সংজ্ঞা", company: "কোম্পানি", device: "ডিভাইস", brand: "ব্র্যান্ড", product: "পণ্য", topic: "বিষয়", record: "এন্ট্রি" }
  },
  tr: {
    brandSub: "BİLGİ MERKEZİ",
    title: "Bilgiyi keşfedin, dünyayı anlayın.",
    summary: "Tanımlar, şirketler, cihazlar, yazılımlar ve teknolojiler için çok dilli bilgi merkezi.",
    footer: "Doğrulanmış bilgiyi keşfet",
    typeLabels: { definition: "TANIM", company: "ŞİRKET", device: "CİHAZ", brand: "MARKA", product: "ÜRÜN", topic: "KONU", record: "KAYIT" }
  },
  id: {
    brandSub: "PUSAT PENGETAHUAN",
    title: "Jelajahi pengetahuan, pahami dunia.",
    summary: "Pusat pengetahuan multibahasa untuk definisi, perusahaan, perangkat, perangkat lunak, dan teknologi.",
    footer: "Jelajahi pengetahuan terverifikasi",
    typeLabels: { definition: "DEFINISI", company: "PERUSAHAAN", device: "PERANGKAT", brand: "MEREK", product: "PRODUK", topic: "TOPIK", record: "CATATAN" }
  },
  ur: {
    brandSub: "علمی مرکز",
    title: "علم دریافت کریں، دنیا کو سمجھیں۔",
    summary: "تعریفات، کمپنیوں، آلات، سافٹ ویئر اور ٹیکنالوجی کا کثیر لسانی علمی مرکز۔",
    footer: "مصدقہ علم دریافت کریں",
    typeLabels: { definition: "تعریف", company: "کمپنی", device: "آلہ", brand: "برانڈ", product: "پروڈکٹ", topic: "موضوع", record: "ریکارڈ" }
  }
};

export function escapeXml(value) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function wrapText(text, maxChars, maxLines) {
  const cleaned = String(text ?? "").replace(/\s+/g, " ").trim();
  if (!cleaned) return [];
  const hasSpaces = cleaned.includes(" ");
  const units = hasSpaces ? cleaned.split(" ") : Array.from(cleaned);
  const joiner = hasSpaces ? " " : "";
  const lines = [];
  let current = "";
  let truncated = false;

  for (let i = 0; i < units.length; i += 1) {
    const unit = units[i];
    const candidate = current ? `${current}${joiner}${unit}` : unit;
    if (Array.from(candidate).length <= maxChars) {
      current = candidate;
      continue;
    }
    if (current) {
      lines.push(current);
      if (lines.length >= maxLines) {
        truncated = true;
        break;
      }
      current = unit;
    } else {
      lines.push(Array.from(unit).slice(0, Math.max(1, maxChars - 1)).join("") + "…");
      if (lines.length >= maxLines) {
        truncated = true;
        break;
      }
      current = "";
    }
  }
  if (!truncated && current && lines.length < maxLines) {
    lines.push(current);
  } else if (truncated && lines.length) {
    const last = lines[lines.length - 1];
    if (!last.endsWith("…")) {
      lines[lines.length - 1] = Array.from(last).slice(0, Math.max(1, maxChars - 1)).join("").trimEnd() + "…";
    }
  } else if (current && lines.length >= maxLines) {
    const last = lines[lines.length - 1];
    if (!last.endsWith("…")) {
      lines[lines.length - 1] = Array.from(last).slice(0, Math.max(1, maxChars - 1)).join("").trimEnd() + "…";
    }
  }
  return lines;
}

function sanitizeForLocale(text, lang) {
  const str = String(text ?? "").trim();
  if (!str) return "";
  if (lang !== "ar" && lang !== "ur" && ARABIC_RE.test(str)) return "";
  return str;
}

function fontFamilyFor(lang) {
  if (lang === "ar" || lang === "ur") return "'Noto Sans Arabic','Cairo','Segoe UI',Arial,sans-serif";
  if (lang === "ja") return "'Noto Sans JP','Hiragino Sans','Meiryo',Arial,sans-serif";
  if (lang === "ko") return "'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',Arial,sans-serif";
  if (lang === "zh") return "'Noto Sans SC','Microsoft YaHei','PingFang SC',Arial,sans-serif";
  if (lang === "hi") return "'Noto Sans Devanagari','Nirmala UI',Arial,sans-serif";
  if (lang === "bn") return "'Noto Sans Bengali','Vrinda',Arial,sans-serif";
  return "'Inter','Segoe UI',system-ui,-apple-system,Arial,sans-serif";
}

function normalizeLocale(raw) {
  const code = String(raw || "ar").toLowerCase().split("-")[0];
  return SUPPORTED_LOCALES.includes(code) ? code : "ar";
}

function safeId(raw) {
  const id = String(raw || "").trim();
  return SAFE_ID_RE.test(id) ? id : "";
}

export function createOgImageStore(projectRoot) {
  const cache = {
    records: null,
    topics: null,
    overlays: new Map()
  };

  function loadRecordsMap() {
    if (cache.records) return cache.records;
    const map = new Map();
    const jsonPath = path.join(projectRoot, "server", "private", "records-data.json");
    try {
      const parsed = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
      const list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.records) ? parsed.records : []);
      for (const item of list) {
        if (item && item.id) map.set(String(item.id), item);
      }
    } catch { /* graceful fallback */ }
    cache.records = map;
    return map;
  }

  function loadTopicsMap() {
    if (cache.topics) return cache.topics;
    const map = new Map();
    const taxPath = path.join(projectRoot, "src", "taxonomy.js");
    try {
      const code = fs.readFileSync(taxPath, "utf8");
      const sandbox = { window: {} };
      vm.runInNewContext(code, sandbox, { timeout: 1000 });
      const list = sandbox.window?.FUNCTIVO_TAXONOMY?.topics || [];
      for (const item of list) {
        if (item && item.id) map.set(String(item.id), item);
      }
    } catch { /* graceful fallback */ }
    cache.topics = map;
    return map;
  }

  function loadOverlay(kind, lang) {
    if (!OVERLAY_LOCALES.has(lang)) return null;
    const key = `${kind}:${lang}`;
    if (cache.overlays.has(key)) return cache.overlays.get(key);
    const filename = kind === "taxonomy" ? `taxonomy-${lang}.js` : `records-${lang}.js`;
    const filePath = path.join(projectRoot, "src", filename);
    let byId = null;
    try {
      const code = fs.readFileSync(filePath, "utf8");
      const sandbox = { window: {} };
      vm.runInNewContext(code, sandbox, { timeout: 1500 });
      const globalKey = kind === "taxonomy" ? `FUNCTIVO_TAXONOMY_${lang.toUpperCase()}` : `FUNCTIVO_RECORDS_${lang.toUpperCase()}`;
      byId = sandbox.window?.[globalKey]?.byId || null;
    } catch {
      byId = null;
    }
    cache.overlays.set(key, byId);
    return byId;
  }

  function resolveMeta({ id, kind, type, lang }) {
    const locale = normalizeLocale(lang);
    const site = SITE_COPY[locale] || SITE_COPY.en;
    const cleanId = safeId(id);

    if (cleanId && kind === "topic") {
      const topic = loadTopicsMap().get(cleanId);
      if (topic) {
        const overlay = loadOverlay("taxonomy", locale)?.[cleanId] || null;
        const title = locale === "ar"
          ? (topic.title || topic.titleEn || site.title)
          : (sanitizeForLocale(overlay?.title, locale) || sanitizeForLocale(topic.titleEn, locale) || site.title);
        const summary = locale === "ar"
          ? (topic.summary || topic.summaryEn || site.summary)
          : (sanitizeForLocale(overlay?.summary, locale) || sanitizeForLocale(topic.summaryEn, locale) || site.summary);
        return {
          locale,
          kicker: `${site.typeLabels.topic} · ${locale.toUpperCase()}`,
          title,
          summary,
          footer: site.footer,
          brandSub: site.brandSub
        };
      }
    }

    if (cleanId) {
      const record = loadRecordsMap().get(cleanId);
      if (record && (!type || !record.type || record.type === type)) {
        const overlay = loadOverlay("records", locale)?.[cleanId] || null;
        const title = locale === "ar"
          ? (record.title || record.titleEn || site.title)
          : (sanitizeForLocale(overlay?.title, locale) || sanitizeForLocale(record.titleEn, locale) || site.title);
        const summary = locale === "ar"
          ? (record.summary || record.summaryEn || site.summary)
          : (sanitizeForLocale(overlay?.summary, locale) || sanitizeForLocale(record.summaryEn, locale) || site.summary);
        const typeKey = String(record.type || "record").toLowerCase();
        const typeLabel = site.typeLabels[typeKey] || site.typeLabels.record;
        return {
          locale,
          kicker: `${typeLabel} · ${locale.toUpperCase()}`,
          title,
          summary,
          footer: site.footer,
          brandSub: site.brandSub
        };
      }
    }

    return {
      locale,
      kicker: `${site.brandSub} · ${locale.toUpperCase()}`,
      title: site.title,
      summary: site.summary,
      footer: site.footer,
      brandSub: site.brandSub
    };
  }

  function renderSvg(params = {}) {
    const meta = resolveMeta(params);
    const isRtl = meta.locale === "ar" || meta.locale === "ur";
    const isCjk = meta.locale === "zh" || meta.locale === "ja" || meta.locale === "ko";
    const fontFamily = fontFamilyFor(meta.locale);

    const titleLines = wrapText(meta.title, isCjk ? 18 : 29, 2);
    const summaryLines = wrapText(meta.summary, isCjk ? 32 : 56, 3);

    const textAnchor = isRtl ? "end" : "start";
    const textX = isRtl ? 1110 : 90;
    const emblemCenterX = isRtl ? 250 : 950;
    const emblemBoxX = emblemCenterX - 80;

    const titleStartY = titleLines.length > 1 ? 268 : 296;
    const titleSize = titleLines.length > 1 ? 52 : 58;
    const titleLineHeight = titleLines.length > 1 ? 66 : 70;
    const summaryStartY = titleStartY + titleLines.length * titleLineHeight + 22;

    const titleSvg = titleLines
      .map((line, idx) => `<text x="${textX}" y="${titleStartY + idx * titleLineHeight}" text-anchor="${textAnchor}" fill="#FFFFFF" font-family="${fontFamily}" font-size="${titleSize}" font-weight="700">${escapeXml(line)}</text>`)
      .join("");
    const summarySvg = summaryLines
      .map((line, idx) => `<text x="${textX}" y="${summaryStartY + idx * 38}" text-anchor="${textAnchor}" fill="#D2CDE3" font-family="${fontFamily}" font-size="27" font-weight="400">${escapeXml(line)}</text>`)
      .join("");

    const dirAttr = isRtl ? ' direction="rtl"' : "";
    const barX = isRtl ? 890 : 90;

    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(meta.title)}"${dirAttr}>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0A0A0D"/>
      <stop offset="56%" stop-color="#171329"/>
      <stop offset="100%" stop-color="#3C2484"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8B6CE8" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#5F40B3" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#60A5FA"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <ellipse cx="${emblemCenterX}" cy="315" rx="330" ry="270" fill="url(#glow)"/>
  <g fill="none" stroke="#A78BFA">
    <circle cx="${emblemCenterX}" cy="315" r="168" stroke-opacity="0.28" stroke-width="2"/>
    <circle cx="${emblemCenterX}" cy="315" r="126" stroke-opacity="0.45" stroke-dasharray="6 10" stroke-width="2"/>
    <line x1="${emblemCenterX}" y1="120" x2="${emblemCenterX}" y2="510" stroke-opacity="0.16" stroke-width="1.5"/>
    <line x1="${emblemCenterX - 195}" y1="315" x2="${emblemCenterX + 195}" y2="315" stroke-opacity="0.16" stroke-width="1.5"/>
  </g>
  <rect x="${emblemBoxX}" y="235" width="160" height="160" rx="40" fill="#5F40B3" stroke="#C4B5FD" stroke-opacity="0.35" stroke-width="2"/>
  <text x="${emblemCenterX}" y="346" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="96" font-weight="700">F</text>
  <rect x="${barX}" y="116" width="220" height="4" rx="2" fill="url(#accent)"/>
  <text x="${textX}" y="164" text-anchor="${textAnchor}" fill="#C4B5FD" font-family="${fontFamily}" font-size="22" font-weight="700" letter-spacing="3">${escapeXml(meta.kicker)}</text>
  ${titleSvg}
  ${summarySvg}
  <line x1="90" y1="538" x2="1110" y2="538" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1.5"/>
  <text x="${textX}" y="582" text-anchor="${textAnchor}" fill="#E6E1F4" font-family="${fontFamily}" font-size="22" font-weight="700">FUNCTIVO · ${escapeXml(meta.brandSub)}</text>
  <text x="${isRtl ? 90 : 1110}" y="582" text-anchor="${isRtl ? "start" : "end"}" fill="#B6A6F4" font-family="${fontFamily}" font-size="20" font-weight="500">${escapeXml(meta.footer)}</text>
</svg>`;
  }

  return { renderSvg, resolveMeta };
}
