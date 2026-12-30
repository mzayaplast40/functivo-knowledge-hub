const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

function createSearchEngine(publishRecords = true) {
  const window = {};
  const document = {
    documentElement: { lang: 'ar' },
    readyState: 'loading',
    addEventListener() {}
  };
  const context = { window, document, console, URL, URLSearchParams, Date, Intl };
  for (const file of ['src/data.js', 'src/i18n.js', 'src/taxonomy.js', 'src/phase4-data.js', 'src/device-encyclopedia-data.js']) {
    vm.runInNewContext(read(file), context, { filename: file });
  }
  window.FUNCTIVO_RECORDS = loadPrivateRecords(root);
  if (publishRecords) for (const record of window.FUNCTIVO_RECORDS.records) record.contentStatus = 'Published';
  vm.runInNewContext(read('src/content-policy.js'), context, { filename: 'src/content-policy.js' });
  vm.runInNewContext(read('src/phase9-search.js'), context, { filename: 'src/phase9-search.js' });
  return window.FUNCTIVO_SEARCH;
}

const engine = createSearchEngine(true);

test('Phase 09 builds a unified index from the actual bilingual datasets', () => {
  assert.ok(engine.count >= 260);
  assert.equal(engine.index.filter((item) => item.kind === 'category').length, 13);
  assert.equal(engine.index.filter((item) => item.kind === 'topic').length, 52);
  assert.ok(engine.index.filter((item) => item.kind === 'record').length >= 164);
  const phase4Ctx = { window: {} };
  vm.runInNewContext(read('src/phase4-data.js'), phase4Ctx, { filename: 'src/phase4-data.js' });
  const p4 = phase4Ctx.window.FUNCTIVO_PHASE4 || {};
  const expectedPhase4 = (p4.software || []).length + (p4.operatingSystems || []).length + (p4.drivers || []).length;
  assert.equal(engine.index.filter((item) => item.kind === 'phase4').length, expectedPhase4);
  assert.ok(engine.index.every((item) => item.href && item.id && item.titleAr && item.titleEn));
});

test('Phase 09 domain profiles are searchable by names and specialized facts in Arabic and English', () => {
  for (const [query, id, language] of [
    ['التضخم', 'inflation-price-level-change', 'ar'],
    ['Consumer Price Index', 'inflation-price-level-change', 'en'],
    ['التعلم مدى الحياة', 'unesco-lifelong-learning', 'ar'],
    ['ISCED-P', 'unesco-isced-2011', 'en'],
    ['WGS 84', 'wgs84-geodetic-reference-system', 'en'],
    ['ميثاق أوتاوا', 'who-health-promotion', 'ar'],
    ['Rating Pending', 'esrb-video-game-rating-system', 'en'],
    ['التصنيع الذكي', 'nist-smart-manufacturing', 'ar']
  ]) {
    assert.ok(engine.search(query, { language }).some(item => item.id === id), `domain profile search should find ${id} from ${query}`);
  }
});

test('Arabic and English exact-name searches return the same real record', () => {
  assert.ok(engine.search('جافاسكريبت', { language: 'ar' }).some((item) => item.id === 'javascript-language'));
  assert.ok(engine.search('JavaScript', { language: 'en' }).some((item) => item.id === 'javascript-language'));
});

test('search covers topic body text, descriptions, aliases and source metadata', () => {
  assert.ok(engine.search('Node.js', { language: 'en' }).some((item) => item.id === 'javascript-language'));
  assert.ok(engine.search('MDN', { language: 'en' }).some((item) => item.id === 'javascript-language'));
  assert.ok(engine.search('مصطلحات علمية', { language: 'ar' }).some((item) => item.id === 'scientific-terminology'));
});

test('Arabic-English synonym expansion finds related entries', () => {
  assert.ok(engine.search('pc', { language: 'en' }).some((item) => item.category === 'devices'));
  assert.ok(engine.search('حاسب', { language: 'ar' }).some((item) => item.category === 'devices'));
  assert.ok(engine.search('AI', { language: 'en' }).some((item) => item.id === 'artificial-intelligence'));
});

