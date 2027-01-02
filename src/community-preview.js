(() => {
  'use strict';
  const STORAGE_KEY = 'functivo-knowledge-hub:language-v1';
  const STRINGS = {
    ar: {
      home:'الرئيسية', search:'البحث المتقدم', assistant:'المساعد الذكي', library:'دليل المحتوى', breadcrumb:'معاينة المجتمع', accountCta:'إنشاء حساب أو تسجيل الدخول ↗', accountNote:'الحسابات مستقلة عن المشاركة؛ التفاعلات ستظل مغلقة حتى الإطلاق.',
      eyebrow:'FUNCTIVO COMMUNITY · PRE-LAUNCH', prelaunch:'قبل الإطلاق', title:'معرفة نشاركها، وننمو بها.',
      lead:'مساحة منظمة للنقاش المفيد وتبادل الخبرات حول موضوعات الموسوعة. لن تُفتح المشاركة قبل اكتمال الحسابات والصلاحيات والإشراف وحماية البيانات.',
      noFake:'لا توجد تعليقات تجريبية أو حسابات وهمية', notLive:'لا يتم استقبال أو حفظ أي مشاركة الآن',
      featuresKicker:'DESIGNED FOR USEFUL EXCHANGE', featuresTitle:'مكونات المجتمع', featuresText:'هذه معاينة لتصميم الوظائف المخطط لها؛ جميع عناصر التفاعل معطّلة حاليًا.',
      commentsTitle:'التعليقات والنقاشات', commentsText:'مناقشات مرتبطة بصفحة المعرفة، مع ردود متداخلة وتحرير واضح وحالات مراجعة قبل الظهور.',
      reactionsTitle:'تفاعلات مفيدة', reactionsText:'إعجاب أو إفادة بتفاعل بسيط لا يشجع على التكرار أو التلاعب بالمؤشرات.',
      ratingsTitle:'تقييم المحتوى', ratingsText:'تقييم اختياري من حساب موثّق، مع منع التقييمات المتكررة من الحساب نفسه.',
      profilesTitle:'الملفات والشارات', profilesText:'ملف عام محدود البيانات وشارات مرتبطة بمساهمات مفيدة تمت مراجعتها.', planned:'مخطط لها',
      discussionKicker:'DISCUSSION EXPERIENCE', discussionTitle:'مساحة النقاش', disabledLabel:'معطّلة للمعاينة',
      emptyTitle:'ابدأ النقاش عندما يفتح المجتمع', emptyText:'لا توجد مشاركات حقيقية بعد. لن نعرض محتوى مصطنعًا أو نوحي بأن التعليقات تعمل قبل جاهزية النظام.',
      commentLabel:'اكتب تعليقك', accountRequired:'يلزم حساب موثّق للمشاركة', sendDisabled:'إرسال التعليق',
      safetyKicker:'TRUST & SAFETY', safetyTitle:'الحماية قبل التفاعل', safetyText:'لا يُفعّل المجتمع بمجرد ظهور الواجهة. يجب أن تجتاز كل طبقة من طبقات الهوية والتخزين والإشراف مراجعة مستقلة.',
      safetyOne:'هوية وحسابات', safetyOneText:'موفر مصادقة موثوق وجلسات آمنة.', safetyTwo:'قاعدة بيانات مستمرة', safetyTwoText:'تخزين موثوق ونسخ احتياطي.',
      safetyThree:'الصلاحيات', safetyThreeText:'عضو ومشرف ومدير مع تحقق خادمي.', safetyFour:'الإشراف والبلاغات', safetyFourText:'مراجعة وإجراءات موثقة ومسار استئناف.', pending:'غير مكتمل',
      moderationKicker:'MODERATION WORKFLOW', moderationTitle:'مسار مراجعة واضح', moderationText:'يعرض هذا المسار تصورًا للإشراف المستقبلي، وليس لوحة إدارة نشطة.',
      stepOne:'استلام البلاغ', stepTwo:'مراجعة بشرية', stepThree:'قرار مسبب', stepFour:'سجل تدقيق',
      adminKicker:'MODERATION CONSOLE PREVIEW', adminTitle:'لوحة الإشراف', adminText:'هيكل بصري مقترح للمراجعة. لا توجد بلاغات أو حسابات معروضة، ولا يمكن تنفيذ أي إجراء إداري في هذه المعاينة.', queueSearch:'البحث في قائمة المراجعة', queueFilter:'حالة البلاغ', allStatuses:'كل الحالات', refreshDisabled:'تحديث القائمة', queueEmptyTitle:'قائمة المراجعة غير متصلة', queueEmptyText:'لا توجد بيانات بلاغات لأن قاعدة بيانات المجتمع ونظام الحسابات لم يتم ربطهما بعد.', roleMember:'عضو', roleMemberText:'إدارة مشاركاته ورفع البلاغات وفق السياسة.', roleModerator:'مشرف', roleModeratorText:'مراجعة البلاغات واتخاذ إجراءات موثقة دون إدارة الحسابات الحساسة.', roleAdmin:'مدير المجتمع', roleAdminText:'إدارة الصلاحيات والسياسات والتصعيد مع تسجيل كل تغيير.', roleNotActive:'دور مقترح · غير مفعّل',
      finalNote:'هذه صفحة معاينة للمجتمع. يمكن إنشاء حساب مستقل أو تسجيل الدخول، لكن لا يمكن إرسال تعليقات أو إعجابات أو تقييمات أو بلاغات. ستظل وظائف المجتمع مغلقة حتى اكتمال الإشراف والاختبارات والموافقة على الإطلاق.',
      rights:'جميع الحقوق محفوظة.', backTop:'العودة للأعلى ↑'
    },
    en: {
      home:'Home', search:'Advanced search', assistant:'AI assistant', library:'Knowledge library', breadcrumb:'Community preview', accountCta:'Create an account or sign in ↗', accountNote:'Accounts are separate from participation; interactions remain closed until launch.',
      eyebrow:'FUNCTIVO COMMUNITY · PRE-LAUNCH', prelaunch:'Pre-launch', title:'Knowledge we share, progress we make.',
      lead:'A structured space for thoughtful discussion and knowledge exchange. Participation will remain closed until accounts, permissions, moderation and data protection are ready.',
      noFake:'No sample comments or fictional accounts', notLive:'No contributions are accepted or stored',
      featuresKicker:'DESIGNED FOR USEFUL EXCHANGE', featuresTitle:'Community building blocks', featuresText:'A design preview of planned capabilities. Every interaction is currently disabled.',
      commentsTitle:'Comments and discussions', commentsText:'Discussions attached to knowledge pages, threaded replies, clear editing and review states before publication.',
      reactionsTitle:'Useful reactions', reactionsText:'Like or helpful reactions designed to avoid repetitive activity and metric manipulation.',
      ratingsTitle:'Content ratings', ratingsText:'Optional ratings from verified accounts, with one rating per account for each item.',
      profilesTitle:'Profiles and badges', profilesText:'A privacy-conscious public profile and badges tied to reviewed, helpful contributions.', planned:'Planned',
      discussionKicker:'DISCUSSION EXPERIENCE', discussionTitle:'Discussion space', disabledLabel:'Preview only',
      emptyTitle:'Start a discussion when the community opens', emptyText:'There are no real contributions yet. We will not display fabricated content or imply comments are active before the system is ready.',
      commentLabel:'Write a comment', accountRequired:'A verified account is required', sendDisabled:'Submit comment',
      safetyKicker:'TRUST & SAFETY', safetyTitle:'Safety before engagement', safetyText:'The community will not launch just because its interface is ready. Identity, storage and moderation layers must each pass a separate review.',
      safetyOne:'Identity and accounts', safetyOneText:'Trusted authentication provider and secure sessions.', safetyTwo:'Persistent database', safetyTwoText:'Reliable storage and backups.',
      safetyThree:'Role permissions', safetyThreeText:'Member, moderator and administrator with server-side checks.', safetyFour:'Moderation and reports', safetyFourText:'Review, documented actions and an appeal path.', pending:'Not ready',
      moderationKicker:'MODERATION WORKFLOW', moderationTitle:'A clear review process', moderationText:'This is a proposed moderation flow, not an active administration console.',
      stepOne:'Report received', stepTwo:'Human review', stepThree:'Reasoned decision', stepFour:'Audit record',
      adminKicker:'MODERATION CONSOLE PREVIEW', adminTitle:'Moderation console', adminText:'A proposed review interface. No reports or accounts are displayed, and no administrative action can be performed in this preview.', queueSearch:'Search the review queue', queueFilter:'Report status', allStatuses:'All statuses', refreshDisabled:'Refresh queue', queueEmptyTitle:'The review queue is not connected', queueEmptyText:'No report data is available because the community database and account system are not integrated.', roleMember:'Member', roleMemberText:'Manage personal contributions and report content under the policy.', roleModerator:'Moderator', roleModeratorText:'Review reports and take documented actions without managing sensitive account settings.', roleAdmin:'Community administrator', roleAdminText:'Manage permissions, policy and escalations with every change audited.', roleNotActive:'Proposed role · inactive',
      finalNote:'This is a community preview. You may create a separate account or sign in, but comments, likes, ratings and reports are unavailable. Community features remain closed until moderation, testing and launch approval are complete.',
      rights:'All rights reserved.', backTop:'Back to top ↑'
    }
  };

  function getLanguage() {
    const params = new URLSearchParams(location.search);
    const p = String(params.get('lang') || '').trim().toLowerCase();
    if (p) return p === 'ar' ? 'ar' : 'en';
    try { const saved = String(localStorage.getItem(STORAGE_KEY) || '').trim().toLowerCase(); if (saved) return saved === 'ar' ? 'ar' : 'en'; } catch { /* optional */ }
    return 'en';
  }
  function applyLanguage(language) {
    const selected = STRINGS[language] ? language : 'en';
    document.documentElement.lang = selected;
    document.documentElement.dir = (selected === "ar" || selected === "ur") ? "rtl" : "ltr";
    document.body.classList.toggle('page-en', selected === 'en');
    document.querySelectorAll('[data-copy]').forEach((node) => {
      const value = STRINGS[selected][node.dataset.copy];
      if (typeof value === 'string') node.textContent = value;
    });
    document.querySelectorAll('[data-community-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.communityLang === selected));
    });
    const textarea = document.getElementById('communityDraft');
    if (textarea) textarea.placeholder = selected === 'en' ? textarea.dataset.placeholderEn : textarea.dataset.placeholderAr;
    try { localStorage.setItem(STORAGE_KEY, selected); } catch { /* optional */ }
    const url = new URL(location.href);
    url.searchParams.set('lang', selected);
    history.replaceState({}, '', url);
  }

  document.querySelectorAll('[data-community-lang]').forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.communityLang));
  });
  document.getElementById('currentYear').textContent = String(new Date().getFullYear());
  applyLanguage(getLanguage());

  fetch('/api/community/status', { headers: { accept: 'application/json' }, cache: 'no-store' })
    .then((response) => response.ok ? response.json() : null)
    .then((status) => {
      if (status?.state !== 'prelaunch' || status.enabled !== false) return;
      document.getElementById('communityStatus')?.setAttribute('data-state', 'prelaunch');
    })
    .catch(() => {
      document.getElementById('communityStatus')?.setAttribute('data-state', 'prelaunch');
    });
})();
