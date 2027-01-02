const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const read = (rel, base = root) => fs.readFileSync(path.join(base, rel), 'utf8');
const sha256File = (rel, base = root) => crypto.createHash('sha256').update(fs.readFileSync(path.join(base, rel))).digest('hex');

const LOCALES_16 = ['ar', 'en', 'es', 'fr', 'de', 'pt', 'it', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

async function importChecker() {
  return import(pathToFileURL(path.join(root, 'scripts', 'check-updates.mjs')).href);
}

function makeFakeResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    async text() {
      return typeof body === 'string' ? body : JSON.stringify(body);
    }
  };
}

function createTempWorkspace() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fkh-check-updates-'));
  const copyRel = (rel) => {
    const src = path.join(root, rel);
    const dst = path.join(tmpDir, rel);
    if (!fs.existsSync(src)) return;
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.cpSync(src, dst, { recursive: true });
  };
  copyRel('src');
  copyRel('scripts');
  copyRel('server/private/records-data.json');
  copyRel('package.json');
  copyRel('sitemap.xml');
  copyRel('robots.txt');
  copyRel('SHA256SUMS.txt');
  return tmpDir;
}

function createDomSandbox({ url, ids = {}, storage = {}, classes = {} }) {
  const elementsById = new Map();
  const makeEl = (id) => {
    if (elementsById.has(id)) return elementsById.get(id);
    const el = {
      id,
      innerHTML: '',
      textContent: '',
      value: '',
      content: '',
      href: '',
      dataset: {},
      style: {},
      children: [],
      append(...nodes) { return nodes[0]; },
      appendChild(child) { return child; },
      remove() {},
      removeAttribute() {},
      classList: {
        toggle() {},
        add() {},
        remove() {},
        contains() { return false; }
      },
      setAttribute() {},
      getAttribute() { return ''; },
      addEventListener() {},
      querySelector() { return null; },
      querySelectorAll() { return []; },
      scrollIntoView() {}
    };
    elementsById.set(id, el);
    return el;
  };
  for (const [id, init] of Object.entries(ids)) {
    const el = makeEl(id);
    Object.assign(el, init);
  }
  const metaMap = {
    'meta[name="description"]': makeEl('meta-description'),
    'meta[name="robots"]': makeEl('meta-robots'),
    'link[rel="canonical"]': makeEl('link-canonical')
  };
  const classSet = new Set(classes.initial || []);
  const document = {
    documentElement: {
      lang: 'ar',
      dir: 'rtl',
      classList: {
        toggle(name, force) { if (force === undefined) return classSet.has(name); if (force) classSet.add(name); else classSet.delete(name); },
        contains(name) { return classSet.has(name); }
      }
    },
    body: {
      classList: {
        toggle() {},
        add() {},
        remove() {},
        contains() { return false; }
      }
    },
    title: '',
    head: makeEl('head'),
    createElement(tag) { return makeEl(`created-${tag}`); },
    addEventListener() {},
    removeEventListener() {},
    getElementById(id) { return makeEl(id); },
    querySelector(sel) {
      if (sel.startsWith('#')) return makeEl(sel.slice(1));
      return metaMap[sel] || null;
    },
    querySelectorAll() { return []; }
  };
  const lsStore = new Map(Object.entries(storage));
  const localStorage = {
    getItem(k) { return lsStore.has(k) ? lsStore.get(k) : null; },
    setItem(k, v) { lsStore.set(k, String(v)); }
  };
  const parsedUrl = new URL(url);
  const ctx = {
    window: null,
    document,
    location: {
      href: parsedUrl.href,
      search: parsedUrl.search,
      pathname: parsedUrl.pathname,
      origin: parsedUrl.origin,
      protocol: parsedUrl.protocol,
      host: parsedUrl.host
    },
    history: { replaceState() {}, pushState() {} },
    localStorage,
    URL,
    URLSearchParams,
    Intl,
    Date,
    Set,
    Map,
    Array,
    Object,
    String,
    Number,
    Boolean,
    JSON,
    Math,
    RegExp,
    Error,
    console,
    navigator: { clipboard: { writeText: async () => {} } },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    addEventListener() {},
    removeEventListener() {},
    setTimeout: () => 0,
    clearTimeout: () => {}
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  return { ctx, elementsById };
}

test('Phase 63 (--check): offline & mock-feed checks preserve repo files untouched and mark unreachable/unstructured feeds manual-check-required', async () => {
  const { runCheckUpdates, CHECKER_RELEASE_FEEDS } = await importChecker();

  const watchedFiles = ['src/phase4-data.js', 'src/os-updates-data.js', 'server/private/records-data.json', 'sitemap.xml'];
  const beforeHashes = Object.fromEntries(watchedFiles.map((f) => [f, sha256File(f)]));

  const offlineReport = await runCheckUpdates({ offline: true, now: () => '2027-01-01T00:00:00.000Z' });
  assert.equal(offlineReport.mode, 'check');
  assert.equal(offlineReport.offline, true);
  assert.equal(offlineReport.summary.software, 16);
  assert.equal(offlineReport.summary.operatingSystems, 26);
  assert.equal(offlineReport.summary.drivers, 43);
  assert.ok(offlineReport.summary.records >= 1);
  assert.equal(offlineReport.summary.updateAvailable, 0);
  assert.equal(offlineReport.summary.manualCheckRequired, offlineReport.summary.totalScanned);

  const cliRun = spawnSync(process.execPath, ['scripts/check-updates.mjs', '--check', '--offline', '--json'], {
    cwd: root,
    encoding: 'utf8'
  });
  assert.equal(cliRun.status, 0, cliRun.stderr);
  const cliJson = JSON.parse(cliRun.stdout);
  assert.equal(cliJson.summary.software, 16);
  assert.equal(cliJson.summary.operatingSystems, 26);
  assert.equal(cliJson.summary.drivers, 43);

  const mockFetch = async (url) => {
    if (url === CHECKER_RELEASE_FEEDS['git-2-98-0'].url) {
      return makeFakeResponse({
        tag_name: 'v2.99.0.windows.1',
        published_at: '2027-02-01T12:00:00Z',
        html_url: 'https://github.com/git-for-windows/git/releases/tag/v2.99.0.windows.1',
        prerelease: false,
        draft: false
      });
    }
    if (url === CHECKER_RELEASE_FEEDS['visual-studio-code-150'].url) {
      return makeFakeResponse({
        tag_name: '1.151.0-insider',
        prerelease: true,
        draft: false
      });
    }
    if (url === CHECKER_RELEASE_FEEDS['mozilla-firefox-162'].url) {
      return makeFakeResponse({ LATEST_FIREFOX_VERSION: '162.0.2' });
    }
    if (url === CHECKER_RELEASE_FEEDS['nodejs-26-13-0-lts'].url) {
      return makeFakeResponse([
        { version: 'v27.0.0', date: '2027-02-01', lts: false },
        { version: 'v26.14.0', date: '2027-01-20', lts: 'Cobalt' }
      ]);
    }
    if (url === CHECKER_RELEASE_FEEDS['google-chrome-159'].url) {
      return makeFakeResponse(`<?xml version="1.0"?><rss><channel><item><title>Stable Channel Update for Desktop 159.0.8200.99</title><link>https://chromereleases.googleblog.com/2027/01/stable-channel-update-for-desktop.html</link><pubDate>Tue, 12 Jan 2027 17:00:00 +0000</pubDate></item></channel></rss>`);
    }
    if (url === CHECKER_RELEASE_FEEDS['audacity-4-0-2'].url) {
      return makeFakeResponse('Service Unavailable', 503);
    }
    throw new Error('ECONNREFUSED simulated offline test');
  };

  const mocked = await runCheckUpdates({ fetchImpl: mockFetch });
  const byId = new Map(mocked.items.map((entry) => [entry.id, entry]));

  assert.equal(byId.get('git-2-98-0').status, 'update-available');
  assert.equal(byId.get('git-2-98-0').latestVerifiedVersion, '2.99.0');
  assert.equal(byId.get('git-2-98-0').latestVerifiedDate, '2027-02-01');

  assert.equal(byId.get('visual-studio-code-150').status, 'manual-check-required');
  assert.equal(byId.get('visual-studio-code-150').latestVerifiedVersion, null);

  assert.equal(byId.get('mozilla-firefox-162').status, 'up-to-date');
  assert.equal(byId.get('mozilla-firefox-162').latestVerifiedVersion, '162.0.2');

  assert.equal(byId.get('nodejs-26-13-0-lts').status, 'update-available');
  assert.equal(byId.get('nodejs-26-13-0-lts').latestVerifiedVersion, '26.14.0');

  assert.equal(byId.get('google-chrome-159').status, 'update-available');
  assert.equal(byId.get('google-chrome-159').latestVerifiedVersion, '159.0.8200.99');

  assert.equal(byId.get('audacity-4-0-2').status, 'manual-check-required');
  assert.equal(byId.get('nvidia-geforce-driver-selector').status, 'manual-check-required');

  for (const file of watchedFiles) {
    assert.equal(sha256File(file), beforeHashes[file], `--check must never mutate ${file}`);
  }
});

test('Phase 63 (--apply): performs in-place SEO-safe updates across software, OS (phase4 + os-updates), driver, and records in an isolated workspace', async () => {
  const { applyVersionUpdate, loadCatalogSnapshots } = await importChecker();
  const tmpDir = createTempWorkspace();
  try {
    const beforeSw = loadCatalogSnapshots(tmpDir);
    const prevGitVersion = beforeSw.phase4.software.find((x) => x.id === 'git-2-98-0').version;
    const prevUbuntuVersion = beforeSw.phase4.operatingSystems.find((x) => x.id === 'ubuntu-26-10').version;
    const prevDebianVersion = beforeSw.phase4.operatingSystems.find((x) => x.id === 'debian-13-8').version;
    const prevDriverVersion = beforeSw.phase4.drivers.find((x) => x.id === 'epson-l3250-printer-driver-38005').version;
    const prevRecord = beforeSw.records.find((x) => x.id === 'nist-cybersecurity-framework-2-0');
    const prevRecordVersion = prevRecord.version || prevRecord.domainProfile?.version;
    const prevRecordTitleEn = prevRecord.titleEn;
    const prevRecordSummaryJa = prevRecord.summaryJa;

    assert.throws(() => applyVersionUpdate({
      rootDir: tmpDir,
      id: 'git-2-98-0',
      version: '2.99.0',
      date: '2027-02-01',
      source: 'http://insecure.example.com'
    }), /HTTPS/i);

    assert.throws(() => applyVersionUpdate({
      rootDir: tmpDir,
      id: 'git-2-98-0',
      version: '2.99.0',
      date: '2027-02-30',
      source: 'https://git-scm.com/downloads'
    }), /Invalid --date/i);

    assert.throws(() => applyVersionUpdate({
      rootDir: tmpDir,
      id: 'non-existent-record-id',
      version: '1.0.0',
      date: '2027-02-01',
      source: 'https://functivo.com/'
    }), /not found/i);

    const cliApply = spawnSync(
      process.execPath,
      [
        'scripts/check-updates.mjs',
        '--apply', 'git-2-98-0',
        '--version', '2.99.0',
        '--date', '2027-02-01',
        '--source', 'https://git-scm.com/downloads'
      ],
      { cwd: tmpDir, encoding: 'utf8' }
    );
    assert.equal(cliApply.status, 0, cliApply.stderr);
    const cliApplied = JSON.parse(cliApply.stdout);
    assert.equal(cliApplied.id, 'git-2-98-0');
    assert.equal(cliApplied.version, '2.99.0');
    assert.equal(cliApplied.versionHistoryCount, 1);

    applyVersionUpdate({
      rootDir: tmpDir,
      id: 'ubuntu-26-10',
      version: '26.10.1',
      date: '2027-02-02',
      source: 'https://ubuntu.com/download/desktop',
      rebuildSeo: false,
      rebuildChecksums: false
    });

    applyVersionUpdate({
      rootDir: tmpDir,
      id: 'debian-13-8',
      version: '13.9',
      date: '2027-02-03',
      source: 'https://www.debian.org/News/2027/',
      rebuildSeo: false,
      rebuildChecksums: false
    });

    applyVersionUpdate({
      rootDir: tmpDir,
      id: 'epson-l3250-printer-driver-38005',
      version: '3.80.10',
      date: '2027-02-04',
      source: 'https://www.epson.eu/support',
      rebuildSeo: false,
      rebuildChecksums: false
    });

    applyVersionUpdate({
      rootDir: tmpDir,
      id: 'nist-cybersecurity-framework-2-0',
      version: '2.0.1',
      date: '2027-02-05',
      source: 'https://www.nist.gov/cyberframework',
      rebuildSeo: true,
      rebuildChecksums: true
    });

    const after = loadCatalogSnapshots(tmpDir);
    assert.equal(after.phase4.software.length, 16);
    assert.equal(after.phase4.operatingSystems.length, 26);
    assert.equal(after.phase4.drivers.length, 43);
    assert.equal(after.records.length, 673);

    const gitAfter = after.phase4.software.find((x) => x.id === 'git-2-98-0');
    assert.equal(gitAfter.version, '2.99.0');
    assert.equal(gitAfter.lastVerified, '2027-02-01');
    assert.equal(gitAfter.versionHistory[0].version, prevGitVersion);
    assert.ok(gitAfter.versionHistory[0].sourceUrl.startsWith('https://'));

    const ubuntuAfter = after.phase4.operatingSystems.find((x) => x.id === 'ubuntu-26-10');
    assert.equal(ubuntuAfter.version, '26.10.1');
    assert.equal(ubuntuAfter.versionHistory[0].version, prevUbuntuVersion);

    const debianAfter = after.phase4.operatingSystems.find((x) => x.id === 'debian-13-8');
    assert.equal(debianAfter.version, '13.9');
    assert.equal(debianAfter.versionHistory[0].version, prevDebianVersion);

    const driverAfter = after.phase4.drivers.find((x) => x.id === 'epson-l3250-printer-driver-38005');
    assert.equal(driverAfter.version, '3.80.10');
    assert.equal(driverAfter.versionHistory[0].version, prevDriverVersion);

    const recAfter = after.records.find((x) => x.id === 'nist-cybersecurity-framework-2-0');
    assert.equal(recAfter.version, '2.0.1');
    assert.equal(recAfter.lastVerified, '2027-02-05');
    assert.equal(recAfter.titleEn, prevRecordTitleEn);
    assert.equal(recAfter.summaryJa, prevRecordSummaryJa);
    assert.equal(recAfter.versionHistory[0].version, prevRecordVersion);

    const pubCtx = { window: {} };
    vm.runInNewContext(read('src/records-data.js', tmpDir), pubCtx);
    const pubRecords = pubCtx.window.FUNCTIVO_RECORDS.records;
    assert.equal(pubRecords.length, 673);
    const pubNist = pubRecords.find((x) => x.id === 'nist-cybersecurity-framework-2-0');
    assert.equal(pubNist.version, '2.0.1');
    assert.equal(pubNist.versionHistory[0].version, prevRecordVersion);

    const sitemap = read('sitemap.xml', tmpDir);
    assert.equal((sitemap.match(/<url>/g) || []).length, 822);
    assert.match(sitemap, /<loc>https:\/\/functivo\.com\/hub\/technical-update-center\.html\?type=os&amp;id=ubuntu-26-10<\/loc>\s*<lastmod>2027-02-02<\/lastmod>/);
    assert.match(sitemap, /<loc>https:\/\/functivo\.com\/hub\/technical-update-center\.html\?type=driver&amp;id=epson-l3250-printer-driver-38005<\/loc>\s*<lastmod>2027-02-04<\/lastmod>/);
    assert.match(sitemap, /<loc>https:\/\/functivo\.com\/hub\/record\.html\?type=definition&amp;id=nist-cybersecurity-framework-2-0<\/loc>\s*<lastmod>2027-02-05<\/lastmod>/);

    const shaVerify = spawnSync('sha256sum', ['-c', '--quiet', 'SHA256SUMS.txt'], {
      cwd: tmpDir,
      encoding: 'utf8'
    });
    assert.equal(shaVerify.status, 0, shaVerify.stderr);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('Phase 63 (UI): versionHistory renders across all 16 locales on software, OS/driver, and record detail pages only when populated', () => {
  const sourceCtx = { window: {}, URL };
  sourceCtx.window = sourceCtx;
  vm.runInNewContext(read('src/source-policy.js'), sourceCtx);
  const policy = sourceCtx.window.FUNCTIVO_SOURCE_POLICY;

  for (const lang of LOCALES_16) {
    const labels = policy.versionHistoryLabels[lang];
    assert.ok(labels, `versionHistoryLabels missing for ${lang}`);
    for (const key of ['kicker', 'heading', 'version', 'releaseDate', 'source', 'openSource', 'notListed']) {
      assert.ok(typeof labels[key] === 'string' && labels[key].trim().length > 0, `${lang}.${key} must be non-empty`);
    }
    if (lang !== 'ar' && lang !== 'en') {
      assert.notEqual(labels.heading, policy.versionHistoryLabels.en.heading, `${lang}.heading must be localized`);
    }
  }

  assert.equal(policy.renderVersionHistory({ id: 'no-history' }, 'ar'), '');
  assert.equal(policy.renderVersionHistory({ id: 'empty', versionHistory: [] }, 'en'), '');

  const renderedSample = policy.renderVersionHistory({
    versionHistory: [
      { version: '2.98.0', releaseDate: '2026-11-15', sourceUrl: 'https://git-scm.com/downloads' },
      { version: '2.97.0', releaseDate: '', sourceUrl: 'http://unsafe.example.com' }
    ]
  }, 'ar', { linkClass: 'rn-source-link' });

  assert.match(renderedSample, /data-version-history="true"/);
  assert.match(renderedSample, /سجل الإصدارات السابقة/);
  assert.match(renderedSample, /<span class="fkh-bidi-ltr" dir="ltr">2\.98\.0<\/span>/);
  assert.match(renderedSample, /<span class="fkh-bidi-ltr" dir="ltr">2026-11-15<\/span>/);
  assert.match(renderedSample, /href="https:\/\/git-scm\.com\/downloads"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
  assert.doesNotMatch(renderedSample, /http:\/\/unsafe\.example\.com/);

  // 1) Verify technical-update-center.js (OS / driver detail page)
  {
    const { ctx, elementsById } = createDomSandbox({
      url: 'https://functivo.com/hub/technical-update-center.html?type=os&id=ubuntu-26-10&lang=ar',
      ids: { technicalUpdateCenterContent: {}, pageSchema: {} }
    });
    vm.runInNewContext(read('src/i18n.js'), ctx);
    vm.runInNewContext(read('src/phase4-data.js'), ctx);
    vm.runInNewContext(read('src/os-updates-data.js'), ctx);
    vm.runInNewContext(read('src/release-center-watchlist.js'), ctx);
    vm.runInNewContext(read('src/source-policy.js'), ctx);

    const ubuntu = ctx.window.FUNCTIVO_PHASE4.operatingSystems.find((x) => x.id === 'ubuntu-26-10');
    ubuntu.versionHistory = [{ version: '26.04', releaseDate: '2026-04-23', sourceUrl: 'https://ubuntu.com/download' }];
    vm.runInNewContext(read('src/technical-update-center.js'), ctx);

    const html = elementsById.get('technicalUpdateCenterContent').innerHTML;
    assert.match(html, /data-version-history="true"/);
    assert.match(html, /<span class="fkh-bidi-ltr" dir="ltr">26\.04<\/span>/);
  }

  // 2) Verify software-release-notes.js (Software detail page)
  {
    const { ctx, elementsById } = createDomSandbox({
      url: 'https://functivo.com/hub/software-release-notes.html?id=git-2-98-0&lang=ur',
      ids: { softwareReleaseNotesContent: {}, pageSchema: {} }
    });
    vm.runInNewContext(read('src/i18n.js'), ctx);
    vm.runInNewContext(read('src/phase4-data.js'), ctx);
    vm.runInNewContext(read('src/phase4-i18n.js'), ctx);
    vm.runInNewContext(read('src/software-release-notes-data.js'), ctx);
    vm.runInNewContext(read('src/release-center-watchlist.js'), ctx);
    vm.runInNewContext(read('src/source-policy.js'), ctx);

    const git = ctx.window.FUNCTIVO_PHASE4.software.find((x) => x.id === 'git-2-98-0');
    git.versionHistory = [{ version: '2.97.0', releaseDate: '2026-09-01', sourceUrl: 'https://git-scm.com/downloads' }];
    vm.runInNewContext(read('src/software-release-notes.js'), ctx);

    const html = elementsById.get('softwareReleaseNotesContent').innerHTML;
    assert.match(html, /data-version-history="true"/);
    assert.match(html, /پچھلے ورژنز/);
    assert.match(html, /<span class="fkh-bidi-ltr" dir="ltr">2\.97\.0<\/span>/);
  }

  // 3) Verify pages.js (Knowledge record detail page)
  {
    const { ctx, elementsById } = createDomSandbox({
      url: 'https://functivo.com/hub/record.html?type=definition&id=nist-cybersecurity-framework-2-0&lang=en',
      ids: { pageContent: {}, pageSchema: {}, breadcrumbs: {}, savedCount: {}, currentYear: {} }
    });
    vm.runInNewContext(read('src/i18n.js'), ctx);
    vm.runInNewContext(read('src/data.js'), ctx);
    vm.runInNewContext(read('src/taxonomy.js'), ctx);
    vm.runInNewContext(read('src/records-data.js'), ctx);
    vm.runInNewContext(read('src/content-policy.js'), ctx);
    vm.runInNewContext(read('src/phase4-data.js'), ctx);
    vm.runInNewContext(read('src/source-policy.js'), ctx);

    const rec = ctx.window.FUNCTIVO_RECORDS.records.find((x) => x.id === 'nist-cybersecurity-framework-2-0');
    rec.versionHistory = [{ version: '1.1', releaseDate: '2018-04-16', sourceUrl: 'https://www.nist.gov/cyberframework' }];
    vm.runInNewContext(read('src/pages.js'), ctx);

    const html = elementsById.get('pageContent').innerHTML;
    assert.match(html, /data-version-history="true"/);
    assert.match(html, /Previous Versions/);
    assert.match(html, /<span class="fkh-bidi-ltr" dir="ltr">1\.1<\/span>/);
  }

  // 4) Negative check on pages.js when versionHistory is absent
  {
    const { ctx, elementsById } = createDomSandbox({
      url: 'https://functivo.com/hub/record.html?type=definition&id=tls-1-3&lang=ar',
      ids: { pageContent: {}, pageSchema: {}, breadcrumbs: {}, savedCount: {}, currentYear: {} }
    });
    vm.runInNewContext(read('src/i18n.js'), ctx);
    vm.runInNewContext(read('src/data.js'), ctx);
    vm.runInNewContext(read('src/taxonomy.js'), ctx);
    vm.runInNewContext(read('src/records-data.js'), ctx);
    vm.runInNewContext(read('src/content-policy.js'), ctx);
    vm.runInNewContext(read('src/phase4-data.js'), ctx);
    vm.runInNewContext(read('src/source-policy.js'), ctx);
    vm.runInNewContext(read('src/pages.js'), ctx);

    const html = elementsById.get('pageContent').innerHTML;
    assert.match(html, /record-article-panel/);
    assert.doesNotMatch(html, /data-version-history="true"/);
  }
});
