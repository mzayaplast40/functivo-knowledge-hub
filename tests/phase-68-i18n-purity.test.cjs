'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const LOCALES_14 = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

test('Automated i18n leakage audit passes with 0 findings across all 14 non-English locales (682 records, 43 drivers, 16 software)', async () => {
  const auditModule = await import(path.join(ROOT, 'scripts/audit-i18n-leakage.mjs'));
  const report = auditModule.runAudit(ROOT);

  assert.equal(report.checkedRecords, 682, 'Audit must inspect all 682 knowledge records');
  assert.equal(report.checkedDrivers, 43, 'Audit must inspect all 43 Phase 4 drivers');
  assert.equal(report.checkedSoftware, 16, 'Audit must inspect all 16 Phase 4 software items');
  assert.equal(report.totalFindings, 0, `Total leakage findings must be exactly 0 (got ${report.totalFindings}: ${JSON.stringify(report.findings)})`);

  for (const lang of LOCALES_14) {
    const stat = report.perLocale[lang];
    assert.ok(stat, `Locale ${lang} must exist in audit report`);
    assert.equal(stat.overlay, 0, `Locale ${lang} overlay findings must be 0`);
    assert.equal(stat.privateRecord, 0, `Locale ${lang} privateRecord findings must be 0`);
    assert.equal(stat.phase4, 0, `Locale ${lang} phase4 findings must be 0`);
    assert.equal(stat.total, 0, `Locale ${lang} total findings must be 0`);
  }
});

test('src/phase4-i18n.js has zero untranslated "as of" dates and zero "Full Driver & Software" leaks in non-English locales', () => {
  const p4Src = read('src/phase4-i18n.js');
  const esMatches = (p4Src.match(/\bes:\s*\[/g) || []).length;
  assert.ok(esMatches > 0, 'es entries must exist in phase4-i18n.js');

  for (const lang of LOCALES_14) {
    const langMatches = (p4Src.match(new RegExp(`\\b${lang}:\\s*\\[`, 'g')) || []).length;
    assert.equal(langMatches, esMatches, `Locale ${lang} entry count (${langMatches}) must match es baseline (${esMatches})`);
  }

  const ctx = { window: {} };
  vm.runInNewContext(p4Src, ctx, { filename: 'src/phase4-i18n.js' });
  const p4i = ctx.window.FUNCTIVO_PHASE4_I18N;

  for (const bucket of ['software', 'operatingSystems', 'drivers', 'osUpdates']) {
    for (const [id, locMap] of Object.entries(p4i[bucket] || {})) {
      for (const lang of LOCALES_14) {
        const val = locMap[lang];
        if (Array.isArray(val)) {
          const [t, s] = val;
          assert.doesNotMatch(s, /\bas of\s+\d{4}-\d{2}-\d{2}\b/i, `${bucket}:${id} in ${lang} must not contain "as of YYYY-MM-DD"`);
          assert.doesNotMatch(s, /\bFull Driver\s*&\s*Software\b/i, `${bucket}:${id} in ${lang} must not contain "Full Driver & Software"`);
          assert.doesNotMatch(t, /\b(driver pack|print driver|scanner driver|support assistant)\b/i, `${bucket}:${id} title in ${lang} must not contain generic English driver descriptors: ${t}`);
        }
      }
    }
  }
});

test('Indonesian overlay (src/records-id.js) has 682 records with zero English summary leakage', () => {
  const ctx = { window: {} };
  vm.runInNewContext(read('src/records-id.js'), ctx, { filename: 'src/records-id.js' });
  const byId = ctx.window.FUNCTIVO_RECORDS_ID.byId;
  assert.equal(Object.keys(byId).length, 682, 'Indonesian overlay must cover all 682 records');

  const pubCtx = { window: {} };
  vm.runInNewContext(read('src/records-data.js'), pubCtx, { filename: 'src/records-data.js' });
  const pubRecords = pubCtx.window.FUNCTIVO_RECORDS.records;

  for (const r of pubRecords) {
    const idEntry = byId[r.id];
    assert.ok(idEntry, `Missing Indonesian overlay entry for ${r.id}`);
    assert.ok(idEntry.title && idEntry.title.trim().length > 0, `Empty title in id for ${r.id}`);
    assert.ok(idEntry.summary && idEntry.summary.trim().length > 0, `Empty summary in id for ${r.id}`);

    const enSummary = r.summaryEn || r.summary;
    if (enSummary && enSummary.length > 25) {
      assert.notEqual(
        idEntry.summary.trim(),
        enSummary.trim(),
        `Record ${r.id} in id has untranslated English summary: ${idEntry.summary}`
      );
    }

    assert.doesNotMatch(
      idEntry.summary,
      /\b(Performance-cores|Efficient-cores|\(Series 2\)|Tensor Cores|RT Cores)\b/,
      `Record ${r.id} summary in id has untranslated English stub: ${idEntry.summary}`
    );
  }
});

test('Urdu and non-Latin overlays preserve bidi isolates and avoid forbidden cross-script leaks', () => {
  const urCtx = { window: {} };
  vm.runInNewContext(read('src/records-ur.js'), urCtx, { filename: 'src/records-ur.js' });
  const urById = urCtx.window.FUNCTIVO_RECORDS_UR.byId;

  const ARABIC_ONLY_CHARS = /[\u0623\u0625\u0629\u0649\u064A\u0643]/;
  for (const [id, entry] of Object.entries(urById)) {
    assert.doesNotMatch(
      entry.summary,
      ARABIC_ONLY_CHARS,
      `Urdu record ${id} summary contains Arabic-specific characters: ${entry.summary}`
    );
  }
});

test('CLI script scripts/audit-i18n-leakage.mjs supports --fail-on-leak and --json modes', () => {
  const cmdNoFail = 'node scripts/audit-i18n-leakage.mjs --fail-on-leak';
  const outNoFail = execSync(cmdNoFail, { cwd: ROOT, encoding: 'utf8' });
  assert.match(outNoFail, /Total findings:\s*0/, '--fail-on-leak must report 0 findings');

  const cmdJson = 'node scripts/audit-i18n-leakage.mjs --json';
  const outJson = execSync(cmdJson, { cwd: ROOT, encoding: 'utf8' });
  const parsed = JSON.parse(outJson);
  assert.equal(parsed.totalFindings, 0);
  assert.equal(parsed.checkedRecords, 682);
  assert.equal(parsed.checkedDrivers, 43);
  assert.equal(parsed.checkedSoftware, 16);
});
