const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const OVERLAY_LANGS = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
const NEW_IDS = [
  'device-pulse-oximeter',
  'device-mri-scanner',
  'device-cnc-milling-machine',
  'device-programmable-logic-controller'
];

function loadPublicRecords() {
  const ctx = { window: {} };
  vm.runInNewContext(read('src/records-data.js'), ctx, { filename: 'src/records-data.js' });
  return ctx.window.FUNCTIVO_RECORDS.records;
}

function loadOverlay(lang) {
  const ctx = { window: {} };
  const file = `src/records-${lang}.js`;
  vm.runInNewContext(read(file), ctx, { filename: file });
  return ctx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`].byId;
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

test('Batch 15C: records dataset grows to 620 (564 definitions, 1288 sources, 334 science, 9 industry) with zero duplicates', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const pub = loadPublicRecords();

  assert.equal(priv.records.length, 620);
  assert.equal(pub.length, 620);
  assert.equal(new Set(priv.records.map((r) => r.id)).size, 620);
  assert.equal(new Set(priv.records.map((r) => r.slug)).size, 620);
  assert.equal(priv.records.filter((r) => r.type === 'definition').length, 564);
  assert.equal(priv.records.filter((r) => r.category === 'science').length, 334);
  assert.equal(priv.records.filter((r) => r.category === 'industry').length, 9);
  assert.equal(priv.records.reduce((n, r) => n + (r.sources ? r.sources.length : 0), 0), 1288);
});

test('Batch 15C: medical disclaimers, standards, conceptual imagery, plain URLs, and omitted unverified specs hold', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const byId = new Map(priv.records.map((r) => [r.id, r]));
  const ref = byId.get('chemical-element-iupac-definition');

  for (const id of NEW_IDS) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing ${id}`);
    assert.equal(schemas.validateRecord(rec, 'Definition').valid, true);
    assert.equal(rec.contentStatus, 'Published');
    assert.equal(rec.lastVerified, '2026-12-31');
    assert.equal(rec.imageStatus, 'conceptual-no-photograph');
    assert.equal(rec.imageNote, ref.imageNote);
    assert.equal(rec.imageNoteEn, ref.imageNoteEn);
    assert.ok(rec.sources.every((s) => /^https:\/\/[^\s]+$/.test(s.url) && !s.url.includes('](')));
    for (const relId of rec.relatedIds) {
      assert.ok(byId.has(relId), `${id} unresolved relatedId ${relId}`);
    }
  }

  for (const medId of ['device-pulse-oximeter', 'device-mri-scanner']) {
    const rec = byId.get(medId);
    assert.equal(rec.category, 'science');
    assert.ok(rec.summaryEn.includes('Educational information only. Not medical advice, diagnosis or treatment. Consult a qualified health professional.'));
    assert.ok(rec.summary.includes('معلومات تعليمية فقط، وليست نصيحة طبية أو تشخيصًا أو علاجًا. استشر مختصًا صحيًا مؤهلًا.'));
  }

  const ox = byId.get('device-pulse-oximeter');
  assert.ok(ox.descriptionEn.includes('ISO 80601-2-61'));
  assert.ok(ox.descriptionEn.includes('skin pigmentation'));
  assert.doesNotMatch(JSON.stringify(ox), /±\s*\d+%|\d+\s*%\s*accuracy/i);

  const mri = byId.get('device-mri-scanner');
  assert.ok(mri.descriptionEn.includes('1.5T') && mri.descriptionEn.includes('3T'));
  assert.ok(mri.descriptionEn.includes('follow the facility'));

  const cnc = byId.get('device-cnc-milling-machine');
  assert.equal(cnc.category, 'industry');
  assert.ok(cnc.descriptionEn.includes('ISO 6983') && cnc.descriptionEn.includes('G-code') && cnc.descriptionEn.includes('CAD/CAM'));
  assert.doesNotMatch(JSON.stringify(cnc), /\b(3-axis|5-axis|rpm|±0\.)\b/i);

  const plc = byId.get('device-programmable-logic-controller');
  assert.equal(plc.category, 'industry');
  assert.ok(plc.descriptionEn.includes('IEC 61131-3'));
  assert.ok(plc.sources.some((s) => s.url === 'https://webstore.iec.ch/en/publication/4552'));

  // Bidirectional back-links
  const expectedBack = {
    who: ['device-pulse-oximeter', 'device-mri-scanner'],
    'who-health-literacy': ['device-pulse-oximeter'],
    'nist-smart-manufacturing': ['device-cnc-milling-machine', 'device-programmable-logic-controller'],
    'iso-9001': ['device-cnc-milling-machine', 'device-programmable-logic-controller'],
    'six-sigma': ['device-cnc-milling-machine'],
    'industrial-revolution': ['device-cnc-milling-machine', 'device-programmable-logic-controller']
  };
  for (const [targetId, links] of Object.entries(expectedBack)) {
    const t = byId.get(targetId);
    assert.ok(t, `Missing ${targetId}`);
    assert.equal(t.lastVerified, '2026-12-31');
    for (const l of links) assert.ok(t.relatedIds.includes(l), `${targetId} missing ${l}`);
  }
});

