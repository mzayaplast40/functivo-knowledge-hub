const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const dataset = loadPrivateRecords(root);

assert.ok(dataset && Array.isArray(dataset.records), 'records dataset must be present');
assert.equal(dataset.schemaVersion, 4, 'dataset schema version must declare evidence-backed public image eligibility and enriched records');
const records = dataset.records;
assert.ok(records.length >= 164, 'the cumulative dataset includes the mathematics, statistics and chemistry batches');
const counts = records.reduce((acc, item) => (acc[item.type] = (acc[item.type] || 0) + 1, acc), {});
for (const [type, minimum] of Object.entries({ definition: 151, company: 3, brand: 4, device: 3, product: 3 })) {
  assert.ok(counts[type] >= minimum, `expected at least ${minimum} ${type} records`);
}
const ids = new Set(records.map(item => item.id));
const definitionIds = [
  'graphics-processing-unit','random-access-memory','hard-disk-drive','solid-state-drive','nvme',
  'motherboard','chipset','bios-firmware','uefi','pcie','usb','thunderbolt','ethernet','wi-fi',
  'bluetooth','file-system','kernel','virtualization','cloud-computing','database',
  'application-programming-interface','cybersecurity','artificial-intelligence','machine-learning'
];
const cpuArchitectureIds = [
  'isa','microarchitecture','processor-core','hardware-thread','clock-frequency','instructions-per-cycle',
  'cpu-cache','cache-coherence','instruction-pipeline','out-of-order-execution','branch-prediction','simd',
  'simultaneous-multithreading','numa'
];
const cpuArchitectureBatch = records.filter(item => cpuArchitectureIds.includes(item.id));
assert.equal(cpuArchitectureBatch.length, 14, 'the CPU architecture batch is merged once with no missing or duplicate records');
for (const item of cpuArchitectureBatch) {
  assert.equal(item.type, 'definition');
  assert.equal(item.category, 'definitions');
  assert.equal(item.imageStatus, 'conceptual-no-photograph');
  assert.equal(item.image, undefined);
  assert.equal(item.userProvidedImage, undefined);
  assert.ok(item.icon && item.aliases?.length >= 2 && item.tags?.length >= 3);
  assert.equal(item.sections.length, 4);
  assert.ok(item.sources.length >= 2);
  assert.equal(item.contentStatus, 'Published');
  for (const section of item.sections) {
    assert.ok(section.body.length > 140 && section.bodyEn.length > 140);
    assert.ok(section.sourceIds.length >= 2);
  }
}
const newDefinitions = records.filter(item => definitionIds.includes(item.id));
assert.equal(newDefinitions.length, 24, 'the first computing terminology batch adds 24 distinct definition records');
for (const item of newDefinitions) {
  assert.equal(item.type, 'definition');
  assert.equal(item.category, 'definitions');
  assert.equal(item.imageStatus, 'conceptual-no-photograph', `${item.id} must not use an unrelated product photo`);
  assert.equal(item.image, undefined, `${item.id} must not pretend to have a product photograph`);
  assert.equal(item.userProvidedImage, undefined);
  assert.ok(item.icon && item.aliases?.length >= 2 && item.tags?.length >= 3);
  assert.equal(item.sections.length, 4, `${item.id} needs four substantive topic sections`);
  assert.ok(item.sources.length >= 2, `${item.id} needs at least two sources`);
  for (const section of item.sections) {
    assert.ok(section.body.length > 140 && section.bodyEn.length > 140, `${item.id}/${section.title} must be substantive in both languages`);
    assert.ok(section.sourceIds.length >= 2, `${item.id}/${section.title} must cite supporting references`);
  }
  assert.equal(item.contentStatus, 'Published', `${item.id} must not be self-published without editorial review`);
}
assert.equal(ids.size, records.length, 'record IDs must be unique');
for (const item of records) {
  assert.ok(item.title && item.titleEn && item.summary && item.summaryEn, `bilingual title/summary required: ${item.id}`);
  assert.ok(item.description && item.descriptionEn, `bilingual description required: ${item.id}`);
  assert.ok(Array.isArray(item.sources) && item.sources.length > 0, `each record must have a source: ${item.id}`);
  assert.ok(item.lastVerified, `last verification date required: ${item.id}`);
  assert.ok(item.imageStatus && item.imageNote && item.imageNoteEn, `image status and bilingual notes required: ${item.id}`);
  if (item.image?.kind === 'photograph' && item.image.reusePermissionType === 'cc0') {
    assert.match(item.imageStatus, /^verified-real-photo-cc0/, `CC0 image status must agree with the primary photograph metadata: ${item.id}`);
  }
  if (item.image?.kind === 'official-product-image') {
    assert.equal(item.image.sourceType, 'official-hp-remote', `manufacturer image must be explicitly marked as remote: ${item.id}`);
    assert.equal(item.image.publicDisplayAllowed, false, `unlicensed manufacturer images must not be displayed publicly: ${item.id}`);
    assert.equal(item.image.reusePermissionType, 'not-cleared', `manufacturer hotlinks need an explicit rights state: ${item.id}`);
    assert.equal(item.image.remoteSourceOnly, true, `remote source must not be claimed as a locally bundled asset: ${item.id}`);
    assert.equal(item.image.generated, false, `generated images are prohibited: ${item.id}`);
    assert.ok(/^https:\/\//.test(item.image.sourceUrl) && /^https:\/\//.test(item.image.originalUrl), `official manufacturer image URLs must be HTTPS: ${item.id}`);
    assert.equal(item.image.width, undefined, `manufacturer dimensions must not be invented: ${item.id}`);
    assert.equal(item.image.height, undefined, `manufacturer dimensions must not be invented: ${item.id}`);
    assert.ok(item.image.modelTitle && item.image.lastReviewedAt && item.image.freshnessNote, `official image needs model and review metadata: ${item.id}`);
  } else if (item.image) {
    assert.equal(item.image.kind, 'photograph', `knowledge image must be a real photograph: ${item.id}`);
    assert.equal(item.image.generated, false, `generated images are prohibited: ${item.id}`);
    assert.ok(['cc0', 'public-domain', 'explicit-permission'].includes(item.image.reusePermissionType), `photo must have an allowed, explicitly recorded reuse basis: ${item.id}`);
    assert.ok(item.image.licenseEvidenceUrl && /^https:\/\//.test(item.image.licenseEvidenceUrl), `item-level rights evidence URL required: ${item.id}`);
    assert.equal(item.image.publicDisplayAllowed, true, `licensed public photographs must be explicitly approved: ${item.id}`);
    assert.equal(item.image.rightsStatus, 'license-verified-cc0', `CC0 rights status must be explicit: ${item.id}`);
    if (item.image.reusePermissionType === 'cc0') assert.ok(item.image.license.startsWith('CC0'), `CC0 status must match the displayed licence: ${item.id}`);
    if (item.image.reusePermissionType === 'public-domain') assert.match(item.image.license, /Public domain/i, `Public Domain status must match the displayed licence: ${item.id}`);
    if (item.image.reusePermissionType === 'explicit-permission') assert.ok(item.image.permissionEvidencePath && item.image.permissionHolder && Array.isArray(item.image.permissionScope) && item.image.permissionScope.includes('website') && item.image.permissionScope.includes('commercial'), `written permission must identify holder, proof and commercial website scope: ${item.id}`);
    assert.match(item.image.photoDate || '', /^\d{4}-\d{2}-\d{2}$/, `photo date from source required: ${item.id}`);
    assert.ok(['within-2024-2026-window', 'historical-example', 'refresh-recommended'].includes(item.image.freshnessStatus), `freshness assessment required: ${item.id}`);
    assert.ok(item.image.freshnessNote && item.image.freshnessNoteEn && item.image.lastReviewedAt, `freshness note and last review date required: ${item.id}`);
    assert.ok(item.image.width >= 3840 || item.image.height >= 3840, `original image must have a 4K long edge: ${item.id}`);
    assert.ok(item.image.width * item.image.height >= 8294400, `original image must be at least 8.29 MP: ${item.id}`);
    assert.ok(/^https:\/\//.test(item.image.sourceUrl), `photo source page must be an HTTPS page: ${item.id}`);
    assert.ok(/^https:\/\//.test(item.image.originalUrl), `original image URL must be an HTTPS asset: ${item.id}`);
    assert.ok(item.image.creator && item.image.width && item.image.height && item.image.verifiedAt, `photo metadata incomplete: ${item.id}`);
  } else if (item.userProvidedImage) {
    const image = item.userProvidedImage;
    assert.ok(image.assetPath && image.originalUrl && image.cardAssetPath, `user-provided image derivatives required: ${item.id}`);
    assert.ok(image.width > 0 && image.height > 0 && image.displayWidth <= image.width && image.displayHeight <= image.height, `user image must not be artificially upscaled: ${item.id}`);
    assert.equal(image.rightsStatus, 'owner-supplied-rights-unverified', `owner-supplied image provenance remains internal: ${item.id}`);
  } else {
    assert.ok(['pending-exact-4k-license-cleared-photo','pending-exact-model-photo','conceptual-no-photograph'].includes(item.imageStatus), `missing photograph state must be explicit and appropriate: ${item.id}`);
  }
  const sourceIds = new Set(item.sources.map(source => source.id));
  assert.equal(sourceIds.size, item.sources.length, `source IDs must be unique within ${item.id}`);
  for (const source of item.sources) {
    assert.ok(source.id, `stable source ID required: ${item.id}`);
    assert.ok(/^https:\/\//.test(source.url), `source must use HTTPS: ${item.id}`);
    assert.ok(source.publisher && source.title && source.usedFor && source.verifiedAt, `source metadata incomplete: ${item.id}`);
  }
  for (const section of item.sections || []) {
    assert.ok(Array.isArray(section.sourceIds) && section.sourceIds.length > 0, `every content section must cite its supporting source(s): ${item.id}/${section.title}`);
    for (const sourceId of section.sourceIds) assert.ok(sourceIds.has(sourceId), `section references an unknown source: ${item.id}/${section.title}/${sourceId}`);
  }
  for (const relation of item.relatedIds || []) assert.ok(ids.has(relation), `broken related record ${item.id} -> ${relation}`);
}
for (const file of ['catalog.html', 'record.html']) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(html.includes('src/records-data.js'), `${file} must load record data before the page controller`);
  assert.ok(html.includes('src/pages.js'), `${file} must load the page controller`);
  assert.ok(html.includes('src/pages.css'), `${file} must load internal page styles`);
  assert.ok(html.includes('id="mainNavigation"'), `${file} must expose responsive navigation`);
  assert.ok(html.includes('data-t="navLibrary"'), `${file} must translate the knowledge-library link`);
}
const pages = fs.readFileSync(path.join(root, 'src/pages.js'), 'utf8');
assert.ok(pages.includes('function renderCatalog()'), 'catalog page renderer must exist');
assert.ok(pages.includes('function renderRecord(type,id)'), 'record profile renderer must exist');
assert.ok(pages.includes('record-section-sources') && pages.includes('section.sourceIds'), 'supporting official/scientific references must appear beside the content sections they support');
assert.ok(pages.includes('function allIndexed()'), 'reference records must be added to advanced search');
assert.ok(pages.includes('data-toggle-save'), 'records must use the saved-items interaction');
assert.ok(pages.includes('data-share'), 'records must use the share interaction');
assert.ok(pages.includes('conceptual-no-photograph') && pages.includes('record-concept-card') && pages.includes('record-concept-panel'), 'abstract definitions must render explicit conceptual visuals rather than pending product-photo placeholders');
const schemaBuilder = fs.readFileSync(path.join(root, 'src/record-schema.js'), 'utf8');
assert.ok(schemaBuilder.includes('DefinedTerm') && schemaBuilder.includes('Organization') && schemaBuilder.includes('Brand') && schemaBuilder.includes('Product'), 'type-aware schema.org entity types must be available');
const app = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
assert.ok(app.includes('window.FUNCTIVO_RECORDS'), 'home search must load the reference dataset');
assert.ok(app.includes('data-search-record'), 'home suggestions must link directly to record pages');
assert.ok(app.includes('FEATURED_RECORD_IDS'), 'homepage editorial cards must be sourced from curated record IDs');
assert.ok(app.includes('target.searchParams.set("id", record.slug || record.id)'), 'homepage editorial cards must link to stable slug record profiles');
assert.ok(app.includes('record.sources?.[0]?.publisher'), 'homepage cards must show the real cited publisher instead of invented authors');
assert.ok(app.includes('formatVerifiedDate(record.lastVerified)'), 'homepage cards must show the last verification date');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(home.includes('latest-grid stack-cards'), 'homepage latest-content area must use the stack-card layout');
const styles = fs.readFileSync(path.join(root, 'src/styles.css'), 'utf8');
assert.ok(styles.includes('.stack-card::before') && styles.includes('.stack-card::after'), 'stack-card layered styling must exist');
assert.ok(styles.includes('@media (max-width: 640px)'), 'stack cards must include a mobile layout');
const photoCount = records.filter(item => item.image?.kind === 'photograph').length;
const officialImageCount = records.filter(item => item.image?.kind === 'official-product-image').length;
const pendingCount = records.filter(item => !item.image && !item.userProvidedImage && item.imageStatus !== 'conceptual-no-photograph').length;
assert.equal(photoCount, 11, 'nine existing CC0 photographs plus exact Canon and AMD model photographs must be recorded');
assert.equal(officialImageCount, 3, 'official HP image references must remain identifiable but not publicly embedded');
assert.equal(pendingCount, 2, 'MacBook M4 and Apple M4 chip retain honest exact-photo placeholders');
assert.equal(records.filter(item => item.image?.kind === 'photograph' && item.image?.freshnessStatus === 'within-2024-2026-window').length, 11, 'all CC0 photographs must now be within the preferred 2024–2026 image window');
assert.equal(records.filter(item => item.image?.freshnessStatus === 'historical-example').length, 0, 'no stale historical photos should remain in active image slots');
assert.equal(records.filter(item => item.image?.freshnessStatus === 'refresh-recommended').length, 0, 'all previously stale active photos should be refreshed');
assert.ok(pages.includes('function recordPhotoCard(x)'), 'knowledge record cards must use subject-specific real photographs when verified');
assert.ok(pages.includes('function recordPublicImage(x)'), 'public image renderer must gate photographs using explicit rights evidence');
assert.ok(pages.includes('function recordImageReference(x)'), 'unlicensed image links must be available as external references only');
assert.ok(pages.includes('publicDisplayAllowed===true'), 'public photo display must require explicit public-display approval');
assert.ok(pages.includes('logo.publicDisplayAllowed===true'), 'brand logos must require reuse rights before public rendering');
assert.ok(pages.includes('function recordPhotoPanel(x)'), 'knowledge record profiles must expose photo source and resolution');
assert.ok(pages.includes('photo-source-actions') && pages.includes('Open full-resolution image'), 'record profile must link the image source and original full-resolution file');
assert.ok(!pages.includes('Source & rights evidence') && !pages.includes('Reuse permission') && !pages.includes('photo-license-link'), 'image rights labels must not appear in visitor-facing record profiles');
assert.ok(pages.includes('Photo date reported by source') && pages.includes('photoDateBasisLabel') && pages.includes('Last reviewed') && pages.includes('photoFreshnessLabel'), 'record profile must display photo date, freshness and last review metadata');
assert.ok(!pages.includes('assets/illustrations/'), 'knowledge record cards and profiles must not reuse the old illustrative SVG images');
const exactPhotoGroups = new Map();
for (const item of records.filter(item => item.image?.kind === 'photograph')) {
  const key = item.image.cardUrl;
  const idsForImage = exactPhotoGroups.get(key) || [];
  idsForImage.push(item.id);
  exactPhotoGroups.set(key, idsForImage);
}
for (const [imageUrl, idsForImage] of exactPhotoGroups) {
  const canonReuseGroup = idsForImage.length === 3 && ['canon-inc','brand-canon','device-canon-eos-r5-mark-ii'].every(id => idsForImage.includes(id));
  assert.ok(idsForImage.length === 1 || canonReuseGroup || (idsForImage.length === 2 && idsForImage.includes('apple-inc') && idsForImage.includes('brand-apple')) || (idsForImage.length === 2 && idsForImage.includes('brand-canon') && idsForImage.includes('device-canon-eos-r5-mark-ii')) || (idsForImage.length === 2 && idsForImage.includes('central-processing-unit') && idsForImage.includes('product-amd-ryzen-5-9600x')), `shared image must be justified by exact same subject: ${idsForImage.join(', ')}`);
}
assert.ok(records.filter(item => item.image?.kind === 'photograph').every(item => item.image.cardWidth === 1280 && item.image.displayWidth * item.image.displayHeight >= 8294400 && Math.max(item.image.displayWidth, item.image.displayHeight) >= 3840), 'bundled CC0 photographs use 1280px thumbnails and 4K+ detail displays; official HP remote image dimensions remain unclaimed');
const photoSync = fs.readFileSync(path.join(root, 'scripts', 'sync_knowledge_images.py'), 'utf8');
assert.ok(photoSync.includes('jpeg_dimensions') && photoSync.includes('MIN_PIXELS') && photoSync.includes('resolve_imageinfo') && photoSync.includes('--dry-run') && photoSync.includes('upload.wikimedia.org') && photoSync.includes('CC0 1.0'), 'local image sync must resolve Commons filenames, validate 4K display derivatives, rights and trusted hosts');
const photoDocs = fs.readFileSync(path.join(root, 'docs', 'KNOWLEDGE-IMAGE-STANDARD-AND-REGISTER.md'), 'utf8');
assert.ok(photoDocs.includes('4K') && photoDocs.includes('CC0') && photoDocs.includes('الإذن الصريح') && photoDocs.includes('السجلات التي لا تملك صورة معتمدة'), 'photo policy and pending-photo register must be documented');

assert.ok(records.slice(0, 164).every(item => (item.sections || []).length >= 3), 'baseline records must provide at least three substantive bilingual content sections');
assert.ok(records.every(item => (item.sections || []).length >= (item.type === 'definition' ? 2 : 1)), 'every definition must have at least two sections and every record at least one bilingual content section');
assert.ok(records.every(item => item.sources.length >= (item.type === 'definition' ? 2 : 1)), 'every record must cite at least its schema minimum sources');
assert.ok(records.find(item=>item.id==='device-canon-eos-r5-mark-ii')?.image?.subjectMatch==='exact-model', 'Canon EOS R5 Mark II must use its exact licensed photograph');
assert.ok(records.find(item=>item.id==='product-amd-ryzen-5-9600x')?.image?.subjectMatch==='exact-model-internal-die', 'Ryzen 5 9600X must use its exact licensed die-shot');
assert.ok(records.filter(item=>item.image?.kind==='official-product-image').every(item=>item.image.publicDisplayAllowed===false), 'unlicensed HP hotlinks must not be rendered publicly');
console.log(`PASS: ${records.length} bilingual enriched records, ${photoCount} evidence-backed CC0 photographs, ${officialImageCount} suppressed manufacturer hotlinks, ${pendingCount} exact-photo pending records, sources, relationships and public-rights gating.`);

const policy = fs.readFileSync(path.join(root, 'src/content-policy.js'), 'utf8');
assert.ok(policy.includes('record.contentStatus === \"Published\"'), 'only explicitly Published records may be public');
