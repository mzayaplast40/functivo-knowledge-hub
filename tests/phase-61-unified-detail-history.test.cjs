const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const VALID_HISTORY_TYPES = new Set(['release', 'update', 'revision', 'event', 'data-snapshot', 'none']);
const LOCALES_16 = ['ar', 'en', 'es', 'fr', 'de', 'pt', 'it', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
const OVERLAY_14 = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
const HISTORY_KEYS = [
  'historyTypeRelease',
  'historyTypeUpdate',
  'historyTypeRevision',
  'historyTypeEvent',
  'historyTypeSportsEvent',
  'historyTypeSnapshot'
];

function loadReleaseEnv() {
  const ctx = { window: {}, console };
  ctx.window = ctx;
  vm.runInNewContext(read('src/phase4-data.js'), ctx);
  vm.runInNewContext(read('src/os-updates-data.js'), ctx);
  vm.runInNewContext(read('src/software-release-notes-data.js'), ctx);
  vm.runInNewContext(read('src/phase4-i18n.js'), ctx);
  return ctx;
}

test('Phase 16A Part 1: Mozilla Firefox 162.0..162.0.2 curated release notes are Stable-only, newest-first, and 16-locale localized', () => {
  const ctx = loadReleaseEnv();
  const rn = ctx.window.FUNCTIVO_SOFTWARE_RELEASE_NOTES;
  const fx = rn.programs['mozilla-firefox-162'];
  assert.ok(fx, 'mozilla-firefox-162 release notes missing');
  assert.equal(fx.releases.length, 3);
  assert.deepEqual(Array.from(fx.releases, (r) => r.version), ['162.0.2', '162.0.1', '162.0']);
  assert.deepEqual(Array.from(fx.releases, (r) => r.releaseDate), ['2026-12-21', '2026-12-15', '2026-12-08']);
  for (const rel of fx.releases) {
    assert.equal(rel.channel, 'Stable', `Firefox ${rel.version} must be Stable only (no ESR)`);
    assert.ok(!/esr/i.test(JSON.stringify(rel)), 'No ESR claim allowed in Firefox 162 curated entries');
    assert.ok(/^https:\/\/www\.firefox\.com\/en-US\/firefox\/162\.0(\.[12])?\/releasenotes\/$/.test(rel.sourceUrl));
    assert.equal(rel.verifiedAt, '2026-12-31');
    for (const sec of rel.sections) {
      assert.equal(sec.itemsAr.length, sec.itemsEn.length);
      assert.ok(sec.itemsAr.length > 0 && sec.itemsEn.length > 0);
    }
  }
  const fxOverlay = ctx.window.FUNCTIVO_PHASE4_I18N?.releaseNotes?.['mozilla-firefox-162'];
  assert.ok(fxOverlay && fxOverlay.coverage && fxOverlay.releases, '14-locale overlay missing for mozilla-firefox-162');
  for (const lang of OVERLAY_14) {
    assert.ok(typeof fxOverlay.coverage[lang] === 'string' && fxOverlay.coverage[lang].trim().length > 10, `Firefox coverage missing for ${lang}`);
    for (const rel of fx.releases) {
      for (const sec of rel.sections) {
        const bullets = fxOverlay.releases?.[rel.id]?.[sec.type]?.[lang];
        assert.ok(bullets && bullets.length === sec.itemsEn.length, `Firefox ${rel.id} (${sec.type}) bullet count mismatch for ${lang}`);
      }
    }
  }
});

test('Phase 16A Part 1: VLC 3.0.24 curated release notes cover verified facts only across all 16 locales', () => {
  const ctx = loadReleaseEnv();
  const rn = ctx.window.FUNCTIVO_SOFTWARE_RELEASE_NOTES;
  const vlc = rn.programs['vlc-3-0-24'];
  assert.ok(vlc, 'vlc-3-0-24 release notes missing');
  assert.equal(vlc.releases.length, 1);
  const rel = vlc.releases[0];
  assert.equal(rel.version, '3.0.24');
  assert.equal(rel.releaseDate, '2026-09-22');
  assert.equal(rel.sourceUrl, 'https://www.videolan.org/vlc/releases/3.0.24.html');
  const joinedEn = rel.sections.flatMap((s) => Array.from(s.itemsEn)).join(' ');
  const joinedAr = rel.sections.flatMap((s) => Array.from(s.itemsAr)).join(' ');
  for (const snippet of ['Vetinari', 'FFmpeg', '4.4', '8.1.2', 'Flatpak', 'VLC 4.0', '25th']) {
    assert.ok(joinedEn.includes(snippet), `VLC English notes missing verified fact: ${snippet}`);
  }
  assert.ok(joinedAr.includes('25') || joinedAr.includes('الخامس والعشرين') || joinedAr.includes('الخامس والعشرون'));
  assert.ok(!/cve-\d{4}-\d+/i.test(JSON.stringify(rel)), 'VLC 3.0.24 must not include unverified CVEs');

  const vlcOverlay = ctx.window.FUNCTIVO_PHASE4_I18N?.releaseNotes?.['vlc-3-0-24'];
  assert.ok(vlcOverlay && vlcOverlay.coverage && vlcOverlay.releases, '14-locale overlay missing for vlc-3-0-24');
  for (const lang of OVERLAY_14) {
    assert.ok(typeof vlcOverlay.coverage[lang] === 'string' && vlcOverlay.coverage[lang].trim().length > 10, `VLC coverage missing for ${lang}`);
    for (const sec of rel.sections) {
      const bullets = vlcOverlay.releases?.[rel.id]?.[sec.type]?.[lang];
      assert.ok(bullets && bullets.length === sec.itemsEn.length, `VLC ${rel.id} (${sec.type}) bullets mismatch for ${lang}`);
    }
  }

  const controller = read('src/software-release-notes.js');
  assert.ok(controller.includes('FUNCTIVO_PHASE4_I18N?.releaseNotes'), 'software-release-notes.js must consume 14-locale releaseNotes overlay');
});

test('Phase 16A Part 2: all 620 records, 71 Phase 4 entries, and 22 OS updates declare valid detailTemplate and historyType', () => {
  const privateRecords = JSON.parse(read('server/private/records-data.json')).records;
  assert.equal(privateRecords.length, 620);

  const pubCtx = { window: {} };
  vm.runInNewContext(read('src/records-data.js'), pubCtx);
  const publicRecords = pubCtx.window.FUNCTIVO_RECORDS.records;
  assert.equal(publicRecords.length, 620);

  for (const rec of [...privateRecords, ...publicRecords]) {
    assert.ok(typeof rec.detailTemplate === 'string' && rec.detailTemplate.length > 0, `${rec.id} missing detailTemplate`);
    assert.ok(VALID_HISTORY_TYPES.has(rec.historyType), `${rec.id} invalid historyType: ${rec.historyType}`);
    assert.notEqual(rec.historyType, 'release', `Non-software knowledge record ${rec.id} must never use software historyType 'release'`);
  }

  const p4Ctx = loadReleaseEnv();
  const p4 = p4Ctx.window.FUNCTIVO_PHASE4;
  assert.equal(p4.software.length, 16);
  assert.equal(p4.drivers.length, 29);
  assert.equal(p4.operatingSystems.length, 26);
  assert.equal(p4.osUpdates.length, 22);

  for (const sw of p4.software) {
    assert.equal(sw.detailTemplate, 'software-release-notes');
    assert.equal(sw.historyType, 'release');
  }
  for (const drv of p4.drivers) {
    assert.equal(drv.detailTemplate, drv.status === 'selector' ? 'driver-selector-detail' : 'driver-package-detail');
    assert.equal(drv.historyType, drv.status === 'versioned' ? 'update' : 'none');
  }
  for (const os of p4.operatingSystems) {
    assert.equal(os.detailTemplate, 'os-release-detail');
    assert.equal(os.historyType, 'release');
  }
  for (const upd of p4.osUpdates) {
    assert.equal(upd.detailTemplate, 'os-update-detail');
    assert.equal(upd.historyType, 'update');
  }
});

test('Phase 16A Part 2: verified revision histories exist on tls-1-3 and device-pulse-oximeter and render safely inside pages.js', () => {
  const pubCtx = { window: {} };
  vm.runInNewContext(read('src/records-data.js'), pubCtx);
  const byId = new Map(pubCtx.window.FUNCTIVO_RECORDS.records.map((r) => [r.id, r]));

  const tls = byId.get('tls-1-3');
  assert.equal(tls.detailTemplate, 'standard-revision');
  assert.equal(tls.historyType, 'revision');
  assert.equal(tls.revisions.length, 2);
  assert.deepEqual(Array.from(tls.revisions, (r) => r.code), ['RFC 8996', 'RFC 8446']);
  assert.deepEqual(Array.from(tls.revisions, (r) => r.date), ['2021-03', '2018-08']);
  assert.equal(tls.revisions[0].sourceUrl, 'https://datatracker.ietf.org/doc/html/rfc8996');
  assert.equal(tls.revisions[1].sourceUrl, 'https://datatracker.ietf.org/doc/html/rfc8446');

  const ox = byId.get('device-pulse-oximeter');
  assert.equal(ox.detailTemplate, 'medical-device-reference');
  assert.equal(ox.historyType, 'revision');
  assert.equal(ox.revisions.length, 1);
  assert.equal(ox.revisions[0].code, 'ISO 80601-2-61');
  assert.match(ox.revisions[0].titleEn, /Second Edition, 2017; corrected 2018/);
  assert.equal(ox.revisions[0].sourceUrl, 'https://www.fda.gov/media/162986/download');

  const pages = read('src/pages.js');
  assert.ok(pages.includes('function recordHistoryPresentation(x)'));
  assert.ok(pages.includes('record-history-section'));
  assert.ok(pages.includes('data-detail-template='));
  assert.ok(pages.includes('data-history-type='));
  assert.ok(!pages.includes('historyTypeRelease'), 'Non-software pages.js renderer must never display Software Release Notes heading');
  assert.ok(pages.includes('target="_blank" rel="noopener noreferrer"'));
});

test('Phase 16A i18n & SEO: all 16 locales expose 194 keys and sitemap.xml reaches 755 URLs with 2027-01-01 on changed entries', () => {
  const i18nCtx = { window: {} };
  vm.runInNewContext(read('src/i18n.js'), i18nCtx);
  const dict = i18nCtx.window.FUNCTIVO_I18N;
  const baseKeys = Object.keys(dict.ar).sort();
  assert.equal(baseKeys.length, 194);
  for (const key of HISTORY_KEYS) {
    assert.ok(baseKeys.includes(key), `Missing history key in ar: ${key}`);
  }
  for (const lang of LOCALES_16) {
    assert.ok(dict[lang], `Locale missing: ${lang}`);
    assert.deepEqual(Object.keys(dict[lang]).sort(), baseKeys, `Key parity mismatch for ${lang}`);
    for (const key of HISTORY_KEYS) {
      assert.ok(typeof dict[lang][key] === 'string' && dict[lang][key].trim().length > 0, `Empty ${key} in ${lang}`);
    }
    if (lang !== 'ar' && lang !== 'en') {
      assert.notEqual(dict[lang].historyTypeRevision, dict.en.historyTypeRevision, `${lang} historyTypeRevision should be localized`);
    }
  }
  assert.equal(dict.ar.direction, 'rtl');
  assert.equal(dict.ur.direction, 'rtl');

  const sm = read('sitemap.xml');
  assert.equal((sm.match(/<url>/g) || []).length, 755);
  assert.match(sm, /<url>\s*<loc>https:\/\/knowledge\.functivo\.com\/software-release-notes\.html\?id=mozilla-firefox-162<\/loc>\s*<lastmod>2027-01-01<\/lastmod>/);
  assert.match(sm, /<url>\s*<loc>https:\/\/knowledge\.functivo\.com\/record\.html\?type=definition&amp;id=tls-1-3<\/loc>\s*<lastmod>2027-01-01<\/lastmod>/);
  assert.match(sm, /<url>\s*<loc>https:\/\/knowledge\.functivo\.com\/record\.html\?type=definition&amp;id=device-pulse-oximeter<\/loc>\s*<lastmod>2027-01-01<\/lastmod>/);
});
