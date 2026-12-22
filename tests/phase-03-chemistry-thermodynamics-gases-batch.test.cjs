const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const payload = require('./helpers/records-data.cjs').loadPrivateRecords(root);
const records = payload.records;
const byId = new Map(records.map(record => [record.id, record]));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'PHASE-03-CHEMISTRY-THERMODYNAMICS-GASES-MANIFEST.json'), 'utf8'));
const backupPath = path.join(root, 'server/private/backups/records-data-pre-phase-03-chemistry-thermodynamics-gases-20261217.json');
const snapshotPath = path.join(root, 'server/private/snapshots/records-data-after-phase-03-chemistry-thermodynamics-gases-20261217.json');
const backupBytes = fs.readFileSync(backupPath);
const snapshotBytes = fs.readFileSync(snapshotPath);
const backup = JSON.parse(backupBytes.toString('utf8'));
const snapshot = JSON.parse(snapshotBytes.toString('utf8'));
const publicSource = fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8');
const context = { window: {} };
vm.runInNewContext(publicSource, context);
const publicRecords = context.window.FUNCTIVO_RECORDS.records;
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const normalize = value => String(value).normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase('en').replace(/[أإآ]/gu, 'ا').replace(/ى/gu, 'ي').replace(/ة/gu, 'ه').replace(/[^\p{L}\p{N}]+/gu, '');
const textOf = record => record.sections.map(section => `${section.body} ${section.bodyEn}`).join(' ');

const expectedIds = [
  'thermodynamic-system', 'thermodynamic-surroundings', 'thermodynamic-boundary', 'thermodynamic-universe',
  'state-function', 'path-function', 'thermodynamic-equilibrium', 'internal-energy-thermodynamics',
  'heat-thermodynamics', 'first-law-of-thermodynamics', 'pressure-volume-work', 'enthalpy', 'entropy',
  'second-law-of-thermodynamics', 'third-law-of-thermodynamics', 'gibbs-free-energy', 'thermodynamic-spontaneity',
  'heat-capacity', 'specific-heat-capacity', 'molar-heat-capacity', 'calorimetry', 'bomb-calorimeter',
  'reaction-enthalpy', 'standard-enthalpy-of-formation', 'hess-law', 'enthalpy-of-combustion',
  'phase-transition-enthalpy', 'ideal-gas', 'ideal-gas-law', 'molar-gas-constant', 'boyles-law', 'charles-law',
  'gay-lussacs-law', 'avogadros-gas-law', 'combined-gas-law', 'daltons-law-of-partial-pressures',
  'partial-pressure', 'real-gas', 'compressibility-factor', 'van-der-waals-equation', 'standard-state-chemistry',
  'standard-pressure-chemistry', 'standard-temperature-and-pressure', 'standard-molar-volume'
];

