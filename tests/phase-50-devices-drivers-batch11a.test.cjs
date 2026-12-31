'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function loadGlobal(relPath, globalName) {
  const ctx = { window: {} };
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  vm.runInNewContext(code, ctx, { filename: relPath });
  return ctx.window[globalName];
}

const NEW_DEVICES = [
  'hp-color-laserjet-pro-mfp-4303fdw',
  'canon-imageclass-mf455dw',
  'samsung-odyssey-g70b-28',
];

const NEW_DRIVERS = [
  'driver-hp-color-laserjet-pro-mfp-4303fdw-win11',
  'driver-canon-imageclass-mf455dw-win11',
  'driver-intel-wifi-6e-ax211-win11',
];

test('Batch 11A: records dataset grows to 620 records, 29 devices, and 1288 sources with zero duplicates', () => {
  const priv = JSON.parse(fs.readFileSync(path.join(ROOT, 'server/private/records-data.json'), 'utf8'));
  assert.equal(priv.records.length, 620);
  assert.equal(new Set(priv.records.map((r) => r.id)).size, 620);
  assert.equal(new Set(priv.records.map((r) => r.slug)).size, 620);
  assert.equal(priv.records.filter((r) => r.type === 'device').length, 29);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1288);

  const byId = new Map(priv.records.map((r) => [r.id, r]));
  // Separate 4103fdw record preserved
  assert.ok(byId.has('device-hp-laserjet-4103fdw'));

  const hp = byId.get('hp-color-laserjet-pro-mfp-4303fdw');
  assert.ok(hp);
  assert.equal(hp.category, 'devices');
  assert.equal(hp.lastVerified, '2026-12-30');
  const hpText = JSON.stringify(hp);
  for (const token of ['5HH67A', '35 ppm', '33 ppm', '9.1', '50,000', '750–4,000', 'HP ImageREt 2400', 'W2300A', 'W2300X', '230A', '230X']) {
    assert.ok(hpText.includes(token), `HP 4303fdw missing verified fact: ${token}`);
  }
  assert.ok(!/210[AX]/i.test(hpText), 'HP 4303fdw must not mention HP 210A/210X');

  const canon = byId.get('canon-imageclass-mf455dw');
  assert.ok(canon);
  assert.equal(canon.category, 'devices');
  assert.equal(canon.lastVerified, '2026-12-30');
  const canonText = JSON.stringify(canon);
  for (const token of ['250', '3009C001', '3,100', '3010C001', '10,000']) {
    assert.ok(canonText.includes(token), `Canon MF455dw missing verified fact: ${token}`);
  }
  assert.ok(!/\bppm\b/i.test(canonText), 'Canon MF455dw must not invent unverified ppm speed');

  const samsung = byId.get('samsung-odyssey-g70b-28');
  assert.ok(samsung);
  assert.equal(samsung.category, 'devices');
  assert.equal(samsung.lastVerified, '2026-12-30');
  const samText = JSON.stringify(samsung);
  for (const token of ['LS28BG700', '28', 'IPS', '3,840 × 2,160', '144 Hz', '1 ms', 'G-Sync']) {
    assert.ok(samText.includes(token), `Samsung Odyssey G70B missing verified fact: ${token}`);
  }
  for (const id of NEW_DEVICES) {
    const rec = byId.get(id);
    assert.equal(rec.contentStatus, 'Published');
    for (const s of rec.sources) {
      assert.match(s.url, /^https:\/\//);
      assert.ok(!/\]\(https?:/.test(s.url));
    }
  }
});

