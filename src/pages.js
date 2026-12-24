(() => {
  "use strict";
  const DATA=window.FUNCTIVO_DATA, TAX=window.FUNCTIVO_TAXONOMY, I18N=window.FUNCTIVO_I18N, RECORDS=(window.FUNCTIVO_RECORDS?.records||[]).filter(record=>window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(record)===true), P4=window.FUNCTIVO_PHASE4||{software:[],drivers:[],operatingSystems:[]};
  const RECORDS_ES=window.FUNCTIVO_RECORDS_ES?.byId||{}, TAX_ES=window.FUNCTIVO_TAXONOMY_ES?.byId||{};
  const RECORDS_FR=window.FUNCTIVO_RECORDS_FR?.byId||{}, TAX_FR=window.FUNCTIVO_TAXONOMY_FR?.byId||{};
  const RECORDS_DE=window.FUNCTIVO_RECORDS_DE?.byId||{}, TAX_DE=window.FUNCTIVO_TAXONOMY_DE?.byId||{};
  const TOPICS=TAX.topics, TOPIC_DETAILS=window.FUNCTIVO_TOPIC_DETAILS||{}, DEVICE_SECTIONS=window.FUNCTIVO_DEVICE_SECTIONS||[], params=new URLSearchParams(location.search);
  const PHASE4_ITEMS=[
    ...(P4.software||[]).map(item=>({item,page:"software",type:"software"})),
    ...(P4.drivers||[]).map(item=>({item,page:"drivers",type:"driver"})),
    ...(P4.operatingSystems||[]).map(item=>({item,page:"operating-systems",type:"os"}))
  ];
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const CATEGORY_KEY="functivo-knowledge-hub:saved-v1", TOPIC_KEY="functivo-knowledge-hub:saved-topics-v2", RECORD_KEY="functivo-knowledge-hub:saved-records-v1", PHASE4_KEY="functivo-knowledge-hub:saved-phase4-v1", DEVICE_KEY="functivo-knowledge-hub:saved-device-sections-v1", LANG_KEY="functivo-knowledge-hub:language-v1";
  function readStorage(key,fallback=""){try{return localStorage.getItem(key)??fallback;}catch{return fallback;}}
  const state={lang:(new URLSearchParams(location.search).get("lang")||readStorage(LANG_KEY,"ar")),savedCategories:new Set(),savedTopics:new Set(),savedRecords:new Set(),savedPhase4:new Set(),savedDeviceSections:new Set(),page:1,perPage:10,filters:{category:"all",type:"all",sort:"relevance",tag:"all",contentLanguage:"all",date:"all",publisher:"all"},query:"",view:"all"};
  let initialCategoryApplied=false;
  if(!I18N[state.lang])state.lang="ar";
  const L=(ar,en,es,fr,de)=>state.lang==="de"?(de??fr??es??en):state.lang==="fr"?(fr??es??en):state.lang==="es"?es:(state.lang==="en"?en:ar);
  const t=(key)=>I18N[state.lang]?.[key]??I18N.ar[key]??key;
  const esc=(v)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const rich=(v)=>esc(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
  const cat=id=>DATA.categories.find(x=>x.id===id);
  const topic=id=>TOPICS.find(x=>x.id===id);
  const record=id=>RECORDS.find(x=>x.id===id||x.slug===id);
  const phase4Entry=(page,id)=>PHASE4_ITEMS.find(entry=>entry.page===page&&entry.item.id===id);
  const deviceSection=id=>DEVICE_SECTIONS.find(entry=>entry.id===id);
  const phase4Key=(page,id)=>`${page}:${id}`;
  const local=(obj,ar,en)=>{if(!obj)return "";if(state.lang==="de"){const deKey=en==="en"?"de":en.replace(/En$/,"De");return obj[deKey]||obj[en]||obj[ar];}if(state.lang==="fr"){const frKey=en==="en"?"fr":en.replace(/En$/,"Fr");return obj[frKey]||obj[en]||obj[ar];}if(state.lang==="es"){const esKey=en==="en"?"es":en.replace(/En$/,"Es");return obj[esKey]||obj[en]||obj[ar];}return state.lang==="en"?(obj[en]||obj[ar]):obj[ar];};
  const recordTitle=x=>state.lang==="de"?(RECORDS_DE[x?.id]?.title||local(x,"title","titleEn")):state.lang==="fr"?(RECORDS_FR[x?.id]?.title||local(x,"title","titleEn")):state.lang==="es"?(RECORDS_ES[x?.id]?.title||local(x,"title","titleEn")):local(x,"title","titleEn");
  const recordSummary=x=>state.lang==="de"?(RECORDS_DE[x?.id]?.summary||local(x,"summary","summaryEn")):state.lang==="fr"?(RECORDS_FR[x?.id]?.summary||local(x,"summary","summaryEn")):state.lang==="es"?(RECORDS_ES[x?.id]?.summary||local(x,"summary","summaryEn")):local(x,"summary","summaryEn");
  const catName=c=>local(c,"name","en");
  const topicTitle=x=>state.lang==="de"?(TAX_DE[x?.id]?.titleDe||x?.titleDe||local(x,"title","titleEn")):state.lang==="fr"?(TAX_FR[x?.id]?.titleFr||x?.titleFr||local(x,"title","titleEn")):state.lang==="es"?(TAX_ES[x?.id]?.titleEs||x?.titleEs||local(x,"title","titleEn")):local(x,"title","titleEn");
  const topicSummary=x=>state.lang==="de"?(TAX_DE[x?.id]?.summaryDe||x?.summaryDe||local(x,"summary","summaryEn")):state.lang==="fr"?(TAX_FR[x?.id]?.summaryFr||x?.summaryFr||local(x,"summary","summaryEn")):state.lang==="es"?(TAX_ES[x?.id]?.summaryEs||x?.summaryEs||local(x,"summary","summaryEn")):local(x,"summary","summaryEn");
  const categorySaved=id=>state.savedCategories.has(id), topicSaved=id=>state.savedTopics.has(id), recordSaved=id=>state.savedRecords.has(id);
  function norm(v){return String(v||"").toLocaleLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670]/g,"").replace(/[\u0300-\u036f]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[ـ]/g,"").replace(/[^\p{L}\p{N}\s_-]/gu," ").replace(/\s+/g," ").trim();}
  function readSavedSet(key,validator){try{const value=JSON.parse(localStorage.getItem(key)||"[]");return new Set(Array.isArray(value)?value.filter(validator):[]);}catch{return new Set();}}
  function loadSaved(){
    state.savedCategories=readSavedSet(CATEGORY_KEY,id=>Boolean(cat(id)));
    state.savedTopics=readSavedSet(TOPIC_KEY,id=>Boolean(topic(id)));
    state.savedRecords=readSavedSet(RECORD_KEY,id=>Boolean(record(id)));
    state.savedPhase4=readSavedSet(PHASE4_KEY,key=>{const [page,...rest]=String(key).split(":");return Boolean(phase4Entry(page,rest.join(":")));});
    state.savedDeviceSections=readSavedSet(DEVICE_KEY,id=>Boolean(deviceSection(id)));
  }
  function saveState(){try{localStorage.setItem(CATEGORY_KEY,JSON.stringify([...state.savedCategories]));localStorage.setItem(TOPIC_KEY,JSON.stringify([...state.savedTopics]));localStorage.setItem(RECORD_KEY,JSON.stringify([...state.savedRecords]));localStorage.setItem(PHASE4_KEY,JSON.stringify([...state.savedPhase4]));localStorage.setItem(DEVICE_KEY,JSON.stringify([...state.savedDeviceSections]));}catch{toast(L("التخزين المحلي غير متاح","Browser storage is unavailable","El almacenamiento del navegador no está disponible","Le stockage du navigateur est indisponible","Der Browserspeicher ist nicht verfügbar"));}updateSavedCount();}
  function updateSavedCount(){const node=$("#savedCount");if(node)node.textContent=String(state.savedCategories.size+state.savedTopics.size+state.savedRecords.size+state.savedPhase4.size+state.savedDeviceSections.size);}
  function toast(message){const region=$("#toastRegion");if(!region)return;const node=document.createElement("div");node.className="toast-message";node.textContent=message;region.append(node);setTimeout(()=>node.remove(),2800);}
  function translatePageShell(){const dictionary=I18N[state.lang]||I18N.ar;$$("[data-t]").forEach(node=>{const value=dictionary[node.dataset.t];if(typeof value==="string")node.textContent=value;});$$("[data-t-aria]").forEach(node=>{const value=dictionary[node.dataset.tAria];if(typeof value==="string")node.setAttribute("aria-label",value);});const menu=$("#mobileMenuButton");if(menu)menu.setAttribute("aria-label",dictionary.menuOpen);}
  function setLanguage(lang){if(!I18N[lang])return;state.lang=lang;const localeUrl=new URL(location.href);localeUrl.searchParams.set("lang",lang);history.replaceState({},"",localeUrl);try{localStorage.setItem(LANG_KEY,lang);}catch{}document.documentElement.lang=lang;document.documentElement.dir=I18N[lang].direction;document.body.classList.toggle("page-en",lang!=="ar");document.body.classList.toggle("page-es",lang==="es");document.body.classList.toggle("page-fr",lang==="fr");document.body.classList.toggle("page-de",lang==="de");const label=$("#languageLabel");if(label)label.textContent=I18N[lang].langName;$$("[data-lang]").forEach(b=>b.classList.toggle("selected",b.dataset.lang===lang));translatePageShell();updateSavedCount();renderCurrent();window.FUNCTIVO_UPDATE_SEO?.({lang:state.lang,title:document.title,description:$("meta[name=description]")?.content||""});}
  function setupHeader(){const langButton=$("#languageButton"),popover=$("#languagePopover"),menu=$("#mobileMenuButton");if(langButton&&popover){langButton.addEventListener("click",()=>{popover.hidden=!popover.hidden;langButton.setAttribute("aria-expanded",String(!popover.hidden));});popover.addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(!b)return;setLanguage(b.dataset.lang);popover.hidden=true;langButton.setAttribute("aria-expanded","false");});document.addEventListener("click",e=>{if(!e.target.closest(".language-menu-wrap")){popover.hidden=true;langButton.setAttribute("aria-expanded","false");}});}if(menu){const nav=$("#mainNavigation");menu.addEventListener("click",()=>{if(!nav)return;const open=!nav.classList.contains("is-open");nav.classList.toggle("is-open",open);menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",I18N[state.lang][open?"menuClose":"menuOpen"]);});nav?.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("is-open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label",I18N[state.lang].menuOpen);}});}document.addEventListener("keydown",e=>{if(e.key==="Escape"&&popover){popover.hidden=true;langButton?.setAttribute("aria-expanded","false");if(menu){menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label",I18N[state.lang].menuOpen);$("#mainNavigation")?.classList.remove("is-open");}}});}
  function setTitle(title,description,schemaType="WebPage"){document.title=`${title} | Functivo Knowledge Hub`;const meta=$("meta[name=description]");if(meta)meta.content=description.slice(0,155);const schema={"@context":"https://schema.org","@type":schemaType,"name":title,"description":description,"url":location.href,"inLanguage":state.lang};const schemaNode=$("#pageSchema");if(schemaNode)schemaNode.textContent=JSON.stringify(schema);window.FUNCTIVO_UPDATE_SEO?.({lang:state.lang,title:document.title,description:description.slice(0,155)});}
  function setBreadcrumbs(items){$("#breadcrumbs").innerHTML=items.map((it,i)=>`${i?'<span>›</span>':''}${it.href?`<a href="${esc(it.href)}">${esc(it.label)}</a>`:`<span>${esc(it.label)}</span>`}`).join("");const origin=(window.FUNCTIVO_SITE_CONFIG?.origin||location.origin||"").replace(/\/+$/,"");const list=items.map((it,i)=>{const raw=it.href||location.pathname+location.search;let itemUrl=raw;try{itemUrl=origin?new URL(raw,`${origin}/`).href:new URL(raw,location.href).href;}catch{}return {"@type":"ListItem","position":i+1,"name":String(it.label||""),"item":itemUrl};});let bc=$("#breadcrumbSchema");if(!bc){bc=document.createElement("script");bc.type="application/ld+json";bc.id="breadcrumbSchema";document.head.append(bc);}bc.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":list});}
  function hero({kicker,title,lead,mark,meta=[]}){return `<section class="page-hero"><div><div class="page-kicker">${esc(kicker)}</div><h1>${title}</h1><p class="page-lead">${esc(lead)}</p><div class="page-hero-meta">${meta.map(x=>`<span class="meta-pill">${esc(x)}</span>`).join("")}</div></div><div class="hero-mark" aria-hidden="true">${esc(mark||"F")}</div></section>`;}
  function actionButtons(kind,id,saved,title,description,directUrl=""){
    const saveLabel=L(saved?"إزالة من المحفوظات":"حفظ الصفحة",saved?"Remove saved":"Save page",saved?"Quitar de guardados":"Guardar página",saved?"Retirer des favoris":"Enregistrer la page",saved?"Aus Gespeicherten entfernen":"Seite speichern");
    const copyLabel=L("نسخ الرابط المباشر","Copy direct link","Copiar enlace directo","Copier le lien direct","Direktlink kopieren");
    const copyButton=kind==="record"&&directUrl?`<button class="action-button" type="button" data-copy-record-link="${esc(directUrl)}">⧉ ${copyLabel}</button>`:"";
    return `<div class="toolbar-actions"><button class="action-button${saved?' is-active':''}" type="button" data-toggle-save="${esc(kind)}:${esc(id)}" aria-pressed="${saved}">▣ ${saveLabel}</button><button class="action-button" type="button" data-share="${esc(title)}" data-description="${esc(description)}">↗ ${L("مشاركة","Share","Compartir","Partager","Teilen")}</button>${copyButton}</div>`;
  }
  function topicCard(x){const c=cat(x.category);return `<a class="topic-card" href="topic.html?id=${encodeURIComponent(x.id)}"><div><div class="topic-card-top"><span class="topic-type">${esc(typeLabel(x.type))}</span><span class="topic-card-icon">${esc(c?.icon||"⌕")}</span></div><h3>${esc(topicTitle(x))}</h3><p>${esc(topicSummary(x))}</p></div><div class="topic-card-bottom"><b>${esc(catName(c))}</b><span>${L("استكشف ←","Explore →","Explorar →","Explorer →","Entdecken →")}</span></div></a>`;}
  function typeLabel(type){const ar={definition:"تعريف ومفهوم",company:"شركة",brand:"علامة تجارية",device:"جهاز ومعدة",product:"منتج",driver:"تعريف ودعم",software:"برنامج وتطبيق",os:"نظام تشغيل", "os-update":"تحديث نظام تشغيل", technology:"تقنية",finance:"مال واقتصاد",science:"علوم",education:"تعليم",geography:"جغرافيا",industry:"صناعة",sports:"رياضة وترفيه"};const en={definition:"Definition",company:"Company",brand:"Brand",device:"Device",product:"Product",driver:"Driver & support",software:"Software",os:"Operating system", "os-update":"OS update", technology:"Technology",finance:"Finance",science:"Science",education:"Education",geography:"Geography",industry:"Industry",sports:"Sports"};const es={definition:"Definición y concepto",company:"Empresa",brand:"Marca",device:"Dispositivo",product:"Producto",driver:"Controlador y soporte",software:"Software y aplicación",os:"Sistema operativo","os-update":"Actualización del SO",technology:"Tecnología",finance:"Finanzas",science:"Ciencia",education:"Educación",geography:"Geografía",industry:"Industria",sports:"Deportes"};const fr={definition:"Définition et concept",company:"Entreprise",brand:"Marque",device:"Appareil",product:"Produit",driver:"Pilote et support",software:"Logiciel et application",os:"Système d’exploitation","os-update":"Mise à jour de l’OS",technology:"Technologie",finance:"Finance",science:"Science",education:"Éducation",geography:"Géographie",industry:"Industrie",sports:"Sports"};const de={definition:"Definition & Begriff",company:"Unternehmen",brand:"Marke",device:"Gerät",product:"Produkt",driver:"Treiber & Support",software:"Software & Anwendung",os:"Betriebssystem","os-update":"Betriebssystem-Update",technology:"Technologie",finance:"Finanzen",science:"Wissenschaft",education:"Bildung",geography:"Geografie",industry:"Industrie",sports:"Sport"};return (state.lang==="de"?de:state.lang==="fr"?fr:state.lang==="es"?es:state.lang==="en"?en:ar)[type]||type;}
  function phase4CategoryShortcut(id){
    const map={software:["software.html","phase4SoftwareTitle","phase4SoftwareText"],drivers:["drivers.html","phase4DriversTitle","phase4DriversText"],"operating-systems":["operating-systems.html","phase4OsTitle","phase4OsText"]};
    const item=map[id];if(!item)return "";
    return `<section class="phase4-category-cta"><div><div class="section-kicker">${L("المرحلة الرابعة · أدلة المصادر الرسمية","PHASE 04 · OFFICIAL CATALOGS","FASE 04 · CATÁLOGOS OFICIALES","PHASE 04 · ANNUAIRES OFFICIELS","PHASE 04 · OFFIZIELLE VERZEICHNISSE")}</div><h2>${esc(t(item[1]))}</h2><p>${esc(t(item[2]))}</p></div><a class="action-button primary" href="${item[0]}">${L("فتح الدليل","Open directory","Abrir directorio","Ouvrir l’annuaire","Verzeichnis öffnen")} ↗</a></section>`;
  }
  function renderCategory(id){const c=cat(id);if(!c){renderNotFound();return;}const records=TOPICS.filter(x=>x.category===id);const name=catName(c),desc=local(c,"description","descriptionEn"),topicsByGroup=new Map();records.forEach(x=>{if(!topicsByGroup.has(x.group))topicsByGroup.set(x.group,[]);topicsByGroup.get(x.group).push(x);});const groups=[...topicsByGroup.entries()];
    setTitle(name,desc,"CollectionPage");setBreadcrumbs([{label:L("الرئيسية","Home","Inicio","Accueil","Startseite"),href:"index.html"},{label:L("المجالات المعرفية","Knowledge fields","Áreas de conocimiento","Domaines de connaissance","Wissensbereiche"),href:"index.html#knowledge-sections"},{label:name}]);
    $("#pageContent").innerHTML=hero({kicker:`${c.number} / 13 · ${state.lang==="de"?(c.de||c.en):state.lang==="fr"?(c.fr||c.en):state.lang==="es"?(c.es||c.en):c.en}`,title:esc(name),lead:desc,mark:c.icon,meta:[`${records.length} ${L("موضوعات","topics","temas","sujets","Themen")}`,L("مجال معرفي","Knowledge field","Área de conocimiento","Domaine de connaissance","Wissensbereich")]})+
      `<div class="page-toolbar"><div class="toolbar-copy"><strong>${L("استكشف هذا المجال","Explore this field","Explora esta área","Explorer ce domaine","Dieses Fachgebiet erkunden")}</strong><span>${L("تصفّح الموضوعات مرتبة حسب التخصص","Browse topics grouped by subject","Explora temas agrupados por especialidad","Parcourez les sujets regroupés par spécialité","Durchsuchen Sie Themen nach Fachgebiet gruppiert")}</span></div>${actionButtons("category",id,categorySaved(id),name,desc)}</div>
      <div class="category-intro-grid"><section class="info-panel"><h2>${L("عن هذا المجال","About this field","Sobre esta área","À propos de ce domaine","Über dieses Fachgebiet")}</h2><p>${esc(local(c,"detail","detailEn"))}</p></section><section class="info-panel"><h2>${L("الموضوعات التي يشملها","Included subjects","Temas incluidos","Sujets inclus","Enthaltene Themen")}</h2><div class="tag-list">${(local(c,"topics","topicsEn")||[]).map(x=>`<span>${esc(x)}</span>`).join("")}</div></section></div>
      <div class="page-toolbar"><div class="toolbar-copy"><strong>${L("تصفح الموضوعات","Browse topics","Explorar temas","Parcourir les sujets","Themen durchsuchen")}</strong><span>${L("اختر موضوعًا لفتح صفحة المعرفة الخاصة به","Select a topic to open its knowledge page","Selecciona un tema para abrir su página de conocimiento","Sélectionnez un sujet pour ouvrir sa page","Wählen Sie ein Thema, um seine Wissensseite zu öffnen")}</span></div><a class="action-button" href="search.html?category=${encodeURIComponent(id)}">${L("تصفية هذا المجال","Filter this field","Filtrar esta área","Filtrer ce domaine","Dieses Fachgebiet filtern")} ↗</a></div>
      <div class="topic-groups">${groups.map(([group,list])=>`<section class="topic-group"><div class="group-heading"><h2>${esc(state.lang==="de"?(TAX_DE[list[0].id]?.groupDe||list[0].groupDe||list[0].groupEn):state.lang==="fr"?(TAX_FR[list[0].id]?.groupFr||list[0].groupFr||list[0].groupEn):state.lang==="es"?(TAX_ES[list[0].id]?.groupEs||list[0].groupEs||list[0].groupEn):state.lang==="en"?list[0].groupEn:group)}</h2><span>${list.length} ${L("موضوعات","topics","temas","sujets","Themen")}</span></div><div class="topic-grid">${list.map(topicCard).join("")}</div></section>`).join("")}</div>
      ${entitySection(id)}
      ${phase4CategoryShortcut(id)}
      <section class="closing-cta" style="margin-top:44px;margin-bottom:0"><div class="closing-content"><div class="section-kicker">${L("تعمّق أكثر","Go deeper","Profundiza más","Aller plus loin","Tiefer einsteigen")}</div><h2>${L("اعثر على موضوع محدد عبر البحث المتقدم","Find a precise answer through search","Encuentra una respuesta precisa con la búsqueda","Trouvez une réponse précise grâce à la recherche","Finden Sie präzise Antworten mit der erweiterten Suche")}</h2><p>${L("ابحث داخل الموضوعات المفهرسة، وصفِّ النتائج حسب المجال أو نوع المحتوى.","Search across indexed topics and filter by field or content type.","Busca en los temas indexados y filtra por área o tipo de contenido.","Recherchez parmi les sujets indexés et filtrez par domaine ou type de contenu.","Durchsuchen Sie indexierte Themen und filtern Sie nach Fachgebiet oder Inhaltsart.")}</p></div><a class="closing-button" href="search.html?category=${encodeURIComponent(id)}">${L("البحث المتقدم","Advanced search","Búsqueda avanzada","Recherche avancée","Erweiterte Suche")} ↗</a></section>`;
  }
  function renderTopic(id){
    const x=topic(id);if(!x){renderNotFound();return;}
    const c=cat(x.category),title=topicTitle(x),summary=topicSummary(x),currentTags=new Set((x.tags||[]).map(norm)),related=TOPICS.filter(t=>t.id!==x.id).map(t=>({topic:t,score:(t.tags||[]).reduce((sum,tag)=>sum+(currentTags.has(norm(tag))?1:0),0)+(t.category===x.category?2:0)+(t.group===x.group?1:0)})).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||topicTitle(a.topic).localeCompare(topicTitle(b.topic),state.lang)).slice(0,3).map(item=>item.topic),detail=TOPIC_DETAILS[id];
    setTitle(title,summary);
    setBreadcrumbs([{label:L("الرئيسية","Home","Inicio","Accueil","Startseite"),href:"index.html"},{label:catName(c),href:`category.html?id=${encodeURIComponent(c.id)}`},{label:title}]);
    const overview=state.lang==="de"?(TAX_DE[id]?.contentDe||x.contentDe||detail?.overviewEn||local(x,"content","contentEn")):state.lang==="fr"?(TAX_FR[id]?.contentFr||x.contentFr||detail?.overviewEn||local(x,"content","contentEn")):state.lang==="es"?(TAX_ES[id]?.contentEs||x.contentEs||detail?.overviewEn||local(x,"content","contentEn")):(detail?(state.lang==="en"?detail.overviewEn:detail.overviewAr):local(x,"content","contentEn"));
    const points=state.lang==="de"?(detail?.pointsDe||[]):state.lang==="fr"?(detail?.pointsFr||[]):state.lang==="es"?(detail?.pointsEs||[]):detail?(state.lang==="en"?detail.pointsEn:detail.pointsAr):[];
    const uses=state.lang==="de"?(detail?.usesDe||[]):state.lang==="fr"?(detail?.usesFr||[]):state.lang==="es"?(detail?.usesEs||[]):detail?(state.lang==="en"?detail.usesEn:detail.usesAr):[];
    const note=state.lang==="de"?(detail?.noteDe||"Dies ist ein einführender Bildungsüberblick. Prüfen Sie für aktuelle oder fachliche Entscheidungen offizielle Referenzen."):state.lang==="fr"?(detail?.noteFr||"Il s’agit d’une présentation pédagogique introductive. Consultez des références officielles pour toute décision actuelle ou spécialisée."):state.lang==="es"?(detail?.noteEs||"Esta es una visión educativa introductoria. Consulta referencias oficiales para decisiones actuales o especializadas."):(detail?(state.lang==="en"?detail.noteEn:detail.noteAr):L("هذا عرض تعليمي تمهيدي. راجع المراجع الرسمية عند الحاجة إلى قرار متخصص أو معلومة حديثة.","This is an introductory educational overview. Check authoritative references for current or specialist decisions.","Esta es una visión educativa introductoria. Consulta referencias oficiales para decisiones actuales o especializadas.","Il s’agit d’une présentation pédagogique introductive. Consultez des références officielles pour toute décision actuelle ou spécialisée.","Dies ist ein einführender Bildungsüberblick. Prüfen Sie für aktuelle oder fachliche Entscheidungen offizielle Referenzen."));
    const labels=state.lang==="de"?{definition:"Was bedeutet",scope:"Zentrale Dimensionen",use:"Wo ist es nützlich?",terms:"Verwandte Begriffe",note:"Wichtiger Kontext",overview:"Vertiefter Themenüberblick"}:state.lang==="fr"?{definition:"Que signifie",scope:"Dimensions principales",use:"Où est-ce utile ?",terms:"Termes associés",note:"Contexte important",overview:"Présentation approfondie du sujet"}:state.lang==="es"?{definition:"¿Qué significa",scope:"Dimensiones principales",use:"¿Dónde resulta útil?",terms:"Términos relacionados",note:"Contexto importante",overview:"Descripción ampliada del tema"}:state.lang==="en"?{definition:"What does this topic mean?",scope:"Core dimensions",use:"Where is it useful?",terms:"Related terms",note:"Important context",overview:"Expanded topic overview"}:{definition:"ما المقصود بـ",scope:"المحاور الأساسية للموضوع",use:"أين تظهر أهميته وتطبيقاته؟",terms:"مصطلحات مرتبطة",note:"نقاط مهمة ينبغي الانتباه إليها",overview:"شرح موسّع للموضوع"};
    const topicPoints=points.length?`<section class="topic-deep-section"><div class="topic-section-heading"><span class="section-kicker">${L("أهم الجوانب","KEY DIMENSIONS","DIMENSIONES CLAVE","DIMENSIONS CLÉS","KERNASPEKTE")}</span><h3>${labels.scope}</h3></div><div class="topic-detail-grid">${points.map((point,i)=>`<div class="topic-detail-card"><span class="topic-detail-number">0${i+1}</span><p>${rich(point)}</p></div>`).join("")}</div></section>`:"";
    const topicUses=uses.length?`<section class="topic-deep-section topic-use-section"><div class="topic-section-heading"><span class="section-kicker">${L("في الواقع العملي","PRACTICAL CONTEXT","CONTEXTO PRÁCTICO","CONTEXTE PRATIQUE","PRAXISKONTEXT")}</span><h3>${labels.use}</h3></div><ul class="topic-use-list">${uses.map(use=>`<li>${esc(use)}</li>`).join("")}</ul></section>`:"";
    const topicTerms=(x.tags||[]).map(tag=>`<span>${esc(tag)}</span>`).join("");
    const sourceLine=L("هذه الصفحة تقدم شرحًا عامًا منظمًا. ينبغي إرفاق مراجع خاصة بالموضوع وتواريخ تحقق للادعاءات التي يمكن أن تتغير.","This page provides a structured general explanation. Topic-specific citations and dated source checks should accompany claims that can change.","Esta página ofrece una explicación general estructurada. Las afirmaciones sujetas a cambios deben acompañarse de citas específicas y fechas de verificación.","Cette page propose une explication générale structurée. Les affirmations évolutives doivent être accompagnées de références précises et de dates de vérification.","Diese Seite bietet eine strukturierte allgemeine Erklärung. Veränderliche Aussagen sollten mit themenspezifischen Quellen und Prüfdaten belegt werden.");
    const noteHeading=L("ما الذي ينبغي الانتباه إليه؟","What should you keep in mind?","¿Qué debes tener en cuenta?","Que faut-il garder à l’esprit ?","Was sollten Sie beachten?");
    const readingGuide=L("يحوّل هذا القسم التعريف المختصر إلى شرح أوسع، ويعرض الجوانب الرئيسية للموضوع وأهم تطبيقاته والحدود التي ينبغي مراعاتها عند فهمه أو استخدام معلوماته.","This section expands the short definition into a practical explanation, highlighting the topic’s main dimensions, uses and boundaries.","Esta sección amplía la definición breve en una explicación práctica, destacando las dimensiones principales, los usos y los límites del tema.","Cette section développe la définition concise en une explication pratique présentant les dimensions clés, les usages et les limites du sujet.","Dieser Abschnitt erweitert die Kurzdefinition zu einer praxisnahen Erklärung mit den wichtigsten Dimensionen, Anwendungen und Grenzen des Themas.");
    $("#pageContent").innerHTML=hero({kicker:`${typeLabel(x.type)} · ${state.lang==="de"?(c.de||c.en):state.lang==="fr"?(c.fr||c.en):state.lang==="es"?(c.es||c.en):c.en}`,title:esc(title),lead:summary,mark:c.icon,meta:[catName(c),L("موضوع معرفي","Knowledge topic","Tema de conocimiento","Sujet de connaissance","Wissensthema")]})+
      `<div class="page-toolbar"><div class="toolbar-copy"><strong>${L("نظرة عامة على الموضوع","Topic overview","Resumen del tema","Aperçu du sujet","Themenübersicht")}</strong><span>${L("شرح مفصل ومحاور أساسية وتطبيقات عملية","A detailed explanation, key dimensions and practical context","Explicación detallada, dimensiones clave y contexto práctico","Explication détaillée, dimensions clés et contexte pratique","Ausführliche Erklärung, Kernaspekte und Praxiskontext")}</span></div>${actionButtons("topic",id,topicSaved(id),title,summary)}</div>
      <div class="topic-layout"><article class="article-panel topic-article-panel">
        <section class="topic-overview-block"><span class="section-kicker">${labels.overview}</span><h2>${labels.definition} ${esc(title)}${state.lang==="ar"?"؟":state.lang==="fr"?" ?":"?"}</h2><p class="topic-intro-copy">${esc(summary)}</p><p class="topic-overview-long">${rich(overview)}</p><p class="topic-reading-guide">${readingGuide}</p></section>
        ${topicPoints}${topicUses}
        <section class="topic-caution-block"><h3>${noteHeading}</h3><p>${esc(note)}</p></section>
        <section class="topic-tags-block"><h3>${labels.terms}</h3><div class="tag-list">${topicTerms}</div></section>
        <div class="article-note"><strong>${L("ملاحظة حول المحتوى والتحقق","Content and verification note","Nota de contenido y verificación","Note sur le contenu et la vérification","Hinweis zu Inhalt und Prüfung")}</strong><p>${sourceLine}</p></div>
      </article>
      <aside class="article-sidebar"><section class="sidebar-panel"><h3>${L("تفاصيل الموضوع","Topic details","Detalles del tema","Détails du sujet","Themendetails")}</h3><div class="tag-list"><span>${esc(typeLabel(x.type))}</span><span>${esc(catName(c))}</span></div><a class="related-link" href="category.html?id=${encodeURIComponent(c.id)}">${L("الانتقال إلى صفحة المجال","Open field page","Abrir página del área","Ouvrir la page du domaine","Fachgebietsseite öffnen")} ↗</a></section><section class="sidebar-panel"><h3>${L("موضوعات مرتبطة","Related topics","Temas relacionados","Sujets associés","Verwandte Themen")}</h3><div class="related-links">${related.map(r=>`<a class="related-link" href="topic.html?id=${encodeURIComponent(r.id)}"><span>${esc(topicTitle(r))}</span><span>↗</span></a>`).join("")}</div></section><section class="sidebar-panel"><h3>${L("استكشف المزيد","Explore further","Explorar más","Explorer davantage","Weiter erkunden")}</h3><p class="source-disclaimer">${L("استخدم البحث لاكتشاف موضوعات أخرى عبر جميع المجالات المعرفية.","Use search to discover other subjects across all knowledge fields.","Usa la búsqueda para descubrir otros temas en todas las áreas de conocimiento.","Utilisez la recherche pour découvrir d’autres sujets dans tous les domaines.","Nutzen Sie die Suche, um weitere Themen aus allen Wissensbereichen zu entdecken.")}</p><a class="action-button" href="search.html">${L("ابحث في الموسوعة","Search the hub","Buscar en el portal","Rechercher dans le centre","Wissenshub durchsuchen")} ↗</a></section></aside></div>`;
  }
  const recordKinds=["definition","company","brand","device","product"];
  function recordHref(x){return `record.html?type=${encodeURIComponent(x.type)}&id=${encodeURIComponent(x.slug||x.id)}&lang=${encodeURIComponent(state.lang)}`;}
  function photoFreshnessLabel(image){
    const status=image?.freshnessStatus;
    const labels={
      "within-2024-2026-window":L("ضمن نافذة الحداثة 2024–2026","Within preferred 2024–2026 window","Dentro de la ventana 2024–2026","Dans la période 2024–2026","Im Zeitraum 2024–2026"),
      "historical-example":L("مثال تاريخي — ليس عتادًا حديثًا","Historical example — not current hardware","Ejemplo histórico — no es hardware actual","Exemple historique — matériel ancien","Historisches Beispiel — keine aktuelle Hardware"),
      "refresh-recommended":L("صورة أقدم — يُوصى بتحديثها","Older photo — refresh recommended","Foto antigua — se recomienda actualizarla","Photo ancienne — mise à jour recommandée","Älteres Foto — Aktualisierung empfohlen")
    };
    if(image?.kind==="official-product-image") return L("صورة منتج رسمية من HP؛ تاريخ التصوير غير منشور","Official HP product image; capture date not published","Imagen oficial del producto de HP; fecha de captura no publicada","Image officielle du produit HP ; date de prise de vue non publiée","Offizielles HP-Produktbild; Aufnahmedatum nicht veröffentlicht");
    return labels[status]||L("تاريخ الصورة يحتاج مراجعة","Date/freshness review required","Fecha y actualidad por revisar","Date et actualité à vérifier","Datum und Aktualität prüfen");
  }
  function photoDateBasisLabel(image){
    return image?.photoDateBasis==="source-reported-capture-date"
      ?L("تاريخ الالتقاط في بيانات الصورة","Capture date in image metadata","Fecha de captura en los metadatos de la imagen","Date de prise de vue dans les métadonnées","Aufnahmedatum in den Bildmetadaten")
      :L("التاريخ المذكور في صفحة الملف بالمصدر","Date stated on the source file page","Fecha indicada en la página del archivo fuente","Date indiquée sur la page source du fichier","Auf der Quelldateiseite angegebenes Datum");
  }
  function recordPublicImage(x){
    const image=x?.image;
    if(!image||image.kind!=="photograph"||image.generated!==false)return null;
    const allowed=["cc0","public-domain","explicit-permission"].includes(image.reusePermissionType);
    const evidence=typeof image.licenseEvidenceUrl==="string"&&/^https:\/\//i.test(image.licenseEvidenceUrl);
    return allowed&&evidence&&image.publicDisplayAllowed===true?image:null;
  }
  function recordImageReference(x){
    if(x?.imageReference)return x.imageReference;
    const image=x?.image;
    if(image?.sourceUrl)return {url:image.sourceUrl,imageUrl:image.displayUrl||image.originalUrl,label:L("مرجع الصورة الخارجي","External image reference","Referencia externa de la imagen","Référence externe de l’image","Externer Bildverweis"),labelEn:"External image reference",labelEs:"Referencia externa de la imagen",labelFr:"Référence externe de l’image",labelDe:"Externer Bildverweis",embedded:false};
    return null;
  }
  function responsiveImageAttributes(assetPath,sizes){const entry=window.FUNCTIVO_IMAGE_VARIANTS?.[assetPath];if(!entry||!Array.isArray(entry.variants)||!entry.variants.length)return "";const candidates=[...entry.variants,{path:assetPath,width:entry.sourceWidth}].filter(item=>item&&item.path&&Number(item.width)>0).sort((a,b)=>Number(a.width)-Number(b.width));const unique=[...new Map(candidates.map(item=>[Number(item.width),item])).values()];if(!unique.length)return "";const srcset=unique.map(item=>`${esc(item.path)} ${Number(item.width)}w`).join(", ");return ` srcset="${srcset}" sizes="${esc(sizes)}"`;}
  function visualThemeKey(x){
    const allowed=new Set(["definitions","science","devices","companies","technology","finance","education","geography","industry","sports"]);
    if(allowed.has(x?.category))return x.category;
    if(x?.type==="company"||x?.type==="brand")return "companies";
    if(x?.type==="device"||x?.type==="product")return "devices";
    return "definitions";
  }
  function visualSvgIcon(key){
    const icons={
      // Custom geometric brand / company emblems (copyright-safe linework monograms)
      'brand-apple':'<path d="M12 7.2c-2.6 0-4.6 2.1-4.6 5.2 0 3.5 1.8 6.6 3.5 6.6.6 0 .9-.3 1.1-.3s.5.3 1.1.3c1.7 0 3.5-3.1 3.5-6.6 0-3.1-2-5.2-4.6-5.2Z"/><path d="M12.4 7.1c.2-1.8 1.4-3.1 3.1-3.3-.2 1.8-1.4 3.1-3.1 3.3Z"/>',
      'brand-hp':'<circle cx="12" cy="12" r="9"/><path d="M9.1 7.2 7 16.8M8.3 11.4h2.5l-.8 3.6M13.5 9.8 11.9 17.6M13.1 11.6h2.4a1.6 1.6 0 0 1-.3 3.2h-2.1"/>',
      'brand-canon':'<path d="M18.4 7.6A7.6 7.6 0 1 0 18.4 16.4"/><circle cx="12.5" cy="12" r="2.2"/><path d="M16.5 9.5 19 7"/>',
      'brand-microsoft':'<rect x="4" y="4" width="6.8" height="6.8" rx="1.2"/><rect x="13.2" y="4" width="6.8" height="6.8" rx="1.2"/><rect x="4" y="13.2" width="6.8" height="6.8" rx="1.2"/><rect x="13.2" y="13.2" width="6.8" height="6.8" rx="1.2"/>',
      'brand-samsung':'<ellipse cx="12" cy="12" rx="9.5" ry="5.6" transform="rotate(-14 12 12)"/><path d="M14.3 9.7c-.5-.6-1.4-.9-2.4-.9-1.3 0-2.2.6-2.2 1.5 0 2.1 4.8 1.1 4.8 3.5 0 1-1 1.7-2.4 1.7-1.1 0-2-.4-2.6-1.1"/>',
      'brand-intel':'<rect x="4" y="6.5" width="16" height="11" rx="2.5"/><path d="M10.5 10.5v4.5M13.2 15v-2.7a1.5 1.5 0 0 1 3 0V15"/><circle cx="10.5" cy="8.5" r=".7" fill="currentColor"/>',
      'brand-amd':'<path d="M6.5 6.5h11v11"/><path d="M17.5 6.5 13 11v6.5H6.5V11L11 6.5"/>',
      'brand-nvidia':'<path d="M3.5 12s3.5-6 8.5-6 8.5 6 8.5 6-3.5 6-8.5 6-8.5-6-8.5-6Z"/><circle cx="12" cy="12" r="2.8"/><path d="M9 12a3 3 0 0 1 5.2-2"/>',
      'brand-dell':'<circle cx="12" cy="12" r="9"/><path d="M8.8 8.3h2.4a3.7 3.7 0 0 1 0 7.4H8.8V8.3Z"/><path d="m14.8 10.2 2.4 3.6"/>',
      'brand-lenovo':'<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 9.8v4.4h3.2M13.2 12a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 0 0-3.6 0Z"/>',
      'brand-epson':'<rect x="4.5" y="4.5" width="15" height="15" rx="3"/><path d="M9 8.5h6M9 12h5M9 15.5h6M9 8.5v7"/>',
      'brand-brother':'<rect x="4.5" y="4.5" width="15" height="15" rx="3"/><path d="M9 8h3.4a2 2 0 0 1 0 4H9m0 0h3.9a2 2 0 0 1 0 4H9V8Z"/>',
      // Topic-specific scientific, medical, economic, legal, and technical icons
      heartbeat:'<path d="M12 20.5s-7.5-4.8-7.5-10.2A4.3 4.3 0 0 1 12 7.5a4.3 4.3 0 0 1 7.5 2.8c0 5.4-7.5 10.2-7.5 10.2Z"/><path d="M6.8 12.5h2.4l1.3-2.6 2 4.6 1.2-2h3.3"/>',
      dna:'<path d="M7 3c0 4.5 10 4.5 10 9s-10 4.5-10 9M17 3c0 4.5-10 4.5-10 9s10 4.5 10 9"/><path d="M8.5 7h7M8.5 17h7M10 10.5h4M10 13.5h4"/>',
      molecule:'<polygon points="12 4 19 8 19 16 12 20 5 16 5 8 12 4"/><line x1="12" y1="6.8" x2="16.4" y2="9.3"/><line x1="7.6" y1="9.3" x2="7.6" y2="14.7"/><line x1="12" y1="17.2" x2="16.4" y2="14.7"/>',
      atom:'<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-60 12 12)"/>',
      science:'<path d="M9 3h6M10 3v5.5L5.2 17a3 3 0 0 0 2.6 4.5h8.4A3 3 0 0 0 18.8 17L14 8.5V3"/><path d="M7.5 15h9"/>',
      bank:'<path d="m3 9 9-5 9 5H3ZM5 20h14M6 12v5M10 12v5M14 12v5M18 12v5"/>',
      'trending-up':'<path d="M4 19h16"/><path d="m4.5 15.5 4.8-4.8 3.7 3.7L19.5 7.5"/><path d="M15.2 7.5h4.3v4.3"/>',
      scale:'<path d="M12 4v16M8 20h8M5 8h14"/><path d="m5 8-2.5 5.5a3 3 0 0 0 5 0L5 8ZM19 8l-2.5 5.5a3 3 0 0 0 5 0L19 8Z"/>',
      cloud:'<path d="M6.8 18.5h10.7a4.2 4.2 0 0 0 .4-8.4A5.5 5.5 0 0 0 7.2 8.7a3.8 3.8 0 0 0-.4 9.8Z"/>',
      wifi:'<path d="M2.5 9.2a14 14 0 0 1 19 0M6 12.8a9.2 9.2 0 0 1 12 0M9.4 16.2a4.4 4.4 0 0 1 5.2 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor"/>',
      devices:'<rect x="4" y="4" width="16" height="11" rx="2"/><path d="M8 20h8M12 15v5"/>',
      device:'<rect x="4" y="4" width="16" height="11" rx="2"/><path d="M8 20h8M12 15v5"/>',
      product:'<path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
      companies:'<path d="M4 21V6l8-3 8 3v15"/><path d="M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4"/>',
      company:'<path d="M4 21V6l8-3 8 3v15"/><path d="M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4"/>',
      brand:'<path d="M12 3l2.6 5.3L20.5 9l-4.2 4.1 1 5.9L12 16.2 6.7 19l1-5.9L3.5 9l5.9-.7L12 3Z"/>',
      technology:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
      definitions:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
      finance:'<path d="M4 19h16M7 16v-4M12 16V8M17 16v-6"/><path d="m6 10 5-4 4 3 4-4"/>',
      education:'<path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>',
      geography:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/>',
      industry:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
      sports:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
      shield:'<path d="M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
      wave:'<path d="M2 12c2.2-5 4.3-5 6.5 0s4.3 5 6.5 0 4.3-5 7-1"/>',
      bolt:'<path d="M13 2 5 13h6l-1 9 9-12h-6l0-8Z"/>',
      network:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.4 7 6.6 15.8M13.6 7l3.8 8.8M7.5 18h9"/>',
      database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
      camera:'<path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z"/><circle cx="12" cy="13" r="3.5"/>',
      printer:'<path d="M7 9V4h10v5M6 17H4a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2"/><rect x="7" y="14" width="10" height="6" rx="1"/>',
      laptop:'<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/>',
      code:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
      os:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
      sigma:'<path d="M18 5H6l6 7-6 7h12"/>'
    };
    const body=icons[key]||icons.definitions;
    return `<svg class="fkh-visual-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }
  function visualIconKeyForRecord(x){
    const id=String(x?.id||"").toLowerCase();
    const raw=String(x?.icon||"").trim().toLowerCase();
    const category=String(x?.category||"").toLowerCase();
    const topicText=Array.isArray(x?.tags)?x.tags.join(" ").toLowerCase():"";
    // 1. Exact custom emblems for all 19 companies & brands
    const exactBrandEmblems={
      "apple-inc":"brand-apple","brand-apple":"brand-apple",
      "hp-inc":"brand-hp","brand-hp":"brand-hp",
      "brand-hp-laserjet":"printer",
      "canon-inc":"brand-canon","brand-canon":"brand-canon",
      "microsoft-corporation":"brand-microsoft","brand-microsoft":"brand-microsoft",
      "samsung-electronics":"brand-samsung",
      "intel-corporation":"brand-intel","brand-intel":"brand-intel",
      "advanced-micro-devices":"brand-amd","brand-amd":"brand-amd",
      "nvidia-corporation":"brand-nvidia",
      "dell-technologies":"brand-dell",
      "lenovo-group":"brand-lenovo",
      "seiko-epson-corporation":"brand-epson",
      "brother-industries":"brand-brother"
    };
    if(exactBrandEmblems[id])return exactBrandEmblems[id];
    // 2. Hardware / device / product specific icons
    if(/laserjet|printer|ecotank|hl-l|ads-1300|scanner/.test(id))return "printer";
    if(/eos-|camera|lens/.test(id))return "camera";
    if(/macbook|laptop|notebook|thinkpad|surface-laptop|zenbook|elitebook/.test(id))return "laptop";
    if(/ryzen|m4-chip|apple-m\d|core-i\d|core-ultra|snapdragon|central-processing-unit|graphics-processing-unit|\bcpu\b|\bgpu\b|motherboard|chipset|bios-firmware|uefi|pcie|\busb\b|thunderbolt|instruction-pipeline|instructions-per-cycle|out-of-order-execution|branch-prediction|processor/.test(id))return "technology";
    if(/ssd|nvme|hard-disk-drive|solid-state-drive|random-access-memory|990-pro|t7-shield|memory|storage|database/.test(id))return "database";
    if(/wi-fi|wifi|bluetooth/.test(id))return "wifi";
    if(/router|rt-ax|ethernet|dns|http-protocol|https-protocol|ip-address|virtual-private-network|\bvpn\b|network/.test(id))return "network";
    // 3. Finance & macroeconomics (strict ID / category check — never matches chemical-bond)
    if(/stock-equity|financial-bond|supply-and-demand/.test(id))return "trending-up";
    if(category==="finance"||/inflation-price-level|gross-domestic-product|interest-rate|monetary-policy|fiscal-policy/.test(id))return "bank";
    // 4. Health & medicine (strict — never matches galvanic-cell / electrolytic-cell)
    if(/\b(dna|rna|genome|genetics|chromosome)\b/.test(id)||/\b(dna|rna|genetics)\b/.test(topicText))return "dna";
    if(/^who-health-|anti-doping|wada|health-literacy|health-promotion|cardiology|epidemiology|vaccine|antibiotic|clinical-trial|anatomy/.test(id))return "heartbeat";
    // 5. Security & privacy
    if(/cybersecurity|data-privacy|owasp|zero-trust|firewall|encrypt|security/.test(id))return "shield";
    // 6. Law, trade rules, governance, compliance (never matches physics/chemistry laws or operating-system)
    if(/incoterms|ifab-laws|olympic-charter|fiba-official|esrb-|pegi-|copyright|patent|trademark|gdpr|compliance|anti-trust|\bcharter\b|\btrade-rules\b|\brating-system\b/.test(id))return "scale";
    // 7. Cloud computing & virtualization
    if(/cloud-computing|virtualization|serverless|kubernetes|docker/.test(id))return "cloud";
    // 8. Programming, algorithms, APIs & operating systems
    if(/^javascript-language$|^typescript-language$|^python-language$|programming-language|algorithm|application-programming-interface|compiler|\bapi\b/.test(id))return "code";
    if(/^operating-system$|^file-system$|^kernel$/.test(id))return "os";
    // 9. Physics: electricity, energy, thermodynamics, power
    if(/ohms-law|electric-|electrical-|voltage|capacitance|inductance|circuit|resistor|capacitor|faraday|kirchhoff|coulomb|ampere|magnet|thermodynamics|enthalpy|entropy|energy-physics|power-physics|work-physics|battery/.test(id))return "bolt";
    // 10. Physics: waves, optics, frequency, light
    if(/wave|wavelength|frequency|optic|photon|spectrum|light|sound|acoustic|diffraction|refraction|interference|laser|doppler/.test(id))return "wave";
    // 11. Chemistry: atomic & periodic vs molecular & reactions
    if(/atom|atomic-|electron|proton|neutron|isotope|ionization|orbital|nucleus|periodic-|-element$|\belement\b/.test(id))return "atom";
    if(/compound|molecule|molecular|chemical-|reaction|acid|base|buffer|salt|equilibrium|solubility|titration|oxidation|reduction|redox|cataly|polymer|alkane|alkene|alkyne|ester|amide|benzene|isomer|bond|molar|stoichiometr|gas-law|boyles-law|charles-law|gay-lussac|ideal-gas|hess-law|^ph-|electrochem|galvanic|electrolytic|electrode|avogadro|henry-s|arrhenius|bronsted|lewis-/.test(id))return "molecule";
    // 12. Math, statistics & units
    if(/algebra|equation|function|logarithm|proportion|percentage|matrix|sigma|mean|median|variance|deviation|probability|correlation|regression|si-system|international-system-of-units|measurement-uncertainty/.test(id))return "sigma";
    // 13. Fallback keyword & type/category checks
    const wordToIcon={
      atom:"atom",molecule:"molecule",chemistry:"molecule",flask:"science",
      wave:"wave",waves:"wave",optics:"wave",bolt:"bolt",electric:"bolt",electricity:"bolt",
      shield:"shield",security:"shield",cybersecurity:"shield",cpu:"technology",chip:"technology",
      globe:"geography",earth:"geography",map:"geography",gear:"industry",industry:"industry",
      trophy:"sports",sport:"sports",sports:"sports",book:"education",education:"education",
      chart:"trending-up",finance:"bank",device:"devices",laptop:"laptop",printer:"printer",
      camera:"camera",company:"companies",brand:"brand",product:"product",
      nvme:"database",ssd:"database",cache:"database",ram:"database",
      "wi-fi":"wifi",wifi:"wifi",cloud:"cloud"
    };
    if(wordToIcon[raw])return wordToIcon[raw];
    if(x?.type==="company")return "company";
    if(x?.type==="brand")return "brand";
    if(x?.type==="product")return "product";
    if(x?.type==="device")return "devices";
    if(category==="science")return "molecule";
    return visualThemeKey(x);
  }
  function unifiedVisualMark(x){
    return `<span class="record-icon-box" aria-hidden="true">${visualSvgIcon(visualIconKeyForRecord(x))}</span>`;
  }
  function visualBadgeLabel(x){
    const typeText=typeLabel(x?.type);
    const catObj=cat(x?.category);
    const catText=catObj?catName(catObj):"";
    return {typeText,catText};
  }
  function recordPhotoCard(x){
    const theme=visualThemeKey(x);
    const {typeText,catText}=visualBadgeLabel(x);
    const aria=local(x,"imageAlt","imageAltEn")||`${recordTitle(x)} — ${typeText}`;
    const subLabel=catText&&catText!==typeText?catText:L("مرجع معرفي موثق","Verified reference","Referencia verificada","Référence vérifiée","Verifizierte Referenz");
    return `<div class="record-card-visual record-concept-card fkh-unified-visual fkh-theme-${theme}" role="img" aria-label="${esc(aria)}"><span class="record-concept-badge">${esc(typeText)}</span><span class="record-visual-emblem">${unifiedVisualMark(x)}</span><small class="record-visual-sublabel">${esc(subLabel)}</small></div>`;
  }
  function recordPhotoPanel(x){
    const image=recordPublicImage(x);
    if(!image){
      const theme=visualThemeKey(x);
      const isConcept=x.imageStatus==="conceptual-no-photograph";
      const {typeText,catText}=visualBadgeLabel(x);
      const ref=recordImageReference(x);
      const heading=recordTitle(x);
      const description=isConcept
        ?(local(x,"imageNote","imageNoteEn")||recordSummary(x))
        :recordSummary(x);
      const footnote=isConcept
        ?L("بطاقة بصرية مفاهيمية موحدة — البيانات والمراجع الرسمية الموثقة معروضة أدناه.","Structured conceptual badge — verified reference content and sources below.","Insignia conceptual estructurada — el contenido y las fuentes verificadas aparecen abajo.","Badge conceptuel structuré — contenu et sources vérifiées ci-dessous.","Strukturiertes Konzeptabzeichen — verifizierte Inhalte und Quellen unten.")
        :L("بطاقة بصرية موحدة للمجال — البيانات والمصادر الرسمية الموثقة معروضة أدناه.","Unified category visual — verified specifications and official sources below.","Visual unificado de categoría — las especificaciones y fuentes oficiales aparecen abajo.","Visuel unifié de catégorie — spécifications et sources officielles ci-dessous.","Einheitliche Bereichsgrafik — verifizierte Daten und offizielle Quellen unten.");
      const refAction=!isConcept&&ref?.url
        ?`<div class="photo-source-actions photo-reference-actions"><a class="action-button primary" href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(local(ref,"label","labelEn")||L("فتح المرجع الرسمي","Open official reference","Abrir referencia oficial","Ouvrir la référence officielle","Offizielle Quelle öffnen"))} ↗</a></div>`
        :"";
      const aria=local(x,"imageAlt","imageAltEn")||`${heading} — ${typeText}`;
      return `<section class="record-visual-panel record-concept-panel fkh-unified-panel fkh-theme-${theme}" role="region" aria-label="${esc(aria)}"><div class="record-concept-orbit" aria-hidden="true">${unifiedVisualMark(x)}</div><div class="record-concept-copy"><span class="record-concept-badge">${esc(typeText)}${catText&&catText!==typeText?` · ${esc(catText)}`:""}</span><h2>${esc(heading)}</h2><p>${esc(description)}</p><small>${esc(footnote)}</small>${refAction}</div></section>`;
    }
    const alt=local(image,"alt","altEn");
    const caption=local(image,"caption","captionEn");
    const originalWidth=Number(image.width||0),originalHeight=Number(image.height||0);
    const displayWidth=Number(image.displayWidth||image.width||0),displayHeight=Number(image.displayHeight||image.height||0);
    const resolution=originalWidth>0&&originalHeight>0?`${originalWidth.toLocaleString("en-US")} × ${originalHeight.toLocaleString("en-US")} px`:L("غير متاحة","Not available","No disponible","Indisponible","Nicht verfügbar");
    const displayResolution=displayWidth>0&&displayHeight>0?`${displayWidth.toLocaleString("en-US")} × ${displayHeight.toLocaleString("en-US")} px`:L("غير متاحة","Not available","No disponible","Indisponible","Nicht verfügbar");
    const photoDate=`${image.photoDate||L("غير مذكور في المصدر","Not stated by source","No indicado por la fuente","Non précisé par la source","In der Quelle nicht angegeben")} · ${photoDateBasisLabel(image)}`;
    const reviewDate=image.lastReviewedAt||image.verifiedAt||"—";
    const originalHref=image.originalUrl||image.assetPath;
    const fallback=image.displayUrl?` data-fallback-src="${esc(image.displayUrl)}"`:"";
    const fitClass=image.fit==="contain"?" image-fit-contain":"";
    const dimensionAttrs=displayWidth>0&&displayHeight>0?` width="${displayWidth}" height="${displayHeight}"`:"";
    const responsiveAttrs=responsiveImageAttributes(image.assetPath,"(max-width: 860px) 100vw, 880px");
    const sourceHref=image.sourceUrl||image.licenseEvidenceUrl;
    const photoActions=`<div class="photo-source-actions"><a class="action-button primary" href="${esc(sourceHref)}" target="_blank" rel="noopener noreferrer">${L("مصدر الصورة","Image source","Fuente de la imagen","Source de l’image","Bildquelle")} ↗</a><a class="action-button" href="${esc(originalHref)}" target="_blank" rel="noopener noreferrer">${L("فتح الصورة كاملة الدقة","Open full-resolution image","Abrir imagen a resolución completa","Ouvrir en pleine résolution","In voller Auflösung öffnen")} ↗</a><a class="action-button" href="${esc(image.licenseEvidenceUrl)}" target="_blank" rel="noopener noreferrer">${L("إثبات الترخيص","License evidence","Evidencia de licencia","Preuve de licence","Lizenznachweis")} ↗</a></div>`;
    const runtimeText=L("جارٍ تحميل الصورة المرخصة؛ يمكن استخدام المصدر الخارجي إذا لم يتوفر الملف المحلي.","Loading the licensed image; the source may be used if the local file is unavailable.","Cargando la imagen con licencia; se puede usar la fuente externa si el archivo local no está disponible.","Chargement de l’image sous licence ; la source externe peut être utilisée si le fichier local est indisponible.","Lizenzbild wird geladen; falls die lokale Datei fehlt, kann die externe Quelle genutzt werden.");
    const syncText=L("يمكن لأداة مزامنة الصور تنزيل الأصل المرخص CC0 ونسخ العرض المتجاوبة عند توفر اتصال بالشبكة.","The image synchronizer can download the verified CC0 original and responsive variants when a network connection is available.","El sincronizador de imágenes puede descargar el original CC0 verificado y sus variantes responsivas cuando haya conexión.","Le synchroniseur d’images peut télécharger l’original CC0 vérifié et ses variantes adaptatives lorsque la connexion est disponible.","Die Bildsynchronisation kann bei bestehender Verbindung das verifizierte CC0-Original und responsive Varianten herunterladen.");
    const statusLabel=photoFreshnessLabel(image);
    return `<section class="record-visual-panel record-photo-panel${fitClass}"><a class="record-photo-open" href="${esc(originalHref)}" target="_blank" rel="noopener noreferrer" aria-label="${L("فتح الصورة الأصلية","Open original image","Abrir imagen original","Ouvrir l’image originale","Originalbild öffnen")}"><img data-photo-image="true" src="${esc(image.assetPath)}"${responsiveAttrs}${fallback} alt="${esc(alt)}"${dimensionAttrs} loading="eager" decoding="async"><span class="photo-load-failure" hidden>${L("تعذر تحميل الصورة من مصدرها.","The image could not be loaded from its source.","No se pudo cargar la imagen desde su fuente.","Impossible de charger l’image depuis sa source.","Das Bild konnte nicht aus seiner Quelle geladen werden.")}</span></a><div class="record-visual-caption"><p>${esc(caption)}</p><dl class="photo-metadata"><div><dt>${L("أبعاد الملف الأصلي","Original file dimensions","Dimensiones originales","Dimensions d’origine","Originalabmessungen")}</dt><dd>${esc(resolution)}${image.megapixels?` · ${esc(image.megapixels)} MP`:""}</dd></div><div><dt>${L("أبعاد صورة العرض","Displayed image dimensions","Dimensiones mostradas","Dimensions affichées","Angezeigte Abmessungen")}</dt><dd>${esc(displayResolution)}</dd></div><div><dt>${L("تاريخ الصورة وفق المصدر","Photo date reported by source","Fecha según la fuente","Date indiquée par la source","Bilddatum laut Quelle")}</dt><dd>${esc(photoDate)}</dd></div><div><dt>${L("حالة الصورة","Image status","Estado de la imagen","Statut de l’image","Bildstatus")}</dt><dd>${esc(statusLabel)}</dd></div><div><dt>${L("المصور / المنشئ","Photographer / creator","Fotógrafo / creador","Photographe / créateur","Fotograf / Urheber")}</dt><dd>${esc(image.creator||"—")}</dd></div><div><dt>${L("تاريخ آخر مراجعة","Last reviewed","Última revisión","Dernière révision","Zuletzt geprüft")}</dt><dd>${esc(reviewDate)}</dd></div></dl>${photoActions}<small class="photo-runtime-status" data-photo-status>${esc(runtimeText)}</small><small class="photo-local-sync-note">${esc(syncText)}</small></div></section>`;
  }
  function recordCard(x){const title=recordTitle(x),summary=recordSummary(x);return `<a class="record-card" href="${recordHref(x)}">${recordPhotoCard(x)}<div class="record-card-copy"><h3>${esc(title)}</h3><p>${esc(summary)}</p><div class="record-card-bottom"><small>${esc(typeLabel(x.type))} · ${esc(x.lastVerified||"—")}</small><b>${L("فتح الملف ←","Open profile →","Abrir perfil →","Ouvrir la fiche →","Profil öffnen →")}</b></div></div></a>`;}
  function stackRecordCard(x){const title=recordTitle(x),source=x.sources?.[0]?.publisher||L("مصدر موثق","Documented source","Fuente documentada","Source documentée","Dokumentierte Quelle"),date=x.lastVerified||"";return `<a class="stack-card" href="${recordHref(x)}" aria-label="${L("افتح السجل المعرفي","Open knowledge record","Abrir registro de conocimiento","Ouvrir la fiche de connaissance","Wissenseintrag öffnen")}: ${esc(title)}"><span class="stack-card-header"><span class="card-badge">${esc(typeLabel(x.type))}</span><time class="card-date" datetime="${esc(date)}">${L("آخر تحقق","Verified","Verificado","Vérifié","Geprüft")}${date?` · ${esc(date)}`:""}</time></span><h3 class="card-title">${esc(title)}</h3><span class="card-author"><span class="source-avatar" aria-hidden="true">↗</span><span class="source-copy"><small>${L("مصدر التوثيق","Verified source","Fuente verificada","Source vérifiée","Verifizierte Quelle")}</small><strong class="author-name">${esc(source)}</strong></span><svg class="card-open-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a>`;}
  function stackDeck(id, cardsHtml, label){const safeId=esc(id);return `<div class="stack-deck-shell"><div class="stack-deck-viewport"><div class="record-stack stack-cards" id="${safeId}" tabindex="0" aria-label="${esc(label)}">${cardsHtml}</div><button class="stack-deck-arrow stack-deck-prev" type="button" data-deck-control data-deck-target="${safeId}" data-deck-step="-1" aria-label="${L("البطاقات السابقة","Previous cards","Tarjetas anteriores","Cartes précédentes","Vorherige Karten")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 18-6-6 6-6"/></svg></button><button class="stack-deck-arrow stack-deck-next" type="button" data-deck-control data-deck-target="${safeId}" data-deck-step="1" aria-label="${L("البطاقات التالية","Next cards","Siguientes tarjetas","Cartes suivantes","Nächste Karten")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 18 6-6-6-6"/></svg></button></div></div>`;}
  function entitySection(categoryId){const list=RECORDS.filter(x=>x.category===categoryId);if(!list.length)return "";const label=L("بطاقات الملفات المرجعية","Reference profile cards","Tarjetas de perfiles de referencia","Cartes des fiches de référence","Referenzprofilkarten");return `<section class="entity-section"><div class="section-heading-row"><div><div class="section-kicker">${L("ملفات مرجعية","REFERENCE PROFILES","PERFILES DE REFERENCIA","FICHES DE RÉFÉRENCE","REFERENZPROFILE")}</div><h2>${L("سجلات موثقة في هذا المجال","Verified entries in this field","Registros verificados en esta área","Fiches vérifiées dans ce domaine","Verifizierte Einträge in diesem Bereich")}</h2><p>${L("ملفات منظمة مرتبطة بمراجع رسمية وتواريخ مراجعة.","Structured profiles with official references and review dates.","Perfiles estructurados con referencias oficiales y fechas de revisión.","Fiches structurées avec références officielles et dates de révision.","Strukturierte Profile mit offiziellen Quellen und Prüfdaten.")}</p></div><a class="action-button" href="catalog.html?category=${encodeURIComponent(categoryId)}">${L("تصفح الكل","Browse all","Ver todo","Tout parcourir","Alle ansehen")} ↗</a></div>${stackDeck("categoryRecordDeck",list.map(stackRecordCard).join(""),label)}</section>`;}
  function catalogHref(kind,category){const query=[];if(kind!=="all")query.push(`type=${encodeURIComponent(kind)}`);if(category!=="all")query.push(`category=${encodeURIComponent(category)}`);return `catalog.html${query.length?`?${query.join("&")}`:""}`;}
  function renderCatalog(){const requested=params.get("type")||"all",kind=recordKinds.includes(requested)?requested:"all",requestedCategory=params.get("category")||"all",categoryFilter=DATA.categories.some(c=>c.id===requestedCategory)?requestedCategory:"all",items=RECORDS.filter(x=>(kind==="all"||x.type===kind)&&(categoryFilter==="all"||x.category===categoryFilter));const title=L("دليل المحتوى المعرفي","Knowledge library","Biblioteca de conocimiento","Bibliothèque de connaissances","Wissensbibliothek");setTitle(kind==="all"?title:typeLabel(kind),L("تصفح التعريفات والشركات والعلامات التجارية والأجهزة والمنتجات المرتبطة بمصادر موثوقة.","Browse sourced definitions, companies, brands, devices and products.","Explora definiciones, empresas, marcas, dispositivos y productos respaldados por fuentes fiables.","Parcourez des définitions, entreprises, marques, appareils et produits appuyés par des sources fiables.","Durchsuchen Sie belegte Definitionen, Unternehmen, Marken, Geräte und Produkte."),"CollectionPage");setBreadcrumbs([{label:L("الرئيسية","Home","Inicio","Accueil","Startseite"),href:"index.html"},{label:title}]);const chips=[["all",L("كل السجلات","All entries","Todos los registros","Toutes les fiches","Alle Einträge")],...recordKinds.map(k=>[k,typeLabel(k)])];
    $("#pageContent").innerHTML=hero({kicker:"KNOWLEDGE · RECORDS · SOURCES",title:L("مكتبة <em>السجلات المعرفية</em>","Knowledge <em>library</em>","Biblioteca de <em>conocimiento</em>","Bibliothèque de <em>connaissances</em>","Wissens<em>bibliothek</em>"),lead:L("استكشف ملفات معرفية منظمة. يوضح كل سجل نوعه والجهات أو المنتجات المرتبطة به والمراجع الرسمية التي استند إليها.","Explore structured profiles. Each entry identifies its type, related organization or product, and the official sources used.","Explora perfiles estructurados. Cada registro indica su tipo, la organización o producto relacionado y las fuentes oficiales utilizadas.","Explorez des fiches structurées. Chaque entrée précise son type, l’organisation ou le produit associé et les sources officielles utilisées.","Entdecken Sie strukturierte Profile. Jeder Eintrag nennt Typ, zugehörige Organisation oder Produkt sowie die genutzten offiziellen Quellen."),mark:"⌕",meta:[`${items.length} ${L("سجلًا","records","registros","fiches","Einträge")}`,L("مرتبطة بالمصادر","Source-linked","Con fuentes verificadas","Liées à des sources","Quellenbasiert")]})+`<div class="catalog-filter" aria-label="${L("تصفية أنواع السجلات","Filter record types","Filtrar tipos de registro","Filtrer les types de fiches","Eintragstypen filtern")}">${chips.map(([k,label])=>`<a class="catalog-chip${kind===k?" active":""}" href="${catalogHref(k,categoryFilter)}" ${kind===k?'aria-current="page"':""}>${esc(label)} <span>${k==="all"?items.length:items.filter(x=>x.type===k).length}</span></a>`).join("")}</div><div class="catalog-summary"><strong>${items.length}</strong> ${L("سجلات في هذا العرض","entries in this view","registros en esta vista","fiches dans cette vue","Einträge in dieser Ansicht")}${categoryFilter!=="all"?` · ${esc(catName(cat(categoryFilter)))}`:""}<span>${L("تُضاف الصور عندما تطابق الموضوع بوضوح وتحقق معيار جودة العرض، مع الفصل بين صور الموديلات المحددة والرسومات التوضيحية العامة.","Photos are added when they clearly match the subject and meet the image-quality standard. Exact-model entries remain clearly separated from general illustrations.","Las fotografías se muestran dentro de la ficha de detalle cuando coinciden claramente con el tema y cumplen los estándares de calidad.","Les photographies sont affichées sur la fiche détaillée lorsqu’elles correspondent clairement au sujet et respectent les normes de qualité.","Fotografien erscheinen auf der Detailseite, wenn sie eindeutig zum Thema passen und unseren Qualitätsstandards entsprechen.")}</span></div><div class="record-card-grid catalog-grid">${items.length?items.map(recordCard).join(""):emptyState()}</div>`;}
  function recordBrandIdentity(x){
    const logo=x.brandLogo;
    if(!logo&&!x.hasWithheldBrandLogo)return "";
    const approved=Boolean(logo&&logo.publicDisplayAllowed===true&&["cc0","public-domain","explicit-permission"].includes(logo.reusePermissionType)&&/^https:\/\//i.test(String(logo.licenseEvidenceUrl||"")));
    const name=recordTitle(x);
    if(!approved)return `<div class="record-brand-identity record-brand-text-only"><span class="record-brand-copy"><strong>${esc(name)}</strong><small>${L("هوية علامة تجارية موثقة · تظل العلامة ملكًا لصاحبها","Verified brand identity · trademark belongs to its owner","Identidad de marca verificada · la marca registrada pertenece a su titular","Identité de marque vérifiée · la marque déposée appartient à son titulaire","Verifizierte Markenidentität · die Marke bleibt Eigentum des Inhabers")}</small></span></div>`;
    const alt=local(logo,"alt","altEn");
    return `<div class="record-brand-identity"><span class="record-brand-logo"><img src="${esc(logo.assetPath)}" alt="${esc(alt)}" loading="eager" decoding="async"></span><span class="record-brand-copy"><strong>${esc(name)}</strong><small>${L("هوية العلامة · تظل العلامة التجارية ملكًا لصاحبها","Brand identity · trademark remains with its owner","Identidad de marca · la marca registrada sigue perteneciendo a su titular","Identité de marque · la marque déposée reste la propriété de son titulaire","Markenidentität · die Marke verbleibt beim jeweiligen Eigentümer")}</small></span></div>`;
  }
  function recordImageGallery(x){
    const items=(x.imageGallery||[]).filter(item=>item&&item.kind==="photograph"&&item.generated===false&&item.reusePermissionType==="cc0"&&item.publicDisplayAllowed===true&&typeof item.licenseEvidenceUrl==="string"&&/^https:\/\//i.test(item.licenseEvidenceUrl)&&(item.assetPath||item.displayUrl));
    if(!items.length)return "";
    const heading=L("صور فوتوغرافية وسياق إضافي","Supplementary photographs and context","Fotografías y contexto complementario","Photographies et contexte complémentaire","Ergänzende Fotografien und Kontext");
    return `<section class="record-image-gallery"><div class="record-image-gallery-heading"><span class="section-kicker">${L("معرض الصور","VISUAL GALLERY","GALERÍA VISUAL","GALERIE VISUELLE","BILDGALERIE")}</span><h2>${heading}</h2></div><div class="record-image-gallery-grid">${items.map(item=>{const alt=local(item,"alt","altEn"),title=local(item,"title","titleEn"),caption=local(item,"caption","captionEn"),source=item.sourceUrl||item.originalUrl||item.displayUrl,original=item.originalUrl||item.assetPath||item.displayUrl,localPath=item.assetPath||item.displayUrl,hasLocal=Boolean(item.assetPath),fallback=hasLocal&&item.displayUrl?` data-fallback-src="${esc(item.displayUrl)}"`:"",responsiveAttrs=hasLocal?responsiveImageAttributes(item.assetPath,"(max-width: 700px) 100vw, 42vw"):"",credit=item.reusePermissionType==="cc0"?`<small class="record-image-credit">${state.lang==="de"?`Foto: ${esc(item.creatorEn||item.creator||"Urheber nicht angegeben")} · CC0 1.0 · `:state.lang==="fr"?`Photo : ${esc(item.creatorEn||item.creator||"Auteur non précisé")} · CC0 1.0 · `:state.lang==="es"?`Foto: ${esc(item.creatorEn||item.creator||"Autor no indicado")} · CC0 1.0 · `:state.lang==="en"?`Photo: ${esc(item.creatorEn||item.creator||"Creator not stated")} · CC0 1.0 · `:`تصوير: ${esc(item.creator||"المصور غير محدد")} · CC0 1.0 · `}<a href="${esc(item.licenseUrl||"https://creativecommons.org/publicdomain/zero/1.0/")}" target="_blank" rel="noopener noreferrer">${L("الترخيص","License","Licencia","Licence","Lizenz")}</a>${source?` · <a href="${esc(source)}" target="_blank" rel="noopener noreferrer">${L("المصدر","Source","Fuente","Source","Quelle")}</a>`:""}</small>`:"";return `<figure class="record-image-gallery-item"><a href="${esc(original)}" target="_blank" rel="noopener noreferrer" aria-label="${L("فتح الصورة الأصلية","Open original image","Abrir imagen original","Ouvrir l’image originale","Originalbild öffnen")}"><img data-photo-image="true" src="${esc(localPath)}"${responsiveAttrs}${fallback} alt="${esc(alt)}" width="${Number(item.displayWidth||item.width||0)}" height="${Number(item.displayHeight||item.height||0)}" loading="lazy" decoding="async"><span class="photo-load-failure" hidden>${L("تعذر تحميل الصورة الفوتوغرافية.","The photograph could not be loaded.","No se pudo cargar la fotografía.","Impossible de charger la photographie.","Das Foto konnte nicht geladen werden.")}</span></a><figcaption><strong>${esc(title)}</strong><p>${esc(caption)}</p>${credit}</figcaption></figure>`;}).join("")}</div></section>`;
  }
  function domainProfilePresentation(x){
    const profile=x?.domainProfile;
    if(!profile)return "";
    const facts=(profile.facts||[]).map(f=>`<div><dt>${esc(local(f,"label","labelEn"))}</dt><dd>${esc(local(f,"value","valueEn"))}</dd></div>`).join("");
    const meta=[
      [L("الجهة المرجعية","Authority","Autoridad","Autorité","Referenzstelle"),profile.authority],
      [L("الإصدار","Version","Versión","Version","Version"),profile.version],
      [L("تاريخ النشر","Published","Publicado","Publié","Veröffentlicht"),profile.publishedOn],
      [L("تاريخ السريان","Effective","Vigente","En vigueur","Gültig ab"),profile.effectiveOn],
      [L("النطاق الجغرافي","Jurisdiction","Jurisdicción","Juridiction","Geltungsbereich"),profile.jurisdiction]
    ].filter((item)=>item[1]);
    const metadata=meta.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("");
    const limitation=profile.limitations?(state.lang==="de"?(profile.limitations.de||profile.limitations.en):state.lang==="fr"?(profile.limitations.fr||profile.limitations.en):state.lang==="es"?(profile.limitations.es||profile.limitations.en):state.lang==="en"?profile.limitations.en:profile.limitations.ar):"";
    return `<section class="record-article-section record-domain-profile"><h2>${L("البيانات المرجعية المتخصصة","Domain-specific reference facts","Datos de referencia especializados","Données de référence spécialisées","Fachspezifische Referenzdaten")}</h2><dl class="domain-profile-meta">${metadata}</dl><dl class="domain-profile-facts">${facts}</dl>${limitation?`<p class="domain-profile-limitation"><strong>${L("النطاق والحدود","Scope and limitation","Alcance y limitaciones","Portée et limites","Geltungsbereich und Grenzen")}:</strong> ${esc(limitation)}</p>`:""}</section>`;
  }
  function recordTypePresentation(x){
    const headings={
      definition:L("أساسيات المصطلح","Core term details","Detalles clave del término","Détails clés du terme","Kerndetails des Begriffs"),
      company:L("بيانات الشركة","Company profile facts","Datos de la empresa","Données de l’entreprise","Unternehmensdaten"),
      brand:L("هوية العلامة ونطاقها","Brand identity and scope","Identidad y alcance de la marca","Identité et portée de la marque","Markenidentität und Umfang"),
      device:L("موديل الجهاز ومواصفاته","Device model and specifications","Modelo y especificaciones del dispositivo","Modèle et spécifications de l’appareil","Gerätemodell und Spezifikationen"),
      product:L("معلومات المنتج","Product information","Información del producto","Informations sur le produit","Produktinformationen")
    };
    const facts=(x.fields||[]).map(field=>`<div class="record-profile-fact"><dt>${esc(local(field,"label","labelEn"))}</dt><dd>${esc(local(field,"value","valueEn"))}</dd></div>`).join("");
    const sourcePolicy=window.FUNCTIVO_SOURCE_POLICY;
    const primary=typeof x.primaryUrl==="string"&&/^https:\/\//i.test(x.primaryUrl)
      ?(sourcePolicy?.link(x.primaryUrl,L("المصدر الرسمي","Official source","Fuente oficial","Source officielle","Offizielle Quelle"),"action-button record-primary-link",recordTitle(x))||""):"";
    return `<section class="record-profile-overview" aria-label="${esc(headings[x.type]||headings.definition)}"><div class="record-profile-heading"><div><span class="section-kicker">${esc(typeLabel(x.type).toUpperCase())}</span><h2>${esc(headings[x.type]||headings.definition)}</h2></div>${primary}</div>${facts?`<dl class="record-profile-facts">${facts}</dl>`:""}</section>`;
  }
  function recordNarrativeHeading(type){
    const labels={
      definition:L("التعريف ونطاق المصطلح","Definition and scope","Definición y alcance","Définition et portée","Definition und Umfang"),
      company:L("نبذة عن الشركة وخلفيتها","Company overview and background","Descripción y trayectoria de la empresa","Présentation et historique de l’entreprise","Unternehmensüberblick und Hintergrund"),
      brand:L("هوية العلامة ومحفظتها","Brand identity and portfolio","Identidad y cartera de la marca","Identité et portefeuille de la marque","Markenidentität und Portfolio"),
      device:L("نظرة عامة على الجهاز والموديل","Device overview and model context","Descripción general del dispositivo y modelo","Aperçu de l’appareil et du modèle","Geräteüberblick und Modellkontext"),
      product:L("نظرة عامة على المنتج واستخدامه","Product overview and use","Descripción general del producto y uso","Aperçu du produit et utilisation","Produktüberblick und Einsatz")
    };
    return labels[type]||labels.definition;
  }
  function mainSiteExploreLinks(){
    const links=window.FUNCTIVO_MAIN_SITE_LINKS||{};
    const calculators=links.calculators||"https://functivo.com/ar#calculators";
    const categories=links.categories||"https://functivo.com/ar#categories";
    return `<section class="record-main-site-links"><div><span class="section-kicker">${L("تابع الاستكشاف على FUNCTIVO","CONTINUE WITH FUNCTIVO","CONTINÚA EN FUNCTIVO","CONTINUER SUR FUNCTIVO","WEITER AUF FUNCTIVO")}</span><h2>${L("استكشف موقع الحاسبات الرئيسي","Explore the main calculator website","Explora el sitio principal de calculadoras","Explorer le site principal des calculatrices","Die Hauptseite der Rechner erkunden")}</h2><p>${L("انتقل من هذا السجل المعرفي إلى الحاسبات وتصنيفاتها في موقع Functivo الرئيسي.","Continue from this knowledge record to the calculators and their categories on the main Functivo website.","Continúa desde este registro hacia las calculadoras y sus categorías en el sitio principal de Functivo.","Poursuivez depuis cette fiche vers les calculatrices et leurs catégories sur le site principal Functivo.","Wechseln Sie von diesem Wissenseintrag zu den Rechnern und ihren Kategorien auf der Functivo-Hauptwebsite.")}</p></div><div class="record-main-site-actions"><a class="action-button primary" href="${esc(calculators)}" target="_blank" rel="noopener noreferrer">${L("تصفح الحاسبات","Browse calculators","Ver calculadoras","Voir les calculatrices","Rechner ansehen")} ↗</a><a class="action-button" href="${esc(categories)}" target="_blank" rel="noopener noreferrer">${L("تصفح الأقسام","Browse categories","Ver categorías","Voir les catégories","Kategorien ansehen")} ↗</a></div></section>`;
  }
  function publicationNoticeHtml(){
    const notice=window.FUNCTIVO_RECORDS?.publicationNotice;
    const text=notice?(state.lang==="de"?(notice.de||notice.en):state.lang==="fr"?(notice.fr||notice.en):state.lang==="es"?(notice.es||notice.en):state.lang==="en"?notice.en:notice.ar):"";
    return text?`<p class="record-publication-notice" role="note">${esc(text)}</p>`:"";
  }
  function renderRecord(type,id){const x=record(id);if(!x||x.type!==type){renderNotFound();return;}const title=recordTitle(x),summary=recordSummary(x),c=cat(x.category),related=(x.relatedIds||[]).map(record).filter(Boolean).filter(r=>r.id!==x.id).slice(0,6);setTitle(title,summary);setBreadcrumbs([{label:L("الرئيسية","Home","Inicio","Accueil","Startseite"),href:"index.html"},{label:L("دليل المحتوى","Knowledge library","Biblioteca","Bibliothèque","Wissensbibliothek"),href:"catalog.html"},{label:typeLabel(x.type),href:`catalog.html?type=${encodeURIComponent(x.type)}`},{label:title}]);
    const sourcePolicy=window.FUNCTIVO_SOURCE_POLICY;
    const sections=(x.sections||[]).map(section=>{const sectionSources=(section.sourceIds||[]).map(sourceId=>(x.sources||[]).find(src=>src.id===sourceId)).filter(Boolean);const sourceLinks=sectionSources.map(src=>sourcePolicy?.sourceLink(src,state.lang,"record-source-reference")||"").join("");return `<section class="record-article-section"><h2>${esc(local(section,"title","titleEn"))}</h2><p>${esc(local(section,"body","bodyEn"))}</p>${sourceLinks?`<div class="record-section-sources"><span>${L("مصادر هذا الجزء","Sources for this section","Fuentes de esta sección","Sources de cette section","Quellen dieses Abschnitts")}</span>${sourceLinks}</div>`:""}</section>`;}).join("");const sources=(x.sources||[]).map(src=>`<li><strong>${esc(src.title)}</strong>${sourcePolicy?.sourceLink(src,state.lang,"record-source-reference")||""}<span>${esc(src.publisher)} · ${L("تاريخ التحقق","Checked","Verificado","Vérifié","Geprüft")} ${esc(src.verifiedAt)}</span><small>${esc(src.usedFor)}</small></li>`).join("");
    const schema=window.FUNCTIVO_RECORD_SCHEMA?.build(x,state.lang,location.href)||{"@context":"https://schema.org","@type":"WebPage","name":title,"description":summary,"url":location.href,"inLanguage":state.lang};
    $("#pageSchema").textContent=JSON.stringify(schema);
    const descriptionText=state.lang==="de"?(RECORDS_DE[x.id]?.description||RECORDS_DE[x.id]?.summary||local(x,"description","descriptionEn")):state.lang==="fr"?(RECORDS_FR[x.id]?.description||RECORDS_FR[x.id]?.summary||local(x,"description","descriptionEn")):state.lang==="es"?(RECORDS_ES[x.id]?.description||RECORDS_ES[x.id]?.summary||local(x,"description","descriptionEn")):local(x,"description","descriptionEn");
    $("#pageContent").innerHTML=hero({kicker:`${typeLabel(x.type).toUpperCase()} · ${x.lastVerified||""}`,title:esc(title),lead:summary,mark:x.icon||"F",meta:[typeLabel(x.type),c?catName(c):"",L("تمت مراجعة المصدر","Source reviewed","Fuente revisada","Source vérifiée","Quelle geprüft")]})+recordBrandIdentity(x)+`<div class="page-toolbar"><div class="toolbar-copy"><strong>${L("الملف المرجعي","Reference profile","Perfil de referencia","Fiche de référence","Referenzprofil")}</strong><span>${L("عرض منظم يستند إلى المراجع المدرجة أدناه.","A structured overview based on the sources listed below.","Una vista estructurada basada en las fuentes indicadas abajo.","Une présentation structurée fondée sur les sources ci-dessous.","Ein strukturierter Überblick auf Basis der unten aufgeführten Quellen.")}</span></div>${actionButtons("record",x.id,recordSaved(x.id),title,summary,recordHref(x))}</div>${publicationNoticeHtml()}${mainSiteExploreLinks()}${recordTypePresentation(x)}<div class="record-detail-layout"><div class="record-main">${recordPhotoPanel(x)}${recordImageGallery(x)}<article class="record-article-panel"><section class="record-overview-block"><span class="section-kicker">${esc(typeLabel(x.type).toUpperCase())}</span><h2>${esc(recordNarrativeHeading(x.type))}</h2><p>${esc(descriptionText)}</p></section>${domainProfilePresentation(x)}${sections}<section class="record-tags"><h2>${L("مصطلحات البحث","Search terms","Términos de búsqueda","Termes de recherche","Suchbegriffe")}</h2><div class="tag-list">${(x.tags||[]).map(tag=>`<span>${esc(tag)}</span>`).join("")}</div></section></article>${related.length?`<section class="entity-section related-records"><div class="section-heading-row"><div><div class="section-kicker">${L("معرفة مترابطة","CONNECTED KNOWLEDGE","CONOCIMIENTO CONECTADO","SAVOIR CONNECTÉ","VERNETZTES WISSEN")}</div><h2>${L("سجلات مرتبطة","Related records","Registros relacionados","Fiches associées","Verwandte Einträge")}</h2></div></div>${stackDeck("relatedRecordDeck",related.map(stackRecordCard).join(""),L("بطاقات السجلات المرتبطة","Related record cards","Tarjetas de registros relacionados","Cartes des fiches associées","Karten verwandter Einträge"))}</section>`:""}</div><aside class="record-sidebar"><section class="record-sidebar-panel"><h2>${L("المصادر والمراجع","Sources and references","Fuentes y referencias","Sources et références","Quellen und Referenzen")}</h2><ol class="record-source-list">${sources}</ol><p class="verified-note">${L("آخر تحقق من المصادر","Last source check","Última verificación","Dernière vérification","Letzte Quellenprüfung")}: ${esc(x.lastVerified||"—")}</p></section><section class="record-sidebar-panel"><h2>${L("استكشف المجال","Explore this field","Explorar esta área","Explorer ce domaine","Dieses Fachgebiet erkunden")}</h2><a class="related-link" href="category.html?id=${encodeURIComponent(x.category)}">${esc(catName(c))} ↗</a><a class="related-link" href="catalog.html?type=${encodeURIComponent(x.type)}">${L("المزيد من هذا النوع","More entries of this type","Más registros de este tipo","Plus d’entrées de ce type","Weitere Einträge dieses Typs")} ↗</a></section></aside></div>`;
  }
  function allIndexed(){
    if(window.FUNCTIVO_SEARCH?.index)return window.FUNCTIVO_SEARCH.index;
    const topics=TOPICS.map(x=>({...x,kind:"topic",displayTitle:topicTitle(x),displaySummary:topicSummary(x)}));
    const categories=DATA.categories.map(c=>({id:c.id,category:c.id,kind:"category",type:"category",title:c.name,titleEn:c.en,displayTitle:catName(c),displaySummary:local(c,"description","descriptionEn"),keywords:[...(c.topics||[]),...(c.topicsEn||[]),...(c.topicsEs||[]),...(c.topicsFr||[]),...(c.topicsDe||[])],tags:c.topics||[]}));
    const entries=RECORDS.map(x=>({...x,kind:"record",displayTitle:recordTitle(x),displaySummary:recordSummary(x),keywords:[...(x.aliases||[]),...(x.tags||[])],tags:x.tags||[]}));
    const software=(P4.software||[]).map(x=>({...x,kind:"phase4",page:"software",type:"software",category:"software",displayTitle:local(x,"title","titleEn"),displaySummary:local(x,"summary","summaryEn"),keywords:[...(x.tags||[]),x.publisher,x.publisherEn,x.version,x.model,x.modelNumber,x.partNumber,x.sku,x.mpn,x.productCode,x.hardwareId,x.hardwareIds,...(x.platforms||[]),...(x.architectures||[])],tags:x.tags||[]}));
    const drivers=(P4.drivers||[]).map(x=>({...x,kind:"phase4",page:"drivers",type:"driver",category:"drivers",displayTitle:local(x,"title","titleEn"),displaySummary:local(x,"summary","summaryEn"),keywords:[...(x.tags||[]),x.manufacturer,x.manufacturerEn,x.device,x.deviceEn,x.driverName,x.driverNameEn,x.version,x.model,x.modelNumber,x.partNumber,x.sku,x.mpn,x.productCode,x.hardwareId,x.hardwareIds,...(x.operatingSystems||[]),...(x.architectures||[])],tags:x.tags||[]}));
    const systems=(P4.operatingSystems||[]).map(x=>({...x,kind:"phase4",page:"operating-systems",type:"os",category:"operating-systems",displayTitle:local(x,"title","titleEn"),displaySummary:local(x,"summary","summaryEn"),keywords:[...(x.tags||[]),x.family,x.familyEn,x.version,x.build,...(x.architecture||[])],tags:x.tags||[]}));
    const osUpdates=(P4.osUpdates||[]).map(x=>({...x,kind:"other",type:"os-update",category:"operating-systems",href:`os-updates.html?id=${encodeURIComponent(x.id)}`,displayTitle:local(x,"title","titleEn"),displaySummary:local(x,"summary","summaryEn"),keywords:[x.updateId,x.family,x.familyEn,...(x.affectedBuilds||[]),...(x.osReleaseIds||[]),...(x.tags||[])],tags:x.tags||[]}));
    return [...topics,...categories,...entries,...software,...drivers,...systems,...osUpdates];
  }
  function runSearch(query=state.query){
    const engine=window.FUNCTIVO_SEARCH;
    if(engine?.search)return engine.search(query,{
      language:state.lang,category:state.filters.category,type:state.filters.type,
      languageFilter:state.filters.contentLanguage,date:state.filters.date,
      publisher:state.filters.publisher,sort:state.filters.sort,limit:engine.count
    });
    const q=norm(query),all=allIndexed();let rows=all.filter(item=>{if(state.filters.category!=="all"&&item.category!==state.filters.category)return false;if(state.filters.type!=="all"&&item.type!==state.filters.type&&item.kind!==state.filters.type)return false;if(state.filters.tag!=="all"&&!(item.tags||[]).some(tag=>norm(tag)===norm(state.filters.tag)))return false;if(!q)return true;const hay=norm([item.title,item.titleEn,item.displayTitle,item.summary,item.summaryEn,item.displaySummary,...(item.keywords||[]),...(item.tags||[])].join(" "));const words=q.split(" ").filter(Boolean);return words.every(word=>hay.includes(word)||hay.split(" ").some(token=>token.startsWith(word)));});
    if(q)rows=rows.map(item=>{const hay=norm([item.title,item.titleEn,item.displayTitle,...(item.keywords||[]),...(item.tags||[])].join(" "));const title=norm(item.displayTitle);let score=0;for(const word of q.split(" ")){if(title===word)score+=10;else if(title.includes(word))score+=6;else if(hay.includes(word))score+=3;}return {...item,score};});
    const sort=state.filters.sort;if(sort==="az")rows.sort((a,b)=>a.displayTitle.localeCompare(b.displayTitle,state.lang));else if(sort==="za")rows.sort((a,b)=>b.displayTitle.localeCompare(a.displayTitle,state.lang));else rows.sort((a,b)=>(b.score||0)-(a.score||0)||a.displayTitle.localeCompare(b.displayTitle,state.lang));return rows;
  }
  function renderSearch(){
    const initial=params.get("q")||"";
    if(state.query==="")state.query=initial;
    if(!initialCategoryApplied){
      state.filters.category=params.get("category")||"all";
      state.filters.type=params.get("type")||"all";
      state.filters.date=params.get("date")||"all";
      state.filters.publisher=params.get("publisher")||"all";
      state.filters.contentLanguage=params.get("contentLang")||"all";
      initialCategoryApplied=true;
    }
    const rows=runSearch(),pages=Math.max(1,Math.ceil(rows.length/state.perPage));
    state.page=Math.min(state.page,pages);
    const slice=rows.slice(0,state.page*state.perPage);
    const title=L("البحث المتقدم في المعرفة","Advanced knowledge search","Búsqueda avanzada de conocimiento","Recherche avancée de connaissances","Erweiterte Wissenssuche");
    setTitle(title,L("ابحث وصَفِّ الموضوعات والسجلات والمراجع والبيانات التقنية عبر Functivo Knowledge Hub.","Search and filter topics, records, source references and technical entries across Functivo Knowledge Hub.","Busca y filtra temas, registros, referencias y datos técnicos en Functivo Knowledge Hub.","Recherchez et filtrez des sujets, fiches, références et données techniques dans Functivo Knowledge Hub.","Durchsuchen und filtern Sie Themen, Einträge, Quellen und technische Daten im Functivo Knowledge Hub."));
    setBreadcrumbs([{label:L("الرئيسية","Home","Inicio","Accueil","Startseite"),href:"index.html"},{label:title}]);
    const categoryOptions=DATA.categories.map(c=>`<option value="${esc(c.id)}" ${state.filters.category===c.id?"selected":""}>${esc(catName(c))}</option>`).join("");
    const allTypes=[['topic',L("الموضوعات","Topics","Temas","Sujets","Themen")],['category',L("المجالات","Knowledge fields","Áreas","Domaines","Wissensbereiche")],...['definition','company','brand','device','product','driver','software','os','technology','finance','science','education','geography','industry','sports'].map(type=>[type,typeLabel(type)])];
    const typeOptions=allTypes.map(([value,label])=>`<option value="${value}" ${state.filters.type===value?"selected":""}>${esc(label)}</option>`).join("");
    const publishers=[...new Set(allIndexed().flatMap(item=>[item.publisher,...(item.sourcePublishers||[])].filter(Boolean)))].sort((a,b)=>a.localeCompare(b));
    const publisherOptions=publishers.map(name=>`<option value="${esc(name)}" ${state.filters.publisher===name?"selected":""}>${esc(name)}</option>`).join("");
    const correction=state.query&&window.FUNCTIVO_SEARCH?.suggestCorrection?window.FUNCTIVO_SEARCH.suggestCorrection(state.query):"";
    const showCorrection=Boolean(correction&&(!rows.length||(rows[0]?.score||0)<20));
    const currentCount=slice.length;
    const dateLabel=state.filters.date==="90d"?L("آخر 90 يومًا","Last 90 days","Últimos 90 días","90 derniers jours","Letzte 90 Tage"):state.filters.date==="365d"?L("آخر 365 يومًا","Last year","Último año","Dernière année","Letztes Jahr"):state.filters.date==="older"?L("أقدم من سنة","Older than one year","Más de un año","Plus d’un an","Älter als ein Jahr"):state.filters.date==="dated"?L("المحتوى المؤرخ","Entries with a date","Registros con fecha","Entrées datées","Datierte Einträge"):L("أي تاريخ","Any date","Cualquier fecha","Toute date","Beliebiges Datum");
    const contentLanguageLabel=state.filters.contentLanguage==="ar"?L("محتوى عربي","Arabic content","Contenido en árabe","Contenu arabe","Arabische Inhalte"):state.filters.contentLanguage==="en"?L("محتوى إنجليزي","English content","Contenido en inglés","Contenu anglais","Englische Inhalte"):state.filters.contentLanguage==="es"?L("محتوى إسباني","Spanish content","Contenido en español","Contenu espagnol","Spanische Inhalte"):state.filters.contentLanguage==="fr"?L("محتوى فرنسي","French content","Contenido en francés","Contenu français","Französische Inhalte"):state.filters.contentLanguage==="de"?L("محتوى ألماني","German content","Contenido en alemán","Contenu allemand","Deutsche Inhalte"):L("كل اللغات","All languages","Todos los idiomas","Toutes les langues","Alle Sprachen");
    const authorNotice=L("بيانات مؤلف المحتوى غير موجودة في السجلات الحالية؛ يمكنك التصفية حسب المصدر أو الجهة الناشرة بدلًا منها.","Author metadata is not present in the current content records. Filter by the documented source or publisher instead.","Los registros actuales no incluyen datos de autor. Filtra por la fuente documentada o la editorial.","Les métadonnées d’auteur ne figurent pas dans les fiches actuelles. Filtrez plutôt par source documentée ou éditeur.","Die aktuellen Einträge enthalten keine Autorenmetadaten. Filtern Sie stattdessen nach Quelle oder Herausgeber.");
    const suggestionHtml=showCorrection?`<div class="phase9-did-you-mean"><span>${L("هل تقصد","Did you mean","¿Quisiste decir","Voulez-vous dire","Meinten Sie")}</span><button type="button" id="applyCorrection">${esc(correction)}</button></div>`:"";
    const resultHtml=slice.length?slice.map(resultRow).join(""):emptyState();
    const numLocale=state.lang==="de"?"de-DE":state.lang==="fr"?"fr-FR":state.lang==="es"?"es-ES":state.lang==="en"?"en-US":"ar-EG";
    $("#pageContent").innerHTML=hero({kicker:"SEARCH · DISCOVER · EXPLORE",title:L("ابحث داخل <em>الموسوعة</em>","Search the knowledge hub","Busca en el <em>portal</em>","Recherchez dans le <em>centre</em>","Im <em>Wissenshub</em> suchen"),lead:L("ابحث في العناوين والشروحات والوسوم والأسماء البديلة والمصادر الموثقة، ثم خصّص النتائج بدقة.","Search titles, explanations, tags, aliases and documented sources, then refine your results.","Busca en títulos, explicaciones, etiquetas, alias y fuentes documentadas, y refina tus resultados.","Recherchez dans les titres, explications, étiquettes, alias et sources documentées, puis affinez vos résultats.","Durchsuchen Sie Titel, Erklärungen, Schlagwörter, Aliase und belegte Quellen und verfeinern Sie die Ergebnisse."),mark:"⌕",meta:[`${allIndexed().length} ${L("عنصرًا مفهرسًا","indexed entries","registros indexados","entrées indexées","indexierte Einträge")}`,L("عربي · إنجليزي · إسباني · فرنسي · ألماني","Arabic · English · Spanish · French · German","Árabe · Inglés · Español · Francés · Alemán","Arabe · Anglais · Espagnol · Français · Allemand","Arabisch · Englisch · Spanisch · Französisch · Deutsch")]})+
    `<div class="search-workspace phase9-search-workspace"><aside class="filter-sidebar phase9-filter-sidebar"><div class="phase9-filter-heading"><h2>${L("تصفية النتائج","Refine results","Refinar resultados","Affiner les résultats","Ergebnisse filtern")}</h2><span>${L("فلاتر متقدمة","Advanced filters","Filtros avanzados","Filtres avancés","Erweiterte Filter")}</span></div><form id="filterForm">
      <div class="filter-field"><label for="filterCategory">${L("المجال المعرفي","Knowledge field","Área de conocimiento","Domaine de connaissance","Wissensbereich")}</label><select id="filterCategory" name="category"><option value="all">${L("كل المجالات","All fields","Todas las áreas","Tous les domaines","Alle Bereiche")}</option>${categoryOptions}</select></div>
      <div class="filter-field"><label for="filterType">${L("نوع المحتوى","Content type","Tipo de contenido","Type de contenu","Inhaltsart")}</label><select id="filterType" name="type"><option value="all">${L("كل المحتوى","All content","Todo el contenido","Tout le contenu","Alle Inhalte")}</option>${typeOptions}</select></div>
      <div class="filter-field"><label for="filterLanguage">${L("لغة المحتوى","Content language","Idioma del contenido","Langue du contenu","Inhaltssprache")}</label><select id="filterLanguage" name="contentLang"><option value="all" ${state.filters.contentLanguage==="all"?"selected":""}>${L("كل اللغات","All languages","Todos los idiomas","Toutes les langues","Alle Sprachen")}</option><option value="ar" ${state.filters.contentLanguage==="ar"?"selected":""}>${L("العربية","Arabic","Árabe","Arabe","Arabisch")}</option><option value="en" ${state.filters.contentLanguage==="en"?"selected":""}>English</option><option value="es" ${state.filters.contentLanguage==="es"?"selected":""}>Español</option><option value="fr" ${state.filters.contentLanguage==="fr"?"selected":""}>Français</option><option value="de" ${state.filters.contentLanguage==="de"?"selected":""}>Deutsch</option></select></div>
      <div class="filter-field"><label for="filterDate">${L("التاريخ","Date","Fecha","Date","Datum")}</label><select id="filterDate" name="date"><option value="all" ${state.filters.date==="all"?"selected":""}>${L("كل التواريخ","Any date","Cualquier fecha","Toute date","Beliebiges Datum")}</option><option value="90d" ${state.filters.date==="90d"?"selected":""}>${L("آخر 90 يومًا","Last 90 days","Últimos 90 días","90 derniers jours","Letzte 90 Tage")}</option><option value="365d" ${state.filters.date==="365d"?"selected":""}>${L("آخر 365 يومًا","Last year","Último año","Dernière année","Letztes Jahr")}</option><option value="older" ${state.filters.date==="older"?"selected":""}>${L("أقدم من سنة","Older than one year","Más de un año","Plus d’un an","Älter als ein Jahr")}</option><option value="dated" ${state.filters.date==="dated"?"selected":""}>${L("المحتوى المؤرخ فقط","Entries with a date","Solo con fecha","Entrées datées","Nur datierte Einträge")}</option></select></div>
      <div class="filter-field"><label for="filterPublisher">${L("الجهة الناشرة / المصدر","Publisher / source","Editorial / fuente","Éditeur / source","Herausgeber / Quelle")}</label><select id="filterPublisher" name="publisher"><option value="all">${L("كل المصادر","All sources","Todas las fuentes","Toutes les sources","Alle Quellen")}</option>${publisherOptions}</select></div>
      <div class="filter-field"><label for="filterSort">${L("ترتيب النتائج","Sort by","Ordenar por","Trier par","Sortieren nach")}</label><select id="filterSort" name="sort"><option value="relevance" ${state.filters.sort==="relevance"?"selected":""}>${L("الأكثر صلة","Relevance","Relevancia","Pertinence","Relevanz")}</option><option value="newest" ${state.filters.sort==="newest"?"selected":""}>${L("الأحدث أولًا","Newest first","Más recientes","Plus récents","Neueste zuerst")}</option><option value="az" ${state.filters.sort==="az"?"selected":""}>${L("أبجديًا تصاعديًا","A to Z","A a la Z","De A à Z","A bis Z")}</option><option value="za" ${state.filters.sort==="za"?"selected":""}>${L("أبجديًا تنازليًا","Z to A","Z a la A","De Z à A","Z bis A")}</option></select></div>
      <div class="phase9-filter-note"><span aria-hidden="true">ⓘ</span><p>${authorNotice}</p></div>
      <div class="filter-actions"><button class="action-button primary" type="submit">${L("تطبيق الفلاتر","Apply filters","Aplicar filtros","Appliquer les filtres","Filter anwenden")}</button><button class="action-button" id="resetFilters" type="button">${L("إعادة ضبط","Reset","Restablecer","Réinitialiser","Zurücksetzen")}</button></div></form></aside>
      <section class="search-results-main phase9-results-main"><form class="search-mainbar phase9-search-mainbar" id="searchForm" role="search"><span class="phase9-search-main-icon" aria-hidden="true">⌕</span><input id="searchInput" type="search" maxlength="120" value="${esc(state.query)}" placeholder="${L("ابحث في العناوين أو الأسماء البديلة أو المحتوى أو المصادر...","Search titles, aliases, content or sources...","Busca en títulos, alias, contenido o fuentes...","Rechercher dans les titres, alias, contenus ou sources...","Titel, Aliase, Inhalte oder Quellen durchsuchen...")}" aria-label="${L("ابحث في الموسوعة","Search the hub","Buscar en el portal","Rechercher dans le centre","Im Wissenshub suchen")}" aria-controls="searchSuggestions" aria-expanded="false" autocomplete="off"><button type="submit">${L("بحث","Search","Buscar","Rechercher","Suchen")}</button><div id="searchSuggestions" class="phase9-inline-suggestions" role="listbox" hidden></div></form>
      ${suggestionHtml}<div class="phase9-active-filters">${state.filters.category!=="all"?`<span>${esc(catName(cat(state.filters.category)))}</span>`:""}${state.filters.type!=="all"?`<span>${esc(typeLabel(state.filters.type))}</span>`:""}${state.filters.contentLanguage!=="all"?`<span>${esc(contentLanguageLabel)}</span>`:""}${state.filters.date!=="all"?`<span>${esc(dateLabel)}</span>`:""}${state.filters.publisher!=="all"?`<span>${esc(state.filters.publisher)}</span>`:""}</div>
      <div class="results-summary phase9-results-summary"><span><strong>${rows.length.toLocaleString(numLocale)}</strong> ${L("نتيجة مطابقة","matching results","resultados coincidentes","résultats correspondants","passende Ergebnisse")}</span><span>${L(`عرض ${currentCount} من ${rows.length}`,`Showing ${currentCount} of ${rows.length}`,`Mostrando ${currentCount} de ${rows.length}`,`Affichage de ${currentCount} sur ${rows.length}`,`${currentCount} von ${rows.length} angezeigt`)}</span></div><div class="results-list phase9-results-list">${resultHtml}</div>${state.page<pages?`<div class="phase9-load-more-wrap"><button type="button" class="action-button phase9-load-more" id="loadMoreResults">${L("تحميل المزيد من النتائج","Load more results","Cargar más resultados","Charger plus de résultats","Weitere Ergebnisse laden")} <span>${Math.min(state.perPage,rows.length-currentCount)}</span></button></div>`:""}</section></div>`;
    const searchForm=$("#searchForm"),searchInput=$("#searchInput"),filterForm=$("#filterForm"),suggestions=$("#searchSuggestions");
    let suggestionTimer=0,activeSuggestion=-1;
    function renderInlineSuggestions(query){const value=query.trim();if(!value){suggestions.hidden=true;searchInput.setAttribute("aria-expanded","false");searchInput.removeAttribute("aria-activedescendant");return;}const matches=window.FUNCTIVO_SEARCH?.search(value,{language:state.lang,category:state.filters.category,type:state.filters.type,languageFilter:state.filters.contentLanguage,date:state.filters.date,publisher:state.filters.publisher,sort:"relevance",limit:6})||[];activeSuggestion=-1;searchInput.removeAttribute("aria-activedescendant");if(!matches.length){const correction=window.FUNCTIVO_SEARCH?.suggestCorrection(value)||"";suggestions.innerHTML=`<div class="phase9-suggestion-empty">${correction?L(`لا يوجد تطابق مباشر. جرّب «${esc(correction)}».`,`No exact match. Try “${esc(correction)}”.`,`Sin coincidencia exacta. Prueba «${esc(correction)}».`,`Aucune correspondance exacte. Essayez « ${esc(correction)} ».`,`Keine genaue Übereinstimmung. Versuchen Sie „${esc(correction)}“.`):L("لا توجد اقتراحات مطابقة.","No suggestions found.","No se encontraron sugerencias.","Aucune suggestion trouvée.","Keine Vorschläge gefunden.")}</div>`;}else{suggestions.innerHTML=matches.map((item,index)=>`<a id="phase9InlineSuggestion-${index}" role="option" aria-selected="false" data-suggestion-index="${index}" href="${esc(item.href)}"><strong>${(window.FUNCTIVO_SEARCH?.highlight||esc)(item.displayTitle,value)}</strong><small>${esc(item.kind==="category"?L("مجال معرفي","Knowledge field","Área de conocimiento","Domaine de connaissance","Wissensbereich"):item.kind==="topic"?L("موضوع","Topic","Tema","Sujet","Thema"):item.kind==="record"?L("ملف مرجعي","Reference","Referencia","Référence","Referenz"):L("دليل تقني","Technical directory","Directorio técnico","Annuaire technique","Technisches Verzeichnis"))}</small></a>`).join("");}suggestions.hidden=false;searchInput.setAttribute("aria-expanded","true");}
    searchInput.addEventListener("input",()=>{state.query=searchInput.value.slice(0,120);window.clearTimeout(suggestionTimer);suggestionTimer=window.setTimeout(()=>renderInlineSuggestions(searchInput.value),100);});
    searchInput.addEventListener("keydown",event=>{
      const nodes=$$('[data-suggestion-index]',suggestions);
      if(event.key==="ArrowDown"&&nodes.length){
        event.preventDefault();activeSuggestion=Math.min(nodes.length-1,activeSuggestion+1);
      }else if(event.key==="ArrowUp"&&nodes.length){
        event.preventDefault();activeSuggestion=activeSuggestion<0?nodes.length-1:Math.max(0,activeSuggestion-1);
      }else if(event.key==="Enter"&&!suggestions.hidden&&activeSuggestion>=0&&nodes[activeSuggestion]){
        event.preventDefault();location.href=nodes[activeSuggestion].href;return;
      }else if(event.key==="Escape"){
        suggestions.hidden=true;searchInput.setAttribute("aria-expanded","false");return;
      }else{return;}
      nodes.forEach((node,index)=>{node.setAttribute("aria-selected",String(index===activeSuggestion));node.classList.toggle("is-active",index===activeSuggestion);});
      if(nodes[activeSuggestion])searchInput.setAttribute("aria-activedescendant",nodes[activeSuggestion].id);
      nodes[activeSuggestion]?.scrollIntoView({block:"nearest"});
    });
    $(".phase9-results-list")?.addEventListener("click",event=>{const link=event.target.closest(".phase9-result-row");if(!link)return;window.FUNCTIVO_ANALYTICS?.trackResultOpen({kind:link.dataset.resultKind,category:link.dataset.resultCategory});});
    searchForm.addEventListener("submit",event=>{event.preventDefault();state.query=searchInput.value.trim().slice(0,120);state.page=1;suggestions.hidden=true;const analyticsRows=runSearch();window.FUNCTIVO_ANALYTICS?.trackSearch({queryLength:state.query.length,resultCount:analyticsRows.length,topResultKind:analyticsRows[0]?.kind||"unknown",topResultCategory:analyticsRows[0]?.category||"unknown",filtersUsed:Object.entries(state.filters).some(([key,value])=>key!=="sort"&&value!=="all")});const u=new URL(location.href);if(state.query)u.searchParams.set("q",state.query);else u.searchParams.delete("q");u.searchParams.set("lang",state.lang);history.replaceState({},"",u);renderSearch();$("#searchInput")?.focus();});
    filterForm.addEventListener("submit",event=>{
      event.preventDefault();
      state.filters.category=$("#filterCategory").value;
      state.filters.type=$("#filterType").value;
      state.filters.contentLanguage=$("#filterLanguage").value;
      state.filters.date=$("#filterDate").value;
      state.filters.publisher=$("#filterPublisher").value;
      state.filters.sort=$("#filterSort").value;
      state.page=1;
      const url=new URL(location.href);
      const values={category:state.filters.category,type:state.filters.type,contentLang:state.filters.contentLanguage,date:state.filters.date,publisher:state.filters.publisher};
      Object.entries(values).forEach(([key,value])=>value==="all"?url.searchParams.delete(key):url.searchParams.set(key,value));
      if(state.query)url.searchParams.set("q",state.query);
      url.searchParams.set("lang",state.lang);
      history.replaceState({},"",url);
      const analyticsRows=runSearch();
      window.FUNCTIVO_ANALYTICS?.trackSearch({queryLength:state.query.length,resultCount:analyticsRows.length,topResultKind:analyticsRows[0]?.kind||"unknown",topResultCategory:analyticsRows[0]?.category||"unknown",filtersUsed:Object.entries(state.filters).some(([key,value])=>key!=="sort"&&value!=="all")});
      renderSearch();
    });
    $("#resetFilters").addEventListener("click",()=>{state.filters={category:"all",type:"all",sort:"relevance",tag:"all",contentLanguage:"all",date:"all",publisher:"all"};state.page=1;const u=new URL(location.href);["category","type","date","publisher","contentLang"].forEach(key=>u.searchParams.delete(key));history.replaceState({},"",u);initialCategoryApplied=true;renderSearch();});
    $("#loadMoreResults")?.addEventListener("click",()=>{state.page=Math.min(pages,state.page+1);renderSearch();});
    $("#applyCorrection")?.addEventListener("click",()=>{state.query=correction;state.page=1;const u=new URL(location.href);u.searchParams.set("q",correction);history.replaceState({},"",u);renderSearch();});
  }
  function resultRow(x){
    const c=cat(x.category);
    const href=x.href||(x.kind==="phase4"?`${x.page}.html?id=${encodeURIComponent(x.id)}`:x.kind==="category"?`category.html?id=${encodeURIComponent(x.id)}`:x.kind==="record"?recordHref(x):`topic.html?id=${encodeURIComponent(x.id)}`);
    const title=window.FUNCTIVO_SEARCH?.highlight?window.FUNCTIVO_SEARCH.highlight(x.displayTitle,state.query):esc(x.displayTitle);
    const summary=window.FUNCTIVO_SEARCH?.highlight?window.FUNCTIVO_SEARCH.highlight(x.displaySummary||"",state.query):esc(x.displaySummary||"");
    const date=x.date||x.lastVerified||x.releaseDate||"";
    const source=x.publisher||x.sourcePublishers?.[0]||"";
    return `<a class="result-row phase9-result-row" data-result-kind="${esc(x.kind||"unknown")}" data-result-category="${esc(x.category||"unknown")}" href="${esc(href)}"><span class="result-icon">${esc(x.icon||c?.icon||"⌕")}</span><span class="result-main"><h3>${title}</h3><p>${summary}</p><span class="result-meta"><span>${esc(c?catName(c):L("سجل معرفي","Knowledge record","Registro de conocimiento","Fiche de connaissance","Wissenseintrag"))}</span><span>${esc(x.kind==="category"?L("مجال","Field","Área","Domaine","Bereich"):typeLabel(x.type))}</span>${source?`<span>${esc(source)}</span>`:""}${date?`<span>${esc(date)}</span>`:""}</span></span><span class="result-arrow">↗</span></a>`;
  }
  function emptyState(){return `<div class="empty-state phase9-empty-state"><div class="empty-symbol">⌕</div><h2>${L("لم نعثر على نتائج مطابقة","No matching content","Sin contenido coincidente","Aucun contenu correspondant","Keine passenden Inhalte")}</h2><p>${L("جرّب كلمة أوسع، أو راجع التهجئة، أو أزل أحد عوامل التصفية.","Try a broader term, check the spelling, or remove one of the filters.","Prueba un término más amplio, revisa la ortografía o quita alguno de los filtros.","Essayez un terme plus large, vérifiez l’orthographe ou retirez un filtre.","Versuchen Sie einen breiteren Begriff, prüfen Sie die Schreibweise oder entfernen Sie einen Filter.")}</p><a class="action-button" href="search.html">${L("إعادة البحث","Clear the search","Limpiar búsqueda","Effacer la recherche","Suche zurücksetzen")}</a></div>`;}
  function renderSaved(){
    const title=L("المحفوظات","Your saved knowledge","Tu conocimiento guardado","Vos favoris","Ihr gespeichertes Wissen");
    setTitle(title,L("إدارة المجالات والموضوعات والسجلات المرجعية والبرامج والتعريفات وإصدارات أنظمة التشغيل وأقسام الأجهزة التي حفظتها على هذا الجهاز.","Manage saved knowledge fields, topics, reference records, software, drivers, operating-system releases and device categories.","Gestiona las áreas, temas, registros, software, controladores, sistemas operativos y categorías de dispositivos guardados en este dispositivo.","Gérez vos domaines, sujets, fiches, logiciels, pilotes, systèmes d’exploitation et catégories d’appareils enregistrés sur cet appareil.","Verwalten Sie gespeicherte Wissensbereiche, Themen, Referenzeinträge, Software, Treiber, Betriebssysteme und Gerätekategorien auf diesem Gerät."));
    setBreadcrumbs([{label:L("الرئيسية","Home","Inicio","Accueil","Startseite"),href:"index.html"},{label:title}]);
    const savedCats=DATA.categories.filter(c=>state.savedCategories.has(c.id));
    const savedTopics=TOPICS.filter(x=>state.savedTopics.has(x.id));
    const savedRecords=RECORDS.filter(x=>state.savedRecords.has(x.id));
    const savedPhase4=PHASE4_ITEMS.filter(entry=>state.savedPhase4.has(phase4Key(entry.page,entry.item.id)));
    const savedDevices=DEVICE_SECTIONS.filter(x=>state.savedDeviceSections.has(x.id));
    const total=savedCats.length+savedTopics.length+savedRecords.length+savedPhase4.length+savedDevices.length;
    const savedCardsFor=(kind)=>{
      const cats=(kind==="all"||kind==="categories")?savedCats:[];
      const tops=(kind==="all"||kind==="topics")?savedTopics:[];
      const recs=(kind==="all"||kind==="records")?savedRecords:[];
      const p4=(kind==="all"||kind==="technical")?savedPhase4:[];
      const devices=(kind==="all"||kind==="devices")?savedDevices:[];
      return cats.map(c=>savedCard("category",c.id,catName(c),local(c,"description","descriptionEn"))).join("")+
        tops.map(x=>savedCard("topic",x.id,topicTitle(x),topicSummary(x))).join("")+
        recs.map(x=>savedCard("record",x.id,recordTitle(x),recordSummary(x),x.type)).join("")+
        p4.map(entry=>savedCard("phase4",entry.item.id,local(entry.item,"title","titleEn"),local(entry.item,"summary","summaryEn"),entry.type,entry.page)).join("")+
        devices.map(x=>savedCard("deviceSection",x.id,local(x,"title","titleEn"),local(x,"summary","summaryEn"))).join("");
    };
    const tabs=[
      ["all",L("الكل","All","Todo","Tout","Alle"),total],
      ["categories",L("المجالات","Fields","Áreas","Domaines","Bereiche"),savedCats.length],
      ["topics",L("الموضوعات","Topics","Temas","Sujets","Themen"),savedTopics.length],
      ["records",L("السجلات المرجعية","Reference records","Registros de referencia","Fiches de référence","Referenzeinträge"),savedRecords.length],
      ["technical",L("البرامج والتعريفات والأنظمة","Software, drivers & OS","Software, controladores y SO","Logiciels, pilotes et OS","Software, Treiber & OS"),savedPhase4.length],
      ["devices",L("أقسام الأجهزة","Device categories","Categorías de dispositivos","Catégories d’appareils","Gerätekategorien"),savedDevices.length]
    ];
    const storageNote=L("تُخزّن العناصر المحفوظة محليًا داخل هذا المتصفح وعلى هذا الجهاز. قد يؤدي مسح بيانات الموقع من المتصفح إلى حذفها.","Saved items are stored locally in this browser on this device. Clearing browser site data may remove them.","Los elementos guardados se almacenan localmente en este navegador y dispositivo. Borrar los datos del sitio puede eliminarlos.","Les éléments enregistrés sont stockés localement dans ce navigateur sur cet appareil. Effacer les données du site peut les supprimer.","Gespeicherte Elemente werden lokal in diesem Browser auf diesem Gerät abgelegt. Das Löschen von Websitedaten kann sie entfernen.");
    $("#pageContent").innerHTML=hero({kicker:"YOUR LIBRARY",title:L("مكتبتك <em>المحفوظة</em>","Your saved <em>library</em>","Tu biblioteca <em>guardada</em>","Votre bibliothèque <em>enregistrée</em>","Ihre gespeicherte <em>Bibliothek</em>"),lead:L("احتفظ بالمجالات والموضوعات والملفات المرجعية والسجلات التقنية المهمة في مكتبة واحدة.","Keep fields, topics, reference profiles and technical entries close at hand.","Mantén áreas, temas, perfiles de referencia y registros técnicos importantes en un solo lugar.","Gardez vos domaines, sujets, fiches de référence et entrées techniques à portée de main.","Bewahren Sie Fachgebiete, Themen, Referenzprofile und technische Einträge an einem Ort auf."),mark:"▣",meta:[`${total} ${L("عنصر محفوظ","saved items","elementos guardados","éléments enregistrés","gespeicherte Elemente")}`,L("حفظ محلي","Stored locally","Guardado local","Stockage local","Lokal gespeichert")]})+
      `<p class="saved-storage-note">${esc(storageNote)}</p><div class="saved-tabs" role="tablist" aria-label="${L("فئات المحفوظات","Saved item categories","Categorías guardadas","Catégories enregistrées","Kategorien der gespeicherten Elemente")}">${tabs.map(([id,label,count],index)=>`<button class="saved-tab${index===0?" active":""}" type="button" role="tab" aria-selected="${index===0}" data-saved-tab="${id}">${esc(label)} (${count})</button>`).join("")}</div><div id="savedGrid" class="saved-grid" aria-live="polite">${savedCardsFor("all")||emptyState()}</div>`;
    $$('[data-saved-tab]').forEach(button=>button.addEventListener('click',()=>{
      $$('[data-saved-tab]').forEach(tab=>{const active=tab===button;tab.classList.toggle('active',active);tab.setAttribute('aria-selected',String(active));});
      const html=savedCardsFor(button.dataset.savedTab);
      $("#savedGrid").innerHTML=html||emptyState();
      bindSavedRemove();
    }));
    bindSavedRemove();
  }
  function savedCard(kind,id,title,summary,recordType="",page=""){
    const href=kind==="category"?`category.html?id=${encodeURIComponent(id)}`:
      kind==="record"?`record.html?type=${encodeURIComponent(recordType)}&id=${encodeURIComponent(record(id)?.slug||id)}&lang=${encodeURIComponent(state.lang)}`:
      kind==="phase4"?`${encodeURIComponent(page)}.html?id=${encodeURIComponent(id)}#item-${encodeURIComponent(id)}`:
      kind==="deviceSection"?`devices.html#device-${encodeURIComponent(id)}`:
      `topic.html?id=${encodeURIComponent(id)}`;
    const label=kind==="category"?L("مجال معرفي","KNOWLEDGE FIELD","ÁREA DE CONOCIMIENTO","DOMAINE DE CONNAISSANCE","WISSENSBEREICH"):
      kind==="record"?typeLabel(recordType):
      kind==="phase4"?typeLabel(recordType):
      kind==="deviceSection"?L("قسم أجهزة","DEVICE CATEGORY","CATEGORÍA DE DISPOSITIVOS","CATÉGORIE D’APPAREILS","GERÄTEKATEGORIE"):
      typeLabel(topic(id)?.type||"");
    const removeKey=kind==="phase4"?`phase4:${page}:${id}`:`${kind}:${id}`;
    return `<article class="saved-item"><div><div class="topic-type">${esc(label)}</div><h3>${esc(title)}</h3><p>${esc(summary)}</p></div><div class="saved-item-actions"><a class="action-button" href="${href}">${L("فتح","Open","Abrir","Ouvrir","Öffnen")} ↗</a><button type="button" data-remove-saved="${esc(removeKey)}">${L("إزالة","Remove","Quitar","Retirer","Entfernen")}</button></div></article>`;
  }
  function removeSavedKey(value){
    const parts=String(value||"").split(":");
    const kind=parts.shift();
    if(kind==="category")state.savedCategories.delete(parts.join(":"));
    else if(kind==="topic")state.savedTopics.delete(parts.join(":"));
    else if(kind==="record")state.savedRecords.delete(parts.join(":"));
    else if(kind==="phase4"){const page=parts.shift();state.savedPhase4.delete(phase4Key(page,parts.join(":")));}
    else if(kind==="deviceSection")state.savedDeviceSections.delete(parts.join(":"));
    saveState();
  }
  function bindSavedRemove(){$$('[data-remove-saved]').forEach(button=>button.addEventListener('click',()=>{removeSavedKey(button.dataset.removeSaved);renderSaved();}));}
  function toggleSave(value){
    const parts=String(value||"").split(":");
    const kind=parts.shift();
    let set,id,key,valid=false;
    if(kind==="category"){id=parts.join(":");set=state.savedCategories;valid=Boolean(cat(id));key=id;}
    else if(kind==="topic"){id=parts.join(":");set=state.savedTopics;valid=Boolean(topic(id));key=id;}
    else if(kind==="record"){id=parts.join(":");set=state.savedRecords;valid=Boolean(record(id));key=id;}
    else if(kind==="phase4"){const page=parts.shift();id=parts.join(":");set=state.savedPhase4;valid=Boolean(phase4Entry(page,id));key=phase4Key(page,id);}
    else if(kind==="deviceSection"){id=parts.join(":");set=state.savedDeviceSections;valid=Boolean(deviceSection(id));key=id;}
    if(!valid||!set)return;
    const remove=set.has(key);remove?set.delete(key):set.add(key);saveState();
    toast(L(remove?"أُزيل من المحفوظات":"أُضيف إلى المحفوظات",remove?"Removed from saved":"Added to saved",remove?"Eliminado de guardados":"Añadido a guardados",remove?"Retiré des favoris":"Ajouté aux favoris",remove?"Aus Gespeicherten entfernt":"Zu Gespeicherten hinzugefügt"));
    renderCurrent();
  }
  async function copyDirectLink(relativeUrl){
    const absoluteUrl=new URL(relativeUrl,location.href).href;
    try{
      if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(absoluteUrl);toast(L("تم نسخ الرابط المباشر","Direct link copied","Enlace directo copiado","Lien direct copié","Direktlink kopiert"));return;}
      const field=document.createElement("textarea");field.value=absoluteUrl;field.setAttribute("readonly","");field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();
      const copied=document.execCommand("copy");field.remove();
      toast(copied?L("تم نسخ الرابط المباشر","Direct link copied","Enlace directo copiado","Lien direct copié","Direktlink kopiert"):L("انسخ العنوان من شريط المتصفح","Copy the address from the browser bar","Copia la dirección de la barra del navegador","Copiez l’adresse depuis la barre du navigateur","Adresse aus der Browserzeile kopieren"));
    }catch{toast(L("تعذر النسخ؛ استخدم عنوان الصفحة في المتصفح","Copy failed; use the browser address","Error al copiar; usa la dirección del navegador","Échec de la copie ; utilisez l’adresse du navigateur","Kopieren fehlgeschlagen; nutzen Sie die Browseradresse"));}
  }
  async function share(title,description){const data={title:`Functivo Knowledge Hub — ${title}`,text:description,url:location.href};try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href);toast(L("تم نسخ الرابط","Link copied","Enlace copiado","Lien copié","Link kopiert"));}else toast(L("انسخ الرابط من شريط العنوان","Copy the URL from your browser","Copia la URL de tu navegador","Copiez l’URL depuis votre navigateur","URL aus der Browserzeile kopieren"));}catch(e){if(e.name!=="AbortError")toast(L("تعذرت المشاركة","Sharing failed","No se pudo compartir","Échec du partage","Teilen fehlgeschlagen"));}}
  function renderNotFound(){let robots=$("meta[name=robots]");if(!robots){robots=document.createElement("meta");robots.name="robots";document.head.append(robots);}robots.content="noindex,follow";$("#pageContent").innerHTML=`<div class="empty-state"><div class="empty-symbol">404</div><h2>${L("هذه الصفحة غير متاحة","This page is not available","Esta página no está disponible","Cette page n’est pas disponible","Diese Seite ist nicht verfügbar")}</h2><p>${L("قد يكون الرابط غير صحيح أو أن هذا المحتوى غير موجود بعد.","The link may be incorrect or the item may not exist yet.","Es posible que el enlace sea incorrecto o que el contenido aún no exista.","Le lien est peut-être incorrect ou ce contenu n’existe pas encore.","Der Link ist möglicherweise fehlerhaft oder dieser Inhalt existiert noch nicht.")}</p><p><a class="action-button primary" href="index.html">${L("العودة للرئيسية","Return home","Volver al inicio","Retour à l’accueil","Zur Startseite")}</a></p></div>`;}
  function renderCurrent(){const path=location.pathname.toLowerCase();if(path.endsWith("category.html"))renderCategory(params.get("id"));else if(path.endsWith("topic.html"))renderTopic(params.get("id"));else if(path.endsWith("record.html"))renderRecord(params.get("type"),params.get("id"));else if(path.endsWith("catalog.html"))renderCatalog();else if(path.endsWith("search.html"))renderSearch();else if(path.endsWith("saved.html"))renderSaved();else renderNotFound();updateSavedCount();$("#currentYear").textContent=String(new Date().getFullYear());}
  document.addEventListener("load",e=>{const img=e.target;if(!(img instanceof HTMLImageElement)||!img.dataset.photoImage)return;const status=img.closest(".record-photo-panel")?.querySelector("[data-photo-status]")||img.closest(".record-photo-visual")?.querySelector("[data-photo-status]");if(!status)return;const remote=img.dataset.fallbackApplied==="1";status.dataset.state=remote?"remote":"local";status.textContent=img.dataset.photoType==="illustration"?(img.dataset.photoOrigin==="functivo"?L("تم تحميل الرسم التوضيحي الأصلي من Functivo.","Original Functivo illustration loaded.","Ilustración original de Functivo cargada.","Illustration originale Functivo chargée.","Original-Illustration von Functivo geladen."):L("تم تحميل الصورة التوضيحية.","Illustrative image loaded.","Imagen ilustrativa cargada.","Image d’illustration chargée.","Illustrationsbild geladen.")):img.dataset.photoSource==="official-hp"?L("تم تحميل صورة المنتج الرسمية من HP.","Official HP product image loaded.","Imagen oficial del producto HP cargada.","Image officielle du produit HP chargée.","Offizielles HP-Produktbild geladen."):remote?L("تم عرض الصورة من مصدر Wikimedia الموثق.","Photo loaded from the verified Wikimedia source.","Fotografía cargada desde la fuente verificada de Wikimedia.","Photographie chargée depuis la source Wikimedia vérifiée.","Foto aus der verifizierten Wikimedia-Quelle geladen."):L("تم تحميل الصورة المحلية بنجاح.","Local photo loaded successfully.","Fotografía local cargada correctamente.","Photographie locale chargée avec succès.","Lokales Foto erfolgreich geladen.");},true);
  document.addEventListener("error",e=>{const img=e.target;if(!(img instanceof HTMLImageElement)||!img.dataset.photoImage)return;if(!img.dataset.fallbackApplied&&img.dataset.fallbackSrc){img.dataset.fallbackApplied="1";img.removeAttribute("srcset");img.removeAttribute("sizes");img.src=img.dataset.fallbackSrc;return;}img.hidden=true;const parent=img.closest(".record-photo-open,.record-photo-visual,.record-image-gallery-item");const failure=parent?.querySelector(".photo-load-failure");if(failure)failure.hidden=false;const status=img.closest(".record-photo-panel")?.querySelector("[data-photo-status]")||img.closest(".record-photo-visual")?.querySelector("[data-photo-status]");if(status){status.dataset.state="error";status.textContent=img.dataset.photoType==="illustration"?L("الصورة التوضيحية غير متاحة. تحقق من ملف الصورة.","Illustrative image unavailable. Check the image file.","Imagen ilustrativa no disponible. Verifica el archivo de imagen.","Image d’illustration indisponible. Vérifiez le fichier.","Illustrationsbild nicht verfügbar. Prüfen Sie die Bilddatei."):img.dataset.photoSource==="official-hp"?L("تعذر تحميل الصورة من HP. تحقق من إمكانية الوصول إلى موقع HP.","HP image could not be loaded. Check access to HP.com.","No se pudo cargar la imagen de HP. Verifica el acceso a HP.com.","Impossible de charger l’image HP. Vérifiez l’accès à HP.com.","HP-Bild konnte nicht geladen werden. Prüfen Sie den Zugriff auf HP.com."):L("الصورة غير متاحة. تحقق من الاتصال بالإنترنت ثم أعد مزامنة الصور.","Image unavailable. Check Internet access and rerun the image synchronization.","Imagen no disponible. Verifica la conexión y vuelve a sincronizar las imágenes.","Image indisponible. Vérifiez la connexion et relancez la synchronisation.","Bild nicht verfügbar. Prüfen Sie die Internetverbindung und synchronisieren Sie die Bilder erneut.");}},true);
  document.addEventListener("click",e=>{
    const deckButton=e.target.closest("[data-deck-control]");
    if(deckButton){
      const track=document.getElementById(deckButton.dataset.deckTarget);
      const cards=track?[...track.querySelectorAll(".stack-card")]:[];
      if(cards.length){
        const rect=track.getBoundingClientRect(),center=rect.left+rect.width/2;
        let index=0,distance=Number.POSITIVE_INFINITY;
        cards.forEach((card,i)=>{const r=card.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-center);if(d<distance){distance=d;index=i;}});
        const next=Math.max(0,Math.min(cards.length-1,index+Number(deckButton.dataset.deckStep||0)));
        const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        cards[next].scrollIntoView({behavior:reduced?"auto":"smooth",block:"nearest",inline:"center"});
      }
      return;
    }
    const copyButton=e.target.closest("[data-copy-record-link]");
    if(copyButton){copyDirectLink(copyButton.dataset.copyRecordLink);return;}
    const b=e.target.closest("[data-toggle-save],[data-share]");
    if(!b)return;
    if(b.matches("[data-toggle-save]"))toggleSave(b.dataset.toggleSave);
    if(b.matches("[data-share]"))share(b.dataset.share,b.dataset.description||"");
  });
  loadSaved();setupHeader();setLanguage(state.lang);
})();
