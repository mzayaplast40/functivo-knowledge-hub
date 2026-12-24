const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

const PHASE6_DRIVER_IDS = [
  'samsung-990-pro-nvme-firmware-selector',
  'dell-xps-13-9345-bios-drivers-selector',
  'lenovo-thinkpad-x1-carbon-gen12-bios-drivers-selector',
  'asus-rt-ax88u-pro-firmware-selector',
  'intel-core-ultra-7-265k-drivers-selector',
  'amd-ryzen-7-9800x3d-drivers-selector',
  'amd-radeon-rx-7900-xtx-drivers-selector',
  'dell-ultrasharp-u2724de-driver-firmware-selector',
  'epson-ecotank-et-2850-driver-selector',
  'brother-hl-l2460dw-driver-selector'
];

const PHASE6_COMPAT_IDS = [
  'compat-samsung-990-pro-win11-win10',
  'compat-dell-xps-13-9345-win11-arm64',
  'compat-lenovo-x1-carbon-g12-win11-x64',
  'compat-asus-rt-ax88u-pro-firmware',
  'compat-intel-265k-win11-x64',
  'compat-amd-9800x3d-win11-x64',
  'compat-amd-rx-7900-xtx-win11-x64',
  'compat-dell-u2724de-win11-macos',
  'compat-epson-et-2850-win11-macos',
  'compat-brother-hl-l2460dw-win11-macos'
];

function loadPhase4() {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/phase4-data.js'), 'utf8'), context);
  return context.window.FUNCTIVO_PHASE4;
}

const phase4 = loadPhase4();
const privateData = loadPrivateRecords(ROOT);
const deviceIds = new Set(privateData.records.filter(r => r.type === 'device').map(r => r.id));

test('driver library grows cleanly from 9 to 19 packages and compatibility grows from 5 to 15 rows', () => {
  assert.equal(phase4.drivers.length, 19);
  assert.equal(phase4.compatibility.length, 15);
  assert.equal(new Set(phase4.drivers.map(d => d.id)).size, 19, 'all driver IDs must be unique');
  assert.equal(new Set(phase4.compatibility.map(c => c.id)).size, 15, 'all compatibility IDs must be unique');

  const driverIds = new Set(phase4.drivers.map(d => d.id));
  const compatIds = new Set(phase4.compatibility.map(c => c.id));
  for (const id of PHASE6_DRIVER_IDS) assert.ok(driverIds.has(id), `Missing Phase 6 driver package: ${id}`);
  for (const id of PHASE6_COMPAT_IDS) assert.ok(compatIds.has(id), `Missing Phase 6 compatibility row: ${id}`);
});

test('all 10 Phase 6 Driver/Firmware/BIOS packages satisfy DriverPackage schema and cross-link to Phase 5 devices', () => {
  for (const id of PHASE6_DRIVER_IDS) {
    const pkg = phase4.drivers.find(d => d.id === id);
    const result = schemas.validateRecord(pkg, 'DriverPackage');
    assert.equal(result.valid, true, `${id}: ${JSON.stringify(result.errors)}`);
    assert.equal(pkg.status, 'selector', `${id} must use selector status rather than guessing fixed versions`);
    assert.ok(['firmware-bios', 'driver'].includes(pkg.packageKind), `${id} must declare packageKind`);
    assert.ok(['OEM', 'Generic', 'Vendor Tool'].includes(pkg.distributionChannel), `${id} must declare distributionChannel`);
    assert.ok(deviceIds.has(pkg.deviceId), `${id} must link to an existing Phase 5 deviceId: ${pkg.deviceId}`);
    assert.ok(schemas.isHttpsUrl(pkg.officialUrl), `${id} officialUrl must use HTTPS`);
    assert.equal(pkg.lastVerified, '2026-12-23');
    assert.ok(Array.isArray(pkg.sources) && pkg.sources.length >= 1);
    for (const source of pkg.sources) {
      assert.ok(schemas.isHttpsUrl(source.url));
      assert.equal(source.verifiedAt, '2026-12-23');
    }
  }
});

test('all 15 compatibility relations resolve cleanly with zero dangling driver references or unverified sources', () => {
  const driverIds = new Set(phase4.drivers.map(d => d.id));
  const osIds = new Set(phase4.operatingSystems.map(o => o.id));

  for (const row of phase4.compatibility) {
    const result = schemas.validateRecord(row, 'CompatibilityRelation', { driverIds, osIds });
    assert.equal(result.valid, true, `${row.id}: ${JSON.stringify(result.errors)}`);
    assert.ok(driverIds.has(row.driverId), `${row.id} has dangling driverId: ${row.driverId}`);
    assert.ok(schemas.isHttpsUrl(row.sourceUrl), `${row.id} must cite an HTTPS vendor source`);
    if (row.osId === null) {
      assert.ok(row.osScope && row.osScopeEn, `${row.id} must declare explicit bilingual osScope when osId is null`);
    }
  }

  for (const id of PHASE6_COMPAT_IDS) {
    const row = phase4.compatibility.find(c => c.id === id);
    assert.equal(row.verifiedAt, '2026-12-23');
    assert.equal(row.status, 'os-selector');
  }
});
