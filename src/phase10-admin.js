(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const translations = {
    ar: {
      connected: 'تم الاتصال بلوحة التحكم بأمان.', disconnect: 'تم إنهاء جلسة الإدارة.',
      invalidToken: 'تعذر التحقق من رمز الإدارة. راجع الرمز وإعدادات الخادم.',
      unavailable: 'لوحة التحكم غير مهيأة على الخادم. أضف ASSISTANT_ADMIN_TOKEN إلى ملف .env.',
      loadError: 'تعذر تحميل حالة المساعد من الخادم.',
      enabled: 'مفعّل', disabled: 'متوقف', model: 'النموذج', knowledge: 'مصادر المعرفة',
      requests: 'طلبات اليوم', tokens: 'رموز اليوم', cost: 'التكلفة التقديرية', requestsOf: 'من الحد اليومي', tokensOf: 'من ميزانية الرموز',
      tokenSplit: 'إدخال {input} · إخراج {output}', costUnavailable: 'سعر النموذج غير مدرج', costScope: 'تقدير حسب استخدام المزود المسجل',
      masterOff: 'مفتاح التشغيل الرئيسي متوقف في .env. فعّل ASSISTANT_ENABLED=true وأعد تشغيل الخادم قبل تشغيل الذكاء الاصطناعي.',
      noKey: 'لم يتم إعداد مفتاح مزود الذكاء الاصطناعي على الخادم. أضف OPENAI_API_KEY إلى .env دون وضعه في المتصفح.',
      ready: 'الخدمة مهيأة. مفتاح المزود محفوظ على الخادم فقط.',
      saveSuccess: 'تم حفظ إعدادات المساعد على الخادم.', saveError: 'تعذر حفظ الإعدادات. تحقق من الصلاحيات والإعدادات.',
      chooseSource: 'اختر نوع مصدر واحدًا على الأقل.',
      analyticsOff: 'التحليلات متوقفة في إعدادات الخادم. لا تُحفظ أي أحداث استخدام.', analyticsError: 'تعذر تحميل ملخص التحليلات.', analyticsOn: 'التحليلات مفعلة على الخادم؛ البيانات المعروضة مجمعة ولا تشمل نصوص البحث أو عناوين IP.',
      kinds: ['الأقسام', 'الموضوعات', 'السجلات المعرفية', 'البرامج والتعريفات والأنظمة'],
      kindDescriptions: ['التصنيفات الرئيسية', 'المقالات والشروحات', 'الشركات والأجهزة والمنتجات', 'الإصدارات والتوافق والدعم']
    },
    en: {
      connected: 'Securely connected to the control panel.', disconnect: 'Admin session ended.',
      invalidToken: 'Could not verify the admin token. Check the token and server configuration.',
      unavailable: 'Admin control is not configured. Add ASSISTANT_ADMIN_TOKEN to the server .env file.',
      loadError: 'Could not load assistant status from the server.',
      enabled: 'Enabled', disabled: 'Disabled', model: 'Model', knowledge: 'Knowledge sources',
      requests: 'Requests today', tokens: 'Tokens today', cost: 'Estimated cost', requestsOf: 'of daily limit', tokensOf: 'of token budget',
      tokenSplit: 'Input {input} · Output {output}', costUnavailable: 'Model price not listed', costScope: 'Based on reported provider usage',
      masterOff: 'The master switch is off in .env. Set ASSISTANT_ENABLED=true and restart the server before enabling AI.',
      noKey: 'The AI provider key is not configured on the server. Add OPENAI_API_KEY to .env; never place it in the browser.',
      ready: 'Provider is configured. The API key remains server-side.',
      saveSuccess: 'Assistant settings were saved on the server.', saveError: 'Could not save settings. Check permissions and server settings.',
      chooseSource: 'Select at least one knowledge source type.',
      analyticsOff: 'Analytics are disabled in the server configuration. No usage events are stored.', analyticsError: 'Could not load the analytics summary.', analyticsOn: 'Analytics are enabled on the server; this aggregate excludes search text and IP addresses.',
      kinds: ['Categories', 'Topics', 'Knowledge records', 'Software, drivers and OS'],
      kindDescriptions: ['Top-level categories', 'Topic guides and explanations', 'Companies, devices and products', 'Versions, compatibility and support']
    }
  };
  const KIND_VALUES = ['category', 'topic', 'record', 'phase4'];
  let language = 'ar';
  let adminToken = '';
  let currentState = null;
  let connectionMessage = null;
  let settingsMessage = null;
  let analyticsState = null;

  function t(key) { return translations[language][key] ?? translations.ar[key] ?? key; }
  function showMessage(text, success = false, translationKey = '') {
    connectionMessage = { text, success, translationKey };
    const node = $('#adminConnectMessage');
    node.hidden = !text;
    node.classList.toggle('success', success);
    node.textContent = translationKey ? t(translationKey) : text;
  }
  function showFeedback(text, success = false, translationKey = '') {
    settingsMessage = { text, success, translationKey };
    const node = $('#assistantSettingsFeedback');
    node.textContent = translationKey ? t(translationKey) : text;
    node.style.color = success ? '#a8edc7' : '#ffbcbc';
  }
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.documentElement.dir = (next === "ar" || next === "ur") ? "rtl" : "ltr";
    $$('[data-ar][data-en]').forEach(node => { node.textContent = node.dataset[next]; });
    $('#adminLanguage').textContent = next === 'ar' ? 'EN' : 'عربي';
    if (connectionMessage) showMessage(connectionMessage.text, connectionMessage.success, connectionMessage.translationKey);
    if (settingsMessage) showFeedback(settingsMessage.text, settingsMessage.success, settingsMessage.translationKey);
    if (currentState) renderDashboard(currentState);
    if (analyticsState) renderAnalytics(analyticsState);
  }
  function renderDashboard(state) {
    currentState = state;
    const usage = state.usage || {};
    const requestPercent = Math.min(100, (Number(usage.requests || 0) / Math.max(1, Number(usage.maxRequestsPerDay || 1))) * 100);
    const tokenPercent = Math.min(100, (Number(usage.tokens || 0) / Math.max(1, Number(usage.maxTokensPerDay || 1))) * 100);
    const tokenSplit = t('tokenSplit').replace('{input}', Number(usage.inputTokens || 0).toLocaleString()).replace('{output}', Number(usage.outputTokens || 0).toLocaleString());
    const costText = state.estimatedCostUsd == null ? '—' : `$${Number(state.estimatedCostUsd).toFixed(5)}`;
    const metrics = [
      [language === 'ar' ? 'حالة التوليد' : 'Generation', state.enabled ? t('enabled') : t('disabled'), state.provider || 'local-retrieval'],
      [t('model'), state.model || '—', state.provider || '—'],
      [t('knowledge'), String(state.knowledgeCount ?? 0), language === 'ar' ? 'عنصرًا مفهرسًا' : 'indexed entries'],
      [t('requests'), `${usage.requests || 0} / ${usage.maxRequestsPerDay || 0}`, `${Math.round(requestPercent)}% ${t('requestsOf')}`],
      [t('tokens'), Number(usage.tokens || 0).toLocaleString(), tokenSplit],
      [t('cost'), costText, state.estimatedCostUsd == null ? t('costUnavailable') : t('costScope')]
    ];
    $('#assistantAdminMetrics').innerHTML = metrics.map(([label, value, sub]) => `<article class="assistant-admin-metric"><small>${escapeHtml(label)}</small><b>${escapeHtml(value)}</b><em>${escapeHtml(sub)}</em></article>`).join('');
    $('#assistantEnabled').checked = Boolean(state.enabled);
    $('#assistantEnabled').disabled = !state.providerConfigured || !state.masterEnabled;
    $('#assistantProviderNote').textContent = !state.masterEnabled ? t('masterOff') : !state.providerConfigured ? t('noKey') : t('ready');
    $('#allowedKindsGrid').querySelectorAll('input[type="checkbox"]').forEach(input => { input.checked = state.allowedKinds.includes(input.value); });
    updateKindCount();
  }
  function renderAnalytics(state) {
    analyticsState = state;
    const host = $('#analyticsAdminMetrics');
    const note = $('#analyticsAdminNote');
    if (!state?.enabled) {
      host.innerHTML = `<p class="assistant-admin-muted">${escapeHtml(t('analyticsOff'))}</p>`;
      note.textContent = t('analyticsOff');
      return;
    }
    const summary = state.summary || {};
    const values = [
      [language === 'ar' ? 'عمليات البحث' : 'Searches', summary.searches || 0],
      [language === 'ar' ? 'بحث بلا نتائج' : 'Zero-result searches', summary.zeroResultSearches || 0],
      [language === 'ar' ? 'فتح النتائج' : 'Result opens', summary.resultOpens || 0],
      [language === 'ar' ? 'فتح المساعد' : 'Assistant opens', summary.assistantOpens || 0],
      [language === 'ar' ? 'مشاهدات الصفحات' : 'Page views', summary.pageViews || 0],
      [language === 'ar' ? 'عمليات بحث مع فلاتر' : 'Filtered searches', summary.filteredSearches || 0]
    ];
    host.innerHTML = values.map(([label, value]) => `<article class="assistant-admin-metric"><small>${escapeHtml(label)}</small><b>${Number(value).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')}</b><em>${language === 'ar' ? 'آخر 30 يومًا' : 'Last 30 days'}</em></article>`).join('');
    note.textContent = t('analyticsOn');
  }
  async function loadAnalytics() {
    try { renderAnalytics(await adminFetch('/api/analytics/admin/summary')); }
    catch { renderAnalytics({ enabled: false, summary: null }); $('#analyticsAdminNote').textContent = t('analyticsError'); }
  }
  function updateKindCount() {
    $('#allowedKindsCount').textContent = String($$('#allowedKindsGrid input:checked').length);
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }
  async function adminFetch(url, options = {}) {
    const response = await fetch(url, { ...options, cache: 'no-store', headers: { accept: 'application/json', authorization: `Bearer ${adminToken}`, ...(options.headers || {}) } });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(payload.error || t('loadError'));
      error.status = response.status;
      throw error;
    }
    return payload;
  }
  async function connect(token) {
    adminToken = token;
    try {
      const state = await adminFetch('/api/assistant/admin/status');
      $('#adminDashboard').hidden = false;
      $('#adminConnectPanel').classList.add('connected');
      $('#adminConnectForm').hidden = true;
      $('#adminToken').value = '';
      showMessage('connected', true, 'connected');
      renderDashboard(state);
      await loadAnalytics();
    } catch (error) {
      adminToken = '';
      $('#adminDashboard').hidden = true;
      $('#adminConnectForm').hidden = false;
      showMessage(error.status === 503 ? 'unavailable' : 'invalidToken', false, error.status === 503 ? 'unavailable' : 'invalidToken');
    }
  }
  function disconnect() {
    adminToken = '';
    currentState = null;
    analyticsState = null;
    $('#adminDashboard').hidden = true;
    $('#adminConnectPanel').classList.remove('connected');
    $('#adminConnectForm').hidden = false;
    $('#adminToken').value = '';
    showMessage('disconnect', true, 'disconnect');
  }

  $('#adminConnectForm').addEventListener('submit', async event => {
    event.preventDefault();
    const token = $('#adminToken').value.trim();
    if (token.length < 32) { showMessage(t('invalidToken')); return; }
    await connect(token);
  });
  $('#adminDisconnect').addEventListener('click', disconnect);
  $('#adminLanguage').addEventListener('click', () => setLanguage(language === 'ar' ? 'en' : 'ar'));
  $('#allowedKindsGrid').addEventListener('change', updateKindCount);
  $('#assistantSettingsForm').addEventListener('submit', async event => {
    event.preventDefault();
    const allowedKinds = $$('#allowedKindsGrid input:checked').map(input => input.value);
    if (!allowedKinds.length) { showFeedback(t('chooseSource')); return; }
    const button = $('#saveAssistantSettings');
    button.disabled = true;
    showFeedback('');
    try {
      await adminFetch('/api/assistant/admin/settings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ enabled: $('#assistantEnabled').checked, allowedKinds })
      });
      const state = await adminFetch('/api/assistant/admin/status');
      renderDashboard(state);
      showFeedback('saveSuccess', true, 'saveSuccess');
    } catch {
      showFeedback('saveError', false, 'saveError');
    } finally {
      button.disabled = false;
    }
  });
  setLanguage('ar');
})();
