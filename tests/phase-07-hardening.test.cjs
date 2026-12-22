const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const admin = fs.readFileSync(path.join(root, 'src/admin.js'), 'utf8');

test('Phase 07 import and rendering hardening', () => {
  assert.match(admin, /const VALID_TYPES = new Set/);
  assert.match(admin, /const VALID_STATUSES = new Set/);
  assert.match(admin, /const safeStatus = value => VALID_STATUSES\.has\(value\)/);
  assert.match(admin, /const safeHttps = value =>/);
  assert.match(admin, /url\.protocol === "https:"/);
  assert.match(admin, /status-pill \$\{safeStatus\(r\.status\)\}/);
  assert.match(admin, /data\.app !== "Functivo Knowledge Hub"/);
  assert.match(admin, /file\.size > 10 \* 1024 \* 1024/);
  assert.match(admin, /data\.records\.length > 50000/);
  assert.match(admin, /incoming\.records\.length !== data\.records\.length/);
  assert.match(admin, /target="_blank" rel="noopener noreferrer"/);
});

test('Phase 07 documentation and audit artefacts exist', () => {
  for (const file of ['docs/PHASE-07-FINAL-AUDIT.md', 'docs/PHASE-07-TEST-REPORT.md', 'docs/SECURITY-AND-DEPLOYMENT-CHECKLIST-AR.md', 'tests/phase-07-hardening.test.cjs']) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} exists`);
  }
});


test('all relative HTML asset and navigation references resolve locally', () => {
  const htmlFiles = fs.readdirSync(root).filter(name => name.endsWith('.html'));
  const missing = [];
  let checked = 0;
  for (const file of htmlFiles) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    for (const match of html.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
      const value = match[1];
      if (/^(?:#|https?:|mailto:|tel:|data:|blob:|javascript:)/i.test(value)) continue;
      const pathname = decodeURIComponent(value.split(/[?#]/, 1)[0]);
      if (!pathname) continue;
      checked += 1;
      if (!fs.existsSync(path.resolve(root, pathname))) missing.push(`${file} -> ${value}`);
    }
  }
  assert.ok(checked >= 300, `expected broad local reference coverage, got ${checked}`);
  assert.deepEqual(missing, []);
});
