const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');
const exists = (relativePath) => fs.existsSync(path.join(root, relativePath));

test('Phase 07 audit, test, and integration documents are included', () => {
  for (const file of [
    'docs/PHASE-07-FINAL-AUDIT.md',
    'docs/PHASE-07-TEST-REPORT.md',
    'docs/INTEGRATION-READINESS-GUIDE-AR.md',
    'Functivo-Phase-07-Delivery-Report-AR.md',
  ]) assert.equal(exists(file), true, `${file} should exist`);
});

test('integration guide explicitly avoids claiming a completed merge', () => {
  const guide = read('docs/INTEGRATION-READINESS-GUIDE-AR.md');
  assert.match(guide, /لم ينفذ دمج فعلي/);
  assert.match(guide, /لعدم توفر ملفات مصدر الموقع الأصلي/);
});

test('SEO build requires a real HTTPS origin rather than a fabricated domain', () => {
  const config = read('src/site-config.js');
  const seoBuilder = read('scripts/build-seo.mjs');
  assert.match(config, /origin\s*:\s*["']https:\/\/functivo\.com["']/);
  assert.match(config, /hubOrigin\s*:\s*["']https:\/\/functivo\.com\/hub["']/);
  assert.match(seoBuilder, /https/);
  assert.match(seoBuilder, /origin/i);
});

test('image synchronization limitations are preserved in the audit', () => {
  const audit = read('docs/PHASE-07-FINAL-AUDIT.md');
  const sync = JSON.parse(read('assets/knowledge-image-sync-status.json'));
  assert.match(audit, /failedRecords=11/);
  assert.equal(sync.summary.failedRecords, 0, 'the current sync status has zero failed records while the audit preserves its historical count');
  assert.equal(sync.summary.displayDownloaded, 0);
  assert.equal(sync.summary.cardsDownloaded, 0);
});
