const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const dataset = loadPrivateRecords(root);
const records = dataset.records;
const approved = records.filter(record => record.image?.kind === 'photograph');
const officialRemote = records.filter(record => record.image?.kind === 'official-product-image');
const pending = records.filter(record => !record.image && !record.userProvidedImage && record.imageStatus !== 'conceptual-no-photograph');
const concepts = records.filter(record => record.imageStatus === 'conceptual-no-photograph');
const ids = new Set();
const sources = new Map();
const intentionalSharedPhotos = new Set([
  'brand-canon|device-canon-eos-r5-mark-ii',
  'apple-inc|brand-apple',
  'brand-canon|canon-inc',
  'canon-inc|device-canon-eos-r5-mark-ii',
  'central-processing-unit|product-amd-ryzen-5-9600x'
]);
assert.ok(records.length >= 164, 'the cumulative set includes the mathematics, statistics and chemistry batches');
assert.equal(approved.length, 11, 'eleven records have real licensed photographs');
assert.equal(pending.length, 2, 'two separate exact-image slots remain pending rights-cleared photographs');
assert.ok(concepts.length >= 148, 'abstract definitions use conceptual visuals and are excluded from photo synchronization');
assert.equal(officialRemote.length, 3, 'official HP 4102fdw family image and exact 4103fdw product image are linked remotely; none is counted as a locally licensed photo');
const hpLaserJet = records.find(record => record.id === 'brand-hp-laserjet');
assert.equal(hpLaserJet.image.modelTitle, 'HP LaserJet Pro MFP 4102fdw (4000 Series)');
assert.equal(hpLaserJet.image.remoteSourceOnly, true);
assert.match(hpLaserJet.image.displayUrl, /es-es\/shop\/Html\/Merch\/Images\/c08611742_1750x1285\.jpg$/);
assert.equal(hpLaserJet.image.width, undefined, 'HP image dimensions remain unknown unless verified from the binary');
const hp4103 = records.find(record => record.id === 'device-hp-laserjet-4103fdw');
assert.equal(hp4103.image?.kind, 'official-product-image', 'the exact 4103fdw product photo is loaded from HP');
assert.equal(hp4103.image?.sourceType, 'official-hp-remote');
assert.equal(hp4103.image?.modelTitle, 'HP LaserJet Pro MFP 4103fdw (2Z629A)');
assert.match(hp4103.image?.displayUrl || '', /^https:\/\/hp\.widen\.net\/content\/l7e1xzuwrh\/png\//);
assert.equal(hp4103.illustrationImage, undefined, 'the generated illustration is removed from the exact-model product record');
assert.match(hp4103.imageReference?.reusePermission || '', /separate[- ]republication[- ]permission[- ]not[- ]established|not-established-for-republication/);
const hpSeries = records.find(record => record.id === 'product-hp-laserjet-pro-4000');
assert.equal(hpSeries.image.sourceType, 'official-hp-remote');
assert.equal(hpSeries.image.originalUrl, hpLaserJet.image.originalUrl, 'the same official image is shared between the family and exact series pages');
const ownerSupplied = records.filter(record => record.userProvidedImage);
assert.equal(ownerSupplied.length, 3, 'Section 01 user-supplied hero visuals remain separate; Section 02 uploads are supplementary galleries and do not overwrite verified mains');
for (const record of approved) {
  const image = record.image;
  assert.ok(!ids.has(record.id), `duplicate record id ${record.id}`);
  ids.add(record.id);
  assert.equal(image.kind, 'photograph');
  assert.equal(image.generated, false);
  assert.equal(image.reusePermissionType, 'cc0');
  assert.match(image.license, /^CC0 1\.0/);
  assert.match(image.sourceUrl, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  for (const url of [image.originalUrl, image.displayUrl, image.cardUrl]) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, 'https:');
    assert.equal(parsed.hostname, 'commons.wikimedia.org');
    assert.match(parsed.pathname, /Special:Redirect\/file\//);
  }
  assert.match(image.displayUrl, /width=3840$/);
  assert.match(image.cardUrl, /width=1280$/);
  assert.ok(Math.max(image.width, image.height) >= 3840, `${record.id} native source long edge is at least 4K`);
  assert.ok(image.width * image.height >= 8294400, `${record.id} native source has at least 8.29 MP`);
  assert.ok(Math.max(image.displayWidth, image.displayHeight) >= 3840, `${record.id} display derivative long edge is at least 4K`);
  assert.ok(image.displayWidth * image.displayHeight >= 8294400, `${record.id} display derivative has at least 8.29 MP`);
  assert.ok(image.displayWidth <= image.width && image.displayHeight <= image.height, `${record.id} does not upscale the source`);
  assert.equal(image.cardWidth, 1280);
  assert.ok(image.cardHeight > 0 && image.cardHeight <= image.displayHeight);
  assert.ok(image.photoDate >= '2024-01-01' && image.photoDate <= '2026-12-12');
  assert.equal(image.freshnessStatus, 'within-2024-2026-window');
  assert.ok(image.creator && image.lastReviewedAt && image.licenseEvidenceUrl);
  if (record.id === 'canon-inc') {
    assert.equal(image.assetSyncRequired, false, 'Canon Inc. reuses the exact verified brand-canon assets without a separate download');
    assert.equal(image.sharedAssetOwnerId, 'brand-canon');
  } else if (record.id === 'brand-apple') {
    assert.equal(image.assetSyncRequired, false, 'the Apple brand reuses the exact verified Apple Inc. campus assets without a separate download');
    assert.equal(image.sharedAssetOwnerId, 'apple-inc');
    assert.equal(image.assetPath, records.find(item => item.id === 'apple-inc').image.assetPath);
    assert.equal(image.cardAssetPath, records.find(item => item.id === 'apple-inc').image.cardAssetPath);
  } else {
    assert.ok(image.assetSyncRequired === true);
  }
  if (sources.has(image.sourceUrl)) {
    const previous = sources.get(image.sourceUrl);
    const pair = [previous, record.id].sort().join('|');
    assert.ok(intentionalSharedPhotos.has(pair), `photograph should not be reused outside a directly related, explicitly documented same-subject pair: ${previous} and ${record.id}`);
    assert.ok((record.relatedIds || []).includes(previous) || (records.find(item => item.id === previous)?.relatedIds || []).includes(record.id), `shared photo records must link to each other: ${previous} and ${record.id}`);
  } else {
    sources.set(image.sourceUrl, record.id);
  }
}
for (const record of pending) {
  assert.ok(['pending-exact-4k-license-cleared-photo','pending-exact-model-photo'].includes(record.imageStatus), `pending exact image state is explicit: ${record.id}`);
  assert.equal(record.imageReference?.embedded, false);
  assert.match(record.imageReference?.url || '', /^https:\/\//);
  assert.match(record.imageReference?.reusePermission || '', /not-established/);
}
const syncWrapper = fs.readFileSync(path.join(root, 'scripts/sync-knowledge-images.mjs'), 'utf8');
const sync = fs.readFileSync(path.join(root, 'scripts/sync_knowledge_images.py'), 'utf8');
assert.ok(syncWrapper.includes('spawnSync') && syncWrapper.includes('sync_knowledge_images.py'), 'Node compatibility wrapper launches the Python image verifier');
for (const contract of ['--dry-run', 'commons_api_url', 'resolve_imageinfo', 'LicenseShortName', 'LicenseUrl', 'jpeg_dimensions', 'MAX_DISPLAY_BYTES', 'MAX_CARD_BYTES', 'os.replace', 'upload.wikimedia.org']) {
  assert.ok(sync.includes(contract), `image synchronizer includes ${contract}`);
}
const startup = fs.readFileSync(path.join(root, 'start-windows.bat'), 'utf8');
const assistantStartup = fs.readFileSync(path.join(root, 'start-windows-assistant.bat'), 'utf8');
const shellStartup = fs.readFileSync(path.join(root, 'start-assistant.sh'), 'utf8');
assert.ok(startup.includes('scripts\\phase14a_image_pipeline.py'), 'standard Windows startup runs the rights-gated image and responsive pipeline before serving pages');
assert.ok(assistantStartup.includes('scripts\\phase14a_image_pipeline.py'), 'assistant Windows startup runs the rights-gated image and responsive pipeline before serving pages');
assert.ok(shellStartup.includes('scripts/phase14a_image_pipeline.py'), 'Unix assistant startup runs the rights-gated image and responsive pipeline before serving pages');
const phase14a = fs.readFileSync(path.join(root, 'scripts/phase14a_image_pipeline.py'), 'utf8');
for (const contract of ['resolve_network', 'blocked-network-preflight', 'validate_sync_status', 'validate_responsive_manifest', 'writesBeforeNetworkPass', 'quarantine']) assert.ok(phase14a.includes(contract), `Phase 14-A pipeline includes ${contract}`);
assert.ok(fs.readFileSync(path.join(root, 'requirements-images.txt'), 'utf8').includes('Pillow'), 'responsive image dependency is documented');
const report = fs.readFileSync(path.join(root, 'docs/KNOWLEDGE-IMAGE-REFRESH-2026-12-12-AR.md'), 'utf8');
for (const phrase of ['تم تحديث 8 سجلات', '9 صور', '5 سجلات', '3840', 'CC0', 'مزامنة']) assert.ok(report.includes(phrase), `image refresh report includes ${phrase}`);
const currentModels = new Map(records.map(record => [record.id, record]));
for (const id of ['central-processing-unit', 'canon-inc', 'brand-apple', 'brand-canon']) {
  assert.ok(currentModels.get(id).image.freshnessNote.includes('2026'), `${id} discloses 2026 product context`);
  assert.ok(currentModels.get(id).sources.some(source => source.title.includes('9950X3D2') || source.title.includes('EOS R8 Mark II') || source.title.includes('iPhone 18 Pro')), `${id} includes an official 2026 source`);
}
assert.ok(currentModels.get('brand-apple').image.freshnessNote.includes('CC BY-SA 4.0'));
assert.ok(currentModels.get('canon-inc').image.freshnessNote.includes('3,281 × 2,305'));
assert.ok(currentModels.get('central-processing-unit').image.freshnessNote.includes('9950X3D2'));
const macbookRecord = currentModels.get('device-macbook-pro-14-m4');
assert.ok(macbookRecord.sources.some(source => source.title.includes('14-inch MacBook Pro with M6')));
assert.ok(macbookRecord.imageReference.note.includes('M6'));
const gallery = fs.readFileSync(path.join(root, 'docs/knowledge-image-gallery.html'), 'utf8');
assert.ok(gallery.includes('window.FUNCTIVO_GALLERY_DATA = {'), 'gallery uses a generated local image-metadata projection');
assert.ok(!gallery.includes('../server/private/records-data.json'), 'gallery preview does not fetch private source data at runtime');
assert.ok(fs.existsSync(path.join(root, 'scripts/build-knowledge-image-gallery.mjs')), 'developer gallery has a generator that reads the private source locally');
assert.ok(gallery.includes('record.imageReference?.url'), 'gallery shows official references for exact-model photos that remain pending');
assert.ok(gallery.includes('fallbackApplied'), 'gallery retries the Commons fallback when a local image is unavailable');
assert.ok(currentModels.get('brand-apple').image.freshnessNote.includes('iPhone 18 Pro'));
assert.ok(currentModels.get('canon-inc').image.freshnessNote.includes('EOS R8 Mark II'));
assert.ok(currentModels.get('central-processing-unit').image.freshnessNote.includes('Ryzen 9 9950X3D2'));
assert.ok(gallery.includes('معرض صور دليل المحتوى المعرفي'));
assert.ok(gallery.includes('الصورة غير متاحة'), 'gallery displays an honest unavailable state instead of a broken image frame');
console.log('Knowledge image refresh tests passed: 11 verified 4K+ CC0 primary photos, with reuse limited to directly related same-subject profiles, 3 official HP remote image bindings including exact 4103fdw, 2 pending exact-photo slots, and remaining image rights/quality gaps are still recorded.');
