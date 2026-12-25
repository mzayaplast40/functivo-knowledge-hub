(() => {
  "use strict";
  const DATA = window.FUNCTIVO_PHASE4;
  const I18N = window.FUNCTIVO_I18N;
  const PAGE = document.body.dataset.phase4Page;
  const params = new URLSearchParams(location.search);
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const LANG_KEY = "functivo-knowledge-hub:language-v1";
  const SAVED_PHASE4_KEY = "functivo-knowledge-hub:saved-phase4-v1";
  let savedItems = new Set();
  try { const parsed = JSON.parse(localStorage.getItem(SAVED_PHASE4_KEY) || "[]"); if (Array.isArray(parsed)) savedItems = new Set(parsed.filter(value => typeof value === "string")); } catch { savedItems = new Set(); }
  let lang = new URLSearchParams(location.search).get("lang") || "ar";
  try { if (!new URLSearchParams(location.search).has("lang")) lang = localStorage.getItem(LANG_KEY) || "ar"; } catch { /* Arabic fallback. */ }
  if (!I18N[lang]) lang = "ar";
  const state = { query: params.get("q") || "", platform: "all", license: "all", manufacturer: "all", os: "all", arch: "all", family: "all", selectedId: params.get("id") || "" };

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const pick = (ar, en, es, fr, de, it) => lang === "it" ? (it ?? en) : (lang === "de" ? (de ?? en) : (lang === "fr" ? (fr ?? es ?? en) : (lang === "es" ? es : (lang === "en" ? en : ar))));
  const local = (item, ar, en) => lang === "it" ? (item[en.replace(/En$/, "It")] || item[en] || item[ar] || "") : lang === "de" ? (item[en.replace(/En$/, "De")] || item[en] || item[ar] || "") : lang === "fr" ? (item[en.replace(/En$/, "Fr")] || item[en] || item[ar] || "") : lang === "es" ? (item[en.replace(/En$/, "Es")] || item[en] || item[ar] || "") : lang === "en" ? (item[en] || item[ar] || "") : (item[ar] || item[en] || "");
  const normalize = (value) => String(value ?? "").toLocaleLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670]/g, "").replace(/[\u0300-\u036f]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^\p{L}\p{N}\s._-]/gu, " ").replace(/\s+/g, " ").trim();
  const fmtDate = (value) => {
    if (!value) return pick("غير مدرج", "Not listed", "No indicado", "Non indiqué", "Nicht angegeben", "Non indicato");
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? esc(value) : new Intl.DateTimeFormat(pick("ar-EG", "en-GB", "es-ES", "fr-FR", "de-DE", "it-IT"), { day: "numeric", month: "short", year: "numeric" }).format(date);
  };
  const list = (items) => (items || []).map(esc).join(" · ");
  const phase4SavedKey = (page, id) => `${page}:${id}`;
  function readSavedCount() {
    const keys = ["functivo-knowledge-hub:saved-v1", "functivo-knowledge-hub:saved-topics-v2", "functivo-knowledge-hub:saved-records-v1", SAVED_PHASE4_KEY, "functivo-knowledge-hub:saved-device-sections-v1"];
    return keys.reduce((sum, key) => { try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return sum + (Array.isArray(value) ? new Set(value).size : 0); } catch { return sum; } }, 0);
  }
  function updateSavedCount() { const node = $("#savedCount"); if (node) node.textContent = String(readSavedCount()); }
  function saveAction(item) {
    const key = phase4SavedKey(PAGE, item.id), isSaved = savedItems.has(key);
    const label = pick(isSaved ? "إزالة من المحفوظات" : "حفظ السجل", isSaved ? "Remove from saved" : "Save entry", isSaved ? "Quitar de guardados" : "Guardar registro", isSaved ? "Retirer des enregistrés" : "Enregistrer la fiche", isSaved ? "Aus Gespeicherten entfernen" : "Eintrag speichern", isSaved ? "Rimuovi dai salvati" : "Salva voce");
    return `<button class="action-button p4-bookmark-button${isSaved ? " is-active" : ""}" type="button" data-phase4-save="${esc(key)}" aria-pressed="${isSaved}">▣ ${esc(label)}</button>`;
  }
  const verifiedText = (date) => pick(`آخر تحقق من المصدر ${fmtDate(date)}`, `Source checked ${fmtDate(date)}`, `Fuente verificada el ${fmtDate(date)}`, `Source vérifiée le ${fmtDate(date)}`, `Quelle geprüft am ${fmtDate(date)}`, `Fonte verificata il ${fmtDate(date)}`);
  const labels = {
    ar: {
      software: { kicker: "SOFTWARE · VERSIONS · OFFICIAL SOURCES", title: "البرامج <em>والتطبيقات</em>", lead: "دليل منظم للبرامج وإصداراتها ومنصاتها وتراخيصها ومتطلبات تشغيلها، مع إتاحة روابط المطورين الرسمية داخل صفحة تفاصيل كل برنامج وفتحها في تبويب جديد.", count: "برامج مفهرسة", query: "ابحث باسم البرنامج أو المطور أو الإصدار...", platform: "نظام التشغيل", license: "الترخيص", any: "الكل", reset: "إعادة ضبط", noResults: "لا توجد برامج تطابق خيارات البحث الحالية.", version: "الإصدار", release: "تاريخ الإصدار", publisher: "المطور / الناشر", platforms: "المنصات", architectures: "المعمارية", licenseLabel: "الترخيص", requirements: "المنصات والمتطلبات", notes: "ملاحظات التحقق", official: "الموقع والتنزيل الرسمي", releaseNotes: "ملاحظات الإصدار", noReleaseNotes: "لا تتوفر صفحة ملاحظات مستقلة في السجل.", sources: "المصدر وتاريخ التحقق", verified: "مراجعة المصدر", downloadNote: "يتم فتح موقع المطور في تبويب جديد. لا يخزن Functivo ملفات التثبيت.", helpTitle: "قبل التثبيت", helpBody: "طابق نظام التشغيل والمعمارية واللغة مع جهازك، واقرأ شروط الترخيص. نزّل من موقع المطور أو الجهة المالكة فقط.", saved: "محفوظات المتصفح لا تنشئ نسخة تنزيل؛ رابط الموقع الرسمي يظل المرجع.", allPlatforms: "كل الأنظمة", allLicenses: "كل التراخيص", results: "نتيجة", emptyField: "غير محدد"
      },
      drivers: { kicker: "DEVICE SUPPORT · DRIVERS · COMPATIBILITY", title: "مركز تعريفات <em>الأجهزة</em>", lead: "ابحث عن تعريفات الطابعات والرسوميات ومكونات الكمبيوتر حسب الشركة والطراز ونظام التشغيل والمعمارية. تظهر روابط الشركة الرسمية داخل صفحة تفاصيل سجل التعريف، وتفتح في تبويب جديد.", count: "سجلات تعريفات", query: "ابحث باسم الشركة أو الطراز أو نوع التعريف...", manufacturer: "الشركة المصنعة", os: "نظام التشغيل", arch: "المعمارية", any: "الكل", reset: "إعادة ضبط", noResults: "لا توجد تعريفات تطابق خيارات البحث الحالية.", device: "الجهاز / الطراز", driver: "اسم التعريف", version: "الإصدار", release: "تاريخ الإصدار", size: "حجم الملف", fileName: "اسم الملف", compatibility: "التوافق المسجل", systems: "أنظمة التشغيل", architectures: "المعمارية", notes: "ملاحظات مهمة", official: "صفحة الدعم والتنزيل الرسمية", sources: "المصدر وتاريخ التحقق", verified: "مراجعة المصدر", selector: "يتطلب اختيار الطراز والنظام", versioned: "إصدار محدد في المصدر", tableTitle: "ملخص توافق الأجهزة والأنظمة", deviceCol: "الجهاز", osCol: "النظام", archCol: "المعمارية", statusCol: "حالة التوافق", sourceCol: "مرجع الشركة", listed: "مذكور في صفحة الشركة", select: "محدد الشركة", safetyTitle: "تنبيه قبل التنزيل", safetyBody: "لا تثبّت تعريفًا لمجرد تشابه اسم الجهاز. تحقق من رقم الطراز الكامل، وإصدار Windows، والمعمارية، ومصدر الملف. لا توجد ملفات تعريف مخزنة على خوادم Functivo.", results: "نتيجة", allManufacturers: "كل الشركات", allSystems: "كل الأنظمة", allArchitectures: "كل المعماريات", noVersion: "لا يوجد رقم ثابت في المصدر", noSize: "غير ثابت"
      },
      "operating-systems": { kicker: "OPERATING SYSTEMS · RELEASES · LIFECYCLE", title: "أنظمة التشغيل <em>وإصداراتها</em>", lead: "تابع إصدارات أنظمة التشغيل ومعلومات البناء والمعمارية والتوافق وفترات الدعم، وتجد روابط التحديث والتنزيل الرسمية داخل صفحة تفاصيل كل إصدار قبل اتخاذ قرار الترقية.", count: "إصدارات مفهرسة", query: "ابحث باسم النظام أو رقم الإصدار أو البناء...", family: "عائلة النظام", channel: "نوع الإصدار", any: "الكل", reset: "إعادة ضبط", noResults: "لا توجد إصدارات تطابق خيارات البحث الحالية.", version: "الإصدار", build: "البناء", release: "تاريخ الإتاحة", familyLabel: "العائلة", channelLabel: "القناة", support: "الدعم حتى", architecture: "المعمارية", latestUpdate: "آخر تحديث موثق", updateDetails: "تفاصيل التحديث الرسمية", requirements: "المتطلبات والتوافق", notes: "ملاحظات مهمة", official: "صفحة التنزيل / التحديث الرسمية", information: "معلومات الإصدار والدعم", sources: "المصدر وتاريخ التحقق", verified: "مراجعة المصدر", windowsNoticeTitle: "تنبيه حول إصدارات Windows", windowsNoticeBody: "تختلف مدة الدعم حسب إصدار Windows (مثل Home/Pro أو Enterprise/Education). كما لا يُفترض أن يظهر كل تحديث ميزات لكل جهاز فورًا؛ راجع صفحة Microsoft وحالة جهازك قبل التحديث.", supportNote: "التواريخ هنا لقطة تحقق مصدرية وليست تحديثًا مباشرًا من الشركة.", results: "نتيجة", allFamilies: "كل العائلات", allChannels: "كل أنواع الإصدارات", emptyField: "غير محدد"
      }
    },
    en: {
      software: { kicker: "SOFTWARE · VERSIONS · OFFICIAL SOURCES", title: "Software <em>& applications</em>", lead: "A structured directory of software versions, platforms, licenses and requirements, linking to official developer websites for downloads.", count: "indexed software", query: "Search software, publisher or version...", platform: "Operating system", license: "License", any: "All", reset: "Reset", noResults: "No software matches the current filters.", version: "Version", release: "Release date", publisher: "Developer / publisher", platforms: "Platforms", architectures: "Architecture", licenseLabel: "License", requirements: "Platforms & requirements", notes: "Verification notes", official: "Official website & download", releaseNotes: "Release notes", noReleaseNotes: "No separate release-notes page is listed.", sources: "Source & verification date", verified: "Source review", downloadNote: "The developer website opens in a new tab. Functivo does not host installers.", helpTitle: "Before installing", helpBody: "Match the operating system, architecture and language to your device, and review the license. Download only from the developer or rights holder.", saved: "Browser bookmarks do not create an installer copy; the official website remains the reference.", allPlatforms: "All platforms", allLicenses: "All licenses", results: "results", emptyField: "Not specified"
      },
      drivers: { kicker: "DEVICE SUPPORT · DRIVERS · COMPATIBILITY", title: "Device <em>driver center</em>", lead: "Find printer, graphics and computer-component drivers by manufacturer, model, OS and architecture. Download links lead to the manufacturer's official source.", count: "driver records", query: "Search manufacturer, model or driver name...", manufacturer: "Manufacturer", os: "Operating system", arch: "Architecture", any: "All", reset: "Reset", noResults: "No drivers match the current filters.", device: "Device / model", driver: "Driver name", version: "Version", release: "Release date", size: "File size", fileName: "File name", compatibility: "Recorded compatibility", systems: "Operating systems", architectures: "Architecture", notes: "Important notes", official: "Official support & download page", sources: "Source & verification date", verified: "Source review", selector: "Requires model and OS selection", versioned: "Version listed by source", tableTitle: "Device and OS compatibility summary", deviceCol: "Device", osCol: "OS", archCol: "Architecture", statusCol: "Compatibility status", sourceCol: "Vendor reference", listed: "Listed by vendor", select: "Vendor selector", safetyTitle: "Before downloading", safetyBody: "Do not install a driver based only on a similar device name. Verify the full model number, Windows edition, architecture and source. Functivo does not host driver files.", results: "results", allManufacturers: "All manufacturers", allSystems: "All systems", allArchitectures: "All architectures", noVersion: "No fixed version in source", noSize: "Not fixed"
      },
      "operating-systems": { kicker: "OPERATING SYSTEMS · RELEASES · LIFECYCLE", title: "Operating systems <em>& releases</em>", lead: "Review operating-system releases, build information, architectures, compatibility and support lifecycle, then open official update and download pages before upgrading.", count: "indexed releases", query: "Search OS, version or build...", family: "System family", channel: "Release type", any: "All", reset: "Reset", noResults: "No releases match the current filters.", version: "Version", build: "Build", release: "Availability date", familyLabel: "Family", channelLabel: "Channel", support: "Support until", architecture: "Architecture", latestUpdate: "Latest verified update", updateDetails: "Official update details", requirements: "Requirements & compatibility", notes: "Important notes", official: "Official download / update page", information: "Release & support information", sources: "Source & verification date", verified: "Source review", windowsNoticeTitle: "Windows release note", windowsNoticeBody: "Support duration differs by Windows edition (such as Home/Pro or Enterprise/Education). Feature updates may not be offered to every device at once; check Microsoft's release-health page and your device eligibility before updating.", supportNote: "These dates are a source snapshot, not a live vendor feed.", results: "results", allFamilies: "All families", allChannels: "All release types", emptyField: "Not specified"
      }
    },
    es: {
      software: { kicker: "SOFTWARE · VERSIONES · FUENTES OFICIALES", title: "Software <em>y aplicaciones</em>", lead: "Un directorio estructurado de versiones, plataformas, licencias y requisitos de software, con enlaces a los sitios oficiales de los desarrolladores.", count: "programas indexados", query: "Buscar software, editor o versión...", platform: "Sistema operativo", license: "Licencia", any: "Todos", reset: "Restablecer", noResults: "Ningún programa coincide con los filtros actuales.", version: "Versión", release: "Fecha de lanzamiento", publisher: "Desarrollador / editor", platforms: "Plataformas", architectures: "Arquitectura", licenseLabel: "Licencia", requirements: "Plataformas y requisitos", notes: "Notas de verificación", official: "Sitio web y descarga oficial", releaseNotes: "Notas de la versión", noReleaseNotes: "No hay una página de notas separada en el registro.", sources: "Fuente y fecha de verificación", verified: "Revisión de la fuente", downloadNote: "El sitio del desarrollador se abre en una pestaña nueva. Functivo no aloja instaladores.", helpTitle: "Antes de instalar", helpBody: "Comprueba que el sistema operativo, la arquitectura y el idioma coincidan con tu equipo y revisa la licencia. Descarga solo desde el desarrollador o titular.", saved: "Los marcadores del navegador no crean una copia del instalador; el sitio oficial sigue siendo la referencia.", allPlatforms: "Todas las plataformas", allLicenses: "Todas las licencias", results: "resultados", emptyField: "No especificado"
      },
      drivers: { kicker: "SOPORTE DE DISPOSITIVOS · CONTROLADORES · COMPATIBILIDAD", title: "Centro de <em>controladores</em>", lead: "Encuentra controladores de impresoras, gráficos y componentes por fabricante, modelo, sistema operativo y arquitectura. Los enlaces llevan a la fuente oficial del fabricante.", count: "registros de controladores", query: "Buscar fabricante, modelo o controlador...", manufacturer: "Fabricante", os: "Sistema operativo", arch: "Arquitectura", any: "Todos", reset: "Restablecer", noResults: "Ningún controlador coincide con los filtros actuales.", device: "Dispositivo / modelo", driver: "Nombre del controlador", version: "Versión", release: "Fecha de lanzamiento", size: "Tamaño del archivo", fileName: "Nombre del archivo", compatibility: "Compatibilidad registrada", systems: "Sistemas operativos", architectures: "Arquitectura", notes: "Notas importantes", official: "Página oficial de soporte y descarga", sources: "Fuente y fecha de verificación", verified: "Revisión de la fuente", selector: "Requiere seleccionar modelo y SO", versioned: "Versión indicada en la fuente", tableTitle: "Resumen de compatibilidad de dispositivos y SO", deviceCol: "Dispositivo", osCol: "SO", archCol: "Arquitectura", statusCol: "Estado de compatibilidad", sourceCol: "Referencia del fabricante", listed: "Listado por el fabricante", select: "Selector del fabricante", safetyTitle: "Antes de descargar", safetyBody: "No instales un controlador solo por un nombre de dispositivo similar. Verifica el modelo completo, la edición de Windows, la arquitectura y la fuente. Functivo no aloja controladores.", results: "resultados", allManufacturers: "Todos los fabricantes", allSystems: "Todos los sistemas", allArchitectures: "Todas las arquitecturas", noVersion: "Sin versión fija en la fuente", noSize: "No fijo"
      },
      "operating-systems": { kicker: "SISTEMAS OPERATIVOS · LANZAMIENTOS · CICLO DE VIDA", title: "Sistemas operativos <em>y versiones</em>", lead: "Consulta lanzamientos de sistemas operativos, compilaciones, arquitecturas, compatibilidad y ciclos de soporte, y abre las páginas oficiales de actualización antes de actualizar.", count: "versiones indexadas", query: "Buscar SO, versión o compilación...", family: "Familia del sistema", channel: "Tipo de versión", any: "Todos", reset: "Restablecer", noResults: "Ninguna versión coincide con los filtros actuales.", version: "Versión", build: "Compilación", release: "Fecha de disponibilidad", familyLabel: "Familia", channelLabel: "Canal", support: "Soporte hasta", architecture: "Arquitectura", latestUpdate: "Última actualización verificada", updateDetails: "Detalles oficiales de actualización", requirements: "Requisitos y compatibilidad", notes: "Notas importantes", official: "Página oficial de descarga / actualización", information: "Información de versión y soporte", sources: "Fuente y fecha de verificación", verified: "Revisión de la fuente", windowsNoticeTitle: "Nota sobre versiones de Windows", windowsNoticeBody: "La duración del soporte varía según la edición de Windows (como Home/Pro o Enterprise/Education). No todas las actualizaciones de funciones aparecen a la vez en todos los equipos; consulta la página oficial de Microsoft antes de actualizar.", supportNote: "Estas fechas son una captura de verificación y no un canal en vivo del fabricante.", results: "resultados", allFamilies: "Todas las familias", allChannels: "Todos los tipos de versión", emptyField: "No especificado"
      }
    },
    fr: {
      software: { kicker: "LOGICIELS · VERSIONS · SOURCES OFFICIELLES", title: "Logiciels <em>et applications</em>", lead: "Un annuaire structuré des versions, plateformes, licences et configurations requises des logiciels, orientant vers les sites officiels des éditeurs.", count: "logiciels indexés", query: "Rechercher un logiciel, éditeur ou version...", platform: "Système d'exploitation", license: "Licence", any: "Tous", reset: "Réinitialiser", noResults: "Aucun logiciel ne correspond aux filtres actuels.", version: "Version", release: "Date de sortie", publisher: "Développeur / éditeur", platforms: "Plateformes", architectures: "Architecture", licenseLabel: "Licence", requirements: "Plateformes et prérequis", notes: "Notes de vérification", official: "Site officiel et téléchargement", releaseNotes: "Notes de version", noReleaseNotes: "Aucune page de notes distincte n'est référencée.", sources: "Source et date de vérification", verified: "Vérification de la source", downloadNote: "Le site de l'éditeur s'ouvre dans un nouvel onglet. Functivo n'héberge aucun installateur.", helpTitle: "Avant l'installation", helpBody: "Vérifiez la correspondance du système d'exploitation, de l'architecture et de la langue avec votre appareil, puis consultez la licence. Téléchargez uniquement depuis l'éditeur officiel.", saved: "Les favoris du navigateur ne créent pas de copie d'installateur ; le site officiel reste la référence.", allPlatforms: "Toutes les plateformes", allLicenses: "Toutes les licences", results: "résultats", emptyField: "Non précisé"
      },
      drivers: { kicker: "SUPPORT MATÉRIEL · PILOTES · COMPATIBILITÉ", title: "Centre des <em>pilotes</em>", lead: "Trouvez les pilotes d'imprimantes, graphiques et composants par fabricant, modèle, système d'exploitation et architecture. Les liens mènent vers la source officielle.", count: "fiches de pilotes", query: "Rechercher fabricant, modèle ou pilote...", manufacturer: "Fabricant", os: "Système d'exploitation", arch: "Architecture", any: "Tous", reset: "Réinitialiser", noResults: "Aucun pilote ne correspond aux filtres actuels.", device: "Appareil / modèle", driver: "Nom du pilote", version: "Version", release: "Date de sortie", size: "Taille du fichier", fileName: "Nom du fichier", compatibility: "Compatibilité documentée", systems: "Systèmes d'exploitation", architectures: "Architecture", notes: "Notes importantes", official: "Page officielle de support et téléchargement", sources: "Source et date de vérification", verified: "Vérification de la source", selector: "Sélection du modèle et de l'OS requise", versioned: "Version indiquée par la source", tableTitle: "Résumé de compatibilité appareils et OS", deviceCol: "Appareil", osCol: "OS", archCol: "Architecture", statusCol: "Statut de compatibilité", sourceCol: "Référence fabricant", listed: "Listé par le fabricant", select: "Sélecteur fabricant", safetyTitle: "Avant le téléchargement", safetyBody: "N'installez jamais un pilote sur la seule ressemblance du nom. Vérifiez le modèle complet, l'édition de Windows, l'architecture et la source. Functivo n'héberge aucun pilote.", results: "résultats", allManufacturers: "Tous les fabricants", allSystems: "Tous les systèmes", allArchitectures: "Toutes les architectures", noVersion: "Pas de version fixe dans la source", noSize: "Non fixe"
      },
      "operating-systems": { kicker: "SYSTÈMES D'EXPLOITATION · VERSIONS · CYCLE DE VIE", title: "Systèmes d'exploitation <em>et versions</em>", lead: "Consultez les versions des systèmes d'exploitation, builds, architectures, compatibilités et cycles de support, puis ouvrez les pages officielles avant toute mise à niveau.", count: "versions indexées", query: "Rechercher un OS, une version ou un build...", family: "Famille système", channel: "Type de version", any: "Tous", reset: "Réinitialiser", noResults: "Aucune version ne correspond aux filtres actuels.", version: "Version", build: "Build", release: "Date de disponibilité", familyLabel: "Famille", channelLabel: "Canal", support: "Support jusqu'au", architecture: "Architecture", latestUpdate: "Dernière mise à jour vérifiée", updateDetails: "Détails officiels de mise à jour", requirements: "Prérequis et compatibilité", notes: "Notes importantes", official: "Page officielle de téléchargement / mise à jour", information: "Informations de version et support", sources: "Source et date de vérification", verified: "Vérification de la source", windowsNoticeTitle: "Note sur les versions de Windows", windowsNoticeBody: "La durée du support varie selon l'édition de Windows (Home/Pro ou Enterprise/Education). Les mises à jour de fonctionnalités ne sont pas proposées simultanément à tous les appareils ; consultez Microsoft avant la mise à niveau.", supportNote: "Ces dates constituent un instantané de vérification et non un flux direct du fabricant.", results: "résultats", allFamilies: "Toutes les familles", allChannels: "Tous les types de version", emptyField: "Non précisé"
      }
    },
    de: {
      software: { kicker: "SOFTWARE · VERSIONEN · OFFIZIELLE QUELLEN", title: "Software <em>und Anwendungen</em>", lead: "Ein strukturiertes Verzeichnis zu Softwareversionen, Plattformen, Lizenzen und Anforderungen mit direkten Verweisen auf die offiziellen Herstellerseiten.", count: "indizierte Programme", query: "Software, Herausgeber oder Version suchen...", platform: "Betriebssystem", license: "Lizenz", any: "Alle", reset: "Zurücksetzen", noResults: "Keine Software entspricht den aktuellen Filtern.", version: "Version", release: "Veröffentlichungsdatum", publisher: "Entwickler / Herausgeber", platforms: "Plattformen", architectures: "Architektur", licenseLabel: "Lizenz", requirements: "Plattformen & Anforderungen", notes: "Prüfhinweise", official: "Offizielle Website & Download", releaseNotes: "Versionshinweise", noReleaseNotes: "Keine separate Seite mit Versionshinweisen angegeben.", sources: "Quelle & Prüfdatum", verified: "Quellenprüfung", downloadNote: "Die Herstellerwebsite öffnet sich in einem neuen Tab. Functivo hostet keine Installationsdateien.", helpTitle: "Vor der Installation", helpBody: "Prüfen Sie Betriebssystem, Architektur, Sprache und Lizenzbedingungen. Laden Sie nur direkt beim Entwickler oder Rechteinhaber herunter.", saved: "Browser-Lesezeichen erstellen keine Installationskopie; die offizielle Website bleibt maßgeblich.", allPlatforms: "Alle Plattformen", allLicenses: "Alle Lizenzen", results: "Ergebnisse", emptyField: "Nicht angegeben"
      },
      drivers: { kicker: "GERÄTESUPPORT · TREIBER · KOMPATIBILITÄT", title: "Geräte-<em>Treiberzentrum</em>", lead: "Finden Sie Drucker-, Grafik- und Komponententreiber nach Hersteller, Modell, Betriebssystem und Architektur. Die Links führen zur offiziellen Herstellerquelle.", count: "Treibereinträge", query: "Hersteller, Modell oder Treiber suchen...", manufacturer: "Hersteller", os: "Betriebssystem", arch: "Architektur", any: "Alle", reset: "Zurücksetzen", noResults: "Keine Treiber entsprechen den aktuellen Filtern.", device: "Gerät / Modell", driver: "Treibername", version: "Version", release: "Veröffentlichungsdatum", size: "Dateigröße", fileName: "Dateiname", compatibility: "Dokumentierte Kompatibilität", systems: "Betriebssysteme", architectures: "Architektur", notes: "Wichtige Hinweise", official: "Offizielle Support- & Downloadseite", sources: "Quelle & Prüfdatum", verified: "Quellenprüfung", selector: "Modell- und OS-Auswahl erforderlich", versioned: "Feste Version in Quelle", tableTitle: "Kompatibilitätsübersicht Geräte & Betriebssysteme", deviceCol: "Gerät", osCol: "OS", archCol: "Architektur", statusCol: "Kompatibilitätsstatus", sourceCol: "Herstellerreferenz", listed: "Vom Hersteller gelistet", select: "Herstellerauswahl", safetyTitle: "Vor dem Download", safetyBody: "Installieren Sie keinen Treiber allein aufgrund eines ähnlichen Gerätenamens. Prüfen Sie Modellnummer, Windows-Edition, Architektur und Quelle. Functivo hostet keine Treiberdateien.", results: "Ergebnisse", allManufacturers: "Alle Hersteller", allSystems: "Alle Systeme", allArchitectures: "Alle Architekturen", noVersion: "Keine feste Version in Quelle", noSize: "Nicht festgelegt"
      },
      "operating-systems": { kicker: "BETRIEBSSYSTEME · VERSIONEN · LEBENSZYKLUS", title: "Betriebssysteme <em>und Versionen</em>", lead: "Prüfen Sie Betriebssystemversionen, Builds, Architekturen, Kompatibilität und Supportzyklen und öffnen Sie vor dem Upgrade die offiziellen Herstellerseiten.", count: "indizierte Versionen", query: "Betriebssystem, Version oder Build suchen...", family: "Systemfamilie", channel: "Versionstyp", any: "Alle", reset: "Zurücksetzen", noResults: "Keine Versionen entsprechen den aktuellen Filtern.", version: "Version", build: "Build", release: "Verfügbarkeitsdatum", familyLabel: "Familie", channelLabel: "Kanal", support: "Support bis", architecture: "Architektur", latestUpdate: "Letztes geprüftes Update", updateDetails: "Offizielle Update-Details", requirements: "Anforderungen & Kompatibilität", notes: "Wichtige Hinweise", official: "Offizielle Download- / Updateseite", information: "Versions- und Supportinfos", sources: "Quelle & Prüfdatum", verified: "Quellenprüfung", windowsNoticeTitle: "Hinweis zu Windows-Versionen", windowsNoticeBody: "Die Supportdauer unterscheidet sich je nach Windows-Edition (z. B. Home/Pro oder Enterprise/Education). Funktionsupdates werden nicht sofort für alle Geräte angeboten; prüfen Sie vorab die offiziellen Microsoft-Hinweise.", supportNote: "Diese Daten stellen eine geprüfte Momentaufnahme und keinen Live-Feed des Herstellers dar.", results: "Ergebnisse", allFamilies: "Alle Familien", allChannels: "Alle Versionstypen", emptyField: "Nicht angegeben"
      }
    },
    it: {
      software: { kicker: "SOFTWARE · VERSIONI · FONTI UFFICIALI", title: "Software <em>e applicazioni</em>", lead: "Un catalogo strutturato di versioni software, piattaforme, licenze e requisiti con collegamenti ai siti ufficiali degli sviluppatori.", count: "software indicizzati", query: "Cerca software, sviluppatore o versione...", platform: "Sistema operativo", license: "Licenza", any: "Tutti", reset: "Reimposta", noResults: "Nessun software corrisponde ai filtri attuali.", version: "Versione", release: "Data di rilascio", publisher: "Sviluppatore / editore", platforms: "Piattaforme", architectures: "Architettura", licenseLabel: "Licenza", requirements: "Piattaforme e requisiti", notes: "Note di verifica", official: "Sito ufficiale e download", releaseNotes: "Note di rilascio", noReleaseNotes: "Nessuna pagina separata per le note di rilascio.", sources: "Fonte e data di verifica", verified: "Verifica fonte", downloadNote: "Il sito dello sviluppatore si apre in una nuova scheda. Functivo non ospita file di installazione.", helpTitle: "Prima dell'installazione", helpBody: "Verifica che sistema operativo, architettura e lingua corrispondano al tuo dispositivo e consulta la licenza. Scarica solo dallo sviluppatore o dal titolare dei diritti.", saved: "I segnalibri del browser non creano copie del programma di installazione; il sito ufficiale resta il riferimento.", allPlatforms: "Tutte le piattaforme", allLicenses: "Tutte le licenze", results: "risultati", emptyField: "Non specificato"
      },
      drivers: { kicker: "SUPPORTO DISPOSITIVI · DRIVER · COMPATIBILITÀ", title: "Centro <em>driver</em>", lead: "Trova driver per stampanti, schede grafiche e componenti per produttore, modello, sistema operativo e architettura. I link conducono alla fonte ufficiale del produttore.", count: "schede driver", query: "Cerca produttore, modello o driver...", manufacturer: "Produttore", os: "Sistema operativo", arch: "Architettura", any: "Tutti", reset: "Reimposta", noResults: "Nessun driver corrisponde ai filtri attuali.", device: "Dispositivo / modello", driver: "Nome del driver", version: "Versione", release: "Data di rilascio", size: "Dimensione file", fileName: "Nome file", compatibility: "Compatibilità registrata", systems: "Sistemi operativi", architectures: "Architettura", notes: "Note importanti", official: "Pagina ufficiale di supporto e download", sources: "Fonte e data di verifica", verified: "Verifica fonte", selector: "Richiede selezione modello e SO", versioned: "Versione indicata dalla fonte", tableTitle: "Riepilogo compatibilità dispositivi e SO", deviceCol: "Dispositivo", osCol: "SO", archCol: "Architettura", statusCol: "Stato compatibilità", sourceCol: "Riferimento produttore", listed: "Elencato dal produttore", select: "Selettore produttore", safetyTitle: "Prima del download", safetyBody: "Non installare un driver basandoti solo su un nome di dispositivo simile. Verifica numero di modello completo, edizione di Windows, architettura e fonte. Functivo non ospita file driver.", results: "risultati", allManufacturers: "Tutti i produttori", allSystems: "Tutti i sistemi", allArchitectures: "Tutte le architetture", noVersion: "Nessuna versione fissa nella fonte", noSize: "Non fissata"
      },
      "operating-systems": { kicker: "SISTEMI OPERATIVI · VERSIONI · CICLO DI VITA", title: "Sistemi operativi <em>e versioni</em>", lead: "Consulta versioni dei sistemi operativi, build, architetture, compatibilità e cicli di supporto, poi apri le pagine ufficiali prima dell'aggiornamento.", count: "versioni indicizzate", query: "Cerca SO, versione o build...", family: "Famiglia di sistema", channel: "Tipo di rilascio", any: "Tutti", reset: "Reimposta", noResults: "Nessuna versione corrisponde ai filtri attuali.", version: "Versione", build: "Build", release: "Data di disponibilità", familyLabel: "Famiglia", channelLabel: "Canale", support: "Supporto fino al", architecture: "Architettura", latestUpdate: "Ultimo aggiornamento verificato", updateDetails: "Dettagli ufficiali aggiornamento", requirements: "Requisiti e compatibilità", notes: "Note importanti", official: "Pagina ufficiale di download / aggiornamento", information: "Informazioni versione e supporto", sources: "Fonte e data di verifica", verified: "Verifica fonte", windowsNoticeTitle: "Nota sulle versioni di Windows", windowsNoticeBody: "La durata del supporto varia in base all'edizione di Windows (come Home/Pro o Enterprise/Education). Gli aggiornamenti delle funzionalità potrebbero non apparire subito su tutti i dispositivi; verifica le pagine ufficiali Microsoft prima di aggiornare.", supportNote: "Queste date rappresentano un'istantanea verificata e non un feed in tempo reale del produttore.", results: "risultati", allFamilies: "Tutte le famiglie", allChannels: "Tutti i tipi di rilascio", emptyField: "Non specificato"
      }
    }
  };
  const text = (key) => (labels[lang] || labels.ar)[PAGE][key] || key;
  function sourceLinks(item) {
    return (item.sources || []).map((source) => `<li><strong>${esc(source.title)}</strong><span>${esc(source.publisher)} · ${esc(source.verifiedAt)}</span><small>${esc(source.usedFor)}</small></li>`).join("");
  }
  function sourceCount(item) {
    return (item.sources || []).filter(source => /^https:\/\//i.test(String(source.url || ""))).length;
  }
  function sourceInDetailNote(item) {
    const count = sourceCount(item);
    const policy = window.FUNCTIVO_SOURCE_POLICY;
    const note = pick(
      `عدد المراجع: ${count}. افتح صفحة التفاصيل لمراجعتها؛ يفتح موقع الناشر في تبويب جديد.`,
      `${count} source references. Open the detail page to review them; the publisher opens in a new tab.`,
      `${count} referencias de fuente. Abre la página de detalles para revisarlas; el editor se abre en una pestaña nueva.`,
      `${count} références de source. Ouvrez la page de détails pour les consulter ; le site de l'éditeur s'ouvre dans un nouvel onglet.`,
      `${count} Quellenangaben. Öffnen Sie die Detailseite zur Einsicht; die Herausgeberseite öffnet in einem neuen Tab.`,
      `${count} riferimenti di fonte. Apri la pagina dei dettagli per consultarli; il sito dell'editore si apre in una nuova scheda.`
    );
    return `<small class="p4-source-note">${esc(note)}</small>`;
  }
  function meta(label, value) { return `<div class="p4-meta-item"><span>${esc(label)}</span><strong>${esc(value || text("emptyField") || "—")}</strong></div>`; }
  function renderSoftwareCard(item) {
    const title = local(item, "title", "titleEn"), summary = local(item, "summary", "summaryEn");
    return `<article class="p4-card${state.selectedId === item.id ? " is-focused" : ""}" id="item-${esc(item.id)}" data-item-id="${esc(item.id)}">
      <div class="p4-card-head"><div><span class="p4-eyebrow">${esc(item.publisher)}</span><h2>${esc(title)}</h2><p>${esc(summary)}</p></div><div class="p4-monogram" aria-hidden="true">APP</div></div>
      <div class="p4-meta-grid">${meta(text("version"), item.version)}${meta(text("release"), fmtDate(item.releaseDate))}${meta(text("licenseLabel"), local(item,"license","licenseEn"))}${meta(text("publisher"), local(item,"publisher","publisherEn"))}</div>
      <div class="p4-detail-block"><h3>${esc(text("requirements"))}</h3><p>${esc(local(item,"requirements","requirementsEn"))}</p><div class="p4-chip-row">${(item.platforms||[]).map(x=>`<span class="p4-chip">${esc(x)}</span>`).join("")}${(item.architectures||[]).map(x=>`<span class="p4-chip muted">${esc(x)}</span>`).join("")}</div></div>
      <details class="p4-details"><summary>${esc(text("notes"))}</summary><p>${esc(local(item,"notes","notesEn"))}</p></details>
      <div class="p4-card-actions"><a class="action-button primary" href="software-release-notes.html?id=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(text("releaseNotes"))} <span aria-hidden="true">↗</span></a></div>
      <div class="p4-save-row">${saveAction(item)}</div>
      <div class="p4-source"><small>${esc(verifiedText(item.lastVerified))}</small><details><summary>${esc(text("sources"))}</summary><ul>${sourceLinks(item)}</ul></details>${sourceInDetailNote(item)}</div>
    </article>`;
  }
  function renderDriverCard(item) {
    const title = local(item, "title", "titleEn");
    const status = item.status === "versioned" ? text("versioned") : text("selector");
    return `<article class="p4-card${state.selectedId === item.id ? " is-focused" : ""}" id="item-${esc(item.id)}" data-item-id="${esc(item.id)}">
      <div class="p4-card-head"><div><span class="p4-eyebrow">${esc(local(item,"manufacturer","manufacturerEn"))} · ${esc(status)}</span><h2>${esc(title)}</h2><p>${esc(local(item,"summary","summaryEn"))}</p></div><div class="p4-monogram" aria-hidden="true">DRV</div></div>
      <div class="p4-meta-grid">${meta(text("device"), local(item,"device","deviceEn"))}${meta(text("driver"), local(item,"driverName","driverNameEn"))}${meta(text("version"), item.version || text("noVersion"))}${meta(text("release"), fmtDate(item.releaseDate))}${meta(text("size"), item.fileSize || text("noSize"))}${item.fileName ? meta(text("fileName"), item.fileName) : ""}</div>
      <div class="p4-detail-block"><h3>${esc(text("compatibility"))}</h3><p>${esc(local(item,"compatibility","compatibilityEn"))}</p><div class="p4-chip-row">${(item.operatingSystems||[]).map(x=>`<span class="p4-chip">${esc(x)}</span>`).join("")}${(item.architectures||[]).map(x=>`<span class="p4-chip muted">${esc(x)}</span>`).join("")}</div></div>
      <details class="p4-details"><summary>${esc(text("notes"))}</summary><p>${esc(local(item,"notes","notesEn"))}</p></details>
      <div class="p4-card-actions"><a class="action-button primary" href="technical-update-center.html?type=driver&id=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(pick("تفاصيل التعريف والتنزيل الرسمي", "Driver details & official download", "Detalles del controlador y descarga oficial", "Détails du pilote et téléchargement officiel", "Treiberdetails & offizieller Download", "Dettagli driver e download ufficiale"))} ↗</a></div>
      <div class="p4-save-row">${saveAction(item)}</div>
      <div class="p4-source"><small>${esc(verifiedText(item.lastVerified))}</small><details><summary>${esc(text("sources"))}</summary><ul>${sourceLinks(item)}</ul></details>${sourceInDetailNote(item)}</div>
    </article>`;
  }
  function renderOsCard(item) {
    const title = local(item, "title", "titleEn");
    const updateCount = (DATA.osUpdates || []).filter(update => (update.osReleaseIds || []).includes(item.id)).length;
    return `<article class="p4-card${state.selectedId === item.id ? " is-focused" : ""}" id="item-${esc(item.id)}" data-item-id="${esc(item.id)}">
      <div class="p4-card-head"><div><span class="p4-eyebrow">${esc(local(item,"family","familyEn"))} · ${esc(local(item,"channel","channelEn"))}</span><h2>${esc(title)}</h2><p>${esc(local(item,"summary","summaryEn"))}</p></div><div class="p4-monogram os" aria-hidden="true">OS</div></div>
      <div class="p4-version-band"><strong>${esc(item.version)}</strong><span>${esc(local(item,"channel","channelEn"))}</span></div>
      <div class="p4-meta-grid">${meta(text("build"), local(item,"build","buildEn"))}${meta(text("release"), fmtDate(item.releaseDate))}${meta(text("support"), local(item,"supportUntil","supportUntilEn"))}${meta(text("architecture"), list(item.architecture))}${item.latestUpdate ? meta(text("latestUpdate"), local(item,"latestUpdate","latestUpdateEn")) : ""}</div>
      <div class="p4-detail-block"><h3>${esc(text("requirements"))}</h3><p>${esc(local(item,"requirements","requirementsEn"))}</p></div>
      <details class="p4-details"><summary>${esc(text("notes"))}</summary><p>${esc(local(item,"notes","notesEn"))}</p></details>
      <div class="p4-card-actions"><a class="action-button primary" href="technical-update-center.html?type=os&id=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(pick("الإصدار والدعم والتنزيل الرسمي", "Release, support & official download", "Versión, soporte y descarga oficial", "Version, support et téléchargement officiel", "Version, Support & offizieller Download", "Versione, supporto e download ufficiale"))} ↗</a>${updateCount ? `<a class="action-button" href="os-updates.html?release=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(pick(`${updateCount} سجلات تحديث`, `${updateCount} update records`, `${updateCount} registros de actualización`, `${updateCount} mises à jour`, `${updateCount} Update-Einträge`, `${updateCount} aggiornamenti`))} →</a>` : `<a class="action-button" href="os-updates.html?release=${encodeURIComponent(item.id)}&lang=${encodeURIComponent(lang)}">${esc(pick("سجل التحديثات", "Update history", "Historial de actualizaciones", "Historique des mises à jour", "Update-Verlauf", "Cronologia aggiornamenti"))} →</a>`}</div>
      <div class="p4-save-row">${saveAction(item)}</div>
      <div class="p4-source"><small>${esc(verifiedText(item.lastVerified))}</small><details><summary>${esc(text("sources"))}</summary><ul>${sourceLinks(item)}</ul></details>${sourceInDetailNote(item)}</div>
    </article>`;
  }
  function filterBar() {
    if (PAGE === "software") {
      const platforms = [...new Set(DATA.software.flatMap(x => x.platforms || []))].sort();
      const licenses = [...new Set(DATA.software.map(x => local(x,"license","licenseEn")))].sort();
      return `<form class="p4-filterbar" id="p4FilterForm"><label class="p4-search-field"><span>${esc(text("query"))}</span><input id="p4Query" type="search" value="${esc(state.query)}" placeholder="${esc(text("query"))}"></label><label><span>${esc(text("platform"))}</span><select id="p4Platform"><option value="all">${esc(text("allPlatforms"))}</option>${platforms.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><label><span>${esc(text("license"))}</span><select id="p4License"><option value="all">${esc(text("allLicenses"))}</option>${licenses.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><button class="action-button" id="p4Reset" type="button">${esc(text("reset"))}</button></form>`;
    }
    if (PAGE === "drivers") {
      const manufacturers = [...new Set(DATA.drivers.map(x => local(x,"manufacturer","manufacturerEn")))].sort();
      const systems = [...new Set(DATA.drivers.flatMap(x => x.operatingSystems || []))].sort();
      const architectures = [...new Set(DATA.drivers.flatMap(x => x.architectures || []))].sort();
      return `<form class="p4-filterbar" id="p4FilterForm"><label class="p4-search-field"><span>${esc(text("query"))}</span><input id="p4Query" type="search" value="${esc(state.query)}" placeholder="${esc(text("query"))}"></label><label><span>${esc(text("manufacturer"))}</span><select id="p4Manufacturer"><option value="all">${esc(text("allManufacturers"))}</option>${manufacturers.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><label><span>${esc(text("os"))}</span><select id="p4OS"><option value="all">${esc(text("allSystems"))}</option>${systems.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><label><span>${esc(text("arch"))}</span><select id="p4Arch"><option value="all">${esc(text("allArchitectures"))}</option>${architectures.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><button class="action-button" id="p4Reset" type="button">${esc(text("reset"))}</button></form>`;
    }
    const families = [...new Set(DATA.operatingSystems.map(x => local(x,"family","familyEn")))].sort();
    const channels = [...new Set(DATA.operatingSystems.map(x => local(x,"channel","channelEn")))].sort();
    return `<form class="p4-filterbar" id="p4FilterForm"><label class="p4-search-field"><span>${esc(text("query"))}</span><input id="p4Query" type="search" value="${esc(state.query)}" placeholder="${esc(text("query"))}"></label><label><span>${esc(text("family"))}</span><select id="p4Family"><option value="all">${esc(text("allFamilies"))}</option>${families.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><label><span>${esc(text("channel"))}</span><select id="p4Channel"><option value="all">${esc(text("allChannels"))}</option>${channels.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><button class="action-button" id="p4Reset" type="button">${esc(text("reset"))}</button></form>`;
  }
  function matches(item) {
    const query = normalize(state.query);
    let values = [];
    if (PAGE === "software") {
      values = [item.title,item.titleEn,item.summary,item.summaryEn,item.publisher,item.publisherEn,item.version,item.license,item.licenseEn,...(item.platforms||[]),...(item.architectures||[]),...(item.tags||[])];
      if (state.platform !== "all" && !(item.platforms||[]).includes(state.platform)) return false;
      if (state.license !== "all" && local(item,"license","licenseEn") !== state.license) return false;
    } else if (PAGE === "drivers") {
      values = [item.title,item.titleEn,item.summary,item.summaryEn,item.manufacturer,item.manufacturerEn,item.device,item.deviceEn,item.driverName,item.driverNameEn,item.version,...(item.operatingSystems||[]),...(item.architectures||[]),...(item.tags||[])];
      if (state.manufacturer !== "all" && local(item,"manufacturer","manufacturerEn") !== state.manufacturer) return false;
      if (state.os !== "all" && !(item.operatingSystems||[]).includes(state.os)) return false;
      if (state.arch !== "all" && !(item.architectures||[]).includes(state.arch)) return false;
    } else {
      values = [item.title,item.titleEn,item.family,item.familyEn,item.version,item.build,item.buildEn,item.channel,item.channelEn,item.summary,item.summaryEn,...(item.architecture||[]),...(item.tags||[])];
      if (state.family !== "all" && local(item,"family","familyEn") !== state.family) return false;
      if (state.channel !== "all" && local(item,"channel","channelEn") !== state.channel) return false;
    }
    if (!query) return true;
    const haystack = normalize(values.join(" "));
    return query.split(" ").every(word => haystack.includes(word) || haystack.split(" ").some(token => token.startsWith(word)));
  }
  function renderCards() {
    const source = PAGE === "software" ? DATA.software : PAGE === "drivers" ? DATA.drivers : DATA.operatingSystems;
    const rows = source.filter(matches);
    const container = $("#p4Cards");
    container.innerHTML = rows.length ? rows.map(PAGE === "software" ? renderSoftwareCard : PAGE === "drivers" ? renderDriverCard : renderOsCard).join("") : `<div class="empty-state p4-empty"><div class="empty-symbol">⌕</div><h2>${esc(text("noResults"))}</h2><p>${esc(text("reset"))}</p></div>`;
    $("#p4ResultCount").textContent = `${rows.length} ${text("results")}`;
    if (state.selectedId) {
      const selected = $(`[data-item-id="${CSS.escape(state.selectedId)}"]`);
      if (selected) window.setTimeout(() => selected.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    }
    updateSavedCount();
  }
  function compatibilityTable() {
    if (!DATA.compatibility?.length) return "";
    return `<section class="p4-compat-section"><div class="section-heading-row"><div><div class="section-kicker">COMPATIBILITY MATRIX</div><h2>${esc(text("tableTitle"))}</h2><p>${pick("نعرض فقط حالات التوافق المرتبطة بالمصدر الرسمي المدرج.", "Only compatibility backed by the listed vendor source is shown.", "Solo se muestra la compatibilidad respaldada por la fuente oficial indicada.", "Seule la compatibilité étayée par la source officielle indiquée est affichée.", "Angezeigt wird nur Kompatibilität, die durch die genannte offizielle Herstellerquelle belegt ist.", "Viene mostrata solo la compatibilità confermata dalla fonte ufficiale indicata.")}</p></div></div><div class="p4-table-wrap"><table class="p4-table"><thead><tr><th>${esc(text("deviceCol"))}</th><th>${esc(text("osCol"))}</th><th>${esc(text("archCol"))}</th><th>${esc(text("statusCol"))}</th><th>${esc(text("sourceCol"))}</th></tr></thead><tbody>${DATA.compatibility.map(x=>`<tr><td>${esc(x.device)}</td><td>${esc(x.operatingSystem)}</td><td>${esc(x.architecture)}</td><td><span class="p4-status ${x.status === "listed-by-vendor" ? "verified" : "selector"}">${esc(x.status === "listed-by-vendor" ? text("listed") : text("select"))}</span></td><td><a href="technical-update-center.html?type=driver&amp;id=${encodeURIComponent(x.driverId)}&amp;lang=${encodeURIComponent(lang)}">${esc(pick("تفاصيل السجل داخل Functivo", "Open Functivo details", "Ver detalles en Functivo", "Voir les détails dans Functivo", "Details in Functivo öffnen", "Apri dettagli in Functivo"))} →</a></td></tr>`).join("")}</tbody></table></div></section>`;
  }
  function render() {
    const titles = {
      software: pick("دليل البرامج والتطبيقات", "Software library", "Directorio de software", "Annuaire des logiciels", "Softwareverzeichnis", "Libreria software"),
      drivers: pick("مركز تعريفات الأجهزة", "Device driver center", "Centro de controladores", "Centre des pilotes", "Geräte-Treiberzentrum", "Centro driver dispositivi"),
      "operating-systems": pick("أنظمة التشغيل", "Operating systems", "Sistemas operativos", "Systèmes d'exploitation", "Betriebssysteme", "Sistemi operativi")
    };
    const title = titles[PAGE] || "Functivo Knowledge Hub";
    document.title = `${title} | Functivo Knowledge Hub`;
    document.documentElement.lang = lang; document.documentElement.dir = I18N[lang].direction;
    document.body.classList.toggle("page-en", lang !== "ar");
    document.body.classList.toggle("page-es", lang === "es");
    document.body.classList.toggle("page-fr", lang === "fr");
    document.body.classList.toggle("page-de", lang === "de");
    document.body.classList.toggle("page-it", lang === "it");
    const description = labels[lang][PAGE].lead;
    const meta = $("meta[name=description]"); if (meta) meta.content = description.slice(0,155);
    const schema = $("#pageSchema"); if (schema) schema.textContent = JSON.stringify({ "@context":"https://schema.org", "@type":"CollectionPage", name:title, description, inLanguage:lang });
    const titleHtml = text("title");
    const rows = PAGE === "software" ? DATA.software : PAGE === "drivers" ? DATA.drivers : DATA.operatingSystems;
    const intro = `<section class="page-hero p4-hero"><div><div class="page-kicker">${esc(text("kicker"))}</div><h1>${titleHtml}</h1><p class="page-lead">${esc(text("lead"))}</p><div class="p4-card-actions"><a class="action-button" href="my-updates.html?lang=${encodeURIComponent(lang)}">${esc(pick("مركز تحديثاتي", "My updates", "Mis actualizaciones", "Mes mises à jour", "Meine Updates", "I miei aggiornamenti"))} →</a>${PAGE === "operating-systems" ? `<a class="action-button primary" href="os-updates.html?lang=${encodeURIComponent(lang)}">${esc(pick("موسوعة تحديثات الأنظمة", "OS update encyclopedia", "Enciclopedia de actualizaciones de SO", "Encyclopédie des mises à jour OS", "OS-Update-Enzyklopädie", "Enciclopedia aggiornamenti SO"))} →</a>` : ""}</div><div class="page-hero-meta"><span class="meta-pill">${rows.length} ${esc(text("count"))}</span><span class="meta-pill">${esc(pick("سجلات مرتبطة بمصادر رسمية", "Official-source records", "Registros de fuentes oficiales", "Fiches issues de sources officielles", "Einträge aus offiziellen Quellen", "Schede da fonti ufficiali"))}</span><span class="meta-pill">${esc(pick(`آخر مراجعة ${fmtDate(DATA.verifiedAt)}`, `Checked ${fmtDate(DATA.verifiedAt)}`, `Revisado ${fmtDate(DATA.verifiedAt)}`, `Vérifié le ${fmtDate(DATA.verifiedAt)}`, `Geprüft am ${fmtDate(DATA.verifiedAt)}`, `Verificato il ${fmtDate(DATA.verifiedAt)}`))}</span></div></div><div class="hero-mark" aria-hidden="true">${PAGE === "software" ? "APP" : PAGE === "drivers" ? "DRV" : "OS"}</div></section>`;
    const notice = PAGE === "software"
      ? `<aside class="p4-notice"><strong>${esc(text("helpTitle"))}</strong><p>${esc(text("helpBody"))}</p><small>${esc(text("downloadNote"))}</small></aside>`
      : PAGE === "drivers"
        ? `<aside class="p4-notice warning"><strong>${esc(text("safetyTitle"))}</strong><p>${esc(text("safetyBody"))}</p></aside>`
        : `<aside class="p4-notice"><strong>${esc(text("windowsNoticeTitle"))}</strong><p>${esc(text("windowsNoticeBody"))}</p><small>${esc(text("supportNote"))}</small></aside>`;
    const extra = PAGE === "drivers" ? compatibilityTable() : "";
    $("#phase4Content").innerHTML = intro + notice + filterBar() + `<div class="p4-results-head"><strong id="p4ResultCount">${rows.length} ${esc(text("results"))}</strong><span>${esc(pick("خصّص النتائج باستخدام عوامل التصفية أعلاه.", "Filter results by the fields above.", "Filtra los resultados con les campos superiores.", "Filtrez les résultats avec les champs ci-dessus.", "Ergebnisse über die Filter oben eingrenzen.", "Filtra i risultati usando i campi qui sopra."))}</span></div><div class="p4-grid" id="p4Cards"></div>` + extra;
    if (PAGE === "software") {
      $("#p4Platform").value = state.platform; $("#p4License").value = state.license;
    } else if (PAGE === "drivers") {
      $("#p4Manufacturer").value = state.manufacturer; $("#p4OS").value = state.os; $("#p4Arch").value = state.arch;
    } else {
      $("#p4Family").value = state.family; $("#p4Channel").value = state.channel;
    }
    renderCards(); bindFilterEvents();
    const label = $("#languageLabel"); if (label) label.textContent = I18N[lang].langName;
    $$('[data-lang]').forEach(button => button.classList.toggle("selected", button.dataset.lang === lang));
    $$('[data-t]').forEach(node => { const val = I18N[lang][node.dataset.t]; if (typeof val === "string") node.textContent = val; });
    $$('[data-t-aria]').forEach(node => { const val = I18N[lang][node.dataset.tAria]; if (typeof val === "string") node.setAttribute("aria-label", val); });
    const currentYear = $("#currentYear"); if (currentYear) currentYear.textContent = String(new Date().getFullYear());
    updateSavedCount();
    window.FUNCTIVO_UPDATE_SEO?.({ lang, title: document.title, description: description.slice(0, 155) });
  }
  function bindFilterEvents() {
    const form = $("#p4FilterForm");
    form.addEventListener("submit", event => { event.preventDefault(); state.query = $("#p4Query").value; renderCards(); });
    $("#p4Query").addEventListener("input", event => { state.query = event.target.value; renderCards(); });
    const ids = PAGE === "software" ? ["p4Platform","p4License"] : PAGE === "drivers" ? ["p4Manufacturer","p4OS","p4Arch"] : ["p4Family","p4Channel"];
    ids.forEach(id => $("#"+id).addEventListener("change", () => {
      if (id === "p4Platform") state.platform = $("#p4Platform").value;
      if (id === "p4License") state.license = $("#p4License").value;
      if (id === "p4Manufacturer") state.manufacturer = $("#p4Manufacturer").value;
      if (id === "p4OS") state.os = $("#p4OS").value;
      if (id === "p4Arch") state.arch = $("#p4Arch").value;
      if (id === "p4Family") state.family = $("#p4Family").value;
      if (id === "p4Channel") state.channel = $("#p4Channel").value;
      renderCards();
    }));
    $("#p4Reset").addEventListener("click", () => {
      state.query=""; state.platform=state.license=state.manufacturer=state.os=state.arch=state.family=state.channel="all";
      render();
    });
  }
  function bindHeader() {
    const langButton = $("#languageButton"), popover = $("#languagePopover"), menuButton = $("#mobileMenuButton"), menu = $("#mainNavigation");
    document.addEventListener("click", event => {
      const button = event.target.closest("[data-phase4-save]");
      if (!button) return;
      const key = button.dataset.phase4Save;
      if (!key.startsWith(`${PAGE}:`)) return;
      const remove = savedItems.has(key);
      if (remove) savedItems.delete(key); else savedItems.add(key);
      try { localStorage.setItem(SAVED_PHASE4_KEY, JSON.stringify([...savedItems])); }
      catch { window.alert(pick("التخزين المحلي غير متاح.", "Browser storage is unavailable.", "El almacenamiento del navegador no está disponible.", "Le stockage du navigateur n'est pas disponible.", "Der Browserspeicher ist nicht verfügbar.", "L'archiviazione del browser non è disponibile.")); return; }
      updateSavedCount();
      renderCards();
    });
    langButton?.addEventListener("click", () => { popover.hidden = !popover.hidden; langButton.setAttribute("aria-expanded", String(!popover.hidden)); });
    popover?.addEventListener("click", event => { const button=event.target.closest("[data-lang]"); if(!button)return; lang=button.dataset.lang; const localeUrl=new URL(location.href); localeUrl.searchParams.set("lang",lang); history.replaceState({},"",localeUrl); state.license="all"; state.channel="all"; try{localStorage.setItem(LANG_KEY,lang);}catch{} popover.hidden=true; langButton?.setAttribute("aria-expanded","false"); render(); });
    menuButton?.addEventListener("click", () => { const open=!menu.classList.contains("is-open"); menu.classList.toggle("is-open",open); menuButton.setAttribute("aria-expanded",String(open)); menuButton.setAttribute("aria-label",I18N[lang][open?"menuClose":"menuOpen"]); });
    menu?.addEventListener("click", event => { if(event.target.closest("a")){menu.classList.remove("is-open");menuButton?.setAttribute("aria-expanded","false");} });
    document.addEventListener("click", event => { if(!event.target.closest(".language-menu-wrap")&&popover){popover.hidden=true;langButton?.setAttribute("aria-expanded","false");} });
  }
  if (!DATA || !PAGE || !DATA[PAGE === "software" ? "software" : PAGE === "drivers" ? "drivers" : "operatingSystems"]) {
    $("#phase4Content").innerHTML = `<div class="empty-state"><h2>تعذر تحميل بيانات المرحلة الرابعة</h2></div>`;
    return;
  }
  bindHeader(); render();
})();
