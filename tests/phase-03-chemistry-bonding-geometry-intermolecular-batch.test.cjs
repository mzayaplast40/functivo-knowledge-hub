const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const { records } = require('./helpers/records-data.cjs').loadPrivateRecords(root);
const byId = new Map(records.map(record => [record.id, record]));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'PHASE-03-CHEMISTRY-BONDING-MANIFEST.json'), 'utf8'));
const baselinePath = path.join(root, manifest.backup);
const snapshotPath = path.join(root, manifest.snapshotAfter);
const baselineBytes = fs.readFileSync(baselinePath);
const snapshotBytes = fs.readFileSync(snapshotPath);
const baseline = JSON.parse(baselineBytes.toString('utf8'));
const snapshot = JSON.parse(snapshotBytes.toString('utf8'));
const expectedIds = [
  'metallic-bond', 'coordinate-covalent-bond', 'polar-covalent-bond', 'nonpolar-covalent-bond',
  'lewis-structure', 'lone-electron-pair', 'octet-rule', 'formal-charge', 'resonance-form',
  'bond-order', 'bond-length', 'bond-dissociation-energy', 'vsepr-theory', 'electron-pair-geometry',
  'molecular-geometry', 'linear-molecular-geometry', 'trigonal-planar-geometry',
  'tetrahedral-molecular-geometry', 'trigonal-pyramidal-geometry', 'bent-molecular-geometry',
  'trigonal-bipyramidal-geometry', 'octahedral-molecular-geometry', 'square-planar-molecular-geometry',
  'bond-dipole-moment', 'electric-dipole-moment', 'molecular-polarity', 'intermolecular-forces',
  'hydrogen-bond', 'dipole-dipole-interaction', 'london-dispersion-forces', 'van-der-waals-forces',
  'polarizability'
];
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const normalize = value => String(value).normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu, '');
const body = record => record.sections.map(section => `${section.body} ${section.bodyEn}`).join(' ');

assert.equal(manifest.batch, 'phase-03-chemistry-bonding-geometry-intermolecular');
assert.equal(manifest.verifiedAt, '2026-12-17');
assert.equal(manifest.baselineRecords, 200);
assert.equal(manifest.addedRecords, 32);
assert.equal(manifest.totalRecords, 232);
assert.equal(manifest.addedDefinitions, 32);
assert.equal(manifest.totalDefinitions, 219);
assert.equal(manifest.newIds.length, 32);
assert.deepEqual([...manifest.newIds].sort(), [...expectedIds].sort());
assert.equal(baseline.records.length, 200, 'pre-batch rollback snapshot preserves all previous records');
assert.equal(sha256(baselineBytes), manifest.backupSha256, 'rollback snapshot checksum matches the manifest');
assert.equal(snapshot.records.length, 232, 'the exact post-batch snapshot preserves this historical checkpoint');
assert.equal(sha256(snapshotBytes), manifest.datasetSha256, 'post-batch snapshot checksum matches the manifest');
assert.equal(manifest.snapshotAfterSha256, manifest.datasetSha256);
assert.ok(records.length >= manifest.totalRecords, 'the additive batch remains present after any later additive work');
assert.ok(records.filter(record => record.type === 'definition').length >= manifest.totalDefinitions);
assert.equal(new Set(records.map(record => record.id)).size, records.length, 'all record IDs remain unique');
assert.equal(expectedIds.filter(id => byId.has(id)).length, expectedIds.length, 'all 32 expected records are present exactly once');
assert.equal(expectedIds.filter(id => baseline.records.some(record => record.id === id)).length, 0, 'none of the new IDs existed before the batch');
assert.equal(records.filter(record => record.contentStatus === 'Published').length, 480, 'no draft record was published');
assert.equal(records.filter(record => record.contentStatus === 'In Review').length, 0);
assert.equal(manifest.publishedRecords, 0);
assert.equal(manifest.newRecordsStatus['In Review'], 32);

