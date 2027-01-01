/* Functivo Knowledge Hub — Phase 5:
   1. Service Worker registration (/sw.js)
   2. Offline reading cache for saved records (automatic + one-click on saved.html)
   3. In-app install prompt (Chromium/Android/Desktop + guided iOS Safari)
   4. Non-intrusive offline connectivity indicator */
(() => {
  const SUPPORTED_LOCALES = ["ar", "en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"];
  const OVERLAY_LOCALES = SUPPORTED_LOCALES.filter(l => l !== "ar");
  const LANG_KEY = "functivo-knowledge-hub:language-v1";
  const SAVED_RECORD_KEY = "functivo-knowledge-hub:saved-records-v1";
  const SAVED_TOPIC_KEY = "functivo-knowledge-hub:saved-topics-v2";
  const INSTALL_DISMISSED_KEY = "functivo-knowledge-hub:pwa-install-dismissed-v1";
  const RAW_BASE_PATH = String(window.FUNCTIVO_SITE_CONFIG?.basePath ?? "/hub").trim();
  const BASE_PATH = RAW_BASE_PATH && RAW_BASE_PATH !== "/" ? `/${RAW_BASE_PATH.replace(/^\/+|\/+$/g, "")}` : "";
  const withBase = (p) => `${BASE_PATH}${p.startsWith("/") ? p : `/${p}`}`;

  const COPY = Object.freeze({
    ar: {
      offlineTitle: "مكتبة القراءة دون اتصال",
      offlineCount: (n) => `${n} موردًا مخزنًا للقراءة دون اتصال`,
      offlineAction: "تخزين المحفوظات للقراءة",
      offlineWorking: "جارٍ التخزين...",
      offlineDone: (n) => `تم تجهيز ${n} موردًا للقراءة دون اتصال`,
      offlineEmpty: "احفظ سجلات أو موضوعات أولًا لتخزينها دون اتصال.",
      installTitle: "ثبّت Functivo كتطبيق",
      installText: "وصول أسرع وقراءة السجلات المحفوظة دون اتصال.",
      installBtn: "تثبيت",
      iosBtn: "طريقة التثبيت",
      iosTitle: "التثبيت على iPhone / iPad",
      iosSteps: "اضغط على زر المشاركة في Safari ثم اختر «إضافة إلى الشاشة الرئيسية».",
      close: "إغلاق",
      offlineToast: "أنت غير متصل — يتم عرض المحتوى المخزّن مؤقتًا."
    },
    en: {
      offlineTitle: "Offline Reading Library",
      offlineCount: (n) => `${n} items cached for offline reading`,
      offlineAction: "Cache saved for offline",
      offlineWorking: "Caching...",
      offlineDone: (n) => `Prepared ${n} items for offline reading`,
      offlineEmpty: "Save records or topics first to cache them offline.",
      installTitle: "Install Functivo",
      installText: "Faster launch and offline access to saved entries.",
      installBtn: "Install",
      iosBtn: "How to install",
      iosTitle: "Install on iPhone / iPad",
      iosSteps: "Tap Share in Safari, then choose Add to Home Screen.",
      close: "Close",
      offlineToast: "Offline mode — showing cached content."
    },
    es: {
      offlineTitle: "Biblioteca sin conexión",
      offlineCount: (n) => `${n} elementos guardados sin conexión`,
      offlineAction: "Guardar para leer sin conexión",
      offlineWorking: "Guardando...",
      offlineDone: (n) => `${n} elementos listos sin conexión`,
      offlineEmpty: "Guarda fichas o temas primero para leerlos sin conexión.",
      installTitle: "Instalar Functivo",
      installText: "Acceso rápido y lectura sin conexión.",
      installBtn: "Instalar",
      iosBtn: "Cómo instalar",
      iosTitle: "Instalar en iPhone / iPad",
      iosSteps: "Pulsa Compartir en Safari y elige Añadir a pantalla de inicio.",
      close: "Cerrar",
      offlineToast: "Sin conexión — mostrando contenido en caché."
    },
    fr: {
      offlineTitle: "Bibliothèque hors ligne",
      offlineCount: (n) => `${n} éléments prêts hors ligne`,
      offlineAction: "Préparer hors ligne",
      offlineWorking: "Mise en cache...",
      offlineDone: (n) => `${n} éléments prêts hors ligne`,
      offlineEmpty: "Enregistrez des fiches ou sujets pour les lire hors ligne.",
      installTitle: "Installer Functivo",
      installText: "Accès rapide et lecture hors ligne.",
      installBtn: "Installer",
      iosBtn: "Comment installer",
      iosTitle: "Installer sur iPhone / iPad",
      iosSteps: "Touchez Partager dans Safari puis Sur l’écran d’accueil.",
      close: "Fermer",
      offlineToast: "Hors ligne — affichage du contenu en cache."
    },
    de: {
      offlineTitle: "Offline-Lesebibliothek",
      offlineCount: (n) => `${n} Elemente offline verfügbar`,
      offlineAction: "Für Offline speichern",
      offlineWorking: "Wird gespeichert...",
      offlineDone: (n) => `${n} Elemente offline bereit`,
      offlineEmpty: "Speichern Sie zuerst Einträge oder Themen für offline.",
      installTitle: "Functivo installieren",
      installText: "Schneller Start und Offline-Lesen.",
      installBtn: "Installieren",
      iosBtn: "Anleitung",
      iosTitle: "Auf iPhone / iPad installieren",
      iosSteps: "Tippen Sie in Safari auf Teilen und dann Zum Home-Bildschirm.",
      close: "Schließen",
      offlineToast: "Offline-Modus — gespeicherte Inhalte werden angezeigt."
    },
    it: {
      offlineTitle: "Libreria offline",
      offlineCount: (n) => `${n} elementi pronti offline`,
      offlineAction: "Salva per offline",
      offlineWorking: "Salvataggio...",
      offlineDone: (n) => `${n} elementi pronti offline`,
      offlineEmpty: "Salva prima schede o argomenti per leggerli offline.",
      installTitle: "Installa Functivo",
      installText: "Avvio rapido e lettura offline.",
      installBtn: "Installa",
      iosBtn: "Come installare",
      iosTitle: "Installa su iPhone / iPad",
      iosSteps: "Tocca Condividi in Safari, poi Aggiungi alla schermata Home.",
      close: "Chiudi",
      offlineToast: "Modalità offline — contenuti in cache attivi."
    },
    pt: {
      offlineTitle: "Biblioteca offline",
      offlineCount: (n) => `${n} itens prontos offline`,
      offlineAction: "Guardar para offline",
      offlineWorking: "A guardar...",
      offlineDone: (n) => `${n} itens prontos offline`,
      offlineEmpty: "Guarde fichas ou temas primeiro para ler offline.",
      installTitle: "Instalar Functivo",
      installText: "Acesso rápido e leitura offline.",
      installBtn: "Instalar",
      iosBtn: "Como instalar",
      iosTitle: "Instalar no iPhone / iPad",
      iosSteps: "Toque em Partilhar no Safari e escolha Ecrã principal.",
      close: "Fechar",
      offlineToast: "Modo offline — a mostrar conteúdo em cache."
    },
    ru: {
      offlineTitle: "Офлайн-библиотека",
      offlineCount: (n) => `Доступно офлайн: ${n}`,
      offlineAction: "Сохранить для офлайн",
      offlineWorking: "Сохранение...",
      offlineDone: (n) => `Готово для офлайн: ${n}`,
      offlineEmpty: "Сначала сохраните записи или темы.",
      installTitle: "Установить Functivo",
      installText: "Быстрый запуск и чтение без сети.",
      installBtn: "Установить",
      iosBtn: "Как установить",
      iosTitle: "Установка на iPhone / iPad",
      iosSteps: "Нажмите «Поделиться» в Safari и выберите «На экран “Домой”».",
      close: "Закрыть",
      offlineToast: "Офлайн-режим — показаны сохранённые данные."
    },
    zh: {
      offlineTitle: "离线阅读库",
      offlineCount: (n) => `已缓存 ${n} 项离线资源`,
      offlineAction: "缓存已保存内容",
      offlineWorking: "正在缓存...",
      offlineDone: (n) => `已为离线阅读准备 ${n} 项`,
      offlineEmpty: "请先保存条目或主题，再进行离线缓存。",
      installTitle: "安装 Functivo",
      installText: "启动更快，离线阅读已保存条目。",
      installBtn: "安装",
      iosBtn: "安装方法",
      iosTitle: "在 iPhone / iPad 上安装",
      iosSteps: "在 Safari 点击“分享”，然后选择“添加到主屏幕”。",
      close: "关闭",
      offlineToast: "离线模式 — 正在使用缓存内容。"
    },
    ja: {
      offlineTitle: "オフラインライブラリ",
      offlineCount: (n) => `${n} 件をオフライン保存済み`,
      offlineAction: "保存済みをオフライン化",
      offlineWorking: "保存中...",
      offlineDone: (n) => `${n} 件をオフライン対応にしました`,
      offlineEmpty: "先に項目やトピックを保存してください。",
      installTitle: "Functivo をインストール",
      installText: "素早い起動とオフライン閲覧。",
      installBtn: "インストール",
      iosBtn: "手順を見る",
      iosTitle: "iPhone / iPad にインストール",
      iosSteps: "Safari の共有から「ホーム画面に追加」を選択してください。",
      close: "閉じる",
      offlineToast: "オフライン — キャッシュを表示しています。"
    },
    ko: {
      offlineTitle: "오프라인 읽기 보관함",
      offlineCount: (n) => `오프라인 저장됨: ${n}개`,
      offlineAction: "오프라인으로 저장",
      offlineWorking: "저장 중...",
      offlineDone: (n) => `${n}개 항목이 오프라인 준비됨`,
      offlineEmpty: "먼저 항목이나 주제를 저장해 주세요.",
      installTitle: "Functivo 설치",
      installText: "빠른 실행 및 오프라인 읽기.",
      installBtn: "설치",
      iosBtn: "설치 방법",
      iosTitle: "iPhone / iPad에 설치",
      iosSteps: "Safari 공유 메뉴에서 ‘홈 화면에 추가’를 선택하세요.",
      close: "닫기",
      offlineToast: "오프라인 모드 — 캐시된 콘텐츠를 표시합니다."
    },
    hi: {
      offlineTitle: "ऑफ़लाइन पठन लाइब्रेरी",
      offlineCount: (n) => `${n} आइटम ऑफ़लाइन उपलब्ध`,
      offlineAction: "ऑफ़लाइन के लिए सहेजें",
      offlineWorking: "सहेजा जा रहा है...",
      offlineDone: (n) => `${n} आइटम ऑफ़लाइन तैयार`,
      offlineEmpty: "पहले कुछ प्रविष्टियाँ या विषय सहेजें।",
      installTitle: "Functivo इंस्टॉल करें",
      installText: "तेज़ पहुँच और ऑफ़लाइन पठन।",
      installBtn: "इंस्टॉल करें",
      iosBtn: "कैसे इंस्टॉल करें",
      iosTitle: "iPhone / iPad पर इंस्टॉल करें",
      iosSteps: "Safari में Share दबाएँ और Add to Home Screen चुनें।",
      close: "बंद करें",
      offlineToast: "ऑफ़लाइन मोड — कैश सामग्री दिखाई जा रही है।"
    },
    bn: {
      offlineTitle: "অফলাইন পড়ার লাইব্রেরি",
      offlineCount: (n) => `${n}টি আইটেম অফলাইনে সংরক্ষিত`,
      offlineAction: "অফলাইনের জন্য সংরক্ষণ",
      offlineWorking: "সংরক্ষণ হচ্ছে...",
      offlineDone: (n) => `${n}টি আইটেম অফলাইনে প্রস্তুত`,
      offlineEmpty: "প্রথমে এন্ট্রি বা বিষয় সংরক্ষণ করুন।",
      installTitle: "Functivo ইনস্টল করুন",
      installText: "দ্রুত চালু ও অফলাইনে পড়ার সুবিধা।",
      installBtn: "ইনস্টল করুন",
      iosBtn: "কিভাবে করবেন",
      iosTitle: "iPhone / iPad-এ ইনস্টল করুন",
      iosSteps: "Safari-তে Share ট্যাপ করে Add to Home Screen নির্বাচন করুন।",
      close: "বন্ধ করুন",
      offlineToast: "অফলাইন মোড — ক্যাশ করা বিষয়বস্তু দেখানো হচ্ছে।"
    },
    tr: {
      offlineTitle: "Çevrimdışı Okuma Kitaplığı",
      offlineCount: (n) => `Çevrimdışı hazır: ${n} öğe`,
      offlineAction: "Çevrimdışı için önbelleğe al",
      offlineWorking: "Önbelleğe alınıyor...",
      offlineDone: (n) => `${n} öğe çevrimdışı için hazırlandı`,
      offlineEmpty: "Önce kayıt veya konu kaydedin.",
      installTitle: "Functivo’yu Yükle",
      installText: "Hızlı açılış ve çevrimdışı okuma.",
      installBtn: "Yükle",
      iosBtn: "Nasıl yüklenir",
      iosTitle: "iPhone / iPad’e Yükle",
      iosSteps: "Safari’de Paylaş’a dokunun ve Ana Ekrana Ekle’yi seçin.",
      close: "Kapat",
      offlineToast: "Çevrimdışı mod — önbellekteki içerik gösteriliyor."
    },
    id: {
      offlineTitle: "Pustaka Baca Offline",
      offlineCount: (n) => `${n} item tersimpan untuk dibaca offline`,
      offlineAction: "Simpan untuk baca offline",
      offlineWorking: "Menyimpan...",
      offlineDone: (n) => `${n} item siap dibaca offline`,
      offlineEmpty: "Simpan catatan atau topik terlebih dahulu untuk caching offline.",
      installTitle: "Pasang Functivo",
      installText: "Akses lebih cepat dan baca catatan tersimpan secara offline.",
      installBtn: "Pasang",
      iosBtn: "Cara memasang",
      iosTitle: "Pasang di iPhone / iPad",
      iosSteps: "Ketuk Bagikan di Safari, lalu pilih Tambah ke Layar Utama.",
      close: "Tutup",
      offlineToast: "Mode offline — menampilkan konten dari cache."
    },
    ur: {
      offlineTitle: "آف لائن مطالعہ لائبریری",
      offlineCount: (n) => `${n} آئٹمز آف لائن مطالعے کے لیے محفوظ ہیں`,
      offlineAction: "آف لائن مطالعے کے لیے محفوظ کریں",
      offlineWorking: "محفوظ کیا جا رہا ہے...",
      offlineDone: (n) => `${n} آئٹمز آف لائن مطالعے کے لیے تیار ہیں`,
      offlineEmpty: "آف لائن محفوظ کرنے کے لیے پہلے ریکارڈز یا موضوعات محفوظ کریں۔",
      installTitle: "Functivo انسٹال کریں",
      installText: "تیز تر رسائی اور محفوظ ریکارڈز کا آف لائن مطالعہ۔",
      installBtn: "انسٹال کریں",
      iosBtn: "انسٹال کرنے کا طریقہ",
      iosTitle: "iPhone / iPad پر انسٹال کریں",
      iosSteps: "Safari میں Share بٹن پر ٹیپ کریں، پھر «Add to Home Screen» منتخب کریں۔",
      close: "بند کریں",
      offlineToast: "آپ آف لائن ہیں — محفوظ شدہ مواد دکھایا جا رہا ہے۔"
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

  function readJsonArray(key) {
    try {
      const parsed = JSON.parse(window.localStorage?.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed.filter(Boolean).map(String) : [];
    } catch {
      return [];
    }
  }

  function collectSavedUrls(lang = activeLanguage()) {
    const recordIds = readJsonArray(SAVED_RECORD_KEY);
    const topicIds = readJsonArray(SAVED_TOPIC_KEY);
    const urls = new Set();

    if (recordIds.length || topicIds.length) {
      urls.add(withBase("/saved.html"));
      urls.add(withBase("/record.html"));
      urls.add(withBase("/topic.html"));
      urls.add(withBase("/src/records-data.js"));
      if (OVERLAY_LOCALES.includes(lang)) {
        const loader = window.FUNCTIVO_LANG_LOADER;
        if (loader?.overlayPath) {
          urls.add(withBase(`/${loader.overlayPath("records", lang)}`));
          urls.add(withBase(`/${loader.overlayPath("taxonomy", lang)}`));
        } else {
          urls.add(withBase(`/src/records-${lang}.js`));
          urls.add(withBase(`/src/taxonomy-${lang}.js`));
        }
      }
    }

    const records = window.FUNCTIVO_RECORDS?.records || [];
    const byId = new Map();
    for (const r of records) {
      if (r && r.id) byId.set(String(r.id), r);
    }
    for (const id of recordIds) {
      const rec = byId.get(id);
      const type = rec?.type || "definition";
      urls.add(withBase(`/record.html?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}&lang=${encodeURIComponent(lang)}`));
    }
    for (const id of topicIds) {
      urls.add(withBase(`/topic.html?id=${encodeURIComponent(id)}&lang=${encodeURIComponent(lang)}`));
    }
    return [...urls];
  }

  function sendSwMessage(payload) {
    return new Promise((resolve) => {
      if (!("serviceWorker" in navigator)) {
        resolve(null);
        return;
      }
      navigator.serviceWorker.ready.then((reg) => {
        const target = reg.active || navigator.serviceWorker.controller;
        if (!target) {
          resolve(null);
          return;
        }
        const channel = new MessageChannel();
        const timer = window.setTimeout(() => resolve(null), 6000);
        channel.port1.onmessage = (event) => {
          window.clearTimeout(timer);
          resolve(event.data || null);
        };
        try {
          target.postMessage(payload, [channel.port2]);
        } catch {
          window.clearTimeout(timer);
          resolve(null);
        }
      }).catch(() => resolve(null));
    });
  }

  async function cacheSavedForOffline(lang = activeLanguage()) {
    const urls = collectSavedUrls(lang);
    if (!urls.length) return { cached: 0, failed: 0, total: 0, empty: true };
    const result = await sendSwMessage({ type: "CACHE_SAVED_URLS", urls });
    return result || { cached: 0, failed: urls.length, total: 0 };
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (window.location.protocol !== "https:" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
      return;
    }
    window.addEventListener("load", () => {
      navigator.serviceWorker.register(withBase("/sw.js"), { scope: `${BASE_PATH}/` }).catch(() => {});
    }, { once: true });
  }

  /* ---------- saved.html Offline Library Bar ---------- */
  function renderOfflineBar() {
    const isSavedPage = /(^|\/)saved\.html$/i.test(window.location.pathname);
    if (!isSavedPage) return;
    const content = document.getElementById("pageContent");
    if (!content) return;
    const lang = activeLanguage();
    const t = copyFor(lang);

    let bar = document.getElementById("fkhOfflineBar");
    if (!bar) {
      bar = document.createElement("section");
      bar.id = "fkhOfflineBar";
      bar.className = "fkh-offline-bar";
      content.prepend(bar);
    }
    bar.innerHTML = `
      <div class="fkh-offline-copy">
        <strong class="fkh-offline-title">${t.offlineTitle}</strong>
        <span class="fkh-offline-status" id="fkhOfflineStatus">${t.offlineCount(0)}</span>
      </div>
      <button type="button" class="fkh-offline-btn" id="fkhCacheSavedBtn">${t.offlineAction}</button>
    `;

    const statusEl = bar.querySelector("#fkhOfflineStatus");
    const btn = bar.querySelector("#fkhCacheSavedBtn");

    sendSwMessage({ type: "GET_SAVED_CACHE_COUNT" }).then((reply) => {
      if (reply && typeof reply.total === "number" && statusEl) {
        statusEl.textContent = copyFor(activeLanguage()).offlineCount(reply.total);
      }
    });

    if (btn) {
      btn.addEventListener("click", async () => {
        const currentCopy = copyFor(activeLanguage());
        btn.disabled = true;
        btn.textContent = currentCopy.offlineWorking;
        const summary = await cacheSavedForOffline(activeLanguage());
        btn.disabled = false;
        btn.textContent = currentCopy.offlineAction;
        if (statusEl) {
          statusEl.textContent = summary.empty
            ? currentCopy.offlineEmpty
            : currentCopy.offlineDone(summary.total || summary.cached);
        }
      });
    }
  }

  /* ---------- In-App Install Prompt + iOS Safari Guide ---------- */
  let deferredInstallPrompt = null;

  function isStandaloneMode() {
    try {
      return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    } catch {
      return false;
    }
  }

  function isIosDevice() {
    try {
      return /iphone|ipad|ipod/i.test(navigator.userAgent || "");
    } catch {
      return false;
    }
  }

  function wasInstallDismissed() {
    try { return window.sessionStorage?.getItem(INSTALL_DISMISSED_KEY) === "1"; } catch { return false; }
  }

  function markInstallDismissed() {
    try { window.sessionStorage?.setItem(INSTALL_DISMISSED_KEY, "1"); } catch { /* ignore */ }
  }

  function renderInstallBanner(mode) {
    if (isStandaloneMode() || wasInstallDismissed()) return;
    const lang = activeLanguage();
    const t = copyFor(lang);
    let banner = document.getElementById("fkhInstallBanner");
    if (!banner) {
      banner = document.createElement("aside");
      banner.id = "fkhInstallBanner";
      banner.className = "fkh-install-banner";
      document.body.appendChild(banner);
    }
    banner.hidden = false;
    banner.innerHTML = `
      <span class="fkh-install-mark" aria-hidden="true">F</span>
      <div class="fkh-install-text">
        <strong>${t.installTitle}</strong>
        <span>${t.installText}</span>
      </div>
      <div class="fkh-install-actions">
        <button type="button" class="fkh-install-cta" id="fkhInstallActionBtn">${mode === "ios" ? t.iosBtn : t.installBtn}</button>
        <button type="button" class="fkh-install-close" id="fkhInstallCloseBtn" aria-label="${t.close}">×</button>
      </div>
    `;

    banner.querySelector("#fkhInstallCloseBtn")?.addEventListener("click", () => {
      markInstallDismissed();
      banner.hidden = true;
    });

    banner.querySelector("#fkhInstallActionBtn")?.addEventListener("click", async () => {
      if (mode === "ios") {
        showIosGuide();
        return;
      }
      if (!deferredInstallPrompt) return;
      try {
        await deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice?.outcome === "accepted") banner.hidden = true;
      } catch { /* ignore */ }
      deferredInstallPrompt = null;
    });
  }

  function showIosGuide() {
    const t = copyFor(activeLanguage());
    let modal = document.getElementById("fkhIosModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "fkhIosModal";
      modal.className = "fkh-ios-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      document.body.appendChild(modal);
    }
    modal.hidden = false;
    modal.innerHTML = `
      <div class="fkh-ios-card">
        <h3>${t.iosTitle}</h3>
        <p>${t.iosSteps}</p>
        <button type="button" class="fkh-ios-close" id="fkhIosCloseBtn">${t.close}</button>
      </div>
    `;
    modal.querySelector("#fkhIosCloseBtn")?.addEventListener("click", () => { modal.hidden = true; });
    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.hidden = true;
    });
  }

  function bindInstallEvents() {
    if (isStandaloneMode()) return;
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      renderInstallBanner("prompt");
    });
    window.addEventListener("appinstalled", () => {
      const banner = document.getElementById("fkhInstallBanner");
      if (banner) banner.hidden = true;
      deferredInstallPrompt = null;
    });
    if (isIosDevice()) {
      renderInstallBanner("ios");
    }
  }

  /* ---------- Offline Connectivity Indicator ---------- */
  function setupOfflineToast() {
    const toast = document.createElement("div");
    toast.id = "fkhOfflineToast";
    toast.className = "fkh-offline-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);

    const sync = () => {
      const isOnline = typeof navigator === "undefined" ? true : navigator.onLine !== false;
      toast.hidden = isOnline;
      if (!isOnline) {
        toast.innerHTML = `<span class="fkh-offline-dot" aria-hidden="true"></span><span>${copyFor(activeLanguage()).offlineToast}</span>`;
      }
    };

    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    sync();
    return sync;
  }

  /* ---------- Auto-cache when user clicks a save button on record/topic ---------- */
  function bindAutoCacheOnSave() {
    document.addEventListener("click", (event) => {
      const saveBtn = event.target?.closest?.("[data-save-kind], [data-action='save']");
      if (!saveBtn) return;
      window.setTimeout(() => {
        const currentFile = (window.location.pathname.split("/").pop() || "").toLowerCase();
        if (currentFile === "record.html" || currentFile === "topic.html") {
          const lang = activeLanguage();
          const urls = [window.location.href, "/src/records-data.js"];
          if (OVERLAY_LOCALES.includes(lang) && window.FUNCTIVO_LANG_LOADER?.overlayPath) {
            urls.push(`/${window.FUNCTIVO_LANG_LOADER.overlayPath("records", lang)}`);
            urls.push(`/${window.FUNCTIVO_LANG_LOADER.overlayPath("taxonomy", lang)}`);
          }
          sendSwMessage({ type: "CACHE_SAVED_URLS", urls });
        }
      }, 250);
    }, true);
  }

  function init() {
    registerServiceWorker();
    renderOfflineBar();
    bindInstallEvents();
    const syncToast = setupOfflineToast();
    bindAutoCacheOnSave();

    const observer = new MutationObserver(() => {
      renderOfflineBar();
      syncToast();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
  }

  window.FUNCTIVO_PWA = Object.freeze({
    COPY,
    collectSavedUrls,
    cacheSavedForOffline,
    isStandaloneMode
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
