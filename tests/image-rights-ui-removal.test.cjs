const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const pages = fs.readFileSync(path.join(root, 'src', 'pages.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'src', 'pages.css'), 'utf8');
const gallery = fs.readFileSync(path.join(root, 'docs', 'knowledge-image-gallery.html'), 'utf8');
const publicRecords = fs.readFileSync(path.join(root, 'src', 'records-data.js'), 'utf8');
const privateRecords = fs.readFileSync(path.join(root, 'server', 'private', 'records-data.json'), 'utf8');
const policies = fs.readFileSync(path.join(root, 'src', 'policies.js'), 'utf8');

for (const [name, source] of [['page templates', pages], ['page styles', css], ['image gallery', gallery]]) {
  for (const forbidden of [
    'photo-license-badge',
    'photo-owner-rights-notice',
    'photo-license-link',
    'source-licence-note',
    'حقوق إعادة الاستخدام',
    'إذن إعادة الاستخدام',
    'إثبات الحقوق',
    'Reuse permission',
    'Reuse rights not independently verified',
    'Source & rights evidence',
    'الحقوق تحتاج تأكيدًا'
  ]) {
    assert.ok(!source.includes(forbidden), `${name} must not render the image-rights notice: ${forbidden}`);
  }
}

assert.ok(privateRecords.includes('rightsStatus'), 'internal image-rights audit metadata must remain in the private source');
assert.ok(privateRecords.includes('licenseUrl'), 'internal source/license references must remain in the private source');
assert.ok(!publicRecords.includes('rightsStatus'), 'private image-rights audit metadata must not be exposed in the public projection');
assert.ok(policies.includes('حقوق النشر والإبلاغ'), 'the general legal/copyright policy page remains intact');
assert.ok(pages.includes('مصدر الصورة') && pages.includes('فتح الصورة كاملة الدقة'), 'neutral image source and original-file actions remain available');

console.log('PASS: image rights labels and notices are absent from image UI/gallery; internal audit metadata and general policies are retained.');
