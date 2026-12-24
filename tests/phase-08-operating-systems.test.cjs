const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
function loadCatalog() {
  const context = { window: {} };
  vm.runInNewContext(read('src/phase4-data.js'), context, { filename: 'phase4-data.js' });
  vm.runInNewContext(read('src/os-updates-data.js'), context, { filename: 'os-updates-data.js' });
  return context.window.FUNCTIVO_PHASE4;
}

test('Phase 08 adds OS release snapshots and a separately identified update catalogue', () => {
  const data = loadCatalog();
  assert.ok(data.operatingSystems.length >= 17);
  assert.equal(data.osUpdates.length, 20);
  assert.equal(data.osUpdatesVerifiedAt, '2026-12-16');
  assert.ok(data.osUpdates.some((item) => item.updateId === 'KB5143899'));
  assert.ok(data.osUpdates.some((item) => item.family === 'Android'));
  assert.ok(data.osUpdates.some((item) => item.family === 'ChromeOS'));
  assert.ok(data.osUpdates.some((item) => item.family === 'Linux'));
});

test('OS release IDs and update IDs are unique and every update references an existing release', () => {
  const data = loadCatalog();
  const releaseIds = data.operatingSystems.map((item) => item.id);
  const updateIds = data.osUpdates.map((item) => item.id);
  assert.equal(new Set(releaseIds).size, releaseIds.length);
  assert.equal(new Set(updateIds).size, updateIds.length);
  const known = new Set(releaseIds);
  for (const update of data.osUpdates) {
    assert.ok(update.osReleaseIds.length > 0, update.id);
    for (const id of update.osReleaseIds) assert.ok(known.has(id), `${update.id} -> ${id}`);
  }
});

test('known issues are scoped only to releases linked to their update', () => {
  const data = loadCatalog();
  for (const update of data.osUpdates) {
    for (const issue of update.knownIssues || []) {
      assert.ok(issue.appliesTo.length > 0, `${update.id} issue needs scope`);
      for (const id of issue.appliesTo) assert.ok(update.osReleaseIds.includes(id), `${update.id} issue scope ${id}`);
    }
  }
});

test('Windows KB applicability is narrowly scoped and obsolete unsupported note is removed', () => {
  const data = loadCatalog();
  const kb = data.osUpdates.find((item) => item.updateId === 'KB5143899');
  assert.deepEqual(Array.from(kb.osReleaseIds).sort(), ['windows-11-24h2-ee','windows-11-25h2','windows-11-26h2'].sort());
  assert.ok(kb.affectedBuilds.some((value) => value.includes('24H2 Enterprise/Education only')));
  assert.equal(kb.knownIssues.length, 1);
  assert.ok(kb.knownIssues[0].appliesTo.includes('windows-11-24h2-ee'));
  assert.doesNotMatch(read('src/os-updates-data.js') + read('src/phase4-data.js'), /0x800f081f/);
});

test('all update and source references are HTTPS and verification dates are present', () => {
  const data = loadCatalog();
  for (const update of data.osUpdates) {
    assert.match(update.officialUrl, /^https:\/\//, update.id);
    assert.match(update.publishedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(update.lastVerified, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(update.sources.length > 0, update.id);
    for (const source of update.sources) {
      assert.match(source.url, /^https:\/\//, `${update.id}: ${source.url}`);
      assert.match(source.verifiedAt, /^\d{4}-\d{2}-\d{2}$/);
    }
  }
  assert.doesNotMatch(read('src/os-updates-data.js'), /00000/);
});

test('OS updates page, release detail, search, and sitemap are wired to the new data', () => {
  assert.match(read('operating-systems.html'), /src\/os-updates-data\.js/);
  assert.match(read('technical-update-center.html'), /src\/os-updates-data\.js/);
  assert.match(read('search.html'), /src\/os-updates-data\.js/);
  assert.match(read('src/technical-update-center.js'), /osUpdateSection/);
  assert.match(read('src/phase9-search.js'), /PHASE4\.osUpdates/);
  assert.match(read('src/seo.js'), /"os-updates\.html": \["id"\]/);
  assert.match(read('scripts/build-seo.mjs'), /osUpdatePages/);
});

test('the OS update record schema and SQLite catalogue tables are included', () => {
  assert.ok(fs.existsSync(path.join(root, 'docs/architecture/schemas/os-update-record.schema.json')));
  const sql = read('docs/database/PHASE-04-CATALOG-SCHEMA.sql');
  for (const table of ['os_updates','os_update_releases','os_update_changes','os_update_known_issues','os_update_known_issue_releases','os_update_source_links']) {
    assert.ok(sql.includes(`CREATE TABLE IF NOT EXISTS ${table}`), table);
  }
  assert.match(sql, /'os-update'/);
});
