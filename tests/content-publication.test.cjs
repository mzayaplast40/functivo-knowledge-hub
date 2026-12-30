const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const privateData = loadPrivateRecords(root);
const publicContext = { window: {} };
vm.runInNewContext(read('src/records-data.js'), publicContext);
vm.runInNewContext(read('src/content-policy.js'), publicContext);
const publicPayload = publicContext.window.FUNCTIVO_RECORDS;
const publicRecords = publicPayload.records;
const policy = publicContext.window.FUNCTIVO_CONTENT_POLICY;
const totalRecords = privateData.records.length;
const expectedTypeCounts = privateData.records.reduce((acc, record) => {
  acc[record.type] = (acc[record.type] || 0) + 1;
  return acc;
}, {});
assert.ok(totalRecords >= 545, 'private dataset must retain at least the 545 owner-published baseline records');
assert.equal(privateData.records.filter(record => record.contentStatus === 'Published').length, totalRecords);
assert.equal(privateData.records.filter(record => record.contentStatus === 'In Review').length, 0);
assert.equal(privateData.records.filter(record => !record.contentStatus).length, 0);
assert.equal(privateData.publicationAudit?.decisionId, 'owner-bulk-publish-2026-12-22');
assert.equal(privateData.publicationAudit?.recordCount, 545);
assert.equal(privateData.publicationAudit?.lastReviewedAtMissingCount, 402);
assert.equal(privateData.publicationAudit?.verificationStatusMissingCount, 35);
assert.equal(publicRecords.length, totalRecords, 'all explicitly owner-published records must be in the public projection');
assert.equal(publicPayload.publicationNotice.recordCount, totalRecords);
assert.match(publicPayload.publicationNotice.ar, /لا يعني النشر وحده اكتمال مراجعة تحريرية مستقلة/);
assert.match(publicPayload.publicationNotice.en, /does not certify independent editorial review/);
assert.equal(new Set(publicRecords.map(record => record.slug)).size, totalRecords, 'all public URL slugs must be unique');
assert.ok(publicRecords.every(record => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)));
assert.ok(publicRecords.every(record => record.contentStatus === 'Published'));
assert.deepEqual(
  publicRecords.reduce((acc, record) => {
    acc[record.type] = (acc[record.type] || 0) + 1;
    return acc;
  }, {}),
  expectedTypeCounts
);
assert.equal(policy.isPublicRecord({ contentStatus: 'Published' }), true);
assert.equal(policy.isPublicRecord({ contentStatus: 'In Review' }), false);
assert.equal(policy.isPublicRecord({}), false);
assert.equal(policy.isPublicRecord(null), false);

