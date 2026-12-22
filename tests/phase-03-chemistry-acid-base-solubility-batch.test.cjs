const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const { records } = require('./helpers/records-data.cjs').loadPrivateRecords(root);
const byId = new Map(records.map(record => [record.id, record]));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'PHASE-03-CHEMISTRY-ACID-BASE-SOLUBILITY-MANIFEST.json'), 'utf8'));
const baselinePath = path.join(root, manifest.backup);
const snapshotPath = path.join(root, manifest.snapshotAfter);
const baselineBytes = fs.readFileSync(baselinePath);
const snapshotBytes = fs.readFileSync(snapshotPath);
const baseline = JSON.parse(baselineBytes.toString('utf8'));
const snapshot = JSON.parse(snapshotBytes.toString('utf8'));
const publicProjection = fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8');

const expectedIds = [
  'conjugate-acid-base-pair', 'amphiprotic-species', 'monoprotic-acid', 'diprotic-acid',
  'triprotic-acid', 'polyprotic-acid', 'polyprotic-base', 'acid-dissociation-constant',
  'base-ionization-constant', 'pKa', 'pKb', 'water-ion-product', 'pOH',
  'neutral-aqueous-solution', 'strong-acid', 'weak-acid', 'strong-base', 'weak-base',
  'buffer-solution', 'buffer-capacity', 'buffer-range', 'henderson-hasselbalch-equation',
  'acid-base-titration', 'titration-curve', 'equivalence-point', 'titration-endpoint',
  'acid-base-indicator', 'neutralization-reaction', 'salt-hydrolysis',
  'solubility-product-constant', 'molar-solubility', 'saturated-solution',
  'supersaturated-solution', 'solubility-reaction-quotient',
  'common-ion-effect-on-solubility', 'selective-precipitation',
  'pH-dependent-solubility', 'precipitation-prediction'
];
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const normalize = value => String(value).normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase('en').replace(/[أإآ]/gu, 'ا').replace(/ى/gu, 'ي').replace(/ة/gu, 'ه').replace(/[^\p{L}\p{N}]+/gu, '');
const body = record => record.sections.map(section => `${section.body} ${section.bodyEn}`).join(' ');

assert.equal(manifest.batch, 'phase-03-chemistry-acid-base-solubility');
assert.equal(manifest.verifiedAt, '2026-12-17');
assert.equal(manifest.baselineRecords, 271);
assert.equal(manifest.addedRecords, 38);
assert.equal(manifest.totalRecords, 309);
assert.equal(manifest.baselineDefinitions, 258);
assert.equal(manifest.addedDefinitions, 38);
assert.equal(manifest.totalDefinitions, 296);
assert.equal(manifest.newIds.length, 38);
assert.deepEqual([...manifest.newIds].sort(), [...expectedIds].sort());
assert.equal(baseline.records.length, 271, 'pre-batch backup preserves all prior records');
assert.equal(sha256(baselineBytes), manifest.backupSha256, 'backup checksum matches manifest');
assert.equal(snapshot.records.length, 309, 'post-batch snapshot records this checkpoint');
assert.equal(sha256(snapshotBytes), manifest.snapshotAfterSha256, 'snapshot checksum matches manifest');
assert.equal(sha256(snapshotBytes), manifest.datasetSha256, 'snapshot and dataset hashes agree');
assert.ok(records.length >= manifest.totalRecords, 'batch remains in source after additive future work');
assert.equal(new Set(records.map(record => record.id)).size, records.length, 'all record IDs remain unique');
assert.equal(expectedIds.filter(id => byId.has(id)).length, expectedIds.length, 'every batch ID is present');
assert.equal(expectedIds.filter(id => baseline.records.some(record => record.id === id)).length, 0, 'no batch ID existed in backup');
assert.equal(records.filter(record => record.contentStatus === 'Published').length, 480, 'no private draft was published');
assert.equal(manifest.publishedRecordsBefore, 0);
assert.equal(manifest.publishedRecords, 0);
assert.equal(manifest.newRecordsStatus['In Review'], 38);
assert.equal(manifest.checks.standardConcentrationExplicitForKaKb, true);
assert.equal(expectedIds.filter(id => publicProjection.includes(id)).length, 0, 'new drafts are absent from the public projection');

const declaredSourceIds = new Set(manifest.sources.map(url => url));
assert.ok(declaredSourceIds.size >= 8, 'the batch has a cross-checkable source set');

