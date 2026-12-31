'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

function loadGlobal(relPath, globalName) {
  const ctx = { window: {} };
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  vm.runInNewContext(code, ctx, { filename: relPath });
  return ctx.window[globalName];
}

const NEW_DEVICES = [
  'intel-core-ultra-9-285k',
  'nvidia-geforce-rtx-5090',
  'asus-rog-maximus-z890-hero',
];

test('Batch 12A: records dataset grows to 620 records, 29 devices, and 1288 sources with Samsung 990 PRO duplicate skipped', () => {
  const priv = JSON.parse(fs.readFileSync(path.join(ROOT, 'server/private/records-data.json'), 'utf8'));
  assert.equal(priv.records.length, 620);
  assert.equal(new Set(priv.records.map((r) => r.id)).size, 620);
  assert.equal(new Set(priv.records.map((r) => r.slug)).size, 620);
  assert.equal(priv.records.filter((r) => r.type === 'device').length, 29);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1288);

  const byId = new Map(priv.records.map((r) => [r.id, r]));
  assert.ok(byId.has('device-samsung-990-pro-2tb'));
  assert.ok(!byId.has('samsung-990-pro-2tb'));
  assert.equal(priv.records.filter((r) => /990\s*PRO.*2TB/i.test(r.titleEn || '')).length, 1);

  for (const id of NEW_DEVICES) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing record: ${id}`);
    const check = schemas.validateRecord(rec, 'Device');
    assert.equal(check.valid, true, `${id}: ${JSON.stringify(check.errors)}`);
    assert.equal(rec.type, 'device');
    assert.equal(rec.category, 'devices');
    assert.equal(rec.contentStatus, 'Published');
    assert.equal(rec.lastVerified, '2026-12-31');
    assert.equal(rec.imageStatus, 'conceptual-no-photograph');
    assert.ok(rec.imageNote && rec.imageNoteEn, `${id} missing bilingual conceptual image notes`);
    assert.equal(rec.sources.length, 2, `${id} should have 2 official sources`);
    for (const s of rec.sources) {
      assert.match(s.url, /^https:\/\//);
      assert.ok(!/\]\(https?:/.test(s.url));
    }
  }

  const cpu = byId.get('intel-core-ultra-9-285k');
  const cpuText = JSON.stringify(cpu);
  for (const token of ['Arrow Lake-S', 'Q4 2024', 'LGA 1851', '24', '5.7 GHz', '36 MB', '40 MB', '125 W', '250 W', '256 GB', 'DDR5-6400', 'Intel Graphics']) {
    assert.ok(cpuText.includes(token), `Core Ultra 9 285K missing verified fact: ${token}`);
  }
  assert.ok(!/BX80768/i.test(cpuText), 'Core Ultra 9 285K must omit unverified boxed MPN');

  const gpu = byId.get('nvidia-geforce-rtx-5090');
  const gpuText = JSON.stringify(gpu);
  for (const token of ['Blackwell', '21,760', '3,352 AI TOPS', '318 TFLOPS', '2.01 GHz', '2.41 GHz', '32 GB GDDR7', '512-bit', '575 W', 'PCI Express']) {
    assert.ok(gpuText.includes(token), `RTX 5090 missing verified fact: ${token}`);
  }
  assert.ok(!/DisplayPort\s*2\.1b|HDMI\s*2\.1b|\b304\s*×/i.test(gpuText), 'RTX 5090 must omit unconfirmed display output versions and card dimensions');

  const board = byId.get('asus-rog-maximus-z890-hero');
  const boardText = JSON.stringify(board);
  for (const token of ['LGA 1851', 'Intel Z890', 'ATX', 'DDR5', '256 GB', 'PCIe 5.0 x16', '6 M.2', 'Thunderbolt 4', 'HDMI', '2.5 Gb Ethernet', 'Wi-Fi 7', '22(110A)+1(90A)+2(90A)+2(80A)']) {
    assert.ok(boardText.includes(token), `Z890 Hero missing verified fact: ${token}`);
  }
  assert.ok(!/ALC4082|\bSATA\b/i.test(boardText), 'Z890 Hero must omit unverified audio codec / SATA count');
});

test('Batch 12A: Ctrl+K search reaches 788 items and indexes all 3 new hardware records', () => {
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
    ['Arrow Lake-S', 'intel-core-ultra-9-285k'],
    ['575 W', 'nvidia-geforce-rtx-5090'],
    ['Z890 Hero', 'asus-rog-maximus-z890-hero'],
  ]) {
    const hits = engine.search(q, { language: 'en', limit: 10 });
    assert.ok(hits.some((h) => h.id === expectedId), `Search "${q}" missing ${expectedId}`);
  }
});

test('Batch 12A: all 14 record overlays contain 620 entries with clean RTL Urdu and zero Arabic bleed', () => {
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

test('Batch 12A: sitemap.xml contains 755 canonical URLs with lastmod 2026-12-31 for the 3 new devices', () => {
  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  assert.equal((sm.match(/<url>/g) || []).length, 755);
  for (const id of NEW_DEVICES) {
    const re = new RegExp(`<url>\\s*<loc>https://knowledge\\.functivo\\.com/record\\.html\\?type=device&amp;id=${id}</loc>\\s*<lastmod>2026-12-31</lastmod>`);
    assert.match(sm, re, `Missing or wrong lastmod in sitemap for ${id}`);
  }
});
