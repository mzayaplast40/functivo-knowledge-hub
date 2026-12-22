/* Phase 10 — grounded assistant interface. Conversation remains in memory only. */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const LANGUAGE_KEY = 'functivo-knowledge-hub:language-v1';
  const MAX_QUESTION = 1200;
  const TEXT = {
    ar: {
      eyebrow: 'FUNCTIVO · KNOWLEDGE ASSISTANT', title: 'اسأل المعرفة، <em>واكتشف السياق.</em>',
      lead: 'مساعد معرفي يستكشف محتوى الموسوعة ويعرض لك الإجابات المرتبطة بمراجعها، مع توضيح ما لا تتوفر عنه معلومات كافية.',
      chatName: 'مساعد Functivo', checking: 'جارٍ التحقق من الخدمة', clear: 'محادثة جديدة',
      welcome: 'مرحبًا، اكتب سؤالك وسأبحث أولًا داخل محتوى Functivo. سأعرض المراجع بوضوح، وإذا لم تتوفر معلومات كافية سأخبرك بذلك.',
      sourceFirst: 'المصادر أولًا', privacy: 'لا نحفظ المحادثة محليًا',
      providerPrivacy: 'عند تفعيل مزود خارجي، يُرسل السؤال وآخر رسائل السياق ومقتطفات محدودة من الموسوعة إلى المزود. لا تحفظ Functivo نص المحادثة؛ وتظل سجلات المزود خاضعة لإعدادات الاحتفاظ لديه.', tryQuestion: 'جرّب أن تسأل',
      questionPlaceholder: 'اكتب سؤالك عن موضوع داخل الموسوعة...', sendHint: 'للإرسال · Shift + Enter لسطر جديد',
      disclaimer: 'قد تخطئ النماذج الذكية. راجع المصادر الرسمية قبل اتخاذ قرارات فنية أو مالية أو قانونية.',
      knowledgeIndex: 'مكتبة المعرفة', indexedEntries: 'عنصر معرفي متاح للاسترجاع', indexSource: 'بيانات الموسوعة المحلية',
      canHelpWith: 'يمكنني مساعدتك في', capOneTitle: 'شرح المفاهيم', capOneText: 'تعريفات وموضوعات الموسوعة',
      capTwoTitle: 'فهم المنتجات والبرامج', capTwoText: 'المواصفات والإصدارات الموثقة',
      capThreeTitle: 'استكشاف المصادر', capThreeText: 'روابط الصفحات والمراجع الأصلية',
      scopeNote: 'يعتمد المساعد على البيانات الحالية للموسوعة. لا يتصفح الإنترنت مباشرة ولا يضمن أن الإصدارات أو الأسعار محدثة لحظيًا.',
      openSearch: 'افتح البحث المتقدم', footerText: 'منصة معرفية مستقلة، تربط المعلومات بسياقها ومصادرها.',
      explore: 'استكشف', home: 'الرئيسية', search: 'البحث المتقدم', library: 'دليل المحتوى',
      assistantLabel: 'المساعد الذكي', policies: 'السياسات والشفافية', saved: 'المحفوظات', rights: 'جميع الحقوق محفوظة.', backTop: 'العودة للأعلى ↑',
      sourceMode: 'وضع المصادر المحلي · لم يتم توليد إجابة بالذكاء الاصطناعي. شغّل خادم المساعد وفعّل مزود النموذج للحصول على إجابة ذكية.',
      aiMode: 'إجابة مولّدة اعتمادًا على مقتطفات Functivo المسترجعة. راجع المراجع قبل الاعتماد على التفاصيل.',
      noEvidence: 'لم أجد معلومات كافية في محتوى Functivo الحالي للإجابة بدقة. جرّب صياغة السؤال بصورة أخرى أو راجع البحث المتقدم.',
      sourcesTitle: 'المصادر ذات الصلة', sourcePage: 'صفحة الموسوعة', officialReference: 'مرجع خارجي', noSources: 'لا توجد مصادر كافية لهذا السؤال.',
      sending: 'أبحث في الموسوعة وأراجع المصادر...', requestError: 'تعذر الاتصال بخدمة المساعد. أعرض لك نتائج البحث المحلي بدلًا من اختلاق إجابة.',
      localFound: 'هذه أقرب الموضوعات والسجلات المطابقة في مكتبة Functivo. افتحها لمراجعة النص الكامل والمراجع.',
      emptyQuestion: 'اكتب سؤالًا أولًا.', characterLimit: `الحد الأقصى للسؤال ${MAX_QUESTION} حرف.`, newConversation: 'بدأت محادثة جديدة. لم يتم حفظ المحادثة السابقة.',
      apiReady: 'المساعد الذكي متصل', localReady: 'البحث المحلي متاح · الذكاء الاصطناعي غير مفعّل', apiUnavailable: 'الخادم غير متصل · البحث المحلي متاح',
      copy: 'نسخ الإجابة', copied: 'تم نسخ الإجابة', modeUnavailable: 'خدمة التوليد غير مفعّلة. تظهر هنا مصادر الموسوعة فقط.',
      citation: 'مصدر', referenceDate: 'آخر تحقق', answerAuthor: 'مساعد Functivo', you: 'أنت'
    },
    en: {
      eyebrow: 'FUNCTIVO · KNOWLEDGE ASSISTANT', title: 'Ask knowledge, <em>discover context.</em>',
      lead: 'A knowledge assistant that searches the encyclopedia and connects answers to their references, while clearly identifying gaps in available information.',
      chatName: 'Functivo Assistant', checking: 'Checking service status', clear: 'New conversation',
      welcome: 'Hello. Ask a question and I will search Functivo content first. I will show references clearly and tell you when the available evidence is insufficient.',
      sourceFirst: 'Sources first', privacy: 'Not saved by Functivo',
      providerPrivacy: 'When an external provider is enabled, your question, recent conversation turns and limited encyclopedia excerpts are sent to that provider. Functivo does not store conversation text; provider logs remain subject to its retention controls.', tryQuestion: 'Try asking',
      questionPlaceholder: 'Ask about a topic in the knowledge hub...', sendHint: 'to send · Shift + Enter for a new line',
      disclaimer: 'AI models can make mistakes. Check official sources before technical, financial or legal decisions.',
      knowledgeIndex: 'Knowledge library', indexedEntries: 'knowledge entries available for retrieval', indexSource: 'Local encyclopedia data',
      canHelpWith: 'I can help you with', capOneTitle: 'Explain concepts', capOneText: 'Definitions and encyclopedia topics',
      capTwoTitle: 'Understand products and software', capTwoText: 'Documented specifications and releases',
      capThreeTitle: 'Explore references', capThreeText: 'Article pages and original references',
      scopeNote: 'The assistant uses the current encyclopedia snapshot. It does not browse the live web and cannot guarantee that versions or prices are current.',
      openSearch: 'Open advanced search', footerText: 'An independent knowledge platform connecting information with context and sources.',
      explore: 'Explore', home: 'Home', search: 'Advanced search', library: 'Knowledge library',
      assistantLabel: 'AI assistant', policies: 'Policies & transparency', saved: 'Saved', rights: 'All rights reserved.', backTop: 'Back to top ↑',
      sourceMode: 'Local source mode · No AI-generated answer was produced. Start the assistant server and enable a model provider for generated answers.',
      aiMode: 'AI-generated answer based on retrieved Functivo excerpts. Check the references before relying on details.',
      noEvidence: 'I could not find enough information in the current Functivo library to answer accurately. Rephrase the question or use advanced search.',
      sourcesTitle: 'Related sources', sourcePage: 'Knowledge page', officialReference: 'External reference', noSources: 'No sufficient sources were found for this question.',
      sending: 'Searching the library and reviewing sources...', requestError: 'The assistant service could not be reached. Showing local search results instead of inventing an answer.',
      localFound: 'These are the closest matching topics and records in Functivo. Open them to review the full text and references.',
      emptyQuestion: 'Enter a question first.', characterLimit: `Questions are limited to ${MAX_QUESTION} characters.`, newConversation: 'A new conversation has started. The previous conversation was not saved.',
      apiReady: 'AI assistant connected', localReady: 'Local search available · AI is disabled', apiUnavailable: 'Server offline · Local search available',
      copy: 'Copy answer', copied: 'Answer copied', modeUnavailable: 'Generation is not enabled. Only encyclopedia sources are shown here.',
      citation: 'Source', referenceDate: 'Last verified', answerAuthor: 'Functivo Assistant', you: 'You'
    }
  };

  const params = new URLSearchParams(location.search);
  let language = params.get('lang') === 'en' || params.get('lang') === 'ar' ? params.get('lang') : 'ar';
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    if (!params.has('lang') && (saved === 'ar' || saved === 'en')) language = saved;
  } catch { /* storage is optional */ }
  let serviceStatus = { enabled: false, knowledgeCount: window.FUNCTIVO_SEARCH?.count || 0 };
  let conversation = [];
  let busy = false;

  const words = key => TEXT[language][key] || TEXT.ar[key] || key;
  const safeText = value => String(value ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, 5000);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const validHref = href => {
    const value = String(href || '');
    if (/^(https:\/\/|[a-z0-9-]+\.html(?:\?|#|$))/i.test(value) && !value.startsWith('//')) return value;
    return 'search.html';
  };

  function translatePage() {
    const dict = TEXT[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = language === 'en' ? 'AI Knowledge Assistant | Functivo Knowledge Hub' : 'المساعد المعرفي | Functivo Knowledge Hub';
    $$('[data-assistant-text]').forEach(node => {
      const key = node.dataset.assistantText;
      if (key === 'title') node.innerHTML = dict[key];
      else node.textContent = dict[key] || '';
    });
    $$('.nav-link[data-label-ar]').forEach(node => node.textContent = language === 'en' ? node.dataset.labelEn : node.dataset.labelAr);
    const label = $('#languageLabel');
    if (label) label.textContent = language === 'en' ? 'English' : 'العربية';
    $$('[data-lang]').forEach(button => button.classList.toggle('selected', button.dataset.lang === language));
    const textarea = $('#assistantQuestion');
    if (textarea) {
      textarea.placeholder = words('questionPlaceholder');
      textarea.setAttribute('aria-label', words('questionPlaceholder'));
    }
    const send = $('#assistantSend');
    if (send) send.setAttribute('aria-label', language === 'en' ? 'Send question' : 'إرسال السؤال');
    const suggestions = $$('#assistantSuggestions button');
    suggestions.forEach(button => {
      button.textContent = language === 'en' ? button.dataset.promptEn : button.dataset.promptAr;
    });
    updateStatusLabel();
  }

  function setLanguage(next) {
    if (!TEXT[next]) return;
    language = next;
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState({}, '', url);
    try { localStorage.setItem(LANGUAGE_KEY, next); } catch { /* optional */ }
    translatePage();
  }

  function updateStatusLabel() {
    const node = $('#assistantModeLabel');
    if (!node) return;
    node.classList.remove('is-ready', 'is-local', 'is-error');
    const text = node.querySelector('span');
    if (serviceStatus.enabled) {
      node.classList.add('is-ready');
      text.textContent = words('apiReady');
    } else if (serviceStatus.serverAvailable) {
      node.classList.add('is-local');
      text.textContent = words('localReady');
    } else {
      node.classList.add('is-error');
      text.textContent = words('apiUnavailable');
    }
    const count = $('#assistantKnowledgeCount');
    if (count) count.textContent = String(serviceStatus.knowledgeCount || window.FUNCTIVO_SEARCH?.count || 0);
    const indexStatus = $('#assistantIndexStatus');
    if (indexStatus) indexStatus.textContent = serviceStatus.serverAvailable ? '●' : '◌';
  }

  async function checkStatus() {
    try {
      const response = await fetch('/api/assistant/status', { headers: { accept: 'application/json' }, cache: 'no-store' });
      if (!response.ok) throw new Error('Status unavailable');
      const payload = await response.json();
      serviceStatus = { ...payload, serverAvailable: true };
    } catch {
      serviceStatus = { enabled: false, serverAvailable: false, knowledgeCount: window.FUNCTIVO_SEARCH?.count || 0 };
    }
    updateStatusLabel();
  }

  function appendTextWithCitations(container, text, citations) {
    const pattern = /\[(S\d+)\]/g;
    const sourceById = new Map((citations || []).map(source => [source.id, source]));
    let cursor = 0;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      container.append(document.createTextNode(text.slice(cursor, match.index)));
      const citation = sourceById.get(match[1]);
      if (citation) {
        const anchor = document.createElement('a');
        anchor.className = 'assistant-citation-link';
        anchor.href = validHref(citation.href);
        anchor.textContent = `[${match[1]}]`;
        anchor.title = citation.title;
        container.append(anchor);
      } else {
        container.append(document.createTextNode(match[0]));
      }
      cursor = pattern.lastIndex;
    }
    container.append(document.createTextNode(text.slice(cursor)));
  }

  function createSourceBlock(sources) {
    const block = document.createElement('section');
    block.className = 'assistant-source-block';
    const heading = document.createElement('div');
    heading.className = 'assistant-source-title';
    heading.textContent = words('sourcesTitle');
    block.append(heading);
    const list = document.createElement('div');
    list.className = 'assistant-source-list';
    for (const source of (sources || []).slice(0, 5)) {
      const item = document.createElement('article');
      item.className = 'assistant-source-item';
      const localLink = document.createElement('a');
      localLink.href = validHref(source.href);
      localLink.textContent = source.title || words('sourcePage');
      localLink.rel = 'noopener noreferrer';
      localLink.style.textDecoration = 'none';
      const summary = document.createElement('small');
      summary.textContent = safeText(source.summary || source.excerpt || '');
      item.append(localLink, summary);
      if (source.date) {
        const date = document.createElement('em');
        date.textContent = `${words('referenceDate')}: ${source.date}`;
        item.append(date);
      }
      for (const external of (source.sources || []).slice(0, 3)) {
        if (!/^https:\/\//i.test(external.url || '')) continue;
        const reference = document.createElement('a');
        reference.href = external.url;
        reference.target = '_blank';
        reference.rel = 'noopener noreferrer';
        reference.className = 'assistant-source-item-external';
        reference.textContent = `${external.publisher || words('officialReference')} · ${external.title || external.url}`;
        reference.style.cssText = 'color:#A58AE9;font-size:9px;text-decoration:none;overflow-wrap:anywhere;margin-top:2px;';
        item.append(reference);
      }
      list.append(item);
    }
    if (!list.children.length) {
      const empty = document.createElement('small');
      empty.textContent = words('noSources');
      list.append(empty);
    }
    block.append(list);
    return block;
  }

  function addMessage({ role, text, citations = [], sources = [], mode = '', insufficientEvidence = false, error = false }) {
    const article = document.createElement('article');
    article.className = `assistant-message ${role === 'user' ? 'user-message' : 'assistant-reply'}`;
    const avatar = document.createElement('div');
    avatar.className = 'assistant-message-avatar';
    avatar.textContent = role === 'user' ? (language === 'en' ? 'Y' : 'أ') : '✦';
    const content = document.createElement('div');
    content.className = 'assistant-message-content';
    const author = document.createElement('div');
    author.className = 'assistant-message-author';
    author.textContent = role === 'user' ? words('you') : words('answerAuthor');
    content.append(author);
    const paragraph = document.createElement('p');
    if (role === 'assistant') appendTextWithCitations(paragraph, safeText(text), citations);
    else paragraph.textContent = safeText(text);
    content.append(paragraph);
    if (role === 'assistant' && mode === 'ai') {
      const note = document.createElement('div');
      note.className = `assistant-mode-note${insufficientEvidence ? ' warning' : ''}`;
      note.textContent = insufficientEvidence ? words('noEvidence') : words('aiMode');
      content.append(note);
    } else if (role === 'assistant' && mode === 'sources-only') {
      const note = document.createElement('div');
      note.className = `assistant-mode-note${insufficientEvidence ? ' warning' : ''}`;
      note.textContent = insufficientEvidence ? words('noEvidence') : words('sourceMode');
      content.append(note);
    } else if (error) {
      const note = document.createElement('div');
      note.className = 'assistant-mode-note warning';
      note.textContent = words('requestError');
      content.append(note);
    }
    if (role === 'assistant' && sources.length) content.append(createSourceBlock(sources));
    article.append(avatar, content);
    $('#assistantMessages').append(article);
    $('#assistantSuggestions')?.remove();
    $('#assistantMessages').scrollTop = $('#assistantMessages').scrollHeight;
    return article;
  }

  function addTyping() {
    const row = document.createElement('div');
    row.className = 'assistant-message assistant-typing-row';
    row.id = 'assistantTyping';
    const avatar = document.createElement('div');
    avatar.className = 'assistant-message-avatar';
    avatar.textContent = '✦';
    const dots = document.createElement('div');
    dots.className = 'assistant-typing';
    dots.setAttribute('aria-label', words('sending'));
    dots.innerHTML = '<span></span><span></span><span></span>';
    row.append(avatar, dots);
    $('#assistantMessages').append(row);
    $('#assistantMessages').scrollTop = $('#assistantMessages').scrollHeight;
  }

  function localSearch(question) {
    const search = window.FUNCTIVO_SEARCH?.search;
    if (typeof search !== 'function') return [];
    return search(question, { language, limit: 5 }).map(item => ({
      id: item.kind === 'topic' ? item.id : item.id,
      title: item.displayTitle || item.title || item.titleAr || item.titleEn,
      summary: item.displaySummary || item.summary || item.summaryAr || item.summaryEn || '',
      excerpt: item.displaySummary || item.summary || '',
      href: item.href || 'search.html',
      date: item.date || '',
      sources: []
    }));
  }

  async function submitQuestion(question) {
    const normalized = safeText(question).trim();
    if (busy) return;
    if (normalized.length < 2) { $('#assistantQuestion').focus(); return; }
    if (normalized.length > MAX_QUESTION) { addMessage({ role: 'assistant', text: words('characterLimit'), error: true }); return; }
    busy = true;
    $('#assistantQuestion').value = '';
    updateCharacterCount();
    $('#assistantSend').disabled = true;
    addMessage({ role: 'user', text: normalized });
    addTyping();
    const historyForRequest = conversation.slice(-6);
    let result = null;
    let responseError = false;
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ question: normalized, language, history: historyForRequest })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (payload.fallback?.sources) {
          result = { mode: 'sources-only', answer: payload.fallback.answer || words('localFound'), sources: payload.fallback.sources, insufficientEvidence: false };
          responseError = true;
        } else throw new Error(payload.error || 'Request failed');
      } else result = payload;
    } catch {
      responseError = true;
      result = null;
    }
    $('#assistantTyping')?.remove();
    if (!result) {
      const localSources = localSearch(normalized);
      addMessage({
        role: 'assistant',
        text: localSources.length ? words('localFound') : words('noEvidence'),
        mode: 'sources-only',
        sources: localSources,
        insufficientEvidence: !localSources.length,
        error: responseError
      });
      conversation.push({ role: 'user', content: normalized });
    } else {
      const validSources = Array.isArray(result.sources) ? result.sources.slice(0, 5) : [];
      const validCitations = Array.isArray(result.citations) ? result.citations : [];
      addMessage({
        role: 'assistant',
        text: result.answer || words('noEvidence'),
        citations: validCitations,
        sources: validSources,
        mode: result.mode || 'sources-only',
        insufficientEvidence: result.insufficientEvidence === true,
        error: responseError
      });
      conversation.push({ role: 'user', content: normalized }, { role: 'assistant', content: safeText(result.answer || '') });
    }
    conversation = conversation.slice(-6);
    busy = false;
    $('#assistantSend').disabled = false;
    $('#assistantQuestion').focus();
  }

  function updateCharacterCount() {
    const textarea = $('#assistantQuestion');
    $('#assistantCharacterCount').textContent = `${textarea.value.length} / ${MAX_QUESTION}`;
  }

  function setUpControls() {
    const languageButton = $('#languageButton');
    const popover = $('#languagePopover');
    languageButton?.addEventListener('click', () => {
      popover.hidden = !popover.hidden;
      languageButton.setAttribute('aria-expanded', String(!popover.hidden));
    });
    popover?.addEventListener('click', event => {
      const button = event.target.closest('[data-lang]');
      if (!button) return;
      setLanguage(button.dataset.lang);
      popover.hidden = true;
      languageButton.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.language-menu-wrap') && popover) {
        popover.hidden = true;
        languageButton?.setAttribute('aria-expanded', 'false');
      }
    });
    const menuButton = $('#mobileMenuButton');
    const nav = $('#mainNavigation');
    menuButton?.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? (language === 'en' ? 'Close navigation menu' : 'إغلاق القائمة') : (language === 'en' ? 'Open navigation menu' : 'فتح القائمة'));
    });
    nav?.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        menuButton?.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && popover) {
        popover.hidden = true;
        languageButton?.setAttribute('aria-expanded', 'false');
      }
    });
    $('#assistantQuestion').addEventListener('input', updateCharacterCount);
    $('#assistantQuestion').addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        $('#assistantForm').requestSubmit();
      }
    });
    $('#assistantForm').addEventListener('submit', event => {
      event.preventDefault();
      submitQuestion($('#assistantQuestion').value);
    });
    $('#assistantSuggestions').addEventListener('click', event => {
      const button = event.target.closest('[data-prompt-ar]');
      if (!button) return;
      submitQuestion(language === 'en' ? button.dataset.promptEn : button.dataset.promptAr);
    });
    $('#clearConversation').addEventListener('click', () => {
      if (busy) return;
      conversation = [];
      const messages = $('#assistantMessages');
      messages.innerHTML = '';
      const welcome = document.createElement('p');
      welcome.textContent = words('newConversation');
      const article = document.createElement('article');
      article.className = 'assistant-message assistant-message-welcome';
      const avatar = document.createElement('div'); avatar.className = 'assistant-message-avatar'; avatar.textContent = '✦';
      const content = document.createElement('div'); content.className = 'assistant-message-content'; content.append(welcome);
      article.append(avatar, content); messages.append(article);
      $('#assistantQuestion').focus();
    });
  }

  function init() {
    translatePage();
    setUpControls();
    updateCharacterCount();
    checkStatus();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
