const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'src/taxonomy.js'), 'utf8'), context);
vm.runInContext(fs.readFileSync(path.join(root, 'src/topic-details.js'), 'utf8'), context);
const topics = context.window.FUNCTIVO_TAXONOMY.topics;
const details = context.window.FUNCTIVO_TOPIC_DETAILS;
assert.equal(topics.length, 52, 'all 52 taxonomy topics should remain present');
assert.equal(Object.keys(details).length, topics.length, 'every topic must have a dedicated expanded overview');
for (const topic of topics) {
  const detail = details[topic.id];
  assert.ok(detail, `expanded detail missing: ${topic.id}`);
  assert.ok(detail.overviewAr.length > 180, `Arabic overview is too short: ${topic.id}`);
  assert.ok(detail.overviewEn.length > 140, `English overview is too short: ${topic.id}`);
  for (const key of ['pointsAr', 'pointsEn', 'usesAr', 'usesEn']) {
    assert.ok(Array.isArray(detail[key]), `${key} missing: ${topic.id}`);
    assert.equal(detail[key].length, 3, `${key} must have 3 items: ${topic.id}`);
    assert.ok(detail[key].every(item => typeof item === 'string' && item.length > 15), `${key} has an empty item: ${topic.id}`);
  }
  assert.ok(detail.noteAr.length > 35 && detail.noteEn.length > 35, `context note missing: ${topic.id}`);
}
for (const file of ['topic.html', 'category.html', 'record.html', 'catalog.html', 'search.html', 'saved.html']) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(html.includes('src/topic-details.js'), `${file} must load topic details before the page controller`);
  assert.ok(html.indexOf('src/topic-details.js') < html.indexOf('src/pages.js'), `${file} must load detail data before pages.js`);
}
const pageController = fs.readFileSync(path.join(root, 'src/pages.js'), 'utf8');
assert.ok(pageController.includes('TOPIC_DETAILS=window.FUNCTIVO_TOPIC_DETAILS'), 'page controller must read extended topic details');
assert.ok(pageController.includes('topic-detail-grid') && pageController.includes('topic-use-list') && pageController.includes('topic-caution-block'), 'topic page must render detailed sections');
assert.ok(pageController.includes('const rich=(v)=>esc(v)'), 'formatted emphasis must be escaped before HTML emphasis is added');
const styles = fs.readFileSync(path.join(root, 'src/pages.css'), 'utf8');
for (const selector of ['.topic-overview-block', '.topic-detail-grid', '.topic-use-list', '.topic-caution-block']) {
  assert.ok(styles.includes(selector), `missing topic overview style ${selector}`);
}
console.log(`PASS: ${topics.length} bilingual topic overviews, 3 detailed aspects, 3 applications and contextual notes per topic; all page templates load the dataset and styles.`);