test('Batch 11A: drivers catalog grows to 29 with official HTTPS pages only and accurate version rules', () => {
  const phase4 = loadGlobal('src/phase4-data.js', 'FUNCTIVO_PHASE4');
  assert.equal(phase4.drivers.length, 29);
  assert.equal(new Set(phase4.drivers.map((d) => d.id)).size, 29);

  const byId = new Map(phase4.drivers.map((d) => [d.id, d]));
  for (const id of NEW_DRIVERS) {
    const d = byId.get(id);
    assert.ok(d, `Missing driver ${id}`);
    assert.match(d.officialUrl, /^https:\/\//);
    assert.ok(!/\.(exe|zip|msi)(\?|$)/i.test(d.officialUrl), `No direct binary link allowed in ${id}`);
    assert.equal(d.lastVerified, id === 'driver-intel-wifi-6e-ax211-win11' ? '2026-12-31' : '2026-12-30');
  }

  const hpDrv = byId.get('driver-hp-color-laserjet-pro-mfp-4303fdw-win11');
  assert.equal(hpDrv.status, 'selector');
  assert.equal(hpDrv.version, 'يُحدد بعد اختيار النظام');
  assert.ok(!/\d/.test(hpDrv.version), 'HP selector must not contain a guessed version number');
  assert.equal(hpDrv.deviceId, 'hp-color-laserjet-pro-mfp-4303fdw');

  const canonDrv = byId.get('driver-canon-imageclass-mf455dw-win11');
  assert.equal(canonDrv.status, 'selector');
  assert.equal(canonDrv.version, 'يُحدد بعد اختيار النظام');
  assert.ok(!/\d/.test(canonDrv.version), 'Canon selector must not contain a guessed version number');
  assert.equal(canonDrv.deviceId, 'canon-imageclass-mf455dw');

  const intelDrv = byId.get('driver-intel-wifi-6e-ax211-win11');
  assert.equal(intelDrv.status, 'versioned');
  assert.ok(intelDrv.version.includes('24.90.0'));
  assert.ok(intelDrv.version.includes('as of 2026-12-30'));
  assert.equal(intelDrv.releaseDate, '2026-12-08');
  assert.ok(/Bluetooth/i.test(intelDrv.notesEn) && /separate/i.test(intelDrv.notesEn));
});

test('Batch 11A: Ctrl+K search reaches 788 items and indexes all 3 devices and 3 drivers', () => {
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
  for (const q of ['5HH67A', 'MF455dw', 'LS28BG700', 'AX211', '24.90.0']) {
    assert.ok(engine.search(q, { language: 'en', limit: 10 }).length > 0, `Search failed for ${q}`);
  }
});

test('Batch 11A: all 14 record overlays contain 620 entries with clean RTL Urdu and zero Arabic bleed', () => {
  const langs = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
  const arabicRe = /[\u0600-\u06FF]/;
  const badUrduRe = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  for (const lang of langs) {
    const obj = loadGlobal(`src/records-${lang}.js`, `FUNCTIVO_RECORDS_${lang.toUpperCase()}`);
    assert.equal(Object.keys(obj.byId).length, 620, `${lang} count mismatch`);
    for (const id of NEW_DEVICES) {
      const entry = obj.byId[id];
      assert.ok(entry && entry.title && entry.summary, `${lang} missing ${id}`);
      if (lang !== 'ur') {
        assert.ok(!arabicRe.test(entry.title + entry.summary), `${lang} Arabic bleed in ${id}`);
      } else {
        assert.ok(!badUrduRe.test(entry.title + entry.summary), `ur bad Arabic glyph in ${id}`);
      }
    }
  }
});

test('Batch 11A: sitemap.xml contains 754 canonical URLs with lastmod 2026-12-30 for new devices and Intel driver', () => {
  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  assert.equal((sm.match(/<url>/g) || []).length, 754);
  for (const id of NEW_DEVICES) {
    const re = new RegExp(`<url>\\s*<loc>[^<]*${id}[^<]*</loc>\\s*<lastmod>2026-12-30</lastmod>`);
    assert.match(sm, re, `Missing or wrong lastmod in sitemap for ${id}`);
  }
  assert.match(sm, /<url>\s*<loc>[^<]*driver-intel-wifi-6e-ax211-win11[^<]*<\/loc>\s*<lastmod>2026-12-31<\/lastmod>/);
});
