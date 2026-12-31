const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const loadWindowData = rel => {
  const sandbox = { window: {} };
  vm.runInNewContext(read(rel), sandbox, { filename: rel });
  return sandbox.window;
};

const phase4 = loadWindowData('src/phase4-data.js').FUNCTIVO_PHASE4;
const notes = loadWindowData('src/software-release-notes-data.js').FUNCTIVO_SOFTWARE_RELEASE_NOTES;

const expectedIds = [
  '7zip-26-06',
  'libreoffice-26-8-3',
  'google-chrome-159',
  'mozilla-firefox-162',
  'visual-studio-code-150',
  'vlc-3-0-24',
  'git-2-98-0',
  'nodejs-26-13-0-lts',
  'python-3-15-3',
  'blender-5-3',
  'gimp-3-2-8',
  'obs-studio-33-0',
  'keepassxc-2-8-0',
  'audacity-4-0-2',
  'software-postgresql',
  'software-docker'
];

 test('release-notes page is a separate bilingual page with its own styles and data', () => {
  const html = read('software-release-notes.html');
  assert.ok(html.includes('id="softwareReleaseNotesContent"'));
  assert.ok(html.includes('src/software-release-notes-data.js'));
  assert.ok(html.includes('src/software-release-notes.js'));
  assert.ok(html.includes('src/software-release-notes.css'));
  assert.ok(html.includes('data-lang="ar"') && html.includes('data-lang="en"'));
  assert.ok(html.includes('href="software.html"'));
});

test('every existing software record has its own release-notes destination', () => {
  assert.deepEqual(Array.from(phase4.software, item => item.id).sort(), expectedIds.slice().sort());
  const controller = read('src/phase4.js');
  assert.ok(controller.includes('software-release-notes.html?id=${encodeURIComponent(item.id)}'));
  assert.ok(controller.includes('lang=${encodeURIComponent(lang)}'));
  assert.ok(!controller.includes('${item.releaseNotesUrl?safeLink(item.releaseNotesUrl,text("releaseNotes")):""}'));
});