test('technical definitions are searchable by Arabic terms, English names and abbreviations', () => {
  for (const [query, id] of [
    ['كرت الرسوميات', 'graphics-processing-unit'], ['ذاكرة الوصول العشوائي', 'random-access-memory'],
    ['NVMe', 'nvme'], ['USB', 'usb'], ['الحوسبة السحابية', 'cloud-computing'],
    ['واجهة برمجة التطبيقات', 'application-programming-interface'], ['الأمن السيبراني', 'cybersecurity']
  ]) {
    assert.ok(engine.search(query, { language: /[\u0600-\u06ff]/.test(query) ? 'ar' : 'en' }).some(item => item.id === id), `search should find ${id} from ${query}`);
  }
});

test('scientific and engineering definitions are searchable in Arabic and English', () => {
  for (const [query, id, language] of [
    ['النظام الدولي للوحدات', 'si-system', 'ar'],
    ['عدم اليقين في القياس', 'measurement-uncertainty', 'ar'],
    ['قانون نيوتن الثاني', 'force', 'ar'],
    ['الكثافة', 'density', 'ar'],
    ['فرق الجهد الكهربائي', 'voltage', 'ar'],
    ['قانون أوم', 'ohms-law', 'ar'],
    ['electromagnetic wave', 'electromagnetic-wave', 'en'],
    ['wavelength', 'wavelength', 'en'],
    ['capacitance', 'capacitance', 'en']
  ]) {
    assert.ok(engine.search(query, { language }).some(item => item.id === id), `search should find ${id} from ${query}`);
  }
});

test('mathematics and statistics definitions are searchable in Arabic and English', () => {
  for (const [query, id, language] of [
    ['المتغير الرياضي', 'mathematical-variable', 'ar'],
    ['العبارة الجبرية', 'algebraic-expression', 'ar'],
    ['المعادلة الرياضية', 'mathematical-equation', 'ar'],
    ['مجال الدالة', 'function-domain', 'ar'],
    ['النسبة المئوية', 'percentage', 'ar'],
    ['logarithm', 'logarithm', 'en'],
    ['probability', 'probability', 'en'],
    ['arithmetic mean', 'arithmetic-mean', 'en'],
    ['standard deviation', 'standard-deviation', 'en'],
    ['correlation coefficient', 'correlation-coefficient', 'en']
  ]) {
    assert.ok(engine.search(query, { language }).some(item => item.id === id), `search should find ${id} from ${query}`);
  }
});

test('periodic-table, element and compound records are searchable in Arabic and English', () => {
  for (const [query, id, language] of [
    ['الجدول الدوري للعناصر', 'periodic-table', 'ar'],
    ['المجموعة في الجدول الدوري', 'group-periodic-table', 'ar'],
    ['atomic radius', 'atomic-radius', 'en'],
    ['electron affinity', 'electron-affinity', 'en'],
    ['كلوريد الصوديوم', 'sodium-chloride-compound', 'ar'],
    ['D-glucose', 'glucose-compound', 'en']
  ]) {
    assert.ok(engine.search(query, { language }).some(item => item.id === id), `search should find ${id} from ${query}`);
  }
});

test('limited typo tolerance and spelling correction are available', () => {
  const rows = engine.search('Samsng', { language: 'en', limit: 10 });
  assert.ok(rows.some((item) => item.id === 'samsung'));
  assert.equal(engine.suggestCorrection('Samsng'), 'samsung');
});

test('category and type filters are applied together', () => {
  const rows = engine.search('computer', { language: 'en', category: 'devices', type: 'device' });
  assert.ok(rows.length > 0);
  assert.ok(rows.every((item) => item.category === 'devices' && item.type === 'device'));
});

test('publisher/source filter uses existing source metadata, not guessed authors', () => {
  const rows = engine.search('JavaScript', { language: 'en', publisher: 'MDN Web Docs' });
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, 'javascript-language');
});

test('date filtering excludes undated records and supports newest ordering', () => {
  const dated = engine.search('', { date: 'dated', sort: 'newest' });
  assert.ok(dated.length > 0);
  assert.ok(dated.every((item) => item.timestamp > 0));
  for (let index = 1; index < dated.length; index += 1) {
    assert.ok(dated[index - 1].timestamp >= dated[index].timestamp);
  }
});

