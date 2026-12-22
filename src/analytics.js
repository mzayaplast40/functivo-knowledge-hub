(() => {
  'use strict';

  const CONSENT_KEY = 'functivo-knowledge-hub:privacy-consent-v1';
  const CONSENT_VERSION = 1;
  const path = String(location.pathname || '/')
    .split('?')[0]
    .split('#')[0]
    .replace(/[^A-Za-z0-9/_.-]/g, '')
    .slice(0, 200) || '/';
  const locale = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const copy = {
    ar: {
      title: 'إعدادات الخصوصية',
      intro: 'يستخدم الموقع التخزين الضروري لحفظ اللغة والعناصر المختارة. التحليلات الاختيارية لا تعمل إلا بعد تفعيلها من الخادم وموافقتك الصريحة.',
      dataUse: 'عند تشغيلها وموافقتك، تحفظ التحليلات مجاميع يومية لمسارات الصفحات واللغة وإحصاءات بحث محدودة، مثل طول البحث ضمن فئات تقريبية، ووجود نتائج من عدمه، وفئة النتيجة. لا يُحفظ نص البحث الكامل أو عنوان IP ضمن سجل التحليلات، ويحتفظ الخادم بالمجاميع لمدة لا تتجاوز 90 يومًا.',
      statusOn: 'التحليلات الاختيارية متاحة حاليًا من إعدادات الموقع.',
      statusOff: 'التحليلات الاختيارية متوقفة حاليًا من إعدادات الموقع. لن تُرسل أحداث استخدام ما دامت متوقفة.',
      currentAllowed: 'اختيارك الحالي: السماح بالتحليلات الاختيارية.',
      currentDenied: 'اختيارك الحالي: التخزين الضروري فقط.',
      allow: 'السماح بالتحليلات الاختيارية',
      essential: 'الأساسيات فقط',
      close: 'إغلاق',
      storageError: 'تعذر حفظ اختيارك في هذا المتصفح؛ لم يتم تفعيل التحليلات.',
      settings: 'يمكنك تغيير اختيارك في أي وقت من صفحة الخصوصية.',
      aria: 'إعدادات الخصوصية والموافقة'
    },
    en: {
      title: 'Privacy preferences',
      intro: 'The site uses essential browser storage for language and saved items. Optional analytics run only when enabled by the server and after your explicit consent.',
      dataUse: 'When enabled and after you consent, analytics store daily aggregates for page paths, language and limited search metrics such as approximate query-length buckets, whether results were found, and result category. Full search text and IP addresses are not stored in the analytics dataset. The server retains these aggregates for no more than 90 days.',
      statusOn: 'Optional analytics are currently available in the site configuration.',
      statusOff: 'Optional analytics are currently disabled by the site operator. No usage events will be sent while disabled.',
      currentAllowed: 'Your current choice: allow optional analytics.',
      currentDenied: 'Your current choice: essential storage only.',
      allow: 'Allow optional analytics',
      essential: 'Essential only',
      close: 'Close',
      storageError: 'Your choice could not be saved in this browser; analytics remain disabled.',
      settings: 'You can change your choice at any time from the privacy page.',
      aria: 'Privacy and consent settings'
    }
  }[locale];

  let analyticsEnabled = false;
  let trackingStarted = false;
  let preferencesTrigger = null;

  function readConsent() {
    try {
      const value = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
      if (!value || value.version !== CONSENT_VERSION || typeof value.analytics !== 'boolean') return null;
      return value;
    } catch {
      return null;
    }
  }

  function saveConsent(analytics) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({
        version: CONSENT_VERSION,
        analytics: Boolean(analytics),
        advertising: false,
        updatedAt: new Date().toISOString()
      }));
      return true;
    } catch {
      return false;
    }
  }

  function send(eventType, metadata = {}) {
    if (!analyticsEnabled || readConsent()?.analytics !== true) return;
    fetch('/api/analytics/event', {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: true,
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ eventType, route: path, locale, ...metadata })
    }).catch(() => { /* Analytics must never affect content rendering. */ });
  }

  function startTracking() {
    if (trackingStarted || !analyticsEnabled || readConsent()?.analytics !== true) return;
    trackingStarted = true;
    if (document.visibilityState !== 'prerender') send('page_view');
    if (path.endsWith('/assistant.html')) send('assistant_open');
  }


  const safeKind = value => ['category', 'topic', 'record', 'phase4', 'device', 'software', 'driver', 'os', 'other'].includes(value) ? value : 'unknown';
  const safeCategory = value => typeof value === 'string' && /^[a-z0-9_-]{1,64}$/i.test(value) ? value : 'unknown';
  window.FUNCTIVO_ANALYTICS = Object.freeze({
    trackSearch(summary = {}) {
      const queryLength = Math.max(0, Math.min(120, Math.floor(Number(summary.queryLength) || 0)));
      send('search_submit', {
        queryLength,
        resultCount: Math.max(0, Math.min(10000, Math.floor(Number(summary.resultCount) || 0))),
        filtersUsed: summary.filtersUsed === true,
        topResultKind: safeKind(summary.topResultKind),
        topResultCategory: safeCategory(summary.topResultCategory)
      });
    },
    trackResultOpen(summary = {}) {
      send('search_result_open', {
        resultKind: safeKind(summary.kind),
        resultCategory: safeCategory(summary.category)
      });
    }
  });

  function closePreferences() {
    document.querySelector('#privacyConsentPanel')?.remove();
    if (preferencesTrigger?.isConnected) preferencesTrigger.focus();
    preferencesTrigger = null;
  }

  function openPreferences({ showOnFirstVisit = false } = {}) {
    preferencesTrigger = showOnFirstVisit ? null : document.activeElement;
    let panel = document.querySelector('#privacyConsentPanel');
    if (panel) panel.remove();
    panel = document.createElement('section');
    panel.id = 'privacyConsentPanel';
    panel.className = 'privacy-consent-panel';
    panel.dir = locale === 'ar' ? 'rtl' : 'ltr';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', copy.aria);

    const consent = readConsent();
    const choiceText = consent?.analytics === true ? copy.currentAllowed : consent?.analytics === false ? copy.currentDenied : '';
    panel.innerHTML = `
      <div class="privacy-consent-copy">
        <h2>${copy.title}</h2>
        <p>${copy.intro}</p>
        <p class="privacy-consent-data-use">${copy.dataUse}</p>
        <p class="privacy-consent-status">${analyticsEnabled ? copy.statusOn : copy.statusOff}</p>
        ${choiceText ? `<p class="privacy-consent-choice">${choiceText}</p>` : ''}
        <p class="privacy-consent-error" id="privacyConsentError" role="status" hidden>${copy.storageError}</p>
      </div>
      <div class="privacy-consent-actions">
        <button type="button" class="privacy-consent-allow" data-consent-action="allow">${copy.allow}</button>
        <button type="button" class="privacy-consent-essential" data-consent-action="essential">${copy.essential}</button>
        ${showOnFirstVisit ? '' : `<button type="button" class="privacy-consent-close" data-consent-action="close">${copy.close}</button>`}
      </div>`;
    document.body.append(panel);
    if (!showOnFirstVisit) panel.querySelector('[data-consent-action="allow"]')?.focus({ preventScroll: true });
  }

  document.addEventListener('click', event => {
    const openButton = event.target.closest('[data-open-privacy-settings]');
    if (openButton) {
      event.preventDefault();
      openPreferences();
      return;
    }
    const action = event.target.closest('[data-consent-action]')?.dataset.consentAction;
    if (!action) return;
    if (action === 'close') {
      closePreferences();
      return;
    }
    if (action === 'allow' || action === 'essential') {
      const allowed = action === 'allow';
      if (!saveConsent(allowed)) {
        const error = document.querySelector('#privacyConsentError');
        if (error) error.hidden = false;
        return;
      }
      closePreferences();
      if (allowed) startTracking();
    }
  });

  window.FUNCTIVO_OPEN_PRIVACY_SETTINGS = () => openPreferences();

  fetch('/api/analytics/status', {
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { accept: 'application/json' }
  })
    .then(response => response.ok ? response.json() : null)
    .then(status => {
      analyticsEnabled = status?.enabled === true;
      const consent = readConsent();
      if (analyticsEnabled && consent?.analytics === true) startTracking();
      else if (analyticsEnabled && consent === null) openPreferences({ showOnFirstVisit: true });
    })
    .catch(() => { /* No analytics before explicit server enablement and visitor consent. */ });
})();
