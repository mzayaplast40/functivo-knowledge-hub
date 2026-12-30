const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

const PHASE8_OS_IDS = [
  'fedora-45',
  'linux-mint-27-adrien',
  'ubuntu-24-04-5-lts',
  'windows-server-2025',
  'freebsd-15-2-release'
];

const PHASE8_UPDATE_IDS = [
  'fedora-45-platform-release',
  'linux-mint-27-adrien-release',
  'ubuntu-24-04-5-point-release',
  'windows-server-2025-ltsc-release',
  'freebsd-15-2-platform-release'
];

function loadPhase4WithOs() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/phase4-data.js'), 'utf8'), ctx, { filename: 'src/phase4-data.js' });
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/os-updates-data.js'), 'utf8'), ctx, { filename: 'src/os-updates-data.js' });
  return ctx.window.FUNCTIVO_PHASE4;
}

const phase4 = loadPhase4WithOs();

test('OS releases grow from 17 to 25 (with Batch 2 additions) and OS updates grow from 15 to 20 with zero duplicate IDs', () => {
  assert.equal(phase4.operatingSystems.length, 25);
  assert.equal(phase4.osUpdates.length, 20);
  const osIds = phase4.operatingSystems.map(o => o.id);
  const updateIds = phase4.osUpdates.map(u => u.id);
  assert.equal(new Set(osIds).size, 25, 'all OS release IDs must be unique');
  assert.equal(new Set(updateIds).size, 20, 'all OS update IDs must be unique');
  for (const id of PHASE8_OS_IDS) assert.ok(osIds.includes(id), `Missing Phase 8 OS release: ${id}`);
  for (const id of PHASE8_UPDATE_IDS) assert.ok(updateIds.includes(id), `Missing Phase 8 OS update: ${id}`);
});

test('all 5 Phase 8 OS releases satisfy OperatingSystemRelease schema with HTTPS sources and 2026-12-23 verification', () => {
  for (const id of PHASE8_OS_IDS) {
    const item = phase4.operatingSystems.find(o => o.id === id);
    const result = schemas.validateRecord(item, 'OperatingSystemRelease');
    assert.equal(result.valid, true, `${id}: ${JSON.stringify(result.errors)}`);
    assert.ok(['2026-12-23', '2026-12-30'].includes(item.lastVerified));
    assert.ok(schemas.isHttpsUrl(item.officialUrl));
    assert.ok(schemas.isHttpsUrl(item.infoUrl));
    assert.ok(Array.isArray(item.sources) && item.sources.length >= 2);
    for (const source of item.sources) {
      assert.ok(schemas.isHttpsUrl(source.url));
      assert.ok(['2026-12-23', '2026-12-30'].includes(source.verifiedAt));
    }
  }
});

test('all 5 Phase 8 OS updates satisfy OSUpdate schema and link cleanly to their OS releases', () => {
  const osIds = new Set(phase4.operatingSystems.map(o => o.id));
  for (const id of PHASE8_UPDATE_IDS) {
    const update = phase4.osUpdates.find(u => u.id === id);
    const result = schemas.validateRecord(update, 'OSUpdate');
    assert.equal(result.valid, true, `${id}: ${JSON.stringify(result.errors)}`);
    assert.equal(update.lastVerified, '2026-12-23');
    assert.ok(schemas.isHttpsUrl(update.officialUrl));
    assert.ok(update.osReleaseIds.length >= 1);
    for (const relId of update.osReleaseIds) {
      assert.ok(osIds.has(relId), `${id} references unknown OS release ${relId}`);
    }
    for (const source of update.sources) {
      assert.ok(schemas.isHttpsUrl(source.url));
      assert.equal(source.verifiedAt, '2026-12-23');
    }
  }
});
