const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

const i18n = read('src/i18n.js');
assert.match(i18n, /metaDescription:\s*"مركز معرفي/);
assert.match(i18n, /metaDescription:\s*"A bilingual knowledge hub/);

const app = read('src/app.js');
assert.match(app, /meta\[name="description"\]/);
assert.match(app, /FUNCTIVO_UPDATE_SEO\?\.\(\{\s*lang:\s*language/);

const phase4 = read('src/phase4.js');
assert.match(phase4, /FUNCTIVO_UPDATE_SEO\?\.\(\{\s*lang,\s*title:\s*document\.title,\s*description/);

const policies = read('src/policies.js');
assert.match(policies, /description:"Functivo Knowledge Hub policies/);
assert.match(policies, /description:"سياسات Functivo Knowledge Hub/);
assert.match(policies, /#pageSchema/);
assert.match(policies, /data-open-privacy-settings/);

for (const file of ['index.html','catalog.html','category.html','topic.html','record.html','software.html','drivers.html','operating-systems.html','policies.html','assistant.html','search.html','devices.html']) {
  assert.match(read(file), /src\/consent\.css/, `${file} must load privacy preferences styles`);
}
console.log('PASS: locale changes refresh page metadata, policies have locale-aware descriptions/schema, and pages load the consent UI stylesheet.');
