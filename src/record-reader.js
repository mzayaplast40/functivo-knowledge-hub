/* Functivo Knowledge Hub — Phase 3 Record & Topic Reading Experience
 * Adds:
 *   1. Estimated reading time indicator in the reader toolbar
 *   2. Sticky sidebar Table of Contents with active-section scrollspy
 *   3. Section heading anchor link copy buttons
 *   4. One-click Citation / Reference copy modal (APA 7, MLA 9, Plain Text, BibTeX)
 */
(() => {
  "use strict";

  const COPY = {
    ar: {
      onThisPage: "في هذه الصفحة",
      minRead: (n) => `~${n} د قراءة`,
      cite: "اقتباس المرجع",
      citeTitle: "اقتباس هذا المرجع",
      citeSub: "اختر صيغة التوثيق المناسبة وانسخها بنقرة واحدة.",
      copyCitation: "نسخ الاقتباس",
      copyLink: "نسخ الرابط",
      copied: "تم النسخ ✓",
      close: "إغلاق",
      sectionLink: "نسخ رابط القسم",
      sectionCopied: "تم نسخ رابط القسم",
      plain: "نص عادي",
      retrieved: "تاريخ الاطلاع",
      from: "من"
    },
    en: {
      onThisPage: "On this page",
      minRead: (n) => `~${n} min read`,
      cite: "Cite",
      citeTitle: "Cite this entry",
      citeSub: "Choose a citation format and copy it in one click.",
      copyCitation: "Copy citation",
      copyLink: "Copy link",
      copied: "Copied ✓",
      close: "Close",
      sectionLink: "Copy link to section",
      sectionCopied: "Section link copied",
      plain: "Plain text",
      retrieved: "Retrieved",
      from: "from"
    },
    es: {
      onThisPage: "En esta página",
      minRead: (n) => `~${n} min de lectura`,
      cite: "Citar",
      citeTitle: "Citar esta entrada",
      citeSub: "Elige un formato de cita y cópialo con un clic.",
      copyCitation: "Copiar cita",
      copyLink: "Copiar enlace",
      copied: "Copiado ✓",
      close: "Cerrar",
      sectionLink: "Copiar enlace de la sección",
      sectionCopied: "Enlace de sección copiado",
      plain: "Texto plano",
      retrieved: "Consultado el",
      from: "de"
    },
    fr: {
      onThisPage: "Sur cette page",
      minRead: (n) => `~${n} min de lecture`,
      cite: "Citer",
      citeTitle: "Citer cette fiche",
      citeSub: "Choisissez un format de citation et copiez-le en un clic.",
      copyCitation: "Copier la citation",
      copyLink: "Copier le lien",
      copied: "Copié ✓",
      close: "Fermer",
      sectionLink: "Copier le lien de la section",
      sectionCopied: "Lien de section copié",
      plain: "Texte brut",
      retrieved: "Consulté le",
      from: "sur"
    },
    de: {
      onThisPage: "Auf dieser Seite",
      minRead: (n) => `~${n} Min. Lesezeit`,
      cite: "Zitieren",
      citeTitle: "Diesen Eintrag zitieren",
      citeSub: "Wählen Sie ein Zitierformat und kopieren Sie es mit einem Klick.",
      copyCitation: "Zitat kopieren",
      copyLink: "Link kopieren",
      copied: "Kopiert ✓",
      close: "Schließen",
      sectionLink: "Abschnittslink kopieren",
      sectionCopied: "Abschnittslink kopiert",
      plain: "Klartext",
      retrieved: "Abgerufen am",
      from: "von"
    },
    it: {
      onThisPage: "In questa pagina",
      minRead: (n) => `~${n} min di lettura`,
      cite: "Cita",
      citeTitle: "Cita questa scheda",
      citeSub: "Scegli un formato di citazione e copialo con un clic.",
      copyCitation: "Copia citazione",
      copyLink: "Copia link",
      copied: "Copiato ✓",
      close: "Chiudi",
      sectionLink: "Copia link sezione",
      sectionCopied: "Link sezione copiato",
      plain: "Testo semplice",
      retrieved: "Consultato il",
      from: "da"
    },
    pt: {
      onThisPage: "Nesta página",
      minRead: (n) => `~${n} min de leitura`,
      cite: "Citar",
      citeTitle: "Citar este registo",
      citeSub: "Escolha um formato de citação e copie com um clique.",
      copyCitation: "Copiar citação",
      copyLink: "Copiar ligação",
      copied: "Copiado ✓",
      close: "Fechar",
      sectionLink: "Copiar ligação da secção",
      sectionCopied: "Ligação da secção copiada",
      plain: "Texto simples",
      retrieved: "Acedido em",
      from: "de"
    },
    ru: {
      onThisPage: "На этой странице",
      minRead: (n) => `~${n} мин чтения`,
      cite: "Цитировать",
      citeTitle: "Цитировать запись",
      citeSub: "Выберите формат ссылки и скопируйте её одним нажатием.",
      copyCitation: "Копировать цитату",
      copyLink: "Копировать ссылку",
      copied: "Скопировано ✓",
      close: "Закрыть",
      sectionLink: "Копировать ссылку на раздел",
      sectionCopied: "Ссылка на раздел скопирована",
      plain: "Обычный текст",
      retrieved: "Дата обращения",
      from: "из"
    },
    zh: {
      onThisPage: "本页目录",
      minRead: (n) => `约 ${n} 分钟阅读`,
      cite: "引用",
      citeTitle: "引用此条目",
      citeSub: "选择引用格式并一键复制。",
      copyCitation: "复制引用",
      copyLink: "复制链接",
      copied: "已复制 ✓",
      close: "关闭",
      sectionLink: "复制章节链接",
      sectionCopied: "章节链接已复制",
      plain: "纯文本",
      retrieved: "访问日期",
      from: "来源"
    },
    ja: {
      onThisPage: "このページの内容",
      minRead: (n) => `約${n}分で読めます`,
      cite: "引用",
      citeTitle: "この項目を引用",
      citeSub: "引用形式を選んでワンクリックでコピーできます。",
      copyCitation: "引用をコピー",
      copyLink: "リンクをコピー",
      copied: "コピーしました ✓",
      close: "閉じる",
      sectionLink: "セクションリンクをコピー",
      sectionCopied: "セクションリンクをコピーしました",
      plain: "プレーンテキスト",
      retrieved: "参照日",
      from: "出典"
    },
    ko: {
      onThisPage: "이 페이지의 내용",
      minRead: (n) => `약 ${n}분 읽기`,
      cite: "인용",
      citeTitle: "이 항목 인용하기",
      citeSub: "인용 형식을 선택하고 한 번의 클릭으로 복사하세요.",
      copyCitation: "인용 복사",
      copyLink: "링크 복사",
      copied: "복사됨 ✓",
      close: "닫기",
      sectionLink: "섹션 링크 복사",
      sectionCopied: "섹션 링크가 복사되었습니다",
      plain: "일반 텍스트",
      retrieved: "열람일",
      from: "출처"
    },
    hi: {
      onThisPage: "इस पृष्ठ पर",
      minRead: (n) => `~${n} मिनट पठन`,
      cite: "उद्धृत करें",
      citeTitle: "इस प्रविष्टि को उद्धृत करें",
      citeSub: "उद्धरण प्रारूप चुनें और एक क्लिक में कॉपी करें।",
      copyCitation: "उद्धरण कॉपी करें",
      copyLink: "लिंक कॉपी करें",
      copied: "कॉपी किया गया ✓",
      close: "बंद करें",
      sectionLink: "अनुभाग लिंक कॉपी करें",
      sectionCopied: "अनुभाग लिंक कॉपी हो गया",
      plain: "सादा पाठ",
      retrieved: "प्राप्ति तिथि",
      from: "से"
    },
    bn: {
      onThisPage: "এই পৃষ্ঠায়",
      minRead: (n) => `~${n} মিনিট পাঠ`,
      cite: "উদ্ধৃতি",
      citeTitle: "এই এন্ট্রি উদ্ধৃত করুন",
      citeSub: "একটি উদ্ধৃতি বিন্যাস নির্বাচন করে এক ক্লিকে কপি করুন।",
      copyCitation: "উদ্ধৃতি কপি করুন",
      copyLink: "লিঙ্ক কপি করুন",
      copied: "কপি হয়েছে ✓",
      close: "বন্ধ করুন",
      sectionLink: "বিভাগের লিঙ্ক কপি করুন",
      sectionCopied: "বিভাগের লিঙ্ক কপি হয়েছে",
      plain: "সাধারণ টেক্সট",
      retrieved: "দেখার তারিখ",
      from: "থেকে"
    },
    tr: {
      onThisPage: "Bu sayfada",
      minRead: (n) => `~${n} dk okuma`,
      cite: "Alıntıla",
      citeTitle: "Bu kaydı alıntıla",
      citeSub: "Bir alıntı biçimi seçin ve tek tıkla kopyalayın.",
      copyCitation: "Alıntıyı kopyala",
      copyLink: "Bağlantıyı kopyala",
      copied: "Kopyalandı ✓",
      close: "Kapat",
      sectionLink: "Bölüm bağlantısını kopyala",
      sectionCopied: "Bölüm bağlantısı kopyalandı",
      plain: "Düz metin",
      retrieved: "Erişim tarihi",
      from: "kaynak"
    },
    id: {
      onThisPage: "Di halaman ini",
      minRead: (n) => `~${n} mnt baca`,
      cite: "Kutip",
      citeTitle: "Kutip catatan ini",
      citeSub: "Pilih format kutipan lalu salin dengan satu klik.",
      copyCitation: "Salin kutipan",
      copyLink: "Salin tautan",
      copied: "Disalin ✓",
      close: "Tutup",
      sectionLink: "Salin tautan bagian",
      sectionCopied: "Tautan bagian disalin",
      plain: "Teks biasa",
      retrieved: "Diakses",
      from: "dari"
    },
    ur: {
      onThisPage: "اس صفحے پر",
      minRead: (n) => `~${n} منٹ کا مطالعہ`,
      cite: "حوالہ دیں",
      citeTitle: "اس ریکارڈ کا حوالہ دیں",
      citeSub: "حوالے کا انداز منتخب کریں اور ایک کلک سے کاپی کریں۔",
      copyCitation: "حوالہ کاپی کریں",
      copyLink: "لنک کاپی کریں",
      copied: "کاپی ہو گیا ✓",
      close: "بند کریں",
      sectionLink: "حصے کا لنک کاپی کریں",
      sectionCopied: "حصے کا لنک کاپی ہو گیا",
      plain: "سادہ متن",
      retrieved: "حاصل کردہ",
      from: "از"
    }
  };

  const CITE_ICON_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 11H6.5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5.5A4.5 4.5 0 0 1 6 17m13.5-6h-3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5.5A4.5 4.5 0 0 1 16 17"/></svg>';

  let activeFormat = "apa";
  let lastTriggerEl = null;
  let scrollObserver = null;
  let currentHeadings = [];
  let pageObserver = null;
  let enhanceQueued = false;

  const lang = () => {
    const code = String(document.documentElement?.lang || "en").split("-")[0].toLowerCase();
    return COPY[code] ? code : "en";
  };

  const t = () => COPY[lang()] || COPY.en;

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

  function estimateReadingMinutes(text, activeLang = lang()) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return 1;
    if (["zh", "ja"].includes(activeLang)) {
      return Math.max(1, Math.round(clean.length / 420));
    }
    if (activeLang === "ko") {
      return Math.max(1, Math.round(clean.length / 360));
    }
    const words = clean.split(" ").filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  }

  function getArticleMeta() {
    const titleEl = document.querySelector(".page-hero h1, h1");
    const rawTitle = (titleEl?.textContent || document.title.split("|")[0] || "Functivo Knowledge Hub").replace(/\s+/g, " ").trim();
    const params = new URLSearchParams(window.location?.search || "");
    const rawId = params.get("id") || "entry";
    const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 48) || "entry";
    const verifiedNote = document.querySelector(".verified-note")?.textContent || "";
    const dateMatch = verifiedNote.match(/\d{4}-\d{2}-\d{2}/);
    const yearMatch = verifiedNote.match(/\b(20\d{2})\b/);
    const now = new Date();
    const isoToday = now.toISOString().slice(0, 10);
    const year = yearMatch ? yearMatch[1] : String(now.getFullYear());
    const lastVerified = dateMatch ? dateMatch[0] : year;

    let url = window.location?.href || "https://functivo.com/hub/";
    try {
      const parsed = new URL(url);
      parsed.hash = "";
      url = parsed.toString();
    } catch {
      /* keep raw url */
    }

    return {
      title: rawTitle,
      id: safeId,
      url,
      year,
      lastVerified,
      accessedDate: isoToday,
      lang: lang()
    };
  }

  function formatCitation(format, meta) {
    const c = COPY[meta.lang] || COPY.en;
    const site = "Functivo Knowledge Hub";
    if (format === "mla") {
      return `"${meta.title}." ${site}, ${meta.lastVerified}, ${meta.url}.`;
    }
    if (format === "plain") {
      return `${meta.title} — ${site} (${meta.lastVerified}). ${meta.url}`;
    }
    if (format === "bibtex") {
      const safeTitle = meta.title.replace(/[{}]/g, "");
      return `@misc{functivo_${meta.id},\n  title        = {${safeTitle}},\n  author       = {{${site}}},\n  year         = {${meta.year}},\n  url          = {${meta.url}},\n  note         = {Verified: ${meta.lastVerified}; Accessed: ${meta.accessedDate}}\n}`;
    }
    // APA 7th default
    return `${site}. (${meta.year}). ${meta.title}. ${c.retrieved} ${meta.accessedDate}, ${c.from} ${meta.url}`;
  }

  function copyText(text) {
    if (navigator?.clipboard?.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return Boolean(ok);
    } catch {
      return false;
    }
  }

  function notify(message) {
    const region = document.getElementById("toastRegion");
    if (!region) return;
    const item = document.createElement("div");
    item.className = "toast";
    item.textContent = message;
    region.appendChild(item);
    window.setTimeout(() => item.remove(), 2400);
  }

  function flashCopied(btn, originalHtml, labels) {
    if (!btn) return;
    btn.classList.add("is-copied");
    btn.textContent = labels.copied;
    window.setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.innerHTML = originalHtml;
    }, 1800);
  }

  function ensureCitationModal() {
    let backdrop = document.getElementById("fkhCiteBackdrop");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "fkhCiteBackdrop";
    backdrop.className = "fkh-cite-backdrop";
    backdrop.hidden = true;
    backdrop.setAttribute("role", "presentation");
    backdrop.innerHTML = `
      <div class="fkh-cite-dialog" role="dialog" aria-modal="true" aria-labelledby="fkhCiteTitle">
        <div class="fkh-cite-head">
          <div>
            <h2 id="fkhCiteTitle"></h2>
            <p id="fkhCiteSub"></p>
          </div>
          <button type="button" class="fkh-cite-close" id="fkhCiteClose" aria-label="Close">×</button>
        </div>
        <div class="fkh-cite-tabs" role="tablist">
          <button type="button" class="fkh-cite-tab" role="tab" data-cite-format="apa">APA 7</button>
          <button type="button" class="fkh-cite-tab" role="tab" data-cite-format="mla">MLA 9</button>
          <button type="button" class="fkh-cite-tab" role="tab" data-cite-format="plain" id="fkhCitePlainTab">Plain text</button>
          <button type="button" class="fkh-cite-tab" role="tab" data-cite-format="bibtex">BibTeX</button>
        </div>
        <textarea class="fkh-cite-output" id="fkhCiteOutput" readonly rows="4"></textarea>
        <div class="fkh-cite-actions">
          <button type="button" class="fkh-cite-copy-link" id="fkhCiteCopyLink"></button>
          <button type="button" class="fkh-cite-copy-primary" id="fkhCiteCopyBtn"></button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeCitationModal();
    });
    backdrop.querySelector("#fkhCiteClose")?.addEventListener("click", closeCitationModal);
    backdrop.querySelectorAll("[data-cite-format]").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeFormat = tab.getAttribute("data-cite-format") || "apa";
        syncCitationModalContent();
      });
    });
    backdrop.querySelector("#fkhCiteCopyBtn")?.addEventListener("click", async (e) => {
      const out = backdrop.querySelector("#fkhCiteOutput");
      const text = out?.value || "";
      const ok = await copyText(text);
      if (ok) {
        const btn = e.currentTarget;
        flashCopied(btn, esc(t().copyCitation), t());
      }
    });
    backdrop.querySelector("#fkhCiteCopyLink")?.addEventListener("click", async (e) => {
      const meta = getArticleMeta();
      const ok = await copyText(meta.url);
      if (ok) {
        const btn = e.currentTarget;
        flashCopied(btn, esc(t().copyLink), t());
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !backdrop.hidden) {
        closeCitationModal();
      }
    });

    return backdrop;
  }

  function syncCitationModalContent() {
    const backdrop = ensureCitationModal();
    const labels = t();
    const meta = getArticleMeta();
    backdrop.querySelector("#fkhCiteTitle").textContent = labels.citeTitle;
    backdrop.querySelector("#fkhCiteSub").textContent = labels.citeSub;
    backdrop.querySelector("#fkhCiteClose").setAttribute("aria-label", labels.close);
    backdrop.querySelector("#fkhCitePlainTab").textContent = labels.plain;
    backdrop.querySelector("#fkhCiteCopyBtn").textContent = labels.copyCitation;
    backdrop.querySelector("#fkhCiteCopyLink").textContent = labels.copyLink;

    backdrop.querySelectorAll("[data-cite-format]").forEach((tab) => {
      const isSelected = tab.getAttribute("data-cite-format") === activeFormat;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    const out = backdrop.querySelector("#fkhCiteOutput");
    out.setAttribute("data-format", activeFormat);
    out.value = formatCitation(activeFormat, meta);
  }

  function openCitationModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    const backdrop = ensureCitationModal();
    syncCitationModalContent();
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    window.setTimeout(() => {
      backdrop.querySelector("#fkhCiteClose")?.focus();
    }, 20);
  }

  function closeCitationModal() {
    const backdrop = document.getElementById("fkhCiteBackdrop");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  function injectHeadingAnchors(article) {
    const labels = t();
    const headings = [...article.querySelectorAll("h2, h3")].filter((h) => h.textContent.trim());
    const used = new Set();
    headings.forEach((heading, idx) => {
      if (!heading.id) {
        let id = `section-${idx + 1}`;
        while (used.has(id) || document.getElementById(id)) id += "-x";
        heading.id = id;
      }
      used.add(heading.id);
      if (heading.querySelector(".fkh-heading-anchor")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fkh-heading-anchor";
      btn.textContent = "#";
      btn.setAttribute("aria-label", labels.sectionLink);
      btn.title = labels.sectionLink;
      btn.addEventListener("click", async (event) => {
        event.preventDefault();
        const url = new URL(window.location.href);
        url.hash = heading.id;
        const ok = await copyText(url.toString());
        if (ok) {
          btn.classList.add("is-copied");
          btn.textContent = "✓";
          notify(t().sectionCopied);
          window.setTimeout(() => {
            btn.classList.remove("is-copied");
            btn.textContent = "#";
          }, 1600);
        }
      });
      heading.appendChild(btn);
    });
    return headings;
  }

  function setActiveTocLink(id) {
    const toc = document.getElementById("fkhStickyToc");
    if (!toc) return;
    toc.querySelectorAll("a[data-toc-target]").forEach((a) => {
      const match = a.getAttribute("data-toc-target") === id;
      a.classList.toggle("is-active", match);
      if (match) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  function buildStickyToc(article, headings) {
    const sidebar = document.querySelector(".record-sidebar, .article-sidebar");
    if (!sidebar) return;

    const existing = document.getElementById("fkhStickyToc");
    if (existing) existing.remove();

    if (headings.length < 2) return;

    const panelClass = sidebar.classList.contains("record-sidebar") ? "record-sidebar-panel" : "sidebar-panel";
    const section = document.createElement("nav");
    section.id = "fkhStickyToc";
    section.className = `${panelClass} fkh-sticky-toc`;
    section.setAttribute("aria-label", t().onThisPage);

    const isRtl = () => lang() === "ar" || lang() === "ur";
    const bidiRe = /(\([A-Za-z0-9][A-Za-z0-9\s.,:/+\-–—'’&]*[A-Za-z0-9]\)|\b[A-Za-z][A-Za-z0-9]*(?:[./+\-–—:][A-Za-z0-9]+)*(?:(?:\s+[—–-]\s+|\s+)(?:[A-Za-z0-9][A-Za-z0-9./+\-–—:]*|\([A-Za-z0-9][A-Za-z0-9\s.,:/+\-–—'’&]*[A-Za-z0-9]\)))*|\b\d{4}-\d{2}-\d{2}\b|\b\d+(?:\.\d+)+%?(?=\s|$|[،,.؛:)]))/g;
    const bidiLabel = (val) => {
      const s = String(val ?? "");
      if (!isRtl() || (!/[A-Za-z]/.test(s) && !/\d+\.\d+/.test(s))) return esc(s);
      let out = "", last = 0, m;
      bidiRe.lastIndex = 0;
      while ((m = bidiRe.exec(s)) !== null) {
        if (m.index > last) out += esc(s.slice(last, m.index));
        out += `<span class="fkh-bidi-ltr" dir="ltr">${esc(m[0])}</span>`;
        last = m.index + m[0].length;
      }
      if (last < s.length) out += esc(s.slice(last));
      return out;
    };
    const headingText = esc(t().onThisPage);
    const itemsHtml = headings.map((h) => {
      const label = h.textContent.replace(/#\s*$/, "").trim();
      const sub = h.tagName === "H3" ? " is-subheading" : "";
      return `<li class="fkh-sticky-toc-item${sub}"><a href="#${esc(h.id)}" data-toc-target="${esc(h.id)}">${bidiLabel(label)}</a></li>`;
    }).join("");

    section.innerHTML = `<h2>${headingText}</h2><ol class="fkh-sticky-toc-list">${itemsHtml}</ol>`;
    sidebar.prepend(section);

    section.querySelectorAll("a[data-toc-target]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("data-toc-target");
        const target = targetId ? document.getElementById(targetId) : null;
        if (!target) return;
        event.preventDefault();
        setActiveTocLink(targetId);
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        try {
          const url = new URL(window.location.href);
          url.hash = targetId;
          window.history.replaceState({}, "", url);
        } catch {
          /* ignore */
        }
      });
    });

    currentHeadings = headings;
    if (scrollObserver) {
      scrollObserver.disconnect();
      scrollObserver = null;
    }

    if (typeof IntersectionObserver === "function") {
      scrollObserver = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActiveTocLink(visible[0].target.id);
        }
      }, {
        rootMargin: "-90px 0px -65% 0px",
        threshold: [0, 1]
      });
      currentHeadings.forEach((h) => scrollObserver.observe(h));
    }

    setActiveTocLink(currentHeadings[0]?.id || "");
  }

  function enhanceToolbarAndSidebar(article) {
    const labels = t();
    const toolbar = article.querySelector(".phase8-reader-toolbar");
    if (toolbar) {
      const textOnly = article.textContent || "";
      const mins = estimateReadingMinutes(textOnly, lang());
      let metaEl = toolbar.querySelector(".fkh-read-meta");
      if (!metaEl) {
        metaEl = document.createElement("span");
        metaEl.className = "fkh-read-meta";
        const firstGroup = toolbar.querySelector(".phase8-reader-tools-group");
        if (firstGroup) firstGroup.appendChild(metaEl);
      }
      const readText = labels.minRead(mins);
      const readHtml = (lang() === "ar" || lang() === "ur")
        ? esc(readText).replace(new RegExp(`~${mins}`), `<span class="fkh-bidi-ltr" dir="ltr">~${mins}</span>`)
        : esc(readText);
      metaEl.innerHTML = `<span class="fkh-meta-sep" aria-hidden="true">·</span><span class="fkh-read-time">${readHtml}</span>`;

      const secondary = toolbar.querySelector(".phase8-reader-secondary");
      if (secondary && !secondary.querySelector(".fkh-cite-btn")) {
        const citeBtn = document.createElement("button");
        citeBtn.type = "button";
        citeBtn.className = "fkh-cite-btn";
        citeBtn.innerHTML = `${CITE_ICON_SVG}<span>${esc(labels.cite)}</span>`;
        citeBtn.addEventListener("click", () => openCitationModal(citeBtn));
        secondary.prepend(citeBtn);
      } else if (secondary) {
        const span = secondary.querySelector(".fkh-cite-btn span");
        if (span) span.textContent = labels.cite;
      }
    }

    // Also place a subtle Cite button right under the Sources list on record.html
    const sourcesPanel = document.querySelector(".record-sidebar .record-source-list")?.closest(".record-sidebar-panel");
    if (sourcesPanel && !sourcesPanel.querySelector(".fkh-sidebar-cite-btn")) {
      const sideBtn = document.createElement("button");
      sideBtn.type = "button";
      sideBtn.className = "fkh-cite-btn fkh-sidebar-cite-btn";
      sideBtn.innerHTML = `${CITE_ICON_SVG}<span>${esc(labels.cite)}</span>`;
      sideBtn.addEventListener("click", () => openCitationModal(sideBtn));
      sourcesPanel.appendChild(sideBtn);
    } else if (sourcesPanel) {
      const span = sourcesPanel.querySelector(".fkh-sidebar-cite-btn span");
      if (span) span.textContent = labels.cite;
    }
  }

  function enhance() {
    const path = String(window.location?.pathname || "").toLowerCase();
    if (!path.endsWith("record.html") && !path.endsWith("topic.html")) return false;
    const article = document.querySelector(".record-article-panel, .topic-article-panel");
    if (!article) return false;

    const headings = injectHeadingAnchors(article);
    buildStickyToc(article, headings);
    enhanceToolbarAndSidebar(article);

    const backdrop = document.getElementById("fkhCiteBackdrop");
    if (backdrop && !backdrop.hidden) {
      syncCitationModalContent();
    }
    return true;
  }

  function scheduleEnhance() {
    if (enhanceQueued) return;
    enhanceQueued = true;
    const run = () => {
      enhanceQueued = false;
      enhance();
    };
    if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(run);
    else window.setTimeout(run, 16);
  }

  function init() {
    enhance();
    const root = document.getElementById("pageContent");
    if (root && typeof MutationObserver === "function" && !pageObserver) {
      pageObserver = new MutationObserver(() => scheduleEnhance());
      pageObserver.observe(root, { childList: true, subtree: false });
    }
    if (typeof MutationObserver === "function" && document.documentElement) {
      const langObserver = new MutationObserver(() => scheduleEnhance());
      langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    // Re-check once right after phase8.js finishes injecting the reader toolbar.
    window.setTimeout(scheduleEnhance, 120);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  window.FUNCTIVO_READER = {
    COPY,
    estimateReadingMinutes,
    formatCitation,
    openCitationModal,
    closeCitationModal,
    enhance
  };
})();
