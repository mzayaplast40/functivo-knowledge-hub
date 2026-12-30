'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const LOCALES = ['es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
const SOFTWARE_IDS = ['obs-studio-33-0', 'blender-5-3', 'keepassxc-2-8-0'];
const OS_IDS = ['fedora-45', 'linux-mint-27-adrien', 'chromeos-16868-39-0'];

function loadPhase4() {
  const ctx = { window: {} };
  for (const rel of ['src/phase4-data.js', 'src/os-updates-data.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return ctx.window.FUNCTIVO_PHASE4;
}

test('Batch 11B: 3 software entries updated in place with verified 2026-12-30 facts and HTTPS links only', () => {
  const p4 = loadPhase4();
  assert.equal(p4.software.length, 14);
  const byId = new Map(p4.software.map((s) => [s.id, s]));

  const obs = byId.get('obs-studio-33-0');
  assert.equal(obs.lastVerified, '2026-12-30');
  assert.ok(obs.version.includes('33.0.3') && obs.version.includes('2026-12-30'));
  assert.equal(obs.releaseDate, '2026-10-29');
  assert.ok(obs.licenseEn.includes('GPLv2'));
  assert.ok(obs.notesEn.includes('33.1.0') && obs.notesEn.includes('December 29, 2026'));
  assert.ok(obs.requirementsEn.includes('macOS 13.0') && obs.requirementsEn.includes('Ubuntu 26.04'));

  const blender = byId.get('blender-5-3');
  assert.equal(blender.lastVerified, '2026-12-30');
  assert.ok(blender.version.includes('5.3'));
  assert.equal(blender.releaseDate, '2026-11-10');
  assert.ok(blender.licenseEn.includes('GPL'));
  assert.ok(blender.notesEn.includes('5.2.3 LTS') && blender.notesEn.includes('July 2028'));

  const kp = byId.get('keepassxc-2-8-0');
  assert.equal(kp.lastVerified, '2026-12-30');
  assert.ok(kp.version.includes('2.8.0'));
  assert.equal(kp.releaseDate, '2026-10-21');
  assert.ok(kp.licenseEn.includes('GPLv3'));
  assert.ok(kp.notesEn.includes('first stable release'));

  for (const id of SOFTWARE_IDS) {
    const item = byId.get(id);
    assert.match(item.officialUrl, /^https:\/\//);
    assert.ok(!/\.(exe|dmg|iso|zip)(\?|$)/i.test(item.officialUrl));
    for (const s of item.sources) {
      assert.match(s.url, /^https:\/\//);
      assert.equal(s.verifiedAt, '2026-12-30');
    }
  }
});

test('Batch 11B: 3 OS entries updated in place with verified 2026-12-30 facts, EOL/LTS dates, and HTTPS links', () => {
  const p4 = loadPhase4();
  assert.equal(p4.operatingSystems.length, 25);
  const byId = new Map(p4.operatingSystems.map((o) => [o.id, o]));

  const fedora = byId.get('fedora-45');
  assert.equal(fedora.lastVerified, '2026-12-30');
  assert.equal(fedora.supportUntilEn, '2027-12-08');
  assert.ok(fedora.notesEn.includes('GNOME 51') && fedora.notesEn.includes('Fedora 44'));
  assert.equal(fedora.officialUrl, 'https://www.fedoraproject.org/en/workstation/');

  const mint = byId.get('linux-mint-27-adrien');
  assert.equal(mint.lastVerified, '2026-12-30');
  assert.equal(mint.supportUntilEn, '2031');
  assert.ok(mint.notesEn.includes('Ubuntu Resolute') && mint.notesEn.includes('22.3') && mint.notesEn.includes('April 2029'));
  assert.equal(mint.officialUrl, 'https://linuxmint.com');

  const chromeos = byId.get('chromeos-16868-39-0');
  assert.equal(chromeos.lastVerified, '2026-12-30');
  assert.ok(chromeos.summaryEn.includes('ChromiumOS') && chromeos.summaryEn.includes('June 15, 2011'));
  assert.equal(chromeos.officialUrl, 'https://chromeos.google');
  assert.equal(chromeos.infoUrl, 'https://www.chromium.org');

  for (const id of OS_IDS) {
    const item = byId.get(id);
    assert.match(item.officialUrl, /^https:\/\//);
    assert.ok(!/\.(exe|dmg|iso|zip)(\?|$)/i.test(item.officialUrl));
  }
});

test('Batch 11B: phase4-i18n covers all 6 updated entries across all 14 non-AR/EN locales with clean Urdu glyphs', () => {
  const code = fs.readFileSync(path.join(ROOT, 'src/phase4-i18n.js'), 'utf8');
  const arabicRe = /[\u0600-\u06FF]/;
  const badUrduRe = /[\u064A\u0643\u0629\u0623\u0625\u0671\u0649]/;
  const m = code.match(/const OVERLAY = (\{[\s\S]*?\n  \});/);
  assert.ok(m, 'OVERLAY object missing in phase4-i18n.js');
  const overlay = vm.runInNewContext(`(${m[1]})`);

  for (const [bucket, ids] of [['software', SOFTWARE_IDS], ['operatingSystems', OS_IDS]]) {
    for (const id of ids) {
      const entry = overlay[bucket][id];
      assert.ok(entry, `Missing ${bucket}.${id} in phase4-i18n.js`);
      for (const lang of LOCALES) {
        assert.ok(Array.isArray(entry[lang]) && entry[lang][0] && entry[lang][1], `Missing ${bucket}.${id}.${lang}`);
        const text = entry[lang].join(' ');
        if (lang !== 'ur') {
          assert.ok(!arabicRe.test(text), `Arabic bleed in ${bucket}.${id}.${lang}`);
        } else {
          assert.ok(!badUrduRe.test(text), `Bad Arabic glyph in ${bucket}.${id}.ur`);
        }
      }
    }
  }
});

test('Batch 11B: sitemap.xml updates lastmod to 2026-12-30 for all 3 updated OS entries', () => {
  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  assert.equal((sm.match(/<url>/g) || []).length, 736);
  for (const id of OS_IDS) {
    const re = new RegExp(`<url>\\s*<loc>[^<]*id=${id}</loc>\\s*<lastmod>2026-12-30</lastmod>`);
    assert.match(sm, re, `Missing or stale lastmod in sitemap for ${id}`);
  }
});
