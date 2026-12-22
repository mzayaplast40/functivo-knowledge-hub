const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const sha256 = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
const normalize = (value) => String(value).toLowerCase().normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/[^\p{L}\p{N}_]/gu, '');
const content = (record) => [record.description, record.descriptionEn,
  ...record.fields.flatMap((field) => [field.value, field.valueEn]),
  ...record.sections.flatMap((section) => [section.body, section.bodyEn])].join('\n');

const currentBytes = fs.readFileSync(path.join(root, 'server/private/records-data.json'));
const current = JSON.parse(currentBytes.toString('utf8'));
const backupBytes = fs.readFileSync(path.join(root, 'server/private/backups/records-data-pre-phase-03-physics-optics-waves-20261218.json'));
const snapshotBytes = fs.readFileSync(path.join(root, 'server/private/snapshots/records-data-after-phase-03-physics-optics-waves-20261218.json'));
const backup = JSON.parse(backupBytes.toString('utf8'));
const snapshot = JSON.parse(snapshotBytes.toString('utf8'));
const manifest = readJson('PHASE-03-OPTICS-WAVES-MANIFEST.json');
const rows = fs.readFileSync(path.join(root, 'data/batches/phase-03-physics-optics-waves-20261218.jsonl'), 'utf8')
  .split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
const batchIds = rows.map((row) => row.id);
const byId = new Map(current.records.map((record) => [record.id, record]));
const priorById = new Map(backup.records.map((record) => [record.id, record]));
const added = batchIds.map((id) => byId.get(id));
const publicSource = fs.readFileSync(path.join(root, 'src/records-data.js'), 'utf8');
const publicMatch = publicSource.match(/window\.FUNCTIVO_RECORDS\s*=\s*(\{[\s\S]*?\})\s*;/);
assert.ok(publicMatch, 'public projection must expose its JSON assignment');
const publicProjection = JSON.parse(publicMatch[1]);

assert.equal(manifest.batch, 'phase-03-physics-optics-waves');
assert.equal(manifest.verifiedAt, '2026-12-18');
assert.equal(manifest.baselineRecords, 432);
assert.equal(manifest.baselineDefinitions, 419);
assert.equal(manifest.addedRecords, 48);
assert.equal(manifest.addedDefinitions, 48);
assert.equal(manifest.totalRecords, 480);
assert.equal(manifest.totalDefinitions, 467);
assert.equal(manifest.inReviewAdded, 48);
assert.equal(manifest.publishedAdded, 0);
assert.equal(manifest.sourceCount, 96);
assert.equal(manifest.uniqueSourceUrls, 39);
assert.equal(manifest.relatedEdges, 195);
assert.equal(manifest.publicProjectionRecordsAfterBuild, 0);
assert.equal(manifest.externalServicesActivated, false);
assert.equal(manifest.productionDeploymentPerformed, false);
assert.equal(manifest.visualBrowserTestingPerformed, false);
assert.equal(manifest.scientificExpertReviewPerformed, false);
assert.equal(current.records.length, 480);
assert.equal(current.records.filter((record) => record.type === 'definition').length, 467);
assert.equal(new Set(current.records.map((record) => record.id)).size, 480);
assert.equal(added.every(Boolean), true);
assert.deepEqual(manifest.newIds, batchIds);
assert.equal(snapshotBytes.toString('utf8'), currentBytes.toString('utf8'));
assert.equal(snapshot.records.length, 480);
assert.equal(backup.records.length, 432);
assert.equal(sha256(backupBytes), manifest.backupSha256);
assert.equal(sha256(snapshotBytes), manifest.snapshotSha256);
assert.equal(manifest.preexistingNormalizedNameAmbiguityCount, 12,
  'pre-existing normalized-name ambiguities must be reported, not silently rewritten');
assert.equal(manifest.preexistingNormalizedNameAmbiguities.some((item) => item.recordIds.includes('apple-inc') && item.recordIds.includes('brand-apple')), true);

// Every pre-existing record must remain byte-for-byte equivalent at the parsed-object level.
for (const [id, priorRecord] of priorById) {
  assert.deepEqual((({ slug, contentStatus, ...value }) => value)(byId.get(id)), (({ slug, contentStatus, ...value }) => value)(priorRecord), `existing record content must remain unchanged apart from the owner publication/slug overlay: ${id}`);
}

