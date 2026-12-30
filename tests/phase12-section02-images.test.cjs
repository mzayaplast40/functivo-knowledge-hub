const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const dataset = loadPrivateRecords(root);
const records = dataset.records;
const byId = Object.fromEntries(records.map(record => [record.id, record]));
const exists = p => fs.existsSync(path.join(root, p));
const quarantineManifest = JSON.parse(fs.readFileSync(path.join(root, 'server/private/image-rights-quarantine/QUARANTINE-MANIFEST-SHA256.json'), 'utf8'));
const omittedOriginals = new Map((quarantineManifest.omittedOversizedOriginals || []).map(entry => [entry.quarantinedPath, entry]));

const companyAndBrandIds = ['apple-inc','hp-inc','canon-inc','brand-apple','brand-hp','brand-hp-laserjet','brand-canon'];
for (const id of companyAndBrandIds) {
  const record = byId[id];
  assert.ok(record, `missing Section 02 record ${id}`);
  assert.ok(record.brandLogo && exists(record.brandLogo.assetPath), `brand logo source asset must be preserved privately for ${id}`);
  assert.ok(record.brandLogo.assetPath.startsWith('server/private/image-rights-quarantine/'), `unverified brand logo must remain private for ${id}`);
  assert.ok(record.brandLogo.alt && record.brandLogo.altEn, `brand logo must have bilingual alternative text for ${id}`);
  assert.equal(record.brandLogo.publicDisplayAllowed, false, `unlicensed uploaded logo must remain hidden from public pages: ${id}`);
}

const expectedPrimary = {
  'apple-inc': 'Apple_Park_aerial_view,_June_2024.jpg',
  'hp-inc': "Bill Hewlett's office.jpg",
  'canon-inc': 'Canon EOS R5 Mark II (front, no body cap).jpg',
  'brand-apple': 'Apple_Park_aerial_view,_June_2024.jpg',
  'brand-hp': '15.6" Ноутбук HP Laptop 15s-eq1319ur чёрный.jpg',
  'brand-canon': 'Canon EOS R5 Mark II (front, no body cap).jpg'
};
for (const [id, filename] of Object.entries(expectedPrimary)) {
  assert.equal(byId[id].image?.filename, filename, `verified existing primary photo must remain in place for ${id}`);
  assert.ok(byId[id].image?.assetPath && byId[id].image?.cardAssetPath, `primary photo paths must remain configured for ${id}`);
  assert.equal(byId[id].userProvidedImage, undefined, `new upload must not override the verified primary image for ${id}`);
}

const galleryExpectations = {
  'apple-inc': ['apple-park-display.webp'],
  'hp-inc': ['hp-inc-building-display.webp'],
  'canon-inc': ['canon-inc-building-display.webp'],
  'brand-apple': ['apple-iphone-17-pro-display.webp'],
  'brand-hp': ['hp-spectre-laptop-display.webp','hp-smart-tank-530-display.webp','hp-laserjet-generic-printer-display.webp'],
  'brand-canon': ['canon-eos-5d-supplied-display.webp']
};
for (const [id, expectedAssets] of Object.entries(galleryExpectations)) {
  const gallery = byId[id].imageGallery || [];
  assert.equal(gallery.length, expectedAssets.length, `all uploaded gallery source records must be preserved for ${id}`);
  for (const name of expectedAssets) {
    const item = gallery.find(entry => entry.assetPath.endsWith(name));
    assert.ok(item, `missing gallery asset ${name} in ${id}`);
    for (const key of ['assetPath','originalUrl','cardAssetPath','alt','altEn','caption','captionEn']) assert.ok(item[key], `${id}/${name} missing ${key}`);
    assert.ok(item.assetPath.startsWith('server/private/image-rights-quarantine/'), `${id}/${name} display path must be private`);
    assert.ok(item.originalUrl.startsWith('server/private/image-rights-quarantine/'), `${id}/${name} original path must be private`);
    assert.ok(item.cardAssetPath.startsWith('server/private/image-rights-quarantine/'), `${id}/${name} card path must be private`);
    const originalPreservedOrDocumented = exists(item.originalUrl) || Boolean(
      omittedOriginals.get(item.originalUrl)?.publicExposure === 'blocked' &&
      !exists(omittedOriginals.get(item.originalUrl)?.originalPublicPath)
    );
    assert.ok(exists(item.assetPath) && originalPreservedOrDocumented && exists(item.cardAssetPath), `${id}/${name} originals and derivatives remain preserved or policy-documented`);
    assert.ok(item.width > 0 && item.height > 0, `${id}/${name} original dimensions required`);
    assert.equal(item.publicDisplayAllowed, false, `${id}/${name} lacks documented public reuse permission and must not be displayed`);
    assert.ok(item.displayWidth <= item.width && item.displayHeight <= item.height, `${id}/${name} display image must not upscale`);
    assert.ok(item.cardWidth <= item.width && item.cardHeight <= item.height, `${id}/${name} card image must not upscale`);
  }
}

