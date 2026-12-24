(() => {
  "use strict";
  const DATA=window.FUNCTIVO_DATA, TAX=window.FUNCTIVO_TAXONOMY, I18N=window.FUNCTIVO_I18N, RECORDS=(window.FUNCTIVO_RECORDS?.records||[]).filter(record=>window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(record)===true), P4=window.FUNCTIVO_PHASE4||{software:[],drivers:[],operatingSystems:[]};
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
  const t=(key)=>I18N[state.lang]?.[key]??I18N.ar[key]??key;
  const esc=(v)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const rich=(v)=>esc(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
  const cat=id=>DATA.categories.find(x=>x.id===id);
  const topic=id=>TOPICS.find(x=>x.id===id);
  const record=id=>RECORDS.find(x=>x.id===id||x.slug===id);
  const phase4Entry=(page,id)=>PHASE4_ITEMS.find(entry=>entry.page===page&&entry.item.id===id);
  const deviceSection=id=>DEVICE_SECTIONS.find(entry=>entry.id===id);
  const phase4Key=(page,id)=>`${page}:${id}`;
  const local=(obj,ar,en)=>state.lang==="en"?(obj[en]||obj[ar]):obj[ar];
  const recordTitle=x=>local(x,"title","titleEn"), recordSummary=x=>local(x,"summary","summaryEn");
  const catName=c=>local(c,"name","en"), topicTitle=x=>local(x,"title","titleEn"), topicSummary=x=>local(x,"summary","summaryEn");
  const categorySaved=id=>state.savedCategories.has(id), topicSaved=id=>state.savedTopics.has(id), recordSaved=id=>state.savedRecords.has(id);
  function norm(v){return String(v||"").toLocaleLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[ـ]/g,"").replace(/[^\p{L}\p{N}\s_-]/gu," ").replace(/\s+/g," ").trim();}
  function readSavedSet(key,validator){try{const value=JSON.parse(localStorage.getItem(key)||"[]");return new Set(Array.isArray(value)?value.filter(validator):[]);}catch{return new Set();}}
  function loadSaved(){
    state.savedCategories=readSavedSet(CATEGORY_KEY,id=>Boolean(cat(id)));
    state.savedTopics=readSavedSet(TOPIC_KEY,id=>Boolean(topic(id)));
    state.savedRecords=readSavedSet(RECORD_KEY,id=>Boolean(record(id)));
    state.savedPhase4=readSavedSet(PHASE4_KEY,key=>{const [page,...rest]=String(key).split(":");return Boolean(phase4Entry(page,rest.join(":")));});
    state.savedDeviceSections=readSavedSet(DEVICE_KEY,id=>Boolean(deviceSection(id)));
  }
  function saveState(){try{localStorage.setItem(CATEGORY_KEY,JSON.stringify([...state.savedCategories]));localStorage.setItem(TOPIC_KEY,JSON.stringify([...state.savedTopics]));localStorage.setItem(RECORD_KEY,JSON.stringify([...state.savedRecords]));localStorage.setItem(PHASE4_KEY,JSON.stringify([...state.savedPhase4]));localStorage.setItem(DEVICE_KEY,JSON.stringify([...state.savedDeviceSections]));}catch{toast(state.lang==="en"?"Browser storage is unavailable":"التخزين المحلي غير متاح");}updateSavedCount();}
  function updateSavedCount(){const node=$("#savedCount");if(node)node.textContent=String(state.savedCategories.size+state.savedTopics.size+state.savedRecords.size+state.savedPhase4.size+state.savedDeviceSections.size);}
  function toast(message){const region=$("#toastRegion");if(!region)return;const node=document.createElement("div");node.className="toast-message";node.textContent=message;region.append(node);setTimeout(()=>node.remove(),2800);}
  function translatePageShell(){const dictionary=I18N[state.lang]||I18N.ar;$$("[data-t]").forEach(node=>{const value=dictionary[node.dataset.t];if(typeof value==="string")node.textContent=value;});$$("[data-t-aria]").forEach(node=>{const value=dictionary[node.dataset.tAria];if(typeof value==="string")node.setAttribute("aria-label",value);});const menu=$("#mobileMenuButton");if(menu)menu.setAttribute("aria-label",dictionary.menuOpen);}
  function setLanguage(lang){if(!I18N[lang])return;state.lang=lang;const localeUrl=new URL(location.href);localeUrl.searchParams.set("lang",lang);history.replaceState({},"",localeUrl);try{localStorage.setItem(LANG_KEY,lang);}catch{}document.documentElement.lang=lang;document.documentElement.dir=I18N[lang].direction;document.body.classList.toggle("page-en",lang==="en");const label=$("#languageLabel");if(label)label.textContent=I18N[lang].langName;$$("[data-lang]").forEach(b=>b.classList.toggle("selected",b.dataset.lang===lang));translatePageShell();updateSavedCount();renderCurrent();window.FUNCTIVO_UPDATE_SEO?.({lang:state.lang,title:document.title,description:$("meta[name=description]")?.content||""});}
  function setupHeader(){const langButton=$("#languageButton"),popover=$("#languagePopover"),menu=$("#mobileMenuButton");if(langButton&&popover){langButton.addEventListener("click",()=>{popover.hidden=!popover.hidden;langButton.setAttribute("aria-expanded",String(!popover.hidden));});popover.addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(!b)return;setLanguage(b.dataset.lang);popover.hidden=true;langButton.setAttribute("aria-expanded","false");});document.addEventListener("click",e=>{if(!e.target.closest(".language-menu-wrap")){popover.hidden=true;langButton.setAttribute("aria-expanded","false");}});}if(menu){const nav=$("#mainNavigation");menu.addEventListener("click",()=>{if(!nav)return;const open=!nav.classList.contains("is-open");nav.classList.toggle("is-open",open);menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",I18N[state.lang][open?"menuClose":"menuOpen"]);});nav?.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("is-open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label",I18N[state.lang].menuOpen);}});}document.addEventListener("keydown",e=>{if(e.key==="Escape"&&popover){popover.hidden=true;langButton?.setAttribute("aria-expanded","false");if(menu){menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label",I18N[state.lang].menuOpen);$("#mainNavigation")?.classList.remove("is-open");}}});}
  function setTitle(title,description){document.title=`${title} | Functivo Knowledge Hub`;const meta=$("meta[name=description]");if(meta)meta.content=description.slice(0,155);const schema={"@context":"https://schema.org","@type":"WebPage","name":title,"description":description,"inLanguage":state.lang};const schemaNode=$("#pageSchema");if(schemaNode)schemaNode.textContent=JSON.stringify(schema);window.FUNCTIVO_UPDATE_SEO?.({lang:state.lang,title:document.title,description:description.slice(0,155)});}
  function setBreadcrumbs(items){$("#breadcrumbs").innerHTML=items.map((it,i)=>`${i?'<span>›</span>':''}${it.href?`<a href="${esc(it.href)}">${esc(it.label)}</a>`:`<span>${esc(it.label)}</span>`}`).join("");}
  function hero({kicker,title,lead,mark,meta=[]}){return `<section class="page-hero"><div><div class="page-kicker">${esc(kicker)}</div><h1>${title}</h1><p class="page-lead">${esc(lead)}</p><div class="page-hero-meta">${meta.map(x=>`<span class="meta-pill">${esc(x)}</span>`).join("")}</div></div><div class="hero-mark" aria-hidden="true">${esc(mark||"F")}</div></section>`;}
  function actionButtons(kind,id,saved,title,description,directUrl=""){
    const saveLabel=state.lang==="en"?(saved?"Remove saved":"Save page"):(saved?"إزالة من المحفوظات":"حفظ الصفحة");
    const copyLabel=state.lang==="en"?"Copy direct link":"نسخ الرابط المباشر";
    const copyButton=kind==="record"&&directUrl?`<button class="action-button" type="button" data-copy-record-link="${esc(directUrl)}">⧉ ${copyLabel}</button>`:"";
    return `<div class="toolbar-actions"><button class="action-button${saved?' is-active':''}" type="button" data-toggle-save="${esc(kind)}:${esc(id)}" aria-pressed="${saved}">▣ ${saveLabel}</button><button class="action-button" type="button" data-share="${esc(title)}" data-description="${esc(description)}">↗ ${state.lang==="en"?"Share":"مشاركة"}</button>${copyButton}</div>`;
  }
  function topicCard(x){const c=cat(x.category);return `<a class="topic-card" href="topic.html?id=${encodeURIComponent(x.id)}"><div><div class="topic-card-top"><span class="topic-type">${esc(typeLabel(x.type))}</span><span class="topic-card-icon">${esc(c?.icon||"⌕")}</span></div><h3>${esc(topicTitle(x))}</h3><p>${esc(topicSummary(x))}</p></div><div class="topic-card-bottom"><b>${esc(catName(c))}</b><span>${state.lang==="en"?"Explore →":"استكشف ←"}</span></div></a>`;}
  function typeLabel(type){const ar={definition:"تعريف ومفهوم",company:"شركة",brand:"علامة تجارية",device:"جهاز ومعدة",product:"منتج",driver:"تعريف ودعم",software:"برنامج وتطبيق",os:"نظام تشغيل", "os-update":"تحديث نظام تشغيل", technology:"تقنية",finance:"مال واقتصاد",science:"علوم",education:"تعليم",geography:"جغرافيا",industry:"صناعة",sports:"رياضة وترفيه"};const en={definition:"Definition",company:"Company",brand:"Brand",device:"Device",product:"Product",driver:"Driver & support",software:"Software",os:"Operating system", "os-update":"OS update", technology:"Technology",finance:"Finance",science:"Science",education:"Education",geography:"Geography",industry:"Industry",sports:"Sports"};return (state.lang==="en"?en:ar)[type]||type;}
  function phase4CategoryShortcut(id){
    const map={software:["software.html","phase4SoftwareTitle","phase4SoftwareText"],drivers:["drivers.html","phase4DriversTitle","phase4DriversText"],"operating-systems":["operating-systems.html","phase4OsTitle","phase4OsText"]};
    const item=map[id];if(!item)return "";
    return `<section class="phase4-category-cta"><div><div class="section-kicker">${state.lang==="en"?"PHASE 04 · OFFICIAL CATALOGS":"المرحلة الرابعة · أدلة المصادر الرسمية"}</div><h2>${esc(t(item[1]))}</h2><p>${esc(t(item[2]))}</p></div><a class="action-button primary" href="${item[0]}">${state.lang==="en"?"Open directory":"فتح الدليل"} ↗</a></section>`;
  }
  function renderCategory(id){const c=cat(id);if(!c){renderNotFound();return;}const records=TOPICS.filter(x=>x.category===id);const name=catName(c),desc=local(c,"description","descriptionEn"),topicsByGroup=new Map();records.forEach(x=>{if(!topicsByGroup.has(x.group))topicsByGroup.set(x.group,[]);topicsByGroup.get(x.group).push(x);});const groups=[...topicsByGroup.entries()];
    setTitle(name,desc);setBreadcrumbs([{label:state.lang==="en"?"Home":"الرئيسية",href:"index.html"},{label:state.lang==="en"?"Knowledge fields":"المجالات المعرفية",href:"index.html#knowledge-sections"},{label:name}]);
    $("#pageContent").innerHTML=hero({kicker:`${c.number} / 13 · ${c.en}`,title:esc(name),lead:desc,mark:c.icon,meta:[`${records.length} ${state.lang==="en"?"topics":"موضوعات"}`,state.lang==="en"?"Knowledge field":"مجال معرفي"]})+
      `<div class="page-toolbar"><div class="toolbar-copy"><strong>${state.lang==="en"?"Explore this field":"استكشف هذا المجال"}</strong><span>${state.lang==="en"?"Browse topics grouped by subject":"تصفّح الموضوعات مرتبة حسب التخصص"}</span></div>${actionButtons("category",id,categorySaved(id),name,desc)}</div>
      <div class="category-intro-grid"><section class="info-panel"><h2>${state.lang==="en"?"About this field":"عن هذا المجال"}</h2><p>${esc(local(c,"detail","detailEn"))}</p></section><section class="info-panel"><h2>${state.lang==="en"?"Included subjects":"الموضوعات التي يشملها"}</h2><div class="tag-list">${local(c,"topics","topicsEn").map(x=>`<span>${esc(x)}</span>`).join("")}</div></section></div>
      <div class="page-toolbar"><div class="toolbar-copy"><strong>${state.lang==="en"?"Browse topics":"تصفح الموضوعات"}</strong><span>${state.lang==="en"?"Select a topic to open its knowledge page":"اختر موضوعًا لفتح صفحة المعرفة الخاصة به"}</span></div><a class="action-button" href="search.html?category=${encodeURIComponent(id)}">${state.lang==="en"?"Filter this field":"تصفية هذا المجال"} ↗</a></div>
      <div class="topic-groups">${groups.map(([group,list])=>`<section class="topic-group"><div class="group-heading"><h2>${esc(state.lang==="en"?list[0].groupEn:group)}</h2><span>${list.length} ${state.lang==="en"?"topics":"موضوعات"}</span></div><div class="topic-grid">${list.map(topicCard).join("")}</div></section>`).join("")}</div>
      ${entitySection(id)}
      ${phase4CategoryShortcut(id)}
      <section class="closing-cta" style="margin-top:44px;margin-bottom:0"><div class="closing-content"><div class="section-kicker">${state.lang==="en"?"Go deeper":"تعمّق أكثر"}</div><h2>${state.lang==="en"?"Find a precise answer through search":"اعثر على موضوع محدد عبر البحث المتقدم"}</h2><p>${state.lang==="en"?"Search across indexed topics and filter by field or content type.":"ابحث داخل الموضوعات المفهرسة، وصفِّ النتائج حسب المجال أو نوع المحتوى."}</p></div><a class="closing-button" href="search.html?category=${encodeURIComponent(id)}">${state.lang==="en"?"Advanced search":"البحث المتقدم"} ↗</a></section>`;
  }
  function renderTopic(id){
    const x=topic(id);if(!x){renderNotFound();return;}
    const c=cat(x.category),title=topicTitle(x),summary=topicSummary(x),currentTags=new Set((x.tags||[]).map(norm)),related=TOPICS.filter(t=>t.id!==x.id).map(t=>({topic:t,score:(t.tags||[]).reduce((sum,tag)=>sum+(currentTags.has(norm(tag))?1:0),0)+(t.category===x.category?2:0)+(t.group===x.group?1:0)})).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||topicTitle(a.topic).localeCompare(topicTitle(b.topic),state.lang)).slice(0,3).map(item=>item.topic),detail=TOPIC_DETAILS[id];
    setTitle(title,summary);
    setBreadcrumbs([{label:state.lang==="en"?"Home":"الرئيسية",href:"index.html"},{label:catName(c),href:`category.html?id=${encodeURIComponent(c.id)}`},{label:title}]);
    const overview=detail?(state.lang==="en"?detail.overviewEn:detail.overviewAr):local(x,"content","contentEn");
    const points=detail?(state.lang==="en"?detail.pointsEn:detail.pointsAr):[];
    const uses=detail?(state.lang==="en"?detail.usesEn:detail.usesAr):[];
    const note=detail?(state.lang==="en"?detail.noteEn:detail.noteAr):(state.lang==="en"?"This is an introductory educational overview. Check authoritative references for current or specialist decisions.":"هذا عرض تعليمي تمهيدي. راجع المراجع الرسمية عند الحاجة إلى قرار متخصص أو معلومة حديثة.");
    const labels=state.lang==="en"?{definition:"What does this topic mean?",scope:"Core dimensions",use:"Where is it useful?",terms:"Related terms",note:"Important context",overview:"Expanded topic overview"}:{definition:"ما المقصود بـ",scope:"المحاور الأساسية للموضوع",use:"أين تظهر أهميته وتطبيقاته؟",terms:"مصطلحات مرتبطة",note:"نقاط مهمة ينبغي الانتباه إليها",overview:"شرح موسّع للموضوع"};
    const topicPoints=points.length?`<section class="topic-deep-section"><div class="topic-section-heading"><span class="section-kicker">${state.lang==="en"?"KEY DIMENSIONS":"أهم الجوانب"}</span><h3>${labels.scope}</h3></div><div class="topic-detail-grid">${points.map((point,i)=>`<div class="topic-detail-card"><span class="topic-detail-number">0${i+1}</span><p>${rich(point)}</p></div>`).join("")}</div></section>`:"";
    const topicUses=uses.length?`<section class="topic-deep-section topic-use-section"><div class="topic-section-heading"><span class="section-kicker">${state.lang==="en"?"PRACTICAL CONTEXT":"في الواقع العملي"}</span><h3>${labels.use}</h3></div><ul class="topic-use-list">${uses.map(use=>`<li>${esc(use)}</li>`).join("")}</ul></section>`:"";
    const topicTerms=(x.tags||[]).map(tag=>`<span>${esc(tag)}</span>`).join("");
    const sourceLine=state.lang==="en"?"This page provides a structured general explanation. Topic-specific citations and dated source checks should accompany claims that can change.":"هذه الصفحة تقدم شرحًا عامًا منظمًا. ينبغي إرفاق مراجع خاصة بالموضوع وتواريخ تحقق للادعاءات التي يمكن أن تتغير.";
    const noteHeading=state.lang==="en"?"What should you keep in mind?":"ما الذي ينبغي الانتباه إليه؟";
    const readingGuide=state.lang==="en"?"This section expands the short definition into a practical explanation, highlighting the topic’s main dimensions, uses and boundaries.":"يحوّل هذا القسم التعريف المختصر إلى شرح أوسع، ويعرض الجوانب الرئيسية للموضوع وأهم تطبيقاته والحدود التي ينبغي مراعاتها عند فهمه أو استخدام معلوماته.";
    $("#pageContent").innerHTML=hero({kicker:`${typeLabel(x.type)} · ${c.en}`,title:esc(title),lead:summary,mark:c.icon,meta:[catName(c),state.lang==="en"?"Knowledge topic":"موضوع معرفي"]})+
      `<div class="page-toolbar"><div class="toolbar-copy"><strong>${state.lang==="en"?"Topic overview":"نظرة عامة على الموضوع"}</strong><span>${state.lang==="en"?"A detailed explanation, key dimensions and practical context":"شرح مفصل ومحاور أساسية وتطبيقات عملية"}</span></div>${actionButtons("topic",id,topicSaved(id),title,summary)}</div>
      <div class="topic-layout"><article class="article-panel topic-article-panel">
        <section class="topic-overview-block"><span class="section-kicker">${labels.overview}</span><h2>${labels.definition} ${esc(title)}${state.lang==="en"?"?":"؟"}</h2><p class="topic-intro-copy">${esc(summary)}</p><p class="topic-overview-long">${rich(overview)}</p><p class="topic-reading-guide">${readingGuide}</p></section>
        ${topicPoints}${topicUses}
        <section class="topic-caution-block"><h3>${noteHeading}</h3><p>${esc(note)}</p></section>
        <section class="topic-tags-block"><h3>${labels.terms}</h3><div class="tag-list">${topicTerms}</div></section>
        <div class="article-note"><strong>${state.lang==="en"?"Content and verification note":"ملاحظة حول المحتوى والتحقق"}</strong><p>${sourceLine}</p></div>
      </article>
      <aside class="article-sidebar"><section class="sidebar-panel"><h3>${state.lang==="en"?"Topic details":"تفاصيل الموضوع"}</h3><div class="tag-list"><span>${esc(typeLabel(x.type))}</span><span>${esc(catName(c))}</span></div><a class="related-link" href="category.html?id=${encodeURIComponent(c.id)}">${state.lang==="en"?"Open field page":"الانتقال إلى صفحة المجال"} ↗</a></section><section class="sidebar-panel"><h3>${state.lang==="en"?"Related topics":"موضوعات مرتبطة"}</h3><div class="related-links">${related.map(r=>`<a class="related-link" href="topic.html?id=${encodeURIComponent(r.id)}"><span>${esc(topicTitle(r))}</span><span>↗</span></a>`).join("")}</div></section><section class="sidebar-panel"><h3>${state.lang==="en"?"Explore further":"استكشف المزيد"}</h3><p class="source-disclaimer">${state.lang==="en"?"Use search to discover other subjects across all knowledge fields.":"استخدم البحث لاكتشاف موضوعات أخرى عبر جميع المجالات المعرفية."}</p><a class="action-button" href="search.html">${state.lang==="en"?"Search the hub":"ابحث في الموسوعة"} ↗</a></section></aside></div>`;
  }
  const recordKinds=["definition","company","brand","device","product"];
  function recordHref(x){return `record.html?type=${encodeURIComponent(x.type)}&id=${encodeURIComponent(x.slug||x.id)}&lang=${encodeURIComponent(state.lang)}`;}
  function photoFreshnessLabel(image){
    const status=image?.freshnessStatus;
    const labels={
      "within-2024-2026-window":state.lang==="en"?"Within preferred 2024–2026 window":"ضمن نافذة الحداثة 2024–2026",
      "historical-example":state.lang==="en"?"Historical example — not current hardware":"مثال تاريخي — ليس عتادًا حديثًا",
      "refresh-recommended":state.lang==="en"?"Older photo — refresh recommended":"صورة أقدم — يُوصى بتحديثها"
    };
    if(image?.kind==="official-product-image") return state.lang==="en"?"Official HP product image; capture date not published":"صورة منتج رسمية من HP؛ تاريخ التصوير غير منشور";
    return labels[status]||(state.lang==="en"?"Date/freshness review required":"تاريخ الصورة يحتاج مراجعة");
  }
  function photoDateBasisLabel(image){
    return image?.photoDateBasis==="source-reported-capture-date"
      ?(state.lang==="en"?"Capture date in image metadata":"تاريخ الالتقاط في بيانات الصورة")
      :(state.lang==="en"?"Date stated on the source file page":"التاريخ المذكور في صفحة الملف بالمصدر");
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
    if(image?.sourceUrl)return {url:image.sourceUrl,imageUrl:image.displayUrl||image.originalUrl,label:state.lang==="en"?"External image reference":"مرجع الصورة الخارجي",labelEn:"External image reference",embedded:false};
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
    const subLabel=catText&&catText!==typeText?catText:(state.lang==="en"?"Verified reference":"مرجع معرفي موثق");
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
        ?(state.lang==="en"?"Structured conceptual badge — verified reference content and sources below.":"بطاقة بصرية مفاهيمية موحدة — البيانات والمراجع الرسمية الموثقة معروضة أدناه.")
        :(state.lang==="en"?"Unified category visual — verified specifications and official sources below.":"بطاقة بصرية موحدة للمجال — البيانات والمصادر الرسمية الموثقة معروضة أدناه.");
      const refAction=!isConcept&&ref?.url
        ?`<div class="photo-source-actions photo-reference-actions"><a class="action-button primary" href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(local(ref,"label","labelEn")||(state.lang==="en"?"Open official reference":"فتح المرجع الرسمي"))} ↗</a></div>`
        :"";
      const aria=local(x,"imageAlt","imageAltEn")||`${heading} — ${typeText}`;
      return `<section class="record-visual-panel record-concept-panel fkh-unified-panel fkh-theme-${theme}" role="region" aria-label="${esc(aria)}"><div class="record-concept-orbit" aria-hidden="true">${unifiedVisualMark(x)}</div><div class="record-concept-copy"><span class="record-concept-badge">${esc(typeText)}${catText&&catText!==typeText?` · ${esc(catText)}`:""}</span><h2>${esc(heading)}</h2><p>${esc(description)}</p><small>${esc(footnote)}</small>${refAction}</div></section>`;
    }
    const alt=local(image,"alt","altEn");
    const caption=local(image,"caption","captionEn");
    const originalWidth=Number(image.width||0),originalHeight=Number(image.height||0);
    const displayWidth=Number(image.displayWidth||image.width||0),displayHeight=Number(image.displayHeight||image.height||0);
    const resolution=originalWidth>0&&originalHeight>0?`${originalWidth.toLocaleString("en-US")} × ${originalHeight.toLocaleString("en-US")} px`:(state.lang==="en"?"Not available":"غير متاحة");
    const displayResolution=displayWidth>0&&displayHeight>0?`${displayWidth.toLocaleString("en-US")} × ${displayHeight.toLocaleString("en-US")} px`:(state.lang==="en"?"Not available":"غير متاحة");
    const photoDate=`${image.photoDate||(state.lang==="en"?"Not stated by source":"غير مذكور في المصدر")} · ${photoDateBasisLabel(image)}`;
    const reviewDate=image.lastReviewedAt||image.verifiedAt||"—";
    const originalHref=image.originalUrl||image.assetPath;
    const fallback=image.displayUrl?` data-fallback-src="${esc(image.displayUrl)}"`:"";
    const fitClass=image.fit==="contain"?" image-fit-contain":"";
    const dimensionAttrs=displayWidth>0&&displayHeight>0?` width="${displayWidth}" height="${displayHeight}"`:"";
    const responsiveAttrs=responsiveImageAttributes(image.assetPath,"(max-width: 860px) 100vw, 880px");
    const sourceHref=image.sourceUrl||image.licenseEvidenceUrl;
    const photoActions=`<div class="photo-source-actions"><a class="action-button primary" href="${esc(sourceHref)}" target="_blank" rel="noopener noreferrer">${state.lang==="en"?"Image source":"مصدر الصورة"} ↗</a><a class="action-button" href="${esc(originalHref)}" target="_blank" rel="noopener noreferrer">${state.lang==="en"?"Open full-resolution image":"فتح الصورة كاملة الدقة"} ↗</a><a class="action-button" href="${esc(image.licenseEvidenceUrl)}" target="_blank" rel="noopener noreferrer">${state.lang==="en"?"License evidence":"إثبات الترخيص"} ↗</a></div>`;
    const runtimeText=state.lang==="en"?"Loading the licensed image; the source may be used if the local file is unavailable.":"جارٍ تحميل الصورة المرخصة؛ يمكن استخدام المصدر الخارجي إذا لم يتوفر الملف المحلي.";
    const syncText=state.lang==="en"?"The image synchronizer can download the verified CC0 original and responsive variants when a network connection is available.":"يمكن لأداة مزامنة الصور تنزيل الأصل المرخص CC0 ونسخ العرض المتجاوبة عند توفر اتصال بالشبكة.";
    const statusLabel=photoFreshnessLabel(image);
    return `<section class="record-visual-panel record-photo-panel${fitClass}"><a class="record-photo-open" href="${esc(originalHref)}" target="_blank" rel="noopener noreferrer" aria-label="${state.lang==="en"?"Open original image":"فتح الصورة الأصلية"}"><img data-photo-image="true" src="${esc(image.assetPath)}"${responsiveAttrs}${fallback} alt="${esc(alt)}"${dimensionAttrs} loading="eager" decoding="async"><span class="photo-load-failure" hidden>${state.lang==="en"?"The image could not be loaded from its source.":"تعذر تحميل الصورة من مصدرها."}</span></a><div class="record-visual-caption"><p>${esc(caption)}</p><dl class="photo-metadata"><div><dt>${state.lang==="en"?"Original file dimensions":"أبعاد الملف الأصلي"}</dt><dd>${esc(resolution)}${image.megapixels?` · ${esc(image.megapixels)} MP`:""}</dd></div><div><dt>${state.lang==="en"?"Displayed image dimensions":"أبعاد صورة العرض"}</dt><dd>${esc(displayResolution)}</dd></div><div><dt>${state.lang==="en"?"Photo date reported by source":"تاريخ الصورة وفق المصدر"}</dt><dd>${esc(photoDate)}</dd></div><div><dt>${state.lang==="en"?"Image status":"حالة الصورة"}</dt><dd>${esc(statusLabel)}</dd></div><div><dt>${state.lang==="en"?"Photographer / creator":"المصور / المنشئ"}</dt><dd>${esc(image.creator||"—")}</dd></div><div><dt>${state.lang==="en"?"Last reviewed":"تاريخ آخر مراجعة"}</dt><dd>${esc(reviewDate)}</dd></div></dl>${photoActions}<small class="photo-runtime-status" data-photo-status>${esc(runtimeText)}</small><small class="photo-local-sync-note">${esc(syncText)}</small></div></section>`;
  }
  function recordCard(x){const title=recordTitle(x),summary=recordSummary(x);return `<a class="record-card" href="${recordHref(x)}">${recordPhotoCard(x)}<div class="record-card-copy"><h3>${esc(title)}</h3><p>${esc(summary)}</p><div class="record-card-bottom"><small>${esc(typeLabel(x.type))} · ${esc(local(x,"lastVerified","lastVerified")||"—")}</small><b>${state.lang==="en"?"Open profile →":"فتح الملف ←"}</b></div></div></a>`;}
  function stackRecordCard(x){const title=recordTitle(x),source=x.sources?.[0]?.publisher||(state.lang==="en"?"Documented source":"مصدر موثق"),date=x.lastVerified||"";return `<a class="stack-card" href="${recordHref(x)}" aria-label="${state.lang==="en"?"Open knowledge record":"افتح السجل المعرفي"}: ${esc(title)}"><span class="stack-card-header"><span class="card-badge">${esc(typeLabel(x.type))}</span><time class="card-date" datetime="${esc(date)}">${state.lang==="en"?"Verified":"آخر تحقق"}${date?` · ${esc(date)}`:""}</time></span><h3 class="card-title">${esc(title)}</h3><span class="card-author"><span class="source-avatar" aria-hidden="true">↗</span><span class="source-copy"><small>${state.lang==="en"?"Verified source":"مصدر التوثيق"}</small><strong class="author-name">${esc(source)}</strong></span><svg class="card-open-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a>`;}
  function stackDeck(id, cardsHtml, label){const safeId=esc(id);return `<div class="stack-deck-shell"><div class="stack-deck-viewport"><div class="record-stack stack-cards" id="${safeId}" tabindex="0" aria-label="${esc(label)}">${cardsHtml}</div><button class="stack-deck-arrow stack-deck-prev" type="button" data-deck-control data-deck-target="${safeId}" data-deck-step="-1" aria-label="${state.lang==="en"?"Previous cards":"البطاقات السابقة"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 18-6-6 6-6"/></svg></button><button class="stack-deck-arrow stack-deck-next" type="button" data-deck-control data-deck-target="${safeId}" data-deck-step="1" aria-label="${state.lang==="en"?"Next cards":"البطاقات التالية"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 18 6-6-6-6"/></svg></button></div></div>`;}
  function entitySection(categoryId){const list=RECORDS.filter(x=>x.category===categoryId);if(!list.length)return "";const label=state.lang==="en"?"Reference profile cards":"بطاقات الملفات المرجعية";return `<section class="entity-section"><div class="section-heading-row"><div><div class="section-kicker">${state.lang==="en"?"REFERENCE PROFILES":"ملفات مرجعية"}</div><h2>${state.lang==="en"?"Verified entries in this field":"سجلات موثقة في هذا المجال"}</h2><p>${state.lang==="en"?"Structured profiles with official references and review dates.":"ملفات منظمة مرتبطة بمراجع رسمية وتواريخ مراجعة."}</p></div><a class="action-button" href="catalog.html?category=${encodeURIComponent(categoryId)}">${state.lang==="en"?"Browse all":"تصفح الكل"} ↗</a></div>${stackDeck("categoryRecordDeck",list.map(stackRecordCard).join(""),label)}</section>`;}
  function catalogHref(kind,category){const query=[];if(kind!=="all")query.push(`type=${encodeURIComponent(kind)}`);if(category!=="all")query.push(`category=${encodeURIComponent(category)}`);return `catalog.html${query.length?`?${query.join("&")}`:""}`;}
  function renderCatalog(){const requested=params.get("type")||"all",kind=recordKinds.includes(requested)?requested:"all",requestedCategory=params.get("category")||"all",categoryFilter=DATA.categories.some(c=>c.id===requestedCategory)?requestedCategory:"all",items=RECORDS.filter(x=>(kind==="all"||x.type===kind)&&(categoryFilter==="all"||x.category===categoryFilter));const title=state.lang==="en"?"Knowledge library":"دليل المحتوى المعرفي";setTitle(kind==="all"?title:typeLabel(kind),state.lang==="en"?"Browse sourced definitions, companies, brands, devices and products.":"تصفح التعريفات والشركات والعلامات التجارية والأجهزة والمنتجات المرتبطة بمصادر موثوقة.");setBreadcrumbs([{label:state.lang==="en"?"Home":"الرئيسية",href:"index.html"},{label:title}]);const chips=[["all",state.lang==="en"?"All entries":"كل السجلات"],...recordKinds.map(k=>[k,typeLabel(k)])];
    $("#pageContent").innerHTML=hero({kicker:"KNOWLEDGE · RECORDS · SOURCES",title:state.lang==="en"?"Knowledge <em>library</em>":"مكتبة <em>السجلات المعرفية</em>",lead:state.lang==="en"?"Explore structured profiles. Each entry identifies its type, related organization or product, and the official sources used.":"استكشف ملفات معرفية منظمة. يوضح كل سجل نوعه والجهات أو المنتجات المرتبطة به والمراجع الرسمية التي استند إليها.",mark:"⌕",meta:[`${items.length} ${state.lang==="en"?"records":"سجلًا"}`,state.lang==="en"?"Source-linked":"مرتبطة بالمصادر"]})+`<div class="catalog-filter" aria-label="${state.lang==="en"?"Filter record types":"تصفية أنواع السجلات"}">${chips.map(([k,label])=>`<a class="catalog-chip${kind===k?" active":""}" href="${catalogHref(k,categoryFilter)}" ${kind===k?'aria-current="page"':""}>${esc(label)} <span>${k==="all"?items.length:items.filter(x=>x.type===k).length}</span></a>`).join("")}</div><div class="catalog-summary"><strong>${items.length}</strong> ${state.lang==="en"?"entries in this view":"سجلات في هذا العرض"}${categoryFilter!=="all"?` · ${esc(catName(cat(categoryFilter)))}`:""}<span>${state.lang==="en"?"Photos are added when they clearly match the subject and meet the image-quality standard. Exact-model entries remain clearly separated from general illustrations.":"تُضاف الصور عندما تطابق الموضوع بوضوح وتحقق معيار جودة العرض، مع الفصل بين صور الموديلات المحددة والرسومات التوضيحية العامة."}</span></div><div class="record-card-grid catalog-grid">${items.length?items.map(recordCard).join(""):emptyState()}</div>`;}
  function recordBrandIdentity(x){
    const logo=x.brandLogo;
    if(!logo&&!x.hasWithheldBrandLogo)return "";
    const approved=Boolean(logo&&logo.publicDisplayAllowed===true&&["cc0","public-domain","explicit-permission"].includes(logo.reusePermissionType)&&/^https:\/\//i.test(String(logo.licenseEvidenceUrl||"")));
    const name=recordTitle(x);
    if(!approved)return `<div class="record-brand-identity record-brand-text-only"><span class="record-brand-copy"><strong>${esc(name)}</strong><small>${state.lang==="en"?"Verified brand identity · trademark belongs to its owner":"هوية علامة تجارية موثقة · تظل العلامة ملكًا لصاحبها"}</small></span></div>`;
    const alt=local(logo,"alt","altEn");
    return `<div class="record-brand-identity"><span class="record-brand-logo"><img src="${esc(logo.assetPath)}" alt="${esc(alt)}" loading="eager" decoding="async"></span><span class="record-brand-copy"><strong>${esc(name)}</strong><small>${state.lang==="en"?"Brand identity · trademark remains with its owner":"هوية العلامة · تظل العلامة التجارية ملكًا لصاحبها"}</small></span></div>`;
  }
  function recordImageGallery(x){
    const items=(x.imageGallery||[]).filter(item=>item&&item.kind==="photograph"&&item.generated===false&&item.reusePermissionType==="cc0"&&item.publicDisplayAllowed===true&&typeof item.licenseEvidenceUrl==="string"&&/^https:\/\//i.test(item.licenseEvidenceUrl)&&(item.assetPath||item.displayUrl));
    if(!items.length)return "";
    const heading=state.lang==="en"?"Supplementary photographs and context":"صور فوتوغرافية وسياق إضافي";
    return `<section class="record-image-gallery"><div class="record-image-gallery-heading"><span class="section-kicker">${state.lang==="en"?"VISUAL GALLERY":"معرض الصور"}</span><h2>${heading}</h2></div><div class="record-image-gallery-grid">${items.map(item=>{const alt=local(item,"alt","altEn"),title=local(item,"title","titleEn"),caption=local(item,"caption","captionEn"),source=item.sourceUrl||item.originalUrl||item.displayUrl,original=item.originalUrl||item.assetPath||item.displayUrl,localPath=item.assetPath||item.displayUrl,hasLocal=Boolean(item.assetPath),fallback=hasLocal&&item.displayUrl?` data-fallback-src="${esc(item.displayUrl)}"`:"",responsiveAttrs=hasLocal?responsiveImageAttributes(item.assetPath,"(max-width: 700px) 100vw, 42vw"):"",credit=item.reusePermissionType==="cc0"?`<small class="record-image-credit">${state.lang==="en"?`Photo: ${esc(item.creatorEn||item.creator||"Creator not stated")} · CC0 1.0 · `:`تصوير: ${esc(item.creator||"المصور غير محدد")} · CC0 1.0 · `}<a href="${esc(item.licenseUrl||"https://creativecommons.org/publicdomain/zero/1.0/")}" target="_blank" rel="noopener noreferrer">${state.lang==="en"?"License":"الترخيص"}</a>${source?` · <a href="${esc(source)}" target="_blank" rel="noopener noreferrer">${state.lang==="en"?"Source":"المصدر"}</a>`:""}</small>`:"";return `<figure class="record-image-gallery-item"><a href="${esc(original)}" target="_blank" rel="noopener noreferrer" aria-label="${state.lang==="en"?"Open original image":"فتح الصورة الأصلية"}"><img data-photo-image="true" src="${esc(localPath)}"${responsiveAttrs}${fallback} alt="${esc(alt)}" width="${Number(item.displayWidth||item.width||0)}" height="${Number(item.displayHeight||item.height||0)}" loading="lazy" decoding="async"><span class="photo-load-failure" hidden>${state.lang==="en"?"The photograph could not be loaded.":"تعذر تحميل الصورة الفوتوغرافية."}</span></a><figcaption><strong>${esc(title)}</strong><p>${esc(caption)}</p>${credit}</figcaption></figure>`;}).join("")}</div></section>`;
  }
  function domainProfilePresentation(x){
    const profile=x?.domainProfile;
    if(!profile)return "";
    const facts=(profile.facts||[]).map(f=>`<div><dt>${esc(local(f,"label","labelEn"))}</dt><dd>${esc(local(f,"value","valueEn"))}</dd></div>`).join("");
    const meta=[
      [state.lang==="en"?"Authority":"الجهة المرجعية",profile.authority],
      [state.lang==="en"?"Version":"الإصدار",profile.version],
      [state.lang==="en"?"Published":"تاريخ النشر",profile.publishedOn],
      [state.lang==="en"?"Effective":"تاريخ السريان",profile.effectiveOn],
      [state.lang==="en"?"Jurisdiction":"النطاق الجغرافي",profile.jurisdiction]
    ].filter((item)=>item[1]);
    const metadata=meta.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("");
    const limitation=profile.limitations?(state.lang==="en"?profile.limitations.en:profile.limitations.ar):"";
    return `<section class="record-article-section record-domain-profile"><h2>${state.lang==="en"?"Domain-specific reference facts":"البيانات المرجعية المتخصصة"}</h2><dl class="domain-profile-meta">${metadata}</dl><dl class="domain-profile-facts">${facts}</dl>${limitation?`<p class="domain-profile-limitation"><strong>${state.lang==="en"?"Scope and limitation":"النطاق والحدود"}:</strong> ${esc(limitation)}</p>`:""}</section>`;
  }
  function recordTypePresentation(x){
    const headings={
      definition:state.lang==="en"?"Core term details":"أساسيات المصطلح",
      company:state.lang==="en"?"Company profile facts":"بيانات الشركة",
      brand:state.lang==="en"?"Brand identity and scope":"هوية العلامة ونطاقها",
      device:state.lang==="en"?"Device model and specifications":"موديل الجهاز ومواصفاته",
      product:state.lang==="en"?"Product information":"معلومات المنتج"
    };
    const linkLabels={
      definition:state.lang==="en"?"Primary reference":"المصدر المرجعي الأساسي",
      company:state.lang==="en"?"Official company website":"الموقع الرسمي للشركة",
      brand:state.lang==="en"?"Official brand website":"الموقع الرسمي للعلامة",
      device:state.lang==="en"?"Manufacturer specifications and support":"مواصفات ودعم الشركة المصنعة",
      product:state.lang==="en"?"Official product reference":"المرجع الرسمي للمنتج"
    };
    const facts=(x.fields||[]).map(field=>`<div class="record-profile-fact"><dt>${esc(local(field,"label","labelEn"))}</dt><dd>${esc(local(field,"value","valueEn"))}</dd></div>`).join("");
    const sourcePolicy=window.FUNCTIVO_SOURCE_POLICY;
    const primary=typeof x.primaryUrl==="string"&&/^https:\/\//i.test(x.primaryUrl)
      ?(sourcePolicy?.link(x.primaryUrl,state.lang==="en"?"Official source":"المصدر الرسمي","action-button record-primary-link",recordTitle(x))||""):"";
    return `<section class="record-profile-overview" aria-label="${esc(headings[x.type]||headings.definition)}"><div class="record-profile-heading"><div><span class="section-kicker">${esc(typeLabel(x.type).toUpperCase())}</span><h2>${esc(headings[x.type]||headings.definition)}</h2></div>${primary}</div>${facts?`<dl class="record-profile-facts">${facts}</dl>`:""}</section>`;
  }
  function recordNarrativeHeading(type){
    const labels={
      definition:state.lang==="en"?"Definition and scope":"التعريف ونطاق المصطلح",
      company:state.lang==="en"?"Company overview and background":"نبذة عن الشركة وخلفيتها",
      brand:state.lang==="en"?"Brand identity and portfolio":"هوية العلامة ومحفظتها",
      device:state.lang==="en"?"Device overview and model context":"نظرة عامة على الجهاز والموديل",
      product:state.lang==="en"?"Product overview and use":"نظرة عامة على المنتج واستخدامه"
    };
    return labels[type]||labels.definition;
  }
  function mainSiteExploreLinks(){
    const links=window.FUNCTIVO_MAIN_SITE_LINKS||{};
    const calculators=links.calculators||"https://functivo.com/ar#calculators";
    const categories=links.categories||"https://functivo.com/ar#categories";
    return `<section class="record-main-site-links"><div><span class="section-kicker">${state.lang==="en"?"CONTINUE WITH FUNCTIVO":"تابع الاستكشاف على FUNCTIVO"}</span><h2>${state.lang==="en"?"Explore the main calculator website":"استكشف موقع الحاسبات الرئيسي"}</h2><p>${state.lang==="en"?"Continue from this knowledge record to the calculators and their categories on the main Functivo website.":"انتقل من هذا السجل المعرفي إلى الحاسبات وتصنيفاتها في موقع Functivo الرئيسي."}</p></div><div class="record-main-site-actions"><a class="action-button primary" href="${esc(calculators)}" target="_blank" rel="noopener noreferrer">${state.lang==="en"?"Browse calculators":"تصفح الحاسبات"} ↗</a><a class="action-button" href="${esc(categories)}" target="_blank" rel="noopener noreferrer">${state.lang==="en"?"Browse categories":"تصفح الأقسام"} ↗</a></div></section>`;
  }
  function publicationNoticeHtml(){
    const notice=window.FUNCTIVO_RECORDS?.publicationNotice;
    const text=notice?(state.lang==="en"?notice.en:notice.ar):"";
    return text?`<p class="record-publication-notice" role="note">${esc(text)}</p>`:"";
  }
  function renderRecord(type,id){const x=record(id);if(!x||x.type!==type){renderNotFound();return;}const title=recordTitle(x),summary=recordSummary(x),c=cat(x.category),related=(x.relatedIds||[]).map(record).filter(Boolean).filter(r=>r.id!==x.id).slice(0,6);setTitle(title,summary);setBreadcrumbs([{label:state.lang==="en"?"Home":"الرئيسية",href:"index.html"},{label:state.lang==="en"?"Knowledge library":"دليل المحتوى",href:"catalog.html"},{label:typeLabel(x.type),href:`catalog.html?type=${encodeURIComponent(x.type)}`},{label:title}]);
    const sourcePolicy=window.FUNCTIVO_SOURCE_POLICY;
    const sections=(x.sections||[]).map(section=>{const sectionSources=(section.sourceIds||[]).map(sourceId=>(x.sources||[]).find(src=>src.id===sourceId)).filter(Boolean);const sourceLinks=sectionSources.map(src=>sourcePolicy?.sourceLink(src,state.lang,"record-source-reference")||"").join("");return `<section class="record-article-section"><h2>${esc(local(section,"title","titleEn"))}</h2><p>${esc(local(section,"body","bodyEn"))}</p>${sourceLinks?`<div class="record-section-sources"><span>${state.lang==="en"?"Sources for this section":"مصادر هذا الجزء"}</span>${sourceLinks}</div>`:""}</section>`;}).join("");const sources=(x.sources||[]).map(src=>`<li><strong>${esc(src.title)}</strong>${sourcePolicy?.sourceLink(src,state.lang,"record-source-reference")||""}<span>${esc(src.publisher)} · ${state.lang==="en"?"Checked":"تاريخ التحقق"} ${esc(src.verifiedAt)}</span><small>${esc(src.usedFor)}</small></li>`).join("");
    const schema=window.FUNCTIVO_RECORD_SCHEMA?.build(x,state.lang,location.href)||{"@context":"https://schema.org","@type":"WebPage","name":title,"description":summary,"url":location.href,"inLanguage":state.lang};
    $("#pageSchema").textContent=JSON.stringify(schema);
    $("#pageContent").innerHTML=hero({kicker:`${typeLabel(x.type).toUpperCase()} · ${x.lastVerified||""}`,title:esc(title),lead:summary,mark:x.icon||"F",meta:[typeLabel(x.type),c?catName(c):"",state.lang==="en"?"Source reviewed":"تمت مراجعة المصدر"]})+recordBrandIdentity(x)+`<div class="page-toolbar"><div class="toolbar-copy"><strong>${state.lang==="en"?"Reference profile":"الملف المرجعي"}</strong><span>${state.lang==="en"?"A structured overview based on the sources listed below.":"عرض منظم يستند إلى المراجع المدرجة أدناه."}</span></div>${actionButtons("record",x.id,recordSaved(x.id),title,summary,recordHref(x))}</div>${publicationNoticeHtml()}${mainSiteExploreLinks()}${recordTypePresentation(x)}<div class="record-detail-layout"><div class="record-main">${recordPhotoPanel(x)}${recordImageGallery(x)}<article class="record-article-panel"><section class="record-overview-block"><span class="section-kicker">${esc(typeLabel(x.type).toUpperCase())}</span><h2>${esc(recordNarrativeHeading(x.type))}</h2><p>${esc(local(x,"description","descriptionEn"))}</p></section>${domainProfilePresentation(x)}${sections}<section class="record-tags"><h2>${state.lang==="en"?"Search terms":"مصطلحات البحث"}</h2><div class="tag-list">${(x.tags||[]).map(tag=>`<span>${esc(tag)}</span>`).join("")}</div></section></article>${related.length?`<section class="entity-section related-records"><div class="section-heading-row"><div><div class="section-kicker">${state.lang==="en"?"CONNECTED KNOWLEDGE":"معرفة مترابطة"}</div><h2>${state.lang==="en"?"Related records":"سجلات مرتبطة"}</h2></div></div>${stackDeck("relatedRecordDeck",related.map(stackRecordCard).join(""),state.lang==="en"?"Related record cards":"بطاقات السجلات المرتبطة")}</section>`:""}</div><aside class="record-sidebar"><section class="record-sidebar-panel"><h2>${state.lang==="en"?"Sources and references":"المصادر والمراجع"}</h2><ol class="record-source-list">${sources}</ol><p class="verified-note">${state.lang==="en"?"Last source check":"آخر تحقق من المصادر"}: ${esc(x.lastVerified||"—")}</p></section><section class="record-sidebar-panel"><h2>${state.lang==="en"?"Explore this field":"استكشف المجال"}</h2><a class="related-link" href="category.html?id=${encodeURIComponent(x.category)}">${esc(catName(c))} ↗</a><a class="related-link" href="catalog.html?type=${encodeURIComponent(x.type)}">${state.lang==="en"?"More entries of this type":"المزيد من هذا النوع"} ↗</a></section></aside></div>`;
  }
  function allIndexed(){
    if(window.FUNCTIVO_SEARCH?.index)return window.FUNCTIVO_SEARCH.index;
    const topics=TOPICS.map(x=>({...x,kind:"topic",displayTitle:topicTitle(x),displaySummary:topicSummary(x)}));
    const categories=DATA.categories.map(c=>({id:c.id,category:c.id,kind:"category",type:"category",title:c.name,titleEn:c.en,displayTitle:catName(c),displaySummary:local(c,"description","descriptionEn"),keywords:[...(c.topics||[]),...(c.topicsEn||[])],tags:c.topics||[]}));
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
    const title=state.lang==="en"?"Advanced knowledge search":"البحث المتقدم في المعرفة";
    setTitle(title,state.lang==="en"?"Search and filter topics, records, source references and technical entries across Functivo Knowledge Hub.":"ابحث وصَفِّ الموضوعات والسجلات والمراجع والبيانات التقنية عبر Functivo Knowledge Hub.");
    setBreadcrumbs([{label:state.lang==="en"?"Home":"الرئيسية",href:"index.html"},{label:title}]);
    const categoryOptions=DATA.categories.map(c=>`<option value="${esc(c.id)}" ${state.filters.category===c.id?"selected":""}>${esc(catName(c))}</option>`).join("");
    const allTypes=[['topic',state.lang==="en"?"Topics":"الموضوعات"],['category',state.lang==="en"?"Knowledge fields":"المجالات"],...['definition','company','brand','device','product','driver','software','os','technology','finance','science','education','geography','industry','sports'].map(type=>[type,typeLabel(type)])];
    const typeOptions=allTypes.map(([value,label])=>`<option value="${value}" ${state.filters.type===value?"selected":""}>${esc(label)}</option>`).join("");
    const publishers=[...new Set(allIndexed().flatMap(item=>[item.publisher,...(item.sourcePublishers||[])].filter(Boolean)))].sort((a,b)=>a.localeCompare(b));
    const publisherOptions=publishers.map(name=>`<option value="${esc(name)}" ${state.filters.publisher===name?"selected":""}>${esc(name)}</option>`).join("");
    const correction=state.query&&window.FUNCTIVO_SEARCH?.suggestCorrection?window.FUNCTIVO_SEARCH.suggestCorrection(state.query):"";
    const showCorrection=Boolean(correction&&(!rows.length||(rows[0]?.score||0)<20));
    const highlight=window.FUNCTIVO_SEARCH?.highlight||((value)=>esc(value));
    const currentCount=slice.length;
    const dateLabel=state.filters.date==="90d"?(state.lang==="en"?"Last 90 days":"آخر 90 يومًا"):state.filters.date==="365d"?(state.lang==="en"?"Last year":"آخر 365 يومًا"):state.filters.date==="older"?(state.lang==="en"?"Older than one year":"أقدم من سنة"):state.filters.date==="dated"?(state.lang==="en"?"Entries with a date":"المحتوى المؤرخ"):(state.lang==="en"?"Any date":"أي تاريخ");
    const contentLanguageLabel=state.filters.contentLanguage==="ar"?(state.lang==="en"?"Arabic content":"محتوى عربي"):state.filters.contentLanguage==="en"?(state.lang==="en"?"English content":"محتوى إنجليزي"):(state.lang==="en"?"All languages":"كل اللغات");
    const authorNotice=state.lang==="en"?"Author metadata is not present in the current content records. Filter by the documented source or publisher instead.":"بيانات مؤلف المحتوى غير موجودة في السجلات الحالية؛ يمكنك التصفية حسب المصدر أو الجهة الناشرة بدلًا منها.";
    const suggestionHtml=showCorrection?`<div class="phase9-did-you-mean"><span>${state.lang==="en"?"Did you mean":"هل تقصد"}</span><button type="button" id="applyCorrection">${esc(correction)}</button></div>`:"";
    const resultHtml=slice.length?slice.map(resultRow).join(""):emptyState();
    $("#pageContent").innerHTML=hero({kicker:"SEARCH · DISCOVER · EXPLORE",title:state.lang==="en"?"Search the knowledge hub":"ابحث داخل <em>الموسوعة</em>",lead:state.lang==="en"?"Search titles, explanations, tags, aliases and documented sources, then refine your results.":"ابحث في العناوين والشروحات والوسوم والأسماء البديلة والمصادر الموثقة، ثم خصّص النتائج بدقة.",mark:"⌕",meta:[`${allIndexed().length} ${state.lang==="en"?"indexed entries":"عنصرًا مفهرسًا"}`,state.lang==="en"?"Arabic · English":"عربي · إنجليزي"]})+
    `<div class="search-workspace phase9-search-workspace"><aside class="filter-sidebar phase9-filter-sidebar"><div class="phase9-filter-heading"><h2>${state.lang==="en"?"Refine results":"تصفية النتائج"}</h2><span>${state.lang==="en"?"Advanced filters":"فلاتر متقدمة"}</span></div><form id="filterForm">
      <div class="filter-field"><label for="filterCategory">${state.lang==="en"?"Knowledge field":"المجال المعرفي"}</label><select id="filterCategory" name="category"><option value="all">${state.lang==="en"?"All fields":"كل المجالات"}</option>${categoryOptions}</select></div>
      <div class="filter-field"><label for="filterType">${state.lang==="en"?"Content type":"نوع المحتوى"}</label><select id="filterType" name="type"><option value="all">${state.lang==="en"?"All content":"كل المحتوى"}</option>${typeOptions}</select></div>
      <div class="filter-field"><label for="filterLanguage">${state.lang==="en"?"Content language":"لغة المحتوى"}</label><select id="filterLanguage" name="contentLang"><option value="all" ${state.filters.contentLanguage==="all"?"selected":""}>${state.lang==="en"?"All languages":"كل اللغات"}</option><option value="ar" ${state.filters.contentLanguage==="ar"?"selected":""}>${state.lang==="en"?"Arabic":"العربية"}</option><option value="en" ${state.filters.contentLanguage==="en"?"selected":""}>English</option></select></div>
      <div class="filter-field"><label for="filterDate">${state.lang==="en"?"Date":"التاريخ"}</label><select id="filterDate" name="date"><option value="all" ${state.filters.date==="all"?"selected":""}>${state.lang==="en"?"Any date":"كل التواريخ"}</option><option value="90d" ${state.filters.date==="90d"?"selected":""}>${state.lang==="en"?"Last 90 days":"آخر 90 يومًا"}</option><option value="365d" ${state.filters.date==="365d"?"selected":""}>${state.lang==="en"?"Last year":"آخر 365 يومًا"}</option><option value="older" ${state.filters.date==="older"?"selected":""}>${state.lang==="en"?"Older than one year":"أقدم من سنة"}</option><option value="dated" ${state.filters.date==="dated"?"selected":""}>${state.lang==="en"?"Entries with a date":"المحتوى المؤرخ فقط"}</option></select></div>
      <div class="filter-field"><label for="filterPublisher">${state.lang==="en"?"Publisher / source":"الجهة الناشرة / المصدر"}</label><select id="filterPublisher" name="publisher"><option value="all">${state.lang==="en"?"All sources":"كل المصادر"}</option>${publisherOptions}</select></div>
      <div class="filter-field"><label for="filterSort">${state.lang==="en"?"Sort by":"ترتيب النتائج"}</label><select id="filterSort" name="sort"><option value="relevance" ${state.filters.sort==="relevance"?"selected":""}>${state.lang==="en"?"Relevance":"الأكثر صلة"}</option><option value="newest" ${state.filters.sort==="newest"?"selected":""}>${state.lang==="en"?"Newest first":"الأحدث أولًا"}</option><option value="az" ${state.filters.sort==="az"?"selected":""}>${state.lang==="en"?"A to Z":"أبجديًا تصاعديًا"}</option><option value="za" ${state.filters.sort==="za"?"selected":""}>${state.lang==="en"?"Z to A":"أبجديًا تنازليًا"}</option></select></div>
      <div class="phase9-filter-note"><span aria-hidden="true">ⓘ</span><p>${authorNotice}</p></div>
      <div class="filter-actions"><button class="action-button primary" type="submit">${state.lang==="en"?"Apply filters":"تطبيق الفلاتر"}</button><button class="action-button" id="resetFilters" type="button">${state.lang==="en"?"Reset":"إعادة ضبط"}</button></div></form></aside>
      <section class="search-results-main phase9-results-main"><form class="search-mainbar phase9-search-mainbar" id="searchForm" role="search"><span class="phase9-search-main-icon" aria-hidden="true">⌕</span><input id="searchInput" type="search" maxlength="120" value="${esc(state.query)}" placeholder="${state.lang==="en"?"Search titles, aliases, content or sources...":"ابحث في العناوين أو الأسماء البديلة أو المحتوى أو المصادر..."}" aria-label="${state.lang==="en"?"Search the hub":"ابحث في الموسوعة"}" aria-controls="searchSuggestions" aria-expanded="false" autocomplete="off"><button type="submit">${state.lang==="en"?"Search":"بحث"}</button><div id="searchSuggestions" class="phase9-inline-suggestions" role="listbox" hidden></div></form>
      ${suggestionHtml}<div class="phase9-active-filters">${state.filters.category!=="all"?`<span>${esc(catName(cat(state.filters.category)))}</span>`:""}${state.filters.type!=="all"?`<span>${esc(typeLabel(state.filters.type))}</span>`:""}${state.filters.contentLanguage!=="all"?`<span>${esc(contentLanguageLabel)}</span>`:""}${state.filters.date!=="all"?`<span>${esc(dateLabel)}</span>`:""}${state.filters.publisher!=="all"?`<span>${esc(state.filters.publisher)}</span>`:""}</div>
      <div class="results-summary phase9-results-summary"><span><strong>${rows.length.toLocaleString(state.lang==="en"?"en-US":"ar-EG")}</strong> ${state.lang==="en"?"matching results":"نتيجة مطابقة"}</span><span>${state.lang==="en"?`Showing ${currentCount} of ${rows.length}`:`عرض ${currentCount} من ${rows.length}`}</span></div><div class="results-list phase9-results-list">${resultHtml}</div>${state.page<pages?`<div class="phase9-load-more-wrap"><button type="button" class="action-button phase9-load-more" id="loadMoreResults">${state.lang==="en"?"Load more results":"تحميل المزيد من النتائج"} <span>${Math.min(state.perPage,rows.length-currentCount)}</span></button></div>`:""}</section></div>`;
    const searchForm=$("#searchForm"),searchInput=$("#searchInput"),filterForm=$("#filterForm"),suggestions=$("#searchSuggestions");
    let suggestionTimer=0,activeSuggestion=-1;
    function renderInlineSuggestions(query){const value=query.trim();if(!value){suggestions.hidden=true;searchInput.setAttribute("aria-expanded","false");searchInput.removeAttribute("aria-activedescendant");return;}const matches=window.FUNCTIVO_SEARCH?.search(value,{language:state.lang,category:state.filters.category,type:state.filters.type,languageFilter:state.filters.contentLanguage,date:state.filters.date,publisher:state.filters.publisher,sort:"relevance",limit:6})||[];activeSuggestion=-1;searchInput.removeAttribute("aria-activedescendant");if(!matches.length){const correction=window.FUNCTIVO_SEARCH?.suggestCorrection(value)||"";suggestions.innerHTML=`<div class="phase9-suggestion-empty">${correction?(state.lang==="en"?`No exact match. Try “${esc(correction)}”.`:`لا يوجد تطابق مباشر. جرّب «${esc(correction)}».`):(state.lang==="en"?"No suggestions found.":"لا توجد اقتراحات مطابقة.")}</div>`;}else{suggestions.innerHTML=matches.map((item,index)=>`<a id="phase9InlineSuggestion-${index}" role="option" aria-selected="false" data-suggestion-index="${index}" href="${esc(item.href)}"><strong>${(window.FUNCTIVO_SEARCH?.highlight||esc)(item.displayTitle,value)}</strong><small>${esc(item.kind==="category"?(state.lang==="en"?"Knowledge field":"مجال معرفي"):item.kind==="topic"?(state.lang==="en"?"Topic":"موضوع"):item.kind==="record"?(state.lang==="en"?"Reference":"ملف مرجعي"):(state.lang==="en"?"Technical directory":"دليل تقني"))}</small></a>`).join("");}suggestions.hidden=false;searchInput.setAttribute("aria-expanded","true");}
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
    return `<a class="result-row phase9-result-row" data-result-kind="${esc(x.kind||"unknown")}" data-result-category="${esc(x.category||"unknown")}" href="${esc(href)}"><span class="result-icon">${esc(x.icon||c?.icon||"⌕")}</span><span class="result-main"><h3>${title}</h3><p>${summary}</p><span class="result-meta"><span>${esc(c?catName(c):(state.lang==="en"?"Knowledge record":"سجل معرفي"))}</span><span>${esc(x.kind==="category"?(state.lang==="en"?"Field":"مجال"):typeLabel(x.type))}</span>${source?`<span>${esc(source)}</span>`:""}${date?`<span>${esc(date)}</span>`:""}</span></span><span class="result-arrow">↗</span></a>`;
  }
  function emptyState(){return `<div class="empty-state phase9-empty-state"><div class="empty-symbol">⌕</div><h2>${state.lang==="en"?"No matching content":"لم نعثر على نتائج مطابقة"}</h2><p>${state.lang==="en"?"Try a broader term, check the spelling, or remove one of the filters.":"جرّب كلمة أوسع، أو راجع التهجئة، أو أزل أحد عوامل التصفية."}</p><a class="action-button" href="search.html">${state.lang==="en"?"Clear the search":"إعادة البحث"}</a></div>`;}
  function renderSaved(){
    const title=state.lang==="en"?"Your saved knowledge":"المحفوظات";
    setTitle(title,state.lang==="en"?"Manage saved knowledge fields, topics, reference records, software, drivers, operating-system releases and device categories.":"إدارة المجالات والموضوعات والسجلات المرجعية والبرامج والتعريفات وإصدارات أنظمة التشغيل وأقسام الأجهزة التي حفظتها على هذا الجهاز.");
    setBreadcrumbs([{label:state.lang==="en"?"Home":"الرئيسية",href:"index.html"},{label:title}]);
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
      ["all",state.lang==="en"?"All":"الكل",total],
      ["categories",state.lang==="en"?"Fields":"المجالات",savedCats.length],
      ["topics",state.lang==="en"?"Topics":"الموضوعات",savedTopics.length],
      ["records",state.lang==="en"?"Reference records":"السجلات المرجعية",savedRecords.length],
      ["technical",state.lang==="en"?"Software, drivers & OS":"البرامج والتعريفات والأنظمة",savedPhase4.length],
      ["devices",state.lang==="en"?"Device categories":"أقسام الأجهزة",savedDevices.length]
    ];
    const storageNote=state.lang==="en"?"Saved items are stored locally in this browser on this device. Clearing browser site data may remove them.":"تُخزّن العناصر المحفوظة محليًا داخل هذا المتصفح وعلى هذا الجهاز. قد يؤدي مسح بيانات الموقع من المتصفح إلى حذفها.";
    $("#pageContent").innerHTML=hero({kicker:"YOUR LIBRARY",title:state.lang==="en"?"Your saved <em>library</em>":"مكتبتك <em>المحفوظة</em>",lead:state.lang==="en"?"Keep fields, topics, reference profiles and technical entries close at hand.":"احتفظ بالمجالات والموضوعات والملفات المرجعية والسجلات التقنية المهمة في مكتبة واحدة.",mark:"▣",meta:[`${total} ${state.lang==="en"?"saved items":"عنصر محفوظ"}`,state.lang==="en"?"Stored locally":"حفظ محلي"]})+
      `<p class="saved-storage-note">${esc(storageNote)}</p><div class="saved-tabs" role="tablist" aria-label="${state.lang==="en"?"Saved item categories":"فئات المحفوظات"}">${tabs.map(([id,label,count],index)=>`<button class="saved-tab${index===0?" active":""}" type="button" role="tab" aria-selected="${index===0}" data-saved-tab="${id}">${esc(label)} (${count})</button>`).join("")}</div><div id="savedGrid" class="saved-grid" aria-live="polite">${savedCardsFor("all")||emptyState()}</div>`;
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
    const label=kind==="category"?(state.lang==="en"?"KNOWLEDGE FIELD":"مجال معرفي"):
      kind==="record"?typeLabel(recordType):
      kind==="phase4"?typeLabel(recordType):
      kind==="deviceSection"?(state.lang==="en"?"DEVICE CATEGORY":"قسم أجهزة"):
      typeLabel(topic(id)?.type||"");
    const removeKey=kind==="phase4"?`phase4:${page}:${id}`:`${kind}:${id}`;
    return `<article class="saved-item"><div><div class="topic-type">${esc(label)}</div><h3>${esc(title)}</h3><p>${esc(summary)}</p></div><div class="saved-item-actions"><a class="action-button" href="${href}">${state.lang==="en"?"Open":"فتح"} ↗</a><button type="button" data-remove-saved="${esc(removeKey)}">${state.lang==="en"?"Remove":"إزالة"}</button></div></article>`;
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
    toast(state.lang==="en"?(remove?"Removed from saved":"Added to saved"):(remove?"أُزيل من المحفوظات":"أُضيف إلى المحفوظات"));
    renderCurrent();
  }
  async function copyDirectLink(relativeUrl){
    const absoluteUrl=new URL(relativeUrl,location.href).href;
    try{
      if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(absoluteUrl);toast(state.lang==="en"?"Direct link copied":"تم نسخ الرابط المباشر");return;}
      const field=document.createElement("textarea");field.value=absoluteUrl;field.setAttribute("readonly","");field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();
      const copied=document.execCommand("copy");field.remove();
      toast(copied?(state.lang==="en"?"Direct link copied":"تم نسخ الرابط المباشر"):(state.lang==="en"?"Copy the address from the browser bar":"انسخ العنوان من شريط المتصفح"));
    }catch{toast(state.lang==="en"?"Copy failed; use the browser address":"تعذر النسخ؛ استخدم عنوان الصفحة في المتصفح");}
  }
  async function share(title,description){const data={title:`Functivo Knowledge Hub — ${title}`,text:description,url:location.href};try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href);toast(state.lang==="en"?"Link copied":"تم نسخ الرابط");}else toast(state.lang==="en"?"Copy the URL from your browser":"انسخ الرابط من شريط العنوان");}catch(e){if(e.name!=="AbortError")toast(state.lang==="en"?"Sharing failed":"تعذرت المشاركة");}}
  function renderNotFound(){let robots=$("meta[name=robots]");if(!robots){robots=document.createElement("meta");robots.name="robots";document.head.append(robots);}robots.content="noindex,follow";$("#pageContent").innerHTML=`<div class="empty-state"><div class="empty-symbol">404</div><h2>${state.lang==="en"?"This page is not available":"هذه الصفحة غير متاحة"}</h2><p>${state.lang==="en"?"The link may be incorrect or the item may not exist yet.":"قد يكون الرابط غير صحيح أو أن هذا المحتوى غير موجود بعد."}</p><p><a class="action-button primary" href="index.html">${state.lang==="en"?"Return home":"العودة للرئيسية"}</a></p></div>`;}
  function renderCurrent(){const path=location.pathname.toLowerCase();if(path.endsWith("category.html"))renderCategory(params.get("id"));else if(path.endsWith("topic.html"))renderTopic(params.get("id"));else if(path.endsWith("record.html"))renderRecord(params.get("type"),params.get("id"));else if(path.endsWith("catalog.html"))renderCatalog();else if(path.endsWith("search.html"))renderSearch();else if(path.endsWith("saved.html"))renderSaved();else renderNotFound();updateSavedCount();$("#currentYear").textContent=String(new Date().getFullYear());}
  document.addEventListener("load",e=>{const img=e.target;if(!(img instanceof HTMLImageElement)||!img.dataset.photoImage)return;const status=img.closest(".record-photo-panel")?.querySelector("[data-photo-status]")||img.closest(".record-photo-visual")?.querySelector("[data-photo-status]");if(!status)return;const remote=img.dataset.fallbackApplied==="1";status.dataset.state=remote?"remote":"local";status.textContent=img.dataset.photoType==="illustration"?(img.dataset.photoOrigin==="functivo"?(state.lang==="en"?"Original Functivo illustration loaded.":"تم تحميل الرسم التوضيحي الأصلي من Functivo."):(state.lang==="en"?"Illustrative image loaded.":"تم تحميل الصورة التوضيحية.")):img.dataset.photoSource==="official-hp"?(state.lang==="en"?"Official HP product image loaded.":"تم تحميل صورة المنتج الرسمية من HP."):remote?(state.lang==="en"?"Photo loaded from the verified Wikimedia source.":"تم عرض الصورة من مصدر Wikimedia الموثق."):(state.lang==="en"?"Local photo loaded successfully.":"تم تحميل الصورة المحلية بنجاح.");},true);
  document.addEventListener("error",e=>{const img=e.target;if(!(img instanceof HTMLImageElement)||!img.dataset.photoImage)return;if(!img.dataset.fallbackApplied&&img.dataset.fallbackSrc){img.dataset.fallbackApplied="1";img.removeAttribute("srcset");img.removeAttribute("sizes");img.src=img.dataset.fallbackSrc;return;}img.hidden=true;const parent=img.closest(".record-photo-open,.record-photo-visual,.record-image-gallery-item");const failure=parent?.querySelector(".photo-load-failure");if(failure)failure.hidden=false;const status=img.closest(".record-photo-panel")?.querySelector("[data-photo-status]")||img.closest(".record-photo-visual")?.querySelector("[data-photo-status]");if(status){status.dataset.state="error";status.textContent=img.dataset.photoType==="illustration"?(state.lang==="en"?"Illustrative image unavailable. Check the image file.":"الصورة التوضيحية غير متاحة. تحقق من ملف الصورة."):img.dataset.photoSource==="official-hp"?(state.lang==="en"?"HP image could not be loaded. Check access to HP.com.":"تعذر تحميل الصورة من HP. تحقق من إمكانية الوصول إلى موقع HP."):(state.lang==="en"?"Image unavailable. Check Internet access and rerun the image synchronization.":"الصورة غير متاحة. تحقق من الاتصال بالإنترنت ثم أعد مزامنة الصور.");}},true);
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