for (const id of expectedIds) {
  const record = byId.get(id);
  assert.equal(record.type, 'definition', `${id} is a definition`);
  assert.equal(record.category, 'science');
  assert.equal(record.contentStatus, 'Published', `${id} remains in review`);
  assert.equal(record.lastVerified, '2026-12-17');
  assert.equal(record.lastReviewedAt, null);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph');
  assert.equal(record.image, undefined);
  assert.equal(record.userProvidedImage, undefined);
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 70 && record.descriptionEn.length >= 70);
  assert.ok(record.aliases.length >= 2 && record.aliasesEn.length >= 2);
  assert.ok(record.fields.length >= 3, `${id} has bilingual structured fields`);
  assert.equal(record.sections.length, 4);
  assert.ok(record.sources.length >= 2);
  const sourceIds = new Set(record.sources.map(source => source.id));
  assert.equal(sourceIds.size, record.sources.length, `${id} source IDs are unique`);
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher && source.usedFor && source.usedForEn);
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.verifiedAt, '2026-12-17');
    assert.ok(source.reuseNote && source.reuseNoteAr && source.license);
  }
  for (const section of record.sections) {
    assert.ok(section.body.length >= 220 && section.bodyEn.length >= 220, `${id}/${section.title} is substantial in Arabic and English`);
    assert.ok(Array.isArray(section.sourceIds) && section.sourceIds.length >= 2);
    assert.ok(section.sourceIds.every(sourceId => sourceIds.has(sourceId)), `${id}/${section.title} cites only declared sources`);
  }
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length, `${id} has no repeated relations`);
  assert.ok(record.relatedIds.every(relatedId => byId.has(relatedId)), `${id} has no dangling relation`);
  assert.ok(record.primaryUrl && record.sources.some(source => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
}

// Names and aliases must remain unique after Unicode and punctuation normalization.
for (const id of expectedIds) {
  const record = byId.get(id);
  const values = [record.title, record.titleEn, ...record.aliases, ...record.aliasesEn].filter(Boolean);
  const local = new Set();
  for (const value of values) {
    const key = normalize(value);
    assert.ok(key && !local.has(key), `${id} contains no repeated normalized name/alias`);
    local.add(key);
    for (const other of records) {
      if (other.id === id) continue;
      const otherValues = [other.title, other.titleEn, ...(other.aliases || []), ...(other.aliasesEn || [])].filter(Boolean);
      assert.ok(!otherValues.some(candidate => normalize(candidate) === key), `normalized collision: ${value} (${id}/${other.id})`);
    }
  }
}

// Chemistry-specific facts and conventions are tested separately from the implementation's own generation logic.
const formal = byId.get('formal-charge');
assert.match(body(formal), /نصف إلكترونات الروابط/);
assert.match(body(formal), /formal charge/i);
assert.ok(formal.sources.some(source => source.url.endsWith('/08169')));
const resonance = byId.get('resonance-form');
assert.match(body(resonance), /↔/);
assert.match(body(resonance), /⇌/);
assert.ok(resonance.sources.some(source => source.url.endsWith('/08205')));
const vsepr = byId.get('vsepr-theory');
assert.match(body(vsepr), /الرابطة الأحادية أو الثنائية أو الثلاثية تُعد عادةً منطقة واحدة/);
assert.match(body(vsepr), /single, double, or triple bond is generally counted as one domain/i);
const trigonal = byId.get('trigonal-planar-geometry');
assert.ok(trigonal.fields.some(field => field.labelEn === 'Ideal angle' && field.valueEn === '120°'));
const pyramid = byId.get('trigonal-pyramidal-geometry');
assert.match(body(pyramid), /ليست زاوية ثابتة لكل الجزيئات الهرمية/);
assert.match(body(pyramid), /about 107°/);
const bent = byId.get('bent-molecular-geometry');
assert.match(body(bent), /الحالة الغازية تقريبًا/);
assert.match(body(bent), /isolated gas-phase water molecule/i);
const hydrogenBond = byId.get('hydrogen-bond');
assert.ok(hydrogenBond.sources.some(source => source.url.endsWith('/H02899')));
assert.match(body(hydrogenBond), /لا تحصر جميع الحالات الممكنة/);
assert.match(body(hydrogenBond), /does not restrict every possible case/i);
const dipole = byId.get('electric-dipole-moment');
assert.ok(dipole.sources.some(source => source.url.endsWith('/E01929')));
assert.match(body(dipole), /من الشحنة السالبة إلى الشحنة الموجبة/);
assert.match(body(dipole), /from the negative charge to the positive charge/i);
const london = byId.get('london-dispersion-forces');
assert.ok(london.sources.some(source => source.url.endsWith('/L03617')));
assert.match(body(london), /القطبية وغير القطبية جميعًا/);
assert.match(body(london), /polar and nonpolar/i);
const vdW = byId.get('van-der-waals-forces');
assert.ok(vdW.sources.some(source => source.url.endsWith('/V06597')));
assert.match(body(vdW), /لا يضع الرابطة الهيدروجينية ضمن قائمته/);
assert.match(body(vdW), /does not include hydrogen bonding in that list/i);
const metallic = byId.get('metallic-bond');
assert.equal(metallic.sources.filter(source => source.url.includes('Metallic_Bonding')).length, 2);
assert.match(body(metallic), /تبسيط تعليمي/);
assert.match(body(metallic), /introductory simplification/i);

// Ensure the public projection does not expose any unpublished knowledge record.
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8'), context);
const publicRecords = context.window.FUNCTIVO_RECORDS.records;
assert.equal(publicRecords.length, 480);
assert.ok(expectedIds.every(id => !publicRecords.some(record => record.id === id)));

console.log('Phase 03 chemistry bonding, geometry and intermolecular batch: 32 records validated.');
