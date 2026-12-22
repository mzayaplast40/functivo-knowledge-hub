const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const { records } = require('./helpers/records-data.cjs').loadPrivateRecords(root);
const byId = new Map(records.map(record => [record.id, record]));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'PHASE-03-CHEMISTRY-EQUILIBRIUM-KINETICS-ELECTROCHEMISTRY-MANIFEST.json'), 'utf8'));
const baselinePath = path.join(root, manifest.backup);
const snapshotPath = path.join(root, manifest.snapshotAfter);
const baselineBytes = fs.readFileSync(baselinePath);
const snapshotBytes = fs.readFileSync(snapshotPath);
const baseline = JSON.parse(baselineBytes.toString('utf8'));
const snapshot = JSON.parse(snapshotBytes.toString('utf8'));
const expectedIds = [
  'chemical-equilibrium', 'dynamic-equilibrium', 'equilibrium-constant', 'reaction-quotient',
  'le-chatelier-principle', 'homogeneous-equilibrium', 'heterogeneous-equilibrium',
  'chemical-kinetics', 'reaction-rate', 'rate-law', 'reaction-order', 'rate-constant',
  'integrated-rate-law', 'reaction-half-life', 'collision-theory', 'activation-energy',
  'arrhenius-equation', 'reaction-mechanism', 'elementary-reaction', 'rate-determining-step',
  'catalyst', 'oxidizing-agent', 'reducing-agent', 'redox-half-reaction',
  'electrochemical-cell', 'galvanic-cell', 'electrolytic-cell', 'electrode', 'anode', 'cathode',
  'salt-bridge', 'electrode-potential', 'standard-electrode-potential', 'standard-hydrogen-electrode',
  'cell-potential', 'nernst-equation', 'electrolysis', 'faraday-constant', 'faradays-laws'
];
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const normalize = value => String(value).normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu, '');
const body = record => record.sections.map(section => `${section.body} ${section.bodyEn}`).join(' ');

