const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const sha256 = (buffer) => crypto.createHash('sha256').update(buffer).digest('hex');
const normalize = (value) => String(value).toLowerCase()
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/[^\p{L}\p{N}_]/gu, '');
const textOf = (record) => [record.description, record.descriptionEn,
  ...record.sections.flatMap((section) => [section.body, section.bodyEn]),
  ...record.fields.flatMap((field) => [field.value, field.valueEn])].join('\n');

const expectedIds = [
  'kinematics', 'dynamics', 'inertial-reference-frame', 'projectile-motion', 'free-fall-motion',
  'inertia', 'newtons-first-law-of-motion', 'newtons-second-law-of-motion', 'newtons-third-law-of-motion',
  'weight', 'normal-force', 'tension-force', 'static-friction', 'kinetic-friction', 'drag-force',
  'terminal-speed', 'uniform-circular-motion', 'centripetal-acceleration', 'centripetal-force',
  'translational-kinetic-energy', 'gravitational-potential-energy', 'elastic-potential-energy',
  'conservative-force', 'nonconservative-force', 'work-energy-theorem', 'conservation-of-mechanical-energy',
  'impulse', 'conservation-of-linear-momentum', 'elastic-collision', 'inelastic-collision', 'center-of-mass',
  'rotational-motion', 'angular-displacement', 'angular-velocity', 'angular-acceleration', 'torque',
  'moment-of-inertia', 'angular-momentum', 'conservation-of-angular-momentum', 'universal-gravitation',
  'gravitational-field', 'orbital-motion', 'orbital-speed', 'escape-speed'
];

const data = readJson('server/private/records-data.json');
const backupBytes = fs.readFileSync(path.join(root, 'server/private/backups/records-data-pre-phase-03-physics-classical-mechanics-20261217.json'));
const snapshotBytes = fs.readFileSync(path.join(root, 'server/private/snapshots/records-data-after-phase-03-physics-classical-mechanics-20261217.json'));
const manifest = readJson('PHASE-03-PHYSICS-CLASSICAL-MECHANICS-MANIFEST.json');
const publicSource = fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8');
const publicMatch = publicSource.match(/window\.FUNCTIVO_RECORDS\s*=\s*(\{[\s\S]*?\})\s*;/);
assert.ok(publicMatch, 'public projection must expose its JSON assignment');
const publicProjection = JSON.parse(publicMatch[1]);

const records = data.records;
const byId = new Map(records.map((record) => [record.id, record]));
const added = expectedIds.map((id) => byId.get(id));
const sourceUrls = [...new Set(added.flatMap((record) => record.sources.map((source) => source.url)))].sort();
const incomingNames = new Map();
for (const record of records) {
  for (const name of [record.title, record.titleEn, ...(record.aliases || []), ...(record.aliasesEn || [])].filter(Boolean)) {
    const key = normalize(name);
    if (!incomingNames.has(key)) incomingNames.set(key, new Set());
    incomingNames.get(key).add(record.id);
  }
}

