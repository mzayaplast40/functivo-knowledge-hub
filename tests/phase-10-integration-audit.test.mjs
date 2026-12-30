import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildMaintenanceAudit } from '../scripts/phase14-maintenance-audit.mjs';
import { createKnowledgeGraph } from '../src/phase10-graph-model.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

function loadSearchWithOsUpdates() {
  const window = {};
  const document = {
    documentElement: { lang: 'ar' },
    readyState: 'loading',
    addEventListener() {}
  };
  const context = { window, document, console, URL, URLSearchParams, Date, Intl };
  for (const file of [
    'src/data.js',
    'src/i18n.js',
    'src/taxonomy.js',
    'src/phase4-data.js',
    'src/os-updates-data.js',
    'src/device-encyclopedia-data.js',
    'src/records-data.js',
    'src/content-policy.js',
    'src/phase9-search.js'
  ]) {
    vm.runInNewContext(read(file), context, { filename: file });
  }
  return window;
}

test('Phase 10 maintenance audit confirms zero structural, bilingual, URL, or link errors across all 605 records', () => {
  const report = buildMaintenanceAudit({ root: ROOT, asOfDate: '2026-12-28' });
  assert.equal(report.summary.records, 605);
  assert.equal(report.summary.sources, 1256);
  assert.equal(report.summary.sectionSourceReferences.valid, report.summary.sectionSourceReferences.total);
  assert.equal(report.summary.relatedRecordReferences.valid, report.summary.relatedRecordReferences.total);
  assert.equal(report.summary.bilingual.recordsWithIncompleteCoreFields, 0);
  assert.equal(report.summary.bilingual.sectionsWithIncompleteTranslation, 0);
  assert.equal(report.findings.duplicateRecordIds.length, 0);
  assert.equal(report.findings.missingRecordIds.length, 0);
  assert.equal(report.findings.missingRecordVerificationDates.length, 0);
  assert.equal(report.findings.invalidRecordVerificationDates.length, 0);
  assert.equal(report.findings.recordsWithoutSources.length, 0);
  assert.equal(report.findings.sourcesWithoutIds.length, 0);
  assert.equal(report.findings.duplicateSourceIdsWithinRecord.length, 0);
  assert.equal(report.findings.conflictingSourceIds.length, 0);
  assert.equal(report.findings.invalidSourceUrls.length, 0);
  assert.equal(report.findings.missingSourceVerificationDates.length, 0);
  assert.equal(report.findings.invalidSourceVerificationDates.length, 0);
  assert.equal(report.findings.brokenSectionSourceReferences.length, 0);
  assert.equal(report.findings.brokenRelatedRecordReferences.length, 0);
  assert.equal(report.findings.unsafeLocalImagePaths.length, 0);
  assert.equal(report.findings.imageSyncFailures.length, 0);
});

test('unified search index covers 763 multilingual items and retrieves records from Phases 3 through 9', () => {
  const win = loadSearchWithOsUpdates();
  const engine = win.FUNCTIVO_SEARCH;
  assert.equal(engine.count, 763);
  assert.equal(engine.index.filter((item) => item.kind === 'record').length, 605);
  assert.equal(engine.index.filter((item) => item.kind === 'phase4').length, 63);

  const queries = [
    ['جدار الحماية', 'firewall', 'ar'],
    ['NVIDIA Corporation', 'nvidia-corporation', 'en'],
    ['Samsung 990 PRO', 'device-samsung-990-pro-2tb', 'en'],
    ['KeePassXC', 'keepassxc-2-8-0', 'en'],
    ['Fedora Linux 45', 'fedora-45', 'en'],
    ['OWASP Top 10', 'owasp-top-10-web-security', 'en'],
    ['تصنيف بلوم', 'blooms-taxonomy-revised', 'ar'],
    ['ISO 3166', 'iso-3166-country-codes', 'en'],
    ['شروط الشحن الدولية', 'incoterms-2020-trade-rules', 'ar'],
    ['WADA', 'world-anti-doping-code-wada', 'en']
  ];
  for (const [query, expectedId, language] of queries) {
    assert.ok(
      engine.search(query, { language, limit: 10 }).some((item) => item.id === expectedId),
      `Expected search "${query}" (${language}) to return ${expectedId}`
    );
  }
});

test('knowledge graph links all 605 records, 14 software, 24 drivers, 25 OS releases, and 20 OS updates without dangling edges', () => {
  const win = loadSearchWithOsUpdates();
  const graph = createKnowledgeGraph({
    categories: win.FUNCTIVO_DATA.categories,
    topics: win.FUNCTIVO_TAXONOMY.topics,
    records: win.FUNCTIVO_RECORDS.records,
    phase4: win.FUNCTIVO_PHASE4,
    devices: win.FUNCTIVO_DEVICE_SECTIONS,
    language: 'ar'
  });

  assert.equal(graph.nodes.filter((n) => n.type === 'record').length, 605);
  assert.equal(graph.nodes.filter((n) => n.type === 'software').length, 14);
  assert.equal(graph.nodes.filter((n) => n.type === 'driver').length, 24);
  assert.equal(graph.nodes.filter((n) => n.type === 'os').length, 25);
  assert.equal(graph.nodes.filter((n) => n.type === 'osUpdate').length, 20);

  const nodeIds = new Set(graph.nodes.map((n) => n.id));
  for (const edge of graph.edges) {
    assert.ok(nodeIds.has(edge.from), `Dangling graph edge source: ${edge.from}`);
    assert.ok(nodeIds.has(edge.to), `Dangling graph edge target: ${edge.to}`);
  }
});

test('build-seo.mjs refuses to fabricate a public domain when --origin is omitted', () => {
  const res = spawnSync(process.execPath, [path.join(ROOT, 'scripts/build-seo.mjs')], { encoding: 'utf8' });
  assert.equal(res.status, 2);
  assert.match(res.stderr + res.stdout, /origin/i);
});
