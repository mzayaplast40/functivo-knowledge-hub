const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'src/phase4-data.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'src/os-updates-data.js'), 'utf8'), context);
const data = context.window.FUNCTIVO_PHASE4;
assert.ok(data, 'Phase 04 dataset must be exposed');
assert.equal(data.schemaVersion, 1);
assert.equal(data.verifiedAt, '2026-12-14');
for (const key of ['software', 'drivers', 'operatingSystems', 'compatibility']) assert.ok(Array.isArray(data[key]), `${key} list required`);
assert.ok(data.software.length >= 6, 'at least six software references');
assert.ok(data.drivers.length >= 9, 'at least nine driver references including current versioned driver snapshots');
assert.ok(data.operatingSystems.length >= 6, 'at least six OS release references');
const all = [...data.software, ...data.drivers, ...data.operatingSystems];
assert.equal(new Set(all.map(x => x.id)).size, all.length, 'catalog entry IDs must be unique');
for (const item of all) {
  assert.ok(item.id && item.title && item.titleEn && item.summary && item.summaryEn, `bilingual fields required: ${item.id}`);
  assert.ok(/^https:\/\//.test(item.officialUrl), `official URL must be HTTPS: ${item.id}`);
  assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(item.lastVerified || ""), `record-specific verification date required: ${item.id}`);
  assert.ok(Array.isArray(item.sources) && item.sources.length > 0, `source metadata required: ${item.id}`);
  const latestSourceVerification = item.sources.map(source => source.verifiedAt || "").sort().at(-1);
  assert.equal(item.lastVerified, latestSourceVerification, `record verification must match its newest cited source: ${item.id}`);
  for (const source of item.sources) {
    assert.ok(/^https:\/\//.test(source.url), `source URL must be HTTPS: ${item.id}`);
    assert.ok(source.publisher && source.title && source.usedFor && source.verifiedAt, `source metadata incomplete: ${item.id}`);
  }
}
const ids = new Set(all.map(x => x.id));
for (const row of data.compatibility) {
  assert.ok(ids.has(row.driverId), `compatibility driver reference missing: ${row.driverId}`);
  if (row.osId) assert.ok(ids.has(row.osId), `compatibility OS reference missing: ${row.osId}`);
  else assert.ok(row.osScope && row.osScopeEn, `family-level compatibility must declare its scope: ${row.id}`);
  assert.ok(/^https:\/\//.test(row.sourceUrl), 'compatibility must point to HTTPS vendor source');
}
const vlc = data.software.find(x => x.id === 'vlc-3-0-24');
assert.equal(data.software.find(x => x.id === 'libreoffice-26-8-3').releaseDate, '2026-11-12', 'LibreOffice 26.8.3 release date must match official release notes');
assert.equal(vlc.version, '3.0.24');
assert.equal(vlc.releaseDate, '2026-09-22', 'VLC release date must match the official VideoLAN files index snapshot');
assert.ok(vlc.sources.some(source => source.url === 'https://downloads.videolan.org/videolan/vlc/3.0.24/'), 'VLC must cite the official release files index');
const chrome = data.software.find(x => x.id === 'google-chrome-159');
assert.equal(chrome.version, '159.0.8154.58 / 159.0.8154.59', 'record general Stable, not Early Stable 160');
const nvidiaSnapshot = data.drivers.find(x => x.id === 'nvidia-geforce-game-ready-62147');
assert.equal(nvidiaSnapshot.version, '621.47 WHQL');
assert.equal(nvidiaSnapshot.releaseDate, '2026-12-01');
assert.ok(nvidiaSnapshot.operatingSystems.includes('Windows 11') && nvidiaSnapshot.operatingSystems.includes('Windows 10 64-bit'));
assert.ok(nvidiaSnapshot.notes.includes('Supported products'));
const amdSnapshot = data.drivers.find(x => x.id === 'amd-ryzen-5-9600x-adrenalin-26-11-2');
assert.equal(amdSnapshot.version, '26.11.2 WHQL (Recommended)');
assert.equal(amdSnapshot.releaseDate, '2026-11-18');
assert.ok(amdSnapshot.operatingSystems.includes('Windows 11 64-bit'));
assert.equal(data.compatibility.find(x => x.id === 'compat-epson-l3250-win11-x64').osId, null, 'Epson page specifies Windows 11 x64 but not a feature release');
assert.equal(data.compatibility.find(x => x.id === 'compat-hp-4103fdw-win11').osId, null, 'HP selector does not establish one fixed OS release');
assert.ok(data.compatibility.find(x => x.id === 'compat-amd-9600x-win11-x64'));
const hp = data.drivers.find(x => x.id === 'hp-laserjet-4103fdw-driver-selector');
assert.equal(hp.status, 'selector', 'do not guess a fixed HP driver version');
assert.ok(hp.notes.includes('لم يُثبت رقم إصدار ثابت'), 'selector explanation must be explicit');
const windows26h2Source = data.operatingSystems.find(x => x.id === 'windows-11-26h2');
const windows25h2Source = data.operatingSystems.find(x => x.id === 'windows-11-25h2');
const windows26h1Source = data.operatingSystems.find(x => x.id === 'windows-11-26h1');
for (const item of [windows26h2Source, windows25h2Source]) {
  assert.equal(item.sources.filter(source => source.url.includes('kb5143899')).length, 1, `${item.id} must carry one direct KB5143899 source`);
}
assert.equal(windows26h1Source.sources.filter(source => source.url.includes('kb5143901')).length, 1, '26H1 must cite KB5143901 exactly once');
assert.ok(!windows26h1Source.sources.some(source => source.url.includes('kb5143899')), '26H1 must not cite the 26H2/25H2 KB');
assert.ok(windows25h2Source.notes.includes('26200.10253') && !windows25h2Source.notes.includes('26200.10251'), '25H2 notes must match the updated build');
const kb5143899 = data.osUpdates.find(item => item.updateId === 'KB5143899');
assert.deepEqual(Array.from(kb5143899.knownIssues[0].appliesTo).sort(), ['windows-11-24h2-ee', 'windows-11-25h2', 'windows-11-26h2'].sort(), 'Autodesk known issue scope must match Microsoft: 26H2/25H2 all editions and 24H2 Enterprise/Education only');
assert.equal(data.compatibility.length, 20, 'compatibility count must reflect verified Epson, HP, AMD, Samsung, Dell, Lenovo, ASUS, NVIDIA, Intel and Brother entries');
const windows = data.operatingSystems.find(x => x.id === 'windows-11-26h2');
assert.ok(windows.build.includes('26300.10253') && windows.build.includes('KB5143899'), 'Windows 11 26H2 must use the Dec 11 OOB build and KB');
assert.equal(windows.latestUpdateUrl, 'https://support.microsoft.com/en-gb/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update');
const windows25 = data.operatingSystems.find(x => x.id === 'windows-11-25h2');
assert.ok(windows25 && windows25.build.includes('26200.10253') && windows25.build.includes('KB5143899'), 'Windows 11 25H2 must include the Dec 11 OOB build and KB');
assert.ok(windows25.supportUntil.includes('2027-10-12'), 'Windows 25H2 support end date must be recorded');
const windows26h1 = data.operatingSystems.find(x => x.id === 'windows-11-26h1');
assert.ok(windows26h1.build.includes('28000.3784') && windows26h1.build.includes('KB5143901'), 'Windows 11 26H1 must include the Dec 11 OOB build and KB');
const ubuntu = data.operatingSystems.find(x => x.id === 'ubuntu-26-10');
assert.equal(ubuntu.supportUntil, 'يوليو 2027');
assert.equal(data.compatibility.find(x => x.id === 'compat-epson-l3250-combo-win11').architecture, 'x64', 'Epson combo must not claim ARM64 from an x64-only page snapshot');
const windows26h2 = windows;
assert.ok(windows26h2.supportUntil.includes('2028-10-10'), 'Windows 26H2 Home/Pro support end date must be present');
const mac = data.operatingSystems.find(x => x.id === 'macos-27-golden-gate');
assert.equal(mac.version, '27.2.1 — Golden Gate', 'the prior macOS 27.2.1 snapshot must remain in the history');
assert.equal(mac.status, 'historical-snapshot', 'macOS 27.2.1 must not remain marked current after 27.3 is listed');
const macos273 = data.operatingSystems.find(x => x.id === 'macos-27-3-golden-gate');
assert.equal(macos273.version, '27.3');
assert.equal(macos273.status, 'source-snapshot');
assert.deepEqual(Array.from(mac.architecture), ['Apple Silicon'], 'macOS 27 compatibility must not imply Intel support');
assert.ok(mac.officialUrl.includes('/127455'), 'macOS 27 upgrade guide must be linked');
const intel = data.drivers.find(x => x.id === 'intel-driver-support-assistant');
assert.ok(!intel.operatingSystems.includes('Windows 11'), 'do not claim Windows 11 support when it is not listed on the source page');
const epsonCombo = data.drivers.find(x => x.id === 'epson-l3250-combo-installer-5');
assert.deepEqual(Array.from(epsonCombo.architectures), ['x64'], 'Epson compatibility must match the selected Windows 11 x64 source page');

for (const file of ['software.html', 'drivers.html', 'operating-systems.html']) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(html.includes('src/phase4-data.js') && html.includes('src/phase4.js'), `${file} must load data before controller`);
  assert.ok(html.includes('src/phase4.css'), `${file} must load Phase 04 styles`);
  assert.ok(html.includes('id="phase4Content"'), `${file} must expose render root`);
  assert.ok(html.includes('navSoftware') && html.includes('navDrivers') && html.includes('navOperatingSystems'), `${file} must link Phase 04 catalogs`);
}
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(home.includes('src/phase4-data.js') && home.includes('phase4-home-section'), 'homepage must load and expose Phase 04 shortcuts');
assert.ok(home.includes('href="software.html"') && home.includes('href="drivers.html"') && home.includes('href="operating-systems.html"'), 'homepage must link all three Phase 04 directories');
const app = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
assert.ok(app.includes('window.FUNCTIVO_PHASE4') && app.includes('data-search-phase4'), 'homepage instant search must include Phase 04 catalog');
assert.ok(app.includes('data-phase4-page'), 'homepage search must route Phase 04 results');
const pages = fs.readFileSync(path.join(root, 'src/pages.js'), 'utf8');
assert.ok(pages.includes('const software=(P4.software||[])') && pages.includes('const drivers=(P4.drivers||[])') && pages.includes('const systems=(P4.operatingSystems||[])'), 'advanced search must index all Phase 04 catalogs');
assert.ok(pages.includes('x.kind==="phase4"?`${x.page}.html?id=${encodeURIComponent(x.id)}`'), 'advanced search must open Phase 04 record context');
for (const file of ['category.html','topic.html','search.html','saved.html','catalog.html','record.html']) {
  assert.ok(fs.readFileSync(path.join(root, file), 'utf8').includes('src/phase4-data.js'), `${file} must load Phase 04 data for global search`);
}
const css = fs.readFileSync(path.join(root, 'src/phase4.css'), 'utf8');
assert.ok(css.includes('.p4-grid') && css.includes('@media(max-width:600px)'), 'Phase 04 catalogs must provide responsive cards');
assert.ok(css.includes('#5F40B3') && css.includes('#1C1C33') && css.includes('#0A0A0D') && css.includes('#3C2484'), 'Phase 04 styles must use approved palette');
const schema = fs.readFileSync(path.join(root, 'docs/database/PHASE-04-CATALOG-SCHEMA.sql'), 'utf8');
for (const table of ['software_products','software_releases','software_release_changes','device_models','driver_packages','operating_systems','os_releases','driver_compatibility','source_references']) assert.ok(schema.includes(`CREATE TABLE IF NOT EXISTS ${table}`), `SQL schema table missing: ${table}`);
for (const file of fs.readdirSync(path.join(root, 'assets'), { withFileTypes: true })) {
  if (file.isFile()) assert.ok(!/\.(exe|msi|zip|iso)$/i.test(file.name), `installer must not be hosted: ${file.name}`);
}
console.log(`PASS: ${data.software.length} software, ${data.drivers.length} driver records, ${data.operatingSystems.length} OS releases, ${data.compatibility.length} compatibility rows; bilingual text, vendor sources, navigation/search, responsive styles and database reference schema.`);

const p4Controller = fs.readFileSync(path.join(root, 'src/phase4.js'), 'utf8');
assert.ok(p4Controller.includes('SAVED_PHASE4_KEY') && p4Controller.includes('updateSavedCount();'), 'Phase 04 saved items must contribute to the shared header counter');