assert.equal(manifest.batch, 'phase-03-physics-classical-mechanics');
assert.equal(manifest.verifiedAt, '2026-12-17');
assert.equal(manifest.baselineRecords, 353);
assert.equal(manifest.baselineDefinitions, 340);
assert.equal(manifest.addedRecords, 44);
assert.equal(manifest.addedDefinitions, 44);
assert.equal(manifest.totalRecords, 397);
assert.equal(manifest.totalDefinitions, 384);
assert.deepEqual(manifest.newIds, expectedIds);
const historicalSnapshot = JSON.parse(snapshotBytes.toString('utf8'));
assert.ok(records.length >= historicalSnapshot.records.length, 'later Phase 03 batches may extend the current cumulative dataset');
assert.ok(records.filter((record) => record.type === 'definition').length >= historicalSnapshot.records.filter((record) => record.type === 'definition').length, 'later batches may add definitions');
assert.equal(new Set(records.map((record) => record.id)).size, records.length);
assert.equal(backupBytes.length > 0, true);
assert.equal(sha256(backupBytes), manifest.recordDataBackupSha256);
assert.equal(JSON.parse(backupBytes.toString('utf8')).records.length, 353);
assert.equal(snapshotBytes.length > 0, true);
assert.equal(sha256(snapshotBytes), manifest.recordDataSnapshotSha256);
assert.equal(historicalSnapshot.records.length, 397, 'historical snapshot preserves the cumulative dataset immediately after the mechanics batch');
for (const historicalRecord of historicalSnapshot.records) {
  assert.deepEqual((({ slug, contentStatus, ...value }) => value)(byId.get(historicalRecord.id)), (({ slug, contentStatus, ...value }) => value)(historicalRecord), `historical record content remains unchanged apart from the owner publication/slug overlay: ${historicalRecord.id}`);
}
assert.equal(added.every(Boolean), true, 'all batch IDs are present');
assert.equal(expectedIds.filter((id) => JSON.parse(backupBytes.toString('utf8')).records.some((record) => record.id === id)).length, 0);
assert.equal(added.filter((record) => record.contentStatus === 'Published').length, 44);
assert.equal(added.filter((record) => record.contentStatus === 'Published').length, 44);
assert.equal(records.filter((record) => record.contentStatus === 'Published').length, 480);
assert.equal(manifest.publishedBefore, 0);
assert.equal(manifest.publishedAfter, 0);
assert.equal(manifest.newStatuses['In Review'], 44);
assert.equal(publicProjection.records.length, 0, 'no review-only record may enter public data');
assert.equal(expectedIds.filter((id) => publicProjection.records.some((record) => record.id === id)).length, 0);
assert.match(fs.readFileSync(path.join(root, 'server/knowledge-base.mjs'), 'utf8'), /record\?\.contentStatus !== 'Published'/,
  'local RAG only accepts records explicitly marked Published');

assert.equal(added.reduce((total, record) => total + record.sources.length, 0), 88);
assert.equal(sourceUrls.length, 50);
assert.equal(manifest.sourceCount, 88);
assert.equal(manifest.uniqueSourceUrls, 50);
assert.deepEqual(manifest.sources, sourceUrls);
assert.equal(added.reduce((total, record) => total + record.relatedIds.length, 0), 176);
assert.equal(manifest.directedOutgoingRelationshipEdges, 176);
const addedIds = new Set(expectedIds);
const relationPairs = new Set();
for (const record of added) {
  assert.equal(record.type, 'definition', `${record.id} is a definition`);
  assert.equal(record.category, 'science');
  assert.equal(record.contentStatus, 'Published');
  assert.equal(record.lastVerified, '2026-12-17');
  assert.equal(record.lastReviewedAt, null);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph');
  assert.equal(record.image, undefined, 'abstract terms are not given fictitious photographs');
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 130 && record.descriptionEn.length >= 130);
  assert.ok(Array.isArray(record.aliases) && record.aliases.length >= 1);
  assert.ok(Array.isArray(record.aliasesEn) && record.aliasesEn.length >= 1);
  assert.equal(record.fields.length, 4);
  assert.equal(record.fields[0].label, 'المعنى الفيزيائي');
  assert.equal(record.fields[0].labelEn, 'Physical meaning');
  assert.ok(record.fields[0].value.length > 20 && record.fields[0].valueEn.length > 20);
  assert.ok(record.fields[1].value && record.fields[1].valueEn);
  assert.ok(record.fields[2].value && record.fields[2].valueEn);
  assert.ok(record.fields[3].value && record.fields[3].valueEn);
  assert.equal(record.sections.length, 4);
  assert.equal(record.sources.length, 2);
  assert.equal(new Set(record.sources.map((source) => source.id)).size, 2);
  const sourceIds = new Set(record.sources.map((source) => source.id));
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher && source.usedFor && source.usedForEn);
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.verifiedAt, '2026-12-17');
    assert.ok(source.reuseNote && source.reuseNoteAr && source.license);
    assert.ok(['OpenStax', 'MIT OpenCourseWare', 'NASA'].includes(source.publisher));
    if (source.publisher === 'OpenStax' || source.publisher === 'MIT OpenCourseWare') {
      assert.equal(source.status, 'academic-reference-citation-only');
    }
    if (source.publisher === 'NASA') assert.equal(source.status, 'official-reference-citation-only');
  }
  for (const section of record.sections) {
    assert.ok(section.title && section.titleEn);
    assert.ok(section.body.length >= 130 && section.bodyEn.length >= 130, `${record.id}/${section.title} is bilingual and substantive`);
    assert.ok(Array.isArray(section.sourceIds) && section.sourceIds.length === 2);
    assert.ok(section.sourceIds.every((sourceId) => sourceIds.has(sourceId)));
  }
  assert.equal(record.sections[2].exampleKind, 'worked-or-contextual-example');
  assert.ok(record.sections[2].body.length > 150 && record.sections[2].bodyEn.length > 150);
  assert.ok(record.primaryUrl && record.sources.some((source) => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
  assert.ok(record.reviewNote && record.reviewNoteEn);
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length);
  assert.ok(record.relatedIds.every((id) => byId.has(id)), `${record.id} has no broken related IDs`);
  for (const relatedId of record.relatedIds) {
    if (addedIds.has(relatedId)) relationPairs.add([record.id, relatedId].sort().join('::'));
  }
  for (const value of [record.title, record.titleEn, ...record.aliases, ...record.aliasesEn]) {
    assert.deepEqual([...incomingNames.get(normalize(value))], [record.id], `name/alias unique: ${record.id}/${value}`);
  }
}
assert.equal(relationPairs.size, 102);
assert.equal(manifest.uniqueIntraBatchRelationshipPairs, 102);

