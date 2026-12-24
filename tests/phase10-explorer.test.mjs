import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createKnowledgeGraph } from '../src/phase10-graph-model.mjs';
import { createApplication, loadConfig } from '../server/server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function loadPublicData() {
  const sandbox = { window: {} };
  const context = vm.createContext(sandbox);
  for (const file of ['src/data.js', 'src/taxonomy.js', 'src/phase4-data.js', 'src/os-updates-data.js', 'src/device-encyclopedia-data.js', 'src/records-data.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), context, { filename: file });
  }
  return sandbox.window;
}

const data = loadPublicData();

test('builds a typed knowledge graph from current public catalogs', () => {
  const graph = createKnowledgeGraph({
    categories: data.FUNCTIVO_DATA.categories,
    topics: data.FUNCTIVO_TAXONOMY.topics,
    records: data.FUNCTIVO_RECORDS.records,
    phase4: data.FUNCTIVO_PHASE4,
    devices: data.FUNCTIVO_DEVICE_SECTIONS,
    language: 'en'
  });
  assert.equal(graph.nodes.filter(item => item.type === 'category').length, 13);
  assert.equal(graph.nodes.filter(item => item.type === 'topic').length, 52);
  assert.equal(graph.nodes.filter(item => item.type === 'software').length, 14);
  assert.equal(graph.nodes.filter(item => item.type === 'driver').length, 19);
  assert.equal(graph.nodes.filter(item => item.type === 'os').length, 22);
  assert.equal(graph.nodes.filter(item => item.type === 'osUpdate').length, 20);
  assert.ok(graph.edges.some(edge => edge.from === 'osUpdate:windows-kb5143899-2026-12' && edge.to === 'os:windows-11-26h2' && edge.relation === 'applies-to-release'));
  assert.ok(graph.edges.some(edge => edge.from === 'osUpdate:windows-kb5143899-2026-12' && edge.to === 'os:windows-11-24h2-ee' && edge.relation === 'applies-to-release'));
  assert.equal(graph.nodes.filter(item => item.type === 'device').length, 10);
  assert.equal(graph.nodes.filter(item => item.type === 'record').length, 545, 'all owner-published knowledge records must enter the public graph');
  const recordNodes = graph.nodes.filter(item => item.type === 'record');
  assert.ok(recordNodes.every(node => node.href.includes(`id=${encodeURIComponent(node.item.slug || node.rawId)}`)));
  assert.equal(new Set(recordNodes.map(node => node.href)).size, 545, 'all record deep links must be unique');
  assert.ok(graph.edges.some(edge => edge.from === 'topic:artificial-intelligence' && edge.to === 'category:technology'));
  assert.ok(graph.nodes.every(node => node.title && node.id));
});

test('excludes unpublished records and links to unpublished related records', () => {
  const graph = createKnowledgeGraph({
    categories: [{ id: 'definitions', title: 'Definitions' }],
    records: [
      { id: 'visible', title: 'Visible', category: 'definitions', contentStatus: 'Published', relatedIds: ['private'] },
      { id: 'private', title: 'Private', category: 'definitions', contentStatus: 'In Review', relatedIds: ['visible'] }
    ]
  });
  assert.deepEqual(graph.nodes.filter(node => node.type === 'record').map(node => node.rawId), ['visible']);
  assert.equal(graph.edges.some(edge => edge.relation === 'explicit-related'), false);
});

test('adds explicit relationship edges only between published record IDs', () => {
  const graph = createKnowledgeGraph({
    categories: [{ id: 'definitions', title: 'Definitions' }],
    records: [
      { id: 'one', title: 'One', category: 'definitions', contentStatus: 'Published', relatedIds: ['two', 'missing'] },
      { id: 'two', title: 'Two', category: 'definitions', contentStatus: 'Published' }
    ]
  });
  assert.deepEqual(graph.edges.filter(edge => edge.relation === 'explicit-related'), [
    { from: 'record:one', to: 'record:two', relation: 'explicit-related', sourceUrl: '' }
  ]);
});

test('shows vendor compatibility only with HTTPS evidence and recognized source statuses', () => {
  const graph = createKnowledgeGraph({
    categories: [{ id: 'drivers', title: 'Drivers' }],
    phase4: {
      drivers: [{ id: 'driver-a', title: 'Driver A', category: 'drivers' }],
      compatibility: [
        { id: 'valid', driverId: 'driver-a', status: 'listed-by-vendor', sourceUrl: 'https://vendor.example/support', osScopeEn: 'Windows 11 x64' },
        { id: 'http', driverId: 'driver-a', status: 'listed-by-vendor', sourceUrl: 'http://vendor.example' },
        { id: 'unverified', driverId: 'driver-a', status: 'unverified', sourceUrl: 'https://vendor.example/other' },
        { id: 'unknown-driver', driverId: 'missing', status: 'os-selector', sourceUrl: 'https://vendor.example/selector' }
      ]
    },
    language: 'en'
  });
  assert.equal(graph.nodes.filter(node => node.type === 'scope').length, 1);
  assert.deepEqual(graph.edges.filter(edge => ['compatibility', 'selector'].includes(edge.relation)), [
    { from: 'driver:driver-a', to: 'scope:valid', relation: 'compatibility', sourceUrl: 'https://vendor.example/support' }
  ]);
  assert.match(graph.nodes.find(node => node.type === 'scope').description, /not mapped to a specific feature release/i);
});

test('deduplicates graph edges and attaches device groups to the devices category', () => {
  const graph = createKnowledgeGraph({
    categories: [{ id: 'devices', title: 'Devices' }],
    devices: [{ id: 'printers', title: 'Printers' }]
  });
  assert.equal(graph.edges.length, 1);
  assert.deepEqual(graph.edges[0], { from: 'device:printers', to: 'category:devices', relation: 'belongs', sourceUrl: '' });
});

test('explorer page uses the tested graph model and caps comparisons at four items', () => {
  const html = fs.readFileSync(path.join(ROOT, 'knowledge-explorer.html'), 'utf8');
  const script = fs.readFileSync(path.join(ROOT, 'src/phase10-explorer.js'), 'utf8');
  assert.match(html, /type="module" src="src\/phase10-explorer\.js"/);
  assert.match(script, /createKnowledgeGraph\(/);
  assert.match(script, /selected\.length >= 4/);
  assert.match(script, /compareFields/);
  assert.match(script, /data-node-id/);
});


test('serves the bilingual explorer page and its ES module through the secure local server', async () => {
  const { server } = createApplication({ projectRoot: ROOT, config: { ...loadConfig(), assistantEnabled: false, analyticsEnabled: false } });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const page = await fetch(`${base}/knowledge-explorer.html`);
    assert.equal(page.status, 200);
    assert.match(await page.text(), /استكشف العلاقات وقارن المعرفة/);
    const module = await fetch(`${base}/src/phase10-graph-model.mjs`);
    assert.equal(module.status, 200);
    assert.match(module.headers.get('content-type') || '', /javascript/);
    assert.match(await module.text(), /createKnowledgeGraph/);
    const publicLinks = await fetch(`${base}/public-record-links.json`);
    assert.equal(publicLinks.status, 200);
    assert.match(publicLinks.headers.get('content-type') || '', /application\/json/);
    const publicLinkPayload = await publicLinks.json();
    assert.equal(publicLinkPayload.recordCount, 545);
    assert.equal(publicLinkPayload.records.length, 545);
    const privateSource = await fetch(`${base}/server/private/records-data.json`);
    assert.notEqual(privateSource.status, 200);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
