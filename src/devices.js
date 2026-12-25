(() => {
  'use strict';
  const sections = Array.isArray(window.FUNCTIVO_DEVICE_SECTIONS) ? window.FUNCTIVO_DEVICE_SECTIONS : [];
  const $ = (selector, root=document) => root.querySelector(selector);
  const LANG_KEY='functivo-knowledge-hub:language-v1';
  const DEVICE_SAVED_KEY='functivo-knowledge-hub:saved-device-sections-v1';
  const state = { query:'', selected:null, savedSections:new Set(), language:(new URLSearchParams(location.search).get('lang')||(()=>{try{return localStorage.getItem(LANG_KEY)||'ar';}catch{return 'ar';}})()) };
  try { const parsed=JSON.parse(localStorage.getItem(DEVICE_SAVED_KEY)||'[]'); if(Array.isArray(parsed)) state.savedSections=new Set(parsed.filter(id=>sections.some(section=>section.id===id))); } catch { state.savedSections=new Set(); }
  if(!['ar','en','es','fr','de','it','pt','ru'].includes(state.language)) state.language='ar';
  const en = () => state.language === 'en';
  const es = () => state.language === 'es';
  const fr = () => state.language === 'fr';
  const de = () => state.language === 'de';
  const it = () => state.language === 'it';
  const pt = () => state.language === 'pt';
  const ru = () => state.language === 'ru';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const label = (ar, english, spanish = english, french = english, german = english, italian = english, portuguese = english, russian = english) => ru() ? russian : (pt() ? portuguese : (it() ? italian : (de() ? german : (fr() ? french : (es() ? spanish : (en() ? english : ar))))));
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
    button.textContent=label(saved?'إزالة من المحفوظات':'حفظ القسم',saved?'Remove saved':'Save section',saved?'Quitar de guardados':'Guardar sección',saved?'Retirer des enregistrés':'Enregistrer la section',saved?'Aus Gespeicherten entfernen':'Bereich speichern',saved?'Rimuovi dai salvati':'Salva sezione',saved?'Remover dos guardados':'Guardar secção',saved?'Удалить из сохранённых':'Сохранить раздел');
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
      const empty = document.createElement('p'); empty.className='device-empty'; empty.textContent=label('لا توجد فئات مطابقة. جرّب مصطلحًا آخر.','No matching categories. Try another term.','No hay categorías coincidentes. Prueba otro término.','Aucune catégorie correspondante. Essayez un autre terme.','Keine passenden Kategorien. Versuchen Sie einen anderen Begriff.','Nessuna categoria corrispondente. Prova un altro termine.','Nenhuma categoria correspondente. Experimente outro termo.','Подходящих категорий не найдено. Попробуйте другой запрос.'); grid.append(empty); return;
    }
    for (const section of items) {
      const card = document.createElement('article'); card.className='device-category-card'; card.id=`device-${section.id}`;
      const top=document.createElement('div'); top.className='device-card-top';
      const icon=document.createElement('span'); icon.className='device-card-icon'; icon.textContent=section.icon; icon.setAttribute('aria-hidden','true');
      const count=document.createElement('span'); count.className='device-card-count'; count.textContent=`${section.categories.length} ${label('فئات','categories','categorías','catégories','Kategorien','categorie','categorias','категорий')}`;
      top.append(icon,count);
      const h=document.createElement('h2'); h.textContent=label(section.title,section.titleEn,section.titleEs||section.titleEn,section.titleFr||section.titleEn,section.titleDe||section.titleEn,section.titleIt||section.titleEn,section.titlePt||section.titleEn,section.titleRu||section.titleEn);
      const p=document.createElement('p'); p.textContent=label(section.summary,section.summaryEn,section.summaryEs||section.summaryEn,section.summaryFr||section.summaryEn,section.summaryDe||section.summaryEn,section.summaryIt||section.summaryEn,section.summaryPt||section.summaryEn,section.summaryRu||section.summaryEn);
      const list=document.createElement('ul'); list.className='device-category-list';
      section.categories.forEach(([ar,english,spanish,french,german,italian,portuguese,russian],i)=>{ const li=document.createElement('li'); li.textContent=label(ar,english,spanish||english,french||english,german||english,italian||english,section.categoriesPt?.[i]||portuguese||english,section.categoriesRu?.[i]||russian||english); list.append(li); });
      const link=document.createElement('a'); link.className='device-card-link'; link.href=`search.html?q=${encodeURIComponent(label(section.title,section.titleEn,section.titleEs||section.titleEn,section.titleFr||section.titleEn,section.titleDe||section.titleEn,section.titleIt||section.titleEn,section.titlePt||section.titleEn,section.titleRu||section.titleEn))}&lang=${encodeURIComponent(state.language)}`; link.textContent=label('ابحث في الموسوعة عن هذا القسم ↗','Search the encyclopedia ↗','Buscar en la enciclopedia ↗','Rechercher dans l\'encyclopédie ↗','In der Enzyklopädie suchen ↗','Cerca nell\'enciclopedia ↗','Pesquisar na enciclopédia ↗','Найти в энциклопедии ↗');
      const actions=document.createElement('div'); actions.className='device-card-actions'; actions.append(link,createSaveButton(section));
      card.append(top,h,p,list,actions); grid.append(card);
    }
    updateSavedCount();
    if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target)window.requestAnimationFrame(()=>target.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));}
  }
  function applyLanguage() {
    const idx = ru() ? 7 : (pt() ? 6 : (it() ? 5 : (de() ? 4 : (fr() ? 3 : (es() ? 2 : (en() ? 1 : 0))))));
    document.querySelectorAll('[data-device-nav]').forEach(node=>node.textContent=label('موسوعة الأجهزة','Device encyclopedia','Enciclopedia de dispositivos','Encyclopédie des appareils','Geräte-Enzyklopädie','Enciclopedia dei dispositivi','Enciclopédia de dispositivos','Энциклопедия устройств'));
    const copy={
      breadcrumb:['موسوعة الأجهزة','Device encyclopedia','Enciclopedia de dispositivos','Encyclopédie des appareils','Geräte-Enzyklopädie','Enciclopedia dei dispositivi','Enciclopédia de dispositivos','Энциклопедия устройств'],
      kicker:['GLOBAL DEVICE ENCYCLOPEDIA','GLOBAL DEVICE ENCYCLOPEDIA','ENCICLOPEDIA GLOBAL DE DISPOSITIVOS','ENCYCLOPÉDIE MONDIALE DES APPAREILS','GLOBALE GERÄTE-ENZYKLOPÄDIE','ENCICLOPEDIA GLOBALE DEI DISPOSITIVI','ENCICLOPÉDIA GLOBAL DE DISPOSITIVOS','ВСЕМИРНАЯ ЭНЦИКЛОПЕДИЯ УСТРОЙСТВ'],
      title:['موسوعة الأجهزة العالمية','Global Device Encyclopedia','Enciclopedia Global de Dispositivos','Encyclopédie Mondiale des Appareils','Globale Geräte-Enzyklopädie','Enciclopedia Globale dei Dispositivi','Enciclopédia Global de Dispositivos','Всемирная энциклопедия устройств'],
      intro:['دليل منظم لفهم فئات الأجهزة وتقنياتها ووظائفها واستخداماتها، من دون الخلط بين الفئة العامة ومواصفات موديل بعينه.','A structured guide to device categories, technologies, functions and uses, without confusing a broad category with the specifications of an individual model.','Una guía estructurada de categorías de dispositivos, tecnologías, funciones y usos, sin confundir una categoría general con las especificaciones de un modelo concreto.','Un guide structuré des catégories d\'appareils, technologies, fonctions et usages, sans confondre une catégorie générale avec les spécifications d\'un modèle précis.','Ein strukturierter Leitfaden zu Gerätekategorien, Technologien, Funktionen und Einsatzbereichen, ohne allgemeine Kategorien mit Spezifikationen einzelner Modelle zu vermischen.','Una guida strutturata alle categorie di dispositivi, alle tecnologie, alle funzioni e agli utilizzi, senza confondere una categoria generale con le specifiche di un singolo modello.','Um guia estruturado de categorias de dispositivos, tecnologias, funções e utilizações, sem confundir uma categoria geral com as especificações de um modelo específico.','Структурированное руководство по категориям устройств, технологиям, функциям и областям применения без смешения общих категорий с характеристиками отдельных моделей.'],
      sections:['أقسام رئيسية','main sections','secciones principales','sections principales','Hauptbereiche','sezioni principali','secções principais','основных разделов'],
      scope:['نظرة عامة قابلة للتوسع بمراجع موثقة','An expandable overview built around verifiable references','Una vista ampliable basada en referencias verificables','Un aperçu évolutif fondé sur des références vérifiables','Eine erweiterbare Übersicht auf Basis überprüfbarer Referenzen','Una panoramica espandibile basata su riferimenti verificabili','Uma visão geral expansível baseada em referências verificáveis','Расширяемый обзор на основе проверяемых источников'],
      searchLabel:['ابحث داخل أقسام الأجهزة','Search device categories','Buscar categorías de dispositivos','Rechercher dans les catégories d\'appareils','Gerätekategorien durchsuchen','Cerca nelle categorie di dispositivi','Pesquisar nas categorias de dispositivos','Поиск по категориям устройств'],
      searchPlaceholder:['مثال: المعالجات، البطاريات، الراوتر...','e.g. processors, batteries, routers...','p. ej., procesadores, baterías, routers...','ex. processeurs, batteries, routeurs...','z. B. Prozessoren, Akkus, Router...','es. processori, batterie, router...','ex.: processadores, baterias, routers...','напр.: процессоры, аккумуляторы, роутеры...'],
      clear:['مسح','Clear','Limpiar','Effacer','Löschen','Cancella','Limpar','Очистить'],
      searchNote:['يعرض البحث الفئات المطابقة داخل الأقسام العشرة.','Search filters matching categories across all ten sections.','La búsqueda filtra las categorías coincidentes en las diez secciones.','La recherche filtre les catégories correspondantes dans les dix sections.','Die Suche filtert passende Kategorien in allen zehn Bereichen.','La ricerca filtra le categorie corrispondenti in tutte le dieci sezioni.','A pesquisa filtra as categorias correspondentes nas dez secções.','Поиск фильтрует подходящие категории во всех десяти разделах.'],
      methodKicker:['منهجية الموسوعة','ENCYCLOPEDIA METHOD','MÉTODO DE LA ENCICLOPEDIA','MÉTHODE DE L\'ENCYCLOPÉDIE','METHODIK DER ENZYKLOPÄDIE','METODO DELL\'ENCICLOPEDIA','MÉTODO DA ENCICLOPÉDIA','МЕТОДИКА ЭНЦИКЛОПЕДИИ'],
      methodTitle:['كيف نعرض معلومات الأجهزة؟','How does the encyclopedia describe devices?','¿Cómo describe los dispositivos la enciclopedia?','Comment l\'encyclopédie décrit-elle les appareils ?','Wie beschreibt die Enzyklopädie Geräte?','Come descrive i dispositivi l\'enciclopedia?','Como descreve a enciclopédia os dispositivos?','Как энциклопедия описывает устройства?'],
      methodOneTitle:['فئة الجهاز','Device category','Categoría de dispositivo','Catégorie d\'appareil','Gerätekategorie','Categoria di dispositivo','Categoria de dispositivo','Категория устройства'],
      methodOne:['تعريف الفئة ونطاقها العام، مثل الحواسيب المحمولة أو الشاشات.','Define the category and its general scope, such as laptops or displays.','Define la categoría y su alcance general, como portátiles o pantallas.','Définit la catégorie et sa portée générale, comme les ordinateurs portables ou écrans.','Definiert die Kategorie und ihren allgemeinen Umfang, etwa Laptops oder Monitore.','Definisce la categoria e il suo ambito generale, come laptop o display.','Define a categoria e o seu âmbito geral, como portáteis ou ecrãs.','Определяет категорию и её общий охват, например ноутбуки или мониторы.'],
      methodTwoTitle:['التقنية','Technology','Tecnología','Technologie','Technologie','Tecnologia','Tecnologia','Технология'],
      methodTwo:['شرح المبادئ والتقنيات التي قد تستخدمها الفئة، دون تعميم مواصفة واحدة على الجميع.','Explain principles and technologies used across a category without assigning one specification to every device.','Explica principios y tecnologías empleados en una categoría sin generalizar una sola especificación.','Explique les principes et technologies d\'une catégorie sans généraliser une fiche unique.','Erklärt Prinzipien und Technologien einer Kategorie, ohne eine einzelne Spezifikation zu verallgemeinern.','Spiega principi e tecnologie usati in una categoria senza attribuire una singola specifica a ogni dispositivo.','Explica os princípios e tecnologias utilizados numa categoria sem generalizar uma única especificação para todos os dispositivos.','Объясняет принципы и технологии категории без переноса одной характеристики на все устройства.'],
      methodThreeTitle:['الاستخدام','Use cases','Casos de uso','Cas d\'usage','Anwendungsfälle','Casi d\'uso','Casos de utilização','Сценарии применения'],
      methodThree:['عرض الوظائف والسياقات والقيود العامة لكل نوع من الأجهزة.','Describe functions, contexts and general limitations for each device type.','Describe funciones, contextos y limitaciones generales de cada tipo de dispositivo.','Décrit les fonctions, contextes et limites générales de chaque type d\'appareil.','Beschreibt Funktionen, Kontexte und allgemeine Grenzen jedes Gerätetyps.','Descrive funzioni, contesti e limiti generali di ciascun tipo di dispositivo.','Descreve funções, contextos e limitações gerais de cada tipo de dispositivo.','Описывает функции, контексты и общие ограничения каждого типа устройств.'],
      methodFourTitle:['الموديل المحدد','Individual model','Modelo concreto','Modèle précis','Einzelmodell','Modello specifico','Modelo específico','Конкретная модель'],
      methodFour:['المواصفات والسعر وتاريخ الإصدار لا تُنسب إلى منتج معين إلا بوجود مصدر موثوق خاص به.','Specifications, prices and release dates are attributed to a specific product only when a reliable product-specific source exists.','Las especificaciones, precios y fechas solo se atribuyen a un producto cuando existe una fuente fiable específica.','Les spécifications, prix et dates ne sont attribués à un produit qu\'en présence d\'une source fiable dédiée.','Spezifikationen, Preise und Erscheinungsdaten werden einem Produkt nur mit verlässlicher Einzelfallquelle zugeordnet.','Specifiche, prezzi e date di uscita sono attribuiti a un prodotto specifico solo quando esiste una fonte affidabile dedicata.','As especificações, preços e datas de lançamento só são atribuídos a um produto específico quando existe uma fonte fiável dedicada.','Характеристики, цены и даты выпуска приписываются конкретному продукту только при наличии надёжного профильного источника.'],
      trustTitle:['الدقة قبل كثرة الصفحات','Accuracy before page volume','Precisión antes que volumen','La précision avant le volume','Genauigkeit vor Seitenanzahl','Precisione prima del volume','Precisão acima do volume','Точность важнее количества страниц'],
      trust:['هذه الصفحة تقدم تصنيفًا ومداخل موسوعية عامة. ستُفصل صفحات الموديلات والمواصفات عند توفر بيانات ومراجع يمكن التحقق منها. لا تُستخدم صور أو مواصفات تجريبية بوصفها حقائق عن منتجات حقيقية.','This page provides a category map and general encyclopedia entry points. Model and specification pages will be separated when verifiable data and references are available. Placeholder imagery or specifications are never presented as facts about real products.','Esta página ofrece un mapa de categorías y entradas enciclopédicas generales. No se presentan imágenes ni especificaciones ficticias como datos reales.','Cette page présente une carte des catégories et des entrées encyclopédiques générales. Aucune image ni caractéristique fictive n\'est présentée comme fait réel.','Diese Seite bietet eine Kategorienübersicht und allgemeine Einstiege. Platzhalterbilder oder fiktive Spezifikationen werden niemals als reale Produktdaten dargestellt.','Questa pagina offre una mappa delle categorie e punti di accesso enciclopedici generali. Le pagine di modelli e specifiche verranno separate quando saranno disponibili dati e riferimenti verificabili. Immagini o specifiche provvisorie non vengono mai presentate come fatti reali.','Esta página apresenta um mapa de categorias e pontos de entrada enciclopédicos gerais. As páginas de modelos e especificações serão separadas quando existirem dados e referências verificáveis. Nunca são apresentadas imagens ou especificações provisórias como factos sobre produtos reais.','Эта страница представляет карту категорий и общие точки входа в энциклопедию. Страницы моделей и характеристик выделяются отдельно при наличии проверяемых данных и источников. Временные изображения или характеристики никогда не выдаются за факты о реальных продуктах.'],
      policy:['اطلع على سياسات المصادر والتحقق ↗','Read source and verification policies ↗','Leer políticas de fuentes y verificación ↗','Consulter les politiques des sources et vérifications ↗','Quellen- und Prüfrichtlinien lesen ↗','Leggi le policy su fonti e verifica ↗','Consultar as políticas de fontes e verificação ↗','Читать политику источников и проверки ↗']
    };
    for (const [key, quint] of Object.entries(copy)) { const node=$(`[data-device-${key}]`); if(node) node.textContent=quint[idx]; }
    document.documentElement.lang=state.language; document.documentElement.dir=state.language==='ar'?'rtl':'ltr';
    const labelNode=$('#languageLabel'); if(labelNode) labelNode.textContent=label('العربية','English','Español','Français','Deutsch','Italiano','Português','Русский');
    document.querySelectorAll('[data-lang]').forEach(button=>button.classList.toggle('selected',button.dataset.lang===state.language));
    const localeUrl=new URL(location.href); localeUrl.searchParams.set('lang',state.language); history.replaceState({},'',localeUrl);
    window.FUNCTIVO_UPDATE_SEO?.({lang:state.language,title:label('موسوعة الأجهزة العالمية | Functivo Knowledge Hub','Global Device Encyclopedia | Functivo Knowledge Hub','Enciclopedia Global de Dispositivos | Functivo Knowledge Hub','Encyclopédie Mondiale des Appareils | Functivo Knowledge Hub','Globale Geräte-Enzyklopädie | Functivo Knowledge Hub','Enciclopedia Globale dei Dispositivi | Functivo Knowledge Hub','Enciclopédia Global de Dispositivos | Functivo Knowledge Hub','Всемирная энциклопедия устройств | Functivo Knowledge Hub')});
    if($('#currentYear')) $('#currentYear').textContent=String(new Date().getFullYear());
    render();
  }
  $('#deviceGrid')?.addEventListener('click',event=>{
    const button=event.target.closest('[data-device-save]'); if(!button)return;
    const id=button.dataset.deviceSave; if(!sections.some(section=>section.id===id))return;
    if(state.savedSections.has(id))state.savedSections.delete(id);else state.savedSections.add(id);
    try{localStorage.setItem(DEVICE_SAVED_KEY,JSON.stringify([...state.savedSections]));}
    catch{const region=$('#toastRegion');if(region){const message=document.createElement('div');message.className='toast-message';message.textContent=label('تعذر الحفظ؛ التخزين المحلي غير متاح.','Save failed; browser storage is unavailable.','No se pudo guardar; el almacenamiento local no está disponible.','Échec de l\'enregistrement ; stockage local indisponible.','Speichern fehlgeschlagen; Browserspeicher ist nicht verfügbar.','Salvataggio non riuscito; archiviazione locale non disponibile.','Falha ao guardar; o armazenamento do navegador não está disponível.','Не удалось сохранить: локальное хранилище браузера недоступно.');region.append(message);window.setTimeout(()=>message.remove(),2800);}return;}
    render();
  });
  $('#deviceSearch')?.addEventListener('input',event=>{state.query=event.target.value.slice(0,100);render();});
  $('#clearDeviceSearch')?.addEventListener('click',()=>{state.query='';$('#deviceSearch').value='';render();$('#deviceSearch').focus();});
  $('#languageButton')?.addEventListener('click',()=>{const pop=$('#languagePopover');pop.hidden=!pop.hidden;$('#languageButton').setAttribute('aria-expanded',String(!pop.hidden));});
  document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>{state.language=['ar','en','es','fr','de','it','pt','ru'].includes(button.dataset.lang)?button.dataset.lang:'ar';try{localStorage.setItem(LANG_KEY,state.language);}catch{};applyLanguage();$('#languagePopover').hidden=true;$('#languageButton').setAttribute('aria-expanded','false');}));
  $('#mobileMenuButton')?.addEventListener('click',()=>{const nav=$('#mainNavigation');if(!nav)return;const open=!nav.classList.contains('is-open');nav.classList.toggle('is-open',open);$('#mobileMenuButton').setAttribute('aria-expanded',String(open));});
  applyLanguage();
})();
