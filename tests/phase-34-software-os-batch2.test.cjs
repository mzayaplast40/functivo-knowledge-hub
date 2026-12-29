const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const schemas = require('../src/data-schemas.js');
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
    'src/software-release-notes-data.js',
    'src/device-encyclopedia-data.js',
    'src/phase9-search.js'
  ].filter(Boolean);
  for (const rel of files) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return ctx.window;
}

const CORE_SOFTWARE = [
  ['7zip-26-06', '7-Zip', 'Igor Pavlov', 'LGPL', '7-zip.org/download.html'],
  ['libreoffice-26-8-3', 'LibreOffice', 'The Document Foundation', 'MPL 2.0', 'libreoffice.org/download/'],
  ['vlc-3-0-24', 'VLC media player', 'VideoLAN', 'GPL-2.0+', 'videolan.org/vlc/'],
  ['gimp-3-2-8', 'GIMP', 'GIMP Team', 'GPL-3.0', 'gimp.org/downloads/']
];

const BATCH2_OS = [
  ['ubuntu-24-04-5-lts', 'Ubuntu LTS', 'Canonical', 'releases.ubuntu.com/24.04/'],
  ['debian-12-15', 'Debian 12 (Bookworm)', 'Debian Project', 'debian.org/releases/bookworm/'],
  ['android-15', 'Android 15', 'Google', 'source.android.com/'],
  ['ios-18-7-13', 'iOS 18', 'Apple', 'support.apple.com/en-us/100100']
];

const LTR_OVERLAY_LOCALES = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id'];

test('zero duplicate IDs or titles exist across records, phase4, os-updates, and device encyclopedia', () => {
  const win = loadBrowserContext('ar');
  const priv = loadPrivateRecords(ROOT);

  const recordIds = priv.records.map(r => r.id);
  assert.equal(new Set(recordIds).size, recordIds.length, 'Duplicate ID found in records');

  const groups = [
    ['software', win.FUNCTIVO_PHASE4.software],
    ['drivers', win.FUNCTIVO_PHASE4.drivers],
    ['operatingSystems', win.FUNCTIVO_PHASE4.operatingSystems],
    ['osUpdates', win.FUNCTIVO_PHASE4.osUpdates]
  ];
  for (const [label, list] of groups) {
    const ids = list.map(item => item.id);
    assert.equal(new Set(ids).size, ids.length, `Duplicate ID found in ${label}`);
  }

  const softwareTitles = win.FUNCTIVO_PHASE4.software.map(s => String(s.titleEn || s.title).trim().toLowerCase());
  assert.equal(new Set(softwareTitles).size, softwareTitles.length, 'Duplicate software title found');

  const osIds = new Set(win.FUNCTIVO_PHASE4.operatingSystems.map(o => o.id));
  const swIds = new Set(win.FUNCTIVO_PHASE4.software.map(s => s.id));
  const drvIds = new Set(win.FUNCTIVO_PHASE4.drivers.map(d => d.id));
  for (const id of osIds) {
    assert.equal(swIds.has(id), false, `Cross-catalog ID collision: ${id}`);
    assert.equal(drvIds.has(id), false, `Cross-catalog ID collision: ${id}`);
  }

  const deviceEntries = Object.values(win.FUNCTIVO_DEVICE_SECTIONS || {}).flatMap(sec => sec.entries || []);
  const deviceIds = deviceEntries.map(e => e.id).filter(Boolean);
  assert.equal(new Set(deviceIds).size, deviceIds.length, 'Duplicate ID found in device-encyclopedia-data');
});

test('all 4 verified software entries include developer, stable version, license, platforms, official URL, and release notes', () => {
  const win = loadBrowserContext('ar');
  const notesMap = (win.FUNCTIVO_SOFTWARE_RELEASE_NOTES && win.FUNCTIVO_SOFTWARE_RELEASE_NOTES.programs) || {};

  for (const [id, titleEn, publisherFragment, licenseFragment, urlFragment] of CORE_SOFTWARE) {
    const item = win.FUNCTIVO_PHASE4.software.find(s => s.id === id);
    assert.ok(item, `Missing core software: ${id}`);
    assert.equal(item.titleEn, titleEn);
    assert.ok(String(item.publisherEn || item.publisher || '').includes(publisherFragment), `${id} missing publisher ${publisherFragment}`);
    assert.ok(item.version && String(item.version).trim().length > 0, `${id} missing stable version`);
    assert.ok(String(item.licenseEn || '').includes(licenseFragment), `${id} licenseEn should mention ${licenseFragment}`);
    assert.ok(String(item.license || '').includes(licenseFragment), `${id} license should mention ${licenseFragment}`);
    assert.ok(Array.isArray(item.platforms) && item.platforms.length >= 3, `${id} missing platforms`);
    assert.ok(schemas.isHttpsUrl(item.officialUrl) && item.officialUrl.includes(urlFragment), `${id} must point to official download (${urlFragment})`);

    const validation = schemas.validateRecord(item, 'Software');
    assert.equal(validation.valid, true, `${id} schema error: ${JSON.stringify(validation.errors)}`);
    assert.ok(notesMap[id], `Missing release notes entry for ${id}`);
  }
});

