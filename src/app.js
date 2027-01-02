(() => {
  "use strict";

  const DATA = window.FUNCTIVO_DATA;
  const I18N = window.FUNCTIVO_I18N;
  const RECORDS = (window.FUNCTIVO_RECORDS?.records || []).filter(record => window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(record) === true);
  const PHASE4 = window.FUNCTIVO_PHASE4 || { software: [], drivers: [], operatingSystems: [] };
  const STORAGE_KEY = "functivo-knowledge-hub:saved-v1";
  let initialLanguage = new URLSearchParams(window.location.search).get("lang") || "";
  try {
    const savedLanguage = localStorage.getItem("functivo-knowledge-hub:language-v1");
    if (!initialLanguage && I18N[savedLanguage]) initialLanguage = savedLanguage;
  } catch { /* Continue with Arabic when browser storage is unavailable. */ }
  if (!initialLanguage && window.FUNCTIVO_LANG_LOADER?.detect) {
    initialLanguage = window.FUNCTIVO_LANG_LOADER.detect();
  }
  if (!I18N[initialLanguage]) initialLanguage = "ar";
  const state = { language: initialLanguage, saved: new Set(), activeCategory: null, lastFocus: null };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const el = {
    banners: $("#categoryBanners"), latest: $("#latestGrid"), trending: $("#trendingList"), alphabet: $("#alphabetTrack"),
    search: $("#knowledgeSearch"), searchResults: $("#searchResults"), savedCount: $("#savedCount"),
    modalBackdrop: $("#modalBackdrop"), modalTitle: $("#modalTitle"), modalKicker: $("#modalKicker"), modalBody: $("#modalBody"),
    modalClose: $("#modalClose"), modalPrimary: $("#modalPrimary"), modalShare: $("#modalShare"),
    lightbox: $("#lightbox"), lightboxContent: $("#lightboxContent"), lightboxCaption: $("#lightboxCaption"), lightboxClose: $("#lightboxClose"),
    toastRegion: $("#toastRegion"), languagePopover: $("#languagePopover"), languageButton: $("#languageButton"), languageLabel: $("#languageLabel"),
    mobileMenu: $("#mainNavigation"), mobileMenuButton: $("#mobileMenuButton")
  };

  function t(key) { return I18N[state.language]?.[key] ?? (state.language === "ar" ? I18N.ar[key] : I18N.en[key]) ?? key; }
  const pickLang = (ar, en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn, tr, id, ur) => state.language === "ur" ? (ur ?? en) : state.language === "id" ? (id ?? en) : state.language === "tr" ? (tr ?? en) : state.language === "bn" ? (bn ?? en) : state.language === "hi" ? (hi ?? en) : state.language === "ko" ? (ko ?? en) : state.language === "ja" ? (ja ?? en) : state.language === "zh" ? (zh ?? en) : (state.language === "ru" ? (ru ?? en) : (state.language === "pt" ? (pt ?? en) : (state.language === "it" ? (it ?? en) : (state.language === "de" ? (de ?? en) : (state.language === "fr" ? (fr ?? es ?? en) : (state.language === "es" ? es : (state.language === "en" ? en : ar)))))));
  function localized(category, arKey, enKey) {
    if (state.language === "ur") {
      const urKey = enKey === "en" ? "nameUr" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Ur" : enKey + "Ur");
      return category?.[urKey] ?? category?.[enKey] ?? category?.[arKey] ?? "";
    }
    if (state.language === "id") {
      const idKey = enKey === "en" ? "nameId" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Id" : enKey + "Id");
      return category?.[idKey] ?? category?.[enKey] ?? category?.[arKey] ?? "";
    }
    if (state.language === "tr") {
      const trKey = enKey === "en" ? "tr" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Tr" : enKey + "Tr");
      return category?.[trKey] ?? category?.[enKey] ?? category?.[arKey] ?? "";
    }
    if (state.language === "bn") {
      const bnKey = enKey === "en" ? "bn" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Bn" : enKey + "Bn");
      return category[bnKey] || category[enKey] || category[arKey];
    }
    if (state.language === "hi") {
      const hiKey = enKey === "en" ? "hi" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Hi" : enKey + "Hi");
      return category[hiKey] || category[enKey] || category[arKey];
    }
    if (state.language === "ko") {
      const koKey = enKey === "en" ? "ko" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Ko" : enKey + "Ko");
      return category[koKey] || category[enKey] || category[arKey];
    }
    if (state.language === "ja") {
      const jaKey = enKey === "en" ? "ja" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Ja" : enKey + "Ja");
      return category[jaKey] || category[enKey] || category[arKey];
    }
    if (state.language === "zh") {
      const zhKey = enKey === "en" ? "zh" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Zh" : enKey + "Zh");
      return category[zhKey] || category[enKey] || category[arKey];
    }
    if (state.language === "ru") {
      const ruKey = enKey === "en" ? "ru" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Ru" : enKey + "Ru");
      return category[ruKey] || category[enKey] || category[arKey];
    }
    if (state.language === "pt") {
      const ptKey = enKey === "en" ? "pt" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Pt" : enKey + "Pt");
      return category[ptKey] || category[enKey] || category[arKey];
    }
    if (state.language === "it") {
      const itKey = enKey === "en" ? "it" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "It" : enKey + "It");
      return category[itKey] || category[enKey] || category[arKey];
    }
    if (state.language === "de") {
      const deKey = enKey === "en" ? "de" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "De" : enKey + "De");
      return category[deKey] || category[enKey] || category[arKey];
    }
    if (state.language === "fr") {
      const frKey = enKey === "en" ? "fr" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Fr" : enKey + "Fr");
      return category[frKey] || category[enKey] || category[arKey];
    }
    if (state.language === "es") {
      const esKey = enKey === "en" ? "es" : (enKey.endsWith("En") ? enKey.slice(0, -2) + "Es" : enKey + "Es");
      return category[esKey] || category[enKey] || category[arKey];
    }
    return state.language === "en" ? category[enKey] : category[arKey];
  }
  function localizedRecordText(record, field) {
    if (state.language === "ur") {
      const urEntry = window.FUNCTIVO_RECORDS_UR?.byId?.[record.id];
      if (urEntry?.[field]) return urEntry[field];
      const urCap = field === "title" ? "titleUr" : (field === "summary" ? "summaryUr" : field + "Ur");
      return record?.[urCap] || record?.[field + "En"] || record?.[field] || "";
    }
    if (state.language === "id") {
      const idEntry = window.FUNCTIVO_RECORDS_ID?.byId?.[record.id];
      if (idEntry?.[field]) return idEntry[field];
      const idCap = field === "title" ? "titleId" : (field === "summary" ? "summaryId" : field + "Id");
      return record?.[idCap] || record?.[field + "En"] || record?.[field] || "";
    }
    if (state.language === "tr") {
      const trEntry = window.FUNCTIVO_RECORDS_TR?.byId?.[record.id];
      if (trEntry?.[field]) return trEntry[field];
      const trCap = field === "title" ? "titleTr" : (field === "summary" ? "summaryTr" : field + "Tr");
      return record?.[trCap] || record?.[field + "En"] || record?.[field] || "";
    }
    if (state.language === "bn") {
      const bnEntry = window.FUNCTIVO_RECORDS_BN?.byId?.[record.id];
      if (bnEntry?.[field]) return bnEntry[field];
    }
    if (state.language === "hi") {
      const hiEntry = window.FUNCTIVO_RECORDS_HI?.byId?.[record.id];
      if (hiEntry?.[field]) return hiEntry[field];
    }
    if (state.language === "ko") {
      const koEntry = window.FUNCTIVO_RECORDS_KO?.byId?.[record.id];
      if (koEntry?.[field]) return koEntry[field];
    }
    if (state.language === "ja") {
      const jaEntry = window.FUNCTIVO_RECORDS_JA?.byId?.[record.id];
      if (jaEntry?.[field]) return jaEntry[field];
    }
    if (state.language === "zh") {
      const zhEntry = window.FUNCTIVO_RECORDS_ZH?.byId?.[record.id];
      if (zhEntry?.[field]) return zhEntry[field];
    }
    if (state.language === "ru") {
      const ruEntry = window.FUNCTIVO_RECORDS_RU?.byId?.[record.id];
      if (ruEntry?.[field]) return ruEntry[field];
    }
    if (state.language === "pt") {
      const ptEntry = window.FUNCTIVO_RECORDS_PT?.byId?.[record.id];
      if (ptEntry?.[field]) return ptEntry[field];
    }
    if (state.language === "it") {
      const itEntry = window.FUNCTIVO_RECORDS_IT?.byId?.[record.id];
      if (itEntry?.[field]) return itEntry[field];
    }
    if (state.language === "de") {
      const deEntry = window.FUNCTIVO_RECORDS_DE?.byId?.[record.id];
      if (deEntry?.[field]) return deEntry[field];
    }
    if (state.language === "fr") {
      const frEntry = window.FUNCTIVO_RECORDS_FR?.byId?.[record.id];
      if (frEntry?.[field]) return frEntry[field];
    }
    if (state.language === "es") {
      const esEntry = window.FUNCTIVO_RECORDS_ES?.byId?.[record.id];
      if (esEntry?.[field]) return esEntry[field];
    }
    const enField = field + "En";
    return state.language === "en" ? (record[enField] || record[field]) : (record[field] || record[enField]);
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  const BIDI_LTR_RE = /(\([A-Za-z0-9](?:[A-Za-z0-9\s.,:/+\-–—'’&]*[A-Za-z0-9])?\)|\b[A-Za-z][A-Za-z0-9]*(?:[./+\-–—:][A-Za-z0-9]+)*(?:(?:\s+[—–-]\s+|\s+)(?:[A-Za-z0-9][A-Za-z0-9./+\-–—:]*|\([A-Za-z0-9](?:[A-Za-z0-9\s.,:/+\-–—'’&]*[A-Za-z0-9])?\)))*|\b\d{4}-\d{2}-\d{2}\b|\b\d+(?:\.\d+)+%?(?=\s|$|[،,.؛:)]))/g;
  function bidiEsc(value) {
    const s = String(value ?? "");
    if (state.language !== "ar" && state.language !== "ur") return escapeHtml(s);
    if (!/[A-Za-z]/.test(s) && !/\d{4}-\d{2}-\d{2}/.test(s) && !/\d+\.\d+/.test(s)) return escapeHtml(s);
    let out = "", last = 0, m;
    BIDI_LTR_RE.lastIndex = 0;
    while ((m = BIDI_LTR_RE.exec(s)) !== null) {
      if (m.index > last) out += escapeHtml(s.slice(last, m.index));
      out += `<span class="fkh-bidi-ltr" dir="ltr">${escapeHtml(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    if (last < s.length) out += escapeHtml(s.slice(last));
    return out;
  }
  function getCategory(id) { return DATA.categories.find((category) => category.id === id); }

  function loadSaved() {
    try {
      const values = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(values)) state.saved = new Set(values.filter((id) => DATA.categories.some((category) => category.id === id)));
    } catch {
      state.saved = new Set();
    }
  }

  function persistSaved() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.saved])); }
    catch { showToast(pickLang("التخزين المحلي غير متاح في هذا المتصفح.", "Browser storage is unavailable.", "El almacenamiento del navegador no está disponible.", "Le stockage du navigateur n'est pas disponible.", "Der Browserspeicher ist nicht verfügbar.", "L'archiviazione del browser non è disponibile.", "O armazenamento do navegador não está disponível.", "Локальное хранилище браузера недоступно.", "此浏览器不支持本地存储。", "このブラウザではローカルストレージが利用できません。", "이 브라우저에서는 로컬 저장소를 사용할 수 없습니다.", "इस ब्राउज़र में स्थानीय स्टोरेज उपलब्ध नहीं है।", "এই ব্রাউজারে স্থানীয় সংরক্ষণ সুবিধা উপলব্ধ নয়।", "Tarayıcı depolaması kullanılamıyor.", "Penyimpanan browser tidak tersedia.", "اس براؤزر میں مقامی ذخیرہ دستیاب نہیں ہے۔")); }
    updateSavedCount();
  }

  function updateSavedCount() {
    let topicCount = 0, recordCount = 0;
    try {
      const topics = JSON.parse(localStorage.getItem("functivo-knowledge-hub:saved-topics-v2") || "[]");
      if (Array.isArray(topics)) topicCount = topics.length;
    } catch { topicCount = 0; }
    try {
      const savedRecords = JSON.parse(localStorage.getItem("functivo-knowledge-hub:saved-records-v1") || "[]");
      if (Array.isArray(savedRecords)) recordCount = savedRecords.length;
    } catch { recordCount = 0; }
    el.savedCount.textContent = String(state.saved.size + topicCount + recordCount);
  }

  function visualArtwork(category) {
    const commonTop = '<span class="visual-label">' + escapeHtml(localized(category, "visualLabel", "visualLabelEn")) + '</span>';
    const artMap = {
      definition: '<div class="art-ring"></div><div class="art-orb a">Aa</div><div class="art-orb b">文</div><div class="art-orb c">∑</div>',
      company: '<div class="art-ring"></div><svg class="art-molecule" viewBox="0 0 430 285" aria-hidden="true"><line x1="94" y1="70" x2="213" y2="144"/><line x1="213" y1="144" x2="344" y2="70"/><line x1="213" y1="144" x2="335" y2="226"/><circle cx="94" cy="70" r="6"/><circle cx="213" cy="144" r="7"/><circle cx="344" cy="70" r="6"/><circle cx="335" cy="226" r="6"/></svg><div class="art-orb a">N</div><div class="art-orb b">A</div><div class="art-orb c">+</div>',
      device: '<div class="visual-window"><div class="device-screen"></div><div class="window-lines"><span></span><span></span><span></span></div></div>',
      driver: '<div class="visual-window"><div class="window-bar"><i></i><i></i><i></i></div><div class="window-lines"><span></span><span></span><span></span></div><div class="driver-progress"><span></span><span></span></div></div><div class="art-orb small b">↻</div>',
      software: '<div class="software-tiles"><span>✦</span><span>⌘</span><span>▤</span><span>◈</span><span>⌁</span><span>✳</span></div>',
      os: '<div class="os-logo"><span></span><span></span><span></span><span></span></div>',
      ai: '<div class="ai-network"><svg viewBox="0 0 255 220" aria-hidden="true"><path d="M43 30 127 110 212 30M43 190 127 110 212 190" stroke="rgba(189,170,248,.55)" stroke-width="1.5" fill="none"/></svg><div class="ai-center">✳</div><span class="ai-node n1">⌘</span><span class="ai-node n2">◈</span><span class="ai-node n3">Aa</span><span class="ai-node n4">∑</span></div>',
      finance: '<div class="finance-bars"><span style="--bar:38%"></span><span style="--bar:56%"></span><span style="--bar:46%"></span><span style="--bar:78%"></span><span style="--bar:64%"></span><span style="--bar:91%"></span><span style="--bar:72%"></span></div>',
      science: '<div class="science-atom"><span></span><span></span><span></span><i></i></div>',
      education: '<div class="education-books"><span style="--book-height:118px"></span><span style="--book-height:151px"></span><span style="--book-height:130px"></span><span style="--book-height:170px"></span></div>',
      geography: '<div class="geo-globe"><span></span><i></i></div>',
      industry: '<div class="industry-gears"><span>⚙</span><span>⚙</span></div>',
      sports: '<div class="sports-ring"></div><div class="art-orb small c">◉</div>'
    };
    return '<div class="visual-art art-' + category.style + ' ' + category.visual + '" role="img" aria-label="' + escapeHtml(localized(category, "visualLabel", "visualLabelEn")) + '">' + (artMap[category.style] || artMap.definition) + commonTop + '</div>';
  }

  function categoryCard(category, index) {
    const reverse = index % 2 === 1 ? " reverse" : "";
    const topics = localized(category, "topics", "topicsEn");
    const saved = state.saved.has(category.id);
    return `
      <article class="category-banner${reverse}" id="category-${escapeHtml(category.id)}" data-category="${escapeHtml(category.id)}">
        <div class="banner-visual" data-lightbox="${escapeHtml(category.id)}" role="button" tabindex="0" aria-label="${escapeHtml(localized(category, "visualLabel", "visualLabelEn"))}">
          ${visualArtwork(category)}
        </div>
        <div class="banner-content">
          <div class="banner-index"><span dir="ltr">${category.number} / 13</span></div>
          <h3>${bidiEsc(localized(category, "name", "en"))}</h3>
          <p class="banner-description">${escapeHtml(localized(category, "description", "descriptionEn"))}</p>
          <div class="banner-topics">${topics.map((topic) => `<span>${escapeHtml(topic)}</span>`).join("")}</div>
          <div class="banner-actions">
            <button class="explore-button" type="button" data-open-category="${escapeHtml(category.id)}"><span>${t("explore")}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>
            <button class="banner-icon-button${saved ? " is-saved" : ""}" type="button" data-save-category="${escapeHtml(category.id)}" aria-label="${saved ? t("unsave") : t("save")}" title="${saved ? t("unsave") : t("save")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.75A1.75 1.75 0 0 1 8.25 3h7.5a1.75 1.75 0 0 1 1.75 1.75V21l-5.5-3.6L6.5 21V4.75Z"/></svg></button>
            <button class="banner-icon-button" type="button" data-share-category="${escapeHtml(category.id)}" aria-label="${t("share")}" title="${t("share")}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.4"/></svg></button>
          </div>
        </div>
      </article>`;
  }

  function renderCategories() {
    el.banners.innerHTML = DATA.categories.map(categoryCard).join("");
  }

  const FEATURED_RECORD_IDS = [
    "javascript-language",
    "apple-inc",
    "device-hp-laserjet-4103fdw",
    "product-apple-m4-chip",
    "brand-canon",
    "operating-system",
    "hp-inc"
  ];

  function recordTypeLabel(type) {
    const labels = {
      ar: { definition: "تعريف", company: "شركة", brand: "علامة تجارية", device: "جهاز", product: "منتج" },
      en: { definition: "Definition", company: "Company", brand: "Brand", device: "Device", product: "Product" },
      es: { definition: "Definición", company: "Empresa", brand: "Marca", device: "Dispositivo", product: "Producto" },
      fr: { definition: "Définition", company: "Entreprise", brand: "Marque", device: "Appareil", product: "Produit" },
      de: { definition: "Definition", company: "Unternehmen", brand: "Marke", device: "Gerät", product: "Produkt" },
      it: { definition: "Definizione", company: "Azienda", brand: "Marchio", device: "Dispositivo", product: "Prodotto" },
      pt: { definition: "Definição", company: "Empresa", brand: "Marca", device: "Dispositivo", product: "Produto" },
      ru: { definition: "Определение", company: "Компания", brand: "Бренд", device: "Устройство", product: "Продукт" },
      zh: { definition: "定义", company: "公司", brand: "品牌", device: "设备", product: "产品" },
      ja: { definition: "定義", company: "企業", brand: "ブランド", device: "デバイス", product: "製品" },
      ko: { definition: "정의", company: "기업", brand: "브랜드", device: "디바이스", product: "제품" },
      hi: { definition: "परिभाषा", company: "कंपनी", brand: "ब्रांड", device: "उपकरण", product: "उत्पाद" },
      bn: { definition: "সংজ্ঞা", company: "প্রতিষ্ঠান", brand: "ব্র্যান্ড", device: "ডিভাইস", product: "পণ্য" },
      tr: { definition: "Tanım", company: "Şirket", brand: "Marka", device: "Cihaz", product: "Ürün" },
      id: { definition: "Definisi", company: "Perusahaan", brand: "Merek", device: "Perangkat", product: "Produk" }
    };
    return labels[state.language]?.[type] || pickLang("سجل معرفي", "Knowledge record", "Registro de conocimiento", "Fiche de connaissance", "Wissenseintrag", "Scheda informativa", "Registo informativo", "Информационная запись", "知识条目", "知識項目", "지식 항목", "ज्ञान रिकॉर्ड", "জ্ঞান রেকর্ড", "Bilgi kaydı", "Catatan pengetahuan", "علمی ریکارڈ");
  }

  function formatVerifiedDate(value) {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
    const date = new Date(`${value}T12:00:00`);
    if (Number.isNaN(date.getTime())) return "";
    const locale = state.language === "ur" ? "ur-PK" : state.language === "id" ? "id-ID" : state.language === "tr" ? "tr-TR" : state.language === "bn" ? "bn-BD" : state.language === "hi" ? "hi-IN" : state.language === "ko" ? "ko-KR" : state.language === "ja" ? "ja-JP" : state.language === "zh" ? "zh-CN" : (state.language === "ru" ? "ru-RU" : (state.language === "pt" ? "pt-BR" : (state.language === "it" ? "it-IT" : (state.language === "de" ? "de-DE" : (state.language === "fr" ? "fr-FR" : (state.language === "es" ? "es-ES" : (state.language === "en" ? "en-US" : "ar-EG")))))));
    return new Intl.DateTimeFormat(locale, {
      day: "numeric", month: "short", year: "numeric"
    }).format(date);
  }

  function hasDatedHttpsSource(record) {
    return Boolean(/^\d{4}-\d{2}-\d{2}$/.test(record.lastVerified || "") &&
      (record.sources || []).some((source) => /^https:\/\//i.test(source.url || "") && source.verifiedAt));
  }

  function hasOfficialVerifiedSource(record) {
    return Boolean(record.lastVerified && (record.sources || []).some((source) =>
      source.status === "official" && /^https:\/\//i.test(source.url || "") && source.verifiedAt));
  }

  function renderLatest() {
    const records = RECORDS.filter(hasDatedHttpsSource)
      .sort((a, b) => String(b.lastVerified || "").localeCompare(String(a.lastVerified || "")) || String(a.title || "").localeCompare(String(b.title || "")))
      .slice(0, 8);
    const verifiedLabel = pickLang("آخر تحقق", "Verified", "Verificado", "Vérifié", "Geprüft", "Verificato", "Verificado", "Проверено", "已核验", "確認済み", "확인됨", "सत्यापित", "যাচাইকৃত", "Doğrulandı", "Terverifikasi", "تصدیق شدہ");
    const sourceLabel = pickLang("مصدر التوثيق", "Verified source", "Fuente verificada", "Source vérifiée", "Geprüfte Quelle", "Fonte verificata", "Fonte verificada", "Проверенный источник", "已核验来源", "確認済みソース", "검증된 출처", "सत्यापित स्रोत", "যাচাইকৃত উৎস", "Doğrulanmış kaynak", "Sumber terverifikasi", "تصدیق شدہ ماخذ");
    const openLabel = pickLang("افتح السجل المعرفي", "Open knowledge record", "Abrir registro de conocimiento", "Ouvrir la fiche de connaissance", "Wissenseintrag öffnen", "Apri scheda informativa", "Abrir registo informativo", "Открыть информационную запись", "打开知识条目", "知識項目を開く", "지식 항목 열기", "ज्ञान रिकॉर्ड खोलें", "জ্ঞান রেকর্ড খুলুন", "Bilgi kaydını aç", "Buka entri pengetahuan", "علمی ریکارڈ کھولیں");

    el.latest.innerHTML = records.map((record) => {
      const title = localizedRecordText(record, "title");
      const s0 = record.sources?.[0];
      const source = (state.language === "ru"
        ? (s0?.publisherRu || (s0?.publisherEn && !/[\u0600-\u06FF]/.test(s0.publisherEn) ? s0.publisherEn : "") || (s0?.publisher && !/[\u0600-\u06FF]/.test(s0.publisher) ? s0.publisher : ""))
        : s0?.publisher) || pickLang("مصدر موثق", "Documented source", "Fuente documentada", "Source documentée", "Belegte Quelle", "Fonte documentata", "Fonte documentada", "Подтверждённый источник", "已记录来源", "記録済みソース", "기록된 출처", "प्रलेखित स्रोत", "নথিভুক্ত উৎস", "Belgelenmiş kaynak", "Sumber terdokumentasi", "دستاویزی ماخذ");
      const href = recordHref(record);
      const date = formatVerifiedDate(record.lastVerified);
      return `
        <a class="stack-card" href="${href}" aria-label="${openLabel}: ${escapeHtml(title)}">
          <span class="stack-card-header">
            <span class="card-badge">${bidiEsc(recordTypeLabel(record.type))}</span>
            <time class="card-date" datetime="${escapeHtml(record.lastVerified || "")}">${escapeHtml(verifiedLabel)}${date ? ` <span class="fkh-meta-sep" aria-hidden="true">·</span> ${escapeHtml(date)}` : ""}</time>
          </span>
          <h3 class="card-title">${bidiEsc(title)}</h3>
          <span class="card-author">
            <span class="source-avatar" aria-hidden="true">↗</span>
            <span class="source-copy"><small>${escapeHtml(sourceLabel)}</small><strong class="author-name">${bidiEsc(source)}</strong></span>
            <svg class="card-open-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>
          </span>
        </a>`;
    }).join("");
  }

  function moveDeck(button) {
    const track = document.getElementById(button.dataset.deckTarget);
    if (!track) return;
    const cards = Array.from(track.querySelectorAll(".stack-card"));
    if (!cards.length) return;

    const bounds = track.getBoundingClientRect();
    const center = bounds.left + bounds.width / 2;
    let currentIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        currentIndex = index;
      }
    });

    const requestedIndex = currentIndex + Number(button.dataset.deckStep || 0);
    const nextIndex = Math.max(0, Math.min(cards.length - 1, requestedIndex));
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    cards[nextIndex].scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "center"
    });
  }

  function recordHref(record) {
    const target = new URL("record.html", window.location.href);
    target.searchParams.set("type", record.type);
    target.searchParams.set("id", record.slug || record.id);
    target.searchParams.set("lang", state.language);
    return target.pathname.split("/").pop() + target.search;
  }

  function phase4Href(page, item) {
    const target = new URL(`${page}.html`, window.location.href);
    target.searchParams.set("id", item.id);
    target.searchParams.set("lang", state.language);
    return target.pathname.split("/").pop() + target.search;
  }

  function renderHomeRecordList(containerId, records) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const rows = [...records].sort((a, b) => String(b.lastVerified || "").localeCompare(String(a.lastVerified || ""))).slice(0, 3);
    container.innerHTML = rows.length ? rows.map((record) => {
      const title = localizedRecordText(record, "title");
      const summary = localizedRecordText(record, "summary");
      const date = formatVerifiedDate(record.lastVerified);
      return `<a class="home-mini-record" href="${escapeHtml(recordHref(record))}">
        <span class="home-mini-icon" aria-hidden="true">${escapeHtml(record.icon || "⌕")}</span>
        <span class="home-mini-copy"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(summary || "")}</small><span class="home-mini-meta">${escapeHtml(t("homeVerifiedLabel"))}${date ? ` · ${escapeHtml(date)}` : ""}</span></span>
        <span class="home-mini-arrow" aria-hidden="true">↗</span>
      </a>`;
    }).join("") : `<p class="home-empty-state">${escapeHtml(t("homeNoItems"))}</p>`;
  }

  function renderHomePhase4List(containerId, rows, page, type) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = rows.length ? rows.slice(0, 3).map((item) => {
      const resolveP4 = (field) => {
        if (typeof window.FUNCTIVO_PHASE4_TEXT === "function") return window.FUNCTIVO_PHASE4_TEXT(item, field, state.language);
        const cap = state.language.charAt(0).toUpperCase() + state.language.slice(1);
        if (state.language === "ar") return item[field] || item[`${field}En`] || "";
        return item[`${field}${cap}`] || item[`${field}En`] || item[field] || "";
      };
      const title = resolveP4("title");
      const summary = resolveP4("summary");
      const version = state.language === "ru" ? (item.versionRu || item.version || "") : state.language === "es" ? (item.versionEs || item.version || "") : (item.version || "");
      const date = formatVerifiedDate(item.lastVerified);
      return `<a class="home-feature-item" href="${escapeHtml(phase4Href(page, item))}">
        <span class="home-feature-type">${escapeHtml(type)}</span>
        <span class="home-feature-item-copy"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(summary || "")}</small><span>${escapeHtml(t("homeVersionLabel"))}: ${escapeHtml(version)}${date ? ` · ${escapeHtml(t("homeVerifiedLabel"))}: ${escapeHtml(date)}` : ""}</span></span>
        <span class="home-mini-arrow" aria-hidden="true">↗</span>
      </a>`;
    }).join("") : `<p class="home-empty-state">${escapeHtml(t("homeNoItems"))}</p>`;
  }

  function renderPublicationNotice() {
    const node = document.getElementById("publicationNotice");
    if (!node) return;
    const count = RECORDS.length;
    node.textContent = pickLang(
      `تتضمن الواجهة العامة ${count} سجلًا معرفيًا. تم النشر بقرار من مالك المشروع، ولا يحل ذلك محل المراجعة المستقلة من المختصين.`,
      `${count} knowledge records are included in the public projection. Publication was owner-directed and does not replace independent specialist review.`,
      `La vista pública incluye ${count} registros de conocimiento. La publicación fue autorizada por el propietario y no sustituye la revisión independiente de especialistas.`,
      `La vue publique inclut ${count} fiches de connaissances. La publication a été autorisée par le propriétaire et ne remplace pas une revue spécialisée indépendante.`,
      `Die öffentliche Ansicht umfasst ${count} Wissenseinträge. Die Veröffentlichung erfolgte durch den Projektbetreiber und ersetzt keine unabhängige Fachprüfung.`,
      `La vista pubblica include ${count} schede informative. La pubblicazione è stata disposta dal titolare del progetto e non sostituisce una revisione specialistica indipendente.`,
      `A vista pública inclui ${count} registos informativos. A publicação foi autorizada pelo titular do projeto e não substitui uma revisão especializada independente.`,
      `В публичном разделе ${((n) => { const a = Math.abs(Number(n) || 0), m10 = a % 10, m100 = a % 100; return m10 === 1 && m100 !== 11 ? "представлена" : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? "представлены" : "представлено"; })(count)} ${count} ${((n) => { const a = Math.abs(Number(n) || 0), m10 = a % 10, m100 = a % 100; return m10 === 1 && m100 !== 11 ? "информационная запись" : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? "информационные записи" : "информационных записей"; })(count)}. Публикация выполнена по решению владельца проекта и не заменяет независимую экспертную проверку.`,
      `公开版本共包含 ${count} 条知识记录。本内容由项目所有者决定发布，不替代独立的专家审核。`,
      `公開版には ${count} 件の知識項目が含まれます。公開はプロジェクト所有者の判断によるものであり、独立した専門家レビューを代替するものではありません。`,
      `공개 버전에는 ${count}개의 지식 항목이 포함되어 있습니다. 이 게시는 프로젝트 소유자의 결정에 따른 것이며 독립적인 전문가 검토를 대체하지 않습니다.`,
      `सार्वजनिक संस्करण में ${count} ज्ञान रिकॉर्ड शामिल हैं। यह प्रकाशन परियोजना स्वामी के निर्णय से किया गया है और यह स्वतंत्र विशेषज्ञ समीक्षा का स्थान नहीं लेता।`,
      `সর্বজনীন সংস্করণে ${count}টি জ্ঞান রেকর্ড অন্তর্ভুক্ত রয়েছে। এই প্রকাশনা প্রকল্পের মালিকের নির্দেশনায় সম্পন্ন হয়েছে এবং এটি স্বাধীন বিশেষজ্ঞ পর্যালোচনার বিকল্প নয়।`
    , `Herkese açık görünümde ${count} bilgi kaydı yer alır. Yayınlama proje sahibinin kararıyla yapılmıştır ve bağımsız uzman incelemesinin yerine geçmez.`
    , `Tampilan publik mencakup ${count} entri pengetahuan. Publikasi ditetapkan oleh pemilik proyek dan tidak menggantikan tinjauan ahli independen.`
    , `عوامی منظر میں ${count} علمی ریکارڈز شامل ہیں۔ اشاعت منصوبے کے مالک کے فیصلے سے کی گئی ہے اور یہ آزاد ماہرانہ جائزے کا متبادل نہیں۔`);
    const links = window.FUNCTIVO_MAIN_SITE_LINKS || {};
    const calculators = document.querySelector("[data-home-main-calculators]");
    const categories = document.querySelector("[data-home-main-categories]");
    if (calculators) calculators.href = links.calculators || calculators.href;
    if (categories) categories.href = links.categories || categories.href;
    const kicker = document.querySelector("[data-home-main-kicker]");
    const title = document.querySelector("[data-home-main-title]");
    const description = document.querySelector("[data-home-main-description]");
    if (kicker) kicker.textContent = t("homeMainKicker");
    if (title) title.textContent = pickLang("استكمل رحلتك على موقع Functivo الرئيسي", "Continue on the main Functivo website", "Continúa en el sitio principal de Functivo", "Continuez sur le site principal de Functivo", "Auf der Hauptwebsite von Functivo fortfahren", "Continua sul sito principale di Functivo", "Continue no site principal da Functivo", "Перейти на основной сайт Functivo", "前往 Functivo 主站继续探索", "Functivo メインサイトで続ける", "Functivo 메인 웹사이트에서 계속하기", "मुख्य Functivo वेबसाइट पर जारी रखें", "মূল Functivo ওয়েবসাইটে চালিয়ে যান", "Ana Functivo web sitesinde devam et", "Lanjutkan di situs web utama Functivo", "مرکزی Functivo ویب سائٹ پر اپنا سفر جاری رکھیں");
    if (description) description.textContent = pickLang("انتقل مباشرة إلى الحاسبات والأقسام المرتبطة بها في موقع Functivo.", "Jump directly to calculators and their categories on Functivo.", "Accede directamente a las calculadoras y sus categorías en Functivo.", "Accédez directement aux calculatrices et à leurs catégories sur Functivo.", "Direkt zu den Rechnern und ihren Kategorien auf Functivo wechseln.", "Passa direttamente alle calcolatrici e alle relative categorie su Functivo.", "Aceda diretamente às calculadoras e às respetivas categorias na Functivo.", "Переходите напрямую к калькуляторам и их категориям на сайте Functivo.", "直接跳转到 Functivo 的计算器及相关分类。", "Functivo の計算ツールと関連カテゴリへ直接移動できます。", "Functivo의 계산기와 관련 카테고리로 바로 이동하세요.", "Functivo पर सीधे कैलकुलेटर और उनकी श्रेणियों पर जाएँ।", "সরাসরি Functivo-এর ক্যালকুলেটর এবং সংশ্লিষ্ট বিভাগগুলোতে যান।", "Doğrudan Functivo hesap makinelerine ve kategorilerine geçin.", "Langsung buka kalkulator dan kategorinya di Functivo.", "Functivo پر کیلکولیٹرز اور ان کے زمروں پر براہ راست جائیں۔");
    if (calculators) calculators.textContent = pickLang("تصفح الحاسبات ↗", "Browse calculators ↗", "Explorar calculadoras ↗", "Parcourir les calculatrices ↗", "Rechner durchsuchen ↗", "Sfoglia le calcolatrici ↗", "Explorar calculadoras ↗", "Открыть калькуляторы ↗", "浏览计算器 ↗", "計算ツールを見る ↗", "계산기 둘러보기 ↗", "कैलकुलेटर देखें ↗", "ক্যালকুলেটর দেখুন ↗", "Hesap makinelerine göz at ↗", "Jelajahi kalkulator ↗", "کیلکولیٹرز دیکھیں ↗");
    if (categories) categories.textContent = pickLang("تصفح الأقسام ↗", "Browse categories ↗", "Explorar categorías ↗", "Parcourir les catégories ↗", "Kategorien durchsuchen ↗", "Sfoglia le categorie ↗", "Explorar categorias ↗", "Открыть категории ↗", "浏览分类 ↗", "カテゴリを見る ↗", "카테고리 둘러보기 ↗", "श्रेणियाँ देखें ↗", "বিভাগগুলো দেখুন ↗", "Kategorilere göz at ↗", "Jelajahi kategori ↗", "زمرے دیکھیں ↗");
  }

  function renderHomeCollections() {
    const definitions = RECORDS.filter((record) => record.type === "definition");
    const companies = RECORDS.filter((record) => record.type === "company");
    const devices = RECORDS.filter((record) => record.type === "device" && hasOfficialVerifiedSource(record));
    renderHomeRecordList("homeLatestDefinitions", definitions);
    renderHomeRecordList("homeLatestCompanies", companies);
    renderHomeRecordList("homeLatestDevices", devices);
    const brands = RECORDS.filter((record) => record.type === "brand");
    const products = RECORDS.filter((record) => record.type === "product");
    for (const [id, count] of [
      ["homeLatestDefinitionsCount", definitions.length], ["homeLatestCompaniesCount", companies.length],
      ["homeLatestDevicesCount", devices.length], ["homeBrandsCount", brands.length],
      ["homeProductsCount", products.length], ["homeAllRecordsCount", RECORDS.length]
    ]) {
      const badge = document.getElementById(id);
      if (badge) badge.textContent = new Intl.NumberFormat(state.language === "ur" ? "ur-PK" : state.language === "id" ? "id-ID" : state.language === "tr" ? "tr-TR" : state.language === "bn" ? "bn-BD" : state.language === "hi" ? "hi-IN" : state.language === "ko" ? "ko-KR" : state.language === "ja" ? "ja-JP" : state.language === "zh" ? "zh-CN" : (state.language === "ru" ? "ru-RU" : (state.language === "pt" ? "pt-BR" : (state.language === "it" ? "it-IT" : (state.language === "de" ? "de-DE" : (state.language === "fr" ? "fr-FR" : (state.language === "es" ? "es-ES" : (state.language === "en" ? "en-US" : "ar-EG")))))))).format(count);
    }

    const featuredSoftware = [...(PHASE4.software || [])].sort((a, b) => String(b.releaseDate || b.lastVerified || "").localeCompare(String(a.releaseDate || a.lastVerified || "")));
    renderHomePhase4List("homeFeaturedSoftware", featuredSoftware, "software", pickLang("برنامج", "Software", "Software", "Logiciel", "Software", "Software", "Software", "ПО", "软件", "ソフトウェア", "소프트웨어", "सॉफ्टवेयर", "সফটওয়্যার", "Yazılım", "Perangkat lunak", "سافٹ ویئر"));

    const windows = (PHASE4.operatingSystems || []).filter((item) => /windows/i.test(`${item.family || ""} ${item.familyEn || ""} ${item.title || ""} ${item.titleEn || ""}`))
      .sort((a, b) => String(b.releaseDate || "").localeCompare(String(a.releaseDate || "")));
    renderHomePhase4List("homeWindowsReleases", windows, "operating-systems", pickLang("إصدار Windows", "Windows release", "Versión de Windows", "Version de Windows", "Windows-Version", "Versione di Windows", "Versão do Windows", "Версия Windows", "Windows 版本", "Windows リリース", "Windows 릴리스", "Windows रिलीज़", "Windows সংস্করণ", "Windows sürümü", "Rilis Windows", "Windows ریلیز"));

    const byId = new Map(RECORDS.map((record) => [record.id, record]));
    const relatedIds = [...new Set(FEATURED_RECORD_IDS.flatMap((id) => byId.get(id)?.relatedIds || []))];
    const related = relatedIds.map((id) => byId.get(id)).filter((record) => record && record.contentStatus === "Published").slice(0, 8);
    const relatedContainer = document.getElementById("homeRelatedRecords");
    if (relatedContainer) {
      relatedContainer.innerHTML = related.length ? related.map((record) => {
        const title = localizedRecordText(record, "title");
        const summary = localizedRecordText(record, "summary");
        return `<a class="home-related-card" href="${escapeHtml(recordHref(record))}"><span class="home-mini-icon" aria-hidden="true">${escapeHtml(record.icon || "⌕")}</span><span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(summary || "")}</small></span><span class="home-mini-arrow" aria-hidden="true">↗</span></a>`;
      }).join("") : `<p class="home-empty-state">${escapeHtml(t("homeNoItems"))}</p>`;
    }
  }

  function renderTrending() {
    el.trending.innerHTML = DATA.trending.map((item, index) => `
      <button class="trending-item" type="button" data-open-category="${escapeHtml(item.category)}">
        <span>${String(index + 1).padStart(2, "0")}</span><span>${escapeHtml(state.language === "ur" ? (item.labelUr || item.labelEn) : state.language === "id" ? (item.labelId || item.labelEn) : state.language === "tr" ? (item.labelTr || item.labelEn) : state.language === "bn" ? (item.labelBn || item.labelEn) : state.language === "hi" ? (item.labelHi || item.labelEn) : state.language === "ko" ? (item.labelKo || item.labelEn) : state.language === "ja" ? (item.labelJa || item.labelEn) : state.language === "zh" ? (item.labelZh || item.labelEn) : (state.language === "ru" ? (item.labelRu || item.labelEn) : (state.language === "pt" ? (item.labelPt || item.labelEn) : (state.language === "it" ? (item.labelIt || item.labelEn) : (state.language === "de" ? (item.labelDe || item.labelEn) : (state.language === "fr" ? (item.labelFr || item.labelEn) : (state.language === "es" ? (item.labelEs || item.labelEn) : (state.language === "en" ? item.labelEn : item.label))))))))}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
      </button>`).join("");
  }

  function renderAlphabet() {
    const letters = state.language === "ar" ? "ابتثجحخدذرزسشصضطظعغفقكلمنهوي".split("") : (state.language === "ur" ? "ابپتٹثجچحخدڈذرڑزژسشصضطظعغفقکگلمنںوہھیے".split("") : (state.language === "tr" ? "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ".split("") : (state.language === "bn" ? "অআইঈউঊএঐওঔকখগঘচছজঝটঠডঢতথদধনপফবভমযরলশষসহ".split("") : (state.language === "ru" ? "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ".split("") : (state.language === "pt" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÀÂÃÇÉÊÍÓÔÕÚ".split("") : (state.language === "it" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZÀÈÉÌÒÙ".split("") : (state.language === "de" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ".split("") : (state.language === "es" ? "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("") : (state.language === "fr" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZÉÇ".split("") : "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""))))))))));
    el.alphabet.setAttribute("aria-label", pickLang("تصفّح الحروف العربية", "Browse letters", "Explorar letras", "Parcourir les lettres", "Buchstaben durchsuchen", "Sfoglia le lettere", "Explorar letras", "Обзор по буквам", "按字母浏览", "文字から探す", "문자별 탐색", "अक्षरों से ब्राउज़ करें", "অক্ষর অনুযায়ী দেখুন", "Harflere göz at", "Telusuri berdasarkan huruf", "اردو حروف کے مطابق دیکھیں"));
    el.alphabet.innerHTML = letters.map((letter) => `<button type="button" data-alphabet="${escapeHtml(letter)}" aria-label="${pickLang("تصفّح حرف ", "Browse letter ", "Explorar letra ", "Parcourir la lettre ", "Buchstabe ", "Sfoglia la lettera ", "Explorar letra ", "Открыть букву ", "浏览字母 ", "文字を表示 ", "문자 탐색 ", "अक्षर देखें ", "অক্ষর দেখুন ", "Harf: ", "Huruf ", "حرف دیکھیں ")}${escapeHtml(letter)}">${escapeHtml(letter)}</button>`).join("");
  }

  let langSwitchToken = 0;

  async function applyLanguage(language) {
    if (!I18N[language]) return;
    const token = ++langSwitchToken;
    const loader = window.FUNCTIVO_LANG_LOADER;
    if (loader && !loader.isOverlayLoaded(language)) {
      document.documentElement.dataset.langSwitching = "1";
      try {
        await loader.ensureLocaleLoaded(language);
      } catch {
        if (token !== langSwitchToken) return;
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set("lang", language);
        try { localStorage.setItem("functivo-knowledge-hub:language-v1", language); } catch { /* ignore */ }
        window.location.assign(nextUrl.toString());
        return;
      } finally {
        if (token === langSwitchToken) delete document.documentElement.dataset.langSwitching;
      }
      if (token !== langSwitchToken) return;
    }
    state.language = language;
    const localeUrl = new URL(window.location.href); localeUrl.searchParams.set("lang", language); window.history.replaceState({}, "", localeUrl);
    try { localStorage.setItem("functivo-knowledge-hub:language-v1", language); } catch { /* Language remains active for this page view. */ }
    window.FUNCTIVO_SEARCH?.warmup?.(language);
    const dictionary = I18N[language];
    document.documentElement.lang = language;
    document.documentElement.dir = dictionary.direction;
    document.body.classList.toggle("page-en", language !== "ar" && language !== "ur");
    document.body.classList.toggle("page-es", language === "es");
    document.body.classList.toggle("page-fr", language === "fr");
    document.body.classList.toggle("page-de", language === "de");
    document.body.classList.toggle("page-pt", language === "pt");
    document.body.classList.toggle("page-it", language === "it");
    document.body.classList.toggle("page-ru", language === "ru");
    document.body.classList.toggle("page-zh", language === "zh");
    document.body.classList.toggle("page-ja", language === "ja");
    document.body.classList.toggle("page-ko", language === "ko");
    document.body.classList.toggle("page-hi", language === "hi");
    document.body.classList.toggle("page-bn", language === "bn");
    document.body.classList.toggle("page-tr", language === "tr");
    document.body.classList.toggle("page-id", language === "id");
    document.body.classList.toggle("page-ur", language === "ur");
    document.title = dictionary.title;
    el.languageLabel.textContent = dictionary.langName;
    $$("[data-i18n]").forEach((node) => {
      const value = dictionary[node.dataset.i18n];
      if (value !== undefined) node.innerHTML = value;
    });
    el.search.placeholder = "";
    el.search.setAttribute("aria-label", pickLang("البحث في الموسوعة", "Search the knowledge hub", "Buscar en el centro de conocimiento", "Rechercher dans le centre de connaissances", "Wissensdatenbank durchsuchen", "Cerca nell'hub della conoscenza", "Pesquisar no centro de conhecimento", "Поиск по базе знаний", "搜索知识中心", "知識ハブを検索", "지식 허브 검색", "ज्ञान केंद्र खोजें", "জ্ঞান কেন্দ্রে অনুসন্ধান করুন", "Bilgi merkezinde ara", "Cari di pusat pengetahuan", "علمی مرکز میں تلاش کریں"));
    el.mobileMenuButton.setAttribute("aria-label", pickLang("فتح القائمة", "Open menu", "Abrir menú", "Ouvrir le menu", "Menü öffnen", "Apri menu", "Abrir menu", "Открыть меню", "打开菜单", "メニューを開く", "메뉴 열기", "मेनू खोलें", "মেনু খুলুন", "Menüyü aç", "Buka menu", "مینو کھولیں"));
    $("#savedButton").setAttribute("aria-label", dictionary.saved);
    el.languageButton.setAttribute("aria-label", dictionary.langName);
    el.modalClose.setAttribute("aria-label", dictionary.close);
    el.modalPrimary.textContent = dictionary.ok;
    el.modalShare.textContent = dictionary.share;
    el.lightboxClose.setAttribute("aria-label", dictionary.close);
    el.lightbox?.setAttribute("aria-label", pickLang("عرض الصورة التوضيحية", "Illustration preview", "Vista previa de la ilustración", "Aperçu de l’illustration", "Illustrationsvorschau", "Anteprima illustrazione", "Pré-visualização da ilustração", "Просмотр иллюстрации", "插图预览", "イラストのプレビュー", "일러스트 미리보기", "चित्र पूर्वावलोकन", "চিত্রের পূর্বরূপ", "Görsel önizleme", "Pratinjau ilustrasi", "وضاحتی تصویر کا پیش نظارہ"));
    $(".hero-art")?.setAttribute("aria-label", dictionary.illustrationCaption || dictionary.illustration);
    $(".trust-strip")?.setAttribute("aria-label", pickLang("مميزات المنصة", "Platform highlights", "Puntos clave de la plataforma", "Atouts de la plateforme", "Plattform-Vorteile", "Punti di forza", "Destaques da plataforma", "Преимущества платформы", "平台特点", "プラットフォームの特徴", "플랫폼 특징", "प्लेटफ़ॉर्म विशेषताएँ", "প্ল্যাটফর্মের বৈশিষ্ট্যসমূহ", "Platform öne çıkanları", "Keunggulan platform", "پلیٹ فارم کی نمایاں خصوصیات"));
    $(".home-catalog-shortcuts")?.setAttribute("aria-label", dictionary.homeOtherTypesTitle);
    $(".home-featured-section")?.setAttribute("aria-label", dictionary.phase4Title);
    $(".stack-deck-viewport")?.setAttribute("aria-label", dictionary.latestTitle);
    $("#homeLatestDefinitionsCount")?.setAttribute("aria-label", dictionary.homeDefinitionsTitle);
    $("#homeLatestCompaniesCount")?.setAttribute("aria-label", dictionary.homeCompaniesTitle);
    $("#homeLatestDevicesCount")?.setAttribute("aria-label", dictionary.homeDevicesTitle);
    el.mobileMenu.setAttribute("aria-label", pickLang("التنقل الرئيسي", "Main navigation", "Navegación principal", "Navigation principale", "Hauptnavigation", "Navigazione principale", "Navegação principal", "Основная навигация", "主导航", "メインナビゲーション", "기본 내비게이션", "मुख्य नेविगेशन", "প্রধান নেভিগেশন", "Ana gezinme", "Navigasi utama", "بنیادی نیویگیشن"));
    $$('main a[href*=".html"], footer a[href*=".html"]').forEach((anchor) => {
      const raw = anchor.getAttribute("href");
      if (!raw || /^(https?:|mailto:|tel:|#)/i.test(raw)) return;
      const [baseAndQuery, hash] = raw.split("#");
      const [base, query] = baseAndQuery.split("?");
      const params = new URLSearchParams(query || "");
      params.set("lang", language);
      anchor.setAttribute("href", `${base}?${params.toString()}${hash ? `#${hash}` : ""}`);
    });
    $$(".language-option").forEach((button) => button.classList.toggle("selected", button.dataset.lang === language));
    $$("[data-deck-control]").forEach((button) => {
      const isNext = button.dataset.deckStep === "1";
      button.setAttribute("aria-label", pickLang(
        isNext ? "البطاقات التالية" : "البطاقات السابقة",
        isNext ? "Next cards" : "Previous cards",
        isNext ? "Tarjetas siguientes" : "Tarjetas anteriores",
        isNext ? "Cartes suivantes" : "Cartes précédentes",
        isNext ? "Nächste Karten" : "Vorherige Karten",
        isNext ? "Schede successive" : "Schede precedenti",
        isNext ? "Cartões seguintes" : "Cartões anteriores",
        isNext ? "Следующие карточки" : "Предыдущие карточки",
        isNext ? "下一组卡片" : "上一组卡片",
        isNext ? "次のカード" : "前のカード",
        isNext ? "다음 카드" : "이전 카드",
        isNext ? "अगले कार्ड" : "पिछले कार्ड",
        isNext ? "পরবর্তী কার্ড" : "পূর্ববর্তী কার্ড"
      , isNext ? "Sonraki kartlar" : "Önceki kartlar", isNext ? "Kartu berikutnya" : "Kartu sebelumnya", isNext ? "اگلے کارڈز" : "پچھلے کارڈز"));
    });
    $$(".popular-searches button").forEach((button) => {
      const english = { "الذكاء الاصطناعي": "Artificial intelligence", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const spanish = { "الذكاء الاصطناعي": "Inteligencia artificial", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const french = { "الذكاء الاصطناعي": "Intelligence artificielle", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const german = { "الذكاء الاصطناعي": "Künstliche Intelligenz", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const italian = { "الذكاء الاصطناعي": "Intelligenza artificiale", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const portuguese = { "الذكاء الاصطناعي": "Inteligência artificial", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const russian = { "الذكاء الاصطناعي": "Искусственный интеллект", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const chinese = { "الذكاء الاصطناعي": "人工智能", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const japanese = { "الذكاء الاصطناعي": "人工知能", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const korean = { "الذكاء الاصطناعي": "인공지능", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const hindi = { "الذكاء الاصطناعي": "कृत्रिम बुद्धिमत्ता", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const bengali = { "الذكاء الاصطناعي": "কৃত্রিম বুদ্ধিমত্তা", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const turkish = { "الذكاء الاصطناعي": "Yapay Zeka", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const indonesian = { "الذكاء الاصطناعي": "Kecerdasan buatan", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      const urdu = { "الذكاء الاصطناعي": "مصنوعی ذہانت", "Windows 11": "Windows 11", "Samsung": "Samsung" };
      button.textContent = language === "ur" ? (urdu[button.dataset.search] || button.dataset.search) : language === "id" ? (indonesian[button.dataset.search] || button.dataset.search) : language === "tr" ? (turkish[button.dataset.search] || button.dataset.search) : language === "bn" ? (bengali[button.dataset.search] || button.dataset.search) : language === "hi" ? (hindi[button.dataset.search] || button.dataset.search) : language === "ko" ? (korean[button.dataset.search] || button.dataset.search) : language === "ja" ? (japanese[button.dataset.search] || button.dataset.search) : language === "zh" ? (chinese[button.dataset.search] || button.dataset.search) : (language === "ru" ? (russian[button.dataset.search] || button.dataset.search) : (language === "pt" ? (portuguese[button.dataset.search] || button.dataset.search) : (language === "it" ? (italian[button.dataset.search] || button.dataset.search) : (language === "de" ? (german[button.dataset.search] || button.dataset.search) : (language === "fr" ? (french[button.dataset.search] || button.dataset.search) : (language === "es" ? spanish[button.dataset.search] || button.dataset.search : (language === "en" ? english[button.dataset.search] || button.dataset.search : button.dataset.search)))))));
    });
    renderCategories();
    renderLatest();
    renderTrending();
    renderHomeCollections();
    renderPublicationNotice();
    renderAlphabet();
    updateSavedCount();
    el.searchResults.hidden = true;

    const description = String(dictionary.metaDescription || dictionary.heroDescription || "").slice(0, 155);
    const descriptionNode = $('meta[name="description"]');
    if (descriptionNode) descriptionNode.content = description;
    window.FUNCTIVO_UPDATE_SEO?.({ lang: language, title: dictionary.title, description });
  }
  window.FUNCTIVO_APPLY_LANGUAGE = applyLanguage;

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastRegion.append(toast);
    window.setTimeout(() => toast.remove(), 2800);
  }

  function openModal({ title, kicker = "FUNCTIVO KNOWLEDGE HUB", body, shareText = "", onPrimary = null }) {
    state.lastFocus = document.activeElement;
    el.modalKicker.textContent = kicker;
    el.modalTitle.textContent = title;
    el.modalBody.innerHTML = body;
    el.modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    el.modalPrimary.textContent = t("ok");
    el.modalPrimary.onclick = () => {
      if (onPrimary) onPrimary();
      closeModal();
    };
    el.modalShare.textContent = t("share");
    el.modalShare.hidden = !shareText;
    el.modalShare.onclick = () => sharePage(title, shareText);
    window.setTimeout(() => el.modalClose.focus(), 30);
  }

  function closeModal() {
    if (el.modalBackdrop.hidden) return;
    el.modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
  }

  function openCategory(id, contextTitle = "") {
    if (!getCategory(id)) return;
    const target = new URL("category.html", window.location.href);
    target.searchParams.set("id", id);
    if (contextTitle) target.searchParams.set("q", contextTitle);
    target.searchParams.set("lang", state.language);
    window.location.href = target.href;
  }

  function openSaved() {
    window.location.href = `saved.html?lang=${encodeURIComponent(state.language)}`;
  }

  function toggleSaved(id) {
    if (state.saved.has(id)) {
      state.saved.delete(id);
      showToast(t("saveRemoved"));
    } else {
      state.saved.add(id);
      showToast(t("saveAdded"));
    }
    persistSaved();
    renderCategories();
  }

  async function sharePage(title, description) {
    const shareData = { title: `Functivo Knowledge Hub — ${title}`, text: description || title, url: window.location.href.split("#")[0] };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        showToast(t("shared"));
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        showToast(t("copied"));
      } else {
        showToast(t("shareUnavailable"));
      }
    } catch (error) {
      if (error?.name !== "AbortError") showToast(t("shareUnavailable"));
    }
  }

  function openLightbox(id) {
    const category = getCategory(id);
    const banner = $(`[data-category="${CSS.escape(id)}"]`);
    const artwork = banner?.querySelector(".visual-art");
    if (!category || !artwork) return;
    el.lightboxContent.innerHTML = "";
    const clone = artwork.cloneNode(true);
    clone.removeAttribute("role");
    clone.style.width = "78%";
    clone.style.height = "78%";
    el.lightboxContent.append(clone);
    el.lightboxCaption.textContent = localized(category, "visualLabel", "visualLabelEn");
    el.lightbox.hidden = false;
    document.body.classList.add("modal-open");
    el.lightboxClose.focus();
  }

  function closeLightbox() {
    if (el.lightbox.hidden) return;
    el.lightbox.hidden = true;
    el.lightboxContent.innerHTML = "";
    document.body.classList.remove("modal-open");
  }

  function normalize(value) {
    return value.toLocaleLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();
  }

  function searchMatches(query) {
    if (window.FUNCTIVO_SEARCH?.search) {
      return window.FUNCTIVO_SEARCH.search(query, { language: state.language, limit: 8 }).map((item) => ({
        ...item,
        recordType: item.type,
        title: item.titleAr,
        titleEn: item.titleEn,
        displayTitle: item.displayTitle,
        icon: item.icon || "⌕"
      }));
    }
    const term = normalize(query);
    if (!term) return [];
    return (DATA.searchRecords || []).filter((item) => normalize([item.title, item.titleEn, ...(item.keywords || [])].join(" ")).includes(term)).slice(0, 8);
  }

  function renderSearchResults(query) {
    const term = query.trim();
    if (!term) { el.searchResults.hidden = true; return; }
    const matches = searchMatches(term);
    if (!matches.length) {
      el.searchResults.innerHTML = `<div class="search-empty">${escapeHtml(t("searchEmpty"))}</div>`;
    } else {
      el.searchResults.innerHTML = matches.map((match, index) => {
        const category = getCategory(match.category);
        const p4Labels = {
          ar: { software: "برنامج", driver: "تعريف جهاز", os: "نظام تشغيل" },
          en: { software: "Software", driver: "Device driver", os: "Operating system" },
          es: { software: "Software", driver: "Controlador", os: "Sistema operativo" },
          fr: { software: "Logiciel", driver: "Pilote", os: "Système d'exploitation" },
          de: { software: "Software", driver: "Treiber", os: "Betriebssystem" },
          it: { software: "Software", driver: "Driver", os: "Sistema operativo" },
          pt: { software: "Software", driver: "Controlador", os: "Sistema operativo" },
          ru: { software: "ПО", driver: "Драйвер", os: "Операционная система" },
          zh: { software: "软件", driver: "设备驱动", os: "操作系统" },
          ja: { software: "ソフトウェア", driver: "デバイスドライバ", os: "OS" },
          ko: { software: "소프트웨어", driver: "디바이스 드라이버", os: "운영 체제" },
          hi: { software: "सॉफ्टवेयर", driver: "उपकरण ड्राइवर", os: "ऑपरेटिंग सिस्टम" },
          bn: { software: "সফটওয়্যার", driver: "ডিভাইস ড্রাইভার", os: "অপারেটিং সিস্টেম" },
          tr: { software: "Yazılım", driver: "Cihaz sürücüsü", os: "İşletim sistemi" },
          id: { software: "Perangkat lunak", driver: "Driver perangkat", os: "Sistem operasi" }
        };
        const recLabels = {
          ar: { definition: "تعريف", company: "شركة", brand: "علامة تجارية", device: "جهاز", product: "منتج" },
          en: { definition: "Definition", company: "Company", brand: "Brand", device: "Device", product: "Product" },
          es: { definition: "Definición", company: "Empresa", brand: "Marca", device: "Dispositivo", product: "Producto" },
          fr: { definition: "Définition", company: "Entreprise", brand: "Marque", device: "Appareil", product: "Produit" },
          de: { definition: "Definition", company: "Unternehmen", brand: "Marke", device: "Gerät", product: "Produkt" },
          it: { definition: "Definizione", company: "Azienda", brand: "Marchio", device: "Dispositivo", product: "Prodotto" },
          pt: { definition: "Definição", company: "Empresa", brand: "Marca", device: "Dispositivo", product: "Produto" },
          ru: { definition: "Определение", company: "Компания", brand: "Бренд", device: "Устройство", product: "Продукт" },
          zh: { definition: "定义", company: "公司", brand: "品牌", device: "设备", product: "产品" },
          ja: { definition: "定義", company: "企業", brand: "ブランド", device: "デバイス", product: "製品" },
          ko: { definition: "정의", company: "기업", brand: "브랜드", device: "디바이스", product: "제품" },
          hi: { definition: "परिभाषा", company: "कंपनी", brand: "ब्रांड", device: "उपकरण", product: "उत्पाद" },
          bn: { definition: "সংজ্ঞা", company: "প্রতিষ্ঠান", brand: "ব্র্যান্ড", device: "ডিভাইস", product: "পণ্য" },
          tr: { definition: "Tanım", company: "Şirket", brand: "Marka", device: "Cihaz", product: "Ürün" },
          id: { definition: "Definisi", company: "Perusahaan", brand: "Merek", device: "Perangkat", product: "Produk" }
        };
        const label = match.kind === "phase4"
          ? (p4Labels[state.language]?.[match.recordType] || pickLang("مرجع", "Reference", "Referencia", "Référence", "Referenz", "Riferimento", "Referência", "Справка", "参考", "リファレンス", "참고", "संदर्भ", "রেফারেন্স", "Referans", "Referensi", "حوالہ"))
          : match.kind === "record" ? (recLabels[state.language]?.[match.recordType] || pickLang("مرجع", "Reference", "Referencia", "Référence", "Referenz", "Riferimento", "Referência", "Справка", "参考", "リファレンス", "참고", "संदर्भ", "রেফারেন্স", "Referans", "Referensi", "حوالہ")) : (localized(category, "name", "en") || "");
        const attrs = match.kind === "phase4" ? `data-search-phase4="${escapeHtml(match.id)}" data-phase4-page="${escapeHtml(match.page)}"` : match.kind === "record" ? `data-search-record="${escapeHtml(match.slug || match.id)}" data-record-type="${escapeHtml(match.recordType)}"` : `data-search-category="${escapeHtml(match.category)}" data-search-title="${escapeHtml(match.displayTitle)}"`;
        return `<button class="search-result" type="button" data-suggestion-index="${index}" ${attrs}><span class="result-icon">${escapeHtml(match.icon || category?.icon || "⌕")}</span><span><strong>${escapeHtml(match.displayTitle)}</strong><small>${escapeHtml(label)}</small></span></button>`;
      }).join("");
    }
    el.searchResults.hidden = false;
  }

  function submitSearch() {
    const query = el.search.value.trim();
    if (!query) {
      el.search.focus();
      renderSearchResults("");
      showToast(t("noSearch"));
      return;
    }
    el.searchResults.hidden = true;
    const target = new URL("search.html", window.location.href);
    target.searchParams.set("q", query);
    target.searchParams.set("lang", state.language);
    window.location.href = target.href;
  }

  function openInfo(key) {
    const map = {
      about: ["aboutTitle", "aboutBody"],
      sources: ["sourcesTitle", "sourcesBody"],
      privacy: ["privacyTitle", "privacyBody"]
    };
    const entry = map[key];
    if (!entry) return;
    openModal({ title: t(entry[0]), kicker: "FUNCTIVO KNOWLEDGE HUB", body: `<p>${escapeHtml(t(entry[1]))}</p>` });
  }

  function openAlphabet(letter) {
    const q = normalize(letter);
    const items = [];
    const rankMatch = (text) => {
      const n = normalize(text);
      if (!n) return 0;
      if (n.startsWith(q)) return 2;
      if (n.includes(q)) return 1;
      return 0;
    };
    DATA.categories.forEach((category) => {
      const label = localized(category, "name", "en");
      const rank = rankMatch(label);
      if (rank) items.push({ rank, label, href: `category.html?id=${encodeURIComponent(category.id)}&lang=${encodeURIComponent(state.language)}` });
    });
    const topics = window.FUNCTIVO_TAXONOMY?.topics || [];
    const taxLocaleById = {
      es: window.FUNCTIVO_TAXONOMY_ES?.byId,
      fr: window.FUNCTIVO_TAXONOMY_FR?.byId,
      de: window.FUNCTIVO_TAXONOMY_DE?.byId,
      it: window.FUNCTIVO_TAXONOMY_IT?.byId,
      pt: window.FUNCTIVO_TAXONOMY_PT?.byId,
      ru: window.FUNCTIVO_TAXONOMY_RU?.byId,
      zh: window.FUNCTIVO_TAXONOMY_ZH?.byId,
      ja: window.FUNCTIVO_TAXONOMY_JA?.byId,
      ko: window.FUNCTIVO_TAXONOMY_KO?.byId,
      hi: window.FUNCTIVO_TAXONOMY_HI?.byId,
      bn: window.FUNCTIVO_TAXONOMY_BN?.byId,
      tr: window.FUNCTIVO_TAXONOMY_TR?.byId,
      id: window.FUNCTIVO_TAXONOMY_ID?.byId,
      ur: window.FUNCTIVO_TAXONOMY_UR?.byId
    }[state.language] || {};
    topics.forEach((topic) => {
      const cap = state.language.charAt(0).toUpperCase() + state.language.slice(1);
      const label = taxLocaleById[topic.id]?.title || taxLocaleById[topic.id]?.[`title${cap}`] || localized(topic, "title", "titleEn");
      const rank = rankMatch(label);
      if (rank) items.push({ rank, label, href: `topic.html?id=${encodeURIComponent(topic.id)}&lang=${encodeURIComponent(state.language)}` });
    });
    const records = (window.FUNCTIVO_RECORDS?.records || []).filter((r) => window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(r) === true);
    const recLocaleById = {
      es: window.FUNCTIVO_RECORDS_ES?.byId,
      fr: window.FUNCTIVO_RECORDS_FR?.byId,
      de: window.FUNCTIVO_RECORDS_DE?.byId,
      it: window.FUNCTIVO_RECORDS_IT?.byId,
      pt: window.FUNCTIVO_RECORDS_PT?.byId,
      ru: window.FUNCTIVO_RECORDS_RU?.byId,
      zh: window.FUNCTIVO_RECORDS_ZH?.byId,
      ja: window.FUNCTIVO_RECORDS_JA?.byId,
      ko: window.FUNCTIVO_RECORDS_KO?.byId,
      hi: window.FUNCTIVO_RECORDS_HI?.byId,
      bn: window.FUNCTIVO_RECORDS_BN?.byId,
      tr: window.FUNCTIVO_RECORDS_TR?.byId,
      id: window.FUNCTIVO_RECORDS_ID?.byId,
      ur: window.FUNCTIVO_RECORDS_UR?.byId
    }[state.language] || {};
    records.forEach((rec) => {
      const label = recLocaleById[rec.id]?.title || localized(rec, "title", "titleEn");
      const rank = rankMatch(label);
      if (rank) items.push({ rank, label, href: `record.html?type=${encodeURIComponent(rec.type)}&id=${encodeURIComponent(rec.slug || rec.id)}&lang=${encodeURIComponent(state.language)}` });
    });
    items.sort((a, b) => b.rank - a.rank || a.label.localeCompare(b.label, state.language));
    const shown = items.slice(0, 14);
    const searchUrl = `search.html?q=${encodeURIComponent(letter)}&lang=${encodeURIComponent(state.language)}`;
    const browseAllLabel = pickLang(`ابحث عن «${escapeHtml(letter)}» في كل المحتوى`, `Search all for “${escapeHtml(letter)}”`, `Buscar «${escapeHtml(letter)}» en todo`, `Tout rechercher pour « ${escapeHtml(letter)} »`, `Nach „${escapeHtml(letter)}“ suchen`, `Cerca «${escapeHtml(letter)}» ovunque`, `Pesquisar por «${escapeHtml(letter)}»`, `Искать «${escapeHtml(letter)}» везде`, `在全部内容中搜索“${escapeHtml(letter)}”`, `「${escapeHtml(letter)}」をすべて検索`, `전체에서 「${escapeHtml(letter)}」 검색`, `सभी सामग्री में “${escapeHtml(letter)}” खोजें`, `সব বিষয়বস্তুতে “${escapeHtml(letter)}” খুঁজুন`, `Tüm içerikte “${escapeHtml(letter)}” ara`, `Cari “${escapeHtml(letter)}” di semua konten`, `تمام مواد میں “${escapeHtml(letter)}” تلاش کریں`);
    const body = shown.length
      ? `<p>${pickLang(`موضوعات ومجالات مرتبطة بحرف «${escapeHtml(letter)}»`, `Entries matching “${escapeHtml(letter)}”`, `Entradas relacionadas con «${escapeHtml(letter)}»`, `Entrées associées à « ${escapeHtml(letter)} »`, `Einträge für „${escapeHtml(letter)}“`, `Voci correlate a «${escapeHtml(letter)}»`, `Entradas para «${escapeHtml(letter)}»`, `Материалы на букву «${escapeHtml(letter)}»`, `与“${escapeHtml(letter)}”相关的条目`, `「${escapeHtml(letter)}」に一致する項目`, `「${escapeHtml(letter)}」과(와) 일치하는 항목`, `“${escapeHtml(letter)}” से मेल खाने वाली प्रविष्टियाँ`, `“${escapeHtml(letter)}” অক্ষরের সঙ্গে মিল থাকা এন্ট্রিসমূহ`, `“${escapeHtml(letter)}” ile eşleşen kayıtlar`, `Entri yang cocok dengan “${escapeHtml(letter)}”`, `“${escapeHtml(letter)}” سے مطابقت رکھنے والے اندراجات`)}</p><div class="modal-tag-list">${shown.map((entry) => `<a href="${escapeHtml(entry.href)}">${escapeHtml(entry.label)}</a>`).join("")}</div><div class="modal-alphabet-actions"><a class="action-button primary" href="${escapeHtml(searchUrl)}">${browseAllLabel} ↗</a></div>`
      : `<p>${pickLang(`لا توجد مجالات مفهرسة لهذا الحرف في المعاينة الحالية.`, `No indexed field begins with “${escapeHtml(letter)}” in this preview.`, `No hay áreas indexadas para «${escapeHtml(letter)}» en esta vista.`, `Aucun domaine indexé pour « ${escapeHtml(letter)} » dans cet aperçu.`, `In dieser Vorschau sind keine Bereiche für „${escapeHtml(letter)}“ indiziert.`, `Nessun campo indicizzato per «${escapeHtml(letter)}» in questa anteprima.`, `Não existem áreas indexadas para «${escapeHtml(letter)}» nesta pré-visualização.`, `В этом обзоре нет разделов для буквы «${escapeHtml(letter)}».`, `当前预览中没有与“${escapeHtml(letter)}”匹配的已索引领域。`, `現在のプレビューでは「${escapeHtml(letter)}」に一致する分野はありません。`, `현재 미리보기에서는 「${escapeHtml(letter)}」과(와) 일치하는 색인 분야가 없습니다.`, `इस पूर्वावलोकन में “${escapeHtml(letter)}” से शुरू होने वाला कोई अनुक्रमित क्षेत्र नहीं है।`, `এই প্রিভিউতে “${escapeHtml(letter)}” দিয়ে শুরু হওয়া কোনো সূচিবদ্ধ ক্ষেত্র নেই।`, `Bu önizlemede “${escapeHtml(letter)}” ile başlayan dizinlenmiş bir alan yok.`, `Tidak ada bidang terindeks yang diawali “${escapeHtml(letter)}” dalam pratinjau ini.`, `اس پیش نظارہ میں “${escapeHtml(letter)}” سے شروع ہونے والا کوئی شعبہ موجود نہیں۔`)}</p><div class="modal-alphabet-actions"><a class="action-button primary" href="${escapeHtml(searchUrl)}">${browseAllLabel} ↗</a></div>`;
    openModal({ title: pickLang(`تصفّح حرف ${letter}`, `Browse: ${letter}`, `Explorar: ${letter}`, `Parcourir : ${letter}`, `Durchsuchen: ${letter}`, `Sfoglia: ${letter}`, `Explorar: ${letter}`, `Обзор: ${letter}`, `浏览：${letter}`, `表示：${letter}`, `탐색: ${letter}`, `ब्राउज़ करें: ${letter}`, `দেখুন: ${letter}`, `Göz at: ${letter}`, `Telusuri: ${letter}`, `دیکھیں: ${letter}`), body, shareText: "" });
  }

  function handleDocumentClick(event) {
    const target = event.target.closest("button, a, [data-lightbox], .latest-card");
    if (!target) return;
    if (target.matches("[data-deck-control]")) {
      moveDeck(target);
      return;
    }
    if (target.matches("[data-open-category]")) { openCategory(target.dataset.openCategory); return; }
    if (target.matches("[data-save-category]")) { toggleSaved(target.dataset.saveCategory); return; }
    if (target.matches("[data-share-category]")) {
      const category = getCategory(target.dataset.shareCategory);
      if (category) sharePage(localized(category, "name", "en"), localized(category, "description", "descriptionEn"));
      return;
    }
    if (target.matches("[data-lightbox]")) { openLightbox(target.dataset.lightbox); return; }
    if (target.matches("[data-search-record]")) { window.location.href = `record.html?type=${encodeURIComponent(target.dataset.recordType)}&id=${encodeURIComponent(target.dataset.searchRecord)}&lang=${encodeURIComponent(state.language)}`; return; }
    if (target.matches("[data-search-phase4]")) { window.location.href = `${target.dataset.phase4Page}.html?id=${encodeURIComponent(target.dataset.searchPhase4)}&lang=${encodeURIComponent(state.language)}`; return; }
    if (target.matches("[data-search-category]")) {
      const title = target.dataset.searchTitle;
      el.searchResults.hidden = true;
      const taxonomy = window.FUNCTIVO_TAXONOMY?.topics || [];
      const taxLocaleById = {
        es: window.FUNCTIVO_TAXONOMY_ES?.byId, fr: window.FUNCTIVO_TAXONOMY_FR?.byId, de: window.FUNCTIVO_TAXONOMY_DE?.byId,
        it: window.FUNCTIVO_TAXONOMY_IT?.byId, pt: window.FUNCTIVO_TAXONOMY_PT?.byId, ru: window.FUNCTIVO_TAXONOMY_RU?.byId,
        zh: window.FUNCTIVO_TAXONOMY_ZH?.byId, ja: window.FUNCTIVO_TAXONOMY_JA?.byId, ko: window.FUNCTIVO_TAXONOMY_KO?.byId,
        hi: window.FUNCTIVO_TAXONOMY_HI?.byId,
        bn: window.FUNCTIVO_TAXONOMY_BN?.byId,
        tr: window.FUNCTIVO_TAXONOMY_TR?.byId,
        id: window.FUNCTIVO_TAXONOMY_ID?.byId,
        ur: window.FUNCTIVO_TAXONOMY_UR?.byId
      }[state.language] || {};
      const normalize = (value) => String(value || "").toLocaleLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();
      const match = taxonomy.find((item) => normalize(taxLocaleById[item.id]?.title || "") === normalize(title) || normalize(item.title) === normalize(title) || normalize(item.titleEn) === normalize(title) || (item.keywords || []).some((word) => normalize(word) === normalize(title)));
      if (match) window.location.href = `topic.html?id=${encodeURIComponent(match.id)}&lang=${encodeURIComponent(state.language)}`;
      else openCategory(target.dataset.searchCategory, title);
      return;
    }
    if (target.matches("[data-search]")) {
      el.search.value = target.dataset.search;
      window.FUNCTIVO_SYNC_SEARCH_CLEAR?.();
      submitSearch();
      return;
    }
    if (target.matches("[data-modal]")) { event.preventDefault(); openInfo(target.dataset.modal); return; }
    if (target.matches("[data-alphabet]")) { openAlphabet(target.dataset.alphabet); return; }
    if (target.matches("[data-saved-open]")) { const id = target.dataset.savedOpen; closeModal(); window.setTimeout(() => openCategory(id), 30); }
  }

  function bindEvents() {
    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k" && !document.getElementById("phase9SearchOverlay")) { event.preventDefault(); el.search.focus(); }
      if (event.key === "Escape") {
        closeModal(); closeLightbox(); el.searchResults.hidden = true;
        el.languagePopover.hidden = true; el.languageButton.setAttribute("aria-expanded", "false");
        el.mobileMenu.classList.remove("is-open"); el.mobileMenuButton.setAttribute("aria-expanded", "false");
      }
      if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-lightbox]")) { event.preventDefault(); openLightbox(event.target.dataset.lightbox); }
      if ((event.key === "Enter" || event.key === " ") && event.target.matches(".latest-card")) { event.preventDefault(); openCategory(event.target.dataset.openCategory); }
    });
    let searchTimer = 0;
    el.search.addEventListener("input", () => {
      window.clearTimeout(searchTimer);
      const val = el.search.value;
      if (!val.trim()) { renderSearchResults(""); return; }
      searchTimer = window.setTimeout(() => renderSearchResults(el.search.value), 45);
    });
    el.search.addEventListener("focus", () => { window.FUNCTIVO_SEARCH?.warmup?.(state.language); if (el.search.value.trim()) renderSearchResults(el.search.value); });
    el.search.addEventListener("keydown", (event) => {
      const suggestions = $$(".search-result", el.searchResults);
      const active = suggestions.findIndex((node) => node.classList.contains("is-active"));
      if (event.key === "ArrowDown" && !el.searchResults.hidden && suggestions.length) {
        event.preventDefault();
        const next = Math.min(suggestions.length - 1, active + 1);
        suggestions.forEach((node, index) => node.classList.toggle("is-active", index === next));
        suggestions[next].scrollIntoView?.({ block: "nearest" });
      } else if (event.key === "ArrowUp" && !el.searchResults.hidden && suggestions.length) {
        event.preventDefault();
        const next = Math.max(0, active < 0 ? suggestions.length - 1 : active - 1);
        suggestions.forEach((node, index) => node.classList.toggle("is-active", index === next));
        suggestions[next].scrollIntoView?.({ block: "nearest" });
      } else if (event.key === "Enter") {
        event.preventDefault();
        const selected = suggestions.find((node) => node.classList.contains("is-active"));
        if (selected) selected.click(); else submitSearch();
      }
      if (event.key === "Escape") el.searchResults.hidden = true;
    });
    $("#searchSubmit").addEventListener("click", submitSearch);
    $("#savedButton").addEventListener("click", openSaved);
    el.modalClose.addEventListener("click", closeModal);
    el.modalBackdrop.addEventListener("click", (event) => { if (event.target === el.modalBackdrop) closeModal(); });
    el.lightboxClose.addEventListener("click", closeLightbox);
    el.lightbox.addEventListener("click", (event) => { if (event.target === el.lightbox) closeLightbox(); });
    el.languageButton.addEventListener("click", () => {
      const open = el.languagePopover.hidden;
      el.languagePopover.hidden = !open;
      el.languageButton.setAttribute("aria-expanded", String(open));
    });
    el.languagePopover.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lang]");
      if (!button) return;
      applyLanguage(button.dataset.lang);
      el.languagePopover.hidden = true;
      el.languageButton.setAttribute("aria-expanded", "false");
    });
    el.mobileMenuButton.addEventListener("click", () => {
      const open = !el.mobileMenu.classList.contains("is-open");
      el.mobileMenu.classList.toggle("is-open", open);
      el.mobileMenuButton.setAttribute("aria-expanded", String(open));
    });
    el.mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) { el.mobileMenu.classList.remove("is-open"); el.mobileMenuButton.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".language-menu-wrap")) { el.languagePopover.hidden = true; el.languageButton.setAttribute("aria-expanded", "false"); }
      if (!event.target.closest(".search-panel")) el.searchResults.hidden = true;
    });
  }

  function openInfoFromHash() {
    const key = window.location.hash.slice(1).toLowerCase();
    if (["about", "sources", "privacy"].includes(key)) openInfo(key);
  }

  function init() {
    loadSaved();
    applyLanguage(initialLanguage);
    bindEvents();
    updateSavedCount();
    $("#currentYear").textContent = String(new Date().getFullYear());
    window.addEventListener("hashchange", openInfoFromHash);
    if (window.location.hash) openInfoFromHash();
  }

  init();
})();
