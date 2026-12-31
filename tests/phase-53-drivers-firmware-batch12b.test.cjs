'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

function loadPhase4() {
  const ctx = { window: {} };
  for (const rel of ['src/phase4-data.js', 'src/phase4-i18n.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return ctx.window.FUNCTIVO_PHASE4;
}

const NEW_DRIVERS = [
  'driver-intel-chipset-device-software',
  'firmware-asus-rog-maximus-z890-hero-bios',
];

test('Batch 12B: drivers catalog grows to 29 with NVIDIA 621.47 WHQL duplicate skipped and zero binary links', () => {
  const phase4 = loadPhase4();
  assert.equal(phase4.drivers.length, 29);
  assert.equal(new Set(phase4.drivers.map((d) => d.id)).size, 29);

  const byId = new Map(phase4.drivers.map((d) => [d.id, d]));

  // Existing NVIDIA GeForce Game Ready 621.47 WHQL preserved; new duplicate skipped
  assert.ok(byId.has('nvidia-geforce-game-ready-62147'));
  assert.ok(!byId.has('driver-nvidia-geforce-game-ready-621-47'));

  for (const id of NEW_DRIVERS) {
    const pkg = byId.get(id);
    assert.ok(pkg, `Missing Batch 12B entry: ${id}`);
    const check = schemas.validateRecord(pkg, 'DriverPackage');
    assert.equal(check.valid, true, `${id}: ${JSON.stringify(check.errors)}`);
    assert.equal(pkg.status, 'versioned');
    assert.equal(pkg.lastVerified, '2026-12-31');
    assert.match(pkg.version, /as of 2026-12-31/);
    assert.match(pkg.officialUrl, /^https:\/\//);
    assert.ok(!/\]\(https?:/.test(pkg.officialUrl));
    assert.ok(!/\.(exe|zip|msi|cap)(\?|$)/i.test(pkg.officialUrl), `Direct binary URL forbidden in ${id}`);
  }

  const inf = byId.get('driver-intel-chipset-device-software');
  assert.equal(inf.packageKind, 'driver');
  assert.equal(inf.releaseDate, '', 'Intel Chipset INF releaseDate unconfirmed and must be omitted');
  assert.ok(inf.version.includes('10.1.20658.8883'));
  assert.ok(inf.notesEn.includes('10.1.20398.8776') && /superseded/i.test(inf.notesEn));
  assert.ok(inf.summaryEn.includes('Intel Chipset Software Installation Utility'));

  const bios = byId.get('firmware-asus-rog-maximus-z890-hero-bios');
  assert.equal(bios.packageKind, 'firmware-bios');
  assert.equal(bios.releaseDate, '2026-12-04');
  assert.equal(bios.fileSize, '15.87 MB');
  assert.ok(bios.version.includes('3503'));
  assert.ok(bios.compatibilityEn.includes('3202') && bios.compatibilityEn.includes('3103'));
  assert.ok(/powered/i.test(bios.notesEn) && /release notes/i.test(bios.notesEn));
});

test('Batch 12B: bidirectional links connect drivers/BIOS to existing hardware devices cleanly', () => {
  const phase4 = loadPhase4();
  const priv = JSON.parse(fs.readFileSync(path.join(ROOT, 'server/private/records-data.json'), 'utf8'));
  const devById = new Map(priv.records.map((r) => [r.id, r]));
  const drvById = new Map(phase4.drivers.map((d) => [d.id, d]));

  for (const id of NEW_DRIVERS) {
    const drv = drvById.get(id);
    assert.ok(devById.has(drv.deviceId), `${id} deviceId must resolve`);
    for (const dId of drv.relatedDeviceIds || []) {
      assert.ok(devById.has(dId), `${id} relatedDeviceId must resolve: ${dId}`);
      assert.ok((devById.get(dId).relatedDriverIds || []).includes(id), `${dId} missing reverse link to ${id}`);
    }
  }
  assert.ok((devById.get('nvidia-geforce-rtx-5090').relatedDriverIds || []).includes('nvidia-geforce-game-ready-62147'));
});

test('Batch 12B: all 16 languages are localized with clean RTL Urdu and zero Arabic bleed', () => {
  const phase4 = loadPhase4();
  const byId = new Map(phase4.drivers.map((d) => [d.id, d]));
  const overlayLangs = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
  const arabicRe = /[\u0600-\u06FF]/;
  const badUrduRe = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;

  for (const id of NEW_DRIVERS) {
    const drv = byId.get(id);
    assert.ok(drv.title && drv.summary && drv.titleEn && drv.summaryEn, `${id} missing ar/en text`);
    for (const lang of overlayLangs) {
      const C = lang.charAt(0).toUpperCase() + lang.slice(1);
      const t = drv[`title${C}`];
      const s = drv[`summary${C}`];
      assert.ok(t && s, `${id} missing ${lang} overlay`);
      if (lang !== 'ur') {
        assert.ok(!arabicRe.test(t + s), `${id} ${lang} Arabic bleed`);
      } else {
        assert.ok(!badUrduRe.test(t + s), `${id} ur bad Arabic glyph`);
      }
    }
  }
});

test('Batch 12B: Ctrl+K search reaches 788 items and sitemap.xml reaches 754 URLs with lastmod 2026-12-31', () => {
  const ctx = {
    window: {},
    document: { readyState: 'loading', addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; }, documentElement: { lang: 'en', dir: 'ltr' } },
    localStorage: { getItem() { return null; }, setItem() {} },
    location: { search: '', pathname: '/', href: 'https://knowledge.functivo.com/' },
    URLSearchParams,
    URL,
  };
  ctx.window = ctx;
  for (const rel of [
    'src/data.js',
    'src/taxonomy.js',
    'src/records-data.js',
    'src/content-policy.js',
    'src/phase4-data.js',
    'src/phase4-i18n.js',
    'src/os-updates-data.js',
    'src/device-encyclopedia-data.js',
    'src/phase9-search.js',
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  const engine = ctx.window.FUNCTIVO_SEARCH;
  assert.equal(engine.count, 788);
  for (const [q, expectedId] of [
    ['10.1.20658.8883', 'driver-intel-chipset-device-software'],
    ['3503', 'firmware-asus-rog-maximus-z890-hero-bios'],
  ]) {
    assert.ok(engine.search(q, { language: 'en', limit: 10 }).some((h) => h.id === expectedId), `Search "${q}" missing ${expectedId}`);
  }

  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  assert.equal((sm.match(/<url>/g) || []).length, 754);
  for (const id of NEW_DRIVERS) {
    const re = new RegExp(`<url>\\s*<loc>https://knowledge\\.functivo\\.com/technical-update-center\\.html\\?type=driver&amp;id=${id}</loc>\\s*<lastmod>2026-12-31</lastmod>`);
    assert.match(sm, re, `Missing or wrong lastmod in sitemap for ${id}`);
  }
});
