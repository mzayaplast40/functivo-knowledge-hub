const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

test('All 18 public HTML pages load phase8.js, phase8.css, and expose header, popover, nav, and footer hooks', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  let count = 0;
  for (const file of htmlFiles) {
    const html = read(file);
    if (!html.includes('id="languageButton"')) continue;
    count += 1;
    assert.match(html, /src\/phase8\.js/, `${file} must load src/phase8.js`);
    assert.match(html, /src\/phase8\.css/, `${file} must load src/phase8.css`);
    assert.match(html, /id="languagePopover"/, `${file} must expose #languagePopover`);
    assert.match(html, /id="mainNavigation"/, `${file} must expose #mainNavigation`);
    assert.match(html, /class="site-footer"/, `${file} must expose .site-footer`);
  }
  assert.equal(count, 18, 'Expected 18 HTML pages with the unified language switcher');
});

test('phase8.css defines dark, light, 2-column desktop / 1-column mobile, RTL/LTR, and reduced-motion styles', () => {
  const css = read('src/phase8.css');
  assert.match(css, /\.language-button\.fkh-lang-trigger/);
  assert.match(css, /\.language-popover\.fkh-lang-popover/);
  assert.match(css, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /@media\s*\(max-width:\s*560px\)[\s\S]*\.fkh-lang-grid\s*\{\s*grid-template-columns:\s*1fr/);
  assert.match(css, /body\.phase8-light\s+\.language-button\.fkh-lang-trigger/);
  assert.match(css, /body\.phase8-light\s+\.language-popover\.fkh-lang-popover/);
  assert.match(css, /body\.phase8-light\s+\.fkh-footer-lang-bar/);
  assert.match(css, /\.fkh-drawer-lang/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test('phase8.js language switcher renders Globe, code, native name, chevron, search, RTL/LTR labels, drawer, and footer', () => {
  const js = read('src/phase8.js');
  // Core structure checks
  for (const code of ['ar', 'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'tr', 'zh', 'ja', 'ko', 'hi']) {
    assert.match(js, new RegExp(`\\b${code}:\\s*\\{\\s*code:\\s*"${code}"`), `Missing catalog metadata for ${code}`);
  }
  assert.match(js, /fkh-lang-globe/);
  assert.match(js, /fkh-lang-code/);
  assert.match(js, /fkh-lang-native/);
  assert.match(js, /fkh-lang-chevron/);
  assert.match(js, /fkh-lang-search-input/);
  assert.match(js, /fkh-lang-check/);
  assert.match(js, /fkh-lang-item-dir/);
  assert.match(js, /fkh-drawer-lang/);
  assert.match(js, /fkh-footer-lang-bar/);
  assert.match(js, /event\.key === "Escape"/);
  assert.match(js, /location\.assign\(url\.href\)/);
  assert.match(js, /url\.searchParams\.set\("lang",\s*code\)/);

  // Verify dynamic discovery via minimal VM run
  const elements = new Map();
  const makeEl = (tag = 'div', id = '') => {
    const classes = new Set();
    const attrs = new Map();
    const node = {
      tagName: tag.toUpperCase(),
      id,
      hidden: false,
      innerHTML: '',
      textContent: '',
      dataset: {},
      style: { setProperty() {} },
      children: [],
      classList: {
        add(...cs) { cs.forEach((c) => classes.add(c)); },
        remove(...cs) { cs.forEach((c) => classes.delete(c)); },
        toggle(c, force) { const next = force === undefined ? !classes.has(c) : Boolean(force); if (next) classes.add(c); else classes.delete(c); return next; },
        contains(c) { return classes.has(c); }
      },
      setAttribute(k, v) { attrs.set(k, String(v)); },
      getAttribute(k) { return attrs.get(k) ?? null; },
      hasAttribute(k) { return attrs.has(k); },
      closest(sel) {
        if (sel === '.language-menu-wrap' && (id === 'languageButton' || id === 'languagePopover')) return wrap;
        return null;
      },
      querySelector(sel) {
        if (sel === '.fkh-drawer-lang') return node.children.find((c) => c.className === 'fkh-drawer-lang') || null;
        if (sel === '.fkh-footer-lang-bar') return node.children.find((c) => c.className === 'fkh-footer-lang-bar') || null;
        if (sel === '.footer-bottom') return null;
        if (sel === '.language-menu-wrap') return wrap;
        return null;
      },
      querySelectorAll() { return []; },
      append(...nodes) { node.children.push(...nodes); },
      prepend(...nodes) { node.children.unshift(...nodes); },
      insertBefore(n) { node.children.unshift(n); },
      focus() {}
    };
    if (id) elements.set(`#${id}`, node);
    return node;
  };

  const wrap = makeEl('div', 'langWrap');
  const langBtn = makeEl('button', 'languageButton');
  const langPopover = makeEl('div', 'languagePopover');
  langPopover.hidden = true;
  const headerActions = makeEl('div', 'headerActions');
  const nav = makeEl('nav', 'mainNavigation');
  const footer = makeEl('footer', 'siteFooter');
  elements.set('.header-actions', headerActions);
  elements.set('.fkh-drawer-lang', null);
  elements.set('.fkh-footer-lang-bar', null);

  let assignedHref = '';
  const listeners = [];
  const docEl = makeEl('html');
  docEl.lang = 'ar';
  docEl.dir = 'rtl';
  const body = makeEl('body');

  const ctx = {
    window: {
      FUNCTIVO_SITE_CONFIG: { supportedLocales: ['ar', 'en', 'es', 'fr'] },
      FUNCTIVO_I18N: {
        ar: { langName: 'العربية', direction: 'rtl' },
        en: { langName: 'English', direction: 'ltr' },
        es: { langName: 'Español', direction: 'ltr' },
        fr: { langName: 'Français', direction: 'ltr' }
      },
      matchMedia: () => ({ matches: true }),
      requestAnimationFrame: (cb) => cb(),
      setTimeout: () => 0,
      addEventListener() {}
    },
    document: {
      documentElement: docEl,
      body,
      activeElement: null,
      visibilityState: 'visible',
      querySelector(sel) {
        if (sel === '.fkh-drawer-lang') return nav.children.find((c) => c.className === 'fkh-drawer-lang') || null;
        if (sel === '.fkh-footer-lang-bar') return footer.children.find((c) => c.className === 'fkh-footer-lang-bar') || null;
        if (sel === '.site-footer') return footer;
        return elements.get(sel) || null;
      },
      querySelectorAll() { return []; },
      createElement: (tag) => makeEl(tag),
      addEventListener: (type, fn, capture) => listeners.push({ type, fn, capture })
    },
    location: {
      href: 'https://knowledge.functivo.com/record.html?type=device&id=macbook-pro&lang=ar#specs',
      pathname: '/record.html',
      search: '?type=device&id=macbook-pro&lang=ar',
      assign(next) { assignedHref = next; }
    },
    localStorage: { getItem: () => null, setItem() {} },
    URL,
    URLSearchParams,
    Element: class {},
    console
  };
  ctx.window.document = ctx.document;
  ctx.window.location = ctx.location;
  ctx.window.localStorage = ctx.localStorage;

  vm.runInNewContext(js, ctx, { filename: 'src/phase8.js' });

  // Button contains Globe, AR, العربية, and Chevron
  assert.match(langBtn.innerHTML, /fkh-lang-globe/);
  assert.match(langBtn.innerHTML, />AR</);
  assert.match(langBtn.innerHTML, />العربية</);
  assert.match(langBtn.innerHTML, /fkh-lang-chevron/);

  // Popover contains all 4 active languages with RTL/LTR indicators and checkmark on active AR
  assert.match(langPopover.innerHTML, /fkh-lang-search-input/);
  assert.match(langPopover.innerHTML, /data-lang="ar"[\s\S]*RTL[\s\S]*fkh-lang-check/);
  assert.match(langPopover.innerHTML, /data-lang="en"[\s\S]*LTR/);
  assert.match(langPopover.innerHTML, /data-lang="es"[\s\S]*LTR/);
  assert.match(langPopover.innerHTML, /data-lang="fr"[\s\S]*LTR/);

  // Mobile drawer & footer bar injected with all 4 languages
  assert.equal(nav.children.length, 1);
  assert.match(nav.children[0].innerHTML, /Français/);
  assert.equal(footer.children.length, 1);
  assert.match(footer.children[0].innerHTML, /Español/);
  assert.match(footer.children[0].innerHTML, /fkh-footer-lang-btn is-selected/);

  // Verify route-preserving language navigation URL logic directly
  const clickHandler = listeners.find((l) => l.type === 'click' && l.capture === true);
  assert.ok(clickHandler, 'Capture-phase click listener must be registered');
  const fakeFrTarget = new ctx.Element();
  fakeFrTarget.closest = (sel) => (sel === '[data-fkh-lang]' ? { dataset: { fkhLang: 'fr' } } : null);
  clickHandler.fn({ target: fakeFrTarget, preventDefault() {}, stopImmediatePropagation() {}, stopPropagation() {} });
  assert.equal(assignedHref, 'https://knowledge.functivo.com/record.html?type=device&id=macbook-pro&lang=fr#specs');
});
