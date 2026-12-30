const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');

function loadBrowserContext(lang = 'ar') {
  const ctx = {
    window: {
      location: { href: `http://localhost:3000/?lang=${lang}`, search: `?lang=${lang}` },
      localStorage: { getItem: () => lang, setItem: () => {} }
    },
    document: {
      documentElement: { lang, dir: (lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr' },
      readyState: 'complete',
      addEventListener: () => {},
      querySelectorAll: () => [],
      querySelector: () => null
    },
    navigator: { platform: 'Linux', userAgent: 'Node' },
    URL,
    URLSearchParams
  };
  const files = [
    'src/data.js',
    'src/i18n.js',
    'src/taxonomy.js',
    lang !== 'ar' && lang !== 'en' ? `src/taxonomy-${lang}.js` : null,
    'src/records-data.js',
    lang !== 'ar' && lang !== 'en' ? `src/records-${lang}.js` : null,
    'src/content-policy.js',
    'src/phase4-data.js',
    'src/phase4-i18n.js',
    'src/os-updates-data.js',
    'src/device-encyclopedia-data.js',
    'src/phase9-search.js'
  ].filter(Boolean);
  for (const rel of files) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return ctx.window;
}

const COMPANIES = ['dell-technologies', 'lenovo-group', 'asustek-computer', 'nvidia-corporation'];
const DEVICES = [
  'device-dell-xps-15',
  'device-lenovo-thinkpad-x1-carbon-gen12',
  'device-asus-rt-ax88u',
  'device-nvidia-geforce-rtx-4080',
  'device-epson-ecotank-l3250',
  'device-brother-hl-l2350dw'
];
const DRIVERS = [
  ['dell-xps-15-9530-bios-1-33-0', 'device-dell-xps-15', 'dell.com/support'],
  ['lenovo-thinkpad-x1-carbon-gen12-bios-1-53', 'device-lenovo-thinkpad-x1-carbon-gen12', 'pcsupport.lenovo.com'],
  ['asus-rt-ax88u-firmware-388-24385', 'device-asus-rt-ax88u', 'asus.com'],
  ['nvidia-rtx-4080-game-ready-62147', 'device-nvidia-geforce-rtx-4080', 'nvidia.com'],
  ['epson-l3250-printer-driver-38005', 'device-epson-ecotank-l3250', 'epson.com'],
  ['brother-hl-l2350dw-full-driver-l1', 'device-brother-hl-l2350dw', 'support.brother.com']
];

test('Batch 1 includes verified profiles for Dell, Lenovo, ASUS, and NVIDIA with required corporate fields', () => {
  const priv = loadPrivateRecords(ROOT);
  const byId = new Map(priv.records.map(r => [r.id, r]));
  for (const id of COMPANIES) {
    const rec = byId.get(id);
    assert.ok(rec, `Missing company ${id}`);
    assert.equal(rec.type, 'company');
    assert.equal(rec.contentStatus, 'Published');
    const labels = (rec.fields || []).map(f => f.labelEn);
    assert.ok(labels.includes('Official Name') || labels.includes('Legal Name'), `${id} missing Official/Legal Name`);
    assert.ok(labels.includes('Headquarters'), `${id} missing Headquarters`);
    assert.ok(labels.includes('Founded'), `${id} missing Founded`);
    assert.ok(labels.includes('Domains'), `${id} missing Domains`);
    assert.ok(labels.includes('Official Support'), `${id} missing Official Support`);
  }
});

test('Batch 1 includes all 6 verified device models and 6 linked Windows 11 official drivers', () => {
  const win = loadBrowserContext('ar');
  const pubById = new Map(win.FUNCTIVO_RECORDS.records.map(r => [r.id, r]));
  for (const id of DEVICES) {
    const rec = pubById.get(id);
    assert.ok(rec, `Missing device ${id}`);
    assert.equal(rec.type, 'device');
    assert.ok(Array.isArray(rec.fields) && rec.fields.length >= 4, `${id} must have hardware specs`);
  }
  const drivers = win.FUNCTIVO_PHASE4.drivers;
  for (const [drvId, deviceId, hostFragment] of DRIVERS) {
    const drv = drivers.find(d => d.id === drvId);
    assert.ok(drv, `Missing driver ${drvId}`);
    assert.equal(drv.deviceId, deviceId);
    assert.ok(drv.version && drv.version.trim().length > 0, `${drvId} missing version`);
    assert.ok(Array.isArray(drv.operatingSystems) && drv.operatingSystems.includes('Windows 11'), `${drvId} must target Windows 11`);
    assert.ok(drv.officialUrl.startsWith('https://') && drv.officialUrl.includes(hostFragment), `${drvId} must link to official vendor support (${hostFragment})`);
  }
});

test('Ctrl+K search and all 14 overlays cover Batch 1 entities cleanly without cross-script leaks', () => {
  for (const lang of ['ar', 'en', 'ur']) {
    const win = loadBrowserContext(lang);
    for (const q of ['Dell XPS 15', 'ThinkPad X1 Carbon', 'ASUS RT-AX88U', 'RTX 4080', 'L3250', 'HL-L2350DW']) {
      const hits = win.FUNCTIVO_SEARCH.search(q, { language: lang, limit: 8 });
      assert.ok(hits.length >= 1, `Expected Ctrl+K hits for "${q}" in ${lang}`);
    }
  }
  const overlayLocales = ['es', 'fr', 'de', 'pt', 'it', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
  const AR_RE = /[\u0600-\u06FF]/;
  const UR_BAD_RE = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  for (const lang of overlayLocales) {
    const ctx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, `src/records-${lang}.js`), 'utf8'), ctx);
    const byId = ctx.window[`FUNCTIVO_RECORDS_${lang.toUpperCase()}`].byId;
    assert.equal(Object.keys(byId).length, 608, `${lang} overlay must contain 608 records`);
    for (const id of [...COMPANIES, ...DEVICES]) {
      assert.ok(byId[id] && byId[id].title && byId[id].summary, `${lang} overlay missing ${id}`);
      const serialized = JSON.stringify(byId[id]);
      if (lang !== 'ur') assert.doesNotMatch(serialized, AR_RE, `${lang} must not leak Arabic in ${id}`);
      else assert.doesNotMatch(serialized, UR_BAD_RE, `ur must use pure Urdu script in ${id}`);
    }
  }
});
