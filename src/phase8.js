/* Phase 08 — local-first reading experience and personal preferences.
 * The current project has no account API. All Phase 08 history/preferences stay in this browser.
 */
(() => {
  "use strict";

  if (window.FUNCTIVO_FEATURES?.phase08 === false) return;

  const PREFS_KEY = "functivo-knowledge-hub:phase08:preferences-v1";
  const HISTORY_KEY = "functivo-knowledge-hub:phase08:reading-v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const language = () => document.documentElement.lang === "zh" ? "zh" : (document.documentElement.lang === "ru" ? "ru" : (document.documentElement.lang === "pt" ? "pt" : (document.documentElement.lang === "it" ? "it" : (document.documentElement.lang === "de" ? "de" : (document.documentElement.lang === "fr" ? "fr" : (document.documentElement.lang === "es" ? "es" : (document.documentElement.lang === "en" ? "en" : "ar")))))));
  const isEnglish = () => language() === "en";
  const words = (ar, en, es, fr, de, it, pt, ru, zh) => language() === "zh" ? (zh ?? en) : (language() === "ru" ? (ru ?? en) : (language() === "pt" ? (pt ?? en) : (language() === "it" ? (it ?? en) : (language() === "de" ? (de ?? en) : (language() === "fr" ? (fr ?? es ?? en) : (language() === "es" ? (es ?? en) : (isEnglish() ? en : ar)))))));
  const safeRead = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  };
  const safeWrite = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      notify(words("تعذر حفظ التفضيلات في هذا المتصفح.", "Could not save preferences in this browser.", "No se pudieron guardar las preferencias en este navegador.", "Impossible d’enregistrer les préférences dans ce navigateur.", undefined, "Impossibile salvare le preferenze in questo browser.", "Não foi possível guardar as preferências neste navegador.", "Не удалось сохранить настройки в этом браузере.", "无法在此浏览器中保存偏好设置。"));
      return false;
    }
  };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const validPrefs = (raw) => ({
    theme: raw?.theme === "light" ? "light" : "dark",
    fontScale: Number.isFinite(raw?.fontScale) ? clamp(raw.fontScale, 0.9, 1.3) : 1,
    width: raw?.width === "wide" ? "wide" : "comfortable",
    lineHeight: raw?.lineHeight === "relaxed" ? "relaxed" : "standard",
    focus: raw?.focus === true
  });
  let preferences = validPrefs(safeRead(PREFS_KEY, {}));
  let currentArticle = null;
  let scrollFrame = 0;
  let lastPersistAt = 0;
  let lastProgress = -1;
  let observer = null;

  function notify(message) {
    const region = $("#toastRegion");
    if (!region) return;
    const item = document.createElement("div");
    item.className = "toast-message";
    item.textContent = message;
    region.append(item);
    window.setTimeout(() => item.remove(), 2800);
  }

  function persistPreferences() {
    safeWrite(PREFS_KEY, preferences);
    applyPreferences();
  }

  function applyPreferences() {
    document.documentElement.classList.toggle("phase8-light", preferences.theme === "light");
    document.body.classList.toggle("phase8-light", preferences.theme === "light");
    document.body.classList.toggle("phase8-reader-wide", preferences.width === "wide");
    document.body.classList.toggle("phase8-reader-relaxed", preferences.lineHeight === "relaxed");
    document.body.classList.toggle("phase8-focus-mode", preferences.focus);
    document.documentElement.style.setProperty("--phase8-reader-scale", String(preferences.fontScale));
    const button = $("#phase8ThemeToggle");
    if (button) {
      button.setAttribute("aria-pressed", String(preferences.theme === "light"));
      button.setAttribute("aria-label", preferences.theme === "light" ? words("تفعيل الوضع الليلي", "Switch to dark mode", "Cambiar a modo oscuro", "Passer au mode sombre", undefined, "Passa alla modalità scura", "Mudar para modo escuro", "Переключить на тёмную тему", "切换到深色模式") : words("تفعيل الوضع النهاري", "Switch to light mode", "Cambiar a modo claro", "Passer au mode clair", undefined, "Passa alla modalità chiara", "Mudar para modo claro", "Переключить на светлую тему", "切换到浅色模式"));
      button.title = preferences.theme === "light" ? words("التبديل للوضع الليلي", "Switch to dark mode", "Cambiar a modo oscuro", "Passer au mode sombre", undefined, "Passa alla modalità scura", "Mudar para modo escuro", "Переключить на тёмную тему", "切换到深色模式") : words("التبديل للوضع النهاري", "Switch to light mode", "Cambiar a modo claro", "Passer au mode clair", undefined, "Passa alla modalità chiara", "Mudar para modo claro", "Переключить на светлую тему", "切换到浅色模式");
      button.innerHTML = preferences.theme === "light"
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42"/><circle cx="12" cy="12" r="4"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.2 8.2 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/></svg>';
    }
    const widthButton = $("[data-phase8-action='width']");
    if (widthButton) {
      widthButton.setAttribute("aria-pressed", String(preferences.width === "wide"));
      widthButton.textContent = preferences.width === "wide" ? words("عرض مريح", "Comfortable width", "Ancho cómodo", "Largeur confortable", undefined, "Larghezza comoda", "Largura confortável", "Удобная ширина", "舒适宽度") : words("عرض واسع", "Wide width", "Ancho amplio", "Largeur large", undefined, "Larghezza ampia", "Largura ampla", "Широкий формат", "宽幅显示");
    }
    const lineButton = $("[data-phase8-action='line-height']");
    if (lineButton) {
      lineButton.setAttribute("aria-pressed", String(preferences.lineHeight === "relaxed"));
      lineButton.textContent = preferences.lineHeight === "relaxed" ? words("تباعد عادي", "Standard spacing", "Espaciado normal", "Interligne standard", undefined, "Spaziatura standard", "Espaçamento normal", "Обычный интервал", "标准行距") : words("تباعد مريح", "Relaxed spacing", "Espaciado amplio", "Interligne aéré", undefined, "Spaziatura ampia", "Espaçamento amplo", "Увеличенный интервал", "宽松行距");
    }
    const focusButton = $("[data-phase8-action='focus']");
    if (focusButton) {
      focusButton.setAttribute("aria-pressed", String(preferences.focus));
      focusButton.textContent = preferences.focus ? words("إيقاف التركيز", "Exit focus", "Salir de enfoque", "Quitter le mode concentration", undefined, "Esci dalla concentrazione", "Sair do modo de foco", "Выйти из режима фокусировки", "退出专注模式") : words("وضع التركيز", "Focus mode", "Modo enfoque", "Mode concentration", undefined, "Modalità concentrazione", "Modo de foco", "Режим фокусировки", "专注模式");
    }
    const fontValue = $("[data-phase8-font-value]");
    if (fontValue) fontValue.textContent = `${Math.round(preferences.fontScale * 100)}%`;
  }

  function addThemeControl() {
    const actions = $(".header-actions");
    if (!actions || $("#phase8ThemeToggle")) return;
    const button = document.createElement("button");
    button.id = "phase8ThemeToggle";
    button.className = "phase8-theme-toggle";
    button.type = "button";
    button.setAttribute("aria-pressed", String(preferences.theme === "light"));
    button.setAttribute("aria-label", words("تبديل المظهر", "Toggle appearance", "Cambiar apariencia", "Changer l’apparence", undefined, "Cambia aspetto", "Alternar aspeto", "Переключить оформление", "切换外观"));
    button.title = words("تبديل المظهر", "Toggle appearance", "Cambiar apariencia", "Changer l’apparence", undefined, "Cambia aspetto", "Alternar aspeto", "Переключить оформление", "切换外观");
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.2 8.2 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/></svg>';
    const languageWrap = $(".language-menu-wrap", actions);
    if (languageWrap) actions.insertBefore(button, languageWrap);
    else actions.prepend(button);
    applyPreferences();
  }

  function readHistory() {
    const raw = safeRead(HISTORY_KEY, []);
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    return raw.filter((item) => {
      if (!item || !["topic", "record"].includes(item.kind) || typeof item.id !== "string" || !item.id || seen.has(`${item.kind}:${item.id}`)) return false;
      if (!Number.isFinite(item.progress) || !Number.isFinite(item.position) || !Number.isFinite(item.updatedAt)) return false;
      const exists = item.kind === "topic"
        ? window.FUNCTIVO_TAXONOMY?.topics?.some((entry) => entry.id === item.id)
        : window.FUNCTIVO_RECORDS?.records?.some((entry) => entry.id === item.id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(entry) === true);
      if (!exists) return false;
      seen.add(`${item.kind}:${item.id}`);
      return true;
    }).slice(0, 30).map((item) => ({
      kind: item.kind,
      id: item.id,
      progress: clamp(item.progress, 0, 100),
      position: clamp(item.position, 0, 1),
      updatedAt: Math.max(0, item.updatedAt),
      completed: item.completed === true
    }));
  }

  function writeHistory(items) {
    safeWrite(HISTORY_KEY, items.slice(0, 30));
  }

  function getArticleIdentity() {
    const file = location.pathname.split("/").pop()?.toLowerCase();
    const params = new URLSearchParams(location.search);
    if (file === "topic.html") {
      const id = params.get("id");
      const item = window.FUNCTIVO_TAXONOMY?.topics?.find((entry) => entry.id === id);
      if (item) return { kind: "topic", id, title: item.title, titleEn: item.titleEn, href: `topic.html?id=${encodeURIComponent(id)}` };
    }
    if (file === "record.html") {
      const id = params.get("id");
      const item = window.FUNCTIVO_RECORDS?.records?.find((entry) => entry.id === id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(entry) === true);
      if (item) return { kind: "record", id, title: item.title, titleEn: item.titleEn, href: `record.html?type=${encodeURIComponent(item.type)}&id=${encodeURIComponent(id)}` };
    }
    return null;
  }

  function resolveTitle(item) {
    if (!item) return "";
    const source = item.kind === "topic"
      ? window.FUNCTIVO_TAXONOMY?.topics?.find((entry) => entry.id === item.id)
      : window.FUNCTIVO_RECORDS?.records?.find((entry) => entry.id === item.id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(entry) === true);
    if (!source) return "";
    if (language() === "zh") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_ZH?.byId?.[item.id]?.title || source.titleZh || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_ZH?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "ru") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_RU?.byId?.[item.id]?.title || source.titleRu || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_RU?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "pt") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_PT?.byId?.[item.id]?.title || source.titlePt || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_PT?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "it") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_IT?.byId?.[item.id]?.title || source.titleIt || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_IT?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "de") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_DE?.byId?.[item.id]?.title || source.titleDe || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_DE?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "fr") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_FR?.byId?.[item.id]?.titleFr || source.titleFr || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_FR?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    if (language() === "es") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_ES?.byId?.[item.id]?.titleEs || source.titleEs || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_ES?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
    return isEnglish() ? (source.titleEn || source.title) : source.title;
  }

  function saveCurrentReading(progress, position, force = false) {
    if (!currentArticle) return;
    const now = Date.now();
    if (!force && now - lastPersistAt < 1800 && Math.abs(progress - lastProgress) < 3) return;
    const items = readHistory();
    const key = `${currentArticle.kind}:${currentArticle.id}`;
    const existing = items.find((entry) => `${entry.kind}:${entry.id}` === key);
    const entry = {
      kind: currentArticle.kind,
      id: currentArticle.id,
      progress: clamp(Math.round(progress), 0, 100),
      position: clamp(position, 0, 1),
      updatedAt: now,
      completed: progress >= 95 || existing?.completed === true
    };
    writeHistory([entry, ...items.filter((item) => `${item.kind}:${item.id}` !== key)]);
    lastPersistAt = now;
    lastProgress = entry.progress;
  }

  function articleScrollState() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const position = clamp(window.scrollY / maxScroll, 0, 1);
    return { position, progress: Math.round(position * 100) };
  }

  function updateProgress(force = false, persist = true) {
    if (!currentArticle) return;
    const { position, progress } = articleScrollState();
    const fill = $("#phase8ProgressFill");
    const value = $("#phase8ProgressValue");
    const track = $("#phase8ProgressTrack");
    if (fill) fill.style.width = `${progress}%`;
    if (value) value.textContent = `${progress}%`;
    if (track) track.setAttribute("aria-valuenow", String(progress));
    if (persist && (force || progress !== lastProgress)) saveCurrentReading(progress, position, force);
    const backTop = $("#phase8BackTop");
    if (backTop) backTop.hidden = window.scrollY < 520;
  }

  function makeReaderToolbar() {
    return `<div class="phase8-reader-toolbar" role="toolbar" aria-label="${words("أدوات القراءة", "Reading tools", "Herramientas de lectura", "Outils de lecture", undefined, "Strumenti di lettura", "Ferramentas de leitura", "Инструменты чтения", "阅读工具")}">
      <div class="phase8-reader-tools-group">
        <span class="phase8-reader-label">${words("حجم الخط", "Text size", "Tamaño de texto", "Taille du texte", undefined, "Dimensione testo", "Tamanho do texto", "Размер текста", "字号")}</span>
        <button type="button" data-phase8-action="font-down" aria-label="${words("تصغير الخط", "Decrease text size", "Reducir texto", "Réduire le texte", undefined, "Riduci testo", "Diminuir texto", "Уменьшить текст", "缩小字号")}" title="${words("تصغير الخط", "Decrease text size", "Reducir texto", "Réduire le texte", undefined, "Riduci testo", "Diminuir texto", "Уменьшить текст", "缩小字号")}">A−</button>
        <span class="phase8-reader-font-value" data-phase8-font-value>100%</span>
        <button type="button" data-phase8-action="font-up" aria-label="${words("تكبير الخط", "Increase text size", "Aumentar texto", "Agrandir le texte", undefined, "Ingrandisci testo", "Aumentar texto", "Увеличить текст", "放大字号")}" title="${words("تكبير الخط", "Increase text size", "Aumentar texto", "Agrandir le texte", undefined, "Ingrandisci testo", "Aumentar texto", "Увеличить текст", "放大字号")}">A+</button>
      </div>
      <div class="phase8-reader-tools-group phase8-reader-secondary">
        <button type="button" data-phase8-action="width" aria-pressed="${preferences.width === "wide"}">${preferences.width === "wide" ? words("عرض مريح", "Comfortable width", "Ancho cómodo", "Largeur confortable", undefined, "Larghezza comoda", "Largura confortável", "Удобная ширина", "舒适宽度") : words("عرض واسع", "Wide width", "Ancho amplio", "Largeur large", undefined, "Larghezza ampia", "Largura ampla", "Широкий формат", "宽幅显示")}</button>
        <button type="button" data-phase8-action="line-height" aria-pressed="${preferences.lineHeight === "relaxed"}">${preferences.lineHeight === "relaxed" ? words("تباعد عادي", "Standard spacing", "Espaciado normal", "Interligne standard", undefined, "Spaziatura standard", "Espaçamento normal", "Обычный интервал", "标准行距") : words("تباعد مريح", "Relaxed spacing", "Espaciado amplio", "Interligne aéré", undefined, "Spaziatura ampia", "Espaçamento amplo", "Увеличенный интервал", "宽松行距")}</button>
        <button type="button" data-phase8-action="focus" aria-pressed="${preferences.focus}">${preferences.focus ? words("إيقاف التركيز", "Exit focus", "Salir de enfoque", "Quitter le mode concentration", undefined, "Esci dalla concentrazione", "Sair do modo de foco", "Выйти из режима фокусировки", "退出专注模式") : words("وضع التركيز", "Focus mode", "Modo enfoque", "Mode concentration", undefined, "Modalità concentrazione", "Modo de foco", "Режим фокусировки", "专注模式")}</button>
        <button type="button" data-phase8-action="print">${words("طباعة", "Print", "Imprimir", "Imprimer", undefined, "Stampa", "Imprimir", "Печать", "打印")}</button>
      </div>
    </div>`;
  }

  function buildTableOfContents(article) {
    const headings = $$('h2, h3', article).filter((heading) => heading.textContent.trim());
    if (headings.length < 2) return "";
    const used = new Set();
    const items = headings.map((heading, index) => {
      let id = `phase8-section-${index + 1}`;
      while (used.has(id) || document.getElementById(id)) id += "-x";
      used.add(id);
      heading.id = id;
      heading.tabIndex = -1;
      return `<li class="${heading.tagName === "H3" ? "is-subheading" : ""}"><a href="#${id}">${escapeText(heading.textContent.trim())}</a></li>`;
    }).join("");
    return `<nav class="phase8-toc" aria-label="${words("محتويات المقال", "Article contents", "Contenido del artículo", "Sommaire de l’article", undefined, "Indice dell’articolo", "Índice do artigo", "Содержание статьи", "文章目录")}"><details open><summary>${words("محتويات الصفحة", "On this page", "En esta página", "Sur cette page", undefined, "In questa pagina", "Nesta página", "На этой странице", "本页目录")}</summary><ol>${items}</ol></details></nav>`;
  }

  function enhanceArticle() {
    const identity = getArticleIdentity();
    if (!identity) return;
    const article = $(".topic-article-panel") || $(".record-article-panel");
    if (!article || article.dataset.phase8Enhanced === "true") return;
    article.dataset.phase8Enhanced = "true";
    currentArticle = identity;
    const history = readHistory();
    const key = `${identity.kind}:${identity.id}`;
    const old = history.find((item) => `${item.kind}:${item.id}` === key);
    const item = { kind: identity.kind, id: identity.id, progress: old?.progress || 0, position: old?.position || 0, updatedAt: Date.now(), completed: old?.completed || false };
    writeHistory([item, ...history.filter((entry) => `${entry.kind}:${entry.id}` !== key)]);

    let progress = $("#phase8ProgressTrack");
    if (!progress) {
      progress = document.createElement("div");
      progress.className = "phase8-reading-progress";
      progress.id = "phase8ProgressTrack";
      progress.setAttribute("role", "progressbar");
      progress.setAttribute("aria-label", words("تقدم القراءة", "Reading progress", "Progreso de lectura", "Progression de lecture", undefined, "Avanzamento lettura", "Progresso de leitura", "Прогресс чтения", "阅读进度"));
      progress.setAttribute("aria-valuemin", "0");
      progress.setAttribute("aria-valuemax", "100");
      progress.setAttribute("aria-valuenow", "0");
      progress.innerHTML = '<span id="phase8ProgressFill"></span><b id="phase8ProgressValue">0%</b>';
      document.body.append(progress);
    }

    const toolbar = document.createElement("div");
    toolbar.innerHTML = makeReaderToolbar();
    article.prepend(toolbar.firstElementChild);
    const toc = buildTableOfContents(article);
    if (toc) {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = toc;
      const toolbarNode = $(".phase8-reader-toolbar", article);
      toolbarNode?.insertAdjacentElement("afterend", wrapper.firstElementChild);
    }

    if (!$("#phase8BackTop")) {
      const button = document.createElement("button");
      button.id = "phase8BackTop";
      button.className = "phase8-back-to-top";
      button.type = "button";
      button.hidden = true;
      button.textContent = "↑";
      button.setAttribute("aria-label", words("العودة إلى أعلى الصفحة", "Back to top", "Volver arriba", "Haut de page", undefined, "Torna su", "Voltar ao topo", "Наверх", "返回顶部"));
      button.title = button.getAttribute("aria-label");
      document.body.append(button);
    }

    applyPreferences();
    updateProgress(false, false);
    const url = new URL(location.href);
    if (url.searchParams.get("resume") === "1" && old?.position > 0) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: Math.round(maxScroll * old.position), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        url.searchParams.delete("resume");
        historyReplace(url);
      }));
    }
  }

  function historyReplace(url) {
    try { window.history.replaceState({}, "", url); } catch { /* Keep the current route if history is unavailable. */ }
  }

  function formatDate(timestamp) {
    try {
      return new Intl.DateTimeFormat(language() === "zh" ? "zh-CN" : language() === "ru" ? "ru-RU" : language() === "pt" ? "pt-PT" : language() === "it" ? "it-IT" : language() === "de" ? "de-DE" : language() === "fr" ? "fr-FR" : language() === "es" ? "es-ES" : isEnglish() ? "en" : "ar", { dateStyle: "medium", timeStyle: "short" }).format(new Date(timestamp));
    } catch {
      return "";
    }
  }

  function historyMarkup() {
    const entries = readHistory();
    const content = entries.length ? entries.map((entry) => {
      const title = resolveTitle(entry) || words("موضوع لم يعد متاحًا", "Unavailable topic", "Tema no disponible", "Sujet indisponible", undefined, "Argomento non disponibile", "Tema indisponível", "Недоступная тема", "该主题已不可用");
      const base = entry.kind === "topic" ? `topic.html?id=${encodeURIComponent(entry.id)}` : (() => {
        const record = window.FUNCTIVO_RECORDS?.records?.find((item) => item.id === entry.id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(item) === true);
        return record ? `record.html?type=${encodeURIComponent(record.type)}&id=${encodeURIComponent(entry.id)}` : "#";
      })();
      const href = `${base}${base.includes("?") ? "&" : "?"}lang=${language()}&resume=1`;
      return `<article class="phase8-history-item"><div class="phase8-history-copy"><span class="phase8-history-type">${entry.kind === "topic" ? words("موضوع معرفي", "Knowledge topic", "Tema de conocimiento", "Sujet de connaissance", undefined, "Argomento di conoscenza", "Tema informativo", "Информационная тема", "知识主题") : words("سجل مرجعي", "Reference profile", "Perfil de referencia", "Fiche de référence", undefined, "Scheda di riferimento", "Perfil de referência", "Справочный профиль", "参考条目")}</span><h3>${escapeText(title)}</h3><small>${words("آخر زيارة", "Last opened", "Última apertura", "Dernière ouverture", undefined, "Ultima apertura", "Última abertura", "Последнее открытие", "上次打开")}: ${escapeText(formatDate(entry.updatedAt))}</small><div class="phase8-history-progress"><span style="width:${entry.progress}%"></span></div><small>${entry.completed ? words("اكتملت القراءة", "Completed", "Completado", "Terminé", undefined, "Completato", "Concluído", "Завершено", "已读完") : `${entry.progress}% ${words("مقروء", "read", "leído", "lu", undefined, "letto", "lido", "прочитано", "已读")}`}</small></div><div class="phase8-history-actions"><a class="action-button primary" href="${href}">${words("متابعة القراءة", "Continue reading", "Seguir leyendo", "Poursuivre la lecture", undefined, "Continua a leggere", "Continuar a ler", "Продолжить чтение", "继续阅读")} ↗</a><button type="button" data-phase8-remove-history="${entry.kind}:${escapeText(entry.id)}">${words("إزالة", "Remove", "Quitar", "Retirer", undefined, "Rimuovi", "Remover", "Удалить", "移除")}</button></div></article>`;
    }).join("") : `<div class="phase8-history-empty"><span>◷</span><h3>${words("لا توجد قراءة حديثة بعد", "No recent reading yet", "Aún no hay lecturas recientes", "Aucune lecture récente pour l’instant", undefined, "Nessuna lettura recente", "Ainda sem leituras recentes", "Нет недавних чтений", "暂无最近阅读记录")}</h3><p>${words("عند فتح موضوع معرفي أو سجل مرجعي سيظهر هنا موضع تقدمك لتتمكن من المتابعة لاحقًا.", "When you open a knowledge topic or reference profile, your reading progress will appear here so you can resume later.", "Al abrir un tema o un perfil de referencia, tu progreso aparecerá aquí para que puedas continuar después.", "Lorsque vous ouvrez un sujet ou une fiche de référence, votre progression apparaît ici pour reprendre plus tard.", undefined, "Quando apri un argomento o una scheda di riferimento, il tuo avanzamento comparirà qui per riprendere in seguito.", "Quando abrir um tema informativo ou um perfil de referência, o seu progresso aparecerá aqui para retomar mais tarde.", "Когда вы откроете информационную тему или справочный профиль, здесь появится прогресс чтения, чтобы вы могли продолжить позже.", "打开知识主题或参考条目后，您的阅读进度会显示在这里，方便日后继续。")}</p><a class="action-button" href="catalog.html">${words("استكشف دليل المحتوى", "Explore the knowledge library", "Explorar la biblioteca", "Explorer la bibliothèque", undefined, "Esplora la libreria", "Explorar a biblioteca", "Открыть библиотеку знаний", "浏览知识库")} ↗</a></div>`;
    return `<section class="phase8-reading-history" data-phase8-history><div class="phase8-history-heading"><div><span class="section-kicker">${words("مساحة القراءة الشخصية", "YOUR READING SPACE", "TU ESPACIO DE LECTURA", "VOTRE ESPACE DE LECTURE", undefined, "IL TUO SPAZIO DI LETTURA", "O SEU ESPAÇO DE LEITURA", "ВАШЕ ПРОСТРАНСТВО ДЛЯ ЧТЕНИЯ", "您的阅读空间")}</span><h2>${words("متابعة القراءة", "Continue reading", "Seguir leyendo", "Poursuivre la lecture", undefined, "Continua a leggere", "Continuar a ler", "Продолжить чтение", "继续阅读")}</h2><p>${words("آخر الموضوعات التي فتحتها وتقدمك في قراءتها.", "Recently opened topics and your reading progress.", "Temas abiertos recientemente y tu progreso de lectura.", "Sujets récemment ouverts et votre progression de lecture.", undefined, "Argomenti aperti di recente e avanzamento della lettura.", "Temas abertos recentemente e o seu progresso de leitura.", "Недавно открытые темы и ваш прогресс чтения.", "最近打开的主题及您的阅读进度。")}</p></div>${entries.length ? `<button type="button" class="phase8-clear-history" data-phase8-clear-history>${words("مسح سجل القراءة", "Clear reading history", "Borrar historial de lectura", "Effacer l’historique", undefined, "Cancella cronologia lettura", "Limpar histórico de leitura", "Очистить историю чтения", "清空阅读历史")}</button>` : ""}</div><div class="phase8-history-list">${content}</div><p class="phase8-privacy-note">${words("يُحفظ سجل القراءة محليًا على هذا الجهاز فقط، ولا يُرسل إلى خادم.", "Reading history is stored only in this browser on this device and is not sent to a server.", "El historial de lectura se guarda solo en este navegador y dispositivo y no se envía a ningún servidor.", "L’historique de lecture est enregistré uniquement dans ce navigateur sur cet appareil et n’est envoyé à aucun serveur.", undefined, "La cronologia di lettura viene salvata solo in questo browser su questo dispositivo e non viene inviata ad alcun server.", "O histórico de leitura é guardado apenas neste navegador neste dispositivo e não é enviado para nenhum servidor.", "История чтения сохраняется только в этом браузере на этом устройстве и не отправляется на сервер.", "阅读历史仅保存在此设备的浏览器本地，不会发送到服务器。")}</p></section>`;
  }

  function escapeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  }

  function enhanceSavedPage() {
    const root = $("#pageContent");
    if (!root || !location.pathname.toLowerCase().endsWith("saved.html") || $("[data-phase8-history]", root)) return;
    const hero = $(".page-hero", root);
    if (!hero) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = historyMarkup();
    hero.insertAdjacentElement("afterend", wrapper.firstElementChild);
  }

  function bindInteractions() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.id === "phase8ThemeToggle") {
        preferences.theme = preferences.theme === "dark" ? "light" : "dark";
        persistPreferences();
        return;
      }
      const action = button.dataset.phase8Action;
      if (action === "font-down") preferences.fontScale = clamp(Math.round((preferences.fontScale - 0.05) * 100) / 100, 0.9, 1.3);
      else if (action === "font-up") preferences.fontScale = clamp(Math.round((preferences.fontScale + 0.05) * 100) / 100, 0.9, 1.3);
      else if (action === "width") preferences.width = preferences.width === "wide" ? "comfortable" : "wide";
      else if (action === "line-height") preferences.lineHeight = preferences.lineHeight === "relaxed" ? "standard" : "relaxed";
      else if (action === "focus") preferences.focus = !preferences.focus;
      else if (action === "print") { window.print(); return; }
      else if (button.id === "phase8BackTop") {
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        return;
      } else if (button.hasAttribute("data-phase8-clear-history")) {
        writeHistory([]);
        enhanceSavedPageRefresh();
        notify(words("تم مسح سجل القراءة.", "Reading history cleared.", "Historial de lectura borrado.", "Historique de lecture effacé.", undefined, "Cronologia lettura cancellata.", "Histórico de leitura limpo.", "История чтения очищена.", "阅读历史已清空。"));
        return;
      } else if (button.hasAttribute("data-phase8-remove-history")) {
        const key = button.dataset.phase8RemoveHistory;
        writeHistory(readHistory().filter((entry) => `${entry.kind}:${entry.id}` !== key));
        enhanceSavedPageRefresh();
        return;
      } else {
        return;
      }
      persistPreferences();
    });

    window.addEventListener("scroll", () => {
      if (!currentArticle) return;
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateProgress(false);
      });
    }, { passive: true });

    window.addEventListener("pagehide", () => updateProgress(true));
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") updateProgress(true);
    });
  }

  function enhanceSavedPageRefresh() {
    const old = $("[data-phase8-history]");
    if (!old) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = historyMarkup();
    old.replaceWith(wrapper.firstElementChild);
  }

  function enhancePage() {
    enhanceSavedPage();
    enhanceArticle();
  }

  /* ---------- Unified International Language Switcher (13-language ready) ---------- */
  const LANG_STORAGE_KEY = "functivo-knowledge-hub:language-v1";
  const LOCALE_CATALOG = {
    ar: { code: "ar", short: "AR", name: "العربية", english: "Arabic", dir: "rtl", aliases: "arabic ar العربية عربي" },
    en: { code: "en", short: "EN", name: "English", english: "English", dir: "ltr", aliases: "english en الإنجليزية انجليزي إنجليزي anglais inglés" },
    es: { code: "es", short: "ES", name: "Español", english: "Spanish", dir: "ltr", aliases: "spanish español espanol es الإسبانية اسباني إسباني espagnol" },
    fr: { code: "fr", short: "FR", name: "Français", english: "French", dir: "ltr", aliases: "french français francais fr الفرنسية فرنسي francés" },
    de: { code: "de", short: "DE", name: "Deutsch", english: "German", dir: "ltr", aliases: "german deutsch de الألمانية الماني" },
    it: { code: "it", short: "IT", name: "Italiano", english: "Italian", dir: "ltr", aliases: "italian italiano it الإيطالية ايطالي" },
    pt: { code: "pt", short: "PT", name: "Português", english: "Portuguese", dir: "ltr", aliases: "portuguese português portugues pt البرتغالية برتغالي" },
    ru: { code: "ru", short: "RU", name: "Русский", english: "Russian", dir: "ltr", aliases: "russian русский ru الروسية روسي" },
    tr: { code: "tr", short: "TR", name: "Türkçe", english: "Turkish", dir: "ltr", aliases: "turkish türkçe turkce tr التركية تركي" },
    zh: { code: "zh", short: "ZH", name: "中文", english: "Chinese", dir: "ltr", aliases: "chinese 中文 zh الصينية صيني" },
    ja: { code: "ja", short: "JA", name: "日本語", english: "Japanese", dir: "ltr", aliases: "japanese 日本語 ja اليابانية ياباني" },
    ko: { code: "ko", short: "KO", name: "한국어", english: "Korean", dir: "ltr", aliases: "korean 한국어 ko الكورية كوري" },
    hi: { code: "hi", short: "HI", name: "हिन्दी", english: "Hindi", dir: "ltr", aliases: "hindi हिन्दी hi الهندية هندي" },
    nl: { code: "nl", short: "NL", name: "Nederlands", english: "Dutch", dir: "ltr", aliases: "dutch nederlands nl الهولندية" },
    pl: { code: "pl", short: "PL", name: "Polski", english: "Polish", dir: "ltr", aliases: "polish polski pl البولندية" },
    id: { code: "id", short: "ID", name: "Bahasa Indonesia", english: "Indonesian", dir: "ltr", aliases: "indonesian bahasa id الإندونيسية" },
    fa: { code: "fa", short: "FA", name: "فارسی", english: "Persian", dir: "rtl", aliases: "persian farsi فارسی fa الفارسية" },
    ur: { code: "ur", short: "UR", name: "اردو", english: "Urdu", dir: "rtl", aliases: "urdu اردو ur الأردية" },
    he: { code: "he", short: "HE", name: "עברית", english: "Hebrew", dir: "rtl", aliases: "hebrew עברית he العبرية" }
  };

  const GLOBE_SVG = '<svg class="fkh-lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/></svg>';
  const CHEVRON_SVG = '<svg class="fkh-lang-chevron chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>';
  const SEARCH_SVG = '<svg class="fkh-lang-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>';
  const CHECK_SVG = '<svg class="fkh-lang-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const CLEAR_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  function getActiveLocaleCodes() {
    const ordered = [];
    const push = (raw) => {
      const code = String(raw || "").trim().toLowerCase();
      if (!code || ordered.includes(code)) return;
      ordered.push(code);
    };
    const configured = window.FUNCTIVO_SITE_CONFIG?.supportedLocales;
    if (Array.isArray(configured)) configured.forEach(push);
    const i18n = window.FUNCTIVO_I18N;
    if (i18n && typeof i18n === "object") Object.keys(i18n).forEach(push);
    $$("#languagePopover [data-lang]").forEach((btn) => push(btn.dataset.lang));
    if (!ordered.length) return ["ar", "en", "es", "fr", "de", "it", "pt", "ru", "zh"];
    return ordered;
  }

  function getLocaleMeta(code) {
    const normalized = String(code || "ar").toLowerCase();
    const known = LOCALE_CATALOG[normalized];
    const i18nEntry = window.FUNCTIVO_I18N?.[normalized];
    const name = known?.name || i18nEntry?.langName || normalized.toUpperCase();
    const dir = (i18nEntry?.direction === "rtl" || i18nEntry?.direction === "ltr")
      ? i18nEntry.direction
      : (known?.dir || "ltr");
    return {
      code: normalized,
      short: known?.short || normalized.toUpperCase().slice(0, 3),
      name,
      english: known?.english || name,
      dir,
      searchText: `${known?.aliases || ""} ${name} ${normalized} ${dir}`.toLowerCase()
    };
  }

  function getCurrentLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang")?.trim().toLowerCase();
    const active = getActiveLocaleCodes();
    if (fromUrl && active.includes(fromUrl)) return fromUrl;
    const htmlLang = document.documentElement.lang?.trim().toLowerCase();
    if (htmlLang && active.includes(htmlLang)) return htmlLang;
    return "ar";
  }

  function switcherCopy() {
    const lang = getCurrentLang();
    if (lang === "zh") return {
      choose: "选择语言",
      label: "语言",
      searchPlaceholder: "搜索语言…",
      clearSearch: "清除搜索",
      noMatch: "未找到匹配的语言",
      available: (n) => `${n} 种语言`,
      currentPrefix: "当前语言："
    };
    if (lang === "ru") return {
      choose: "Выбрать язык",
      label: "Язык",
      searchPlaceholder: "Поиск языка…",
      clearSearch: "Очистить поиск",
      noMatch: "Язык не найден",
      available: (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? "язык" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "языка" : "языков")}`,
      currentPrefix: "Текущий язык:"
    };
    if (lang === "pt") return {
      choose: "Escolher idioma",
      label: "Idioma",
      searchPlaceholder: "Pesquisar idioma…",
      clearSearch: "Limpar pesquisa",
      noMatch: "Nenhum idioma encontrado",
      available: (n) => `${n} idioma${n === 1 ? "" : "s"}`,
      currentPrefix: "Idioma atual:"
    };
    if (lang === "it") return {
      choose: "Scegli lingua",
      label: "Lingua",
      searchPlaceholder: "Cerca lingua…",
      clearSearch: "Cancella ricerca",
      noMatch: "Nessuna lingua trovata",
      available: (n) => `${n} lingu${n === 1 ? "a" : "e"}`,
      currentPrefix: "Lingua attuale:"
    };
    if (lang === "de") return {
      choose: "Sprache wählen",
      label: "Sprache",
      searchPlaceholder: "Sprache suchen…",
      clearSearch: "Suche löschen",
      noMatch: "Keine passende Sprache",
      available: (n) => `${n} Sprache${n === 1 ? "" : "n"}`,
      currentPrefix: "Aktuelle Sprache:"
    };
    if (lang === "fr") return {
      choose: "Choisir la langue",
      label: "Langue",
      searchPlaceholder: "Rechercher une langue…",
      clearSearch: "Effacer la recherche",
      noMatch: "Aucune langue trouvée",
      available: (n) => `${n} langue${n > 1 ? "s" : ""}`,
      currentPrefix: "Langue actuelle :"
    };
    if (lang === "es") return {
      choose: "Seleccionar idioma",
      label: "Idioma",
      searchPlaceholder: "Buscar idioma…",
      clearSearch: "Borrar búsqueda",
      noMatch: "No se encontraron idiomas",
      available: (n) => `${n} idioma${n === 1 ? "" : "s"}`,
      currentPrefix: "Idioma actual:"
    };
    if (lang === "en") return {
      choose: "Choose language",
      label: "Language",
      searchPlaceholder: "Search languages…",
      clearSearch: "Clear search",
      noMatch: "No matching languages",
      available: (n) => `${n} language${n === 1 ? "" : "s"}`,
      currentPrefix: "Current language:"
    };
    return {
      choose: "اختر اللغة",
      label: "اللغة",
      searchPlaceholder: "ابحث عن لغة…",
      clearSearch: "مسح البحث",
      noMatch: "لا توجد لغة مطابقة",
      available: (n) => n === 1 ? "لغة واحدة" : (n === 2 ? "لغتان" : (n <= 10 ? `${n} لغات` : `${n} لغة`)),
      currentPrefix: "اللغة الحالية:"
    };
  }

  function buildOptionMarkup(meta, currentLang, variant) {
    const selected = meta.code === currentLang;
    const dirLabel = meta.dir.toUpperCase();
    if (variant === "footer") {
      return `<button type="button" class="fkh-footer-lang-btn${selected ? " is-selected" : ""}" data-fkh-lang="${escapeText(meta.code)}" lang="${escapeText(meta.code)}" dir="${meta.dir}" aria-pressed="${selected}">
        <span class="fkh-footer-lang-name">${escapeText(meta.name)}</span>
        <span class="fkh-footer-lang-code">${escapeText(meta.short)}</span>
        <span class="fkh-footer-lang-dir">${dirLabel}</span>
        ${selected ? CHECK_SVG : ""}
      </button>`;
    }
    return `<button type="button" role="option" aria-selected="${selected}" class="language-option fkh-lang-item${selected ? " selected is-selected" : ""}" data-lang="${escapeText(meta.code)}" data-fkh-lang="${escapeText(meta.code)}" data-search="${escapeText(meta.searchText)}" lang="${escapeText(meta.code)}" dir="${meta.dir}">
      <span class="fkh-lang-item-main">
        <span class="fkh-lang-item-name">${escapeText(meta.name)}</span>
        <span class="fkh-lang-item-meta">
          <span class="fkh-lang-item-code">${escapeText(meta.short)}</span>
          <span class="fkh-lang-item-sep" aria-hidden="true">·</span>
          <span class="fkh-lang-item-dir">${dirLabel}</span>
        </span>
      </span>
      <span class="fkh-lang-item-status" aria-hidden="true">${selected ? CHECK_SVG : ""}</span>
    </button>`;
  }

  function navigateToLanguage(targetCode) {
    const active = getActiveLocaleCodes();
    const code = String(targetCode || "").trim().toLowerCase();
    if (!active.includes(code)) return;
    try { localStorage.setItem(LANG_STORAGE_KEY, code); } catch { /* Ignore storage restrictions. */ }
    const url = new URL(location.href);
    const currentUrlLang = url.searchParams.get("lang")?.trim().toLowerCase();
    const currentDocLang = document.documentElement.lang?.trim().toLowerCase();
    closeLanguagePopover();
    if (currentUrlLang === code && currentDocLang === code) return;
    url.searchParams.set("lang", code);
    location.assign(url.href);
  }

  function closeLanguagePopover(returnFocus = false) {
    const popover = $("#languagePopover");
    const button = $("#languageButton");
    if (popover) {
      popover.hidden = true;
      popover.classList.remove("is-open");
    }
    if (button) {
      button.setAttribute("aria-expanded", "false");
      if (returnFocus) button.focus({ preventScroll: true });
    }
  }

  function openLanguagePopover() {
    const popover = $("#languagePopover");
    const button = $("#languageButton");
    if (!popover || !button) return;
    syncLanguageSwitcherUI();
    popover.hidden = false;
    popover.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    // Close mobile drawer if open so overlays never stack.
    const nav = $("#mainNavigation");
    const menuBtn = $("#mobileMenuButton");
    if (nav?.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      menuBtn?.setAttribute("aria-expanded", "false");
    }
    const searchInput = $(".fkh-lang-search-input", popover);
    if (searchInput) {
      searchInput.value = "";
      filterLanguageList(popover, "");
      if (window.matchMedia("(min-width: 781px)").matches) {
        window.requestAnimationFrame(() => searchInput.focus({ preventScroll: true }));
      }
    }
  }

  function filterLanguageList(popover, rawQuery) {
    const q = String(rawQuery || "").trim().toLowerCase();
    const items = $$(".fkh-lang-item", popover);
    let visibleCount = 0;
    items.forEach((item) => {
      const hay = item.dataset.search || "";
      const match = !q || hay.includes(q);
      item.hidden = !match;
      if (match) visibleCount += 1;
    });
    const emptyNode = $(".fkh-lang-empty", popover);
    if (emptyNode) emptyNode.hidden = visibleCount > 0;
    const clearBtn = $(".fkh-lang-search-clear", popover);
    if (clearBtn) clearBtn.hidden = !q;
  }

  function upgradeHeaderLanguageSwitcher() {
    const button = $("#languageButton");
    const popover = $("#languagePopover");
    const wrap = button?.closest(".language-menu-wrap");
    if (!button || !popover || !wrap) return;
    wrap.classList.add("fkh-lang-wrap");
    button.classList.add("fkh-lang-trigger");
    button.setAttribute("aria-haspopup", "listbox");
    button.setAttribute("aria-controls", "languagePopover");
    popover.classList.add("fkh-lang-popover");
    popover.setAttribute("role", "dialog");
    popover.setAttribute("aria-modal", "false");
    popover.dataset.fkhEnhanced = "true";
    syncLanguageSwitcherUI();
  }

  function injectMobileDrawerLanguageSwitcher() {
    const nav = $("#mainNavigation");
    if (!nav || $(".fkh-drawer-lang", nav)) return;
    const block = document.createElement("div");
    block.className = "fkh-drawer-lang";
    block.setAttribute("role", "region");
    nav.append(block);
    syncMobileDrawerLanguage();
  }

  function syncMobileDrawerLanguage() {
    const block = $(".fkh-drawer-lang");
    if (!block) return;
    const currentLang = getCurrentLang();
    const locales = getActiveLocaleCodes().map(getLocaleMeta);
    const copy = switcherCopy();
    block.setAttribute("aria-label", copy.choose);
    block.innerHTML = `<div class="fkh-drawer-lang-head">
      ${GLOBE_SVG}
      <span class="fkh-drawer-lang-title">${escapeText(copy.label)}</span>
      <span class="fkh-drawer-lang-count">${escapeText(copy.available(locales.length))}</span>
    </div>
    <div class="fkh-drawer-lang-grid" role="listbox" aria-label="${escapeText(copy.choose)}">
      ${locales.map((meta) => buildOptionMarkup(meta, currentLang, "drawer")).join("")}
    </div>`;
  }

  function injectFooterLanguageSwitcher() {
    const footer = $(".site-footer");
    if (!footer || $(".fkh-footer-lang-bar", footer)) return;
    const bar = document.createElement("div");
    bar.className = "fkh-footer-lang-bar";
    const bottom = $(".footer-bottom", footer);
    if (bottom) footer.insertBefore(bar, bottom);
    else footer.append(bar);
    syncFooterLanguage();
  }

  function syncFooterLanguage() {
    const bar = $(".fkh-footer-lang-bar");
    if (!bar) return;
    const currentLang = getCurrentLang();
    const locales = getActiveLocaleCodes().map(getLocaleMeta);
    const copy = switcherCopy();
    bar.innerHTML = `<div class="fkh-footer-lang-inner shell">
      <div class="fkh-footer-lang-heading">
        ${GLOBE_SVG}
        <span>${escapeText(copy.label)}</span>
        <span class="fkh-footer-lang-sep" aria-hidden="true">·</span>
        <small>${escapeText(copy.available(locales.length))}</small>
      </div>
      <div class="fkh-footer-lang-list" role="group" aria-label="${escapeText(copy.choose)}">
        ${locales.map((meta) => buildOptionMarkup(meta, currentLang, "footer")).join("")}
      </div>
    </div>`;
  }

  function syncLanguageSwitcherUI() {
    const currentLang = getCurrentLang();
    const currentMeta = getLocaleMeta(currentLang);
    const locales = getActiveLocaleCodes().map(getLocaleMeta);
    const copy = switcherCopy();

    const button = $("#languageButton");
    if (button) {
      button.setAttribute("aria-label", `${copy.currentPrefix} ${currentMeta.name} (${currentMeta.short})`);
      button.innerHTML = `${GLOBE_SVG}<span class="fkh-lang-code" dir="ltr">${escapeText(currentMeta.short)}</span><span id="languageLabel" class="fkh-lang-native" lang="${escapeText(currentMeta.code)}" dir="${currentMeta.dir}">${escapeText(currentMeta.name)}</span>${CHEVRON_SVG}`;
    }

    const popover = $("#languagePopover");
    if (popover && popover.dataset.fkhEnhanced === "true") {
      popover.setAttribute("aria-label", copy.choose);
      const prevQuery = $(".fkh-lang-search-input", popover)?.value || "";
      popover.innerHTML = `<div class="fkh-lang-head">
        <span class="fkh-lang-title">${escapeText(copy.choose)}</span>
        <span class="fkh-lang-count">${escapeText(copy.available(locales.length))}</span>
      </div>
      <div class="fkh-lang-search">
        ${SEARCH_SVG}
        <input type="search" class="fkh-lang-search-input" autocomplete="off" spellcheck="false" placeholder="${escapeText(copy.searchPlaceholder)}" aria-label="${escapeText(copy.searchPlaceholder)}">
        <button type="button" class="fkh-lang-search-clear" aria-label="${escapeText(copy.clearSearch)}" hidden>${CLEAR_SVG}</button>
      </div>
      <div class="fkh-lang-grid" role="listbox" aria-label="${escapeText(copy.choose)}">
        ${locales.map((meta) => buildOptionMarkup(meta, currentLang, "popover")).join("")}
      </div>
      <p class="fkh-lang-empty" hidden>${escapeText(copy.noMatch)}</p>`;
      if (prevQuery) {
        const input = $(".fkh-lang-search-input", popover);
        if (input) input.value = prevQuery;
        filterLanguageList(popover, prevQuery);
      }
    }

    syncMobileDrawerLanguage();
    syncFooterLanguage();
  }

  let langBindingsReady = false;
  function bindLanguageSwitcher() {
    if (langBindingsReady) return;
    langBindingsReady = true;

    // Capture phase prevents page-level scripts from double-toggling #languageButton.
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const trigger = target.closest("#languageButton");
      if (trigger) {
        event.preventDefault();
        event.stopImmediatePropagation();
        const popover = $("#languagePopover");
        if (popover && popover.hidden) openLanguagePopover();
        else closeLanguagePopover();
        return;
      }

      const clearBtn = target.closest(".fkh-lang-search-clear");
      if (clearBtn) {
        event.preventDefault();
        event.stopPropagation();
        const popover = $("#languagePopover");
        const input = popover ? $(".fkh-lang-search-input", popover) : null;
        if (input) {
          input.value = "";
          filterLanguageList(popover, "");
          input.focus({ preventScroll: true });
        }
        return;
      }

      const langOption = target.closest("[data-fkh-lang]");
      if (langOption) {
        event.preventDefault();
        event.stopImmediatePropagation();
        navigateToLanguage(langOption.dataset.fkhLang);
        return;
      }

      if (!target.closest(".language-menu-wrap")) {
        const popover = $("#languagePopover");
        if (popover && !popover.hidden) closeLanguagePopover();
      }
    }, true);

    document.addEventListener("input", (event) => {
      const input = event.target instanceof Element ? event.target.closest(".fkh-lang-search-input") : null;
      if (!input) return;
      const popover = $("#languagePopover");
      if (popover) filterLanguageList(popover, input.value);
    });

    document.addEventListener("keydown", (event) => {
      const popover = $("#languagePopover");
      if (!popover || popover.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeLanguagePopover(true);
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const visibleItems = $$(".fkh-lang-item", popover).filter((item) => !item.hidden);
        if (!visibleItems.length) return;
        const activeIdx = visibleItems.indexOf(document.activeElement);
        if (document.activeElement?.classList.contains("fkh-lang-search-input") && event.key === "ArrowDown") {
          event.preventDefault();
          visibleItems[0].focus();
          return;
        }
        if (activeIdx === -1) return;
        event.preventDefault();
        const delta = (event.key === "ArrowDown" || event.key === "ArrowRight") ? 1 : -1;
        const nextIdx = (activeIdx + delta + visibleItems.length) % visibleItems.length;
        visibleItems[nextIdx].focus();
      }
    }, true);

    // Keep switcher synced if a page script updates <html lang="...">.
    if ("MutationObserver" in window) {
      let lastObservedLang = getCurrentLang();
      const htmlObserver = new MutationObserver(() => {
        const nextLang = getCurrentLang();
        if (nextLang !== lastObservedLang) {
          lastObservedLang = nextLang;
          syncLanguageSwitcherUI();
        }
      });
      htmlObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  function enhanceLanguageSwitcher() {
    upgradeHeaderLanguageSwitcher();
    injectMobileDrawerLanguageSwitcher();
    injectFooterLanguageSwitcher();
    bindLanguageSwitcher();
  }

  function init() {
    addThemeControl();
    enhanceLanguageSwitcher();
    applyPreferences();
    bindInteractions();
    enhancePage();
    const root = $("#pageContent");
    if (root && "MutationObserver" in window) {
      observer = new MutationObserver(() => enhancePage());
      observer.observe(root, { childList: true, subtree: true });
    }
    if (currentArticle) updateProgress(false, false);
  }

  init();
})();
