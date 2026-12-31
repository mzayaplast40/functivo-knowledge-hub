'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

const NEW_SOFTWARE = ['software-postgresql', 'software-docker'];
const NEW_OS = ['os-macos-latest'];
const OVERLAY_LOCALES = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];

function loadPhase4() {
  const ctx = { window: {} };
  for (const rel of ['src/phase4-data.js', 'src/os-updates-data.js', 'src/phase4-i18n.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return ctx.window.FUNCTIVO_PHASE4;
}

test('Batch 12C: adds PostgreSQL and Docker Desktop cleanly without duplicating existing software IDs', () => {
  const p4 = loadPhase4();
  assert.equal(p4.software.length, 16);
  assert.equal(new Set(p4.software.map((s) => s.id)).size, 16);

  const byId = new Map(p4.software.map((s) => [s.id, s]));

  const pg = byId.get('software-postgresql');
  assert.ok(pg, 'Missing software-postgresql');
  const pgValid = schemas.validateRecord(pg, 'Software');
  assert.equal(pgValid.valid, true, JSON.stringify(pgValid.errors));
  assert.equal(pg.lastVerified, '2026-12-31');
  assert.equal(pg.releaseDate, '2026-11-19');
  assert.match(pg.version, /19\.0.*as of 2026-12-31/);
  assert.ok(pg.licenseEn.includes('PostgreSQL License'));
  assert.ok(pg.notesEn.includes('November 19, 2031'));
  assert.ok(pg.notesEn.includes('18.7') && pg.notesEn.includes('November 12, 2026') && pg.notesEn.includes('November 14, 2030'));
  assert.equal(pg.officialUrl, 'https://www.postgresql.org');
  assert.equal(pg.releaseNotesUrl, 'https://www.postgresql.org/support/versioning/');

  const dk = byId.get('software-docker');
  assert.ok(dk, 'Missing software-docker');
  const dkValid = schemas.validateRecord(dk, 'Software');
  assert.equal(dkValid.valid, true, JSON.stringify(dkValid.errors));
  assert.equal(dk.lastVerified, '2026-12-31');
  assert.equal(dk.releaseDate, '2026-12-15');
  assert.match(dk.version, /4\.103\.0.*as of 2026-12-31/);
  assert.ok(dk.summaryEn.includes('Mac') && dk.summaryEn.includes('Windows') && dk.summaryEn.includes('Linux'));
  assert.ok(/six months/i.test(dk.notesEn) && !/engine/i.test(JSON.stringify(dk)));
  assert.equal(dk.officialUrl, 'https://www.docker.com');
  assert.equal(dk.releaseNotesUrl, 'https://docs.docker.com/desktop/release-notes/');

  for (const id of NEW_SOFTWARE) {
    const item = byId.get(id);
    assert.match(item.officialUrl, /^https:\/\//);
    assert.ok(!/\]\(https?:/.test(item.officialUrl));
    assert.ok(!/\.(exe|dmg|iso|zip)(\?|$)/i.test(item.officialUrl));
    for (const src of item.sources) {
      assert.match(src.url, /^https:\/\//);
      assert.equal(src.verifiedAt, '2026-12-31');
    }
  }
});

test('Batch 12C: adds os-macos-latest and skips duplicate os-windows-server-2025 cleanly', () => {
  const p4 = loadPhase4();
  assert.equal(p4.operatingSystems.length, 26);
  assert.equal(new Set(p4.operatingSystems.map((o) => o.id)).size, 26);

  const byId = new Map(p4.operatingSystems.map((o) => [o.id, o]));
  assert.ok(byId.has('windows-server-2025'), 'Existing Windows Server 2025 record preserved');
  assert.ok(!byId.has('os-windows-server-2025'), 'Duplicate os-windows-server-2025 must be skipped');

  const mac = byId.get('os-macos-latest');
  assert.ok(mac, 'Missing os-macos-latest');
  const macValid = schemas.validateRecord(mac, 'OperatingSystemRelease');
  assert.equal(macValid.valid, true, JSON.stringify(macValid.errors));
  assert.equal(mac.lastVerified, '2026-12-31');
  assert.equal(mac.releaseDate, '2026-12-21');
  assert.match(mac.version, /27\.3\.1.*as of 2026-12-31/);
  assert.ok(mac.summaryEn.includes('September 14, 2026'));
  assert.ok(mac.summaryEn.includes('MacBook Neo (2026)'));
  assert.ok(mac.summaryEn.includes('macOS Tahoe 26') && mac.summaryEn.includes('26.7.5'));
  assert.ok(!/Sequoia/i.test(JSON.stringify(mac)), 'Must never list Sequoia on os-macos-latest');
  assert.equal(mac.officialUrl, 'https://support.apple.com/en-us/109033');
  assert.equal(mac.infoUrl, 'https://support.apple.com/en-us/100100');
  for (const src of mac.sources) {
    assert.match(src.url, /^https:\/\//);
    assert.equal(src.verifiedAt, '2026-12-31');
  }
});

test('Batch 12C: release notes cover both new software entries cleanly without inventing unverified releases', () => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'src/software-release-notes-data.js'), 'utf8'), ctx);
  const rn = ctx.window.FUNCTIVO_SOFTWARE_RELEASE_NOTES.programs;
  assert.equal(rn['software-postgresql'].releases.length, 2);
  assert.deepEqual(Array.from(rn['software-postgresql'].releases, (r) => r.version), ['19.0', '18.7']);
  assert.equal(rn['software-docker'].releases.length, 1);
  assert.equal(rn['software-docker'].releases[0].version, '4.103.0');
});

test('Batch 12C: all 16 languages are localized with clean RTL Urdu and zero Arabic bleed', () => {
  const p4 = loadPhase4();
  const swById = new Map(p4.software.map((s) => [s.id, s]));
  const osById = new Map(p4.operatingSystems.map((o) => [o.id, o]));
  const arabicRe = /[\u0600-\u06FF]/;
  const badUrduRe = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;

  const entries = [
    ...NEW_SOFTWARE.map((id) => swById.get(id)),
    ...NEW_OS.map((id) => osById.get(id)),
  ];
  for (const entry of entries) {
    assert.ok(entry.title && entry.summary && entry.titleEn && entry.summaryEn, `${entry.id} missing ar/en`);
    for (const lang of OVERLAY_LOCALES) {
      const C = lang.charAt(0).toUpperCase() + lang.slice(1);
      const t = entry[`title${C}`];
      const s = entry[`summary${C}`];
      assert.ok(t && s, `${entry.id} missing ${lang}`);
      if (lang !== 'ur') {
        assert.ok(!arabicRe.test(t + s), `${entry.id} ${lang} Arabic bleed`);
      } else {
        assert.ok(!badUrduRe.test(t + s), `${entry.id} ur bad Arabic glyph`);
      }
      if (entry.id === 'os-macos-latest') {
        assert.ok(!/Sequoia/i.test(t + s), `${entry.id} ${lang} must not mention Sequoia`);
      }
    }
  }
});

test('Batch 12C: Ctrl+K search reaches 777 items and sitemap.xml reaches 743 URLs with lastmod 2026-12-31', () => {
  const ctx = {
    window: {},
    document: { readyState: 'loading', addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; }, documentElement: { lang: 'en', dir: 'ltr' } },
    localStorage: { getItem() { return null; }, setItem() {} },
    location: { search: '', pathname: '/', href: 'https://knowledge.functivo.com/' },
    URLSearchParams,
    URL,
  };
  ctx.window = ctx;
  for (const rel of [
    'src/data.js',
    'src/taxonomy.js',
    'src/records-data.js',
    'src/content-policy.js',
    'src/phase4-data.js',
    'src/phase4-i18n.js',
    'src/os-updates-data.js',
    'src/device-encyclopedia-data.js',
    'src/phase9-search.js',
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  const engine = ctx.window.FUNCTIVO_SEARCH;
  assert.equal(engine.count, 777);
  for (const [q, expectedId] of [
    ['PostgreSQL 19', 'software-postgresql'],
    ['Docker Desktop', 'software-docker'],
    ['Golden Gate 27.3.1', 'os-macos-latest'],
  ]) {
    assert.ok(engine.search(q, { language: 'en', limit: 10 }).some((h) => h.id === expectedId), `Search "${q}" missing ${expectedId}`);
  }

  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  assert.equal((sm.match(/<url>/g) || []).length, 743);
  assert.match(sm, /<url>\s*<loc>https:\/\/knowledge\.functivo\.com\/software-release-notes\.html\?id=software-postgresql<\/loc>\s*<lastmod>2026-12-31<\/lastmod>/);
  assert.match(sm, /<url>\s*<loc>https:\/\/knowledge\.functivo\.com\/technical-update-center\.html\?type=os&amp;id=os-macos-latest<\/loc>\s*<lastmod>2026-12-31<\/lastmod>/);
});