for (const file of ['src/pages.js', 'src/phase9-search.js', 'src/app.js', 'src/card-showcase.js']) {
  assert.match(read(file), /FUNCTIVO_CONTENT_POLICY\?\.isPublicRecord/,
    `${file} must apply the central public publication policy`);
}
assert.match(read('src/admin.js'), /r\.contentStatus === "Published" \? "published" : "review"/);
assert.match(read('src/pages.js'), /robots\.content="noindex,follow"/);
assert.match(read('server/knowledge-base.mjs'), /record\?\.contentStatus !== 'Published'/);
assert.match(read('scripts/build-seo.mjs'), /item\?\.contentStatus === "Published"/);
assert.match(read('scripts/build-public-records.mjs'), /record\.contentStatus === 'Published'/);
assert.match(read('scripts/build-public-record-links.mjs'), new RegExp(`published\\.length !== ${totalRecords}`));
assert.match(read('src/pages.js'), /x\.slug\|\|x\.id/);
assert.match(read('src/pages.js'), /data-copy-record-link/);
assert.match(read('src/phase9-search.js'), /item\.slug \|\| item\.id/);
assert.match(read('src/phase10-graph-model.mjs'), /item\.slug \|\| item\.id/);
assert.match(read('index.html'), /catalog\.html\?type=definition/);
assert.match(read('index.html'), /catalog\.html\?type=company/);
assert.match(read('index.html'), /catalog\.html\?type=device/);
assert.match(read('index.html'), /catalog\.html\?type=brand/);
assert.match(read('index.html'), /catalog\.html\?type=product/);
assert.match(read('index.html'), /id=\"homeAllRecordsCount\"/);
assert.match(read('index.html'), /id="homeRelatedRecords"/);
assert.match(read('index.html'), /id="latestGrid"/);
assert.match(read('index.html'), /home-main-site-links/);
assert.match(read('src/pages.js'), /mainSiteExploreLinks\(\)/);
assert.match(read('docs/integration/functivo-main-site-link-map.json'), /"integrationStatus": "link-contract-prepared-only"/);
const publicLinkCatalog = JSON.parse(read('public-record-links.json'));
assert.equal(publicLinkCatalog.recordCount, totalRecords);
assert.equal(publicLinkCatalog.records.length, totalRecords);
assert.deepEqual(publicLinkCatalog.typeCounts, expectedTypeCounts);
assert.equal(new Set(publicLinkCatalog.records.map(item => item.slug)).size, totalRecords);
const linkIds = new Set(publicLinkCatalog.records.map(item => item.id));
assert.ok(publicLinkCatalog.records.every(item => item.href === `record.html?type=${encodeURIComponent(item.type)}&id=${encodeURIComponent(item.slug)}`));
assert.ok(publicLinkCatalog.records.every(item => item.related.every(related => linkIds.has(related.id) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(related.slug))));
assert.equal(publicLinkCatalog.hubOrigin, null, 'do not invent a public Knowledge Hub domain');
assert.equal(publicLinkCatalog.mainSiteLinks.calculators, 'https://functivo.com/ar#calculators');
assert.equal(publicLinkCatalog.mainSiteLinks.categories, 'https://functivo.com/ar#categories');
assert.match(read('start-windows.bat'), /node server\\server\.mjs/);
assert.doesNotMatch(read('start-windows.bat'), /python -m http\.server/);

const publicPages = ['index.html', 'catalog.html', 'record.html', 'search.html', 'category.html', 'topic.html', 'admin.html'];
for (const file of publicPages) {
  const html = read(file);
  const dataIndex = html.indexOf('src/records-data.js');
  const policyIndex = html.indexOf('src/content-policy.js');
  assert.ok(dataIndex >= 0 && policyIndex > dataIndex, `${file} must load policy after data and before page logic`);
}
assert.ok(read('record.html').indexOf('src/main-site-links.js') < read('record.html').indexOf('src/pages.js'));

// The public projection must still withhold unverified user images and manufacturer photos.
for (const record of publicRecords) {
  assert.equal(record.userProvidedImage, undefined, `${record.id}: owner-supplied private image data must not be exported`);
  if (record.hasBlockedImage) assert.equal(record.image, undefined, `${record.id}: blocked image must not be exported`);
  if (record.hasWithheldBrandLogo) assert.equal(record.brandLogo, undefined, `${record.id}: withheld brand logo must not be exported`);
  assert.ok(record.relatedIds.every(id => publicRecords.some(candidate => candidate.id === id)), `${record.id}: public relations must resolve`);
}

// Exercise the projector in isolation: three selected Published records are exposed and all other states remain excluded.
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'functivo-public-records-'));
try {
  fs.mkdirSync(path.join(temp, 'scripts'), { recursive: true });
  fs.mkdirSync(path.join(temp, 'server', 'private'), { recursive: true });
  fs.mkdirSync(path.join(temp, 'src'), { recursive: true });
  fs.copyFileSync(path.join(root, 'scripts/build-public-records.mjs'), path.join(temp, 'scripts/build-public-records.mjs'));
  fs.copyFileSync(path.join(root, 'src/data-schemas.js'), path.join(temp, 'src/data-schemas.js'));
  const fixture = structuredClone(privateData);
  const selectedIds = ['central-processing-unit', 'isa', 'device-hp-laserjet-4103fdw'];
  fixture.records = fixture.records.filter(record => selectedIds.includes(record.id));
  for (const record of fixture.records) record.contentStatus = 'In Review';
  fixture.records.find(record => record.id === 'central-processing-unit').contentStatus = 'Published';
  fixture.records.find(record => record.id === 'isa').contentStatus = 'Published';
  fixture.records.find(record => record.id === 'device-hp-laserjet-4103fdw').contentStatus = 'Published';
  fixture.publicationAudit.recordCount = 3;
  fs.writeFileSync(path.join(temp, 'server/private/records-data.json'), JSON.stringify(fixture));
  const result = spawnSync(process.execPath, [path.join(temp, 'scripts/build-public-records.mjs')], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const generated = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(temp, 'src/records-data.js'), 'utf8'), generated);
  assert.deepEqual(Array.from(generated.window.FUNCTIVO_RECORDS.records, record => record.id).sort(), selectedIds.sort());
  const publishedIds = new Set(selectedIds);
  const cpu = generated.window.FUNCTIVO_RECORDS.records.find(record => record.id === 'central-processing-unit');
  assert.equal(cpu.userProvidedImage, undefined, 'unverified owner-uploaded image metadata is not exported to the public projection');
  assert.ok(cpu.relatedIds.every(id => publishedIds.has(id)), 'public projection removes relations to unpublished records');
  const hp = generated.window.FUNCTIVO_RECORDS.records.find(record => record.id === 'device-hp-laserjet-4103fdw');
  assert.equal(hp.image, undefined, 'non-public official image metadata is not exported');
  assert.equal(hp.hasBlockedImage, true, 'the page can still explain that an image is withheld without exposing its metadata');
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
console.log(`PASS: ${totalRecords} owner-published records are exposed with stable slugs; unverified/private images remain withheld and non-published fixtures remain filtered.`);