assert.equal(manifest.batch, 'phase-03-chemistry-thermodynamics-gases');
assert.equal(manifest.verifiedAt, '2026-12-17');
assert.equal(manifest.baselineRecords, 309);
assert.equal(manifest.baselineDefinitions, 296);
assert.equal(manifest.addedRecords, 44);
assert.equal(manifest.totalRecords, 353);
assert.equal(manifest.addedDefinitions, 44);
assert.equal(manifest.totalDefinitions, 340);
assert.equal(manifest.newIds.length, 44);
assert.deepEqual([...manifest.newIds].sort(), [...expectedIds].sort());
assert.equal(backup.records.length, 309, 'rollback file preserves the exact pre-batch data');
assert.equal(sha256(backupBytes), manifest.recordDataBackupSha256, 'pre-batch backup SHA-256 matches');
assert.equal(snapshot.records.length, 353, 'historical snapshot preserves the cumulative dataset immediately after the thermodynamics batch');
assert.equal(sha256(snapshotBytes), manifest.recordDataSnapshotSha256, 'after-batch snapshot SHA-256 matches');
assert.ok(records.length >= snapshot.records.length, 'later Phase 03 batches may extend the current cumulative dataset');
assert.ok(records.length >= snapshot.records.length, 'later Phase 03 batches may extend the current cumulative dataset');
assert.ok(records.filter(record => record.type === 'definition').length >= snapshot.records.filter(record => record.type === 'definition').length, 'later batches may add definitions');
for (const historicalRecord of snapshot.records) {
  assert.deepEqual((({ slug, contentStatus, ...value }) => value)(byId.get(historicalRecord.id)), (({ slug, contentStatus, ...value }) => value)(historicalRecord), `historical record content remains unchanged apart from the owner publication/slug overlay: ${historicalRecord.id}`);
}
assert.equal(new Set(records.map(record => record.id)).size, records.length, 'all record IDs are unique');
assert.equal(expectedIds.filter(id => byId.has(id)).length, 44);
assert.equal(expectedIds.filter(id => backup.records.some(record => record.id === id)).length, 0, 'new IDs do not occur in rollback data');
assert.equal(records.filter(record => record.contentStatus === 'Published').length, 480, 'no draft is published');
assert.equal(manifest.publishedBefore, 0);
assert.equal(manifest.publishedAfter, 0);
assert.equal(manifest.newStatuses['In Review'], 44);
assert.equal(manifest.examplesRefined, 44);
assert.equal(manifest.uniqueOutgoingRelationshipEdges, 185);
assert.equal(manifest.uniqueIntraBatchRelationshipPairs, 117);
assert.equal(manifest.uniqueSourceUrls, 26);
assert.equal(new Set(manifest.sources).size, 26);
assert.equal(expectedIds.filter(id => publicRecords.some(record => record.id === id)).length, expectedIds.length, 'published definitions are present in public projection');
assert.equal(publicRecords.length, 480, 'all owner-published records are present in the public projection');
assert.match(fs.readFileSync(path.join(root, 'server/knowledge-base.mjs'), 'utf8'), /record\?\.contentStatus !== 'Published'/, 'local RAG excludes records that are not explicitly Published');

