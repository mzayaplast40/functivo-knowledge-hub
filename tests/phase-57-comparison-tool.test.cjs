'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const compare = require('../src/compare.js');

const ARABIC_RE = /[\u0600-\u06FF]/;
const URDU_FORBIDDEN_RE = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
const CMP_KEY_PREFIX = 'cmp';
const EXPECTED_LOCALES = ['ar', 'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

function loadData() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/i18n.js'), 'utf8'), ctx);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/records-data.js'), 'utf8'), ctx);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/phase4-data.js'), 'utf8'), ctx);
  return {
    i18n: ctx.window.FUNCTIVO_I18N,
    records: ctx.window.FUNCTIVO_RECORDS.records,
    phase4: ctx.window.FUNCTIVO_PHASE4
  };
}

test('catalog resolves device and software counts dynamically from existing data files', () => {
  const { records, phase4 } = loadData();
  const expectedDevices = records.filter((r) => r && r.type === 'device');
  const expectedSoftware = phase4.software || [];
  const catalog = compare.resolveCatalog({ records, phase4 });

  assert.ok(expectedDevices.length >= 2, 'Dataset must contain at least 2 devices to compare');
  assert.ok(expectedSoftware.length >= 2, 'Dataset must contain at least 2 software entries to compare');
  assert.equal(catalog.counts.devices, expectedDevices.length);
  assert.equal(catalog.counts.software, expectedSoftware.length);
  assert.equal(catalog.devices.length, expectedDevices.length);
  assert.equal(catalog.software.length, expectedSoftware.length);
});

test('selection enforces min 2 to open, max 4 items, no duplicates, and no mixed types', () => {
  const { records, phase4 } = loadData();
  const catalog = compare.resolveCatalog({ records, phase4 });
  const devs = catalog.devices.slice(0, 5);
  const sw = catalog.software.slice(0, 2);
  assert.ok(devs.length >= 5, 'Need at least 5 devices to verify max-4 limit');

  let state = compare.clearSelection();
  assert.equal(compare.canOpenComparison(state), false);

  // Add 1st device — not yet enough to open comparison
  let res = compare.addToSelection(state, catalog, `device:${devs[0].id}`);
  assert.equal(res.ok, true);
  state = res.state;
  assert.equal(compare.canOpenComparison(state), false);

  // Duplicate blocked
  res = compare.addToSelection(state, catalog, `device:${devs[0].id}`);
  assert.equal(res.ok, false);
  assert.equal(res.error, 'duplicate');

  // Mixed type blocked
  res = compare.addToSelection(state, catalog, `software:${sw[0].id}`);
  assert.equal(res.ok, false);
  assert.equal(res.error, 'type_mismatch');

  // Unknown item blocked
  res = compare.addToSelection(state, catalog, 'device:does-not-exist-xyz');
  assert.equal(res.ok, false);
  assert.equal(res.error, 'not_found');

  // Add 2nd, 3rd, 4th devices
  for (let i = 1; i < 4; i += 1) {
    res = compare.addToSelection(state, catalog, `device:${devs[i].id}`);
    assert.equal(res.ok, true);
    state = res.state;
    assert.equal(compare.canOpenComparison(state), true);
  }
  assert.equal(state.ids.length, 4);

  // 5th device blocked
  res = compare.addToSelection(state, catalog, `device:${devs[4].id}`);
  assert.equal(res.ok, false);
  assert.equal(res.error, 'max');
  assert.equal(state.ids.length, 4);

  // Remove brings count to 3; clear resets type and ids
  const rem = compare.removeFromSelection(state, devs[0].id);
  assert.equal(rem.ok, true);
  assert.equal(rem.state.ids.length, 3);
  assert.equal(rem.state.type, 'device');

  const cleared = compare.clearSelection();
  assert.equal(cleared.type, null);
  assert.deepEqual(cleared.ids, []);
});

