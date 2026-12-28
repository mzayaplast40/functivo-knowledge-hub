/* Functivo Knowledge Hub — Phase 4:
   1. Wikipedia-style hover/focus preview cards on record & topic links
   2. Homepage "Knowledge of the Day" + "Random record" discovery strip
   3. Homepage Ctrl+K / ⌘K search shortcut hint */
(() => {
  const SUPPORTED_LOCALES = ["ar", "en", "es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
  const TAXONOMY_OVERLAY_LOCALES = ["es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
  const OVERLAY_LOCALES = SUPPORTED_LOCALES.filter(l => l !== "ar");
  const LANG_KEY = "functivo-knowledge-hub:language-v1";
  const ARABIC_RE = /[\u0600-\u06FF]/;

  const COPY = Object.freeze({
    ar: {
      dailyKicker: "معرفة اليوم",
      readNow: "اقرأ السجل",
      randomLabel: "سجل عشوائي",
      randomTitle: "افتح سجلًا معرفيًا عشوائيًا",
      openEntry: "فتح الصفحة",
      previewAria: "معاينة سريعة للبطاقة المعرفية",
      typeTopic: "موضوع",
      typeDefinition: "تعريف",
      typeCompany: "شركة",
      typeDevice: "جهاز",
      typeBrand: "علامة تجارية",
      typeProduct: "منتج",
      typeRecord: "سجل معرفي",
      searchHintTitle: "افتح البحث الشامل"
    },
    en: {
      dailyKicker: "Knowledge of the Day",
      readNow: "Read entry",
      randomLabel: "Random entry",
      randomTitle: "Open a random knowledge entry",
      openEntry: "Open page",
      previewAria: "Quick preview of knowledge entry",
      typeTopic: "Topic",
      typeDefinition: "Definition",
      typeCompany: "Company",
      typeDevice: "Device",
      typeBrand: "Brand",
      typeProduct: "Product",
      typeRecord: "Record",
      searchHintTitle: "Open global search"
    },
    es: {
      dailyKicker: "Conocimiento del día",
      readNow: "Leer ficha",
      randomLabel: "Ficha aleatoria",
      randomTitle: "Abrir una ficha de conocimiento aleatoria",
      openEntry: "Abrir página",
      previewAria: "Vista previa rápida de la ficha",
      typeTopic: "Tema",
      typeDefinition: "Definición",
      typeCompany: "Empresa",
      typeDevice: "Dispositivo",
      typeBrand: "Marca",
      typeProduct: "Producto",
      typeRecord: "Ficha",
      searchHintTitle: "Abrir búsqueda global"
    },
    fr: {
      dailyKicker: "Savoir du jour",
      readNow: "Lire la fiche",
      randomLabel: "Fiche aléatoire",
      randomTitle: "Ouvrir une fiche de connaissance aléatoire",
      openEntry: "Ouvrir la page",
      previewAria: "Aperçu rapide de la fiche",
      typeTopic: "Sujet",
      typeDefinition: "Définition",
      typeCompany: "Entreprise",
      typeDevice: "Appareil",
      typeBrand: "Marque",
      typeProduct: "Produit",
      typeRecord: "Fiche",
      searchHintTitle: "Ouvrir la recherche globale"
    },
    de: {
      dailyKicker: "Wissen des Tages",
      readNow: "Eintrag lesen",
      randomLabel: "Zufälliger Eintrag",
      randomTitle: "Einen zufälligen Wissenseintrag öffnen",
      openEntry: "Seite öffnen",
      previewAria: "Schnellvorschau des Wissenseintrags",
      typeTopic: "Thema",
      typeDefinition: "Definition",
      typeCompany: "Unternehmen",
      typeDevice: "Gerät",
      typeBrand: "Marke",
      typeProduct: "Produkt",
      typeRecord: "Eintrag",
      searchHintTitle: "Globale Suche öffnen"
    },
    it: {
      dailyKicker: "Conoscenza del giorno",
      readNow: "Leggi scheda",
      randomLabel: "Scheda casuale",
      randomTitle: "Apri una scheda di conoscenza casuale",
      openEntry: "Apri pagina",
      previewAria: "Anteprima rapida della scheda",
      typeTopic: "Argomento",
      typeDefinition: "Definizione",
      typeCompany: "Azienda",
      typeDevice: "Dispositivo",
      typeBrand: "Marchio",
      typeProduct: "Prodotto",
      typeRecord: "Scheda",
      searchHintTitle: "Apri ricerca globale"
    },
    pt: {
      dailyKicker: "Conhecimento do dia",
      readNow: "Ler ficha",
      randomLabel: "Ficha aleatória",
      randomTitle: "Abrir uma ficha de conhecimento aleatória",
      openEntry: "Abrir página",
      previewAria: "Pré-visualização rápida da ficha",
      typeTopic: "Tema",
      typeDefinition: "Definição",
      typeCompany: "Empresa",
      typeDevice: "Dispositivo",
      typeBrand: "Marca",
      typeProduct: "Produto",
      typeRecord: "Registo",
      searchHintTitle: "Abrir pesquisa global"
    },
    ru: {
      dailyKicker: "Знание дня",
      readNow: "Читать запись",
      randomLabel: "Случайная запись",
      randomTitle: "Открыть случайную запись из базы знаний",
      openEntry: "Открыть страницу",
      previewAria: "Быстрый просмотр записи",
      typeTopic: "Тема",
      typeDefinition: "Определение",
      typeCompany: "Компания",
      typeDevice: "Устройство",
      typeBrand: "Бренд",
      typeProduct: "Продукт",
      typeRecord: "Запись",
      searchHintTitle: "Открыть глобальный поиск"
    },
    zh: {
      dailyKicker: "每日知识",
      readNow: "阅读条目",
      randomLabel: "随机探索",
      randomTitle: "随机打开一条知识记录",
      openEntry: "打开页面",
      previewAria: "知识条目快速预览",
      typeTopic: "主题",
      typeDefinition: "定义",
      typeCompany: "公司",
      typeDevice: "设备",
      typeBrand: "品牌",
      typeProduct: "产品",
      typeRecord: "条目",
      searchHintTitle: "打开全局搜索"
    },
    ja: {
      dailyKicker: "今日の知識",
      readNow: "項目を読む",
      randomLabel: "ランダム項目",
      randomTitle: "ランダムな知識項目を開く",
      openEntry: "ページを開く",
      previewAria: "知識項目のクイックプレビュー",
      typeTopic: "トピック",
      typeDefinition: "定義",
      typeCompany: "企業",
      typeDevice: "デバイス",
      typeBrand: "ブランド",
      typeProduct: "製品",
      typeRecord: "項目",
      searchHintTitle: "全体検索を開く"
    },
    ko: {
      dailyKicker: "오늘의 지식",
      readNow: "항목 읽기",
      randomLabel: "무작위 항목",
      randomTitle: "무작위 지식 항목 열기",
      openEntry: "페이지 열기",
      previewAria: "지식 항목 빠른 미리보기",
      typeTopic: "주제",
      typeDefinition: "정의",
      typeCompany: "기업",
      typeDevice: "기기",
      typeBrand: "브랜드",
      typeProduct: "제품",
      typeRecord: "항목",
      searchHintTitle: "통합 검색 열기"
    },
    hi: {
      dailyKicker: "आज का ज्ञान",
      readNow: "प्रविष्टि पढ़ें",
      randomLabel: "यादृच्छिक प्रविष्टि",
      randomTitle: "एक यादृच्छिक ज्ञान प्रविष्टि खोलें",
      openEntry: "पृष्ठ खोलें",
      previewAria: "ज्ञान प्रविष्टि का त्वरित पूर्वावलोकन",
      typeTopic: "विषय",
      typeDefinition: "परिभाषा",
      typeCompany: "कंपनी",
      typeDevice: "उपकरण",
      typeBrand: "ब्रांड",
      typeProduct: "उत्पाद",
      typeRecord: "प्रविष्टि",
      searchHintTitle: "वैश्विक खोज खोलें"
    },
    bn: {
      dailyKicker: "আজকের জ্ঞান",
      readNow: "এন্ট্রি পড়ুন",
      randomLabel: "এলোমেলো এন্ট্রি",
      randomTitle: "একটি এলোমেলো জ্ঞান এন্ট্রি খুলুন",
      openEntry: "পৃষ্ঠা খুলুন",
      previewAria: "জ্ঞান এন্ট্রির দ্রুত প্রিভিউ",
      typeTopic: "বিষয়",
      typeDefinition: "সংজ্ঞা",
      typeCompany: "কোম্পানি",
      typeDevice: "ডিভাইস",
      typeBrand: "ব্র্যান্ড",
      typeProduct: "পণ্য",
      typeRecord: "এন্ট্রি",
      searchHintTitle: "সম্পূর্ণ অনুসন্ধান খুলুন"
    },
    tr: {
      dailyKicker: "Günün Bilgisi",
      readNow: "Kaydı oku",
      randomLabel: "Rastgele kayıt",
      randomTitle: "Rastgele bir bilgi kaydı aç",
      openEntry: "Sayfayı aç",
      previewAria: "Bilgi kaydı hızlı önizlemesi",
      typeTopic: "Konu",
      typeDefinition: "Tanım",
      typeCompany: "Şirket",
      typeDevice: "Cihaz",
      typeBrand: "Marka",
      typeProduct: "Ürün",
      typeRecord: "Kayıt",
      searchHintTitle: "Genel aramayı aç"
    },
    id: {
      dailyKicker: "Pengetahuan Hari Ini",
      readNow: "Baca catatan",
      randomLabel: "Catatan acak",
      randomTitle: "Buka catatan pengetahuan acak",
      openEntry: "Buka halaman",
      previewAria: "Pratinjau cepat catatan pengetahuan",
      typeTopic: "Topik",
      typeDefinition: "Definisi",
      typeCompany: "Perusahaan",
      typeDevice: "Perangkat",
      typeBrand: "Merek",
      typeProduct: "Produk",
      typeRecord: "Catatan",
      searchHintTitle: "Buka pencarian global"
    },
    ur: {
      dailyKicker: "آج کا علم",
      readNow: "ریکارڈ پڑھیں",
      randomLabel: "بے ترتیب ریکارڈ",
      randomTitle: "ایک بے ترتیب علمی ریکارڈ کھولیں",
      openEntry: "صفحہ کھولیں",
      previewAria: "علمی ریکارڈ کا فوری پیش نظارہ",
      typeTopic: "موضوع",
      typeDefinition: "تعریف",
      typeCompany: "کمپنی",
      typeDevice: "ڈیوائس",
      typeBrand: "برانڈ",
      typeProduct: "مصنوع",
      typeRecord: "ریکارڈ",
      searchHintTitle: "عالمی تلاش کھولیں"
    }
  });

  function activeLanguage() {
    const htmlLang = (document.documentElement?.lang || "").toLowerCase().split("-")[0];
    if (SUPPORTED_LOCALES.includes(htmlLang)) return htmlLang;
    try {
      const fromUrl = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
      if (SUPPORTED_LOCALES.includes(fromUrl)) return fromUrl;
    } catch { /* ignore */ }
    try {
      const stored = (window.localStorage?.getItem(LANG_KEY) || "").toLowerCase();
      if (SUPPORTED_LOCALES.includes(stored)) return stored;
    } catch { /* ignore */ }
    return "ar";
  }

  function copyFor(lang) {
    return COPY[lang] || COPY.en;
  }

  function getShortcutLabel() {
    try {
      const platform = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "";
      return /(Mac|iPhone|iPad|iPod)/i.test(platform) ? "⌘K" : "Ctrl K";
    } catch {
      return "Ctrl K";
    }
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function utcDateKey(date = new Date()) {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, "0");
    const d = String(date.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function hashString(input) {
    let h = 2166136261;
    const str = String(input || "");
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getPublicRecords() {
    const all = window.FUNCTIVO_RECORDS?.records;
    if (!Array.isArray(all) || !all.length) return [];
    const policy = window.FUNCTIVO_CONTENT_POLICY;
    if (policy && typeof policy.isPublicRecord === "function") {
      return all.filter((item) => {
        try { return Boolean(policy.isPublicRecord(item)); } catch { return false; }
      });
    }
    return all.filter((item) => item && item.id && item.status !== "draft");
  }

  function getCategoryLabel(categoryId, lang) {
    const categories = window.FUNCTIVO_DATA?.categories;
    if (!Array.isArray(categories) || !categoryId) return "";
    const cat = categories.find((entry) => entry && entry.id === categoryId);
    if (!cat) return "";
    if (lang === "ar") return cat.name || cat.en || "";
    if (lang === "en") return cat.en || "";
    if (lang === "id") return cat.nameId || cat.en || "";
    if (lang === "ur") return cat.nameUr || cat.ur || cat.en || "";
    return cat[lang] || cat.en || "";
  }

  function getTypeLabel(type, lang) {
    const t = copyFor(lang);
    switch (String(type || "").toLowerCase()) {
      case "topic": return t.typeTopic;
      case "definition": return t.typeDefinition;
      case "company": return t.typeCompany;
      case "device": return t.typeDevice;
      case "brand": return t.typeBrand;
      case "product": return t.typeProduct;
      default: return t.typeRecord;
    }
  }

  function overlayFor(kind, lang) {
    const allowed = kind === "taxonomy" ? TAXONOMY_OVERLAY_LOCALES : OVERLAY_LOCALES;
    if (!allowed.includes(lang)) return null;
    const upper = lang.toUpperCase();
    const name = kind === "taxonomy" ? `FUNCTIVO_TAXONOMY_${upper}` : `FUNCTIVO_RECORDS_${upper}`;
    return window[name]?.byId || null;
  }

  function sanitizeForLocale(text, lang) {
    const str = String(text ?? "").trim();
    if (!str) return "";
    if (lang !== "ar" && lang !== "ur" && ARABIC_RE.test(str)) return "";
    return str;
  }

  function resolveLocalizedRecord(record, lang) {
    if (!record) return null;
    const locale = SUPPORTED_LOCALES.includes(lang) ? lang : "en";
    const overlay = overlayFor("records", locale)?.[record.id] || null;
    const title = locale === "ar"
      ? (record.title || record.titleEn || record.id)
      : (sanitizeForLocale(overlay?.title, locale) || sanitizeForLocale(record.titleEn, locale) || sanitizeForLocale(record.title, locale) || record.id);
    const summary = locale === "ar"
      ? (record.summary || record.summaryEn || "")
      : (sanitizeForLocale(overlay?.summary, locale) || sanitizeForLocale(record.summaryEn, locale) || "");
    const categoryLabel = sanitizeForLocale(getCategoryLabel(record.category, locale), locale)
      || (locale === "ar" ? getCategoryLabel(record.category, "ar") : "");
    return {
      id: record.id,
      type: record.type || "definition",
      category: record.category || "",
      categoryLabel,
      typeLabel: getTypeLabel(record.type, locale),
      title,
      summary
    };
  }

  function resolveLocalizedTopic(topic, lang) {
    if (!topic) return null;
    const locale = SUPPORTED_LOCALES.includes(lang) ? lang : "en";
    const overlay = overlayFor("taxonomy", locale)?.[topic.id] || null;
    const title = locale === "ar"
      ? (topic.title || topic.titleEn || topic.id)
      : (sanitizeForLocale(overlay?.title, locale) || sanitizeForLocale(topic.titleEn, locale) || topic.id);
    const summary = locale === "ar"
      ? (topic.summary || topic.summaryEn || "")
      : (sanitizeForLocale(overlay?.summary, locale) || sanitizeForLocale(topic.summaryEn, locale) || "");
    const categoryLabel = sanitizeForLocale(getCategoryLabel(topic.category, locale), locale)
      || (locale === "ar" ? getCategoryLabel(topic.category, "ar") : "");
    return {
      id: topic.id,
      type: "topic",
      category: topic.category || "",
      categoryLabel,
      typeLabel: getTypeLabel("topic", locale),
      title,
      summary
    };
  }

  function pickDailyRecord(records, dateStr = utcDateKey()) {
    if (!Array.isArray(records) || !records.length) return null;
    const pool = records.filter((item) => item && item.id && (item.summary || item.summaryEn));
    const list = pool.length ? pool : records.filter((item) => item && item.id);
    if (!list.length) return null;
    const idx = hashString(`functivo-daily:${dateStr}`) % list.length;
    return list[idx];
  }

  function pickRandomRecord(records, excludeId = "") {
    if (!Array.isArray(records) || !records.length) return null;
    const eligible = records.filter((item) => item && item.id && item.id !== excludeId);
    const pool = eligible.length ? eligible : records.filter((item) => item && item.id);
    if (!pool.length) return null;
    const idx = Math.floor(Math.random() * pool.length);
    return pool[idx];
  }

  function buildRecordHref(record, lang) {
    const params = new URLSearchParams();
    if (record.type) params.set("type", record.type);
    params.set("id", record.id);
    params.set("lang", lang);
    return `record.html?${params.toString()}`;
  }

  /* ---------- Lookup maps for fast hover preview resolution ---------- */
  let cachedRecordMap = null;
  let cachedTopicMap = null;

  function findRecordById(id) {
    if (!id) return null;
    const records = window.FUNCTIVO_RECORDS?.records;
    if (!Array.isArray(records)) return null;
    if (!cachedRecordMap || cachedRecordMap.size !== records.length) {
      cachedRecordMap = new Map();
      for (const r of records) {
        if (r && r.id) cachedRecordMap.set(r.id, r);
      }
    }
    return cachedRecordMap.get(id) || null;
  }

  function findTopicById(id) {
    if (!id) return null;
    const topics = window.FUNCTIVO_TAXONOMY?.topics;
    if (!Array.isArray(topics)) return null;
    if (!cachedTopicMap || cachedTopicMap.size !== topics.length) {
      cachedTopicMap = new Map();
      for (const t of topics) {
        if (t && t.id) cachedTopicMap.set(t.id, t);
      }
    }
    return cachedTopicMap.get(id) || null;
  }

  function resolvePreviewFromAnchor(anchor, lang) {
    if (!anchor || anchor.hasAttribute("data-no-preview")) return null;
    if (anchor.closest("#fkhPreviewCard, .fkh-daily-strip, .phase9-search-overlay, .site-footer")) return null;
    const rawHref = anchor.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#")) return null;
    let url;
    try { url = new URL(rawHref, window.location.href); } catch { return null; }
    if (url.origin !== window.location.origin) return null;
    const file = (url.pathname.split("/").pop() || "").toLowerCase();
    const id = url.searchParams.get("id");
    if (!id) return null;
    if (file === "record.html") {
      const record = findRecordById(id);
      if (!record) return null;
      return resolveLocalizedRecord(record, lang);
    }
    if (file === "topic.html") {
      const topic = findTopicById(id);
      if (!topic) return null;
      return resolveLocalizedTopic(topic, lang);
    }
    return null;
  }

  /* ---------- Homepage Daily Discovery Strip ---------- */
  let currentDailyId = "";

  function renderDailyStrip() {
    const trustStrip = document.querySelector(".trust-strip");
    if (!trustStrip) return;
    const records = getPublicRecords();
    if (!records.length) return;
    const lang = activeLanguage();
    const t = copyFor(lang);
    const today = utcDateKey();
    const picked = pickDailyRecord(records, today);
    if (!picked) return;
    const info = resolveLocalizedRecord(picked, lang);
    if (!info) return;
    currentDailyId = picked.id;

    let strip = document.getElementById("fkhDailyStrip");
    if (!strip) {
      strip = document.createElement("section");
      strip.id = "fkhDailyStrip";
      strip.className = "fkh-daily-strip shell";
      trustStrip.after(strip);
    }
    strip.setAttribute("aria-label", t.dailyKicker);

    const href = buildRecordHref(picked, lang);
    const kickerMeta = [info.typeLabel, info.categoryLabel, today].filter(Boolean);
    const arrow = lang === "ar" ? "↙" : "↗";

    strip.innerHTML = `
      <div class="fkh-daily-inner">
        <div class="fkh-daily-body">
          <div class="fkh-daily-kicker">
            <span class="fkh-daily-star" aria-hidden="true">✦</span>
            <span>${escapeHtml(t.dailyKicker)}</span>
            ${kickerMeta.map((part) => `<span class="fkh-daily-sep" aria-hidden="true">·</span><span class="fkh-daily-meta">${escapeHtml(part)}</span>`).join("")}
          </div>
          <a class="fkh-daily-link" href="${escapeHtml(href)}" data-no-preview>
            <strong class="fkh-daily-title">${escapeHtml(info.title)}</strong>
            ${info.summary ? `<p class="fkh-daily-summary">${escapeHtml(info.summary)}</p>` : ""}
          </a>
        </div>
        <div class="fkh-daily-actions">
          <a class="fkh-daily-read" href="${escapeHtml(href)}" data-no-preview>
            <span>${escapeHtml(t.readNow)}</span>
            <span aria-hidden="true">${arrow}</span>
          </a>
          <button type="button" class="fkh-daily-random" id="fkhRandomRecordBtn" title="${escapeHtml(t.randomTitle)}">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 3h5v5"></path>
              <path d="M4 20 21 3"></path>
              <path d="M21 16v5h-5"></path>
              <path d="m15 15 6 6"></path>
              <path d="M4 4l5 5"></path>
            </svg>
            <span>${escapeHtml(t.randomLabel)}</span>
          </button>
        </div>
      </div>
    `;

    const randBtn = strip.querySelector("#fkhRandomRecordBtn");
    if (randBtn) {
      randBtn.addEventListener("click", () => {
        const currentLang = activeLanguage();
        const choice = pickRandomRecord(getPublicRecords(), currentDailyId);
        if (!choice) return;
        window.location.assign(buildRecordHref(choice, currentLang));
      });
    }
  }

  /* ---------- Homepage Search Ctrl+K / ⌘K Hint ---------- */
  function injectSearchShortcutHint() {
    const wrap = document.querySelector(".search-panel .search-input-wrap");
    if (!wrap || wrap.querySelector(".fkh-search-kbd-hint")) return;
    const lang = activeLanguage();
    const t = copyFor(lang);
    const label = getShortcutLabel();
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fkh-search-kbd-hint";
    btn.dir = "ltr";
    btn.textContent = label;
    btn.title = `${t.searchHintTitle} (${label})`;
    btn.setAttribute("aria-label", `${t.searchHintTitle} (${label})`);
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const trigger = document.getElementById("phase9SearchTrigger");
      if (trigger) {
        trigger.click();
        return;
      }
      document.dispatchEvent(new KeyboardEvent("keydown", {
        key: "k",
        ctrlKey: label !== "⌘K",
        metaKey: label === "⌘K",
        bubbles: true,
        cancelable: true
      }));
    });
    wrap.appendChild(btn);
  }

  function updateSearchShortcutHint() {
    const btn = document.querySelector(".fkh-search-kbd-hint");
    if (!btn) return;
    const lang = activeLanguage();
    const t = copyFor(lang);
    const label = getShortcutLabel();
    btn.textContent = label;
    btn.title = `${t.searchHintTitle} (${label})`;
    btn.setAttribute("aria-label", `${t.searchHintTitle} (${label})`);
  }

  /* ---------- Hover / Focus Preview Card Controller ---------- */
  let previewEl = null;
  let showTimer = 0;
  let hideTimer = 0;
  let activeAnchor = null;

  function ensurePreviewCard() {
    if (previewEl) return previewEl;
    const el = document.createElement("aside");
    el.id = "fkhPreviewCard";
    el.className = "fkh-preview-card";
    el.setAttribute("role", "tooltip");
    el.setAttribute("aria-live", "polite");
    el.hidden = true;
    document.body.appendChild(el);
    previewEl = el;
    return el;
  }

  function hidePreview(immediate = false) {
    window.clearTimeout(showTimer);
    showTimer = 0;
    window.clearTimeout(hideTimer);
    hideTimer = 0;
    activeAnchor = null;
    if (!previewEl || previewEl.hidden) return;
    previewEl.classList.remove("is-visible");
    if (immediate) {
      previewEl.hidden = true;
      return;
    }
    hideTimer = window.setTimeout(() => {
      if (previewEl && !activeAnchor) previewEl.hidden = true;
    }, 150);
  }

  function positionPreviewCard(card, anchor) {
    const rect = anchor.getBoundingClientRect();
    const gutter = 12;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isRtl = document.documentElement.dir === "rtl";

    card.style.left = "0px";
    card.style.top = "0px";
    const cardRect = card.getBoundingClientRect();

    let left = isRtl ? rect.right - cardRect.width : rect.left;
    if (left + cardRect.width + gutter > vw) left = vw - cardRect.width - gutter;
    if (left < gutter) left = gutter;

    const spaceBelow = vh - rect.bottom;
    const spaceAbove = rect.top;
    let top;
    if (spaceBelow >= cardRect.height + 14 || spaceBelow >= spaceAbove) {
      top = Math.min(vh - cardRect.height - gutter, rect.bottom + 10);
    } else {
      top = Math.max(gutter, rect.top - cardRect.height - 10);
    }
    if (top < gutter) top = gutter;

    card.style.left = `${Math.round(left)}px`;
    card.style.top = `${Math.round(top)}px`;
  }

  function showPreviewFor(anchor) {
    if (window.matchMedia && (window.matchMedia("(hover: none)").matches || window.matchMedia("(max-width: 860px)").matches)) {
      return;
    }
    const lang = activeLanguage();
    const info = resolvePreviewFromAnchor(anchor, lang);
    if (!info || !info.title) return;

    const t = copyFor(lang);
    const arrow = lang === "ar" ? "↙" : "↗";
    const card = ensurePreviewCard();
    card.dir = lang === "ar" ? "rtl" : "ltr";
    card.setAttribute("aria-label", t.previewAria);
    card.innerHTML = `
      <div class="fkh-preview-kicker">
        <span>${escapeHtml(info.typeLabel)}</span>
        ${info.categoryLabel ? `<span class="fkh-preview-kicker-dot" aria-hidden="true">·</span><span>${escapeHtml(info.categoryLabel)}</span>` : ""}
      </div>
      <div class="fkh-preview-title">${escapeHtml(info.title)}</div>
      ${info.summary ? `<p class="fkh-preview-summary">${escapeHtml(info.summary)}</p>` : ""}
      <div class="fkh-preview-foot">
        <span>${escapeHtml(t.openEntry)}</span>
        <span class="fkh-preview-foot-arrow" aria-hidden="true">${arrow}</span>
      </div>
    `;

    activeAnchor = anchor;
    window.clearTimeout(hideTimer);
    hideTimer = 0;
    card.hidden = false;
    positionPreviewCard(card, anchor);
    window.requestAnimationFrame(() => {
      if (activeAnchor === anchor && previewEl) {
        previewEl.classList.add("is-visible");
      }
    });
  }

  function bindPreviewListeners() {
    document.addEventListener("pointerover", (event) => {
      if (event.pointerType === "touch") return;
      const anchor = event.target?.closest?.('a[href*="record.html"], a[href*="topic.html"]');
      if (!anchor) return;
      if (anchor === activeAnchor) return;
      window.clearTimeout(showTimer);
      showTimer = window.setTimeout(() => showPreviewFor(anchor), 180);
    }, true);

    document.addEventListener("pointerout", (event) => {
      if (!activeAnchor) {
        const maybe = event.target?.closest?.('a[href*="record.html"], a[href*="topic.html"]');
        if (maybe) {
          window.clearTimeout(showTimer);
          showTimer = 0;
        }
        return;
      }
      const leaving = event.target?.closest?.('a[href*="record.html"], a[href*="topic.html"]');
      if (!leaving || leaving !== activeAnchor) return;
      const related = event.relatedTarget;
      if (related && leaving.contains(related)) return;
      hidePreview(false);
    }, true);

    document.addEventListener("focusin", (event) => {
      const anchor = event.target?.closest?.('a[href*="record.html"], a[href*="topic.html"]');
      if (!anchor) return;
      try {
        if (!anchor.matches(":focus-visible")) return;
      } catch { /* ignore */ }
      window.clearTimeout(showTimer);
      showTimer = window.setTimeout(() => showPreviewFor(anchor), 220);
    }, true);

    document.addEventListener("focusout", (event) => {
      const leaving = event.target?.closest?.('a[href*="record.html"], a[href*="topic.html"]');
      if (leaving && (leaving === activeAnchor || showTimer)) {
        hidePreview(false);
      }
    }, true);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") hidePreview(true);
    }, true);

    window.addEventListener("scroll", () => {
      if (activeAnchor || showTimer) hidePreview(true);
    }, { passive: true });

    window.addEventListener("resize", () => {
      if (activeAnchor && previewEl && !previewEl.hidden) {
        positionPreviewCard(previewEl, activeAnchor);
      }
    }, { passive: true });

    document.addEventListener("click", () => hidePreview(true), true);
  }

  function init() {
    renderDailyStrip();
    injectSearchShortcutHint();
    bindPreviewListeners();

    const langObserver = new MutationObserver(() => {
      hidePreview(true);
      renderDailyStrip();
      updateSearchShortcutHint();
    });
    langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
  }

  window.FUNCTIVO_DISCOVERY = Object.freeze({
    COPY,
    utcDateKey,
    pickDailyRecord,
    pickRandomRecord,
    resolveLocalizedRecord,
    resolveLocalizedTopic,
    buildRecordHref,
    getShortcutLabel,
    refreshDailyStrip: renderDailyStrip,
    hidePreview: () => hidePreview(true)
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
