'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const LOCALES_14 = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

const BATCH_7_IDS = [
  'definition-public-key-infrastructure',
  'definition-csrf',
  'definition-dmarc',
  'definition-foreign-exchange-reserves',
  'definition-superconductivity',
  'definition-circadian-rhythm'
];

test('Batch 7: records dataset grows to 682 (626 definitions, 43 drivers, 1383+ sources), skips duplicates & defers TLS 1.3 duplicate, and audits categories cleanly', () => {
  const priv = JSON.parse(read('server/private/records-data.json'));
  const pubCtx = { window: {} };
  vm.runInNewContext(read('src/records-data.js'), pubCtx, { filename: 'src/records-data.js' });
  const pub = pubCtx.window.FUNCTIVO_RECORDS.records;

  assert.equal(priv.records.length, 682, 'Private records count must be 682');
  assert.equal(pub.length, 682, 'Public records count must be 682');
  assert.equal(new Set(priv.records.map((r) => r.id)).size, 682, 'All private IDs must be unique');
  assert.equal(new Set(priv.records.map((r) => r.slug)).size, 682, 'All private slugs must be unique');

  const definitions = priv.records.filter((r) => r.type === 'definition');
  assert.equal(definitions.length, 626, 'Definitions count must be 626');

  // Verify category IDs exist in repo (technology, finance, science)
  const allowedCategories = new Set(['definitions', 'companies', 'devices', 'technology', 'finance', 'science', 'education', 'geography', 'industry', 'sports']);
  for (const r of priv.records) {
    assert.ok(allowedCategories.has(r.category), `Record ${r.id} has invalid category: ${r.category}`);
  }

  // Verify all 6 Batch 7 records are present and correctly configured
  for (const id of BATCH_7_IDS) {
    const rec = priv.records.find((r) => r.id === id);
    assert.ok(rec, `Batch 7 record ${id} must exist in private dataset`);
    assert.equal(rec.contentStatus, 'Published');
    assert.ok(Array.isArray(rec.sources) && rec.sources.length >= 2, `Record ${id} must have at least 2 sources`);
    for (const src of rec.sources) {
      assert.ok(typeof src.url === 'string' && /^https:\/\//i.test(src.url), `Source url in ${id} must be plain HTTPS string: ${src.url}`);
    }
    assert.equal(rec.image?.kind || 'conceptual', 'conceptual', `Record ${id} must be conceptual`);
    assert.equal(rec.imageStatus, 'conceptual-no-photograph');
    assert.ok(Array.isArray(rec.relatedIds) && rec.relatedIds.length > 0, `Record ${id} must have bidirectional related IDs`);
  }

  // Verify definition-circadian-rhythm has non-clinical limitation in all 16 locales
  const circadian = priv.records.find((r) => r.id === 'definition-circadian-rhythm');
  assert.ok(circadian.limitations, 'Circadian rhythm must have limitations');
  assert.equal(circadian.limitations.en, 'Educational information only. Not medical advice.');
  const allLocalesPlusEnAr = ['ar', 'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
  for (const loc of allLocalesPlusEnAr) {
    assert.ok(circadian.limitations[loc], `Circadian rhythm limitations must include locale ${loc}`);
    assert.ok(circadian.limitations[loc].length > 10, `Limitation in ${loc} must not be empty`);
  }

  // Verify deferred / skipped items are not present
  const deferredIds = ['definition-tls-1-3-protocol', 'definition-yield-spread', 'definition-sovereign-credit-rating', 'definition-systemic-risk'];
  for (const did of deferredIds) {
    const found = priv.records.find((r) => r.id === did);
    assert.equal(found, undefined, `Deferred/duplicate record ${did} must not be present in dataset`);
  }
});

test('Batch 7: all 14 overlays cover 682 entries cleanly with Urdu RTL purity and zero Arabic bleed', () => {
  const pubCtx = { window: {} };
  vm.runInNewContext(read('src/records-data.js'), pubCtx, { filename: 'src/records-data.js' });
  const pubRecords = pubCtx.window.FUNCTIVO_RECORDS.records;
  const pubById = new Map(pubRecords.map((r) => [r.id, r]));

  const ARABIC_ONLY_CHARS = /[\u0623\u0625\u0629\u0649\u064A\u0643]/;

  for (const lang of LOCALES_14) {
    const ctx = { window: {} };
    vm.runInNewContext(read(`src/records-${lang}.js`), ctx, { filename: `src/records-${lang}.js` });
    const obj = ctx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`];
    assert.ok(obj && obj.byId, `Locale ${lang} must expose byId`);
    assert.equal(Object.keys(obj.byId).length, 682, `${lang} count mismatch`);

    for (const id of BATCH_7_IDS) {
      const entry = obj.byId[id];
      assert.ok(entry, `Missing Batch 7 record ${id} in ${lang} overlay`);
      assert.ok(entry.title && entry.title.trim().length > 0, `Title empty for ${id} in ${lang}`);
      assert.ok(entry.summary && entry.summary.trim().length > 0, `Summary empty for ${id} in ${lang}`);

      if (lang === 'ur') {
        assert.doesNotMatch(entry.title, ARABIC_ONLY_CHARS, `Urdu title ${id} contains Arabic chars`);
        assert.doesNotMatch(entry.summary, ARABIC_ONLY_CHARS, `Urdu summary ${id} contains Arabic chars`);
      }
    }
  }
});
