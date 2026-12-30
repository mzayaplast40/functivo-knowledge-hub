const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('Phase 08 is additive and preserves existing bookmark storage contracts', () => {
  const app = read('src/app.js');
  const pages = read('src/pages.js');
  const phase8 = read('src/phase8.js');
  assert.match(app, /functivo-knowledge-hub:saved-v1/);
  assert.match(pages, /functivo-knowledge-hub:saved-v1/);
  assert.match(pages, /functivo-knowledge-hub:saved-topics-v2/);
  assert.match(pages, /functivo-knowledge-hub:saved-records-v1/);
  assert.match(phase8, /functivo-knowledge-hub:phase08:reading-v1/);
  assert.match(phase8, /functivo-knowledge-hub:phase08:preferences-v1/);
  assert.doesNotMatch(phase8, /localStorage\.clear\s*\(/);
});

test('Phase 08 provides reading progress, resume, recent history and bounded storage', () => {
  const phase8 = read('src/phase8.js');
  assert.match(phase8, /phase8ProgressTrack/);
  assert.match(phase8, /resume=1/);
  assert.match(phase8, /phase8-reading-history/);
  assert.match(phase8, /slice\(0, 30\)/);
  assert.match(phase8, /data-phase8-clear-history/);
  assert.match(phase8, /data-phase8-remove-history/);
});

test('Phase 08 reader settings and appearance are implemented accessibly', () => {
  const phase8 = read('src/phase8.js');
  const css = read('src/phase8.css');
  for (const action of ['font-down', 'font-up', 'width', 'line-height', 'focus', 'print']) {
    assert.ok(phase8.includes(`"${action}"`), `missing reader action ${action}`);
  }
  assert.match(phase8, /aria-pressed/);
  assert.match(phase8, /prefers-reduced-motion/);
  assert.match(css, /\.phase8-light/);
  assert.match(css, /@media print/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});

test('topic recommendations rank by shared tags and exclude the current topic', () => {
  const pages = read('src/pages.js');
  assert.match(pages, /currentTags=new Set\(\(x\.tags\|\|\[\]\)\.map\(norm\)\)/);
  assert.match(pages, /t\.id!==x\.id/);
  assert.match(pages, /currentTags\.has\(norm\(tag\)\)/);
  assert.match(pages, /slice\(0,3\)\.map\(item=>item\.topic\)/);
});

test('all public pages load the Phase 08 stylesheet and script without changing local admin', () => {
  const htmlFiles = fs.readdirSync(root).filter((file) => file.endsWith('.html'));
  for (const file of htmlFiles) {
    const html = read(file);
    if (file === 'admin.html' || file === 'assistant-admin.html') {
      assert.doesNotMatch(html, /phase8\.(?:css|js)/);
      continue;
    }
    if (['cms.html', 'account.html', 'profile.html'].includes(file)) {
      assert.match(html, /noindex,nofollow,noarchive/);
      continue;
    }
    assert.match(html, /href="src\/phase8\.css(?:\?v=[^"]+)?"/i, `${file} missing Phase 08 CSS`);
    assert.match(html, /src="src\/phase8\.js(?:\?v=[^"]+)?"/i, `${file} missing Phase 08 JS`);
  }
});