test('Batch 15C: all 14 overlays cover 620 records with pure scripts and preserved Latin acronyms', () => {
  const arabicOnlyForUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  const anyArabic = /[\u0600-\u06FF]/;

  for (const lang of OVERLAY_LANGS) {
    const byId = loadOverlay(lang);
    assert.equal(Object.keys(byId).length, 620, `${lang} count mismatch`);
    for (const id of NEW_IDS) {
      const entry = byId[id];
      assert.ok(entry && entry.title && entry.summary, `${lang} missing ${id}`);
      const txt = JSON.stringify(entry);
      if (lang === 'ur') {
        assert.doesNotMatch(txt, arabicOnlyForUrdu, `ur:${id} has Arabic-only letters`);
      } else {
        assert.doesNotMatch(txt, anyArabic, `${lang}:${id} leaks Arabic script`);
      }
    }
    assert.ok(byId['device-pulse-oximeter'].summary.includes('SpO2'));
    assert.ok(byId['device-mri-scanner'].summary.includes('1.5T') && byId['device-mri-scanner'].summary.includes('3T'));
    assert.ok(byId['device-cnc-milling-machine'].summary.includes('G-code'));
    assert.ok(byId['device-programmable-logic-controller'].summary.includes('IEC 61131-3'));
  }
});

test('Batch 15C: Ctrl+K search reaches 802 items and sitemap.xml contains 769 URLs with 2026-12-31 lastmod', () => {
  const engine = loadSearchEngine();
  assert.equal(engine.count, 802);
  assert.ok(engine.search('SpO2', { language: 'en', limit: 10 }).some((r) => r.id === 'device-pulse-oximeter'));
  assert.ok(engine.search('MRI', { language: 'en', limit: 10 }).some((r) => r.id === 'device-mri-scanner'));
  assert.ok(engine.search('G-code', { language: 'en', limit: 10 }).some((r) => r.id === 'device-cnc-milling-machine'));
  assert.ok(engine.search('PLC', { language: 'en', limit: 10 }).some((r) => r.id === 'device-programmable-logic-controller'));
  assert.ok(engine.search('MRI', { language: 'ar', limit: 10 }).some((r) => r.id === 'device-mri-scanner'));

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 769);
  for (const id of [
    ...NEW_IDS,
    'who',
    'who-health-literacy',
    'nist-smart-manufacturing',
    'iso-9001',
    'six-sigma',
    'industrial-revolution'
  ]) {
    assert.match(sm, new RegExp(`<url>\\s*<loc>[^<]*${id}[^<]*</loc>\\s*<lastmod>(?:2026-12-31|2027-01-01)</lastmod>`), `sitemap missing 2026-12-31 lastmod for ${id}`);
  }
});