assert.equal(manifest.batch, 'phase-03-chemistry-equilibrium-kinetics-electrochemistry');
assert.equal(manifest.verifiedAt, '2026-12-17');
assert.equal(manifest.baselineRecords, 232);
assert.equal(manifest.addedRecords, 39);
assert.equal(manifest.totalRecords, 271);
assert.equal(manifest.addedDefinitions, 39);
assert.equal(manifest.totalDefinitions, 258);
assert.equal(manifest.newIds.length, 39);
assert.deepEqual([...manifest.newIds].sort(), [...expectedIds].sort());
assert.equal(baseline.records.length, 232, 'pre-batch rollback snapshot preserves all earlier records');
assert.equal(sha256(baselineBytes), manifest.backupSha256, 'rollback snapshot checksum matches manifest');
assert.equal(snapshot.records.length, 271, 'post-batch snapshot preserves this checkpoint');
assert.equal(sha256(snapshotBytes), manifest.snapshotAfterSha256, 'post-batch snapshot checksum matches manifest');
assert.equal(sha256(snapshotBytes), manifest.datasetSha256, 'dataset hash equals post-batch snapshot hash');
assert.ok(records.length >= manifest.totalRecords, 'batch remains present after future additive work');
assert.ok(records.filter(record => record.type === 'definition').length >= manifest.totalDefinitions);
assert.equal(new Set(records.map(record => record.id)).size, records.length, 'all record IDs remain unique');
assert.equal(expectedIds.filter(id => byId.has(id)).length, expectedIds.length, 'all new IDs are present once');
assert.equal(expectedIds.filter(id => baseline.records.some(record => record.id === id)).length, 0, 'no new ID existed before this batch');
assert.equal(records.filter(record => record.contentStatus === 'Published').length, 480, 'no records were published by this batch');
assert.equal(records.filter(record => record.contentStatus === 'In Review').length, 0);
assert.equal(manifest.publishedRecords, 0);
assert.equal(manifest.newRecordsStatus['In Review'], 39);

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
  assert.ok(Array.isArray(record.aliases) && Array.isArray(record.aliasesEn));
  assert.ok(record.fields.length >= 3, `${id} has structured bilingual fields`);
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
    assert.ok(section.body.length >= 220 && section.bodyEn.length >= 220, `${id}/${section.title} has substantive bilingual text`);
    assert.ok(Array.isArray(section.sourceIds) && section.sourceIds.length >= 2);
    assert.ok(section.sourceIds.every(sourceId => sourceIds.has(sourceId)), `${id}/${section.title} cites declared sources only`);
  }
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length, `${id} has no duplicate relationships`);
  assert.ok(record.relatedIds.every(relatedId => byId.has(relatedId)), `${id} has no dangling relationships`);
  assert.ok(record.primaryUrl && record.sources.some(source => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
}

// Exact titles, aliases, and abbreviations must not collide after normalization.
for (const id of expectedIds) {
  const record = byId.get(id);
  const values = [record.title, record.titleEn, ...record.aliases, ...record.aliasesEn].filter(Boolean);
  const local = new Set();
  for (const value of values) {
    const key = normalize(value);
    assert.ok(key && !local.has(key), `${id} contains no duplicate normalized name/alias`);
    local.add(key);
    for (const other of records) {
      if (other.id === id) continue;
      const otherValues = [other.title, other.titleEn, ...(other.aliases || []), ...(other.aliasesEn || [])].filter(Boolean);
      assert.ok(!otherValues.some(candidate => normalize(candidate) === key), `normalized collision: ${value} (${id}/${other.id})`);
    }
  }
}

// Independent chemistry-specific factual assertions.
const equilibrium = byId.get('chemical-equilibrium');
assert.match(body(equilibrium), /السرعتين|سرعتا/);
assert.match(body(equilibrium), /forward and reverse rates are equal/i);
const dynamic = byId.get('dynamic-equilibrium');
assert.match(body(dynamic), /ديناميكي/);
assert.match(body(dynamic), /dynamic equilibrium/i);
const k = byId.get('equilibrium-constant');
assert.match(body(k), /لا يغير قيمة K|لا تتغير K/);
assert.match(body(k), /does not change K/i);
assert.match(body(k), /لا بعدي/);
const q = byId.get('reaction-quotient');
assert.match(body(q), /Q أقل من K|Q<K/);
assert.match(body(q), /Q is less than K/i);
const catalyst = byId.get('catalyst');
assert.match(body(catalyst), /لا يغير ثابت الاتزان|لا يغير K/);
assert.match(body(catalyst), /does not change the equilibrium constant/i);
const rateLaw = byId.get('rate-law');
assert.match(body(rateLaw), /تجريبيًا/);
assert.match(body(rateLaw), /determined experimentally/i);
assert.match(body(rateLaw), /لا يلزم أن تساوي الأسس معاملات المعادلة الموزونة/);
assert.match(body(rateLaw), /not from the net equation alone/i);
const order = byId.get('reaction-order');
assert.match(body(order), /مجموع الأسس/);
assert.match(body(order), /sum of exponents/i);
const arrhenius = byId.get('arrhenius-equation');
assert.match(body(arrhenius), /بالكلفن/);
assert.match(body(arrhenius), /in kelvin/i);
const oxidizer = byId.get('oxidizing-agent');
assert.match(body(oxidizer), /يستقبل.*إلكترونات/);
assert.match(body(oxidizer), /accepts electrons/i);
assert.match(body(oxidizer), /يُختزل|الاختزال/);
const reducer = byId.get('reducing-agent');
assert.match(body(reducer), /يمنح.*إلكترونات/);
assert.match(body(reducer), /donates electrons/i);
assert.match(body(reducer), /يتعرض للأكسدة|يُؤكسد/);
const anode = byId.get('anode');
assert.match(body(anode), /الأكسدة عند الأنود/);
assert.match(body(anode), /oxidation.*anode/i);
assert.match(body(anode), /جلفانية/);
assert.match(body(anode), /electrolytic/i);
const cathode = byId.get('cathode');
assert.match(body(cathode), /الاختزال عند الكاثود/);
assert.match(body(cathode), /reduction.*cathode/i);
const galvanic = byId.get('galvanic-cell');
assert.match(body(galvanic), /التلقائي/);
assert.match(body(galvanic), /spontaneous/i);
assert.match(body(galvanic), /سالب/);
const electrolytic = byId.get('electrolytic-cell');
assert.match(body(electrolytic), /مصدر كهربائي خارجي/);
assert.match(body(electrolytic), /external power source/i);
const cell = byId.get('cell-potential');
assert.match(body(cell), /Ecell=Ecathode−Eanode/);
assert.match(body(cell), /ΔG=−nFE/);
const nernst = byId.get('nernst-equation');
assert.match(body(nernst), /RT\/nF/);
assert.match(body(nernst), /ln Q/);
assert.match(body(nernst), /298\.15 K/);
const faraday = byId.get('faraday-constant');
assert.match(body(faraday), /96485\.33212 C mol/);
assert.match(body(faraday), /F=N_A e/);
assert.ok(faraday.sources.some(source => source.publisher.includes('BIPM')));
assert.ok(faraday.sources.some(source => source.publisher.includes('IUPAC')));
const laws = byId.get('faradays-laws');
assert.match(body(laws), /Q=It/);
assert.match(body(laws), /Q\/F/);
assert.ok(byId.get('redox-half-reaction').relatedIds.includes('oxidation'))
assert.ok(byId.get('redox-half-reaction').relatedIds.includes('reduction'));

// Previously existing oxidation/reduction entries are linked, never re-created.
assert.ok(byId.has('oxidation'));
assert.ok(byId.has('reduction'));
assert.ok(byId.has('oxidation-state'));
assert.equal(records.filter(record => record.id === 'oxidation').length, 1);
assert.equal(records.filter(record => record.id === 'reduction').length, 1);

// No draft chemistry is leaked into the generated public projection.
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8'), context);
const publicRecords = context.window.FUNCTIVO_RECORDS.records;
assert.equal(publicRecords.length, 480);
assert.ok(expectedIds.every(id => !publicRecords.some(record => record.id === id)));

console.log(`Phase 03 chemistry equilibrium, kinetics and electrochemistry batch: ${expectedIds.length} records validated.`);