test('difference detection normalizes case, whitespace, thousands commas, and units', () => {
  assert.equal(compare.normalizeValue('  16 GB  '), compare.normalizeValue('16gb'));
  assert.equal(compare.normalizeValue('120 Hz'), compare.normalizeValue('120hz'));
  assert.equal(compare.normalizeValue('3024 × 1964'), compare.normalizeValue('3024 x 1964'));
  assert.equal(compare.normalizeValue('1,024 MB'), compare.normalizeValue('1024MB'));

  const syntheticDevices = [
    {
      id: 'dev-a',
      titleEn: 'Alpha Device',
      lastVerified: '2026-12-30',
      sources: [{ title: 'Spec A' }],
      fields: [
        { labelEn: 'Manufacturer', valueEn: 'Acme Corp' },
        { labelEn: 'Memory', valueEn: '16 GB' },
        { labelEn: 'Display', valueEn: '14.2 inch OLED' },
        { labelEn: 'Ports', valueEn: '2x USB-C' }
      ]
    },
    {
      id: 'dev-b',
      titleEn: 'Beta Device',
      lastVerified: '2026-12-30',
      sources: [{ title: 'Spec B' }],
      fields: [
        { labelEn: 'Manufacturer', valueEn: '  acme corp ' },
        { labelEn: 'Memory', valueEn: '16GB' },
        { labelEn: 'Display', valueEn: '15.6 inch IPS' },
        { labelEn: 'Weight', valueEn: '' }
      ]
    }
  ];

  const t = (key) => ({
    cmpNotVerified: 'Not verified / N/A',
    cmpGroupGeneral: 'Overview',
    cmpGroupSpecs: 'Specs',
    cmpGroupConnectivity: 'Connectivity',
    cmpGroupVerification: 'Verification'
  })[key] || key;

  const model = compare.buildComparisonModel(syntheticDevices, 'device', 'en', t);
  const rowsByKey = new Map();
  for (const g of model.groups) {
    for (const r of g.rows) rowsByKey.set(r.key, r);
  }

  // Equal rows (case/unit normalized) are NOT flagged as differing
  assert.equal(rowsByKey.get('manufacturer').differs, false);
  assert.equal(rowsByKey.get('memory').differs, false);

  // Differing value IS flagged
  assert.equal(rowsByKey.get('display').differs, true);

  // Present vs missing IS flagged and missing displays localized placeholder
  assert.equal(rowsByKey.get('ports').differs, true);
  assert.equal(rowsByKey.get('ports').values[1].missing, true);
  assert.equal(rowsByKey.get('ports').values[1].display, 'Not verified / N/A');

  // All-missing row is NOT flagged as differing and shows placeholder for both
  assert.equal(rowsByKey.get('weight').allMissing, true);
  assert.equal(rowsByKey.get('weight').differs, false);
  assert.equal(rowsByKey.get('weight').values[0].display, 'Not verified / N/A');
  assert.equal(rowsByKey.get('weight').values[1].display, 'Not verified / N/A');

  // Never invents price or rating rows
  assert.equal(rowsByKey.has('price'), false);
  assert.equal(rowsByKey.has('rating'), false);
});

test('real device and software comparison models never invent missing fields', () => {
  const { records, phase4, i18n } = loadData();
  const catalog = compare.resolveCatalog({ records, phase4 });
  const tAr = (k) => i18n.ar[k];
  const tEn = (k) => i18n.en[k];

  const devModel = compare.buildComparisonModel(catalog.devices.slice(0, 3), 'device', 'ar', tAr);
  assert.equal(devModel.items.length, 3);
  assert.ok(devModel.rowCount > 0);
  for (const g of devModel.groups) {
    for (const r of g.rows) {
      assert.equal(r.values.length, 3);
      for (const v of r.values) {
        if (v.missing) assert.equal(v.display, i18n.ar.cmpNotVerified);
      }
      assert.equal(/price|rating/i.test(r.key), false, `Must not invent ${r.key}`);
    }
  }

  const swModel = compare.buildComparisonModel(catalog.software.slice(0, 3), 'software', 'en', tEn);
  assert.equal(swModel.items.length, 3);
  assert.ok(swModel.rowCount > 0);
  for (const g of swModel.groups) {
    for (const r of g.rows) {
      assert.equal(r.values.length, 3);
      for (const v of r.values) {
        if (v.missing) assert.equal(v.display, i18n.en.cmpNotVerified);
      }
    }
  }
});

