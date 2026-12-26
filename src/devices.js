(() => {
  'use strict';
  const sections = Array.isArray(window.FUNCTIVO_DEVICE_SECTIONS) ? window.FUNCTIVO_DEVICE_SECTIONS : [];
  const $ = (selector, root=document) => root.querySelector(selector);
  const LANG_KEY='functivo-knowledge-hub:language-v1';
  const DEVICE_SAVED_KEY='functivo-knowledge-hub:saved-device-sections-v1';
  const state = { query:'', selected:null, savedSections:new Set(), language:(new URLSearchParams(location.search).get('lang')||(()=>{try{return localStorage.getItem(LANG_KEY)||'ar';}catch{return 'ar';}})()) };
  try { const parsed=JSON.parse(localStorage.getItem(DEVICE_SAVED_KEY)||'[]'); if(Array.isArray(parsed)) state.savedSections=new Set(parsed.filter(id=>sections.some(section=>section.id===id))); } catch { state.savedSections=new Set(); }
  if(!['ar','en','es','fr','de','it','pt','ru','zh','ja'].includes(state.language)) state.language='ar';
  const en = () => state.language === 'en';
  const es = () => state.language === 'es';
  const fr = () => state.language === 'fr';
  const de = () => state.language === 'de';
  const it = () => state.language === 'it';
  const pt = () => state.language === 'pt';
  const ru = () => state.language === 'ru';
  const zh = () => state.language === 'zh';
  const ja = () => state.language === 'ja';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const label = (ar, english, spanish = english, french = english, german = english, italian = english, portuguese = english, russian = english, chinese = english, japanese = english) => ja() ? japanese : (zh() ? chinese : (ru() ? russian : (pt() ? portuguese : (it() ? italian : (de() ? german : (fr() ? french : (es() ? spanish : (en() ? english : ar))))))));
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
    button.textContent=label(saved?'إزالة من المحفوظات':'حفظ القسم',saved?'Remove saved':'Save section',saved?'Quitar de guardados':'Guardar sección',saved?'Retirer des enregistrés':'Enregistrer la section',saved?'Aus Gespeicherten entfernen':'Bereich speichern',saved?'Rimuovi dai salvati':'Salva sezione',saved?'Remover dos guardados':'Guardar secção',saved?'Удалить из сохранённых':'Сохранить раздел',saved?'从收藏中移除':'收藏分类',saved?'保存済みから削除':'セクションを保存');
    return button;
  }
  function filtered() {
    if (!state.query) return sections;
    const q = normalize(state.query);
    return sections.map(section => ({...section,categories:section.categories.filter(pair => normalize(pair.join(' ')).includes(q) || normalize(section.title+' '+section.titleEn+' '+(section.titleZh||'')+' '+section.summary+' '+section.summaryEn+' '+(section.summaryZh||'')+' '+(section.categoriesZh||[]).join(' ')+' '+(section.titleJa||'')+' '+(section.summaryJa||'')+' '+(section.categoriesJa||[]).join(' ')+' '+section.keywords.join(' ')).includes(q))})).filter(section => section.categories.length);
  }
  function render() {
    const grid = $('#deviceGrid'); if (!grid) return;
    const items = filtered(); grid.replaceChildren();
    if (!items.length) {
      const empty = document.createElement('p'); empty.className='device-empty'; empty.textContent=label('لا توجد فئات مطابقة. جرّب مصطلحًا آخر.','No matching categories. Try another term.','No hay categorías coincidentes. Prueba otro término.','Aucune catégorie correspondante. Essayez un autre terme.','Keine passenden Kategorien. Versuchen Sie einen anderen Begriff.','Nessuna categoria corrispondente. Prova un altro termine.','Nenhuma categoria correspondente. Experimente outro termo.','Подходящих категорий не найдено. Попробуйте другой запрос.','未找到匹配的分类，请尝试其他关键词。','一致するカテゴリが見つかりません。別のキーワードをお試しください。'); grid.append(empty); return;
    }
    for (const section of items) {
      const card = document.createElement('article'); card.className='device-category-card'; card.id=`device-${section.id}`;
      const top=document.createElement('div'); top.className='device-card-top';
      const icon=document.createElement('span'); icon.className='device-card-icon'; icon.textContent=section.icon; icon.setAttribute('aria-hidden','true');
      const count=document.createElement('span'); count.className='device-card-count'; count.textContent=`${section.categories.length} ${label('فئات','categories','categorías','catégories','Kategorien','categorie','categorias','категорий','个分类','カテゴリ')}`;
      top.append(icon,count);
      const h=document.createElement('h2'); h.textContent=label(section.title,section.titleEn,section.titleEs||section.titleEn,section.titleFr||section.titleEn,section.titleDe||section.titleEn,section.titleIt||section.titleEn,section.titlePt||section.titleEn,section.titleRu||section.titleEn,section.titleZh||section.titleEn,section.titleJa||section.titleEn);
      const p=document.createElement('p'); p.textContent=label(section.summary,section.summaryEn,section.summaryEs||section.summaryEn,section.summaryFr||section.summaryEn,section.summaryDe||section.summaryEn,section.summaryIt||section.summaryEn,section.summaryPt||section.summaryEn,section.summaryRu||section.summaryEn,section.summaryZh||section.summaryEn,section.summaryJa||section.summaryEn);
      const list=document.createElement('ul'); list.className='device-category-list';
      section.categories.forEach(([ar,english,spanish,french,german,italian,portuguese,russian,chinese,japanese],i)=>{ const li=document.createElement('li'); li.textContent=label(ar,english,spanish||english,french||english,german||english,italian||english,section.categoriesPt?.[i]||portuguese||english,section.categoriesRu?.[i]||russian||english,section.categoriesZh?.[i]||chinese||english,section.categoriesJa?.[i]||japanese||english); list.append(li); });
      const link=document.createElement('a'); link.className='device-card-link'; link.href=`search.html?q=${encodeURIComponent(label(section.title,section.titleEn,section.titleEs||section.titleEn,section.titleFr||section.titleEn,section.titleDe||section.titleEn,section.titleIt||section.titleEn,section.titlePt||section.titleEn,section.titleRu||section.titleEn,section.titleZh||section.titleEn,section.titleJa||section.titleEn))}&lang=${encodeURIComponent(state.language)}`; link.textContent=label('ابحث في الموسوعة عن هذا القسم ↗','Search the encyclopedia ↗','Buscar en la enciclopedia ↗','Rechercher dans l\'encyclopédie ↗','In der Enzyklopädie suchen ↗','Cerca nell\'enciclopedia ↗','Pesquisar na enciclopédia ↗','Найти в энциклопедии ↗','在百科中搜索此分类 ↗','百科事典でこの分野を検索 ↗');
      const actions=document.createElement('div'); actions.className='device-card-actions'; actions.append(link,createSaveButton(section));
      card.append(top,h,p,list,actions); grid.append(card);
    }
    updateSavedCount();
    if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target)window.requestAnimationFrame(()=>target.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));}
  }
  function applyLanguage() {
    const idx = ja() ? 9 : (zh() ? 8 : (ru() ? 7 : (pt() ? 6 : (it() ? 5 : (de() ? 4 : (fr() ? 3 : (es() ? 2 : (en() ? 1 : 0))))))));
    document.querySelectorAll('[data-device-nav]').forEach(node=>node.textContent=label('موسوعة الأجهزة','Device encyclopedia','Enciclopedia de dispositivos','Encyclopédie des appareils','Geräte-Enzyklopädie','Enciclopedia dei dispositivi','Enciclopédia de dispositivos','Энциклопедия устройств','设备百科全书','デバイス百科事典'));
    const copy={
      breadcrumb:['موسوعة الأجهزة','Device encyclopedia','Enciclopedia de dispositivos','Encyclopédie des appareils','Geräte-Enzyklopädie','Enciclopedia dei dispositivi','Enciclopédia de dispositivos','Энциклопедия устройств','设备百科全书','デバイス百科事典'],
      kicker:['GLOBAL DEVICE ENCYCLOPEDIA','GLOBAL DEVICE ENCYCLOPEDIA','ENCICLOPEDIA GLOBAL DE DISPOSITIVOS','ENCYCLOPÉDIE MONDIALE DES APPAREILS','GLOBALE GERÄTE-ENZYKLOPÄDIE','ENCICLOPEDIA GLOBALE DEI DISPOSITIVI','ENCICLOPÉDIA GLOBAL DE DISPOSITIVOS','ВСЕМИРНАЯ ЭНЦИКЛОПЕДИЯ УСТРОЙСТВ','全球设备百科全书','グローバル・デバイス百科事典'],
      title:['موسوعة الأجهزة العالمية','Global Device Encyclopedia','Enciclopedia Global de Dispositivos','Encyclopédie Mondiale des Appareils','Globale Geräte-Enzyklopädie','Enciclopedia Globale dei Dispositivi','Enciclopédia Global de Dispositivos','Всемирная энциклопедия устройств','全球设备百科全书','グローバル・デバイス百科事典'],
      intro:['دليل منظم لفهم فئات الأجهزة وتقنياتها ووظائفها واستخداماتها، من دون الخلط بين الفئة العامة ومواصفات موديل بعينه.','A structured guide to device categories, technologies, functions and uses, without confusing a broad category with the specifications of an individual model.','Una guía estructurada de categorías de dispositivos, tecnologías, funciones y usos, sin confundir una categoría general con las especificaciones de un modelo concreto.','Un guide structuré des catégories d\'appareils, technologies, fonctions et usages, sans confondre une catégorie générale avec les spécifications d\'un modèle précis.','Ein strukturierter Leitfaden zu Gerätekategorien, Technologien, Funktionen und Einsatzbereichen, ohne allgemeine Kategorien mit Spezifikationen einzelner Modelle zu vermischen.','Una guida strutturata alle categorie di dispositivi, alle tecnologie, alle funzioni e agli utilizzi, senza confondere una categoria generale con le specifiche di un singolo modello.','Um guia estruturado de categorias de dispositivos, tecnologias, funções e utilizações, sem confundir uma categoria geral com as especificações de um modelo específico.','Структурированное руководство по категориям устройств, технологиям, функциям и областям применения без смешения общих категорий с характеристиками отдельных моделей.','系统梳理设备分类、核心技术、功能与应用场景的结构化指南，避免将通用分类与具体型号规格混淆。','一般的なカテゴリと個別モデルの仕様を混同せず、デバイスの分類・技術・機能・用途を体系的に整理したガイドです。'],
      sections:['أقسام رئيسية','main sections','secciones principales','sections principales','Hauptbereiche','sezioni principali','secções principais','основных разделов','大核心分区','つの主要セクション'],
      scope:['نظرة عامة قابلة للتوسع بمراجع موثقة','An expandable overview built around verifiable references','Una vista ampliable basada en referencias verificables','Un aperçu évolutif fondé sur des références vérifiables','Eine erweiterbare Übersicht auf Basis überprüfbarer Referenzen','Una panoramica espandibile basata su riferimenti verificabili','Uma visão geral expansível baseada em referências verificáveis','Расширяемый обзор на основе проверяемых источников','基于可验证参考资料的可扩展概览','検証可能な参考資料に基づく拡張可能な概要'],
      searchLabel:['ابحث داخل أقسام الأجهزة','Search device categories','Buscar categorías de dispositivos','Rechercher dans les catégories d\'appareils','Gerätekategorien durchsuchen','Cerca nelle categorie di dispositivi','Pesquisar nas categorias de dispositivos','Поиск по категориям устройств','搜索设备分类','デバイスカテゴリを検索'],
      searchPlaceholder:['مثال: المعالجات، البطاريات، الراوتر...','e.g. processors, batteries, routers...','p. ej., procesadores, baterías, routers...','ex. processeurs, batteries, routeurs...','z. B. Prozessoren, Akkus, Router...','es. processori, batterie, router...','ex.: processadores, baterias, routers...','напр.: процессоры, аккумуляторы, роутеры...','例如：处理器、电池、路由器…','例：プロセッサ、バッテリー、ルーター…'],
      clear:['مسح','Clear','Limpiar','Effacer','Löschen','Cancella','Limpar','Очистить','清除','クリア'],
      searchNote:['يعرض البحث الفئات المطابقة داخل الأقسام العشرة.','Search filters matching categories across all ten sections.','La búsqueda filtra las categorías coincidentes en las diez secciones.','La recherche filtre les catégories correspondantes dans les dix sections.','Die Suche filtert passende Kategorien in allen zehn Bereichen.','La ricerca filtra le categorie corrispondenti in tutte le dieci sezioni.','A pesquisa filtra as categorias correspondentes nas dez secções.','Поиск фильтрует подходящие категории во всех десяти разделах.','搜索将在全部十个分区内筛选匹配的分类。','10個すべてのセクションから一致するカテゴリを絞り込みます。'],
      methodKicker:['منهجية الموسوعة','ENCYCLOPEDIA METHOD','MÉTODO DE LA ENCICLOPEDIA','MÉTHODE DE L\'ENCYCLOPÉDIE','METHODIK DER ENZYKLOPÄDIE','METODO DELL\'ENCICLOPEDIA','MÉTODO DA ENCICLOPÉDIA','МЕТОДИКА ЭНЦИКЛОПЕДИИ','百科方法论','百科事典の編集方針'],
      methodTitle:['كيف نعرض معلومات الأجهزة؟','How does the encyclopedia describe devices?','¿Cómo describe los dispositivos la enciclopedia?','Comment l\'encyclopédie décrit-elle les appareils ?','Wie beschreibt die Enzyklopädie Geräte?','Come descrive i dispositivi l\'enciclopedia?','Como descreve a enciclopédia os dispositivos?','Как энциклопедия описывает устройства?','本百科如何介绍设备？','デバイス情報の整理方法'],
      methodOneTitle:['فئة الجهاز','Device category','Categoría de dispositivo','Catégorie d\'appareil','Gerätekategorie','Categoria di dispositivo','Categoria de dispositivo','Категория устройства','设备分类','デバイスカテゴリ'],
      methodOne:['تعريف الفئة ونطاقها العام، مثل الحواسيب المحمولة أو الشاشات.','Define the category and its general scope, such as laptops or displays.','Define la categoría y su alcance general, como portátiles o pantallas.','Définit la catégorie et sa portée générale, comme les ordinateurs portables ou écrans.','Definiert die Kategorie und ihren allgemeinen Umfang, etwa Laptops oder Monitore.','Definisce la categoria e il suo ambito generale, come laptop o display.','Define a categoria e o seu âmbito geral, como portáteis ou ecrãs.','Определяет категорию и её общий охват, например ноутбуки или мониторы.','界定分类及其一般范围，例如笔记本电脑或显示器。','ノートPCやディスプレイなど、カテゴリと一般的な範囲を定義します。'],
      methodTwoTitle:['التقنية','Technology','Tecnología','Technologie','Technologie','Tecnologia','Tecnologia','Технология','技术原理','技術原理'],
      methodTwo:['شرح المبادئ والتقنيات التي قد تستخدمها الفئة، دون تعميم مواصفة واحدة على الجميع.','Explain principles and technologies used across a category without assigning one specification to every device.','Explica principios y tecnologías empleados en una categoría sin generalizar una sola especificación.','Explique les principes et technologies d\'une catégorie sans généraliser une fiche unique.','Erklärt Prinzipien und Technologien einer Kategorie, ohne eine einzelne Spezifikation zu verallgemeinern.','Spiega principi e tecnologie usati in una categoria senza attribuire una singola specifica a ogni dispositivo.','Explica os princípios e tecnologias utilizados numa categoria sem generalizar uma única especificação para todos os dispositivos.','Объясняет принципы и технологии категории без переноса одной характеристики на все устройства.','阐释该分类常用的原理与技术，不将单一规格套用到所有设备。','単一仕様を全製品に一般化することなく、その分野で用いられる技術と原理を解説します。'],
      methodThreeTitle:['الاستخدام','Use cases','Casos de uso','Cas d\'usage','Anwendungsfälle','Casi d\'uso','Casos de utilização','Сценарии применения','应用场景','利用シーン'],
      methodThree:['عرض الوظائف والسياقات والقيود العامة لكل نوع من الأجهزة.','Describe functions, contexts and general limitations for each device type.','Describe funciones, contextos y limitaciones generales de cada tipo de dispositivo.','Décrit les fonctions, contextes et limites générales de chaque type d\'appareil.','Beschreibt Funktionen, Kontexte und allgemeine Grenzen jedes Gerätetyps.','Descrive funzioni, contesti e limiti generali di ciascun tipo di dispositivo.','Descreve funções, contextos e limitações gerais de cada tipo de dispositivo.','Описывает функции, контексты и общие ограничения каждого типа устройств.','介绍每类设备的功能、使用情境及一般限制。','各デバイス種別の機能・利用場面・一般的な制約を紹介します。'],
      methodFourTitle:['الموديل المحدد','Individual model','Modelo concreto','Modèle précis','Einzelmodell','Modello specifico','Modelo específico','Конкретная модель','具体型号','個別モデル'],
      methodFour:['المواصفات والسعر وتاريخ الإصدار لا تُنسب إلى منتج معين إلا بوجود مصدر موثوق خاص به.','Specifications, prices and release dates are attributed to a specific product only when a reliable product-specific source exists.','Las especificaciones, precios y fechas solo se atribuyen a un producto cuando existe una fuente fiable específica.','Les spécifications, prix et dates ne sont attribués à un produit qu\'en présence d\'une source fiable dédiée.','Spezifikationen, Preise und Erscheinungsdaten werden einem Produkt nur mit verlässlicher Einzelfallquelle zugeordnet.','Specifiche, prezzi e date di uscita sono attribuiti a un prodotto specifico solo quando esiste una fonte affidabile dedicata.','As especificações, preços e datas de lançamento só são atribuídos a um produto específico quando existe uma fonte fiável dedicada.','Характеристики, цены и даты выпуска приписываются конкретному продукту только при наличии надёжного профильного источника.','规格、价格与发布日期仅在有可靠的专属来源时才会归属于具体产品。','仕様・価格・発売日は、信頼できる個別製品ソースが存在する場合にのみ記載します。'],
      trustTitle:['الدقة قبل كثرة الصفحات','Accuracy before page volume','Precisión antes que volumen','La précision avant le volume','Genauigkeit vor Seitenanzahl','Precisione prima del volume','Precisão acima do volume','Точность важнее количества страниц','准确性优先于页面数量','ページ数より正確性を重視'],
      trust:['هذه الصفحة تقدم تصنيفًا ومداخل موسوعية عامة. ستُفصل صفحات الموديلات والمواصفات عند توفر بيانات ومراجع يمكن التحقق منها. لا تُستخدم صور أو مواصفات تجريبية بوصفها حقائق عن منتجات حقيقية.','This page provides a category map and general encyclopedia entry points. Model and specification pages will be separated when verifiable data and references are available. Placeholder imagery or specifications are never presented as facts about real products.','Esta página ofrece un mapa de categorías y entradas enciclopédicas generales. No se presentan imágenes ni especificaciones ficticias como datos reales.','Cette page présente une carte des catégories et des entrées encyclopédiques générales. Aucune image ni caractéristique fictive n\'est présentée comme fait réel.','Diese Seite bietet eine Kategorienübersicht und allgemeine Einstiege. Platzhalterbilder oder fiktive Spezifikationen werden niemals als reale Produktdaten dargestellt.','Questa pagina offre una mappa delle categorie e punti di accesso enciclopedici generali. Le pagine di modelli e specifiche verranno separate quando saranno disponibili dati e riferimenti verificabili. Immagini o specifiche provvisorie non vengono mai presentate come fatti reali.','Esta página apresenta um mapa de categorias e pontos de entrada enciclopédicos gerais. As páginas de modelos e especificações serão separadas quando existirem dados e referências verificáveis. Nunca são apresentadas imagens ou especificações provisórias como factos sobre produtos reais.','Эта страница представляет карту категорий и общие точки входа в энциклопедию. Страницы моделей и характеристик выделяются отдельно при наличии проверяемых данных и источников. Временные изображения или характеристики никогда не выдаются за факты о реальных продуктах.','本页面提供分类总览与通用百科入口。具体型号与规格页面将在具备可验证数据与参考资料后单独拆出。占位图像或示例规格绝不会作为真实产品的事实呈现。','本ページはカテゴリ一覧と一般的な百科エントリを提供します。個別モデルや仕様ページは、検証可能なデータと参考資料が揃い次第分離して掲載します。仮の画像や仕様を実製品の事実として提示することはありません。'],
      policy:['اطلع على سياسات المصادر والتحقق ↗','Read source and verification policies ↗','Leer políticas de fuentes y verificación ↗','Consulter les politiques des sources et vérifications ↗','Quellen- und Prüfrichtlinien lesen ↗','Leggi le policy su fonti e verifica ↗','Consultar as políticas de fontes e verificação ↗','Читать политику источников и проверки ↗','查看来源与核验政策 ↗','ソースおよび検証ポリシーを読む ↗']
    };
    for (const [key, quint] of Object.entries(copy)) { const node=$(`[data-device-${key}]`); if(node) node.textContent=quint[idx]; }
    const deviceSearchInput = $('#deviceSearch');
    if (deviceSearchInput) {
      deviceSearchInput.placeholder = '';
      deviceSearchInput.setAttribute('aria-label', copy.searchLabel[idx]);
    }
    document.documentElement.lang=state.language; document.documentElement.dir=state.language==='ar'?'rtl':'ltr';
    const labelNode=$('#languageLabel'); if(labelNode) labelNode.textContent=label('العربية','English','Español','Français','Deutsch','Italiano','Português','Русский','中文','日本語');
    document.querySelectorAll('[data-lang]').forEach(button=>button.classList.toggle('selected',button.dataset.lang===state.language));
    const localeUrl=new URL(location.href); localeUrl.searchParams.set('lang',state.language); history.replaceState({},'',localeUrl);
    const localizedTitle = label('موسوعة الأجهزة العالمية | Functivo Knowledge Hub','Global Device Encyclopedia | Functivo Knowledge Hub','Enciclopedia Global de Dispositivos | Functivo Knowledge Hub','Encyclopédie Mondiale des Appareils | Functivo Knowledge Hub','Globale Geräte-Enzyklopädie | Functivo Knowledge Hub','Enciclopedia Globale dei Dispositivi | Functivo Knowledge Hub','Enciclopédia Global de Dispositivos | Functivo Knowledge Hub','Всемирная энциклопедия устройств | Functivo Knowledge Hub','全球设备百科全书 | Functivo Knowledge Hub','グローバル・デバイス百科事典 | Functivo Knowledge Hub');
    const localizedDesc = copy.intro[idx];
    document.title = localizedTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = localizedDesc.slice(0, 155);
    window.FUNCTIVO_UPDATE_SEO?.({lang:state.language,title:localizedTitle,description:localizedDesc.slice(0,155)});
    window.FUNCTIVO_ENHANCE_SEARCH?.();
    window.FUNCTIVO_SYNC_SEARCH_CLEAR?.();
    if($('#currentYear')) $('#currentYear').textContent=String(new Date().getFullYear());
    render();
  }
  $('#deviceGrid')?.addEventListener('click',event=>{
    const button=event.target.closest('[data-device-save]'); if(!button)return;
    const id=button.dataset.deviceSave; if(!sections.some(section=>section.id===id))return;
    if(state.savedSections.has(id))state.savedSections.delete(id);else state.savedSections.add(id);
    try{localStorage.setItem(DEVICE_SAVED_KEY,JSON.stringify([...state.savedSections]));}
    catch{const region=$('#toastRegion');if(region){const message=document.createElement('div');message.className='toast-message';message.textContent=label('تعذر الحفظ؛ التخزين المحلي غير متاح.','Save failed; browser storage is unavailable.','No se pudo guardar; el almacenamiento local no está disponible.','Échec de l\'enregistrement ; stockage local indisponible.','Speichern fehlgeschlagen; Browserspeicher ist nicht verfügbar.','Salvataggio non riuscito; archiviazione locale non disponibile.','Falha ao guardar; o armazenamento do navegador não está disponível.','Не удалось сохранить: локальное хранилище браузера недоступно.','保存失败：浏览器本地存储不可用。','保存に失敗しました。ブラウザストレージが利用できません。');region.append(message);window.setTimeout(()=>message.remove(),2800);}return;}
    render();
  });
  $('#deviceSearch')?.addEventListener('input',event=>{state.query=event.target.value.slice(0,100);render();});
  $('#clearDeviceSearch')?.addEventListener('click',()=>{state.query='';$('#deviceSearch').value='';render();$('#deviceSearch').focus();});
  $('#languageButton')?.addEventListener('click',()=>{const pop=$('#languagePopover');pop.hidden=!pop.hidden;$('#languageButton').setAttribute('aria-expanded',String(!pop.hidden));});
  document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>{state.language=['ar','en','es','fr','de','it','pt','ru','zh','ja'].includes(button.dataset.lang)?button.dataset.lang:'ar';try{localStorage.setItem(LANG_KEY,state.language);}catch{};applyLanguage();$('#languagePopover').hidden=true;$('#languageButton').setAttribute('aria-expanded','false');}));
  $('#mobileMenuButton')?.addEventListener('click',()=>{const nav=$('#mainNavigation');if(!nav)return;const open=!nav.classList.contains('is-open');nav.classList.toggle('is-open',open);$('#mobileMenuButton').setAttribute('aria-expanded',String(open));});
  applyLanguage();
})();
