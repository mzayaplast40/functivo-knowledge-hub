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
  const language = () => document.documentElement.lang === "en" ? "en" : "ar";
  const isEnglish = () => language() === "en";
  const words = (ar, en) => isEnglish() ? en : ar;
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
      notify(words("تعذر حفظ التفضيلات في هذا المتصفح.", "Could not save preferences in this browser."));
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
      button.setAttribute("aria-label", preferences.theme === "light" ? words("تفعيل الوضع الليلي", "Switch to dark mode") : words("تفعيل الوضع النهاري", "Switch to light mode"));
      button.title = preferences.theme === "light" ? words("التبديل للوضع الليلي", "Switch to dark mode") : words("التبديل للوضع النهاري", "Switch to light mode");
      button.innerHTML = preferences.theme === "light"
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42"/><circle cx="12" cy="12" r="4"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.2 8.2 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/></svg>';
    }
    const widthButton = $("[data-phase8-action='width']");
    if (widthButton) {
      widthButton.setAttribute("aria-pressed", String(preferences.width === "wide"));
      widthButton.textContent = preferences.width === "wide" ? words("عرض مريح", "Comfortable width") : words("عرض واسع", "Wide width");
    }
    const lineButton = $("[data-phase8-action='line-height']");
    if (lineButton) {
      lineButton.setAttribute("aria-pressed", String(preferences.lineHeight === "relaxed"));
      lineButton.textContent = preferences.lineHeight === "relaxed" ? words("تباعد عادي", "Standard spacing") : words("تباعد مريح", "Relaxed spacing");
    }
    const focusButton = $("[data-phase8-action='focus']");
    if (focusButton) {
      focusButton.setAttribute("aria-pressed", String(preferences.focus));
      focusButton.textContent = preferences.focus ? words("إيقاف التركيز", "Exit focus") : words("وضع التركيز", "Focus mode");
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
    button.setAttribute("aria-label", words("تبديل المظهر", "Toggle appearance"));
    button.title = words("تبديل المظهر", "Toggle appearance");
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
    return `<div class="phase8-reader-toolbar" role="toolbar" aria-label="${words("أدوات القراءة", "Reading tools")}">
      <div class="phase8-reader-tools-group">
        <span class="phase8-reader-label">${words("حجم الخط", "Text size")}</span>
        <button type="button" data-phase8-action="font-down" aria-label="${words("تصغير الخط", "Decrease text size")}" title="${words("تصغير الخط", "Decrease text size")}">A−</button>
        <span class="phase8-reader-font-value" data-phase8-font-value>100%</span>
        <button type="button" data-phase8-action="font-up" aria-label="${words("تكبير الخط", "Increase text size")}" title="${words("تكبير الخط", "Increase text size")}">A+</button>
      </div>
      <div class="phase8-reader-tools-group phase8-reader-secondary">
        <button type="button" data-phase8-action="width" aria-pressed="${preferences.width === "wide"}">${preferences.width === "wide" ? words("عرض مريح", "Comfortable width") : words("عرض واسع", "Wide width")}</button>
        <button type="button" data-phase8-action="line-height" aria-pressed="${preferences.lineHeight === "relaxed"}">${preferences.lineHeight === "relaxed" ? words("تباعد عادي", "Standard spacing") : words("تباعد مريح", "Relaxed spacing")}</button>
        <button type="button" data-phase8-action="focus" aria-pressed="${preferences.focus}">${preferences.focus ? words("إيقاف التركيز", "Exit focus") : words("وضع التركيز", "Focus mode")}</button>
        <button type="button" data-phase8-action="print">${words("طباعة", "Print")}</button>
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
    return `<nav class="phase8-toc" aria-label="${words("محتويات المقال", "Article contents")}"><details open><summary>${words("محتويات الصفحة", "On this page")}</summary><ol>${items}</ol></details></nav>`;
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
      progress.setAttribute("aria-label", words("تقدم القراءة", "Reading progress"));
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
      button.setAttribute("aria-label", words("العودة إلى أعلى الصفحة", "Back to top"));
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
      return new Intl.DateTimeFormat(isEnglish() ? "en" : "ar", { dateStyle: "medium", timeStyle: "short" }).format(new Date(timestamp));
    } catch {
      return "";
    }
  }

  function historyMarkup() {
    const entries = readHistory();
    const content = entries.length ? entries.map((entry) => {
      const title = resolveTitle(entry) || words("موضوع لم يعد متاحًا", "Unavailable topic");
      const base = entry.kind === "topic" ? `topic.html?id=${encodeURIComponent(entry.id)}` : (() => {
        const record = window.FUNCTIVO_RECORDS?.records?.find((item) => item.id === entry.id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(item) === true);
        return record ? `record.html?type=${encodeURIComponent(record.type)}&id=${encodeURIComponent(entry.id)}` : "#";
      })();
      const href = `${base}${base.includes("?") ? "&" : "?"}lang=${language()}&resume=1`;
      return `<article class="phase8-history-item"><div class="phase8-history-copy"><span class="phase8-history-type">${entry.kind === "topic" ? words("موضوع معرفي", "Knowledge topic") : words("سجل مرجعي", "Reference profile")}</span><h3>${escapeText(title)}</h3><small>${words("آخر زيارة", "Last opened")}: ${escapeText(formatDate(entry.updatedAt))}</small><div class="phase8-history-progress"><span style="width:${entry.progress}%"></span></div><small>${entry.completed ? words("اكتملت القراءة", "Completed") : `${entry.progress}% ${words("مقروء", "read")}`}</small></div><div class="phase8-history-actions"><a class="action-button primary" href="${href}">${words("متابعة القراءة", "Continue reading")} ↗</a><button type="button" data-phase8-remove-history="${entry.kind}:${escapeText(entry.id)}">${words("إزالة", "Remove")}</button></div></article>`;
    }).join("") : `<div class="phase8-history-empty"><span>◷</span><h3>${words("لا توجد قراءة حديثة بعد", "No recent reading yet")}</h3><p>${words("عند فتح موضوع معرفي أو سجل مرجعي سيظهر هنا موضع تقدمك لتتمكن من المتابعة لاحقًا.", "When you open a knowledge topic or reference profile, your reading progress will appear here so you can resume later.")}</p><a class="action-button" href="catalog.html">${words("استكشف دليل المحتوى", "Explore the knowledge library")} ↗</a></div>`;
    return `<section class="phase8-reading-history" data-phase8-history><div class="phase8-history-heading"><div><span class="section-kicker">${words("مساحة القراءة الشخصية", "YOUR READING SPACE")}</span><h2>${words("متابعة القراءة", "Continue reading")}</h2><p>${words("آخر الموضوعات التي فتحتها وتقدمك في قراءتها.", "Recently opened topics and your reading progress.")}</p></div>${entries.length ? `<button type="button" class="phase8-clear-history" data-phase8-clear-history>${words("مسح سجل القراءة", "Clear reading history")}</button>` : ""}</div><div class="phase8-history-list">${content}</div><p class="phase8-privacy-note">${words("يُحفظ سجل القراءة محليًا على هذا الجهاز فقط، ولا يُرسل إلى خادم.", "Reading history is stored only in this browser on this device and is not sent to a server.")}</p></section>`;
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
        notify(words("تم مسح سجل القراءة.", "Reading history cleared."));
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

  function init() {
    addThemeControl();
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
