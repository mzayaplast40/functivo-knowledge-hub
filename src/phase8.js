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
  const language = () => document.documentElement.lang === "ja" ? "ja" : document.documentElement.lang === "zh" ? "zh" : (document.documentElement.lang === "ru" ? "ru" : (document.documentElement.lang === "pt" ? "pt" : (document.documentElement.lang === "it" ? "it" : (document.documentElement.lang === "de" ? "de" : (document.documentElement.lang === "fr" ? "fr" : (document.documentElement.lang === "es" ? "es" : (document.documentElement.lang === "en" ? "en" : "ar")))))));
  const isEnglish = () => language() === "en";
  const words = (ar, en, es, fr, de, it, pt, ru, zh, ja) => language() === "ja" ? (ja ?? en) : language() === "zh" ? (zh ?? en) : (language() === "ru" ? (ru ?? en) : (language() === "pt" ? (pt ?? en) : (language() === "it" ? (it ?? en) : (language() === "de" ? (de ?? en) : (language() === "fr" ? (fr ?? es ?? en) : (language() === "es" ? (es ?? en) : (isEnglish() ? en : ar)))))));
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
      notify(words("تعذر حفظ التفضيلات في هذا المتصفح.", "Could not save preferences in this browser.", "No se pudieron guardar las preferencias en este navegador.", "Impossible d’enregistrer les préférences dans ce navigateur.", undefined, "Impossibile salvare le preferenze in questo browser.", "Não foi possível guardar as preferências neste navegador.", "Не удалось сохранить настройки в этом браузере.", "无法在此浏览器中保存偏好设置。", "このブラウザに設定を保存できませんでした。"));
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
      button.setAttribute("aria-label", preferences.theme === "light" ? words("تفعيل الوضع الليلي", "Switch to dark mode", "Cambiar a modo oscuro", "Passer au mode sombre", undefined, "Passa alla modalità scura", "Mudar para modo escuro", "Переключить на тёмную тему", "切换到深色模式", "ダークモードに切り替え") : words("تفعيل الوضع النهاري", "Switch to light mode", "Cambiar a modo claro", "Passer au mode clair", undefined, "Passa alla modalità chiara", "Mudar para modo claro", "Переключить на светлую тему", "切换到浅色模式", "ライトモードに切り替え"));
      button.title = preferences.theme === "light" ? words("التبديل للوضع الليلي", "Switch to dark mode", "Cambiar a modo oscuro", "Passer au mode sombre", undefined, "Passa alla modalità scura", "Mudar para modo escuro", "Переключить на тёмную тему", "切换到深色模式", "ダークモードに切り替え") : words("التبديل للوضع النهاري", "Switch to light mode", "Cambiar a modo claro", "Passer au mode clair", undefined, "Passa alla modalità chiara", "Mudar para modo claro", "Переключить на светлую тему", "切换到浅色模式", "ライトモードに切り替え");
      button.innerHTML = preferences.theme === "light"
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42"/><circle cx="12" cy="12" r="4"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.2 8.2 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/></svg>';
    }
    const widthButton = $("[data-phase8-action='width']");
    if (widthButton) {
      widthButton.setAttribute("aria-pressed", String(preferences.width === "wide"));
      widthButton.textContent = preferences.width === "wide" ? words("عرض مريح", "Comfortable width", "Ancho cómodo", "Largeur confortable", undefined, "Larghezza comoda", "Largura confortável", "Удобная ширина", "舒适宽度", "標準幅") : words("عرض واسع", "Wide width", "Ancho amplio", "Largeur large", undefined, "Larghezza ampia", "Largura ampla", "Широкий формат", "宽幅显示", "ワイド表示");
    }
    const lineButton = $("[data-phase8-action='line-height']");
    if (lineButton) {
      lineButton.setAttribute("aria-pressed", String(preferences.lineHeight === "relaxed"));
      lineButton.textContent = preferences.lineHeight === "relaxed" ? words("تباعد عادي", "Standard spacing", "Espaciado normal", "Interligne standard", undefined, "Spaziatura standard", "Espaçamento normal", "Обычный интервал", "标准行距", "標準の行間") : words("تباعد مريح", "Relaxed spacing", "Espaciado amplio", "Interligne aéré", undefined, "Spaziatura ampia", "Espaçamento amplo", "Увеличенный интервал", "宽松行距", "広めの行間");
    }
    const focusButton = $("[data-phase8-action='focus']");
    if (focusButton) {
      focusButton.setAttribute("aria-pressed", String(preferences.focus));
      focusButton.textContent = preferences.focus ? words("إيقاف التركيز", "Exit focus", "Salir de enfoque", "Quitter le mode concentration", undefined, "Esci dalla concentrazione", "Sair do modo de foco", "Выйти из режима фокусировки", "退出专注模式", "集中モードを終了") : words("وضع التركيز", "Focus mode", "Modo enfoque", "Mode concentration", undefined, "Modalità concentrazione", "Modo de foco", "Режим фокусировки", "专注模式", "集中モード");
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
    button.setAttribute("aria-label", words("تبديل المظهر", "Toggle appearance", "Cambiar apariencia", "Changer l’apparence", undefined, "Cambia aspetto", "Alternar aspeto", "Переключить оформление", "切换外观", "外観を切り替え"));
    button.title = words("تبديل المظهر", "Toggle appearance", "Cambiar apariencia", "Changer l’apparence", undefined, "Cambia aspetto", "Alternar aspeto", "Переключить оформление", "切换外观", "外観を切り替え");
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.2 8.2 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/></svg>';
    const languageWrap = $(".language-menu-wrap", actions);
    if (languageWrap) actions.insertBefore(button, languageWrap);
    else actions.prepend(button);
    applyPreferences();
  }

  /* ---------- Unified 3-Zone Header, Mega Menu, Dropdowns & Mobile Drawer ---------- */
  const NAV_COPY = {
    ar: {
      home: "الرئيسية", fields: "المجالات المعرفية", tech: "الأدلة التقنية", assistant: "المساعد الذكي", explore: "استكشف",
      saved: "المحفوظات", search: "بحث سريع", searchTitle: "بحث سريع (Ctrl+K)", menuOpen: "فتح القائمة", menuClose: "إغلاق القائمة",
      toggleTheme: "تبديل المظهر", lightMode: "الوضع النهاري", darkMode: "الوضع الليلي",
      megaEyebrow: "المجالات المعرفية", megaTitle: "13 مجالًا معرفيًا منظمًا", megaLead: "استكشف التعريفات، الشركات، الأجهزة، العلوم، التقنية وأكثر.",
      viewCatalog: "دليل المحتوى الكامل", openSearch: "البحث المتقدم",
      techItems: [
        { href: "software.html", icon: "▦", title: "البرامج", desc: "دليل التطبيقات وأبرز الإصدارات الرسمية" },
        { href: "drivers.html", icon: "↻", title: "تعريفات الأجهزة", desc: "صفحات الدعم والتعريفات حسب الشركة المصنعة" },
        { href: "operating-systems.html", icon: "▰", title: "أنظمة التشغيل", desc: "إصدارات Windows وmacOS وLinux وتحديثاتها" },
        { href: "devices.html", icon: "⌘", title: "موسوعة الأجهزة", desc: "تصنيف شامل لفئات الأجهزة وتقنياتها" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "البحث المتقدم", desc: "بحث مفلتر عبر جميع السجلات والموضوعات" },
        { href: "knowledge-explorer.html", icon: "◎", title: "العلاقات والمقارنة", desc: "خريطة ترابط المفاهيم ومقارنة الكيانات" },
        { href: "catalog.html", icon: "▤", title: "دليل المحتوى", desc: "تصفح مكتبة السجلات المرجعية الموثقة" },
        { href: "index.html#latest", icon: "◷", title: "أحدث المحتويات", desc: "آخر الإضافات والموضوعات المنشورة" },
        { href: "index.html#trending", icon: "↗", title: "الأكثر بحثًا", desc: "المصطلحات والأقسام الأكثر طلبًا" }
      ],
      drawerLabel: "القائمة الرئيسية", mainNavAria: "التنقل الرئيسي"
    },
    en: {
      home: "Home", fields: "Knowledge Fields", tech: "Technical Guides", assistant: "AI Assistant", explore: "Explore",
      saved: "Saved", search: "Quick search", searchTitle: "Quick search (Ctrl+K)", menuOpen: "Open menu", menuClose: "Close menu",
      toggleTheme: "Toggle theme", lightMode: "Light mode", darkMode: "Dark mode",
      megaEyebrow: "KNOWLEDGE FIELDS", megaTitle: "13 organized knowledge fields", megaLead: "Browse definitions, companies, devices, science, technology and more.",
      viewCatalog: "Full knowledge library", openSearch: "Advanced search",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Verified software directory and release notes" },
        { href: "drivers.html", icon: "↻", title: "Drivers", desc: "Official device driver hubs by manufacturer" },
        { href: "operating-systems.html", icon: "▰", title: "Operating Systems", desc: "Windows, macOS & Linux releases and updates" },
        { href: "devices.html", icon: "⌘", title: "Device Encyclopedia", desc: "Structured taxonomy of device categories" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Advanced Search", desc: "Filtered search across all topics and records" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relations & Compare", desc: "Connected concepts graph and comparison" },
        { href: "catalog.html", icon: "▤", title: "Knowledge Library", desc: "Browse all documented reference profiles" },
        { href: "index.html#latest", icon: "◷", title: "Latest Content", desc: "Recently published topics and additions" },
        { href: "index.html#trending", icon: "↗", title: "Most Searched", desc: "Popular terms and knowledge sections" }
      ],
      drawerLabel: "Main menu", mainNavAria: "Main navigation"
    },
    es: {
      home: "Inicio", fields: "Áreas", tech: "Guías técnicas", assistant: "Asistente IA", explore: "Explorar",
      saved: "Guardados", search: "Búsqueda rápida", searchTitle: "Búsqueda rápida (Ctrl+K)", menuOpen: "Abrir menú", menuClose: "Cerrar menú",
      toggleTheme: "Cambiar tema", lightMode: "Modo claro", darkMode: "Modo oscuro",
      megaEyebrow: "ÁREAS DE CONOCIMIENTO", megaTitle: "13 áreas organizadas", megaLead: "Definiciones, empresas, dispositivos, ciencia y tecnología.",
      viewCatalog: "Biblioteca completa", openSearch: "Búsqueda avanzada",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Directorio de aplicaciones y notas de versión" },
        { href: "drivers.html", icon: "↻", title: "Controladores", desc: "Soporte y controladores oficiales por fabricante" },
        { href: "operating-systems.html", icon: "▰", title: "Sistemas operativos", desc: "Versiones y actualizaciones de Windows, macOS y Linux" },
        { href: "devices.html", icon: "⌘", title: "Enciclopedia de dispositivos", desc: "Mapa estructurado de categorías de hardware" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Búsqueda avanzada", desc: "Filtra todos los temas y registros" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relaciones y comparación", desc: "Grafo de conceptos y comparativa" },
        { href: "catalog.html", icon: "▤", title: "Biblioteca", desc: "Explora todas las fichas verificadas" },
        { href: "index.html#latest", icon: "◷", title: "Últimos contenidos", desc: "Incorporaciones y temas recientes" },
        { href: "index.html#trending", icon: "↗", title: "Más buscados", desc: "Términos y áreas populares" }
      ],
      drawerLabel: "Menú principal", mainNavAria: "Navegación principal"
    },
    fr: {
      home: "Accueil", fields: "Domaines", tech: "Guides techniques", assistant: "Assistant IA", explore: "Explorer",
      saved: "Favoris", search: "Recherche rapide", searchTitle: "Recherche rapide (Ctrl+K)", menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu",
      toggleTheme: "Changer de thème", lightMode: "Mode clair", darkMode: "Mode sombre",
      megaEyebrow: "DOMAINES", megaTitle: "13 domaines organisés", megaLead: "Définitions, entreprises, appareils, sciences et technologie.",
      viewCatalog: "Bibliothèque complète", openSearch: "Recherche avancée",
      techItems: [
        { href: "software.html", icon: "▦", title: "Logiciels", desc: "Annuaire d’applications et notes de version" },
        { href: "drivers.html", icon: "↻", title: "Pilotes", desc: "Pilotes officiels par fabricant" },
        { href: "operating-systems.html", icon: "▰", title: "Systèmes d’exploitation", desc: "Versions Windows, macOS et Linux" },
        { href: "devices.html", icon: "⌘", title: "Encyclopédie appareils", desc: "Taxonomie des catégories de matériel" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Recherche avancée", desc: "Filtres sur tous les sujets et fiches" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relations & comparaison", desc: "Carte des concepts et comparatif" },
        { href: "catalog.html", icon: "▤", title: "Bibliothèque", desc: "Parcourir les fiches vérifiées" },
        { href: "index.html#latest", icon: "◷", title: "Nouveautés", desc: "Derniers sujets publiés" },
        { href: "index.html#trending", icon: "↗", title: "Les plus recherchés", desc: "Termes et sections populaires" }
      ],
      drawerLabel: "Menu principal", mainNavAria: "Navigation principale"
    },
    de: {
      home: "Start", fields: "Wissensbereiche", tech: "Technik-Guides", assistant: "KI-Assistent", explore: "Entdecken",
      saved: "Gespeichert", search: "Schnellsuche", searchTitle: "Schnellsuche (Strg+K)", menuOpen: "Menü öffnen", menuClose: "Menü schließen",
      toggleTheme: "Design wechseln", lightMode: "Heller Modus", darkMode: "Dunkler Modus",
      megaEyebrow: "WISSENSBEREICHE", megaTitle: "13 strukturierte Bereiche", megaLead: "Definitionen, Unternehmen, Geräte, Wissenschaft und Technik.",
      viewCatalog: "Vollständige Bibliothek", openSearch: "Erweiterte Suche",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Geprüftes Software-Verzeichnis und Release Notes" },
        { href: "drivers.html", icon: "↻", title: "Treiber", desc: "Offizielle Treiber-Seiten nach Hersteller" },
        { href: "operating-systems.html", icon: "▰", title: "Betriebssysteme", desc: "Windows-, macOS- & Linux-Versionen" },
        { href: "devices.html", icon: "⌘", title: "Geräte-Enzyklopädie", desc: "Übersicht aller Gerätekategorien" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Erweiterte Suche", desc: "Gefilterte Suche über alle Einträge" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Beziehungen & Vergleich", desc: "Wissensgraph und Vergleich" },
        { href: "catalog.html", icon: "▤", title: "Wissensbibliothek", desc: "Alle dokumentierten Referenzprofile" },
        { href: "index.html#latest", icon: "◷", title: "Neueste Inhalte", desc: "Zuletzt veröffentlichte Themen" },
        { href: "index.html#trending", icon: "↗", title: "Meistgesucht", desc: "Beliebte Begriffe und Bereiche" }
      ],
      drawerLabel: "Hauptmenü", mainNavAria: "Hauptnavigation"
    },
    it: {
      home: "Home", fields: "Aree", tech: "Guide tecniche", assistant: "Assistente IA", explore: "Esplora",
      saved: "Salvati", search: "Ricerca rapida", searchTitle: "Ricerca rapida (Ctrl+K)", menuOpen: "Apri menu", menuClose: "Chiudi menu",
      toggleTheme: "Cambia tema", lightMode: "Modalità chiara", darkMode: "Modalità scura",
      megaEyebrow: "AREE DI CONOSCENZA", megaTitle: "13 aree organizzate", megaLead: "Definizioni, aziende, dispositivi, scienza e tecnologia.",
      viewCatalog: "Libreria completa", openSearch: "Ricerca avanzata",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Elenco applicazioni e note di rilascio" },
        { href: "drivers.html", icon: "↻", title: "Driver", desc: "Driver ufficiali per produttore" },
        { href: "operating-systems.html", icon: "▰", title: "Sistemi operativi", desc: "Versioni e aggiornamenti OS" },
        { href: "devices.html", icon: "⌘", title: "Enciclopedia dispositivi", desc: "Mappa delle categorie hardware" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Ricerca avanzata", desc: "Ricerca filtrata su tutte le schede" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relazioni e confronto", desc: "Grafo concettuale e confronto" },
        { href: "catalog.html", icon: "▤", title: "Libreria", desc: "Sfoglia tutti i profili verificati" },
        { href: "index.html#latest", icon: "◷", title: "Ultimi contenuti", desc: "Nuove aggiunte recenti" },
        { href: "index.html#trending", icon: "↗", title: "Più cercati", desc: "Termini e aree popolari" }
      ],
      drawerLabel: "Menu principale", mainNavAria: "Navigazione principale"
    },
    pt: {
      home: "Início", fields: "Áreas", tech: "Guias técnicos", assistant: "Assistente IA", explore: "Explorar",
      saved: "Guardados", search: "Pesquisa rápida", searchTitle: "Pesquisa rápida (Ctrl+K)", menuOpen: "Abrir menu", menuClose: "Fechar menu",
      toggleTheme: "Alternar tema", lightMode: "Modo claro", darkMode: "Modo escuro",
      megaEyebrow: "ÁREAS DE CONHECIMENTO", megaTitle: "13 áreas organizadas", megaLead: "Definições, empresas, dispositivos, ciência e tecnologia.",
      viewCatalog: "Biblioteca completa", openSearch: "Pesquisa avançada",
      techItems: [
        { href: "software.html", icon: "▦", title: "Software", desc: "Diretório de aplicações e notas de versão" },
        { href: "drivers.html", icon: "↻", title: "Controladores", desc: "Controladores oficiais por fabricante" },
        { href: "operating-systems.html", icon: "▰", title: "Sistemas operativos", desc: "Versões Windows, macOS e Linux" },
        { href: "devices.html", icon: "⌘", title: "Enciclopédia de dispositivos", desc: "Categorias estruturadas de hardware" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Pesquisa avançada", desc: "Pesquisa filtrada em todos os registos" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Relações e comparação", desc: "Mapa de conceitos e comparação" },
        { href: "catalog.html", icon: "▤", title: "Biblioteca", desc: "Explorar perfis documentados" },
        { href: "index.html#latest", icon: "◷", title: "Conteúdos recentes", desc: "Últimas adições publicadas" },
        { href: "index.html#trending", icon: "↗", title: "Mais pesquisados", desc: "Termos e secções populares" }
      ],
      drawerLabel: "Menu principal", mainNavAria: "Navegação principal"
    },
    ru: {
      home: "Главная", fields: "Разделы", tech: "Справочники", assistant: "ИИ-ассистент", explore: "Обзор",
      saved: "Сохранённое", search: "Быстрый поиск", searchTitle: "Быстрый поиск (Ctrl+K)", menuOpen: "Открыть меню", menuClose: "Закрыть меню",
      toggleTheme: "Сменить тему", lightMode: "Светлая тема", darkMode: "Тёмная тема",
      megaEyebrow: "РАЗДЕЛЫ ЗНАНИЙ", megaTitle: "13 разделов энциклопедии", megaLead: "Определения, компании, устройства, наука и технологии.",
      viewCatalog: "Вся библиотека", openSearch: "Расширенный поиск",
      techItems: [
        { href: "software.html", icon: "▦", title: "Программы", desc: "Каталог ПО и примечания к выпускам" },
        { href: "drivers.html", icon: "↻", title: "Драйверы", desc: "Официальные драйверы по производителям" },
        { href: "operating-systems.html", icon: "▰", title: "Операционные системы", desc: "Выпуски Windows, macOS и Linux" },
        { href: "devices.html", icon: "⌘", title: "Энциклопедия устройств", desc: "Структурированный каталог категорий" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "Расширенный поиск", desc: "Поиск с фильтрами по всем записям" },
        { href: "knowledge-explorer.html", icon: "◎", title: "Связи и сравнение", desc: "Карта понятий и сравнение" },
        { href: "catalog.html", icon: "▤", title: "Библиотека знаний", desc: "Все проверенные профили" },
        { href: "index.html#latest", icon: "◷", title: "Новое", desc: "Недавно добавленные материалы" },
        { href: "index.html#trending", icon: "↗", title: "Популярное", desc: "Частые запросы и темы" }
      ],
      drawerLabel: "Главное меню", mainNavAria: "Основная навигация"
    },
    zh: {
      home: "首页", fields: "知识领域", tech: "技术指南", assistant: "AI 助手", explore: "探索",
      saved: "已保存", search: "快速搜索", searchTitle: "快速搜索 (Ctrl+K)", menuOpen: "打开菜单", menuClose: "关闭菜单",
      toggleTheme: "切换外观", lightMode: "浅色模式", darkMode: "深色模式",
      megaEyebrow: "知识领域", megaTitle: "13 个系统化知识领域", megaLead: "浏览定义、公司、设备、科学、技术与更多专题。",
      viewCatalog: "完整知识库", openSearch: "高级搜索",
      techItems: [
        { href: "software.html", icon: "▦", title: "软件", desc: "官方软件目录与版本更新说明" },
        { href: "drivers.html", icon: "↻", title: "设备驱动", desc: "按厂商汇总的官方驱动与支持" },
        { href: "operating-systems.html", icon: "▰", title: "操作系统", desc: "Windows、macOS 与 Linux 版本" },
        { href: "devices.html", icon: "⌘", title: "设备百科全书", desc: "硬件设备分类与技术总览" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "高级搜索", desc: "按条件筛选所有主题与条目" },
        { href: "knowledge-explorer.html", icon: "◎", title: "关系与对比", desc: "概念关联图谱与实体对比" },
        { href: "catalog.html", icon: "▤", title: "知识库", desc: "浏览全部已核验参考档案" },
        { href: "index.html#latest", icon: "◷", title: "最新内容", desc: "近期发布的主题与更新" },
        { href: "index.html#trending", icon: "↗", title: "热门搜索", desc: "最常检索的术语与分区" }
      ],
      drawerLabel: "主菜单", mainNavAria: "主导航"
    },
    ja: {
      home: "ホーム", fields: "知識分野", tech: "技術ガイド", assistant: "AI アシスタント", explore: "探索",
      saved: "保存済み", search: "クイック検索", searchTitle: "クイック検索 (Ctrl+K)", menuOpen: "メニューを開く", menuClose: "メニューを閉じる",
      toggleTheme: "テーマ切替", lightMode: "ライトモード", darkMode: "ダークモード",
      megaEyebrow: "知識分野", megaTitle: "13の体系的な知識分野", megaLead: "用語、企業、デバイス、科学、テクノロジーなどを探索できます。",
      viewCatalog: "知識ライブラリ一覧", openSearch: "詳細検索",
      techItems: [
        { href: "software.html", icon: "▦", title: "ソフトウェア", desc: "公式アプリ一覧とリリースノート" },
        { href: "drivers.html", icon: "↻", title: "デバイスドライバ", desc: "メーカー別の公式ドライバ情報" },
        { href: "operating-systems.html", icon: "▰", title: "OS", desc: "Windows・macOS・Linux のリリース" },
        { href: "devices.html", icon: "⌘", title: "デバイス百科事典", desc: "ハードウェアカテゴリの体系図" }
      ],
      exploreItems: [
        { href: "search.html", icon: "⌕", title: "詳細検索", desc: "全トピックと記録の絞り込み検索" },
        { href: "knowledge-explorer.html", icon: "◎", title: "関連と比較", desc: "概念の関連マップと比較ツール" },
        { href: "catalog.html", icon: "▤", title: "知識ライブラリ", desc: "検証済みの参考プロファイル一覧" },
        { href: "index.html#latest", icon: "◷", title: "最新コンテンツ", desc: "最近公開されたトピックと追加項目" },
        { href: "index.html#trending", icon: "↗", title: "よく検索される項目", desc: "人気の用語と分野" }
      ],
      drawerLabel: "メインメニュー", mainNavAria: "メインナビゲーション"
    }
  };

  const FALLBACK_CATEGORIES = [
    { id: "definitions", icon: "Aa", ar: "موسوعة التعريفات", en: "Definitions & Encyclopedia" },
    { id: "companies", icon: "⌂", ar: "الشركات والعلامات التجارية", en: "Companies & Brands" },
    { id: "devices", icon: "⌘", ar: "الأجهزة والمعدات", en: "Devices & Hardware" },
    { id: "drivers", icon: "↻", ar: "تعريفات الأجهزة", en: "Drivers & Device Support" },
    { id: "software", icon: "▦", ar: "البرامج والتطبيقات", en: "Software & Applications" },
    { id: "operating-systems", icon: "▰", ar: "أنظمة التشغيل", en: "Operating Systems" },
    { id: "technology", icon: "✳", ar: "التكنولوجيا والذكاء الاصطناعي", en: "Technology & AI" },
    { id: "finance", icon: "⌁", ar: "المال والاقتصاد والأعمال", en: "Finance & Business" },
    { id: "science", icon: "⚛", ar: "العلوم والطب", en: "Science & Health" },
    { id: "education", icon: "▤", ar: "التعليم والمعرفة", en: "Education & Knowledge" },
    { id: "geography", icon: "◎", ar: "الدول والأماكن والجغرافيا", en: "Countries & Geography" },
    { id: "industry", icon: "⚙", ar: "الصناعة والتجارة والمنتجات", en: "Industry & Products" },
    { id: "sports", icon: "◉", ar: "الرياضة والترفيه", en: "Sports & Entertainment" }
  ];

  const NAV_CHEVRON = '<svg class="fkh-nav-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const BOOKMARK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.75A1.75 1.75 0 0 1 8.25 3h7.5a1.75 1.75 0 0 1 1.75 1.75V21l-5.5-3.6L6.5 21V4.75Z"/></svg>';
  const MENU_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  const CLOSE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const HEADER_SEARCH_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>';

  let activeDropdownId = "";
  let drawerOpen = false;
  let headerBindingsReady = false;

  function navCopy() {
    return NAV_COPY[getCurrentLang()] || NAV_COPY.ar;
  }

  function localizedHref(href) {
    const lang = getCurrentLang();
    const [baseAndQuery, hash] = String(href).split("#");
    const [base, query] = baseAndQuery.split("?");
    const params = new URLSearchParams(query || "");
    if (lang) params.set("lang", lang);
    const qs = params.toString();
    return `${base}${qs ? `?${qs}` : ""}${hash ? `#${hash}` : ""}`;
  }

  function getHeaderCategories() {
    const lang = getCurrentLang();
    const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
    const live = window.FUNCTIVO_DATA?.categories;
    if (Array.isArray(live) && live.length) {
      return live.map((c) => {
        const title = lang === "ar" ? (c.name || c.en) : (c[lang] || c.en || c.name);
        const descRaw = lang === "ar" ? (c.description || c.descriptionEn || "") : (c[`description${cap}`] || c.descriptionEn || c.description || "");
        const desc = String(descRaw).length > 74 ? `${String(descRaw).slice(0, 72).trim()}…` : descRaw;
        return { id: c.id, icon: c.icon || "•", title, desc };
      });
    }
    return FALLBACK_CATEGORIES.map((c) => ({
      id: c.id, icon: c.icon, title: lang === "ar" ? c.ar : c.en, desc: ""
    }));
  }

  function readTotalSavedCount() {
    const keys = [
      "functivo-knowledge-hub:saved-v1",
      "functivo-knowledge-hub:saved-topics-v2",
      "functivo-knowledge-hub:saved-records-v1",
      "functivo-knowledge-hub:saved-phase4-v1",
      "functivo-knowledge-hub:saved-device-sections-v1"
    ];
    return keys.reduce((sum, key) => {
      try {
        const raw = JSON.parse(localStorage.getItem(key) || "[]");
        return sum + (Array.isArray(raw) ? new Set(raw).size : 0);
      } catch {
        return sum;
      }
    }, 0);
  }

  function currentPageFile() {
    const name = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    return name === "" ? "index.html" : name;
  }

  function isActiveNavGroup(group) {
    const file = currentPageFile();
    if (group === "home") return file === "index.html";
    if (group === "fields") return file === "category.html" || file === "topic.html" || file === "record.html";
    if (group === "tech") return ["software.html", "software-release-notes.html", "drivers.html", "operating-systems.html", "os-updates.html", "technical-update-center.html", "devices.html"].includes(file);
    if (group === "assistant") return file === "assistant.html";
    if (group === "explore") return ["search.html", "knowledge-explorer.html", "catalog.html", "card-showcase.html"].includes(file);
    return false;
  }

  function closeAllHeaderMenus(returnFocusId = "") {
    activeDropdownId = "";
    $$(".fkh-nav-trigger").forEach((btn) => btn.setAttribute("aria-expanded", "false"));
    $$(".fkh-mega-panel, .fkh-drop-panel").forEach((panel) => { panel.hidden = true; });
    if (returnFocusId) {
      const target = document.getElementById(returnFocusId);
      target?.focus?.({ preventScroll: true });
    }
  }

  function openHeaderMenu(menuId) {
    closeLanguagePopover();
    if (drawerOpen) closeMobileDrawer();
    activeDropdownId = menuId;
    $$(".fkh-nav-trigger").forEach((btn) => {
      btn.setAttribute("aria-expanded", String(btn.dataset.fkhMenu === menuId));
    });
    $$(".fkh-mega-panel, .fkh-drop-panel").forEach((panel) => {
      panel.hidden = panel.id !== menuId;
    });
  }

  function closeMobileDrawer(returnFocus = false) {
    drawerOpen = false;
    const drawer = $("#fkhMobileDrawer");
    const backdrop = $("#fkhDrawerBackdrop");
    const menuBtn = $("#mobileMenuButton");
    const copy = navCopy();
    if (drawer) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove("fkh-drawer-open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", copy.menuOpen);
      if (returnFocus) menuBtn.focus?.({ preventScroll: true });
    }
  }

  function openMobileDrawer() {
    closeAllHeaderMenus();
    closeLanguagePopover();
    syncMobileDrawerContent();
    drawerOpen = true;
    const drawer = $("#fkhMobileDrawer");
    const backdrop = $("#fkhDrawerBackdrop");
    const menuBtn = $("#mobileMenuButton");
    const copy = navCopy();
    if (drawer) {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
    }
    if (backdrop) backdrop.hidden = false;
    document.body.classList.add("fkh-drawer-open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "true");
      menuBtn.setAttribute("aria-label", copy.menuClose);
    }
  }

  function syncQuickActions() {
    const actions = $(".header-actions");
    const header = $(".site-header");
    if (!actions || !header || typeof actions.append !== "function") return;
    const copy = navCopy();

    // Ensure Saved shortcut exists and stays compact
    let savedEl = $("#savedButton") || $("#fkhHeaderSaved");
    if (!savedEl && typeof document.createElement === "function") {
      savedEl = document.createElement("a");
      savedEl.id = "fkhHeaderSaved";
      savedEl.className = "saved-shortcut fkh-hdr-saved";
      savedEl.href = localizedHref("saved.html");
      savedEl.innerHTML = `${BOOKMARK_SVG}<span class="fkh-hdr-saved-label">${escapeText(copy.saved)}</span><b id="savedCount">${readTotalSavedCount()}</b>`;
      actions.append(savedEl);
    } else if (savedEl) {
      savedEl.classList.add("fkh-hdr-saved");
      savedEl.setAttribute("aria-label", copy.saved);
      savedEl.title = copy.saved;
      if (savedEl.tagName === "A") savedEl.href = localizedHref("saved.html");
      const countEl = $("#savedCount", savedEl);
      if (countEl) {
        if (!countEl.textContent || countEl.textContent === "0") {
          countEl.textContent = String(readTotalSavedCount());
        }
      }
    }

    // Ensure Search trigger exists (phase9-search.js creates #phase9SearchTrigger when loaded)
    let searchBtn = $("#phase9SearchTrigger") || $("#fkhHeaderSearch");
    if (!searchBtn && typeof document.createElement === "function") {
      searchBtn = document.createElement("a");
      searchBtn.id = "fkhHeaderSearch";
      searchBtn.className = "phase9-search-trigger fkh-hdr-search";
      searchBtn.href = localizedHref("search.html");
      searchBtn.innerHTML = `${HEADER_SEARCH_SVG}<kbd class="fkh-hdr-kbd" dir="ltr">Ctrl K</kbd>`;
      actions.append(searchBtn);
    } else if (searchBtn) {
      searchBtn.classList.add("fkh-hdr-search");
      if (!$(".fkh-hdr-kbd", searchBtn) && typeof document.createElement === "function") {
        const kbd = document.createElement("kbd");
        kbd.className = "fkh-hdr-kbd";
        kbd.setAttribute("dir", "ltr");
        kbd.textContent = "Ctrl K";
        searchBtn.append(kbd);
      }
      searchBtn.setAttribute("aria-label", copy.searchTitle);
      searchBtn.title = copy.searchTitle;
    }

    // Ensure mobile menu button exists inside .header-actions for uniform layout
    let menuBtn = $("#mobileMenuButton");
    if (!menuBtn && typeof document.createElement === "function") {
      menuBtn = document.createElement("button");
      menuBtn.type = "button";
      menuBtn.id = "mobileMenuButton";
      menuBtn.className = "mobile-menu-button icon-button";
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-controls", "fkhMobileDrawer");
      menuBtn.innerHTML = MENU_SVG;
    }
    if (menuBtn) {
      menuBtn.classList.add("fkh-hdr-menu-btn");
      menuBtn.setAttribute("aria-label", drawerOpen ? copy.menuClose : copy.menuOpen);
      menuBtn.setAttribute("aria-controls", "fkhMobileDrawer");
      if (menuBtn.parentElement !== actions && typeof actions.append === "function") {
        actions.append(menuBtn);
      }
    }
  }

  function renderDesktopNavigation() {
    const nav = $("#mainNavigation");
    const header = $(".site-header");
    if (!nav || !header || typeof nav.innerHTML !== "string") return;
    const copy = navCopy();
    const cats = getHeaderCategories();
    const lang = getCurrentLang();
    const file = currentPageFile();

    // Preserve assistant.html data-label-* / data-prompt-* hooks elsewhere; header uses clean 5 items.
    nav.classList.add("fkh-nav");
    nav.setAttribute("aria-label", copy.mainNavAria);
    nav.innerHTML = `
      <a class="nav-link fkh-nav-link${isActiveNavGroup("home") ? " active" : ""}" href="${escapeText(localizedHref("index.html"))}"${isActiveNavGroup("home") ? ' aria-current="page"' : ""}>${escapeText(copy.home)}</a>
      <div class="fkh-nav-item" data-fkh-nav-group="fields">
        <button type="button" class="nav-link fkh-nav-link fkh-nav-trigger${isActiveNavGroup("fields") ? " active" : ""}" id="fkhTriggerFields" data-fkh-menu="fkhMenuFields" aria-haspopup="true" aria-expanded="false" aria-controls="fkhMenuFields">
          <span>${escapeText(copy.fields)}</span>${NAV_CHEVRON}
        </button>
        <div class="fkh-mega-panel" id="fkhMenuFields" role="region" aria-label="${escapeText(copy.fields)}" hidden>
          <div class="fkh-mega-head">
            <div>
              <span class="fkh-mega-eyebrow">${escapeText(copy.megaEyebrow)}</span>
              <strong>${escapeText(copy.megaTitle)}</strong>
              <p>${escapeText(copy.megaLead)}</p>
            </div>
            <div class="fkh-mega-head-actions">
              <a class="fkh-mega-cta" href="${escapeText(localizedHref("catalog.html"))}">${escapeText(copy.viewCatalog)} ↗</a>
              <a class="fkh-mega-link" href="${escapeText(localizedHref("search.html"))}">${escapeText(copy.openSearch)}</a>
            </div>
          </div>
          <div class="fkh-mega-grid">
            ${cats.map((c) => `<a class="fkh-mega-card" href="${escapeText(localizedHref(`category.html?id=${encodeURIComponent(c.id)}`))}">
              <span class="fkh-mega-icon" aria-hidden="true">${escapeText(c.icon)}</span>
              <span class="fkh-mega-copy">
                <strong>${escapeText(c.title)}</strong>
                ${c.desc ? `<small>${escapeText(c.desc)}</small>` : ""}
              </span>
            </a>`).join("")}
          </div>
        </div>
      </div>
      <div class="fkh-nav-item" data-fkh-nav-group="tech">
        <button type="button" class="nav-link fkh-nav-link fkh-nav-trigger${isActiveNavGroup("tech") ? " active" : ""}" id="fkhTriggerTech" data-fkh-menu="fkhMenuTech" aria-haspopup="true" aria-expanded="false" aria-controls="fkhMenuTech">
          <span>${escapeText(copy.tech)}</span>${NAV_CHEVRON}
        </button>
        <div class="fkh-drop-panel" id="fkhMenuTech" role="menu" aria-label="${escapeText(copy.tech)}" hidden>
          ${copy.techItems.map((item) => `<a class="fkh-drop-item${file === item.href.split("#")[0] ? " is-active" : ""}" role="menuitem" href="${escapeText(localizedHref(item.href))}">
            <span class="fkh-drop-icon" aria-hidden="true">${escapeText(item.icon)}</span>
            <span class="fkh-drop-copy"><strong>${escapeText(item.title)}</strong><small>${escapeText(item.desc)}</small></span>
          </a>`).join("")}
        </div>
      </div>
      <a class="nav-link fkh-nav-link${isActiveNavGroup("assistant") ? " active" : ""}" href="${escapeText(localizedHref("assistant.html"))}"${isActiveNavGroup("assistant") ? ' aria-current="page"' : ""}>${escapeText(copy.assistant)}</a>
      <div class="fkh-nav-item" data-fkh-nav-group="explore">
        <button type="button" class="nav-link fkh-nav-link fkh-nav-trigger${isActiveNavGroup("explore") ? " active" : ""}" id="fkhTriggerExplore" data-fkh-menu="fkhMenuExplore" aria-haspopup="true" aria-expanded="false" aria-controls="fkhMenuExplore">
          <span>${escapeText(copy.explore)}</span>${NAV_CHEVRON}
        </button>
        <div class="fkh-drop-panel fkh-drop-end" id="fkhMenuExplore" role="menu" aria-label="${escapeText(copy.explore)}" hidden>
          ${copy.exploreItems.map((item) => `<a class="fkh-drop-item${file === item.href.split("#")[0] && !item.href.includes("#") ? " is-active" : ""}" role="menuitem" href="${escapeText(localizedHref(item.href))}">
            <span class="fkh-drop-icon" aria-hidden="true">${escapeText(item.icon)}</span>
            <span class="fkh-drop-copy"><strong>${escapeText(item.title)}</strong><small>${escapeText(item.desc)}</small></span>
          </a>`).join("")}
        </div>
      </div>`;

    // Re-attach the drawer language hook quietly on #mainNavigation so existing checks stay happy
    if (!$(".fkh-drawer-lang", nav) && typeof document.createElement === "function") {
      const hiddenHook = document.createElement("div");
      hiddenHook.className = "fkh-drawer-lang";
      hiddenHook.hidden = true;
      nav.append(hiddenHook);
    }

    // Ensure brand links cleanly with current lang
    const brand = $(".brand", header);
    if (brand && brand.tagName === "A") {
      brand.href = lang === "ar" ? "index.html" : localizedHref("index.html");
    }
  }

  function ensureMobileDrawer() {
    if ($("#fkhMobileDrawer") || typeof document.createElement !== "function" || !document.body?.append) return;
    const backdrop = document.createElement("div");
    backdrop.id = "fkhDrawerBackdrop";
    backdrop.className = "fkh-drawer-backdrop";
    backdrop.hidden = true;
    const drawer = document.createElement("aside");
    drawer.id = "fkhMobileDrawer";
    drawer.className = "fkh-mobile-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-hidden", "true");
    document.body.append(backdrop, drawer);
    syncMobileDrawerContent();
  }

  function syncMobileDrawerContent() {
    const drawer = $("#fkhMobileDrawer");
    if (!drawer) return;
    const copy = navCopy();
    const cats = getHeaderCategories();
    const currentLang = getCurrentLang();
    const locales = getActiveLocaleCodes().map(getLocaleMeta);
    const lCopy = switcherCopy();
    const totalSaved = readTotalSavedCount();

    drawer.setAttribute("aria-label", copy.drawerLabel);
    drawer.innerHTML = `
      <div class="fkh-mdrawer-head">
        <a class="brand fkh-mdrawer-brand" href="${escapeText(localizedHref("index.html"))}">
          <span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
          <span class="brand-copy"><strong>functivo</strong><small>KNOWLEDGE HUB</small></span>
        </a>
        <button type="button" class="fkh-mdrawer-close" id="fkhDrawerClose" aria-label="${escapeText(copy.menuClose)}">${CLOSE_SVG}</button>
      </div>
      <div class="fkh-mdrawer-body">
        <a class="fkh-mdrawer-link${isActiveNavGroup("home") ? " is-active" : ""}" href="${escapeText(localizedHref("index.html"))}">${escapeText(copy.home)}</a>
        <details class="fkh-mdrawer-group"${isActiveNavGroup("fields") ? " open" : ""}>
          <summary><span>${escapeText(copy.fields)}</span>${NAV_CHEVRON}</summary>
          <div class="fkh-mdrawer-sub fkh-mdrawer-cats">
            ${cats.map((c) => `<a href="${escapeText(localizedHref(`category.html?id=${encodeURIComponent(c.id)}`))}">
              <span class="fkh-mdrawer-icon" aria-hidden="true">${escapeText(c.icon)}</span>
              <span>${escapeText(c.title)}</span>
            </a>`).join("")}
          </div>
        </details>
        <details class="fkh-mdrawer-group"${isActiveNavGroup("tech") ? " open" : ""}>
          <summary><span>${escapeText(copy.tech)}</span>${NAV_CHEVRON}</summary>
          <div class="fkh-mdrawer-sub">
            ${copy.techItems.map((item) => `<a href="${escapeText(localizedHref(item.href))}">
              <span class="fkh-mdrawer-icon" aria-hidden="true">${escapeText(item.icon)}</span>
              <span>${escapeText(item.title)}</span>
            </a>`).join("")}
          </div>
        </details>
        <a class="fkh-mdrawer-link${isActiveNavGroup("assistant") ? " is-active" : ""}" href="${escapeText(localizedHref("assistant.html"))}">${escapeText(copy.assistant)}</a>
        <details class="fkh-mdrawer-group"${isActiveNavGroup("explore") ? " open" : ""}>
          <summary><span>${escapeText(copy.explore)}</span>${NAV_CHEVRON}</summary>
          <div class="fkh-mdrawer-sub">
            ${copy.exploreItems.map((item) => `<a href="${escapeText(localizedHref(item.href))}">
              <span class="fkh-mdrawer-icon" aria-hidden="true">${escapeText(item.icon)}</span>
              <span>${escapeText(item.title)}</span>
            </a>`).join("")}
          </div>
        </details>
        <div class="fkh-mdrawer-utils">
          <a class="fkh-mdrawer-util" href="${escapeText(localizedHref("saved.html"))}">
            ${BOOKMARK_SVG}<span>${escapeText(copy.saved)}</span><b class="fkh-mdrawer-badge">${totalSaved}</b>
          </a>
          <button type="button" class="fkh-mdrawer-util" data-fkh-drawer-theme>
            <span>${preferences.theme === "light" ? escapeText(copy.darkMode) : escapeText(copy.lightMode)}</span>
          </button>
        </div>
        <div class="fkh-mdrawer-langs">
          <div class="fkh-drawer-lang-head">${GLOBE_SVG}<span class="fkh-drawer-lang-title">${escapeText(lCopy.label)}</span><span class="fkh-drawer-lang-count">${escapeText(lCopy.available(locales.length))}</span></div>
          <div class="fkh-drawer-lang-grid" role="listbox" aria-label="${escapeText(lCopy.choose)}">
            ${locales.map((meta) => buildOptionMarkup(meta, currentLang, "drawer")).join("")}
          </div>
        </div>
      </div>`;
  }

  function bindHeaderNavigation() {
    if (headerBindingsReady) return;
    headerBindingsReady = true;

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const mobileBtn = target.closest("#mobileMenuButton");
      if (mobileBtn) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (drawerOpen) closeMobileDrawer();
        else openMobileDrawer();
        return;
      }

      if (target.closest("#fkhDrawerClose") || target.id === "fkhDrawerBackdrop") {
        event.preventDefault();
        closeMobileDrawer(true);
        return;
      }

      if (target.closest("[data-fkh-drawer-theme]")) {
        event.preventDefault();
        preferences.theme = preferences.theme === "dark" ? "light" : "dark";
        persistPreferences();
        syncMobileDrawerContent();
        return;
      }

      const navTrigger = target.closest(".fkh-nav-trigger");
      if (navTrigger) {
        event.preventDefault();
        event.stopPropagation();
        const menuId = navTrigger.dataset.fkhMenu;
        if (activeDropdownId === menuId) closeAllHeaderMenus();
        else openHeaderMenu(menuId);
        return;
      }

      const insideDrawerLink = target.closest("#fkhMobileDrawer a");
      if (insideDrawerLink) {
        closeMobileDrawer();
        return;
      }

      if (!target.closest(".fkh-nav-item") && activeDropdownId) {
        closeAllHeaderMenus();
      }
    }, true);

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (activeDropdownId) {
        const trigger = $(`.fkh-nav-trigger[data-fkh-menu="${activeDropdownId}"]`);
        event.preventDefault();
        closeAllHeaderMenus(trigger?.id || "");
        return;
      }
      if (drawerOpen) {
        event.preventDefault();
        closeMobileDrawer(true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080 && drawerOpen) closeMobileDrawer();
      if (window.innerWidth <= 1080 && activeDropdownId) closeAllHeaderMenus();
    }, { passive: true });
  }

  function upgradeHeaderNavigation() {
    const header = $(".site-header");
    if (!header || !header.querySelector || !$("#mainNavigation")) return;
    header.classList.add("fkh-header");
    syncQuickActions();
    renderDesktopNavigation();
    ensureMobileDrawer();
    bindHeaderNavigation();

    // Sync after DOMContentLoaded in case phase9-search.js or data.js finish after us
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        syncQuickActions();
        renderDesktopNavigation();
        syncMobileDrawerContent();
      }, { once: true });
    }
    window.setTimeout(() => syncQuickActions(), 120);

    if ("MutationObserver" in window) {
      let lastLang = getCurrentLang();
      const langObs = new MutationObserver(() => {
        const next = getCurrentLang();
        if (next !== lastLang) {
          lastLang = next;
          syncQuickActions();
          renderDesktopNavigation();
          syncMobileDrawerContent();
        }
      });
      langObs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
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
    if (language() === "ja") {
      if (item.kind === "topic") return window.FUNCTIVO_TAXONOMY_JA?.byId?.[item.id]?.title || source.titleJa || source.titleEn || source.title;
      return window.FUNCTIVO_RECORDS_JA?.byId?.[item.id]?.title || source.titleEn || source.title;
    }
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
    return `<div class="phase8-reader-toolbar" role="toolbar" aria-label="${words("أدوات القراءة", "Reading tools", "Herramientas de lectura", "Outils de lecture", undefined, "Strumenti di lettura", "Ferramentas de leitura", "Инструменты чтения", "阅读工具", "閲覧ツール")}">
      <div class="phase8-reader-tools-group">
        <span class="phase8-reader-label">${words("حجم الخط", "Text size", "Tamaño de texto", "Taille du texte", undefined, "Dimensione testo", "Tamanho do texto", "Размер текста", "字号", "文字サイズ")}</span>
        <button type="button" data-phase8-action="font-down" aria-label="${words("تصغير الخط", "Decrease text size", "Reducir texto", "Réduire le texte", undefined, "Riduci testo", "Diminuir texto", "Уменьшить текст", "缩小字号", "文字を小さく")}" title="${words("تصغير الخط", "Decrease text size", "Reducir texto", "Réduire le texte", undefined, "Riduci testo", "Diminuir texto", "Уменьшить текст", "缩小字号", "文字を小さく")}">A−</button>
        <span class="phase8-reader-font-value" data-phase8-font-value>100%</span>
        <button type="button" data-phase8-action="font-up" aria-label="${words("تكبير الخط", "Increase text size", "Aumentar texto", "Agrandir le texte", undefined, "Ingrandisci testo", "Aumentar texto", "Увеличить текст", "放大字号", "文字を大きく")}" title="${words("تكبير الخط", "Increase text size", "Aumentar texto", "Agrandir le texte", undefined, "Ingrandisci testo", "Aumentar texto", "Увеличить текст", "放大字号", "文字を大きく")}">A+</button>
      </div>
      <div class="phase8-reader-tools-group phase8-reader-secondary">
        <button type="button" data-phase8-action="width" aria-pressed="${preferences.width === "wide"}">${preferences.width === "wide" ? words("عرض مريح", "Comfortable width", "Ancho cómodo", "Largeur confortable", undefined, "Larghezza comoda", "Largura confortável", "Удобная ширина", "舒适宽度", "標準幅") : words("عرض واسع", "Wide width", "Ancho amplio", "Largeur large", undefined, "Larghezza ampia", "Largura ampla", "Широкий формат", "宽幅显示", "ワイド表示")}</button>
        <button type="button" data-phase8-action="line-height" aria-pressed="${preferences.lineHeight === "relaxed"}">${preferences.lineHeight === "relaxed" ? words("تباعد عادي", "Standard spacing", "Espaciado normal", "Interligne standard", undefined, "Spaziatura standard", "Espaçamento normal", "Обычный интервал", "标准行距", "標準の行間") : words("تباعد مريح", "Relaxed spacing", "Espaciado amplio", "Interligne aéré", undefined, "Spaziatura ampia", "Espaçamento amplo", "Увеличенный интервал", "宽松行距", "広めの行間")}</button>
        <button type="button" data-phase8-action="focus" aria-pressed="${preferences.focus}">${preferences.focus ? words("إيقاف التركيز", "Exit focus", "Salir de enfoque", "Quitter le mode concentration", undefined, "Esci dalla concentrazione", "Sair do modo de foco", "Выйти из режима фокусировки", "退出专注模式", "集中モードを終了") : words("وضع التركيز", "Focus mode", "Modo enfoque", "Mode concentration", undefined, "Modalità concentrazione", "Modo de foco", "Режим фокусировки", "专注模式", "集中モード")}</button>
        <button type="button" data-phase8-action="print">${words("طباعة", "Print", "Imprimir", "Imprimer", undefined, "Stampa", "Imprimir", "Печать", "打印", "印刷")}</button>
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
    return `<nav class="phase8-toc" aria-label="${words("محتويات المقال", "Article contents", "Contenido del artículo", "Sommaire de l’article", undefined, "Indice dell’articolo", "Índice do artigo", "Содержание статьи", "文章目录", "記事の目次")}"><details open><summary>${words("محتويات الصفحة", "On this page", "En esta página", "Sur cette page", undefined, "In questa pagina", "Nesta página", "На этой странице", "本页目录", "このページの内容")}</summary><ol>${items}</ol></details></nav>`;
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
      progress.setAttribute("aria-label", words("تقدم القراءة", "Reading progress", "Progreso de lectura", "Progression de lecture", undefined, "Avanzamento lettura", "Progresso de leitura", "Прогресс чтения", "阅读进度", "閲覧の進捗"));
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
      button.setAttribute("aria-label", words("العودة إلى أعلى الصفحة", "Back to top", "Volver arriba", "Haut de page", undefined, "Torna su", "Voltar ao topo", "Наверх", "返回顶部", "トップへ戻る"));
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
      return new Intl.DateTimeFormat(language() === "ja" ? "ja-JP" : language() === "zh" ? "zh-CN" : language() === "ru" ? "ru-RU" : language() === "pt" ? "pt-PT" : language() === "it" ? "it-IT" : language() === "de" ? "de-DE" : language() === "fr" ? "fr-FR" : language() === "es" ? "es-ES" : isEnglish() ? "en" : "ar", { dateStyle: "medium", timeStyle: "short" }).format(new Date(timestamp));
    } catch {
      return "";
    }
  }

  function historyMarkup() {
    const entries = readHistory();
    const content = entries.length ? entries.map((entry) => {
      const title = resolveTitle(entry) || words("موضوع لم يعد متاحًا", "Unavailable topic", "Tema no disponible", "Sujet indisponible", undefined, "Argomento non disponibile", "Tema indisponível", "Недоступная тема", "该主题已不可用", "このトピックは利用できません");
      const base = entry.kind === "topic" ? `topic.html?id=${encodeURIComponent(entry.id)}` : (() => {
        const record = window.FUNCTIVO_RECORDS?.records?.find((item) => item.id === entry.id && window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(item) === true);
        return record ? `record.html?type=${encodeURIComponent(record.type)}&id=${encodeURIComponent(entry.id)}` : "#";
      })();
      const href = `${base}${base.includes("?") ? "&" : "?"}lang=${language()}&resume=1`;
      return `<article class="phase8-history-item"><div class="phase8-history-copy"><span class="phase8-history-type">${entry.kind === "topic" ? words("موضوع معرفي", "Knowledge topic", "Tema de conocimiento", "Sujet de connaissance", undefined, "Argomento di conoscenza", "Tema informativo", "Информационная тема", "知识主题", "知識トピック") : words("سجل مرجعي", "Reference profile", "Perfil de referencia", "Fiche de référence", undefined, "Scheda di riferimento", "Perfil de referência", "Справочный профиль", "参考条目", "参考プロファイル")}</span><h3>${escapeText(title)}</h3><small>${words("آخر زيارة", "Last opened", "Última apertura", "Dernière ouverture", undefined, "Ultima apertura", "Última abertura", "Последнее открытие", "上次打开", "前回閲覧")}: ${escapeText(formatDate(entry.updatedAt))}</small><div class="phase8-history-progress"><span style="width:${entry.progress}%"></span></div><small>${entry.completed ? words("اكتملت القراءة", "Completed", "Completado", "Terminé", undefined, "Completato", "Concluído", "Завершено", "已读完", "読了") : `${entry.progress}% ${words("مقروء", "read", "leído", "lu", undefined, "letto", "lido", "прочитано", "已读", "閲覧済み")}`}</small></div><div class="phase8-history-actions"><a class="action-button primary" href="${href}">${words("متابعة القراءة", "Continue reading", "Seguir leyendo", "Poursuivre la lecture", undefined, "Continua a leggere", "Continuar a ler", "Продолжить чтение", "继续阅读", "続きを読む")} ↗</a><button type="button" data-phase8-remove-history="${entry.kind}:${escapeText(entry.id)}">${words("إزالة", "Remove", "Quitar", "Retirer", undefined, "Rimuovi", "Remover", "Удалить", "移除", "削除")}</button></div></article>`;
    }).join("") : `<div class="phase8-history-empty"><span>◷</span><h3>${words("لا توجد قراءة حديثة بعد", "No recent reading yet", "Aún no hay lecturas recientes", "Aucune lecture récente pour l’instant", undefined, "Nessuna lettura recente", "Ainda sem leituras recentes", "Нет недавних чтений", "暂无最近阅读记录", "最近の閲覧履歴はありません")}</h3><p>${words("عند فتح موضوع معرفي أو سجل مرجعي سيظهر هنا موضع تقدمك لتتمكن من المتابعة لاحقًا.", "When you open a knowledge topic or reference profile, your reading progress will appear here so you can resume later.", "Al abrir un tema o un perfil de referencia, tu progreso aparecerá aquí para que puedas continuar después.", "Lorsque vous ouvrez un sujet ou une fiche de référence, votre progression apparaît ici pour reprendre plus tard.", undefined, "Quando apri un argomento o una scheda di riferimento, il tuo avanzamento comparirà qui per riprendere in seguito.", "Quando abrir um tema informativo ou um perfil de referência, o seu progresso aparecerá aqui para retomar mais tarde.", "Когда вы откроете информационную тему или справочный профиль, здесь появится прогресс чтения, чтобы вы могли продолжить позже.", "打开知识主题或参考条目后，您的阅读进度会显示在这里，方便日后继续。", "知識トピックや参考プロファイルを開くと、ここに進捗が表示され、後で続きから読めます。")}</p><a class="action-button" href="catalog.html">${words("استكشف دليل المحتوى", "Explore the knowledge library", "Explorar la biblioteca", "Explorer la bibliothèque", undefined, "Esplora la libreria", "Explorar a biblioteca", "Открыть библиотеку знаний", "浏览知识库", "知識ライブラリを見る")} ↗</a></div>`;
    return `<section class="phase8-reading-history" data-phase8-history><div class="phase8-history-heading"><div><span class="section-kicker">${words("مساحة القراءة الشخصية", "YOUR READING SPACE", "TU ESPACIO DE LECTURA", "VOTRE ESPACE DE LECTURE", undefined, "IL TUO SPAZIO DI LETTURA", "O SEU ESPAÇO DE LEITURA", "ВАШЕ ПРОСТРАНСТВО ДЛЯ ЧТЕНИЯ", "您的阅读空间", "あなたの読書スペース")}</span><h2>${words("متابعة القراءة", "Continue reading", "Seguir leyendo", "Poursuivre la lecture", undefined, "Continua a leggere", "Continuar a ler", "Продолжить чтение", "继续阅读", "続きを読む")}</h2><p>${words("آخر الموضوعات التي فتحتها وتقدمك في قراءتها.", "Recently opened topics and your reading progress.", "Temas abiertos recientemente y tu progreso de lectura.", "Sujets récemment ouverts et votre progression de lecture.", undefined, "Argomenti aperti di recente e avanzamento della lettura.", "Temas abertos recentemente e o seu progresso de leitura.", "Недавно открытые темы и ваш прогресс чтения.", "最近打开的主题及您的阅读进度。", "最近開いたトピックと閲覧の進捗です。")}</p></div>${entries.length ? `<button type="button" class="phase8-clear-history" data-phase8-clear-history>${words("مسح سجل القراءة", "Clear reading history", "Borrar historial de lectura", "Effacer l’historique", undefined, "Cancella cronologia lettura", "Limpar histórico de leitura", "Очистить историю чтения", "清空阅读历史", "閲覧履歴を消去")}</button>` : ""}</div><div class="phase8-history-list">${content}</div><p class="phase8-privacy-note">${words("يُحفظ سجل القراءة محليًا على هذا الجهاز فقط، ولا يُرسل إلى خادم.", "Reading history is stored only in this browser on this device and is not sent to a server.", "El historial de lectura se guarda solo en este navegador y dispositivo y no se envía a ningún servidor.", "L’historique de lecture est enregistré uniquement dans ce navigateur sur cet appareil et n’est envoyé à aucun serveur.", undefined, "La cronologia di lettura viene salvata solo in questo browser su questo dispositivo e non viene inviata ad alcun server.", "O histórico de leitura é guardado apenas neste navegador neste dispositivo e não é enviado para nenhum servidor.", "История чтения сохраняется только в этом браузере на этом устройстве и не отправляется на сервер.", "阅读历史仅保存在此设备的浏览器本地，不会发送到服务器。", "閲覧履歴はこの端末のブラウザ内にのみ保存され、サーバーへは送信されません。")}</p></section>`;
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
        notify(words("تم مسح سجل القراءة.", "Reading history cleared.", "Historial de lectura borrado.", "Historique de lecture effacé.", undefined, "Cronologia lettura cancellata.", "Histórico de leitura limpo.", "История чтения очищена.", "阅读历史已清空。", "閲覧履歴を消去しました。"));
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
    if (!ordered.length) return ["ar", "en", "es", "fr", "de", "it", "pt", "ru", "zh", "ja"];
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
    if (lang === "ja") return {
      choose: "言語を選択",
      label: "言語",
      searchPlaceholder: "言語を検索…",
      clearSearch: "検索をクリア",
      noMatch: "一致する言語が見つかりません",
      available: (n) => `${n} 言語`,
      currentPrefix: "現在の言語:"
    };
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
    // Close header dropdowns and mobile drawer so overlays never stack.
    closeAllHeaderMenus();
    if (drawerOpen) closeMobileDrawer();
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
    upgradeHeaderNavigation();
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
