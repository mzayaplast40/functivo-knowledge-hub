(() => {
  'use strict';
  const sections = Array.isArray(window.FUNCTIVO_DEVICE_SECTIONS) ? window.FUNCTIVO_DEVICE_SECTIONS : [];
  const $ = (selector, root=document) => root.querySelector(selector);
  const LANG_KEY='functivo-knowledge-hub:language-v1';
  const DEVICE_SAVED_KEY='functivo-knowledge-hub:saved-device-sections-v1';
  const state = { query:'', selected:null, savedSections:new Set(), language:(new URLSearchParams(location.search).get('lang')||(()=>{try{return localStorage.getItem(LANG_KEY)||'ar';}catch{return 'ar';}})()) };
  try { const parsed=JSON.parse(localStorage.getItem(DEVICE_SAVED_KEY)||'[]'); if(Array.isArray(parsed)) state.savedSections=new Set(parsed.filter(id=>sections.some(section=>section.id===id))); } catch { state.savedSections=new Set(); }
  if(!['ar','en'].includes(state.language)) state.language='ar';
  const en = () => state.language === 'en';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const label = (ar, english) => en() ? english : ar;
  const normalize = value => String(value ?? '').toLocaleLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}\s-]/gu,' ').replace(/\s+/g,' ').trim();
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
    button.textContent=label(saved?'إزالة من المحفوظات':'حفظ القسم',saved?'Remove saved':'Save section');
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
      const empty = document.createElement('p'); empty.className='device-empty'; empty.textContent=label('لا توجد فئات مطابقة. جرّب مصطلحًا آخر.','No matching categories. Try another term.'); grid.append(empty); return;
    }
    for (const section of items) {
      const card = document.createElement('article'); card.className='device-category-card'; card.id=`device-${section.id}`;
      const top=document.createElement('div'); top.className='device-card-top';
      const icon=document.createElement('span'); icon.className='device-card-icon'; icon.textContent=section.icon; icon.setAttribute('aria-hidden','true');
      const count=document.createElement('span'); count.className='device-card-count'; count.textContent=`${section.categories.length} ${label('فئات','categories')}`;
      top.append(icon,count);
      const h=document.createElement('h2'); h.textContent=label(section.title,section.titleEn);
      const p=document.createElement('p'); p.textContent=label(section.summary,section.summaryEn);
      const list=document.createElement('ul'); list.className='device-category-list';
      section.categories.forEach(([ar,english])=>{ const li=document.createElement('li'); li.textContent=label(ar,english); list.append(li); });
      const link=document.createElement('a'); link.className='device-card-link'; link.href=`search.html?q=${encodeURIComponent(label(section.title,section.titleEn))}`; link.textContent=label('ابحث في الموسوعة عن هذا القسم ↗','Search the encyclopedia ↗');
      const actions=document.createElement('div'); actions.className='device-card-actions'; actions.append(link,createSaveButton(section));
      card.append(top,h,p,list,actions); grid.append(card);
    }
    updateSavedCount();
    if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target)window.requestAnimationFrame(()=>target.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));}
  }
  function applyLanguage() {
    const english=en();
    document.querySelectorAll('[data-device-nav]').forEach(node=>node.textContent=english?'Device encyclopedia':'موسوعة الأجهزة');
    const copy={
      breadcrumb:['موسوعة الأجهزة','Device encyclopedia'], kicker:['GLOBAL DEVICE ENCYCLOPEDIA','GLOBAL DEVICE ENCYCLOPEDIA'], title:['موسوعة الأجهزة العالمية','Global Device Encyclopedia'], intro:['دليل منظم لفهم فئات الأجهزة وتقنياتها ووظائفها واستخداماتها، من دون الخلط بين الفئة العامة ومواصفات موديل بعينه.','A structured guide to device categories, technologies, functions and uses, without confusing a broad category with the specifications of an individual model.'], sections:['أقسام رئيسية','main sections'], scope:['نظرة عامة قابلة للتوسع بمراجع موثقة','An expandable overview built around verifiable references'], searchLabel:['ابحث داخل أقسام الأجهزة','Search device categories'], searchPlaceholder:['مثال: المعالجات، البطاريات، الراوتر...','e.g. processors, batteries, routers...'], clear:['مسح','Clear'], searchNote:['يعرض البحث الفئات المطابقة داخل الأقسام العشرة.','Search filters matching categories across all ten sections.'], methodKicker:['منهجية الموسوعة','ENCYCLOPEDIA METHOD'], methodTitle:['كيف نعرض معلومات الأجهزة؟','How does the encyclopedia describe devices?'], methodOneTitle:['فئة الجهاز','Device category'], methodOne:['تعريف الفئة ونطاقها العام، مثل الحواسيب المحمولة أو الشاشات.','Define the category and its general scope, such as laptops or displays.'], methodTwoTitle:['التقنية','Technology'], methodTwo:['شرح المبادئ والتقنيات التي قد تستخدمها الفئة، دون تعميم مواصفة واحدة على الجميع.','Explain principles and technologies used across a category without assigning one specification to every device.'], methodThreeTitle:['الاستخدام','Use cases'], methodThree:['عرض الوظائف والسياقات والقيود العامة لكل نوع من الأجهزة.','Describe functions, contexts and general limitations for each device type.'], methodFourTitle:['الموديل المحدد','Individual model'], methodFour:['المواصفات والسعر وتاريخ الإصدار لا تُنسب إلى منتج معين إلا بوجود مصدر موثوق خاص به.','Specifications, prices and release dates are attributed to a specific product only when a reliable product-specific source exists.'], trustTitle:['الدقة قبل كثرة الصفحات','Accuracy before page volume'], trust:['هذه الصفحة تقدم تصنيفًا ومداخل موسوعية عامة. ستُفصل صفحات الموديلات والمواصفات عند توفر بيانات ومراجع يمكن التحقق منها. لا تُستخدم صور أو مواصفات تجريبية بوصفها حقائق عن منتجات حقيقية.','This page provides a category map and general encyclopedia entry points. Model and specification pages will be separated when verifiable data and references are available. Placeholder imagery or specifications are never presented as facts about real products.'], policy:['اطلع على سياسات المصادر والتحقق ↗','Read source and verification policies ↗']
    };
    for (const [key, pair] of Object.entries(copy)) { const node=$(`[data-device-${key}]`); if(node) node.textContent=pair[english?1:0]; }
    document.documentElement.lang=english?'en':'ar'; document.documentElement.dir=english?'ltr':'rtl';
    const labelNode=$('#languageLabel'); if(labelNode) labelNode.textContent=english?'English':'العربية';
    document.querySelectorAll('[data-lang]').forEach(button=>button.classList.toggle('selected',button.dataset.lang===state.language));
    const localeUrl=new URL(location.href); localeUrl.searchParams.set('lang',state.language); history.replaceState({},'',localeUrl);
    window.FUNCTIVO_UPDATE_SEO?.({lang:state.language,title:english?'Global Device Encyclopedia | Functivo Knowledge Hub':'موسوعة الأجهزة العالمية | Functivo Knowledge Hub'});
    if($('#currentYear')) $('#currentYear').textContent=String(new Date().getFullYear());
    render();
  }
  $('#deviceGrid')?.addEventListener('click',event=>{
    const button=event.target.closest('[data-device-save]'); if(!button)return;
    const id=button.dataset.deviceSave; if(!sections.some(section=>section.id===id))return;
    if(state.savedSections.has(id))state.savedSections.delete(id);else state.savedSections.add(id);
    try{localStorage.setItem(DEVICE_SAVED_KEY,JSON.stringify([...state.savedSections]));}
    catch{const region=$('#toastRegion');if(region){const message=document.createElement('div');message.className='toast-message';message.textContent=label('تعذر الحفظ؛ التخزين المحلي غير متاح.','Save failed; browser storage is unavailable.');region.append(message);window.setTimeout(()=>message.remove(),2800);}return;}
    render();
  });
  $('#deviceSearch')?.addEventListener('input',event=>{state.query=event.target.value.slice(0,100);render();});
  $('#clearDeviceSearch')?.addEventListener('click',()=>{state.query='';$('#deviceSearch').value='';render();$('#deviceSearch').focus();});
  $('#languageButton')?.addEventListener('click',()=>{const pop=$('#languagePopover');pop.hidden=!pop.hidden;$('#languageButton').setAttribute('aria-expanded',String(!pop.hidden));});
  document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>{state.language=button.dataset.lang==='en'?'en':'ar';try{localStorage.setItem(LANG_KEY,state.language);}catch{};applyLanguage();$('#languagePopover').hidden=true;$('#languageButton').setAttribute('aria-expanded','false');}));
  $('#mobileMenuButton')?.addEventListener('click',()=>{const nav=$('#mainNavigation');if(!nav)return;const open=!nav.classList.contains('is-open');nav.classList.toggle('is-open',open);$('#mobileMenuButton').setAttribute('aria-expanded',String(open));});
  applyLanguage();
})();