test('language filter searches the selected localized content rather than the other locale', () => {
  const arabic = engine.search('جافاسكريبت', { language: 'ar', languageFilter: 'ar' });
  const englishOnly = engine.search('جافاسكريبت', { language: 'en', languageFilter: 'en' });
  assert.ok(arabic.some((item) => item.id === 'javascript-language'));
  assert.equal(englishOnly.length, 0);
});

test('search cache keys keep localized-content filters independent', () => {
  const allLanguages = engine.search('جافاسكريبت', { language: 'ar', languageFilter: 'all' });
  const onlyEnglish = engine.search('جافاسكريبت', { language: 'ar', languageFilter: 'en' });
  assert.ok(allLanguages.some((item) => item.id === 'javascript-language'));
  assert.equal(onlyEnglish.length, 0);
});

test('highlighting escapes HTML and only wraps matching text', () => {
  const highlighted = engine.highlight('<script> JavaScript </script>', 'JavaScript');
  assert.match(highlighted, /&lt;script&gt;/);
  assert.match(highlighted, /<mark>JavaScript<\/mark>/);
  assert.doesNotMatch(highlighted, /<script>/);
});

test('global search is local-only and guards query length', () => {
  const source = read('src/phase9-search.js');
  assert.doesNotMatch(source, /\bfetch\s*\(|XMLHttpRequest|WebSocket/);
  assert.match(source, /MAX_QUERY_LENGTH = 120/);
  assert.equal(engine.search('A'.repeat(200), { limit: 5 }).length, 0);
});

test('advanced search exposes date, language, source, sort and incremental loading controls', () => {
  const pages = read('src/pages.js');
  assert.match(pages, /filterLanguage/);
  assert.match(pages, /filterDate/);
  assert.match(pages, /filterPublisher/);
  assert.match(pages, /value="newest"/);
  assert.match(pages, /loadMoreResults/);
  assert.match(pages, /suggestCorrection/);
  assert.match(pages, /بيانات مؤلف المحتوى غير موجودة/);
});

test('homepage suggestions use the unified search index and support Ctrl+K global search', () => {
  const app = read('src/app.js');
  const module = read('src/phase9-search.js');
  assert.match(app, /window\.FUNCTIVO_SEARCH\.search/);
  assert.match(app, /ArrowDown/);
  assert.match(module, /event\.key\.toLowerCase\(\) === "k"/);
  assert.match(module, /event\.key === "\/"/);
  assert.match(module, /aria-modal="true"/);
  assert.doesNotMatch(module, /const homeInput = \$(\"#knowledgeSearch\")/);
  assert.match(app, /!document\.getElementById\(\"phase9SearchOverlay\"\)/);
});

test('Phase 09 assets load on all public pages and remain excluded from local admin', () => {
  const htmlFiles = fs.readdirSync(root).filter((file) => file.endsWith('.html') && !['community-preview.html', 'account.html', 'profile.html', 'cms.html'].includes(file));
  for (const file of htmlFiles) {
    const html = read(file);
    if (file === 'admin.html' || file === 'assistant-admin.html') {
      assert.doesNotMatch(html, /phase9-search\.(?:css|js)/);
      continue;
    }
    assert.match(html, /href="src\/phase9-search\.css(?:\?v=[^"]+)?"/i, `${file} missing CSS`);
    assert.match(html, /src="src\/phase9-search\.js(?:\?v=[^"]+)?"/i, `${file} missing JS`);
  }
});

test('search data dependencies load before the engine and page controllers load after it', () => {
  const htmlFiles = fs.readdirSync(root).filter((file) => file.endsWith('.html') && !['admin.html', 'assistant-admin.html', 'community-preview.html', 'account.html', 'profile.html', 'cms.html'].includes(file));
  for (const file of htmlFiles) {
    const scripts = [...read(file).matchAll(/<script[^>]+src="([^"]+)"/gi)].map((match) => match[1].split('?')[0]);
    const position = (name) => scripts.findIndex((src) => src.endsWith(name));
    const enginePosition = position('phase9-search.js');
    for (const dependency of ['data.js', 'taxonomy.js', 'records-data.js', 'phase4-data.js', 'device-encyclopedia-data.js']) {
      assert.ok(position(dependency) >= 0 && position(dependency) < enginePosition, `${file}: ${dependency} must load before phase9-search.js`);
    }
    for (const controller of ['pages.js', 'app.js', 'phase4.js', 'policies.js', 'card-showcase.js']) {
      if (position(controller) >= 0) assert.ok(enginePosition < position(controller), `${file}: phase9-search.js must load before ${controller}`);
    }
  }
});

test('global search avoids duplicate homepage listeners and exposes dialog state', () => {
  const module = read('src/phase9-search.js');
  const app = read('src/app.js');
  assert.doesNotMatch(module, /const homeInput = \$\("#knowledgeSearch"\)/);
  assert.match(module, /aria-haspopup", "dialog"/);
  assert.match(module, /aria-expanded", "false"/);
  assert.match(app, /!document\.getElementById\("phase9SearchOverlay"\)/);
});

test('advanced search opens a selected suggestion with Enter and preserves applied filters in the URL', () => {
  const pages = read('src/pages.js');
  assert.match(pages, /event\.key===\"Enter\"&&!suggestions\.hidden&&activeSuggestion>=0/);
  assert.match(pages, /location\.href=nodes\[activeSuggestion\]\.href/);
  assert.match(pages, /Object\.entries\(values\)\.forEach/);
  assert.match(pages, /url\.searchParams\.set\(key,value\)/);
});

test('every indexed entry has a resolvable local destination and a unique type identity', () => {
  const identities = new Set();
  for (const item of engine.index) {
    const identity = `${item.kind}:${item.type}:${item.id}`;
    assert.ok(!identities.has(identity), `duplicate search identity: ${identity}`);
    identities.add(identity);
    const destination = item.href.split(/[?#]/)[0];
    assert.ok(fs.existsSync(path.join(root, destination)), `${item.id}: missing destination ${destination}`);
  }
  assert.equal(identities.size, engine.count);
});

test('public search includes all owner-published records with stable slug destinations', () => {
  const publicEngine = createSearchEngine(false);
  const publicRecords = publicEngine.index.filter(item => item.kind === 'record');
  const expectedPublished = loadPrivateRecords(root).records.filter(r => r.contentStatus === 'Published').length;
  assert.equal(publicRecords.length, expectedPublished);
  const expectedTotal = publicEngine.index.filter(item => item.kind !== 'record').length + expectedPublished;
  assert.equal(publicEngine.count, expectedTotal);
  assert.ok(publicRecords.every(item => typeof item.href === 'string' && item.href.includes('id=')));
  assert.ok(publicRecords.every(item => new URLSearchParams(item.href.split('?')[1]).get('id') === item.slug));
});

test('CPU architecture records remain searchable after merging with science and engineering', () => {
  for (const [query, id, language] of [
    ['معمارية مجموعة التعليمات', 'isa', 'ar'],
    ['Instruction Set Architecture', 'isa', 'en'],
    ['Cache coherence', 'cache-coherence', 'en'],
    ['NUMA', 'numa', 'en'],
    ['تعدد الخيوط المتزامن', 'simultaneous-multithreading', 'ar']
  ]) assert.ok(engine.search(query, { language }).some(item => item.id === id), `search should find ${id} from ${query}`);
});


test('chemistry and atomic-structure definitions are searchable in Arabic and English', () => {
  for (const [query, id, language] of [
    ['الذرة', 'atom', 'ar'],
    ['الجزيء', 'molecule', 'ar'],
    ['الأيون الموجب', 'cation', 'ar'],
    ['النظير الكيميائي', 'isotope', 'ar'],
    ['العدد الذري', 'atomic-number', 'ar'],
    ['الكتلة الذرية النسبية', 'relative-atomic-mass', 'ar'],
    ['الصيغة التجريبية', 'empirical-formula', 'ar'],
    ['covalent bond', 'covalent-bond', 'en'],
    ['electronegativity', 'electronegativity', 'en'],
    ['oxidation state', 'oxidation-state', 'en'],
    ['pH', 'pH', 'en'],
    ['العدد الستوكيومتري', 'stoichiometric-number', 'ar'],
    ['المتفاعل المحدد', 'limiting-reactant', 'ar'],
    ['theoretical yield', 'theoretical-yield', 'en'],
    ['percent yield', 'percent-yield', 'en'],
    ['molarity', 'molarity', 'en'],
    ['solubility', 'solubility', 'en']
  ]) {
    assert.ok(engine.search(query, { language }).some(item => item.id === id), `search should find ${id} from ${query}`);
  }
});
