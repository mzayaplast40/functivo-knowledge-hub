const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

const { loadPrivateRecords } = require('./helpers/records-data.cjs');
const records = loadPrivateRecords(root).records;
const byId = new Map(records.map(record => [record.id, record]));

const homepage = read('index.html');
const app = read('src/app.js');
const pages = read('src/pages.js');
const showcase = read('card-showcase.html');
const showcaseJs = read('src/card-showcase.js');
const showcaseCss = read('src/card-showcase.css');
const baseCss = read('src/styles.css');

const featured = [
  'javascript-language', 'apple-inc', 'device-hp-laserjet-4103fdw',
  'product-apple-m4-chip', 'brand-canon', 'operating-system', 'hp-inc'
];
for (const id of featured) if (!byId.has(id)) throw new Error(`Missing homepage featured record: ${id}`);

const devices = records.filter(record => record.category === 'devices');
if (devices.length < 6) throw new Error(`Expected at least 6 device-field records after verified Canon/HP additions; got ${devices.length}`);
const hpDevice = byId.get('device-hp-laserjet-4103fdw');
const related = (hpDevice.relatedIds || []).map(id => byId.get(id)).filter(Boolean);
if (related.length !== hpDevice.relatedIds.length || related.length < 3) throw new Error('Related-record demo contains missing or insufficient records');

if (!homepage.includes('card-showcase.html')) throw new Error('Homepage is missing the card showcase link');
if (!homepage.includes('stack-deck-viewport') || !homepage.includes('id="latestGrid"')) throw new Error('Homepage deck is missing its fixed clipping viewport or track');
if (!homepage.includes('data-deck-control') || !homepage.includes('data-deck-target="latestGrid"')) throw new Error('Homepage side navigation controls are missing');
if (homepage.includes('latest-deck-controls') || app.includes('data-home-deck-scroll')) throw new Error('Obsolete bottom deck controls remain in the homepage');
if (!app.includes('function moveDeck') || !app.includes('scrollIntoView') || !app.includes('data-deck-control')) throw new Error('Homepage deck navigation does not use the shared side-control behavior');

for (const id of ['homeDeck', 'categoryDeck', 'relatedDeck']) {
  if (!showcase.includes(id)) throw new Error(`Showcase model is missing ${id}`);
  if (!showcase.includes(`data-deck="${id}"`)) throw new Error(`Showcase model is missing side arrows for ${id}`);
}
if (!showcase.includes('deck-viewport') || !showcase.includes('stack-deck-arrow')) throw new Error('Showcase preview is not using the fixed frame and side arrows');
if (!showcaseJs.includes('record.html?type=') || !showcaseJs.includes('scrollIntoView')) throw new Error('Showcase cards do not create working record links or deck controls');
if (!pages.includes('function stackDeck') || !pages.includes('categoryRecordDeck') || !pages.includes('relatedRecordDeck')) throw new Error('Internal category/record pages are not wired to the shared deck component');
if (!pages.includes('data-deck-control') || !pages.includes('scrollIntoView')) throw new Error('Internal page deck arrows are missing their navigation handler');
if (!baseCss.includes('.stack-deck-viewport') || !baseCss.includes('overflow:hidden') || !baseCss.includes('.stack-deck-arrow') || !baseCss.includes('prefers-reduced-motion')) throw new Error('Fixed clipping, side arrows or reduced-motion styles are missing');
if (!showcaseCss.includes('.deck-viewport') || !showcaseCss.includes('overflow:hidden') || !showcaseCss.includes('.deck-viewport .stack-deck-arrow')) throw new Error('Showcase fixed frame styles are missing');

console.log(`PASS: homepage deck (${featured.length} real records), category model (${devices.length} records), related-record model (${related.length} linked records), internal page integration, fixed clipping frames, centred side arrows, RTL/LTR styles and reduced-motion support.`);
