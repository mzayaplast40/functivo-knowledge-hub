const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const schemas = require(path.join(ROOT, 'src', 'data-schemas.js'));

const PHASE7_SOFTWARE_IDS = [
  'git-2-98-0',
  'nodejs-26-13-0-lts',
  'python-3-15-3',
  'blender-5-3',
  'gimp-3-2-8',
  'obs-studio-33-0',
  'keepassxc-2-8-0',
  'audacity-4-0-2'
];

function loadWindowFiles(files) {
  const ctx = { window: {} };
  for (const file of files) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), ctx, { filename: file });
  }
  return ctx.window;
}

const win = loadWindowFiles(['src/phase4-data.js', 'src/software-release-notes-data.js']);
const phase4 = win.FUNCTIVO_PHASE4;
const releaseNotes = win.FUNCTIVO_SOFTWARE_RELEASE_NOTES;

test('software library expands cleanly from 6 to 14 unique programs with zero title duplication', () => {
  assert.equal(phase4.software.length, 14);
  const ids = phase4.software.map(s => s.id);
  const titles = phase4.software.map(s => s.titleEn.trim().toLowerCase());
  assert.equal(new Set(ids).size, 14, 'all software IDs must be unique');
  assert.equal(new Set(titles).size, 14, 'all software English titles must be unique (no duplicates)');

  for (const id of PHASE7_SOFTWARE_IDS) {
    assert.ok(ids.includes(id), `Missing Phase 7 software record: ${id}`);
  }
});

test('all 8 Phase 7 software entries satisfy the Software schema with verified HTTPS links and 2026-12-23 audit dates', () => {
  for (const id of PHASE7_SOFTWARE_IDS) {
    const item = phase4.software.find(s => s.id === id);
    const result = schemas.validateRecord(item, 'Software');
    assert.equal(result.valid, true, `${id}: ${JSON.stringify(result.errors)}`);
    assert.ok(schemas.isHttpsUrl(item.officialUrl), `${id} officialUrl must use HTTPS`);
    assert.ok(schemas.isHttpsUrl(item.releaseNotesUrl), `${id} releaseNotesUrl must use HTTPS`);
    assert.ok(['2026-12-23', '2026-12-30'].includes(item.lastVerified));
    assert.equal(item.status, 'verified');
    assert.ok(Array.isArray(item.sources) && item.sources.length >= 1);
    for (const source of item.sources) {
      assert.ok(schemas.isHttpsUrl(source.url));
      assert.ok(['2026-12-23', '2026-12-30'].includes(source.verifiedAt));
    }
  }
});

test('software release-notes catalog achieves exact 1:1 coverage with all 14 software programs', () => {
  const softwareIds = Array.from(phase4.software, s => s.id).sort();
  const noteProgramIds = Array.from(Object.keys(releaseNotes.programs)).sort();
  assert.deepEqual(noteProgramIds, softwareIds);

  const schema = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/architecture/schemas/software-release-note.schema.json'), 'utf8'));
  const validChannels = new Set(schema.properties.channel.enum);
  const validTypes = new Set(schema.properties.sections.items.properties.type.enum);

  for (const id of PHASE7_SOFTWARE_IDS) {
    const program = releaseNotes.programs[id];
    assert.ok(program, `Missing release-notes entry for ${id}`);
    assert.ok(schemas.isHttpsUrl(program.officialHistoryUrl));
    assert.equal(program.verifiedAt, '2026-12-23');
    assert.ok(Array.isArray(program.releases) && program.releases.length >= 1, `${id} must include at least 1 documented release`);
    const seenReleaseIds = new Set();
    for (const release of program.releases) {
      assert.ok(release.id && !seenReleaseIds.has(release.id));
      seenReleaseIds.add(release.id);
      assert.ok(validChannels.has(release.channel), `${release.id}: invalid channel ${release.channel}`);
      assert.ok(schemas.isValidDateOnly(release.releaseDate));
      assert.ok(schemas.isHttpsUrl(release.sourceUrl));
      assert.equal(release.verifiedAt, '2026-12-23');
      for (const section of release.sections) {
        assert.ok(validTypes.has(section.type));
        assert.equal(section.itemsAr.length, section.itemsEn.length);
      }
    }
    const dates = Array.from(program.releases, r => r.releaseDate);
    assert.deepEqual(dates, dates.slice().sort().reverse(), `${id}: releases must be ordered newest first`);
  }
});
