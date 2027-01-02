(() => {
  'use strict';
  const COPY = {
    ar: {
      backHome:'العودة للموقع ↗', team:'إدارة المستخدمين', audit:'سجل التدقيق', importExport:'استيراد وتصدير', translate:'الترجمة', search:'بحث', refresh:'تحديث', contentSearchLabel:'البحث في المحتوى', contentStatusLabel:'حالة المحتوى', teamSearchLabel:'البحث عن مستخدم', teamNote:'لا يمكن منح دور Administrator إلا بواسطة Super Admin. تتطلب إدارة الهوية موافقات منفصلة عن التحرير.', importExportNote:'التصدير بصيغة JSON محددة. الاستيراد ينشئ مسودات فقط، وتبدأ المصادر والوسائط بحالة غير متحقق منها.', exportBundle:'تصدير JSON', chooseImport:'اختيار ملف JSON', runImport:'تنفيذ الاستيراد', importLimit:'الحد الأقصى 50 سجلًا و5 ميجابايت لكل ملف. خذ نسخة احتياطية قبل الاستيراد.', recordToTranslate:'السجل المراد ترجمته', locale:'رمز اللغة', saveTranslation:'حفظ الترجمة', workflowActions:'إجراءات دورة المحتوى', workflowNote:'ملاحظة أو سبب القرار', scheduleDate:'موعد النشر', schedule:'جدولة النشر', needsUpdate:'طلب تحديث', archive:'أرشفة السجل', claimField:'حقل المعلومة', claimText:'المعلومة المطلوب توثيقها', claimSources:'المصادر الداعمة', workspace:'مساحة إدارة المعرفة', overview:'نظرة عامة', content:'المحتوى', newContent:'إنشاء محتوى', review:'قائمة المراجعة', quality:'جودة المعرفة', graph:'العلاقات المعرفية', analytics:'التحليلات', secureWorkspace:'إدارة محمية بصلاحيات الخادم', accountLink:'تسجيل الدخول أو إنشاء حساب',
      totalItems:'إجمالي السجلات', registeredItems:'السجلات المسجلة في قاعدة المعرفة', draftItems:'مسودات', waitingWork:'تحتاج إلى استكمال أو مراجعة', inReview:'قيد المراجعة', editorialQueue:'ضمن مسار الاعتماد التحريري', published:'منشور', publicLibrary:'متاح في المكتبة العامة', workflow:'مسار النشر', draft:'مسودة', draftInfo:'إنشاء المحتوى وإضافة المصادر والترجمات.', reviewInfo:'مراجعة الدقة والمصادر والحقوق.', publish:'نشر', publishInfo:'اعتماد المدير بعد اكتمال المتطلبات.', viewIssues:'عرض المشكلات', qualityInfo:'تُراجع الترجمة العربية والإنجليزية والمصادر وحقوق الصور قبل نشر أي سجل معرفي.', openIssues:'مشكلات جودة تحتاج إلى متابعة', recentContent:'آخر التحديثات', allContent:'كل المحتوى',
      title:'العنوان', type:'النوع', status:'الحالة', updated:'آخر تحديث', contentIdentity:'هوية السجل', entityType:'نوع الكيان', slug:'الرابط المختصر (Slug)', category:'التصنيف', arabicContent:'المحتوى العربي', englishContent:'المحتوى الإنجليزي', summary:'الملخص', body:'الشرح التفصيلي', sources:'المصادر والمراجع', verifiedOnly:'لا يُنشر السجل دون مصدر موثق', sourceTitle:'عنوان المصدر', publisher:'الناشر', sourceUrl:'رابط HTTPS', claimSupported:'ما المعلومة التي يدعمها المصدر؟', license:'الترخيص (إن كان للمصدر/الوسيط حق استخدام)', sourceNote:'إضافة المصدر تسجله كغير متحقق. يجب على مراجع مخول فحص المصدر ثم اعتماده قبل النشر.', cancel:'إلغاء', sourceEntity:'الكيان المصدر', relationType:'نوع العلاقة', targetEntity:'الكيان المرتبط', privacyAnalytics:'لا يتم تخزين نص البحث الخام أو عنوان IP أو بصمة الجهاز؛ تعرض اللوحة أحداثًا مجمعة ومسارات الصفحات فقط.',
      noAccessTitle:'لا تتوفر صلاحية إدارة المحتوى', noAccessText:'تحتاج إلى تسجيل الدخول بحساب يحمل دور محرر محتوى أو مراجع أو مدير. الصلاحيات يتم فرضها على الخادم وقاعدة البيانات.', notEnabledTitle:'مركز الإدارة غير جاهز بعد', notEnabledText:'طبّق ترحيل قاعدة البيانات ثم فعّل CMS_ENABLED في إعدادات الخادم. لن تُفتح الإدارة بمجرد إخفاء هذه الصفحة.', signIn:'سجّل الدخول إلى حسابك', noItems:'لا توجد سجلات في هذه القائمة.', noQueue:'لا توجد عناصر تنتظر المراجعة.', noIssues:'لا توجد مشكلات جودة مكتشفة حاليًا.', noAnalytics:'لا توجد أحداث تحليلية بعد أو أن التحليلات غير مفعّلة.', saved:'تم حفظ المسودة.', submitted:'تم إرسال السجل إلى قائمة المراجعة.', reviewed:'تم تسجيل قرار المراجعة.', publishedDone:'تم نشر السجل.', sourceRequired:'أضف مصدرًا صحيحًا عبر HTTPS. سيظل غير متحقق إلى أن يراجعه مستخدم مخول.', completeFields:'أكمل العنوان والملخص بالعربية والإنجليزية والرابط المختصر.', invalidSource:'تحقق من رابط المصدر وبياناته.', requestFailed:'تعذر إكمال العملية. تحقق من الاتصال والصلاحيات وإعدادات Supabase.',
      statusNames:{draft:'مسودة',in_review:'قيد المراجعة',approved:'معتمد',published:'منشور',needs_update:'يحتاج تحديثًا',rejected:'مرفوض',archived:'مؤرشف'}, typeNames:{definition:'تعريف',device:'جهاز',company:'شركة',brand:'علامة تجارية',product:'منتج',technology:'تقنية',article:'مقال',category:'تصنيف',software:'برنامج',driver:'تعريف جهاز',operating_system:'نظام تشغيل'}, issueNames:{missing_ar_translation:'ترجمة عربية ناقصة',missing_en_translation:'ترجمة إنجليزية ناقصة',missing_verified_source:'لا يوجد مصدر موثق',missing_verified_media:'لا توجد وسائط موثقة'}
    },
    en: {
      backHome:'Back to website ↗', team:'User management', audit:'Audit log', importExport:'Import and export', translate:'Translations', search:'Search', refresh:'Refresh', contentSearchLabel:'Search content', contentStatusLabel:'Content status', teamSearchLabel:'Search users', teamNote:'Only the Super Admin may grant Administrator. Identity-provider operations require separate approval.', importExportNote:'Export uses a versioned JSON bundle. Imports create drafts only; sources and media start unverified.', exportBundle:'Export JSON', chooseImport:'Choose JSON file', runImport:'Run import', importLimit:'Maximum 50 records and 5 MB per file. Take a backup before importing.', recordToTranslate:'Record to translate', locale:'Locale code', saveTranslation:'Save translation', workflowActions:'Editorial workflow actions', workflowNote:'Decision note or reason', scheduleDate:'Publish date and time', schedule:'Schedule publication', needsUpdate:'Request update', archive:'Archive record', claimField:'Claim field key', claimText:'Claim to document', claimSources:'Supporting sources', workspace:'Knowledge Operations', overview:'Overview', content:'Content', newContent:'Create content', review:'Review queue', quality:'Knowledge quality', graph:'Knowledge graph', analytics:'Analytics', secureWorkspace:'Server-enforced access control', accountLink:'Sign in or create an account',
      totalItems:'Total records', registeredItems:'Records in the knowledge base', draftItems:'Drafts', waitingWork:'Need completion or review', inReview:'In review', editorialQueue:'In the editorial workflow', published:'Published', publicLibrary:'Available in the public library', workflow:'Publishing workflow', draft:'Draft', draftInfo:'Create content and add sources and translations.', reviewInfo:'Check accuracy, sources and rights.', publish:'Publish', publishInfo:'Administrator approval after requirements are met.', viewIssues:'View issues', qualityInfo:'Arabic and English translations, sources and image rights are checked before publishing.', openIssues:'Quality issues requiring attention', recentContent:'Recent updates', allContent:'All content',
      title:'Title', type:'Type', status:'Status', updated:'Last update', contentIdentity:'Record identity', entityType:'Entity type', slug:'Slug', category:'Category', arabicContent:'Arabic content', englishContent:'English content', summary:'Summary', body:'Detailed explanation', sources:'Sources and references', verifiedOnly:'A verified source is required before publication', sourceTitle:'Source title', publisher:'Publisher', sourceUrl:'HTTPS URL', claimSupported:'What claim does this source support?', license:'License (where a source/media reuse license applies)', sourceNote:'New sources are marked unverified. An authorized reviewer must inspect and verify each source before publication.', cancel:'Cancel', sourceEntity:'Source entity', relationType:'Relationship type', targetEntity:'Related entity', privacyAnalytics:'Raw search text, IP addresses and device fingerprints are not stored. The dashboard displays aggregate events and page paths only.',
      noAccessTitle:'Editorial access is not available', noAccessText:'Sign in with an account that has a content editor, reviewer or administrator role. Permissions are enforced by the server and database.', notEnabledTitle:'CMS is not ready yet', notEnabledText:'Apply the platform database migration, then enable CMS_ENABLED in server settings. Hiding this page is not an access control.', signIn:'Sign in to your account', noItems:'No records found in this view.', noQueue:'There are no records waiting for review.', noIssues:'No quality issues were detected.', noAnalytics:'No analytics events yet, or analytics are disabled.', saved:'Draft saved.', submitted:'Record submitted for review.', reviewed:'Review decision recorded.', publishedDone:'Record published.', sourceRequired:'Add a valid HTTPS source. It remains unverified until an authorized reviewer checks it.', completeFields:'Complete Arabic and English titles and summaries and a valid slug.', invalidSource:'Check the source URL and details.', requestFailed:'The operation could not be completed. Check your connection, permissions and Supabase settings.',
      statusNames:{draft:'Draft',in_review:'In review',approved:'Approved',published:'Published',needs_update:'Needs update',rejected:'Rejected',archived:'Archived'}, typeNames:{definition:'Definition',device:'Device',company:'Company',brand:'Brand',product:'Product',technology:'Technology',article:'Article',category:'Category',software:'Software',driver:'Driver',operating_system:'Operating system'}, issueNames:{missing_ar_translation:'Missing Arabic translation',missing_en_translation:'Missing English translation',missing_verified_source:'No verified source',missing_verified_media:'No verified media'}
    }
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = { language: 'ar', status: null, items: [], currentId: '', views: { overview:'نظرة عامة',content:'المحتوى',editor:'إنشاء محتوى',review:'قائمة المراجعة',quality:'جودة المعرفة',graph:'العلاقات المعرفية',analytics:'التحليلات',team:'إدارة المستخدمين',audit:'سجل التدقيق','import-export':'استيراد وتصدير',translate:'الترجمة' }, currentView:'overview', csrf:'' };
  const copy = () => COPY[state.language];
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const titleOf = (item) => item.translations?.[state.language]?.title || (state.language === 'ar' ? (item.translations?.ar?.title || item.translations?.en?.title) : (item.translations?.en?.title || item.translations?.ar?.title)) || item.slug;
  const dateOf = (value) => value ? new Date(value).toLocaleDateString(state.language === 'ar' ? 'ar-EG' : 'en-US') : '—';

  function toast(message, kind = 'info') {
    const node = $('#cmsToast'); node.textContent = message; node.dataset.kind = kind; node.hidden = false;
    clearTimeout(toast.timer); toast.timer = setTimeout(() => { node.hidden = true; }, 3400);
  }
  function applyLanguage() {
    document.documentElement.lang = state.language; document.documentElement.dir = (state.language === "ar" || state.language === "ur") ? "rtl" : "ltr";
    document.body.classList.toggle('page-en', state.language === 'en');
    $$('[data-copy]').forEach(node => { const value = copy()[node.dataset.copy]; if (typeof value === 'string') node.textContent = value; });
    $('#cmsLanguage').textContent = state.language === 'ar' ? 'EN' : 'عربي';
    $('#cmsViewTitle').textContent = copy()[state.currentView] || copy().overview;
    $('#cmsViewSubtitle').textContent = state.language === 'ar' ? 'إدارة دورة حياة المحتوى ومراجع المعرفة وجودة البيانات.' : 'Manage content lifecycle, knowledge references and data quality.';
    renderAll();
  }
  async function api(url, options = {}) {
    const response = await fetch(url, { credentials:'same-origin', cache:'no-store', ...options, headers:{ accept:'application/json', ...(options.headers || {}) } });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw Object.assign(new Error(payload.error || copy().requestFailed), { code:payload.code, status:response.status });
    return payload;
  }
  async function csrf() {
    if (state.csrf) return state.csrf;
    const result = await api('/api/auth/csrf'); state.csrf = result.csrfToken; return state.csrf;
  }
  async function write(url, method, body) {
    const token = await csrf();
    return api(url, { method, headers:{ 'content-type':'application/json', 'x-csrf-token':token }, body:JSON.stringify(body ?? {}) });
  }
  function showGate(title, message, requirements = []) {
    $('#cmsWorkspace').hidden = true; $('#cmsGate').hidden = false;
    $('#cmsGateTitle').textContent = title; $('#cmsGateText').textContent = message;
    const list = $('#cmsRequirements'); list.replaceChildren();
    requirements.forEach(item => { const li = document.createElement('li'); li.textContent = item; list.append(li); });
  }
  function switchView(name) {
    if (!$('#view-' + name)) return;
    state.currentView = name;
    $$('.cms-nav button').forEach(button => button.classList.toggle('is-active', button.dataset.view === name));
    $$('.cms-view').forEach(view => view.classList.toggle('is-active', view.id === `view-${name}`));
    $('#cmsViewTitle').textContent = copy()[name] || name;
    if (name === 'content') loadItems();
    if (name === 'review') loadReview();
    if (name === 'moderation') loadModeration();
    if (name === 'quality') loadQuality();
    if (name === 'graph') loadGraph();
    if (name === 'analytics') loadAnalytics();
    if (name === 'team') loadUsers();
    if (name === 'audit') loadAudit();
    if (name === 'import-export') renderImportExport();
    if (name === 'translate') loadTranslationRecords();
  }
  function renderStats() {
    const counts = { total:state.items.length, draft:0, inReview:0, published:0 };
    state.items.forEach(item => { if (item.status === 'draft' || item.status === 'rejected') counts.draft++; if (item.status === 'in_review') counts.inReview++; if (item.status === 'published') counts.published++; });
    $('#statTotal').textContent = String(counts.total); $('#statDraft').textContent = String(counts.draft); $('#statReview').textContent = String(counts.inReview); $('#statPublished').textContent = String(counts.published);
    $('#recentItems').replaceChildren();
    state.items.slice(0,5).forEach(item => {
      const row = document.createElement('div'); row.className = 'cms-recent-row';
      const info = document.createElement('div'); const title = document.createElement('b'); title.textContent = titleOf(item); const meta = document.createElement('small'); meta.textContent = `${item.slug} · ${dateOf(item.updated_at)}`; info.append(title, meta);
      const status = document.createElement('span'); status.className = 'cms-status-pill'; status.dataset.status = item.status; status.textContent = copy().statusNames[item.status] || item.status;
      row.append(info,status); $('#recentItems').append(row);
    });
  }
  function renderItems() {
    const query = $('#contentSearch').value.trim().toLocaleLowerCase(); const tbody = $('#contentRows'); tbody.replaceChildren();
    const items = state.items.filter(item => `${titleOf(item)} ${item.slug}`.toLocaleLowerCase().includes(query));
    items.forEach(item => {
      const row = document.createElement('tr');
      const titleCell = document.createElement('td'); const title = document.createElement('b'); title.textContent = titleOf(item); const slug = document.createElement('small'); slug.textContent = item.slug; titleCell.append(title,slug);
      const type = document.createElement('td'); type.textContent = copy().typeNames[item.entity_type] || item.entity_type;
      const statusCell = document.createElement('td'); const status = document.createElement('span'); status.className='cms-status-pill'; status.dataset.status=item.status; status.textContent=copy().statusNames[item.status] || item.status; statusCell.append(status);
      const updated = document.createElement('td'); updated.textContent = dateOf(item.updated_at);
      const actionCell = document.createElement('td'); const button = document.createElement('button'); button.type='button'; button.className='cms-row-button'; button.dataset.edit=item.id; button.textContent=state.status?.capabilities?.translate&&!state.status?.capabilities?.edit?(state.language==='ar'?'ترجمة':'Translate'):(state.language==='ar'?'فتح':'Open'); actionCell.append(button);
      row.append(titleCell,type,statusCell,updated,actionCell); tbody.append(row);
    });
    $('#contentEmpty').hidden = items.length > 0;
  }
  async function loadItems() {
    try {
      const status = $('#contentStatus').value; const result = await api(`/api/cms/items?limit=100${status ? `&status=${encodeURIComponent(status)}` : ''}`);
      state.items = result.items || []; renderItems(); renderStats(); renderGraphSelects();
    } catch (error) { toast(error.message || copy().requestFailed,'error'); }
  }
  function clearEditor() {
    state.currentId = ''; $('#editorId').value=''; $('#contentForm').reset(); $('#contentCategory').value='general'; $('#editorStatus').textContent=state.language==='ar'?'مسودة جديدة':'New draft'; $('#editorStatus').dataset.status='draft'; $('#submitReview').disabled=true; $('#publishItem').hidden=true;
  }
  async function openEditor(id = '') {
    clearEditor();
    if (id) {
      try {
        const result = await api(`/api/cms/items/${id}`); const item = result.item; state.currentId=id; $('#editorId').value=id;
        $('#entityType').value=item.entity_type; $('#contentSlug').value=item.slug; $('#contentCategory').value=item.category;
        const translations = Object.fromEntries((result.translations || []).map(row => [row.locale,row]));
        for (const [locale,suffix] of [['ar','Ar'],['en','En']]) {
          const entry=translations[locale] || {};
          $(`#title${suffix}`).value=entry.title||''; $(`#summary${suffix}`).value=entry.summary||''; $(`#body${suffix}`).value=entry.body||'';
        }
        // Existing sources remain visible in the registry; keep the add-source form blank
        // so saving an edited record cannot silently duplicate its first source.
        renderMediaAndRevisions(result.media||[],result.revisions||[]); renderSourcesAndClaims(result.sources||[],result.claims||[],result.claimSources||[]);
        $('#editorStatus').textContent=copy().statusNames[item.status]||item.status; $('#editorStatus').dataset.status=item.status;
        const canEdit=Boolean(state.status?.capabilities?.edit);
        $$('#contentForm input:not([type="hidden"]),#contentForm textarea,#contentForm select').forEach(node=>{node.disabled=!canEdit;});
        $('#saveDraft').hidden=!canEdit; $('#addMedia').hidden=!canEdit; $('#addClaim').hidden=!canEdit;
        $('#sourceRows').hidden=false; $('#claimSourceIds').disabled=!canEdit;
        configureWorkflowActions(item.status);
        $('#submitReview').disabled=!['draft','rejected','needs_update'].includes(item.status);
        $('#submitReview').hidden=!canEdit; $('#publishItem').hidden=!(item.status==='approved' && state.status?.capabilities?.publish);
      } catch (error) { toast(error.message || copy().requestFailed,'error'); return; }
    }
    if(!id){$$('#contentForm input:not([type="hidden"]),#contentForm textarea,#contentForm select').forEach(node=>{node.disabled=!state.status?.capabilities?.edit;});$('#saveDraft').hidden=!state.status?.capabilities?.edit;$('#addMedia').hidden=!state.status?.capabilities?.edit;$('#addClaim').hidden=!state.status?.capabilities?.edit;$('#sourceRows').replaceChildren();$('#claimRows').replaceChildren();$('#claimSourceIds').replaceChildren();$('#workflowPanel').hidden=true;}
    switchView('editor');
  }
  function renderMediaAndRevisions(media, revisions) {
    const mediaRoot=$('#mediaRows'), revisionRoot=$('#revisionRows');
    mediaRoot.replaceChildren(); revisionRoot.replaceChildren();
    media.forEach(asset=>{
      const row=document.createElement('div'); row.className='cms-review-row';
      const info=document.createElement('div'); const title=document.createElement('b'); title.textContent=asset.media_role||'media';
      const meta=document.createElement('small'); meta.textContent=`${asset.verification_status} · ${asset.media_url}`; info.append(title,meta);
      const actions=document.createElement('div'); actions.className='cms-inline-actions';
      if(state.status?.capabilities?.quality && asset.verification_status!=='verified'){
        const verify=document.createElement('button'); verify.type='button'; verify.className='approve'; verify.textContent=state.language==='ar'?'تحقق من المصدر والترخيص':'Verify rights';
        verify.addEventListener('click',async()=>{try{await write(`/api/cms/media/${asset.id}/verify`,'POST',{verified:true});toast(state.language==='ar'?'تم التحقق من الوسائط.':'Media verified.','success');await openEditor(state.currentId);}catch(error){toast(error.message||copy().requestFailed,'error');}}); actions.append(verify);
      }
      row.append(info,actions); mediaRoot.append(row);
    });
    if(!mediaRoot.children.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=state.language==='ar'?'لا توجد وسائط مسجلة لهذا المحتوى.':'No media records for this item.';mediaRoot.append(empty);}
    revisions.forEach(revision=>{
      const row=document.createElement('div'); row.className='cms-review-row';
      const info=document.createElement('div'); const title=document.createElement('b'); title.textContent=`${revision.revision_kind} · #${revision.id}`; const meta=document.createElement('small'); meta.textContent=dateOf(revision.created_at); info.append(title,meta);
      const actions=document.createElement('div'); actions.className='cms-inline-actions';
      if(state.status?.capabilities?.edit){const restore=document.createElement('button');restore.type='button';restore.textContent=copy().restoreRevision;restore.addEventListener('click',async()=>{try{await write(`/api/cms/revisions/${revision.id}/restore`,'POST',{});toast(copy().revisionRestored,'success');await openEditor(state.currentId);}catch(error){toast(error.message||copy().requestFailed,'error');}});actions.append(restore);}
      row.append(info,actions); revisionRoot.append(row);
    });
    if(!revisionRoot.children.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=state.language==='ar'?'لا توجد إصدارات سابقة بعد.':'No earlier revisions yet.';revisionRoot.append(empty);}
  }
  function renderSourcesAndClaims(sources, claims, claimSources) {
    const sourceRoot=$('#sourceRows'), claimRoot=$('#claimRows'), sourceSelect=$('#claimSourceIds');
    sourceRoot.replaceChildren(); claimRoot.replaceChildren(); sourceSelect.replaceChildren();
    sources.forEach(source=>{
      const option=document.createElement('option'); option.value=source.id; option.textContent=`${source.title} · ${source.verification_status}`; sourceSelect.append(option);
      const row=document.createElement('div'); row.className='cms-review-row';
      const info=document.createElement('div'); const title=document.createElement('b'); title.textContent=source.title;
      const meta=document.createElement('small'); meta.textContent=`${source.verification_status} · ${source.source_type||'reference'} · ${source.url}`; info.append(title,meta);
      const actions=document.createElement('div'); actions.className='cms-inline-actions';
      if(state.status?.capabilities?.quality && source.verification_status!=='verified'){
        const verify=document.createElement('button'); verify.type='button'; verify.className='approve'; verify.textContent=state.language==='ar'?'اعتماد المصدر':'Verify source';
        verify.addEventListener('click',async()=>{try{await write(`/api/cms/sources/${source.id}/verify`,'POST',{verified:true});toast(state.language==='ar'?'تم اعتماد المصدر.':'Source verified.','success');await openEditor(state.currentId);}catch(error){toast(error.message||copy().requestFailed,'error');}}); actions.append(verify);
      }
      row.append(info,actions); sourceRoot.append(row);
    });
    if(!sources.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=state.language==='ar'?'لم تُضف مصادر بعد.':'No sources added yet.';sourceRoot.append(empty);}
    claims.forEach(claim=>{
      const row=document.createElement('div'); row.className='cms-review-row';
      const info=document.createElement('div'); const title=document.createElement('b'); title.textContent=`${claim.field_key} · ${claim.verification_status}`;
      const meta=document.createElement('small'); meta.textContent=claim.claim_text; info.append(title,meta);
      const linked=(claimSources||[]).filter(item=>item.claim_id===claim.id).map(item=>item.source_id.slice(0,8)).join(', ');
      const links=document.createElement('small'); links.textContent=(state.language==='ar'?'معرّفات المصادر: ':'Source IDs: ')+(linked||'—'); info.append(links);
      const actions=document.createElement('div'); actions.className='cms-inline-actions';
      if(state.status?.capabilities?.quality && claim.verification_status==='needs_review'){
        const verify=document.createElement('button'); verify.type='button'; verify.className='approve'; verify.textContent=state.language==='ar'?'تأكيد الادعاء':'Verify claim';
        verify.addEventListener('click',async()=>{try{await write(`/api/cms/claims/${claim.id}/verify`,'POST',{verified:true});toast(state.language==='ar'?'تم توثيق الادعاء.':'Claim verified.','success');await openEditor(state.currentId);}catch(error){toast(error.message||copy().requestFailed,'error');}}); actions.append(verify);
      }
      row.append(info,actions); claimRoot.append(row);
    });
    if(!claims.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=state.language==='ar'?'لا توجد ادعاءات مرتبطة بحقول حتى الآن.':'No field-level claims yet.';claimRoot.append(empty);}
    $('#addClaim').disabled=sources.length===0;
  }
  function configureWorkflowActions(status) {
    const caps=state.status?.capabilities||{}; const panel=$('#workflowPanel');
    const canManager=Boolean(caps.manageWorkflow); const canReviewer=Boolean(caps.review);
    panel.hidden=!(canManager||canReviewer) || !state.currentId;
    $('#scheduleItem').hidden=!canManager || status!=='approved';
    $('#archiveItem').hidden=!canManager || status==='archived';
    $('#needsUpdateItem').hidden=!canReviewer || !['published','approved'].includes(status);
  }
  async function addClaim() {
    if(!state.currentId) return;
    const sourceIds=[...$('#claimSourceIds').selectedOptions].map(option=>option.value);
    try {
      await write(`/api/cms/items/${state.currentId}/claims`,'POST',{fieldKey:$('#claimFieldKey').value.trim(),claimText:$('#claimText').value.trim(),sourceIds});
      $('#claimFieldKey').value=''; $('#claimText').value=''; toast(state.language==='ar'?'أضيف الادعاء إلى قائمة المراجعة.':'Claim submitted for verification.','success'); await openEditor(state.currentId);
    } catch(error) { toast(error.message||copy().requestFailed,'error'); }
  }
  async function workflowAction(action) {
    if(!state.currentId) return;
    const note=$('#workflowNote').value.trim();
    if(['archive','needs-update'].includes(action) && note.length<5) return toast(state.language==='ar'?'اكتب سببًا واضحًا (5 أحرف على الأقل).':'Enter a reason (at least 5 characters).','error');
    let body={note};
    if(action==='schedule'){
      const raw=$('#scheduleDate').value; const date=new Date(raw);
      if(!raw || Number.isNaN(date.getTime())) return toast(state.language==='ar'?'حدد موعد نشر صحيحًا.':'Choose a valid publish date.','error');
      body={publishAt:date.toISOString()};
    }
    try { await write(`/api/cms/items/${state.currentId}/${action}`,'POST',body); toast(state.language==='ar'?'تم تحديث دورة المحتوى.':'Workflow updated.','success'); await openEditor(state.currentId); await loadItems(); }
    catch(error) { toast(error.message||copy().requestFailed,'error'); }
  }

  async function addMedia() {
    if(!state.currentId) return toast(state.language==='ar'?'احفظ المسودة أولًا قبل إضافة الوسائط.':'Save the draft before adding media.','error');
    const mediaUrl=$('#mediaUrl').value.trim();
    const altText={ar:$('#altAr').value.trim(),en:$('#altEn').value.trim()};
    if(!mediaUrl||(!altText.ar&&!altText.en)) return toast(state.language==='ar'?'أدخل رابط الوسائط ونصًا بديلًا واحدًا على الأقل.':'Enter a media URL and at least one alt text.','error');
    try {
      await write(`/api/cms/items/${state.currentId}/media`,'POST',{mediaUrl,sourceUrl:$('#mediaSource').value.trim(),mediaRole:$('#mediaRole').value,altText,licenseName:$('#licenseName').value.trim(),licenseUrl:$('#licenseUrl').value.trim(),attribution:$('#mediaAttribution').value.trim()});
      $('#mediaUrl').value='';$('#mediaSource').value='';$('#altAr').value='';$('#altEn').value='';$('#licenseName').value='';$('#licenseUrl').value='';$('#mediaAttribution').value='';
      toast(copy().mediaAdded,'success'); await openEditor(state.currentId);
    } catch(error){toast(error.message||copy().requestFailed,'error');}
  }

  function readEditor() {
    const slug=$('#contentSlug').value.trim().toLowerCase();
    const translations={
      ar:{title:$('#titleAr').value.trim(),summary:$('#summaryAr').value.trim(),body:$('#bodyAr').value,slug:`${slug}-ar`},
      en:{title:$('#titleEn').value.trim(),summary:$('#summaryEn').value.trim(),body:$('#bodyEn').value,slug:`${slug}-en`}
    };
    const sourceTitle=$('#sourceTitle').value.trim(); const sourceUrl=$('#sourceUrl').value.trim();
    const sources=sourceTitle || sourceUrl ? [{title:sourceTitle,publisher:$('#sourcePublisher').value.trim(),url:sourceUrl,claimSupported:$('#sourceClaim').value.trim(),license:$('#sourceLicense').value.trim()}] : [];
    return { entityType:$('#entityType').value,slug,category:$('#contentCategory').value.trim(),translations,sources };
  }
  async function saveDraft(event) {
    event?.preventDefault(); const body=readEditor();
    const schemas = window.FUNCTIVO_DATA_SCHEMAS || null;
    const isValidHttps = (url) => schemas?.isHttpsUrl ? schemas.isHttpsUrl(url) : /^https:\/\//i.test(String(url || ''));
    const schemaType = body.entityType === 'operating_system' ? 'os' : body.entityType;
    if (body.slug.length<2 || !/^[a-z0-9][a-z0-9-]{1,159}$/.test(body.slug) || body.translations.ar.title.length<2 || body.translations.en.title.length<2 || body.translations.ar.summary.length<10 || body.translations.en.summary.length<10) return toast(copy().completeFields,'error');
    if (body.sources.length) {
      const src = body.sources[0];
      if (!src.title || !isValidHttps(src.url)) return toast(copy().invalidSource,'error');
      if (schemas?.validateSource) {
        const res = schemas.validateSource({ ...src, publisher: src.publisher || 'Pending review', verifiedAt: new Date().toISOString().slice(0,10) });
        if (!res.valid) return toast(copy().invalidSource,'error');
      }
      toast(copy().sourceRequired,'info');
    }
    if (schemas?.resolveSchema && !['technology','article','category'].includes(schemaType) && !schemas.resolveSchema(schemaType)) return toast(copy().completeFields,'error');
    try {
      const result=state.currentId ? await write(`/api/cms/items/${state.currentId}`,'PATCH',body) : await write('/api/cms/items','POST',body);
      state.currentId=result.item?.id || result.id || state.currentId; $('#editorId').value=state.currentId; $('#submitReview').disabled=!state.currentId;
      $('#editorStatus').textContent=copy().statusNames.draft; $('#editorStatus').dataset.status='draft'; toast(copy().saved,'success'); await openEditor(state.currentId); await loadItems();
    } catch(error) { toast(error.message || copy().requestFailed,'error'); }
  }
  async function submitForReview() {
    if (!state.currentId) return;
    try { await write(`/api/cms/items/${state.currentId}/submit`,'POST',{}); $('#editorStatus').textContent=copy().statusNames.in_review; $('#editorStatus').dataset.status='in_review'; $('#submitReview').disabled=true; toast(copy().submitted,'success'); await loadItems(); }
    catch(error) { toast(error.message || copy().requestFailed,'error'); }
  }
  async function publishItem() {
    if (!state.currentId) return;
    try { await write(`/api/cms/items/${state.currentId}/publish`,'POST',{}); $('#editorStatus').textContent=copy().statusNames.published; $('#editorStatus').dataset.status='published'; $('#publishItem').hidden=true; toast(copy().publishedDone,'success'); await loadItems(); }
    catch(error) { toast(error.message || copy().requestFailed,'error'); }
  }
  async function loadReview() {
    const root=$('#reviewRows'); root.replaceChildren();
    try {
      const result=await api('/api/cms/review-queue'); const reviewers=state.status?.capabilities?.manageWorkflow ? (await api('/api/cms/reviewers')).reviewers||[] : []; const items=new Map((result.items||[]).map(item=>[item.id,item]));
      (result.tasks||[]).forEach(task=>{
        const item=items.get(task.content_id); if(!item)return;
        const row=document.createElement('div'); row.className='cms-review-row';
        const info=document.createElement('div'); const title=document.createElement('b'); title.textContent=`${item.slug} · ${copy().typeNames[item.entity_type]||item.entity_type}`; const meta=document.createElement('small'); meta.textContent=dateOf(task.created_at); info.append(title,meta);
        const actions=document.createElement('div'); actions.className='cms-inline-actions';
        if(state.status?.capabilities?.manageWorkflow){
          const reviewerSelect=document.createElement('select'); reviewerSelect.className='cms-row-button'; reviewerSelect.setAttribute('aria-label',state.language==='ar'?'تعيين المراجع':'Assign reviewer');
          reviewers.forEach(reviewer=>{const option=document.createElement('option');option.value=reviewer.user_id;option.textContent=reviewer.display_name;reviewerSelect.append(option);});
          if(task.assigned_to) reviewerSelect.value=task.assigned_to;
          const assign=document.createElement('button');assign.type='button';assign.className='cms-row-button';assign.textContent=state.language==='ar'?'تعيين':'Assign';assign.disabled=!reviewers.length;
          assign.addEventListener('click',async()=>{try{await write(`/api/cms/review-tasks/${task.id}/assign`,'POST',{reviewerId:reviewerSelect.value});toast(state.language==='ar'?'تم تعيين المراجع.':'Reviewer assigned.','success');await loadReview();}catch(error){toast(error.message||copy().requestFailed,'error');}});
          actions.append(reviewerSelect,assign);
        }
        for(const decision of ['approve','reject']) { const button=document.createElement('button'); button.type='button'; button.className=decision; button.textContent=decision==='approve'?(state.language==='ar'?'اعتماد':'Approve'):(state.language==='ar'?'رفض':'Reject'); button.addEventListener('click',async()=>{try{await write(`/api/cms/items/${item.id}/review`,'POST',{decision,note:''});toast(copy().reviewed,'success');loadReview();loadItems();}catch(error){toast(error.message||copy().requestFailed,'error');}}); actions.append(button); }
        row.append(info,actions); root.append(row);
      });
      if(!root.children.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=copy().noQueue;root.append(empty);}
    } catch(error) { toast(error.message||copy().requestFailed,'error'); }
  }
  async function loadModeration() {
    const commentsRoot=$('#moderationComments'), reportsRoot=$('#moderationReports');
    commentsRoot.replaceChildren(); reportsRoot.replaceChildren();
    try {
      const result=await api('/api/community/moderation/queue');
      (result.comments||[]).forEach(comment=>{
        const row=document.createElement('article'); row.className='cms-review-row';
        const info=document.createElement('div'); const title=document.createElement('b'); title.textContent=comment.author_display_name|| (state.language==='ar'?'عضو':'Member');
        const meta=document.createElement('small'); meta.textContent=`${comment.target_type}/${comment.target_slug} · ${dateOf(comment.created_at)}`;
        const body=document.createElement('p'); body.className='cms-panel-copy'; body.textContent=comment.body; info.append(title,meta,body);
        const actions=document.createElement('div'); actions.className='cms-inline-actions';
        for(const [action,label,klass] of [['approve',copy().approveComment,'approve'],['reject',copy().rejectComment,'reject'],['hide',copy().hideComment,'reject']]) {
          const button=document.createElement('button'); button.type='button'; button.className=klass; button.textContent=label;
          button.addEventListener('click',async()=>{try{await write(`/api/community/moderation/${comment.id}`,'POST',{action,note:''});toast(state.language==='ar'?'تم تحديث حالة التعليق.':'Comment status updated.','success');await loadModeration();}catch(error){toast(error.message||copy().requestFailed,'error');}}); actions.append(button);
        }
        row.append(info,actions); commentsRoot.append(row);
      });
      if(!commentsRoot.children.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=copy().noComments;commentsRoot.append(empty);}
      (result.reports||[]).forEach(report=>{
        const row=document.createElement('article'); row.className='cms-review-row';
        const info=document.createElement('div'); const title=document.createElement('b'); title.textContent=report.reason;
        const meta=document.createElement('small'); meta.textContent=`${report.id.slice(0,8)} · ${dateOf(report.created_at)} · ${report.comment_id.slice(0,8)}`;
        const detail=document.createElement('p'); detail.className='cms-panel-copy'; detail.textContent=report.details||''; info.append(title,meta,detail);
        const actions=document.createElement('div'); actions.className='cms-inline-actions';
        for(const [action,label,klass] of [['dismiss_report',copy().dismissReport,''],['action_report',copy().actionReport,'reject']]) {
          const button=document.createElement('button'); button.type='button'; button.className=klass; button.textContent=label;
          button.addEventListener('click',async()=>{try{await write(`/api/community/reports/${report.id}/resolve`,'POST',{action,note:''});toast(state.language==='ar'?'تم إغلاق البلاغ.':'Report resolved.','success');await loadModeration();}catch(error){toast(error.message||copy().requestFailed,'error');}}); actions.append(button);
        }
        row.append(info,actions); reportsRoot.append(row);
      });
      if(!reportsRoot.children.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=copy().noReports;reportsRoot.append(empty);}
    } catch(error) { toast(error.message||copy().requestFailed,'error'); }
  }

  async function loadQuality() {
    const root=$('#qualityRows'); root.replaceChildren();
    try {
      const result=await api('/api/cms/quality'); $('#qualityCount').textContent=String(result.issues?.length||0);
      (result.issues||[]).forEach(issue=>{const row=document.createElement('div');row.className='cms-quality-row';const info=document.createElement('div');const title=document.createElement('b');title.textContent=copy().issueNames[issue.issue_code]||issue.issue_code;const meta=document.createElement('small');meta.textContent=`${issue.slug} · ${issue.entity_type}`;info.append(title,meta);const priority=document.createElement('span');priority.className='cms-status-pill';priority.textContent=issue.priority;row.append(info,priority);root.append(row);});
      if(!root.children.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=copy().noIssues;root.append(empty);}
    } catch(error) { toast(error.message||copy().requestFailed,'error'); }
  }
  function renderGraphSelects() {
    for(const selector of ['#graphSource','#graphTarget']) {const select=$(selector);if(!select)continue;const selected=select.value;select.replaceChildren();state.items.forEach(item=>{const option=document.createElement('option');option.value=item.id;option.textContent=`${titleOf(item)} · ${item.slug}`;select.append(option);});if([...select.options].some(option=>option.value===selected))select.value=selected;}
  }
  async function loadGraph() {
    try { await loadItems(); const result=await api('/api/cms/relationships'); const root=$('#graphRows');root.replaceChildren();(result.relationships||[]).forEach(rel=>{const row=document.createElement('div');row.className='cms-review-row';const info=document.createElement('div');const title=document.createElement('b');title.textContent=`${rel.source_item_id.slice(0,8)} → ${rel.target_item_id.slice(0,8)}`;const meta=document.createElement('small');meta.textContent=`${rel.relationship_type} · ${rel.verification_status}`;info.append(title,meta);row.append(info);root.append(row);});if(!root.children.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=copy().noItems;root.append(empty);} }
    catch(error){toast(error.message||copy().requestFailed,'error');}
  }
  async function loadAnalytics() {
    const summary=$('#analyticsSummary'), routes=$('#analyticsRoutes');summary.replaceChildren();routes.replaceChildren();
    try {const result=await api('/api/analytics/summary');const stats=[[state.language==='ar'?'إجمالي الأحداث':'Total events',result.totalEvents],[state.language==='ar'?'أحداث الصفحات':'Page views',result.byType?.page_view||0],[state.language==='ar'?'عمليات البحث':'Searches',result.byType?.search_submit||0],[state.language==='ar'?'استخدام المساعد':'Assistant opens',result.byType?.assistant_open||0]];stats.forEach(([label,value])=>{const card=document.createElement('article');card.className='cms-stat-card';const name=document.createElement('span');name.textContent=label;const number=document.createElement('strong');number.textContent=String(value);card.append(name,number);summary.append(card);});(result.topRoutes||[]).forEach(item=>{const row=document.createElement('div');row.className='cms-route-row';const name=document.createElement('div');const route=document.createElement('b');route.textContent=item.route;const meta=document.createElement('small');meta.textContent=state.language==='ar'?'زيارات/أحداث':'Events';name.append(route,meta);const count=document.createElement('span');count.className='cms-status-pill';count.textContent=String(item.count);row.append(name,count);routes.append(row);});if(!result.totalEvents){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=copy().noAnalytics;routes.append(empty);}}
    catch(error){toast(error.message||copy().requestFailed,'error');}
  }
  async function loadUsers() {
    const root=$('#teamRows'); root.replaceChildren();
    try {
      const q=$('#teamSearch').value.trim(); const result=await api(`/api/cms/users?limit=100${q?`&q=${encodeURIComponent(q)}`:''}`);
      const roles=['content_manager','content_editor','content_reviewer','content_translator','viewer'];
      if((state.status?.user?.roles||[]).includes('owner')) roles.push('content_admin');
      (result.users||[]).forEach(user=>{
        const row=document.createElement('div'); row.className='cms-review-row';
        const info=document.createElement('div'); const title=document.createElement('b'); title.textContent=user.display_name||user.username||user.user_id;
        const meta=document.createElement('small'); meta.textContent=`${user.username||'—'} · ${user.user_id} · ${user.account_status}`;
        const current=document.createElement('small'); current.textContent=(user.roles||[]).join(', ')||'—'; info.append(title,meta,current);
        const actions=document.createElement('div'); actions.className='cms-inline-actions';
        const select=document.createElement('select'); select.className='cms-row-button'; roles.forEach(role=>{const option=document.createElement('option');option.value=role;option.textContent=role;select.append(option);});
        const grant=document.createElement('button'); grant.type='button'; grant.textContent=state.language==='ar'?'منح الدور':'Grant role';
        const revoke=document.createElement('button'); revoke.type='button'; revoke.textContent=state.language==='ar'?'سحب الدور':'Revoke role';
        async function change(granted){try{await write(`/api/cms/users/${user.user_id}/roles`,'PATCH',{role:select.value,granted});toast(state.language==='ar'?'تم تحديث الصلاحية.':'Role updated.','success');await loadUsers();}catch(error){toast(error.message||copy().requestFailed,'error');}}
        grant.addEventListener('click',()=>change(true)); revoke.addEventListener('click',()=>change(false));
        if((user.roles||[]).includes('owner')){select.disabled=true;grant.disabled=true;revoke.disabled=true;}
        actions.append(select,grant,revoke); row.append(info,actions); root.append(row);
      });
      if(!root.children.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=state.language==='ar'?'لا يوجد مستخدمون مطابقون.':'No matching users.';root.append(empty);}
    } catch(error){toast(error.message||copy().requestFailed,'error');}
  }
  async function loadAudit() {
    const root=$('#auditRows'); root.replaceChildren();
    try {
      const result=await api('/api/cms/audit?limit=150');
      (result.events||[]).forEach(event=>{
        const row=document.createElement('div');row.className='cms-review-row';const info=document.createElement('div');
        const title=document.createElement('b');title.textContent=event.action;
        const meta=document.createElement('small');meta.textContent=`${event.actor_name||event.actor_id||'System'} · ${event.entity_type||''}/${event.entity_id||''} · ${dateOf(event.created_at)}`;
        const details=document.createElement('small');details.textContent=JSON.stringify(event.metadata||{}).slice(0,1200);info.append(title,meta,details);row.append(info);root.append(row);
      });
      if(!root.children.length){const empty=document.createElement('p');empty.className='cms-empty';empty.textContent=state.language==='ar'?'لا توجد أحداث تدقيق مسجلة.':'No audit events yet.';root.append(empty);}
    } catch(error){toast(error.message||copy().requestFailed,'error');}
  }
  function renderImportExport(){ $('#runImport').disabled=!$('#importBundleFile').files?.length; }
  async function exportBundle(){
    try{const result=await api('/api/cms/export');const blob=new Blob([JSON.stringify(result.bundle,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=`functivo-cms-export-${new Date().toISOString().slice(0,10)}.json`;document.body.append(link);link.click();link.remove();URL.revokeObjectURL(url);if(result.bundle?.truncated)toast(state.language==='ar'?'تم تصدير أول 1000 سجل فقط؛ التصدير الجزئي معلّم داخل الملف.':'Exported first 1000 records; the bundle is marked as truncated.','info');else toast(state.language==='ar'?'تم تصدير البيانات.':'Export complete.','success');}
    catch(error){toast(error.message||copy().requestFailed,'error');}
  }
  async function importBundle(){
    const file=$('#importBundleFile').files?.[0];if(!file)return;
    if(file.size>5*1024*1024)return toast(state.language==='ar'?'حجم الملف يتجاوز 5 ميجابايت.':'File exceeds 5 MB.','error');
    try{const bundle=JSON.parse(await file.text());if(!window.confirm(state.language==='ar'?'سيتم إنشاء السجلات كمسودات، وستبقى المصادر والوسائط غير متحققة. هل تريد المتابعة؟':'Records will be created as drafts and evidence will remain unverified. Continue?'))return;const result=await write('/api/cms/import','POST',bundle);toast(`${state.language==='ar'?'تم استيراد':'Imported'} ${result.import?.imported||bundle.items?.length||0}`, 'success');await loadItems();$('#importBundleFile').value='';$('#importFileName').textContent='';renderImportExport();}
    catch(error){toast(error.message||copy().requestFailed,'error');}
  }
  async function loadTranslationRecords(){
    const select=$('#translationItemId');const selected=select.value;select.replaceChildren();
    if(!state.items.length)await loadItems();
    state.items.forEach(item=>{const option=document.createElement('option');option.value=item.id;option.textContent=`${titleOf(item)} · ${item.slug}`;select.append(option);});
    if([...select.options].some(option=>option.value===selected))select.value=selected;
    if(select.value)await loadTranslationForm();
  }
  async function loadTranslationForm(){
    const id=$('#translationItemId').value;if(!id)return;
    try{const result=await api(`/api/cms/items/${id}`);const locale=$('#translationLocale').value.trim()||'ar';const entry=(result.translations||[]).find(item=>item.locale===locale)||{};
      $('#translationSlug').value=entry.slug||`${result.item.slug}-${locale}`;$('#translationTitle').value=entry.title||'';$('#translationSummary').value=entry.summary||'';$('#translationBody').value=entry.body||'';
    }catch(error){toast(error.message||copy().requestFailed,'error');}
  }
  async function openTranslation(id){await switchView('translate');$('#translationItemId').value=id;await loadTranslationForm();}
  async function saveTranslation(event){event.preventDefault();const id=$('#translationItemId').value;const locale=$('#translationLocale').value.trim();const translation={slug:$('#translationSlug').value.trim(),title:$('#translationTitle').value.trim(),summary:$('#translationSummary').value.trim(),body:$('#translationBody').value};
    try{await write(`/api/cms/items/${id}/translations`,'PUT',{locale,translation});toast(state.language==='ar'?'تم حفظ الترجمة.':'Translation saved.','success');await loadItems();await loadTranslationForm();}
    catch(error){toast(error.message||copy().requestFailed,'error');}
  }

  function renderAll() { renderStats(); renderItems(); }

  async function initialize() {
    $('#cmsLanguage').addEventListener('click',()=>{state.language=state.language==='ar'?'en':'ar';applyLanguage();});
    $$('.cms-nav button').forEach(button=>button.addEventListener('click',()=>switchView(button.dataset.view)));
    $$('[data-go]').forEach(button=>button.addEventListener('click',()=>switchView(button.dataset.go)));
    $('#cmsQuickCreate').addEventListener('click',()=>openEditor()); $('#quickCreate')?.addEventListener('click',()=>openEditor());
    $('#contentForm').addEventListener('submit',saveDraft); $('#addMedia')?.addEventListener('click',addMedia); $('#submitReview').addEventListener('click',submitForReview); $('#publishItem').addEventListener('click',publishItem); $('#cancelEditor').addEventListener('click',()=>switchView('content'));
    $('#contentRows').addEventListener('click',event=>{const button=event.target.closest('[data-edit]');if(!button)return;const id=button.dataset.edit;if(state.status?.capabilities?.translate&&!state.status?.capabilities?.edit)openTranslation(id);else openEditor(id);}); $('#contentSearch').addEventListener('input',renderItems); $('#contentStatus').addEventListener('change',loadItems); $('#refreshContent').addEventListener('click',loadItems);
    $('#refreshReview').addEventListener('click',loadReview); $('#refreshModeration')?.addEventListener('click',loadModeration); $('#refreshQuality').addEventListener('click',loadQuality); $('#refreshGraph').addEventListener('click',loadGraph); $('#refreshAnalytics').addEventListener('click',loadAnalytics);
    $('#addClaim').addEventListener('click',addClaim); $('#scheduleItem').addEventListener('click',()=>workflowAction('schedule')); $('#needsUpdateItem').addEventListener('click',()=>workflowAction('needs-update')); $('#archiveItem').addEventListener('click',()=>workflowAction('archive')); $('#refreshTeam')?.addEventListener('click',loadUsers); $('#searchTeam')?.addEventListener('click',loadUsers); $('#teamSearch')?.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();loadUsers();}}); $('#refreshAudit')?.addEventListener('click',loadAudit); $('#exportBundle')?.addEventListener('click',exportBundle); $('#importBundleFile')?.addEventListener('change',()=>{const file=$('#importBundleFile').files?.[0];$('#importFileName').textContent=file?.name||'';$('#runImport').disabled=!file;}); $('#runImport')?.addEventListener('click',importBundle); $('#translationItemId')?.addEventListener('change',loadTranslationForm); $('#translationLocale')?.addEventListener('change',loadTranslationForm); $('#translationForm')?.addEventListener('submit',saveTranslation); $('#addRelation').addEventListener('click',async()=>{try{await write('/api/cms/relationships','POST',{sourceItemId:$('#graphSource').value,targetItemId:$('#graphTarget').value,relationshipType:$('#graphType').value});toast(state.language==='ar'?'تمت إضافة العلاقة بانتظار التحقق.':'Relationship added and awaits verification.','success');loadGraph();}catch(error){toast(error.message||copy().requestFailed,'error');}});
    applyLanguage();
    try {
      const status=await api('/api/cms/status'); state.status=status;
      $('#cmsUserLabel').textContent=status.user ? `${status.user.displayName} · ${(status.user.roles||[]).join(', ')}` : (state.language==='ar'?'زائر':'Guest');
      if(!status.enabled){showGate(copy().notEnabledTitle,copy().notEnabledText,status.missingRequirements||[]);return;}
      const caps=status.capabilities||{};
      if(!status.sessionReady || !(caps.view || caps.edit || caps.translate || caps.review || caps.publish || caps.manageUsers || caps.audit)){showGate(copy().noAccessTitle,copy().noAccessText,[...(status.missingRequirements||[]), 'Required role: owner / content_admin / content_manager / content_editor / content_reviewer / content_translator / viewer']);return;}
      $('#cmsGate').hidden=true;$('#cmsWorkspace').hidden=false;
      if(caps.view || caps.edit) await loadItems();
      $('[data-view="content"]').hidden=!(caps.view||caps.edit||caps.translate);
      $('[data-view="editor"]').hidden=!caps.edit;
      $('[data-view="review"]').hidden=!caps.review;
      $('[data-view="quality"]').hidden=!caps.quality;
      $('[data-view="moderation"]').hidden=!caps.moderation;
      $('[data-view="graph"]').hidden=!caps.graph;
      $('[data-view="analytics"]').hidden=!caps.analytics;
      $('[data-view="team"]').hidden=!caps.manageUsers;
      $('[data-view="audit"]').hidden=!caps.audit;
      $('[data-view="import-export"]').hidden=!caps.exportImport;
      $('[data-view="translate"]').hidden=!caps.translate;
      $('#cmsQuickCreate').hidden=!caps.edit;
      if(!caps.edit) $('#view-editor').querySelectorAll('input,textarea,select,button[type="submit"]').forEach(node=>node.disabled=true);
      if(caps.publish) $('#publishItem').hidden=false;
    } catch(error) { showGate(copy().notEnabledTitle,error.message||copy().requestFailed); }
  }
  initialize();
})();
