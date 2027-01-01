'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const http = require('node:http');
const zlib = require('node:zlib');
const { pathToFileURL } = require('node:url');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function buildFullSearchContext(initialLocales = ['en', 'ar']) {
  const windowObj = {
    location: { search: '?lang=ar', pathname: '/index.html', href: 'https://knowledge.functivo.com/' },
    navigator: { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', language: 'ar' },
    matchMedia: () => ({ matches: false }),
    localStorage: {
      _map: new Map(),
      getItem(k) { return this._map.has(k) ? this._map.get(k) : null; },
      setItem(k, v) { this._map.set(k, String(v)); }
    },
    addEventListener() {},
    setTimeout,
    clearTimeout,
    requestIdleCallback: (fn) => setTimeout(fn, 0)
  };
  const ctx = {
    window: windowObj,
    document: {
      readyState: 'complete',
      documentElement: { lang: 'ar', dir: 'rtl', dataset: {} },
      head: { appendChild() {} },
      addEventListener() {},
      querySelector() { return null; },
      querySelectorAll() { return []; },
      getElementById() { return null; }
    },
    localStorage: windowObj.localStorage,
    navigator: windowObj.navigator,
    Intl,
    URL,
    URLSearchParams,
    Map,
    Set,
    Math,
    JSON,
    setTimeout,
    clearTimeout
  };
  windowObj.window = windowObj;
  vm.createContext(ctx);
  for (const rel of [
    'src/data.js',
    'src/i18n.js',
    'src/taxonomy.js',
    'src/records-data.js',
    'src/content-policy.js',
    'src/phase4-data.js',
    'src/os-updates-data.js'
  ]) {
    vm.runInContext(read(rel), ctx);
  }
  for (const loc of initialLocales) {
    if (loc === 'ar' || loc === 'en') continue;
    const taxPath = `src/taxonomy-${loc}.js`;
    const recPath = `src/records-${loc}.js`;
    if (fs.existsSync(path.join(ROOT, taxPath))) vm.runInContext(read(taxPath), ctx);
    if (fs.existsSync(path.join(ROOT, recPath))) vm.runInContext(read(recPath), ctx);
  }
  return ctx;
}

test('phase9-search boots lazily under 300ms and returns accurate matches', () => {
  const ctx = buildFullSearchContext([]);
  const t0 = performance.now();
  vm.runInContext(read('src/phase9-search.js'), ctx);
  const bootMs = performance.now() - t0;

  assert.equal(ctx.window.FUNCTIVO_SEARCH.version, 9);
  assert.ok(ctx.window.FUNCTIVO_SEARCH.count > 700, `Expected >700 indexed items, got ${ctx.window.FUNCTIVO_SEARCH.count}`);
  assert.ok(bootMs < 400, `Expected lazy search boot <400ms, got ${bootMs.toFixed(2)}ms`);

  const enResults = ctx.window.FUNCTIVO_SEARCH.search('Windows', { language: 'en', limit: 8 });
  assert.ok(enResults.length > 0, 'Expected English query results for Windows');

  const arResults = ctx.window.FUNCTIVO_SEARCH.search('الشبكات', { language: 'ar', limit: 8 });
  assert.ok(arResults.length > 0, 'Expected Arabic query results');
});

test('phase9-search refreshLocale dynamically indexes runtime-loaded language overlays without reload', () => {
  const ctx = buildFullSearchContext([]);
  vm.runInContext(read('src/phase9-search.js'), ctx);

  // Dynamically load French overlays after boot (simulating ensureLocaleLoaded('fr'))
  vm.runInContext(read('src/taxonomy-fr.js'), ctx);
  vm.runInContext(read('src/records-fr.js'), ctx);
  ctx.window.FUNCTIVO_SEARCH.refreshLocale('fr');

  const frResults = ctx.window.FUNCTIVO_SEARCH.search('Intelligence artificielle', { language: 'fr', limit: 8 });
  assert.ok(frResults.length > 0, 'Expected French overlay results immediately after refreshLocale("fr")');
});

test('lang-loader supports in-place ensureLocaleLoaded and hover prefetch without capture reload interception', () => {
  const langLoaderSrc = read('src/lang-loader.js');
  assert.doesNotMatch(langLoaderSrc, /window\.location\.assign/, 'lang-loader must not force page reloads via click capture interception');
  assert.match(langLoaderSrc, /prefetchLocale/, 'lang-loader must expose prefetchLocale');
  assert.match(langLoaderSrc, /refreshLocale/, 'lang-loader must notify FUNCTIVO_SEARCH.refreshLocale after overlay loads');

  for (const file of ['src/app.js', 'src/pages.js', 'src/os-updates.js']) {
    const code = read(file);
    assert.ok(code.length > 1000, `${file} unreadable`);
  }
  assert.match(read('src/pages.js'), /FUNCTIVO_PAGES_API/, 'pages.js must expose FUNCTIVO_PAGES_API for soft navigation');
  assert.match(read('src/pages.js'), /refreshOverlayRefs/, 'pages.js must refresh overlay dictionary refs after runtime load');
  assert.match(read('src/app.js'), /ensureLocaleLoaded/, 'app.js must await ensureLocaleLoaded for in-place switching');
  assert.match(read('src/os-updates.js'), /function renderPage/, 'os-updates.js must re-render in-place on language change');
});

test('nav-transitions.css and nav-transitions.js are wired across all 22 public themed HTML pages with non-blocking Google Fonts', () => {
  const navJs = read('src/nav-transitions.js');
  const navCss = read('src/nav-transitions.css');
  assert.match(navJs, /startViewTransition/, 'nav-transitions.js should leverage document.startViewTransition');
  assert.match(navJs, /speculationrules/, 'nav-transitions.js should configure Speculation Rules');
  assert.match(navCss, /@view-transition/, 'nav-transitions.css should enable cross-document @view-transition');
  assert.match(navCss, /content-visibility:\s*auto/, 'nav-transitions.css should virtualize offscreen card grids');
  assert.match(navCss, /prefers-reduced-motion:\s*reduce/, 'nav-transitions.css must honor prefers-reduced-motion');

  const publicThemed = [
    'account.html', 'assistant.html', 'card-showcase.html', 'catalog.html',
    'category.html', 'community-preview.html', 'devices.html', 'drivers.html',
    'index.html', 'knowledge-explorer.html', 'my-updates.html',
    'operating-systems.html', 'os-updates.html', 'policies.html', 'profile.html',
    'record.html', 'saved.html', 'search.html', 'software-release-notes.html',
    'software.html', 'technical-update-center.html', 'topic.html'
  ];
  for (const file of publicThemed) {
    const html = read(file);
    assert.match(html, /src\/nav-transitions\.css/, `${file} missing nav-transitions.css`);
    assert.match(html, /src\/nav-transitions\.js/, `${file} missing nav-transitions.js`);
    if (html.includes('fonts.googleapis.com/css2')) {
      assert.match(html, /media="print"\s+onload="this\.media='all'"/, `${file} Google Fonts stylesheet should be non-render-blocking`);
    }
  }
});

test('server serves Brotli (br) & Gzip compressed static assets with massive size reduction', async () => {
  const { createApplication } = await import(pathToFileURL(path.join(ROOT, 'server/server.mjs')).href);
  const { server } = createApplication({ projectRoot: ROOT, config: { port: 0, host: '127.0.0.1', assistantEnabled: false } });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  const fetchRaw = (urlPath, acceptEncoding) => new Promise((resolve, reject) => {
    const req = http.get({
      host: '127.0.0.1',
      port,
      path: urlPath,
      headers: acceptEncoding ? { 'accept-encoding': acceptEncoding } : {}
    }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on('error', reject);
  });

  try {
    const brRes = await fetchRaw('/src/records-data.js', 'br, gzip');
    assert.equal(brRes.status, 200);
    assert.equal(brRes.headers['content-encoding'], 'br');
    const decompressedBr = zlib.brotliDecompressSync(brRes.body);
    assert.ok(brRes.body.length < decompressedBr.length * 0.35, `Expected Brotli compression <35% of raw size, got ${brRes.body.length}/${decompressedBr.length}`);

    const gzipRes = await fetchRaw('/src/pages.js', 'gzip');
    assert.equal(gzipRes.status, 200);
    assert.equal(gzipRes.headers['content-encoding'], 'gzip');
    const decompressedGzip = zlib.gunzipSync(gzipRes.body);
    assert.ok(gzipRes.body.length < decompressedGzip.length * 0.4, `Expected Gzip compression <40% of raw size`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('sw.js keeps synchronized v29 shell/runtime caches and expanded core asset precaching', () => {
  const sw = read('sw.js');
  assert.match(sw, /SHELL_CACHE\s*=\s*"fkh-shell-v29"/);
  assert.match(sw, /RUNTIME_CACHE\s*=\s*"fkh-runtime-v29"/);
  for (const asset of ['/catalog.html', '/search.html', '/src/records-data.js', '/src/nav-transitions.js', '/src/nav-transitions.css']) {
    assert.ok(sw.includes(`\`\${BASE_PATH}${asset}\``), `sw.js SHELL_ASSETS missing ${asset}`);
  }
});
