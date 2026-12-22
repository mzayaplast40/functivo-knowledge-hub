const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const moduleDir = path.join(root, 'integration-kit', 'membership-carousel');
const css = fs.readFileSync(path.join(moduleDir, 'functivo-membership-carousel.css'), 'utf8');
const js = fs.readFileSync(path.join(moduleDir, 'functivo-membership-carousel.js'), 'utf8');
const demo = fs.readFileSync(path.join(moduleDir, 'membership-carousel.demo.html'), 'utf8');
const guide = fs.readFileSync(path.join(moduleDir, 'README-AR.md'), 'utf8');

test('membership carousel assets exist and are isolated', () => {
  for (const file of [
    'functivo-membership-carousel.css',
    'functivo-membership-carousel.js',
    'membership-carousel.data.example.js',
    'membership-carousel.demo.html',
    'README-AR.md'
  ]) {
    assert.ok(fs.existsSync(path.join(moduleDir, file)), `${file} should exist`);
  }
  assert.match(css, /\.fct-membership-carousel/);
  assert.doesNotMatch(css, /(^|\s)(body|html)\s*\{/);
});

test('fixed clipping frame and centered side arrows are defined', () => {
  assert.match(css, /\.fct-membership-carousel__frame\s*\{[^}]*overflow:\s*hidden/s);
  assert.match(css, /\.fct-membership-carousel__arrow\s*\{[^}]*top:\s*50%/s);
  assert.match(css, /inset-inline-start/);
  assert.match(css, /inset-inline-end/);
});

test('carousel provides RTL/LTR, reduced-motion and keyboard support', () => {
  assert.match(js, /this\.dir === "rtl"/);
  assert.match(js, /ArrowLeft/);
  assert.match(js, /ArrowRight/);
  assert.match(js, /prefers-reduced-motion/);
  assert.match(css, /prefers-reduced-motion/);
});

test('carousel avoids fabricated member records in the empty state and demo', () => {
  assert.match(js, /No cards to display yet/);
  assert.match(js, /لا توجد بطاقات لعرضها بعد/);
  assert.match(demo, /سجلات معرفية حقيقية/);
  assert.match(demo, /لم تُنشأ عضويات أو حسابات/);
});

test('installation guide documents the membership mount point and required data', () => {
  assert.match(guide, /functivo-membership-carousel/);
  assert.match(guide, /memberName/);
  assert.match(guide, /href/);
  assert.match(guide, /لا تستخدم بيانات المثال/);
});


test('real-image provenance and no-generated-image policy are documented', () => {
  const reference = fs.readFileSync(path.join(moduleDir, 'REFERENCE-AR.md'), 'utf8');
  const example = fs.readFileSync(path.join(moduleDir, 'membership-carousel.data.example.js'), 'utf8');
  assert.match(reference, /avatarSourceUrl/);
  assert.match(reference, /avatarLicense/);
  assert.match(reference, /صورة عضو حقيقية/);
  assert.match(reference, /لا تستخدم صورة شخص من CSS-Tricks/);
  assert.match(example, /avatarVerifiedAt/);
});

test('failed avatar images fall back to the member initials, not a generic graphic', () => {
  assert.match(js, /data-fallback=/);
  assert.match(js, /image\.dataset\.fallback/);
  assert.match(js, /const avatarInitials = escapeHTML\(initials\(/);
});
