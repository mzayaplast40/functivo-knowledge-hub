import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadKnowledgeBase, retrieveKnowledge } from '../server/knowledge-base.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const benchmark = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/phase10/RAG-BENCHMARK-AR-EN.json'), 'utf8'));
const corpus = loadKnowledgeBase(ROOT);

test('benchmark is evaluated against the owner-published public knowledge corpus', () => {
  assert.equal(corpus.length, 695);
  assert.equal(corpus.filter(item => item.kind === 'record').length, 545);
  assert.equal(benchmark.cases.length, 17);
});

test('all published record citations use their canonical stable slug routes', () => {
  const source = JSON.parse(fs.readFileSync(path.join(ROOT, 'server/private/records-data.json'), 'utf8'));
  const byId = new Map(source.records.map(record => [record.id, record]));
  const records = corpus.filter(item => item.kind === 'record');
  assert.equal(records.length, 545);
  for (const document of records) {
    const record = byId.get(document.id);
    assert.ok(record, `RAG record ${document.id} resolves to source data`);
    const url = new URL(document.href, 'https://knowledge-hub.invalid/');
    assert.equal(url.pathname, '/record.html');
    assert.equal(url.searchParams.get('type'), record.type);
    assert.equal(url.searchParams.get('id'), record.slug);
  }
});

test('all benchmark queries retrieve every expected result within top five', () => {
  const misses = [];
  for (const item of benchmark.cases.filter(entry => !entry.expectAbstain)) {
    const ids = retrieveKnowledge(corpus, item.query, item.language, benchmark.topK).map(result => result.documentId);
    const absent = item.relevantDocumentIds.filter(id => !ids.includes(id));
    if (absent.length) misses.push({ query: item.query, absent, returned: ids });
  }
  assert.deepEqual(misses, []);
});

test('unknown Arabic and English questions trigger retrieval abstention', () => {
  for (const item of benchmark.cases.filter(entry => entry.expectAbstain)) {
    assert.deepEqual(retrieveKnowledge(corpus, item.query, item.language, benchmark.topK), [], item.id);
  }
});

test('single-term typo tolerance corrects a one-character company-name error', () => {
  const result = retrieveKnowledge(corpus, 'Microsft', 'en', 5);
  assert.equal(result[0]?.documentId, 'microsoft');
});


test('indexes model numbers, part numbers, SKUs and Hardware IDs when present in source data', async () => {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'functivo-id-index-'));
  try {
    await mkdir(path.join(temp, 'src'), { recursive: true });
    await mkdir(path.join(temp, 'server/private'), { recursive: true });
    const sourceFiles = {
      'src/data.js': 'window.FUNCTIVO_DATA = { categories: [{id:"drivers",name:"التعريفات",en:"Drivers"}] };',
      'src/taxonomy.js': 'window.FUNCTIVO_TAXONOMY = { topics: [] }; window.FUNCTIVO_TOPIC_DETAILS = {};',
      'src/phase4-data.js': 'window.FUNCTIVO_PHASE4 = { software:[], operatingSystems:[], drivers:[{id:"sample-driver",type:"driver",page:"drivers",category:"drivers",title:"Sample Printer Driver",titleEn:"Sample Printer Driver",summary:"حزمة تعريف تجريبية",summaryEn:"Sample device driver",hardwareIds:["USB\\VID_1234&PID_ABCD"],partNumber:"PN-77",mpn:"MPN-88",sku:"SKU-99",modelNumber:"Model-100"}],compatibility:[] };',
      'src/os-updates-data.js': 'window.FUNCTIVO_PHASE4.osUpdates = [];',
      'src/device-encyclopedia-data.js': 'window.FUNCTIVO_DEVICE_SECTIONS = [];',
      'src/topic-details.js': 'window.FUNCTIVO_TOPIC_DETAILS = {};'
    };
    for (const [relative, content] of Object.entries(sourceFiles)) await writeFile(path.join(temp, relative), content);
    await writeFile(path.join(temp, 'server/private/records-data.json'), JSON.stringify({ records: [] }));
    const { loadKnowledgeBase: load } = await import('../server/knowledge-base.mjs');
    const fixture = load(temp);
    for (const query of ['VID_1234', 'PN-77', 'MPN-88', 'SKU-99', 'Model-100']) {
      const result = retrieveKnowledge(fixture, query, 'en', 5);
      assert.equal(result[0]?.documentId, 'sample-driver', query);
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
