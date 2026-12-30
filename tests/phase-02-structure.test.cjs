const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const context = { window: {}, console, URLSearchParams, URL, location: { pathname: '/category.html', search: '?id=definitions', origin: 'http://localhost' }, document: {}, localStorage: { getItem: () => null, setItem: () => {} }, setTimeout, clearTimeout };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'src/data.js'), 'utf8'), context);
vm.runInContext(fs.readFileSync(path.join(root, 'src/taxonomy.js'), 'utf8'), context);
const categories = context.window.FUNCTIVO_DATA.categories;
const topics = context.window.FUNCTIVO_TAXONOMY.topics;
assert.equal(categories.length, 13, '13 knowledge categories must exist');
assert.equal(topics.length, 52, '52 topic records must exist');
assert.equal(new Set(categories.map(x => x.id)).size, categories.length, 'category IDs must be unique');
assert.equal(new Set(topics.map(x => x.id)).size, topics.length, 'topic IDs must be unique');
for (const topic of topics) {
  assert.ok(categories.some(category => category.id === topic.category), `orphan topic: ${topic.id}`);
  assert.ok(topic.title && topic.titleEn && topic.summary && topic.summaryEn, `missing bilingual fields: ${topic.id}`);
  assert.ok(Array.isArray(topic.keywords) && topic.keywords.length, `missing keywords: ${topic.id}`);
}
for (const category of categories) {
  assert.equal(topics.filter(topic => topic.category === category.id).length, 4, `category topic count mismatch: ${category.id}`);
}
for (const file of ['category.html', 'topic.html', 'search.html', 'saved.html']) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(html.includes('src/taxonomy.js'), `${file} must load taxonomy`);
  assert.ok(html.includes('src/pages.js'), `${file} must load page router`);
  assert.ok(html.includes('src/pages.css'), `${file} must load internal page styles`);
  assert.ok(html.includes('<header class="site-header" id="top"'), `${file} must provide a working back-to-top target`);
  assert.ok(html.includes('id="mainNavigation"'), `${file} must expose the mobile navigation target`);
  assert.ok(html.includes('aria-controls="mainNavigation"'), `${file} mobile menu button must control the navigation region`);
  assert.ok(html.includes('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'), `${file} must show a visible menu icon`);
  for (const key of ['navHome', 'navSections', 'advancedSearch', 'saved', 'footerDescription', 'footerExplore', 'footerAbout', 'aboutLink', 'sourcesLink', 'privacyLink', 'footerRights', 'backTop']) {
    assert.ok(html.includes(`data-t="${key}"`), `${file} must expose the ${key} translation`);
  }
}
const homepage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(homepage.includes('href="search.html"'), 'home page must link to advanced search');
assert.ok(homepage.includes('src/taxonomy.js'), 'home page must load taxonomy before app');
for (const file of fs.readdirSync(root).filter(file => file.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  if (!html.includes('src/phase9-search.js')) continue;
  assert.ok(html.includes('src/device-encyclopedia-data.js'), `${file} must load device taxonomy for a consistent unified index`);
  assert.ok(html.indexOf('src/device-encyclopedia-data.js') < html.indexOf('src/phase9-search.js'), `${file} must load device taxonomy before the unified search index`);
}

const app = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
assert.ok(app.includes('window.location.href = target.href'), 'home category actions must navigate to category pages');
assert.match(app, /window\.location\.href\s*=\s*`saved\.html\?lang=\$\{encodeURIComponent\(state\.language\)\}`/, 'home saved action must navigate to saved page');
assert.ok(app.includes('window.addEventListener("hashchange", openInfoFromHash)'), 'homepage info dialogs must support direct hash links');
const pageController = fs.readFileSync(path.join(root, 'src/pages.js'), 'utf8');
assert.ok(pageController.includes('function translatePageShell()'), 'internal page shell must translate shared navigation and footer');
const translations = fs.readFileSync(path.join(root, 'src/i18n.js'), 'utf8');
for (const key of ['navLabel', 'menuOpen', 'menuClose']) assert.ok(translations.includes(`${key}:`), `shared shell translation ${key} must exist`);

const savedPage = fs.readFileSync(path.join(root, 'saved.html'), 'utf8');
assert.ok(savedPage.includes('src/device-encyclopedia-data.js'), 'saved page must load device section records before the page controller');
const expandedPageController = fs.readFileSync(path.join(root, 'src/pages.js'), 'utf8');
for (const key of ['saved-phase4-v1', 'saved-device-sections-v1', 'savedPhase4', 'savedDeviceSections']) {
  assert.ok(expandedPageController.includes(key), `saved library must support ${key}`);
}
for (const token of ['technical', 'devices', 'phase4:', 'deviceSection']) {
  assert.ok(expandedPageController.includes(token), `saved library must expose ${token}`);
}
const phase4Controller = fs.readFileSync(path.join(root, 'src/phase4.js'), 'utf8');
assert.ok(phase4Controller.includes('data-phase4-save'), 'software, driver and OS cards must expose save controls');
assert.ok(phase4Controller.includes('saved-phase4-v1'), 'technical saves must persist to the shared saved-library key');
const phase4Css = fs.readFileSync(path.join(root, 'src/phase4.css'), 'utf8');
assert.ok(phase4Css.includes('.p4-bookmark-button'), 'technical save controls must have visible focusable styling');
const deviceController = fs.readFileSync(path.join(root, 'src/devices.js'), 'utf8');
assert.ok(deviceController.includes('data-device-save'), 'device category cards must expose save controls');
assert.ok(deviceController.includes('saved-device-sections-v1'), 'device categories must persist in the shared saved library');
const deviceCss = fs.readFileSync(path.join(root, 'src/devices.css'), 'utf8');
assert.ok(deviceCss.includes('.device-save-button'), 'device save controls must have visible styling');

console.log(`PASS: ${categories.length} categories, ${topics.length} topics, bilingual fields, taxonomy relationships, internal page templates and home navigation.`);