for (const id of expectedIds) {
  const record = byId.get(id);
  assert.equal(record.type, 'definition', `${id} is a definition`);
  assert.equal(record.category, 'science');
  assert.equal(record.contentStatus, 'Published', `${id} remains editorially private`);
  assert.equal(record.lastVerified, '2026-12-17');
  assert.equal(record.lastReviewedAt, null);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph');
  assert.equal(record.image, undefined);
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 85 && record.descriptionEn.length >= 85);
  assert.ok(Array.isArray(record.aliases) && Array.isArray(record.aliasesEn));
  assert.ok(record.fields.length >= 3, `${id} contains structured fields`);
  assert.equal(record.sections.length, 4);
  assert.ok(record.sources.length >= 2);
  const sourceIds = new Set(record.sources.map(source => source.id));
  assert.equal(sourceIds.size, record.sources.length, `${id} has unique source IDs`);
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher && source.usedFor && source.usedForEn);
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.verifiedAt, '2026-12-17');
    assert.ok(source.reuseNote && source.reuseNoteAr && source.license);
  }
  for (const section of record.sections) {
    assert.ok(section.body.length >= 85 && section.bodyEn.length >= 85, `${id}/${section.title} has substantive bilingual text`);
    assert.ok(Array.isArray(section.sourceIds) && section.sourceIds.length >= 2);
    assert.ok(section.sourceIds.every(sourceId => sourceIds.has(sourceId)), `${id}/${section.title} only cites declared sources`);
  }
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length, `${id} has no duplicate relationships`);
  assert.ok(record.relatedIds.every(relatedId => byId.has(relatedId)), `${id} has no dangling relationship`);
  assert.ok(record.primaryUrl && record.sources.some(source => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
}

// No title or alias may collide after Arabic/English normalization.
const allNames = new Map();
for (const record of records) {
  for (const value of [record.title, record.titleEn, ...(record.aliases || []), ...(record.aliasesEn || [])].filter(Boolean)) {
    const key = normalize(value);
    if (!allNames.has(key)) allNames.set(key, []);
    allNames.get(key).push(record.id);
  }
}
for (const id of expectedIds) {
  const record = byId.get(id);
  for (const value of [record.title, record.titleEn, ...record.aliases, ...record.aliasesEn]) {
    assert.deepEqual(allNames.get(normalize(value)), [id], `normalized title/alias is unique: ${id}/${value}`);
  }
}

// Chemistry-specific checks prevent common textbook simplifications from becoming universal claims.
assert.match(`${byId.get('conjugate-acid-base-pair').summary} ${byId.get('conjugate-acid-base-pair').summaryEn} ${body(byId.get('conjugate-acid-base-pair'))}`, /بروتون واحد|one proton/i);
assert.match(body(byId.get('amphiprotic-species')), /HCO₃⁻/);
assert.match(body(byId.get('monoprotic-acid')), /عدد ذرات الهيدروجين|total number of hydrogen atoms/i);
assert.match(body(byId.get('polyprotic-acid')), /Ka1.*Ka2|Ka1, Ka2/i);
assert.match(body(byId.get('acid-dissociation-constant')), /الأنشطة|activities/i);
assert.match(body(byId.get('acid-dissociation-constant')), /c°=1 mol L⁻¹|c° = 1 mol L⁻¹/);
assert.match(body(byId.get('acid-dissociation-constant')), /\[HA\]c°/);
assert.ok(byId.get('acid-dissociation-constant').fields.some(field => field.label === 'التركيز القياسي' && field.value === 'c° = 1 mol L⁻¹')); 
assert.match(body(byId.get('base-ionization-constant')), /Kw/);
assert.match(body(byId.get('base-ionization-constant')), /c°=1 mol L⁻¹|c° = 1 mol L⁻¹/);
assert.match(body(byId.get('base-ionization-constant')), /\[B\]c°/);
assert.ok(byId.get('base-ionization-constant').fields.some(field => field.label === 'التركيز القياسي' && field.value === 'c° = 1 mol L⁻¹')); 
assert.match(body(byId.get('pKa')), /−log₁₀|negative base-10 logarithm/i);
assert.match(body(byId.get('pKb')), /pKa\+pKb=pKw/i);
assert.match(body(byId.get('water-ion-product')), /درجة الحرارة|temperature/i);
assert.match(body(byId.get('neutral-aqueous-solution')), /25 °C|25 درجة|temperature/i);
assert.match(body(byId.get('neutral-aqueous-solution')), /مختلفًا عن 7|differ from 7/i);
assert.match(body(byId.get('strong-acid')), /تركيز|concentration/i);
assert.match(body(byId.get('weak-acid')), /لا يتأين بالكامل|does not ionize completely/i);
assert.match(body(byId.get('buffer-solution')), /سعة محدودة|finite capacity/i);
assert.match(body(byId.get('buffer-capacity')), /كمية|amount/i);
assert.match(body(byId.get('buffer-range')), /pKa\s*±\s*1/);
assert.match(body(byId.get('buffer-range')), /قاعدة تقريبية|rule of thumb/i);
assert.match(body(byId.get('henderson-hasselbalch-equation')), /\[A⁻\].*\[HA\]/);
assert.match(body(byId.get('henderson-hasselbalch-equation')), /activity|أنشطة/);
assert.match(body(byId.get('acid-base-titration')), /التكافؤ|equivalence/i);
assert.match(body(byId.get('equivalence-point')), /مترادفتين|not synonyms/i);
assert.match(body(byId.get('titration-endpoint')), /خطأ المعايرة|titration error/i);
assert.match(body(byId.get('acid-base-indicator')), /مجال انتقال|transition interval/i);
assert.match(body(byId.get('neutralization-reaction')), /pH=7|pH = 7|not always mean pH/i);
assert.match(body(byId.get('salt-hydrolysis')), /NH₄⁺/);
assert.match(body(byId.get('solubility-product-constant')), /أنشطة الأيونات|ion activities/i);
assert.match(body(byId.get('solubility-product-constant')), /الصلب النقي|pure solid/i);
assert.match(body(byId.get('solubility-product-constant')), /أسس|powers/i);
assert.match(body(byId.get('molar-solubility')), /المعاملات الستوكيومترية|stoichiometric/i);
assert.match(body(byId.get('saturated-solution')), /درجة الحرارة والضغط|temperature and pressure/i);
assert.match(body(byId.get('supersaturated-solution')), /شبه مستقرة|metastable/i);
assert.match(body(byId.get('solubility-reaction-quotient')), /Qsp.*Ksp|Qsp.*Ksp/i);
assert.match(body(byId.get('common-ion-effect-on-solubility')), /لا يعني.*Ksp|does not mean.*Ksp/i);
assert.match(body(byId.get('selective-precipitation')), /لا يكفي ترتيب قيم Ksp|Ranking Ksp values alone is insufficient/i);
assert.match(body(byId.get('pH-dependent-solubility')), /لا توجد قاعدة واحدة|There is no universal rule/i);
assert.match(body(byId.get('precipitation-prediction')), /a\(F⁻\)²|F\^-.*\^2/);
