const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const dataset = loadPrivateRecords(root);
const records = dataset.records;
const byId = new Map(records.map(record => [record.id, record]));
const expected = {
  'javascript-language': { width: 4504, height: 2524, kind: 'photograph', original: 'assets/knowledge-images/user-provided/section-01-javascript-original.jpg' },
  'operating-system': { width: 736, height: 736, kind: 'product-visual', original: 'assets/knowledge-images/user-provided/section-01-operating-system-original.jpg' },
  'central-processing-unit': { width: 736, height: 736, kind: 'illustration', original: 'assets/knowledge-images/user-provided/section-01-cpu-illustration-original.jpg' }
};
for (const [id, spec] of Object.entries(expected)) {
  const record = byId.get(id);
  assert.ok(record, `record exists: ${id}`);
  const image = record.userProvidedImage;
  const verified = record.image;
  assert.ok(image, `owner-provided image remains archived: ${id}`);
  assert.equal(image.sourceType, 'user-uploaded');
  assert.equal(image.kind, spec.kind);
  assert.equal(image.width, spec.width);
  assert.equal(image.height, spec.height);
  assert.ok(image.assetPath.startsWith('server/private/image-rights-quarantine/'), `unverified source is stored privately: ${id}`);
  assert.ok(image.assetPath.endsWith(path.basename(spec.original)), `quarantined file identity is preserved: ${id}`);
  assert.equal(image.publicDisplayAllowed, false);
  assert.equal(image.reusePermissionType, 'not-cleared');
  assert.equal(image.rightsStatus, 'owner-supplied-rights-unverified');
  assert.equal(image.upscaled, false);
  assert.ok(fs.existsSync(path.join(root, image.assetPath)), `original upload remains preserved privately: ${id}`);
  assert.ok(image.cardAssetPath.startsWith('server/private/image-rights-quarantine/'), `derivative is stored privately: ${id}`);
  assert.ok(fs.existsSync(path.join(root, image.cardAssetPath)), `uploaded derivative remains preserved privately: ${id}`);
  assert.ok(image.cardWidth <= image.width && image.cardHeight <= image.height, `uploaded derivative is not upscaled: ${id}`);
  assert.ok(image.alt && image.altEn && image.caption && image.captionEn, `bilingual upload text: ${id}`);
  assert.ok(verified, `verified replacement photograph is configured: ${id}`);
  assert.equal(verified.kind, 'photograph');
  assert.equal(verified.generated, false);
  assert.equal(verified.reusePermissionType, 'cc0');
  assert.ok(Math.max(verified.width, verified.height) >= 3840 && verified.width * verified.height >= 8294400, `verified photograph is native 4K+: ${id}`);
  assert.ok(verified.sourceUrl && verified.displayUrl && verified.cardUrl, `photo source and responsive URLs exist: ${id}`);
}
assert.match(byId.get('central-processing-unit').userProvidedImage.caption, /لا يمثل صورة مجهرية|لا يُمثل صورة مجهرية/);
assert.match(byId.get('central-processing-unit').userProvidedImage.captionEn, /not a silicon-die micrograph/i);
const pages = fs.readFileSync(path.join(root, 'src/pages.js'), 'utf8');
assert.ok(pages.includes('function recordPublicImage(x)'), 'public record images must pass through a single rights gate');
assert.ok(pages.includes('image.publicDisplayAllowed===true') && pages.includes('image.licenseEvidenceUrl'), 'public record photographs require explicit license evidence and approval');
assert.ok(pages.includes('const image=recordPublicImage(x)'), 'both record cards and detail panels must use only rights-cleared images');
assert.ok(!pages.includes('Reuse rights not independently verified') && !pages.includes('حقوق إعادة الاستخدام'), 'image rights notices are removed from the visitor-facing photo UI');
assert.ok(!pages.includes('photo-license-badge') && !pages.includes('photo-owner-rights-notice'), 'no rights or upload badge is overlaid on user-provided photos');
assert.equal(byId.get('javascript-language').userProvidedImage.rightsStatus, 'owner-supplied-rights-unverified', 'internal audit metadata is retained without displaying a notice on the image');
const css = fs.readFileSync(path.join(root, 'src/pages.css'), 'utf8');
assert.ok(css.includes('.record-photo-visual.user-provided-photo img') && css.includes('object-fit: contain'), 'user-provided images preserve their full frame');
const gallery = fs.readFileSync(path.join(root, 'docs', 'knowledge-image-gallery.html'), 'utf8');
assert.ok(gallery.includes('const publicImage = image => Boolean(') && gallery.includes('image.publicDisplayAllowed === true'), 'image audit gallery only renders explicitly licensed and approved photographs');
assert.ok(gallery.includes('const withheld = records.filter(record => !publicImage(record.image))'), 'unlicensed and unresolved records are listed without embedding their files');
assert.ok(gallery.includes('noindex,nofollow'), 'image audit gallery must not be indexed as public content');
assert.ok(gallery.includes('const contextual = records.flatMap'), 'audit gallery includes verified contextual CC0 photographs separately');
const contextualPhotos = records.flatMap(record => (record.imageGallery || []).filter(item => item && item.kind === 'photograph' && item.generated === false && item.reusePermissionType === 'cc0' && item.publicDisplayAllowed === true && item.licenseEvidenceUrl));
assert.equal(contextualPhotos.length, 1, 'only the semiconductor context photograph is publicly enabled; the identifiable student group photo remains withheld pending release review');
assert.ok(contextualPhotos.every(item => item.role && item.role.startsWith('contextual-')), 'context photos are explicitly marked as not exact product photos');
assert.ok(pages.includes('item.kind==="photograph"&&item.generated===false&&item.reusePermissionType==="cc0"'), 'public supplementary gallery suppresses unverified and non-photographic uploads');
assert.ok(pages.includes('img.removeAttribute("srcset");img.removeAttribute("sizes")'), 'remote fallback clears missing local responsive candidates before loading the Commons image');
assert.ok(!gallery.includes('الحقوق تحتاج تأكيدًا') && !gallery.includes('const rights ='), 'image gallery contains no visible rights notice');
console.log('PASS: three section-01 uploads preserved but fallback-only; verified native-4K CC0 photographs are preferred and image rights data remains in the audit.');