for (const id of expectedIds) {
  const record = byId.get(id);
  assert.equal(record.type, 'definition', `${id} is a Definition record`);
  assert.equal(record.category, 'science');
  assert.equal(record.contentStatus, 'Published');
  assert.equal(record.lastVerified, '2026-12-17');
  assert.equal(record.lastReviewedAt, null);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph', 'abstract terms do not receive fake photographs');
  assert.equal(record.image, undefined);
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 135 && record.descriptionEn.length >= 135, `${id} has substantive bilingual descriptions`);
  assert.ok(Array.isArray(record.aliases) && Array.isArray(record.aliasesEn));
  assert.ok(record.fields.length >= 3, `${id} has specialized fields`);
  assert.equal(record.sections.length, 4);
  assert.ok(record.sources.length >= 2, `${id} has at least two references`);

  const sourceIds = new Set(record.sources.map(source => source.id));
  assert.equal(sourceIds.size, record.sources.length, `${id} has unique source IDs`);
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher && source.usedFor && source.usedForEn);
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.verifiedAt, '2026-12-17');
    assert.ok(source.reuseNote && source.reuseNoteAr && source.license);
    if (source.publisher === 'IUPAC') {
      assert.equal(source.status, 'terminology-reference-citation-only');
      assert.match(source.license, /CC BY-SA 4\.0/);
      assert.match(source.reuseNote, /no definition text, image, diagram/i);
    } else {
      assert.ok(['NASA Glenn Research Center', 'NIST', 'BIPM'].includes(source.publisher), `${id} has an approved technical source publisher`);
      assert.equal(source.status, 'official-reference');
    }
  }
  for (const section of record.sections) {
    assert.ok(section.body.length >= 135 && section.bodyEn.length >= 135, `${id}/${section.title} is substantive in both languages`);
    assert.ok(Array.isArray(section.sourceIds) && section.sourceIds.length >= 2);
    assert.ok(section.sourceIds.every(sourceId => sourceIds.has(sourceId)), `${id}/${section.title} only cites this record's sources`);
  }
  const example = record.sections[2];
  assert.equal(example.exampleKind, 'worked-or-contextual-example');
  assert.ok(!example.body.includes('يُستخدم هذا المفهوم عمليًا عند تحليل مسألة تتضمن'));
  assert.ok(!example.bodyEn.includes('This concept is used in practice when analyzing a problem involving'));
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length, `${id} has no duplicated relations`);
  assert.ok(record.relatedIds.every(relatedId => byId.has(relatedId)), `${id} has no dangling relations`);
  assert.ok(record.primaryUrl && record.sources.some(source => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
}

// Detect duplicate names and aliases introduced by this batch across the whole private corpus.
const names = new Map();
for (const record of records) {
  for (const value of [record.title, record.titleEn, ...(record.aliases || []), ...(record.aliasesEn || [])].filter(Boolean)) {
    const key = normalize(value);
    if (!names.has(key)) names.set(key, []);
    names.get(key).push(record.id);
  }
}
for (const id of expectedIds) {
  const record = byId.get(id);
  for (const value of [record.title, record.titleEn, ...record.aliases, ...record.aliasesEn]) {
    assert.deepEqual([...new Set(names.get(normalize(value)))], [id], `normalized name or alias is unique: ${id}/${value}`);
  }
}

// Scientific conventions and calculation guards.
assert.match(textOf(byId.get('internal-energy-thermodynamics')), /ΔU\s*=\s*q\s*\+\s*w/);
assert.match(textOf(byId.get('internal-energy-thermodynamics')), /w موجبًا عندما يُبذل الشغل على النظام|work is positive when done on the system/i);
assert.match(textOf(byId.get('pressure-volume-work')), /w\s*=\s*−p_ext\s*ΔV/);
assert.match(textOf(byId.get('pressure-volume-work')), /1 kPa·L.*1 J/);
assert.ok(byId.get('enthalpy').fields.some(field => field.value === 'H = U + pV')); 
assert.ok(byId.get('gibbs-free-energy').fields.some(field => field.value === 'G = H − TS')); 
assert.match(textOf(byId.get('gibbs-free-energy')), /ΔG\s*<\s*0/);
assert.match(textOf(byId.get('molar-gas-constant')), /8\.314462618/);
assert.ok(byId.get('molar-gas-constant').sources.some(source => source.publisher === 'NIST' && /CODATA/i.test(source.usedForEn)));
assert.ok(byId.get('ideal-gas-law').fields.some(field => field.value === 'pV = nRT')); 
assert.match(textOf(byId.get('standard-temperature-and-pressure')), /273\.15 K/);
assert.match(textOf(byId.get('standard-temperature-and-pressure')), /100 kPa.*1 bar/);
assert.match(textOf(byId.get('standard-temperature-and-pressure')), /101\.325 kPa/);
assert.match(textOf(byId.get('standard-pressure-chemistry')), /100 kPa.*1 bar/);
assert.match(textOf(byId.get('standard-pressure-chemistry')), /101\.325 kPa/);
assert.match(textOf(byId.get('standard-molar-volume')), /22\.711 L mol⁻¹/);
assert.match(textOf(byId.get('standard-molar-volume')), /22\.414 L mol⁻¹/);
assert.match(textOf(byId.get('partial-pressure')), /p_i\s*=\s*x_i p_total/);
assert.ok(byId.get('compressibility-factor').fields.some(field => field.value === 'Z = pV_m/(RT)')); 
assert.ok(byId.get('van-der-waals-equation').fields.some(field => field.value.includes('a n²/V²'))); 
assert.ok(byId.get('van-der-waals-equation').fields.some(field => field.value.includes('V−nb'))); 
assert.ok(byId.get('standard-enthalpy-of-formation').fields.some(field => /Δ_fH°.*0/.test(field.value))); 
assert.match(textOf(byId.get('standard-state-chemistry')), /does not impose one universal temperature|لا يفرض درجة حرارة واحدة/i);

console.log('PASS: Phase 03 chemistry thermodynamics and gas laws — 44 bilingual records, examples, sources, relations, formulas and publication isolation validated.');