test('URL and hash compare parameter parser ignores invalid, unknown, duplicate, mixed-type, and 5th+ IDs', () => {
  const { records, phase4 } = loadData();
  const catalog = compare.resolveCatalog({ records, phase4 });
  const devs = catalog.devices.slice(0, 5);
  const sw = catalog.software[0];

  const query = `?lang=en&compare=${devs[0].id},UNKNOWN_ID,${devs[0].id},${sw.id},bad<script>,${devs[1].id},${devs[2].id},${devs[3].id},${devs[4].id}`;
  const parsed = compare.parseCompareParam(query, catalog);
  assert.equal(parsed.type, 'device');
  assert.deepEqual(parsed.ids, [devs[0].id, devs[1].id, devs[2].id, devs[3].id]);
  assert.equal(parsed.ignoredCount, 5);

  const hashParsed = compare.parseCompareParam(`#compare=${sw.id},${catalog.software[1].id}`, catalog);
  assert.equal(hashParsed.type, 'software');
  assert.deepEqual(hashParsed.ids, [sw.id, catalog.software[1].id]);
  assert.equal(hashParsed.ignoredCount, 0);

  const emptyParsed = compare.parseCompareParam('?compare=nope,still-nope', catalog);
  assert.equal(emptyParsed.type, null);
  assert.deepEqual(emptyParsed.ids, []);
  assert.equal(emptyParsed.ignoredCount, 2);

  assert.equal(compare.serializeCompareParam([devs[0].id, devs[1].id]), `${devs[0].id},${devs[1].id}`);
});

test('all 16 locales have identical non-empty cmp* keys with strict RTL script purity', () => {
  const { i18n } = loadData();
  const locales = Object.keys(i18n);
  assert.equal(locales.length, 16);
  for (const code of EXPECTED_LOCALES) {
    assert.ok(i18n[code], `Missing locale ${code}`);
  }

  const cmpKeys = Object.keys(i18n.ar).filter((k) => k.startsWith(CMP_KEY_PREFIX)).sort();
  assert.equal(cmpKeys.length, 32);

  for (const code of EXPECTED_LOCALES) {
    const dict = i18n[code];
    const localCmpKeys = Object.keys(dict).filter((k) => k.startsWith(CMP_KEY_PREFIX)).sort();
    assert.deepEqual(localCmpKeys, cmpKeys, `${code} cmp* key set mismatch`);

    for (const key of cmpKeys) {
      const val = String(dict[key] || '').trim();
      assert.ok(val.length > 0, `${code}.${key} must not be empty`);
      if (code === 'ur') {
        assert.doesNotMatch(val, URDU_FORBIDDEN_RE, `ur.${key} contains Arabic-only letters: ${val}`);
      } else if (code !== 'ar') {
        assert.doesNotMatch(val, ARABIC_RE, `${code}.${key} contains Arabic characters: ${val}`);
      }
    }
  }
});

test('compare.css is strictly scoped (.cmp-*) with RTL logical properties and pages wire assets safely', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src/compare.css'), 'utf8');
  assert.match(css, /\.cmp-bar\b/);
  assert.match(css, /\.cmp-drawer\b/);
  assert.match(css, /\.cmp-attr-col\s*\{[^}]*inset-inline-start:\s*0/);
  assert.match(css, /text-align:\s*start/);
  assert.match(css, /repeating-linear-gradient/, 'Differing rows must use a visual pattern, not color alone');
  assert.doesNotMatch(css, /\b(left|right)\s*:/i, 'compare.css should use logical inline properties for RTL support');

  const pages = ['catalog.html', 'record.html', 'software.html', 'devices.html', 'category.html', 'search.html', 'saved.html'];
  for (const page of pages) {
    const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
    assert.match(html, /href="src\/compare\.css(\?v=[^"]+)?"/, `${page} missing compare.css`);
    assert.match(html, /src="src\/compare\.js(\?v=[^"]+)?"/, `${page} missing compare.js`);
  }

  const pagesJs = fs.readFileSync(path.join(ROOT, 'src/pages.js'), 'utf8');
  assert.match(pagesJs, /data-cmp-toggle=/);
  const phase4Js = fs.readFileSync(path.join(ROOT, 'src/phase4.js'), 'utf8');
  assert.match(phase4Js, /data-cmp-toggle="software:/);
});