// Corrected and directly checked source locations.
for (const id of ['static-friction', 'kinetic-friction']) {
  const source = byId.get(id).sources[1];
  assert.equal(source.url, 'https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-2-newtons-laws/dd-1-1-friction-at-the-nanoscale/');
  assert.match(source.title, /DD\.1\.1 Friction at the Nanoscale/);
  assert.doesNotMatch(source.url, /8-1-friction/);
}
assert.equal(byId.get('angular-momentum').sources[0].url,
  'https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-11-angular-momentum/32-1-angular-momentum-for-a-point-particle/');
assert.equal(byId.get('angular-momentum').sources[0].publisher, 'MIT OpenCourseWare');

// High-impact mechanics relationships and model guards.
assert.match(textOf(byId.get('newtons-second-law-of-motion')), /ΣF_ext\s*=\s*dp\/dt/);
assert.match(textOf(byId.get('newtons-second-law-of-motion')), /constant mass|كتلة ثابتة/i);
assert.match(textOf(byId.get('static-friction')), /0≤f_s≤μ_sN/);
assert.match(textOf(byId.get('kinetic-friction')), /f_k≈μ_kN/);
assert.match(textOf(byId.get('drag-force')), /F_D=½C_DρAv²/);
assert.match(textOf(byId.get('terminal-speed')), /F_D=mg/);
assert.match(textOf(byId.get('centripetal-acceleration')), /a_c=v²\/r/);
assert.match(textOf(byId.get('work-energy-theorem')), /W_net=ΔK/);
assert.match(textOf(byId.get('impulse')), /J=∫F_net dt=Δp/);
assert.match(textOf(byId.get('conservation-of-linear-momentum')), /Σp_initial=Σp_final/);
assert.match(textOf(byId.get('elastic-collision')), /ΣK_i=ΣK_f/);
assert.match(textOf(byId.get('inelastic-collision')), /v_f=/);
assert.match(textOf(byId.get('torque')), /τ⃗=r⃗×F⃗/);
assert.match(textOf(byId.get('moment-of-inertia')), /I=Σm_i r_i²/);
assert.match(textOf(byId.get('angular-momentum')), /L⃗=r⃗×p⃗/);
assert.match(textOf(byId.get('conservation-of-angular-momentum')), /Στ_ext=0/);
assert.match(textOf(byId.get('universal-gravitation')), /F=Gm₁m₂\/r²/);
assert.match(textOf(byId.get('orbital-speed')), /v_orbit=√\(GM\/r\)/);
assert.match(textOf(byId.get('escape-speed')), /v_esc=√\(2GM\/r\)/);

const rows = fs.readFileSync(path.join(root, 'data/batches/phase-03-classical-mechanics-20261217.jsonl'), 'utf8')
  .split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
assert.equal(rows.length, 44);
assert.deepEqual(rows.map((row) => row.id), expectedIds);
assert.equal(manifest.publicProjectionRecordsAfterBuild, 0);
assert.equal(manifest.externalServicesActivated, false);
assert.equal(manifest.productionDeploymentPerformed, false);

console.log('PASS: Phase 03 classical mechanics — 44 bilingual definitions, 88 citations, 50 unique URLs, 176 links, formulas, examples, aliases and publication isolation validated.');
