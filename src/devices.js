(() => {
  'use strict';
  const sections = Array.isArray(window.FUNCTIVO_DEVICE_SECTIONS) ? window.FUNCTIVO_DEVICE_SECTIONS : [];
  const $ = (selector, root=document) => root.querySelector(selector);
  const LANG_KEY='functivo-knowledge-hub:language-v1';
  const DEVICE_SAVED_KEY='functivo-knowledge-hub:saved-device-sections-v1';
  const state = { query:'', selected:null, savedSections:new Set(), language:(new URLSearchParams(location.search).get('lang')||(()=>{try{return localStorage.getItem(LANG_KEY)||'ar';}catch{return 'ar';}})()) };
  try { const parsed=JSON.parse(localStorage.getItem(DEVICE_SAVED_KEY)||'[]'); if(Array.isArray(parsed)) state.savedSections=new Set(parsed.filter(id=>sections.some(section=>section.id===id))); } catch { state.savedSections=new Set(); }
  if(!['ar','en','es','fr','de'].includes(state.language)) state.language='ar';
  const en = () => state.language === 'en';
  const es = () => state.language === 'es';
  const fr = () => state.language === 'fr';
  const de = () => state.language === 'de';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const label = (ar, english, spanish = english, french = english, german = english) => de() ? german : (fr() ? french : (es() ? spanish : (en() ? english : ar)));
  const normalize = value => String(value ?? '').toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}\s-]/gu,' ').replace(/\s+/g,' ').trim();
  function updateSavedCount(){
    const node=$('#savedCount'); if(!node)return;
    const keys=['functivo-knowledge-hub:saved-v1','functivo-knowledge-hub:saved-topics-v2','functivo-knowledge-hub:saved-records-v1','functivo-knowledge-hub:saved-phase4-v1',DEVICE_SAVED_KEY];
    const total=keys.reduce((sum,key)=>{try{const value=JSON.parse(localStorage.getItem(key)||'[]');return sum+(Array.isArray(value)?new Set(value).size:0);}catch{return sum;}},0);
    node.textContent=String(total);
  }
  function createSaveButton(section){
    const button=document.createElement('button');
    const saved=state.savedSections.has(section.id);
    button.type='button'; button.className=`device-save-button${saved?' is-active':''}`;
    button.dataset.deviceSave=section.id; button.setAttribute('aria-pressed',String(saved));
    button.textContent=label(saved?'إزالة من المحفوظات':'حفظ القسم',saved?'Remove saved':'Save section',saved?'Quitar de guardados':'Guardar sección',saved?'Retirer des enregistrés':'Enregistrer la section',saved?'Aus Gespeicherten entfernen':'Bereich speichern');
    return button;
  }
  function filtered() {
    if (!state.query) return sections;
    const q = normalize(state.query);
    return sections.map(section => ({...section,categories:section.categories.filter(pair => normalize(pair.join(' ')).includes(q) || normalize(section.title+' '+section.titleEn+' '+section.summary+' '+section.summaryEn+' '+section.keywords.join(' ')).includes(q))})).filter(section => section.categories.length);
  }
  function render() {
    const grid = $('#deviceGrid'); if (!grid) return;
    const items = filtered(); grid.replaceChildren();
    if (!items.length) {
      const empty = document.createElement('p'); empty.className='device-empty'; empty.textContent=label('لا توجد فئات مطابقة. جرّب مصطلحًا آخر.','No matching categories. Try another term.','No hay categorías coincidentes. Prueba otro término.','Aucune catégorie correspondante. Essayez un autre terme.','Keine passenden Kategorien. Versuchen Sie einen anderen Begriff.'); grid.append(empty); return;
    }
    for (const section of items) {
      const card = document.createElement('article'); card.className='device-category-card'; card.id=`device-${section.id}`;
      const top=document.createElement('div'); top.className='device-card-top';
      const icon=document.createElement('span'); icon.className='device-card-icon'; icon.textContent=section.icon; icon.setAttribute('aria-hidden','true');
      const count=document.createElement('span'); count.className='device-card-count'; count.textContent=`${section.categories.length} ${label('فئات','categories','categorías','catégories','Kategorien')}`;
      top.append(icon,count);
      const h=document.createElement('h2'); h.textContent=label(section.title,section.titleEn,section.titleEs||section.titleEn,section.titleFr||section.titleEn,section.titleDe||section.titleEn);
      const p=document.createElement('p'); p.textContent=label(section.summary,section.summaryEn,section.summaryEs||section.summaryEn,section.summaryFr||section.summaryEn,section.summaryDe||section.summaryEn);
      const list=document.createElement('ul'); list.className='device-category-list';
      section.categories.forEach(([ar,english,spanish,french,german])=>{ const li=document.createElement('li'); li.textContent=label(ar,english,spanish||english,french||english,german||english); list.append(li); });
      const link=document.createElement('a'); link.className='device-card-link'; link.href=`search.html?q=${encodeURIComponent(label(section.title,section.titleEn,section.titleEs||section.titleEn,section.titleFr||section.titleEn,section.titleDe||section.titleEn))}&lang=${encodeURIComponent(state.language)}`; link.textContent=label('ابحث في الموسوعة عن هذا القسم ↗','Search the encyclopedia ↗','Buscar en la enciclopedia ↗','Rechercher dans l\'encyclopédie ↗','In der Enzyklopädie suchen ↗');
      const actions=document.createElement('div'); actions.className='device-card-actions'; actions.append(link,createSaveButton(section));
      card.append(top,h,p,list,actions); grid.append(card);
    }
    updateSavedCount();
    if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target)window.requestAnimationFrame(()=>target.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));}
  }
  function applyLanguage() {
    const idx = de() ? 4 : (fr() ? 3 : (es() ? 2 : (en() ? 1 : 0)));
    document.querySelectorAll('[data-device-nav]').forEach(node=>node.textContent=label('موسوعة الأجهزة','Device encyclopedia','Enciclopedia de dispositivos','Encyclopédie des appareils','Geräte-Enzyklopädie'));
    const copy={
      breadcrumb:['موسوعة الأجهزة','Device encyclopedia','Enciclopedia de dispositivos','Encyclopédie des appareils','Geräte-Enzyklopädie'], kicker:['GLOBAL DEVICE ENCYCLOPEDIA','GLOBAL DEVICE ENCYCLOPEDIA','ENCICLOPEDIA GLOBAL DE DISPOSITIVOS','ENCYCLOPÉDIE MONDIALE DES APPAREILS','GLOBALE GERÄTE-ENZYKLOPÄDIE'], title:['موسوعة الأجهزة العالمية','Global Device Encyclopedia','Enciclopedia Global de Dispositivos','Encyclopédie Mondiale des Appareils','Globale Geräte-Enzyklopädie'], intro:['دليل منظم لفهم فئات الأجهزة وتقنياتها ووظائفها واستخداماتها، من دون الخلط بين الفئة العامة ومواصفات موديل بعينه.','A structured guide to device categories, technologies, functions and uses, without confusing a broad category with the specifications of an individual model.','Una guía estructurada de categorías de dispositivos, tecnologías, funciones y usos, sin confundir una categoría general con las especificaciones de un modelo concreto.','Un guide structuré des catégories d\'appareils, technologies, fonctions et usages, sans confondre une catégorie générale avec les spécifications d\'un modèle précis.','Ein strukturierter Leitfaden zu Gerätekategorien, Technologien, Funktionen und Einsatzbereichen, ohne allgemeine Kategorien mit Spezifikationen einzelner Modelle zu vermischen.'], sections:['أقسام رئيسية','main sections','secciones principales','sections principales','Hauptbereiche'], scope:['نظرة عامة قابلة للتوسع بمراجع موثقة','An expandable overview built around verifiable references','Una vista ampliable basada en referencias verificables','Un aperçu évolutif fondé sur des références vérifiables','Eine erweiterbare Übersicht auf Basis überprüfbarer Referenzen'], searchLabel:['ابحث داخل أقسام الأجهزة','Search device categories','Buscar categorías de dispositivos','Rechercher dans les catégories d\'appareils','Gerätekategorien durchsuchen'], searchPlaceholder:['مثال: المعالجات، البطاريات، الراوتر...','e.g. processors, batteries, routers...','p. ej., procesadores, baterías, routers...','ex. processeurs, batteries, routeurs...','z. B. Prozessoren, Akkus, Router...'], clear:['مسح','Clear','Limpiar','Effacer','Löschen'], searchNote:['يعرض البحث الفئات المطابقة داخل الأقسام العشرة.','Search filters matching categories across all ten sections.','La búsqueda filtra las categorías coincidentes en las diez secciones.','La recherche filtre les catégories correspondantes dans les dix sections.','Die Suche filtert passende Kategorien in allen zehn Bereichen.'], methodKicker:['منهجية الموسوعة','ENCYCLOPEDIA METHOD','MÉTODO DE LA ENCICLOPEDIA','MÉTHODE DE L\'ENCYCLOPÉDIE','METHODIK DER ENZYKLOPÄDIE'], methodTitle:['كيف نعرض معلومات الأجهزة؟','How does the encyclopedia describe devices?','¿Cómo describe los dispositivos la enciclopedia?','Comment l\'encyclopédie décrit-elle les appareils ?','Wie beschreibt die Enzyklopädie Geräte?'], methodOneTitle:['فئة الجهاز','Device category','Categoría de dispositivo','Catégorie d\'appareil','Gerätekategorie'], methodOne:['تعريف الفئة ونطاقها العام، مثل الحواسيب المحمولة أو الشاشات.','Define the category and its general scope, such as laptops or displays.','Define la categoría y su alcance general, como portátiles o pantallas.','Définit la catégorie et sa portée générale, comme les ordinateurs portables ou écrans.','Definiert die Kategorie und ihren allgemeinen Umfang, etwa Laptops oder Monitore.'], methodTwoTitle:['التقنية','Technology','Tecnología','Technologie','Technologie'], methodTwo:['شرح المبادئ والتقنيات التي قد تستخدمها الفئة، دون تعميم مواصفة واحدة على الجميع.','Explain principles and technologies used across a category without assigning one specification to every device.','Explica principios y tecnologías empleados en una categoría sin generalizar una sola especificación.','Explique les principes et technologies d\'une catégorie sans généraliser une fiche unique.','Erklärt Prinzipien und Technologien einer Kategorie, ohne eine einzelne Spezifikation zu verallgemeinern.'], methodThreeTitle:['الاستخدام','Use cases','Casos de uso','Cas d\'usage','Anwendungsfälle'], methodThree:['عرض الوظائف والسياقات والقيود العامة لكل نوع من الأجهزة.','Describe functions, contexts and general limitations for each device type.','Describe funciones, contextos y limitaciones generales de cada tipo de dispositivo.','Décrit les fonctions, contextes et limites générales de chaque type d\'appareil.','Beschreibt Funktionen, Kontexte und allgemeine Grenzen jedes Gerätetyps.'], methodFourTitle:['الموديل المحدد','Individual model','Modelo concreto','Modèle précis','Einzelmodell'], methodFour:['المواصفات والسعر وتاريخ الإصدار لا تُنسب إلى منتج معين إلا بوجود مصدر موثوق خاص به.','Specifications, prices and release dates are attributed to a specific product only when a reliable product-specific source exists.','Las especificaciones, precios y fechas solo se atribuyen a un producto cuando existe una fuente fiable específica.','Les spécifications, prix et dates ne sont attribués à un produit qu\'en présence d\'une source fiable dédiée.','Spezifikationen, Preise und Erscheinungsdaten werden einem Produkt nur mit verlässlicher Einzelfallquelle zugeordnet.'], trustTitle:['الدقة قبل كثرة الصفحات','Accuracy before page volume','Precisión antes que volumen','La précision avant le volume','Genauigkeit vor Seitenanzahl'], trust:['هذه الصفحة تقدم تصنيفًا ومداخل موسوعية عامة. ستُفصل صفحات الموديلات والمواصفات عند توفر بيانات ومراجع يمكن التحقق منها. لا تُستخدم صور أو مواصفات تجريبية بوصفها حقائق عن منتجات حقيقية.','This page provides a category map and general encyclopedia entry points. Model and specification pages will be separated when verifiable data and references are available. Placeholder imagery or specifications are never presented as facts about real products.','Esta página ofrece un mapa de categorías y entradas enciclopédicas generales. No se presentan imágenes ni especificaciones ficticias como datos reales.','Cette page présente une carte des catégories et des entrées encyclopédiques générales. Aucune image ni caractéristique fictive n\'est présentée comme fait réel.','Diese Seite bietet eine Kategorienübersicht und allgemeine Einstiege. Platzhalterbilder oder fiktive Spezifikationen werden niemals als reale Produktdaten dargestellt.'], policy:['اطلع على سياسات المصادر والتحقق ↗','Read source and verification policies ↗','Leer políticas de fuentes y verificación ↗','Consulter les politiques des sources et vérifications ↗','Quellen- und Prüfrichtlinien lesen ↗']
    };
    for (const [key, quint] of Object.entries(copy)) { const node=$(`[data-device-${key}]`); if(node) node.textContent=quint[idx]; }
    document.documentElement.lang=state.language; document.documentElement.dir=state.language==='ar'?'rtl':'ltr';
    const labelNode=$('#languageLabel'); if(labelNode) labelNode.textContent=label('العربية','English','Español','Français','Deutsch');
    document.querySelectorAll('[data-lang]').forEach(button=>button.classList.toggle('selected',button.dataset.lang===state.language));
    const localeUrl=new URL(location.href); localeUrl.searchParams.set('lang',state.language); history.replaceState({},'',localeUrl);
    window.FUNCTIVO_UPDATE_SEO?.({lang:state.language,title:label('موسوعة الأجهزة العالمية | Functivo Knowledge Hub','Global Device Encyclopedia | Functivo Knowledge Hub','Enciclopedia Global de Dispositivos | Functivo Knowledge Hub','Encyclopédie Mondiale des Appareils | Functivo Knowledge Hub','Globale Geräte-Enzyklopädie | Functivo Knowledge Hub')});
    if($('#currentYear')) $('#currentYear').textContent=String(new Date().getFullYear());
    render();
  }
  $('#deviceGrid')?.addEventListener('click',event=>{
    const button=event.target.closest('[data-device-save]'); if(!button)return;
    const id=button.dataset.deviceSave; if(!sections.some(section=>section.id===id))return;
    if(state.savedSections.has(id))state.savedSections.delete(id);else state.savedSections.add(id);
    try{localStorage.setItem(DEVICE_SAVED_KEY,JSON.stringify([...state.savedSections]));}
    catch{const region=$('#toastRegion');if(region){const message=document.createElement('div');message.className='toast-message';message.textContent=label('تعذر الحفظ؛ التخزين المحلي غير متاح.','Save failed; browser storage is unavailable.','No se pudo guardar; el almacenamiento local no está disponible.','Échec de l\'enregistrement ; stockage local indisponible.','Speichern fehlgeschlagen; Browserspeicher ist nicht verfügbar.');region.append(message);window.setTimeout(()=>message.remove(),2800);}return;}
    render();
  });
  $('#deviceSearch')?.addEventListener('input',event=>{state.query=event.target.value.slice(0,100);render();});
  $('#clearDeviceSearch')?.addEventListener('click',()=>{state.query='';$('#deviceSearch').value='';render();$('#deviceSearch').focus();});
  $('#languageButton')?.addEventListener('click',()=>{const pop=$('#languagePopover');pop.hidden=!pop.hidden;$('#languageButton').setAttribute('aria-expanded',String(!pop.hidden));});
  document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>{state.language=['ar','en','es','fr','de'].includes(button.dataset.lang)?button.dataset.lang:'ar';try{localStorage.setItem(LANG_KEY,state.language);}catch{};applyLanguage();$('#languagePopover').hidden=true;$('#languageButton').setAttribute('aria-expanded','false');}));
  $('#mobileMenuButton')?.addEventListener('click',()=>{const nav=$('#mainNavigation');if(!nav)return;const open=!nav.classList.contains('is-open');nav.classList.toggle('is-open',open);$('#mobileMenuButton').setAttribute('aria-expanded',String(open));});
  applyLanguage();
})();