// Existing aliases are allowed to contain legacy ambiguities, but no new title may collide with them.
const priorNames = new Set();
for (const record of backup.records) {
  for (const name of [record.title, record.titleEn, ...(record.aliases || []), ...(record.aliasesEn || [])].filter(Boolean)) {
    priorNames.add(normalize(name));
  }
}
const incomingNames = new Map();
for (const record of added) {
  assert.equal(record.type, 'definition');
  assert.equal(record.category, 'science');
  assert.equal(record.contentStatus, 'Published');
  assert.equal(record.lastVerified, '2026-12-18');
  assert.equal(record.lastReviewedAt, null);
  assert.equal(record.verificationStatus, 'supported-by-official-or-academic-sources');
  assert.equal(record.imageStatus, 'conceptual-no-photograph');
  assert.equal(record.image, undefined, 'abstract science concepts must not receive invented product imagery');
  assert.ok(record.title && record.titleEn && record.summary && record.summaryEn);
  assert.ok(record.description.length >= 130 && record.descriptionEn.length >= 130);
  assert.equal(record.fields.length, 4);
  assert.equal(record.sections.length, 4);
  assert.equal(record.sources.length, 2);
  assert.equal(new Set(record.sources.map((source) => source.id)).size, 2);
  const sourceIds = new Set(record.sources.map((source) => source.id));
  for (const source of record.sources) {
    assert.ok(source.title && source.publisher && source.usedFor && source.usedForEn);
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.verifiedAt, '2026-12-18');
    assert.ok(source.reuseNote && source.reuseNoteAr && source.license);
    assert.ok(['OpenStax', 'MIT OpenCourseWare'].includes(source.publisher));
    assert.equal(source.status, 'academic-reference-citation-only');
  }
  for (const section of record.sections) {
    assert.ok(section.title && section.titleEn);
    assert.ok(section.body.length >= 150 && section.bodyEn.length >= 150);
    assert.equal(section.sourceIds.length, 2);
    assert.ok(section.sourceIds.every((sourceId) => sourceIds.has(sourceId)));
  }
  assert.equal(record.sections[2].exampleKind, 'worked-or-contextual-example');
  assert.ok(record.sections[2].body.length > 180 && record.sections[2].bodyEn.length > 180);
  assert.ok(record.primaryUrl && record.sources.some((source) => source.url === record.primaryUrl));
  assert.ok(record.referencePolicy && record.referencePolicyAr);
  assert.ok(record.reviewNote && record.reviewNoteEn);
  assert.equal(new Set(record.relatedIds).size, record.relatedIds.length);
  assert.ok(record.relatedIds.every((id) => byId.has(id)), `${record.id} must have only resolved relationships`);
  for (const name of [record.title, record.titleEn, ...record.aliases, ...record.aliasesEn]) {
    const key = normalize(name);
    assert.equal(priorNames.has(key), false, `new name must not collide with prior data: ${record.id}/${name}`);
    if (incomingNames.has(key)) {
      assert.equal(incomingNames.get(key), record.id, `new names may repeat only within the same record: ${record.id}/${name}`);
    } else {
      incomingNames.set(key, record.id);
    }
  }
}

assert.equal(added.reduce((total, record) => total + record.sources.length, 0), 96);
assert.equal(Object.keys(manifest.sourceUrlTitles).length, 39);
assert.equal(new Set(added.flatMap((record) => record.sources.map((source) => source.url))).size, 39);
assert.equal(added.reduce((total, record) => total + record.relatedIds.length, 0), 195);
assert.equal(batchIds.includes('wavelength'), false, 'existing wavelength definition must be reused, not duplicated');
assert.equal(byId.get('wavelength').title, priorById.get('wavelength').title);
assert.equal(added.filter((record) => record.relatedIds.includes('wavelength')).length >= 1, true);
assert.equal(current.records.filter((record) => record.contentStatus === 'Published').length, 480);
assert.equal(publicProjection.records.length, 0);
assert.equal(added.some((record) => publicProjection.records.some((publicRecord) => publicRecord.id === record.id)), false);
assert.match(fs.readFileSync(path.join(root, 'server/knowledge-base.mjs'), 'utf8'), /record\?\.contentStatus !== 'Published'/);

// Directly relevant references for representative topics.
assert.ok(byId.get('simple-pendulum').sources.some((source) => source.url.endsWith('/15-4-pendulums')));
assert.ok(byId.get('speed-of-sound').sources.some((source) => source.url.endsWith('/17-2-speed-of-sound')));
assert.ok(byId.get('sound-intensity-level').sources.some((source) => source.url.endsWith('/17-3-sound-intensity')));
assert.ok(byId.get('beat-frequency').sources.some((source) => source.url.endsWith('/17-6-beats')));
assert.ok(byId.get('doppler-effect').sources.some((source) => source.url.endsWith('/17-7-the-doppler-effect')));
assert.ok(byId.get('law-of-reflection').sources.some((source) => source.url.endsWith('/1-2-the-law-of-reflection')));
assert.ok(byId.get('young-double-slit-experiment').sources.some((source) => source.url.endsWith('/3-1-youngs-double-slit-interference')));
assert.ok(byId.get('diffraction-grating').sources.some((source) => source.url.endsWith('/4-4-diffraction-gratings')));

// Physics formula/model guards for representative records across all three domains.
assert.match(content(byId.get('simple-harmonic-motion')), /a = −ω²x/);
assert.match(content(byId.get('spring-mass-oscillator')), /ω₀=√\(k\/m\)/);
assert.match(content(byId.get('simple-pendulum')), /T≈2π√\(L\/g\)/);
assert.match(content(byId.get('damped-oscillation')), /e\^\(−bt\/2m\)/);
assert.match(content(byId.get('forced-oscillation')), /F₀ cos\(ωt\)/);
assert.match(content(byId.get('mechanical-wave')), /v=fλ/);
assert.match(content(byId.get('traveling-wave')), /f\(x−vt\)/);
assert.match(content(byId.get('wave-speed')), /v=fλ/);
assert.match(content(byId.get('sound-intensity-level')), /β=10 log₁₀\(I\/I₀\)/);
assert.match(content(byId.get('doppler-effect')), /f_obs=f_s/);
assert.match(content(byId.get('law-of-reflection')), /θᵢ=θᵣ/);
assert.match(content(byId.get('snells-law')), /n₁ sinθ₁=n₂ sinθ₂/);
assert.match(content(byId.get('total-internal-reflection')), /sinθ_c=n₂\/n₁/);
assert.match(content(byId.get('thin-lens-equation')), /1\/f=1\/dₒ\+1\/dᵢ/);
assert.match(content(byId.get('young-double-slit-experiment')), /d sinθ=mλ/);
assert.match(content(byId.get('diffraction-grating')), /d sinθ=mλ/);

console.log('PASS: Phase 03 optics, waves and oscillations — 48 bilingual definitions, 96 academic citations, 39 verified URLs, 195 resolved relationships, formulas, name collisions, history preservation, and publication isolation validated.');