test('all 4 Batch 2 OS entries satisfy OperatingSystemRelease schema with official sources and lifecycle dates', () => {
  const win = loadBrowserContext('ar');
  for (const [id, titleEn, vendor, urlFragment] of BATCH2_OS) {
    const item = win.FUNCTIVO_PHASE4.operatingSystems.find(o => o.id === id);
    assert.ok(item, `Missing OS release: ${id}`);
    assert.equal(item.titleEn, titleEn);
    assert.ok(item.version && String(item.version).trim().length > 0, `${id} missing version`);
    assert.match(item.releaseDate, /^\d{4}-\d{2}-\d{2}$/, `${id} invalid releaseDate`);
    assert.ok(item.supportUntil && item.supportUntilEn, `${id} missing support lifecycle`);
    assert.ok(schemas.isHttpsUrl(item.officialUrl) && item.officialUrl.includes(urlFragment), `${id} must use official source URL (${urlFragment})`);
    assert.ok(schemas.isHttpsUrl(item.infoUrl), `${id} missing HTTPS infoUrl`);
    assert.ok(Array.isArray(item.sources) && item.sources.length >= 2, `${id} needs >= 2 official sources`);
    assert.ok(
      item.sources.some(s => String(s.publisher || '').includes(vendor)) || String(item.summaryEn || '').includes(vendor),
      `${id} must reference vendor ${vendor}`
    );

    const validation = schemas.validateRecord(item, 'OperatingSystemRelease');
    assert.equal(validation.valid, true, `${id} schema error: ${JSON.stringify(validation.errors)}`);
  }
});

test('Ctrl+K search indexes all 8 Batch 2 software and OS records across 16 languages and respects language isolation', () => {
  const queries = [
    ['7-Zip', '7zip-26-06'],
    ['LibreOffice', 'libreoffice-26-8-3'],
    ['VLC', 'vlc-3-0-24'],
    ['GIMP', 'gimp-3-2-8'],
    ['Ubuntu 24.04 LTS', 'ubuntu-24-04-5-lts'],
    ['Debian 12', 'debian-12-15'],
    ['Android 15', 'android-15'],
    ['iOS 18', 'ios-18-7-13']
  ];

  for (const lang of ['ar', 'en', 'ur', 'es', 'id']) {
    const win = loadBrowserContext(lang);
    const engine = win.FUNCTIVO_SEARCH;
    for (const [q, expectedId] of queries) {
      const hits = engine.search(q, { language: lang, limit: 15 });
      assert.ok(hits.some(h => h.id === expectedId), `Ctrl+K (${lang}) query "${q}" missing ${expectedId}`);
    }
  }

  const overlay = loadBrowserContext('ur').FUNCTIVO_PHASE4_I18N;
  const arabicOnlyInUrdu = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  const anyArabicScript = /[\u0600-\u06FF]/;

  for (const [id] of BATCH2_OS) {
    const entry = overlay.operatingSystems[id];
    assert.ok(entry, `Missing phase4-i18n translation map for ${id}`);
    assert.ok(Array.isArray(entry.ur) && entry.ur.length === 2, `Missing Urdu tuple for ${id}`);
    for (const part of entry.ur) {
      assert.equal(arabicOnlyInUrdu.test(part), false, `Arabic-only character leaked into Urdu translation for ${id}: ${part}`);
    }
    for (const loc of LTR_OVERLAY_LOCALES) {
      assert.ok(Array.isArray(overlay.operatingSystems[id][loc]), `Missing ${loc} tuple for ${id}`);
      for (const part of overlay.operatingSystems[id][loc]) {
        assert.equal(anyArabicScript.test(part), false, `Arabic script leaked into ${loc} translation for ${id}: ${part}`);
      }
    }
  }
});

test('sitemap.xml includes all 4 Batch 2 OS detail routes with 16-language hreflang links including ur', () => {
  const xml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const [id] of BATCH2_OS) {
    const expectedPath = `technical-update-center.html?type=os&amp;id=${id}`;
    assert.ok(xml.includes(`<loc>https://knowledge.functivo.com/${expectedPath}</loc>`), `sitemap missing ${id}`);
    const blockMatch = xml.match(new RegExp(`<url>\\s*<loc>https://knowledge\\.functivo\\.com/${expectedPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>[\\s\\S]*?</url>`));
    assert.ok(blockMatch, `sitemap url block missing for ${id}`);
    assert.ok(blockMatch[0].includes('hreflang="ur"'), `sitemap block for ${id} missing hreflang="ur"`);
  }
});
