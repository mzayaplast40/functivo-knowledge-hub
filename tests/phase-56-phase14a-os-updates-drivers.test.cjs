const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));
const LOCALES = ['ar', 'en', 'es', 'fr', 'de', 'pt', 'it', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
const cap = (l) => l.charAt(0).toUpperCase() + l.slice(1);
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

function loadPhase4Full() {
  const ctx = { window: {} };
  vm.runInNewContext(read('src/phase4-data.js'), ctx, { filename: 'src/phase4-data.js' });
  vm.runInNewContext(read('src/phase4-i18n.js'), ctx, { filename: 'src/phase4-i18n.js' });
  vm.runInNewContext(read('src/os-updates-data.js'), ctx, { filename: 'src/os-updates-data.js' });
  return ctx.window.FUNCTIVO_PHASE4;
}

function loadSearchEngine() {
  const ctx = {
    window: {
      location: { search: '', href: 'https://knowledge.functivo.com/search.html' },
      localStorage: { getItem: () => null, setItem: () => {} }
    },
    document: {
      documentElement: { lang: 'en', dir: 'ltr' },
      querySelector: () => null,
      querySelectorAll: () => [],
      getElementById: () => null,
      addEventListener: () => {}
    },
    URL,
    URLSearchParams,
    Date,
    Intl
  };
  for (const file of [
    'src/data.js',
    'src/taxonomy.js',
    'src/records-data.js',
    'src/content-policy.js',
    'src/device-encyclopedia-data.js',
    'src/phase4-data.js',
    'src/phase4-i18n.js',
    'src/os-updates-data.js',
    'src/phase9-search.js'
  ]) {
    vm.runInNewContext(read(file), ctx, { filename: file });
  }
  return ctx.window.FUNCTIVO_SEARCH;
}

test('Phase 14A: adds 2 verified OS updates (total 22) and skips duplicate Android bulletin', () => {
  const p = loadPhase4Full();
  assert.equal(p.osUpdates.length, 22);
  const byId = new Map(p.osUpdates.map((u) => [u.id, u]));
  assert.equal(byId.size, 22);

  // Duplicate check: existing android-security-bulletin-2026-12 kept, no duplicate added
  assert.ok(byId.has('android-security-bulletin-2026-12'));
  assert.ok(!byId.has('update-android-security-bulletin-2026-12'));

  const win = byId.get('update-windows-11-kb5135566');
  assert.ok(win);
  assert.equal(win.updateId, 'KB5135566');
  assert.equal(win.publishedOn, '2026-12-08');
  assert.equal(win.lastVerified, '2026-12-31');
  assert.equal(win.classification, 'security');
  assert.deepEqual([...win.osReleaseIds].sort(), ['windows-11-24h2-ee', 'windows-11-25h2', 'windows-11-26h2'].sort());
  assert.deepEqual([...win.affectedBuilds], ['26100.10248 (24H2)', '26200.10248 (25H2)', '26300.10248 (26H2)']);
  assert.ok(win.summaryEn.includes('KB5143579') && win.summaryEn.includes('KB5143899') && win.summaryEn.includes('KB5135564'));
  assert.equal(win.knownIssues.length, 1);
  assert.ok(win.knownIssues[0].textEn.includes('0x800f081f'));
  assert.ok(win.knownIssues[0].textEn.toLowerCase().includes('mitigated'));
  assert.ok(schemas.validateRecord(win, 'OSUpdate').valid);

  const mac = byId.get('update-macos-golden-gate-27-3-1');
  assert.ok(mac);
  assert.equal(mac.updateId, 'macOS Golden Gate 27.3.1');
  assert.equal(mac.publishedOn, '2026-12-21');
  assert.equal(mac.lastVerified, '2026-12-31');
  assert.equal(mac.classification, 'security');
  assert.deepEqual([...mac.osReleaseIds], ['os-macos-latest']);
  assert.ok(mac.summaryEn.includes('boringssl') && mac.summaryEn.includes('WebKit'));
  assert.ok(schemas.validateRecord(mac, 'OSUpdate').valid);
});

test('Phase 14A: both new OS updates are localized across all 16 locales with clean scripts', () => {
  const p = loadPhase4Full();
  for (const id of ['update-windows-11-kb5135566', 'update-macos-golden-gate-27-3-1']) {
    const item = p.osUpdates.find((u) => u.id === id);
    assert.ok(item, id);
    for (const l of LOCALES) {
      const titleKey = l === 'ar' ? 'title' : `title${cap(l)}`;
      const summaryKey = l === 'ar' ? 'summary' : `summary${cap(l)}`;
      const t = item[titleKey];
      const s = item[summaryKey];
      assert.ok(t && t.length >= 10, `${id} missing ${titleKey}`);
      assert.ok(s && s.length >= 40, `${id} missing ${summaryKey}`);
      if (l === 'ur') {
        assert.doesNotMatch(t + s, /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/, `${id} ur has Arabic-only glyphs`);
      } else if (l !== 'ar') {
        assert.doesNotMatch(t + s, /[\u0600-\u06FF]/, `${id} ${l} has Arabic script leak`);
      }
    }
  }
});

test('Phase 14A: existing drivers enriched with verified hardwareIds, packageType, distributionType, and compatibilityStatus', () => {
  const p = loadPhase4Full();
  assert.equal(p.drivers.length, 29, 'No new driver entries may be created');
  const byId = new Map(p.drivers.map((d) => [d.id, d]));

  const nv = byId.get('nvidia-geforce-game-ready-62147');
  assert.deepEqual([...nv.hardwareIds], ['PCI\\VEN_10DE&DEV_2B85']);
  assert.ok(!nv.hardwareIds.some((h) => h.includes('SUBSYS')));
  assert.equal(nv.packageType, 'Driver');
  assert.equal(nv.distributionType, 'Generic');
  assert.equal(nv.compatibilityStatus, 'verified');
  assert.ok(nv.sources.some((s) => s.url === 'https://www.nvidia.com/en-us/drivers/details/288950/'));
  assert.ok(nv.sources.some((s) => s.url === 'https://http.download.nvidia.com/XFree86/Linux-aarch64/620.85.02/README/supportedchips.html'));

  const ax = byId.get('driver-intel-wifi-6e-ax211-win11');
  assert.deepEqual([...ax.hardwareIds], ['PCI\\VEN_8086&DEV_51F0', 'PCI\\VEN_8086&DEV_51F1', 'PCI\\VEN_8086&DEV_7AF0']);
  assert.equal(ax.packageType, 'Driver');
  assert.equal(ax.distributionType, 'Generic');
  assert.equal(ax.compatibilityStatus, 'verified');
  assert.ok(ax.notesEn.includes('sp148254'));
  assert.ok(ax.sources.some((s) => s.url === 'https://ftp.hp.com/pub/softpaq/sp148001-148500/sp148254.html'));

  for (const id of ['driver-hp-color-laserjet-pro-mfp-4303fdw-win11', 'driver-canon-imageclass-mf455dw-win11']) {
    const d = byId.get(id);
    assert.equal(d.hardwareIds, undefined, `${id} must omit unverified USB VID/PID`);
    assert.equal(d.packageType, 'Driver');
    assert.equal(d.distributionType, 'OEM');
    assert.equal(d.compatibilityStatus, undefined, `${id} must leave compatibility unchanged`);
    assert.equal(d.status, 'selector');
  }
});

test('Phase 14A: Ctrl+K search reaches 788 items and indexes new OS updates and hardware IDs; sitemap.xml reaches 755', () => {
  const engine = loadSearchEngine();
  assert.equal(engine.count, 788);
  assert.ok(engine.search('KB5135566', { language: 'en', limit: 10 }).some((r) => r.id === 'update-windows-11-kb5135566'));
  assert.ok(engine.search('boringssl', { language: 'en', limit: 10 }).some((r) => r.id === 'update-macos-golden-gate-27-3-1'));
  assert.ok(engine.search('VEN_10DE&DEV_2B85', { language: 'en', limit: 10 }).some((r) => r.id === 'nvidia-geforce-game-ready-62147'));
  assert.ok(engine.search('DEV_51F0', { language: 'en', limit: 10 }).some((r) => r.id === 'driver-intel-wifi-6e-ax211-win11'));

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 755);
  for (const id of ['update-windows-11-kb5135566', 'update-macos-golden-gate-27-3-1']) {
    assert.match(sm, new RegExp(`<url>\\s*<loc>[^<]*${id}[^<]*</loc>\\s*<lastmod>2026-12-31</lastmod>`));
  }
});