test('release-note data covers all six software records with official HTTPS history links', () => {
  assert.deepEqual(Object.keys(notes.programs).sort(), expectedIds.slice().sort());
  for (const id of expectedIds) {
    const item = notes.programs[id];
    assert.ok(/^https:\/\//.test(item.officialHistoryUrl), `${id} must link to an official HTTPS release history`);
    assert.ok(item.verifiedAt, `${id} requires a verification date`);
    assert.ok(item.coverageAr && item.coverageEn, `${id} requires bilingual coverage notes`);
    assert.ok(Array.isArray(item.releases), `${id} requires a release list, even when not curated yet`);
  }
});

test('curated release entries contain bilingual categorized notes and official sources', () => {
  const validTypes = new Set(['features', 'improvements', 'fixes', 'security', 'compatibility', 'knownIssues', 'deprecations']);
  for (const [programId, program] of Object.entries(notes.programs)) {
    const seen = new Set();
    for (const release of program.releases) {
      assert.ok(release.id && release.version && /^\d{4}-\d{2}-\d{2}$/.test(release.releaseDate), `${programId}: release identity/date required`);
      assert.ok(!seen.has(release.id), `${programId}: duplicate release id ${release.id}`);
      seen.add(release.id);
      assert.ok(/^https:\/\//.test(release.sourceUrl), `${release.id}: HTTPS source required`);
      assert.ok(release.verifiedAt, `${release.id}: verification date required`);
      assert.ok(Array.isArray(release.sections) && release.sections.length, `${release.id}: at least one change section required`);
      for (const section of release.sections) {
        assert.ok(validTypes.has(section.type), `${release.id}: unsupported change type ${section.type}`);
        assert.ok(Array.isArray(section.itemsAr) && section.itemsAr.length, `${release.id}: Arabic note missing`);
        assert.ok(Array.isArray(section.itemsEn) && section.itemsEn.length, `${release.id}: English note missing`);
        assert.equal(section.itemsAr.length, section.itemsEn.length, `${release.id}: bilingual note count mismatch`);
      }
    }
    const dates = program.releases.map(release => release.releaseDate);
    assert.deepEqual(dates, dates.slice().sort().reverse(), `${programId}: releases must be newest first`);
  }
});

test('7-Zip history contains the recent documented release sequence without invented installer downloads', () => {
  const seven = notes.programs['7zip-26-06'];
  assert.equal(seven.releases.length, 11);
  assert.deepEqual(Array.from(seven.releases, release => release.version), ['26.06','26.05','26.04','26.03','26.02','26.01','26.00','25.01','25.00','24.09','24.08']);
  assert.ok(seven.releases.some(release => release.sections.some(section => section.type === 'security')));
  const assets = fs.readdirSync(path.join(root, 'assets'), { withFileTypes: true });
  assert.ok(!assets.some(file => file.isFile() && /\.(exe|msi|zip|iso)$/i.test(file.name)));
});

test('Chrome, VS Code, LibreOffice, Firefox and VLC curated release summaries are present', () => {
  assert.equal(notes.programs['google-chrome-159'].releases[0].version, '159.0.8154.58 / 159.0.8154.58–.59');
  assert.equal(notes.programs['visual-studio-code-150'].releases[0].version, '1.150.0');
  assert.equal(notes.programs['libreoffice-26-8-3'].releases[0].version, '26.8.3');
  assert.deepEqual(Array.from(notes.programs['mozilla-firefox-162'].releases, r => r.version), ['162.0.2', '162.0.1', '162.0']);
  assert.ok(notes.programs['mozilla-firefox-162'].releases.every(r => !/esr/i.test(r.channel)));
  assert.deepEqual(Array.from(notes.programs['vlc-3-0-24'].releases, r => r.version), ['3.0.24']);
  assert.equal(notes.programs['vlc-3-0-24'].releases[0].releaseDate, '2026-09-22');
});

test('detail controller validates ids, escapes displayed content and excludes thin pages from indexing', () => {
  const controller = read('src/software-release-notes.js');
  assert.ok(controller.includes('P4.software.find(item => item.id === id)'));
  assert.ok(controller.includes('const esc = value => String(value ?? "").replace'));
  assert.ok(controller.includes('const safeHttps = value => /^https:\\/\\//i.test'));
  assert.ok(controller.includes('const indexable = releases.length >= 2'));
  assert.ok(controller.includes('platformText') && controller.includes('archText'));
  assert.ok(controller.includes('noindex,follow'));
  assert.ok(controller.includes('releaseSearchText'));
  assert.ok(controller.includes('filterState.category'));
});


test('release history supports side-by-side version comparison with bilingual controls', () => {
  const controller = read('src/software-release-notes.js');
  const css = read('src/software-release-notes.css');
  assert.ok(controller.includes('function renderComparison()'));
  assert.ok(controller.includes('rnCompareFirst') && controller.includes('rnCompareSecond'));
  assert.ok(controller.includes('rnCompareResults') && controller.includes('compareAction'));
  assert.ok(css.includes('.rn-compare-grid') && css.includes('@media(max-width:600px)'));
  assert.ok(controller.includes('compareTitle:') && controller.includes('compareTitle:"Compare two releases"'));
});

test('release note storage schema and relational change-item table are present', () => {
  const schema = JSON.parse(read('docs/architecture/schemas/software-release-note.schema.json'));
  assert.ok(schema.required.includes('version') && schema.required.includes('releaseDate') && schema.required.includes('sourceUrl') && schema.required.includes('verifiedAt'));
  assert.ok(schema.properties.sections.items.properties.type.enum.includes('security'));
  const sql = read('docs/database/PHASE-04-CATALOG-SCHEMA.sql');
  assert.ok(sql.includes('CREATE TABLE IF NOT EXISTS software_release_changes'));
  assert.ok(sql.includes('REFERENCES software_releases(id) ON DELETE CASCADE'));
  assert.ok(sql.includes('source_reference_id TEXT REFERENCES source_references(id)'));
});

test('release comparison renders real categorized changes and responds to version selection', () => {
  const sandbox = loadWindowData('src/software-release-notes-data.js');
  const catalog = loadWindowData('src/phase4-data.js');
  const i18n = loadWindowData('src/i18n.js');
  const elements = new Map();
  const makeElement = id => ({
    id,
    innerHTML: '',
    textContent: '',
    content: '',
    value: '',
    hidden: false,
    dataset: {},
    classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
    attributes: {},
    listeners: {},
    addEventListener(type, callback) { this.listeners[type] = callback; },
    setAttribute(name, value) { this.attributes[name] = value; },
    getAttribute(name) { return this.attributes[name]; },
    dispatch(type, event = {}) { this.listeners[type]?.({ target: this, ...event }); }
  });
  const rootElement = makeElement('softwareReleaseNotesContent');
  Object.defineProperty(rootElement, 'innerHTML', {
    get() { return this._html || ''; },
    set(value) {
      this._html = value;
      for (const match of value.matchAll(/id="([^"]+)"/g)) {
        if (!elements.has(match[1])) elements.set(match[1], makeElement(match[1]));
      }
    }
  });
  elements.set(rootElement.id, rootElement);
  const meta = makeElement('description-meta');
  const canonical = makeElement('canonical-link');
  const doc = {
    title: '',
    documentElement: { lang: '', dir: '' },
    body: { classList: { toggle() {} } },
    getElementById(id) { return elements.get(id) || null; },
    querySelector(selector) {
      if (selector === 'meta[name="description"]') return meta;
      if (selector === 'link[rel="canonical"]') return canonical;
      return null;
    },
    querySelectorAll() { return []; },
    addEventListener() {}
  };
  const context = {
    window: {
      FUNCTIVO_PHASE4: catalog.FUNCTIVO_PHASE4,
      FUNCTIVO_SOFTWARE_RELEASE_NOTES: sandbox.FUNCTIVO_SOFTWARE_RELEASE_NOTES,
      FUNCTIVO_I18N: i18n.FUNCTIVO_I18N
    },
    document: doc,
    location: { search: '?id=7zip-26-06&lang=ar', href: 'https://example.test/software-release-notes.html?id=7zip-26-06&lang=ar' },
    localStorage: { getItem() { return null; }, setItem() {} },
    history: { replaceState() {} },
    URL,
    URLSearchParams,
    Intl,
    Date,
    console
  };
  vm.runInNewContext(read('src/software-release-notes.js'), context, { filename: 'src/software-release-notes.js' });
  const compareResults = elements.get('rnCompareResults');
  assert.ok(compareResults, 'comparison result host must render');
  assert.ok(compareResults.innerHTML.includes('26.06') && compareResults.innerHTML.includes('26.05'));
  assert.ok(compareResults.innerHTML.includes('تحسينات') || compareResults.innerHTML.includes('إصلاحات'));
  const second = elements.get('rnCompareSecond');
  assert.ok(second, 'second version selector must render');
  second.value = '7zip-26-04';
  second.dispatch('change');
  assert.ok(compareResults.innerHTML.includes('26.04'), 'comparison must update when the selected version changes');
});