// Exact model mismatches must remain clearly separated from the model-specific primary slots.
const hpGallery = byId['brand-hp'].imageGallery;
assert.match(hpGallery.find(x => x.titleEn.includes('Spectre')).captionEn, /not the HP Laptop 15s-eq1319ur/i);
assert.match(hpGallery.find(x => x.titleEn.includes('Smart Tank')).captionEn, /ink-tank printer, not an HP LaserJet/i);
assert.match(hpGallery.find(x => x.altEn.includes('multifunction printer')).captionEn, /No model number or clear LaserJet mark is visible/i);
assert.match(byId['brand-apple'].imageGallery[0].captionEn, /iPhone 17 Pro/i);
assert.match(byId['brand-canon'].imageGallery[0].captionEn, /Canon EOS 5D camera, not a Canon EOS R5 Mark II/i);
assert.equal(byId['brand-hp-laserjet'].image?.kind, 'official-product-image', 'HP LaserJet family must use the official HP Store 4102fdw image');
assert.equal(byId['brand-hp-laserjet'].image?.modelTitle, 'HP LaserJet Pro MFP 4102fdw (4000 Series)', 'family hero must identify the exact pictured series');
assert.equal(byId['brand-hp-laserjet'].image?.sourceType, 'official-hp-remote', 'image must load from the official HP asset URL');
assert.equal(byId['brand-hp-laserjet'].image?.remoteSourceOnly, true, 'remote image must not be claimed as a locally bundled file');
assert.match(byId['brand-hp-laserjet'].image?.displayUrl || '', /es-es\/shop\/Html\/Merch\/Images\/c08611742_1750x1285\.jpg$/, 'current HP official LaserJet 4000 image is required');
assert.equal(byId['brand-hp-laserjet'].userProvidedImage ?? null, null, 'generic user printer must not be used as the LaserJet profile hero');
assert.equal(byId['brand-hp-laserjet'].imageStatus, 'official-hp-remote-image-hp-laserjet-pro-mfp-4102fdw');
assert.ok(byId['brand-hp-laserjet'].imageReference?.url, 'official HP LaserJet reference remains available');

const render = fs.readFileSync(path.join(root, 'src/pages.js'), 'utf8');
assert.ok(render.includes('function recordBrandIdentity(x)'), 'record page must render approved company/brand identities');
assert.ok(render.includes('function recordImageGallery(x)'), 'record page must render rights-cleared supplementary photographs only');
assert.ok(render.includes('recordBrandIdentity(x)') && render.includes('recordImageGallery(x)'), 'brand identity and approved galleries must be integrated into page renderer');
assert.ok(render.includes('logo.publicDisplayAllowed===true') && render.includes('logo.licenseEvidenceUrl'), 'uploaded logos require rights evidence before public display');
assert.ok(render.includes('item.publicDisplayAllowed===true') && render.includes('item.licenseEvidenceUrl'), 'supplementary images require rights evidence before public display');
assert.ok(render.includes('function recordPhotoPanel(x)'), 'existing verified primary photos must retain the standard record image panel');
const css = fs.readFileSync(path.join(root, 'src/pages.css'), 'utf8');
for (const token of ['.record-brand-identity','.record-brand-logo','.record-image-gallery-grid','@media(max-width:700px)']) assert.ok(css.includes(token), `responsive style missing ${token}`);

const logoFiles = [
  'server/private/image-rights-quarantine/assets/knowledge-logos/user-provided/section-02/apple-mark-white.png',
  'server/private/image-rights-quarantine/assets/knowledge-logos/user-provided/section-02/hp-mark.png',
  'server/private/image-rights-quarantine/assets/knowledge-logos/user-provided/section-02/canon-wordmark-white.png'
];
for (const p of logoFiles) assert.ok(exists(p), `logo asset missing: ${p}`);
const imageDir = path.join(root,'server/private/image-rights-quarantine/assets/knowledge-images/user-provided/section-02');
const originalUploads = fs.readdirSync(imageDir).filter(name => name.endsWith('-original.jpg') || name.endsWith('-original.jpeg') || name.endsWith('-original.webp') || name.endsWith('-original.png'));
const documentedOmittedSection02 = (quarantineManifest.omittedOversizedOriginals || []).filter(entry => entry.quarantinedPath.includes('/section-02/') && entry.publicExposure === 'blocked' && !exists(entry.originalPublicPath));
assert.equal(originalUploads.length + documentedOmittedSection02.length, 11, 'all eight user-supplied photographic/product files and three logo originals must be preserved or policy-documented in private quarantine');

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'docs/phase12/SECTION-02-IMAGE-INSTALL-MANIFEST.json'), 'utf8'));
assert.equal(manifest.uploadedFiles, 11);
assert.equal(manifest.logos.length, 3);
assert.equal(manifest.preservedVerifiedMainImages.length, 6);
assert.ok(manifest.pendingExactImageRecords.some(x => x.record === 'device-hp-laserjet-4103fdw'), 'exact HP 4103fdw photo remains pending public reuse permission');
assert.deepEqual(manifest.publicGalleryAssignments || {}, {}, 'unlicensed user uploads must not be treated as public gallery assets');
const hp4103 = byId['device-hp-laserjet-4103fdw'];
assert.equal(hp4103.image?.modelTitle, 'HP LaserJet Pro MFP 4103fdw (2Z629A)');
assert.equal(hp4103.image?.sourceType, 'official-hp-remote');
assert.equal(hp4103.imageReference?.kind, 'official-external-reference');
assert.equal(hp4103.imageReference?.embedded, false);
assert.match(hp4103.imageReference?.reusePermission || '', /not-established-for-republication/);
assert.equal(manifest.hpLaserJetCurrentImage.modelShown, 'HP LaserJet Pro MFP 4102fdw (2Z624F)');
assert.equal(manifest.hpLaserJetCurrentImage.binaryIncludedInZip, false);
assert.equal(manifest.withheldGalleryAssignments['brand-hp'].length, 3, 'unlicensed HP supplementary photos are preserved but withheld from the public gallery');
console.log('PASS: 3 uploaded logo assets and 8 uploaded photos are preserved but withheld; 6 licensed primary images remain, gallery/logo rights gates are active, and HP 4102fdw/4103fdw references remain distinct.');
