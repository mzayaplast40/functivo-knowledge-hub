(() => {
  'use strict';

  const ROOT_SELECTOR = '#pageContent';
  const ARTICLE_SELECTOR = '.topic-article-panel, .record-article-panel';
  let latestStatus = null;
  let csrfToken = '';
  let target = { type:'page', slug:'knowledge-hub' };
  const isArabic = () => document.documentElement.lang !== 'en';
  const text = () => isArabic() ? {
    eyebrow:'المجتمع المعرفي · قبل الإطلاق', title:'مجتمع المعرفة قيد الإعداد', body:'نعمل على تجهيز التعليقات والتفاعلات المفيدة والملفات الشخصية، مع إعطاء الأولوية لأمان الحسابات والإشراف على المحتوى.', cta:'استكشف خطة المجتمع', status:'لم يُفعّل بعد', statusLabel:'حالة إطلاق المجتمع',
    liveEyebrow:'مجتمع المعرفة · نقاشات خاضعة للمراجعة', liveTitle:'شارك سؤالًا أو معرفة مرتبطة بالموضوع', liveBody:'تظهر المشاركات بعد مراجعتها. يرجى الالتزام بالدقة والاحترام وعدم مشاركة البيانات الشخصية.', signIn:'سجّل الدخول للمشاركة', commentPlaceholder:'اكتب تعليقًا مفيدًا أو سؤالًا…', submit:'إرسال للمراجعة', pending:'سيظهر تعليقك بعد المراجعة.', noComments:'لا توجد تعليقات منشورة على هذا الموضوع حتى الآن.', loading:'جارٍ تحميل التعليقات…', error:'تعذر تحميل التعليقات الآن.', like:'مفيد', useful:'أفادني', insightful:'ملاحظة قيّمة', report:'إبلاغ', reply:'رد', replyTo:'الرد على', cancelReply:'إلغاء الرد', sent:'تم إرسال التعليق للمراجعة.', short:'اكتب 3 أحرف على الأقل وبحد أقصى 2000 حرف.', reportReason:'سبب البلاغ: spam أو abuse أو misinformation أو copyright أو privacy أو other', reportSent:'تم إرسال البلاغ إلى فريق الإشراف.'
  } : {
    eyebrow:'COMMUNITY · PRE-LAUNCH', title:'A knowledge community is taking shape', body:'Comments, thoughtful reactions and member profiles are being prepared with account security and moderation as the first priority.', cta:'Explore the community plan', status:'Not live yet', statusLabel:'Community launch status',
    liveEyebrow:'KNOWLEDGE COMMUNITY · MODERATED DISCUSSION', liveTitle:'Share a question or knowledge related to this topic', liveBody:'Posts appear after review. Be accurate and respectful, and do not share personal data.', signIn:'Sign in to participate', commentPlaceholder:'Write a useful comment or question…', submit:'Submit for review', pending:'Your comment will appear after moderation.', noComments:'No published comments on this topic yet.', loading:'Loading comments…', error:'Comments could not be loaded right now.', like:'Useful', useful:'Helpful', insightful:'Insightful', report:'Report', reply:'Reply', replyTo:'Replying to', cancelReply:'Cancel reply', sent:'Your comment was submitted for review.', short:'Enter at least 3 characters and no more than 2,000.', reportReason:'Report reason: spam, abuse, misinformation, copyright, privacy or other', reportSent:'Your report was sent to moderators.'
  };

  function getTarget() {
    const params = new URLSearchParams(location.search);
    const id = String(params.get('id') || '');
    if (location.pathname.endsWith('/topic.html')) return { type:'topic', slug:id || 'knowledge-topic' };
    if (location.pathname.endsWith('/record.html')) {
      const type = String(params.get('type') || 'page');
      return { type:['definition','device','company','brand','product'].includes(type) ? type : 'page', slug:id || 'knowledge-record' };
    }
    return { type:'page', slug:'knowledge-hub' };
  }

  function node(tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value !== undefined) element.textContent = value;
    return element;
  }

  async function api(url, options = {}) {
    const response = await fetch(url, { credentials:'same-origin', cache:'no-store', ...options, headers:{ accept:'application/json', ...(options.headers || {}) } });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || 'Request failed');
    return payload;
  }
  async function csrf() {
    if (csrfToken) return csrfToken;
    const result = await api('/api/auth/csrf'); csrfToken = result.csrfToken; return csrfToken;
  }

  function renderNotice(article) {
    if (!article || article.querySelector('[data-phase11-community]')) return;
    const section = node('section','phase11-community-notice');
    section.dataset.phase11Community = 'true';
    const mark = node('div','phase11-community-mark'); mark.setAttribute('aria-hidden','true');
    for (let i=0;i<3;i++) mark.append(node('span'));
    const copy = node('div','phase11-community-copy');
    copy.append(node('span','phase11-community-eyebrow',text().eyebrow),node('h2','',text().title),node('p','',text().body));
    const link = node('a','phase11-community-link',text().cta + ' ↗'); link.href='community-preview.html'; copy.append(link);
    const badge = node('span','phase11-community-state',text().status); badge.setAttribute('aria-label',text().statusLabel);
    section.append(mark,copy,badge); article.append(section);
  }

  function renderComment(comment, root) {
    const card = node('article','phase11-comment');
    const head = node('div','phase11-comment-head');
    const author = node('strong','',comment.author_display_name || (isArabic()?'عضو Functivo':'Functivo member'));
    const date = node('time','',new Date(comment.created_at).toLocaleDateString(isArabic()?'ar-EG':'en-US'));
    head.append(author,date);
    const body = node('p','phase11-comment-body',comment.body || '');
    const actions = node('div','phase11-comment-actions');
    for (const [kind,label] of [['like',text().like],['useful',text().useful],['insightful',text().insightful]]) {
      const button = node('button','phase11-comment-action',`${label} · ${comment.reactions?.[kind] || 0}`);
      button.type='button'; button.addEventListener('click',async()=>{
        try { await writeAction(`/api/community/comments/${comment.id}/reactions`,'POST',{reaction:kind}); button.disabled=true; button.textContent=label+' ✓'; }
        catch { button.textContent=label; }
      }); actions.append(button);
    }
    const report = node('button','phase11-comment-report',text().report); report.type='button'; report.addEventListener('click',async()=>{
      const raw = window.prompt(text().reportReason,'other');
      if (!raw) return;
      const reason = raw.trim().toLowerCase().split(/\s+/)[0];
      if (!['spam','abuse','misinformation','copyright','privacy','other'].includes(reason)) return;
      try { await writeAction(`/api/community/comments/${comment.id}/reports`,'POST',{reason}); report.textContent='✓'; report.disabled=true; }
      catch { /* no sensitive report text is shown back to the page */ }
    }); actions.append(report);
    card.append(head,body,actions); root.append(card);
  }

  async function writeAction(url, method, body) {
    const token = await csrf();
    return api(url,{method,headers:{'content-type':'application/json','x-csrf-token':token},body:JSON.stringify(body)});
  }

  async function renderLiveCommunity(article) {
    if (!article || article.querySelector('[data-phase11-community]')) return;
    const section = node('section','phase11-community-live'); section.dataset.phase11Community='true';
    const header=node('div','phase11-community-live-heading');
    header.append(node('span','phase11-community-eyebrow',text().liveEyebrow),node('h2','',text().liveTitle),node('p','',text().liveBody));
    const content=node('div','phase11-community-content');
    const list=node('div','phase11-comments-list',text().loading); list.setAttribute('aria-live','polite');
    const formWrap=node('div','phase11-community-form-wrap');
    const form=node('form','phase11-community-form');
    const replyLabel=node('p','phase11-reply-label'); replyLabel.hidden=true;
    const textarea=node('textarea',''); textarea.rows=4; textarea.maxLength=2000; textarea.required=true; textarea.minLength=3; textarea.placeholder=text().commentPlaceholder; textarea.setAttribute('aria-label',text().commentPlaceholder);
    const submit=node('button','phase11-community-submit',text().submit); submit.type='submit';
    const formMessage=node('p','phase11-community-message'); formMessage.setAttribute('role','status'); formMessage.hidden=true;
    form.append(replyLabel,textarea,submit,formMessage); formWrap.append(form);
    const accountLink=node('a','phase11-community-account',text().signIn);accountLink.href='account.html';accountLink.hidden=true;
    content.append(list,formWrap,accountLink); section.append(header,content); article.append(section);

    let parentId=null;
    let authenticated=false;
    try { const me=await api('/api/auth/me'); authenticated=Boolean(me.authenticated); }
    catch { authenticated=false; }
    if (!authenticated) { form.hidden=true; accountLink.hidden=false; }
    else form.hidden=false;

    async function loadComments() {
      try {
        const query=new URLSearchParams({targetType:target.type,targetSlug:target.slug});
        const result=await api(`/api/community/comments?${query}`);
        list.replaceChildren();
        const comments=result.comments||[];
        if (!comments.length) { list.append(node('p','phase11-comments-empty',text().noComments)); return; }
        comments.forEach(comment=>{
          const card=renderComment(comment,list);
          const reply=node('button','phase11-comment-reply',text().reply); reply.type='button';
          reply.addEventListener('click',()=>{ if (!authenticated) { location.href='account.html'; return; } parentId=comment.id; replyLabel.hidden=false; replyLabel.textContent=`${text().replyTo}: ${comment.author_display_name || 'Functivo member'}`; textarea.focus(); });
          card.querySelector('.phase11-comment-actions')?.append(reply);
        });
      } catch { list.replaceChildren(node('p','phase11-comments-empty',text().error)); }
    }
    form.addEventListener('submit',async event=>{
      event.preventDefault(); const value=textarea.value.trim();
      if (value.length<3 || value.length>2000) { formMessage.hidden=false; formMessage.textContent=text().short; return; }
      submit.disabled=true;
      try {
        await writeAction('/api/community/comments','POST',{targetType:target.type,targetSlug:target.slug,parentId,body:value});
        textarea.value=''; parentId=null; replyLabel.hidden=true; formMessage.hidden=false; formMessage.textContent=text().sent; await loadComments();
      } catch(error) { formMessage.hidden=false; formMessage.textContent=error.message || text().error; }
      finally { submit.disabled=false; }
    });
    await loadComments();
  }

  function apply() {
    const root=document.querySelector(ROOT_SELECTOR); if (!root) return;
    const articles=root.querySelectorAll(ARTICLE_SELECTOR);
    articles.forEach(article=>{
      if (latestStatus?.enabled) renderLiveCommunity(article);
      else renderNotice(article);
    });
  }

  async function refreshStatus() {
    try {
      const response=await fetch('/api/community/status',{headers:{accept:'application/json'},cache:'no-store'});
      if (!response.ok) return;
      latestStatus=await response.json();
    } catch { latestStatus=null; }
  }
  target=getTarget();
  const root=document.querySelector(ROOT_SELECTOR);
  if (root && 'MutationObserver' in window) {
    const observer=new MutationObserver(()=>apply()); observer.observe(root,{childList:true,subtree:true});
  }
  const languageObserver=new MutationObserver(()=>{
    document.querySelectorAll('[data-phase11-community]').forEach(node=>node.remove()); apply();
  });
  languageObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  refreshStatus().finally(apply); apply();
  window.FUNCTIVO_COMMUNITY_STATUS=()=>latestStatus?structuredClone(latestStatus):null;
})();
