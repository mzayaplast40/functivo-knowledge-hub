(() => {
  'use strict';

  const LANGUAGE_KEY = 'functivo-knowledge-hub:language-v1';
  const STRINGS = {
    ar: {
      home:'الرئيسية', search:'البحث المتقدم', library:'دليل المحتوى', community:'المجتمع', breadcrumb:'حسابك',
      title:'حسابك في Functivo', lead:'أنشئ حسابًا آمنًا لإدارة هويتك والاستعداد للمزايا القادمة. التسجيل لا يفتح التعليقات أو التفاعلات؛ المجتمع ما زال قبل الإطلاق.',
      checking:'جارٍ التحقق من إعداد خدمة الحسابات...', enabled:'خدمة الحسابات جاهزة. يمكنك التسجيل أو الدخول.', disabled:'خدمة الحسابات غير مُعدّة بعد. يجب تطبيق ترحيل قاعدة البيانات وإضافة إعدادات Supabase في ملف .env.',
      sectionKicker:'YOUR FUNCTIVO ID', sectionTitle:'تسجيل الدخول أو إنشاء حساب', loginTab:'تسجيل الدخول', signupTab:'إنشاء حساب',
      emailLabel:'البريد الإلكتروني', passwordLabel:'كلمة المرور', nameLabel:'الاسم الظاهر', loginSubmit:'دخول آمن', signupSubmit:'إنشاء حساب آمن',
      confirmHint:'سيُطلب منك تأكيد بريدك الإلكتروني قبل أول تسجيل دخول.', welcome:'أهلًا بك في Functivo', rolesLabel:'الأدوار الحالية', editProfile:'إدارة الملف الشخصي', logout:'تسجيل الخروج',
      privacyTitle:'حسابك منفصل عن نشاط المجتمع', privacyText:'تُدار كلمات المرور بواسطة Supabase Auth، وتُحفظ الجلسة في ملفات ارتباط HttpOnly. لا يستطيع المتصفح منح نفسه صلاحيات إدارية. لن تعمل التعليقات أو التقييمات أو البلاغات حتى اعتماد مرحلة الإشراف التالية.',
      rights:'جميع الحقوق محفوظة.', backCommunity:'معاينة المجتمع',
      invalid:'راجع البيانات المدخلة. الاسم من حرفين إلى 60 حرفًا، وكلمة المرور 8 أحرف على الأقل.',
      signupSent:'إذا كان البريد جديدًا وصالحًا، فستصلك رسالة لتأكيد الحساب. افتح الرسالة ثم ارجع لتسجيل الدخول.',
      signedIn:'تم تسجيل الدخول.', sessionError:'تم قبول بيانات الدخول، لكن مخطط قاعدة البيانات لم يُطبّق بعد. طبّق ملف ترحيل المرحلة 11-A في Supabase أولًا.',
      invalidLogin:'بيانات الدخول غير صحيحة أو لم يتم تأكيد البريد الإلكتروني.', rateLimit:'محاولات كثيرة. انتظر قليلًا ثم أعد المحاولة.',
      providerError:'تعذر الاتصال بخدمة الحسابات الآن. تحقق من إعدادات Supabase واتصال الإنترنت.',
      loggedOut:'تم تسجيل الخروج.', roleNames:{owner:'مالك المنصة',content_admin:'مدير المحتوى',content_editor:'محرر المحتوى',content_reviewer:'مراجع المحتوى',community_admin:'مدير المجتمع',moderator:'مشرف',member:'عضو',viewer:'مشاهد'},
      noRoles:'لم تُسند أدوار لهذا الحساب بعد.'
    },
    en: {
      home:'Home', search:'Advanced search', library:'Knowledge library', community:'Community', breadcrumb:'Your account',
      title:'Your Functivo account', lead:'Create a secure account to manage your identity and prepare for upcoming features. Registration does not enable comments or reactions; the community remains pre-launch.',
      checking:'Checking account service configuration...', enabled:'Account services are configured. You can sign up or sign in.', disabled:'Account services are not configured. Apply the database migration and add Supabase settings to .env.',
      sectionKicker:'YOUR FUNCTIVO ID', sectionTitle:'Sign in or create an account', loginTab:'Sign in', signupTab:'Create account',
      emailLabel:'Email address', passwordLabel:'Password', nameLabel:'Display name', loginSubmit:'Secure sign in', signupSubmit:'Create secure account',
      confirmHint:'You will need to confirm your email before your first sign-in.', welcome:'Welcome to Functivo', rolesLabel:'Current roles', editProfile:'Edit profile', logout:'Sign out',
      privacyTitle:'Your account is separate from community activity', privacyText:'Passwords are managed by Supabase Auth, and the session is stored in HttpOnly cookies. The browser cannot grant itself administrative permissions. Comments, ratings and reports remain unavailable until the moderation phase is approved.',
      rights:'All rights reserved.', backCommunity:'Community preview',
      invalid:'Check your details. The display name must be 2–60 characters and the password at least 8 characters.',
      signupSent:'If this is a new, valid email address, you will receive an account confirmation message. Confirm it, then return to sign in.',
      signedIn:'You are signed in.', sessionError:'Sign-in was accepted, but the database schema is not applied yet. Apply the Phase 11-A Supabase migration first.',
      invalidLogin:'Email or password is incorrect, or the email has not been confirmed.', rateLimit:'Too many attempts. Wait a moment and try again.',
      providerError:'The account service could not be reached. Check Supabase settings and your connection.',
      loggedOut:'You are signed out.', roleNames:{owner:'Platform owner',content_admin:'Content administrator',content_editor:'Content editor',content_reviewer:'Content reviewer',community_admin:'Community administrator',moderator:'Moderator',member:'Member',viewer:'Viewer'},
      noRoles:'No roles have been assigned to this account yet.'
    }
  };

  const $ = (selector) => document.querySelector(selector);
  const state = { language: readLanguage(), csrfToken: '', enabled: false, busy: false };
  const statusNode = $('#authStatus');
  const messageNode = $('#accountMessage');
  const signedOutPanel = $('#signedOutPanel');
  const signedInPanel = $('#signedInPanel');

  function readLanguage() {
    try {
      const p = String(new URLSearchParams(location.search).get('lang') || '').trim().toLowerCase();
      if (p) return p === 'ar' ? 'ar' : 'en';
      const saved = String(localStorage.getItem(LANGUAGE_KEY) || '').trim().toLowerCase();
      if (saved) return saved === 'ar' ? 'ar' : 'en';
    } catch { /* optional preference */ }
    return 'en';
  }

  function applyLanguage(language) {
    state.language = language === 'ar' ? 'ar' : 'en';
    const copy = STRINGS[state.language];
    document.documentElement.lang = state.language;
    document.documentElement.dir = (state.language === "ar" || state.language === "ur") ? "rtl" : "ltr";
    document.body.classList.toggle('page-en', state.language === 'en');
    document.querySelectorAll('[data-copy]').forEach((node) => {
      const value = copy[node.dataset.copy];
      if (typeof value === 'string') node.textContent = value;
    });
    document.querySelectorAll('[data-account-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.accountLang === state.language));
    });
    try { localStorage.setItem(LANGUAGE_KEY, state.language); } catch { /* optional preference */ }
    const url = new URL(location.href);
    url.searchParams.set('lang', state.language);
    history.replaceState({}, '', url);
  }

  function showMessage(message, kind = 'info') {
    messageNode.textContent = message;
    messageNode.dataset.state = kind;
    messageNode.hidden = false;
  }

  function clearMessage() {
    messageNode.hidden = true;
    messageNode.textContent = '';
    delete messageNode.dataset.state;
  }

  function setBusy(value) {
    state.busy = value;
    document.querySelectorAll('.account-form button, #logoutButton, .account-tabs button').forEach((button) => {
      button.disabled = value || !state.enabled && button.closest('.account-form') !== null;
    });
  }

  async function requestJson(url, options = {}) {
    const response = await fetch(url, {
      credentials: 'same-origin',
      cache: 'no-store',
      ...options,
      headers: { accept: 'application/json', ...(options.headers || {}) }
    });
    const payload = await response.json().catch(() => ({}));
    return { response, payload };
  }

  async function getCsrfToken() {
    const { response, payload } = await requestJson('/api/auth/csrf');
    if (!response.ok || typeof payload.csrfToken !== 'string') throw new Error('AUTH_NOT_CONFIGURED');
    state.csrfToken = payload.csrfToken;
    return state.csrfToken;
  }

  function messageForCode(code) {
    const copy = STRINGS[state.language];
    if (code === 'AUTH_INVALID_CREDENTIALS') return copy.invalidLogin;
    if (code === 'AUTH_SCHEMA_NOT_READY') return copy.sessionError;
    if (code === 'AUTH_RATE_LIMITED') return copy.rateLimit;
    if (code === 'AUTH_PROVIDER_UNAVAILABLE' || code === 'AUTH_DATABASE_UNAVAILABLE' || code === 'AUTH_NOT_CONFIGURED') return copy.providerError;
    return copy.providerError;
  }

  async function submitAccount(url, body) {
    if (!state.csrfToken) await getCsrfToken();
    return requestJson(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-csrf-token': state.csrfToken },
      body: JSON.stringify(body)
    });
  }

  async function refreshProfile() {
    const { response, payload } = await requestJson('/api/auth/me');
    if (!response.ok) throw Object.assign(new Error(payload.error || 'Could not load account profile.'), { code: payload.code });
    if (!payload.authenticated || !payload.user) return false;
    const copy = STRINGS[state.language];
    signedOutPanel.hidden = true;
    signedInPanel.hidden = false;
    $('#accountName').textContent = payload.user.displayName || payload.user.email || '';
    $('#accountEmail').textContent = payload.user.email || '';
    const list = $('#accountRoles');
    list.replaceChildren();
    (payload.user.roles || []).forEach((role) => {
      const item = document.createElement('li');
      item.textContent = copy.roleNames[role] || role;
      list.append(item);
    });
    if (!list.children.length) {
      const item = document.createElement('li');
      item.textContent = copy.noRoles;
      list.append(item);
    }
    statusNode.dataset.state = 'ready';
    statusNode.lastElementChild.textContent = copy.enabled;
    return true;
  }

  function selectMode(mode) {
    const isSignup = mode === 'signup';
    $('#loginForm').hidden = isSignup;
    $('#signupForm').hidden = !isSignup;
    $('#loginTab').classList.toggle('is-active', !isSignup);
    $('#signupTab').classList.toggle('is-active', isSignup);
    $('#loginTab').setAttribute('aria-selected', String(!isSignup));
    $('#signupTab').setAttribute('aria-selected', String(isSignup));
    clearMessage();
  }

  $('#loginForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (state.busy || !state.enabled) return;
    const form = event.currentTarget;
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    if (!form.reportValidity()) return;
    setBusy(true);
    clearMessage();
    try {
      const { response, payload } = await submitAccount('/api/auth/login', { email, password });
      if (!response.ok) throw Object.assign(new Error(payload.error || 'Sign-in failed.'), { code: payload.code });
      const authenticated = await refreshProfile();
      if (authenticated) showMessage(STRINGS[state.language].signedIn, 'success');
    } catch (error) {
      showMessage(messageForCode(error.code), 'error');
    } finally {
      setBusy(false);
    }
  });

  $('#signupForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (state.busy || !state.enabled) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const displayName = form.elements.displayName.value.trim();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    if (displayName.length < 2 || displayName.length > 60 || password.length < 8) {
      showMessage(STRINGS[state.language].invalid, 'error');
      return;
    }
    setBusy(true);
    clearMessage();
    try {
      const { response, payload } = await submitAccount('/api/auth/signup', { displayName, email, password });
      if (!response.ok) throw Object.assign(new Error(payload.error || 'Sign-up failed.'), { code: payload.code });
      if (payload.confirmationRequired) {
        selectMode('login');
        $('#loginEmail').value = email;
        showMessage(STRINGS[state.language].signupSent, 'success');
      } else {
        const authenticated = await refreshProfile();
        if (authenticated) showMessage(STRINGS[state.language].signedIn, 'success');
      }
    } catch (error) {
      showMessage(messageForCode(error.code), 'error');
    } finally {
      setBusy(false);
    }
  });

  $('#logoutButton').addEventListener('click', async () => {
    if (state.busy) return;
    setBusy(true);
    clearMessage();
    try {
      const { response, payload } = await submitAccount('/api/auth/logout', {});
      if (!response.ok) throw Object.assign(new Error('Sign-out failed.'), { code: payload.code });
      signedInPanel.hidden = true;
      signedOutPanel.hidden = false;
      $('#loginForm').reset();
      $('#signupForm').reset();
      selectMode('login');
      showMessage(STRINGS[state.language].loggedOut, 'success');
    } catch (error) {
      showMessage(messageForCode(error.code), 'error');
    } finally {
      setBusy(false);
    }
  });

  document.querySelectorAll('[data-mode]').forEach((button) => button.addEventListener('click', () => selectMode(button.dataset.mode)));
  document.querySelectorAll('[data-account-lang]').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.accountLang)));

  async function initialize() {
    applyLanguage(state.language);
    $('#currentYear').textContent = String(new Date().getFullYear());
    try {
      const { payload } = await requestJson('/api/auth/status');
      state.enabled = payload.enabled === true;
      statusNode.dataset.state = state.enabled ? 'ready' : 'error';
      statusNode.lastElementChild.textContent = state.enabled ? STRINGS[state.language].enabled : STRINGS[state.language].disabled;
      setBusy(false);
      if (!state.enabled) return;
      await getCsrfToken();
      try {
        const authenticated = await refreshProfile();
        if (!authenticated) signedInPanel.hidden = true;
      } catch (error) {
        if (error.code === 'AUTH_SCHEMA_NOT_READY') showMessage(STRINGS[state.language].sessionError, 'error');
        else showMessage(messageForCode(error.code), 'error');
      }
    } catch {
      state.enabled = false;
      statusNode.dataset.state = 'error';
      statusNode.lastElementChild.textContent = STRINGS[state.language].disabled;
      setBusy(false);
    }
  }

  initialize();
})();
