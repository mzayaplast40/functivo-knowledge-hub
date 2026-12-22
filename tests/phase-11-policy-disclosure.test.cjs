const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');

test('privacy policy distinguishes analytics aggregates from connection processing', () => {
  const policies = read('src/policies.js');
  assert.match(policies, /عنوان اتصال الشبكة/);
  assert.match(policies, /ذاكرة العملية لتطبيق حدود معدل الطلبات/);
  assert.match(policies, /لا يضيفه إلى ملف مجاميع التحليلات/);
  assert.match(policies, /hosting provider may process connection data/i);
  assert.match(policies, /in process memory for request-rate limiting/i);
  assert.match(policies, /does not add that address to the analytics aggregate file/i);
});

test('privacy policy discloses that optional account and platform services are disabled by default', () => {
  const policies = read('src/policies.js');
  const environment = read('.env.example');
  assert.match(policies, /خدمات الحسابات وCMS والمجتمع معطلة/);
  assert.match(policies, /Supabase Auth/);
  assert.match(policies, /Account, CMS and community services are disabled/i);
  assert.match(policies, /identity provider/i);
  assert.match(environment, /^AUTH_ENABLED=false$/m);
  assert.match(environment, /^CMS_ENABLED=false$/m);
  assert.match(environment, /^COMMUNITY_ENABLED=false$/m);
});

test('cookie policy distinguishes local storage from optional authentication cookies', () => {
  const policies = read('src/policies.js');
  assert.match(policies, /هذه مساحة تخزين في المتصفح وليست ملف Cookie/);
  assert.match(policies, /ملفات ارتباط للجلسة بعلامة HttpOnly/);
  assert.match(policies, /HttpOnly session cookies/i);
  assert.match(policies, /Secure attribute must be enabled/i);
});

test('compact privacy summaries match the detailed bilingual policy', () => {
  const i18n = read('src/i18n.js');
  assert.match(i18n, /وقد يعالج مزود الاستضافة سجلات تشغيلية/);
  assert.match(i18n, /hosting provider may process operational logs/i);
  assert.match(i18n, /الحسابات وCMS والمجتمع معطلة افتراضيًا/);
  assert.match(i18n, /Accounts, CMS and community services are disabled by default/i);
});
