import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadKnowledgeBase, retrieveKnowledge } from '../server/knowledge-base.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const benchmarkPath = path.join(root, 'docs/phase10/RAG-BENCHMARK-AR-EN.json');
const benchmark = JSON.parse(fs.readFileSync(benchmarkPath, 'utf8'));
const documents = loadKnowledgeBase(root);
const positive = benchmark.cases.filter(item => !item.expectAbstain);
const negative = benchmark.cases.filter(item => item.expectAbstain);
const rows = benchmark.cases.map(item => {
  const results = retrieveKnowledge(documents, item.query, item.language, benchmark.topK);
  const ids = results.map(result => result.documentId);
  const expected = item.relevantDocumentIds;
  const matched = ids.filter(id => expected.includes(id));
  const reciprocalRank = expected.length ? (() => {
    const first = ids.findIndex(id => expected.includes(id));
    return first < 0 ? 0 : 1 / (first + 1);
  })() : (ids.length === 0 ? 1 : 0);
  return {
    id: item.id,
    language: item.language,
    query: item.query,
    expected: expected.length,
    retrieved: ids,
    matched,
    hitAt5: expected.length ? matched.length > 0 : ids.length === 0,
    recallAt5: expected.length ? matched.length / expected.length : (ids.length === 0 ? 1 : 0),
    precisionAt5: matched.length / benchmark.topK,
    precisionAmongReturned: ids.length ? matched.length / ids.length : (expected.length === 0 ? 1 : 0),
    reciprocalRank,
    abstained: ids.length === 0
  };
});
const mean = values => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
const positiveRows = rows.filter(row => positive.some(item => item.id === row.id));
const negativeRows = rows.filter(row => negative.some(item => item.id === row.id));
const metrics = {
  corpusDocuments: documents.length,
  publicRecordDocuments: documents.filter(item => item.kind === 'record').length,
  queryCases: rows.length,
  positiveCases: positive.length,
  negativeCases: negative.length,
  hitAt5: mean(positiveRows.map(row => Number(row.hitAt5))),
  precisionAt5: mean(positiveRows.map(row => row.precisionAt5)),
  precisionAmongReturned: mean(positiveRows.map(row => row.precisionAmongReturned)),
  recallAt5: mean(positiveRows.map(row => row.recallAt5)),
  mrr: mean(positiveRows.map(row => row.reciprocalRank)),
  negativeAbstentionAccuracy: mean(negativeRows.map(row => Number(row.abstained))),
  falsePositiveNegativeCases: negativeRows.filter(row => !row.abstained).map(row => row.id)
};
const report = { generatedAt: new Date().toISOString(), benchmark: path.relative(root, benchmarkPath), metrics, results: rows };
const outputPath = process.argv[2] ? path.resolve(process.argv[2]) : null;
if (outputPath) fs.writeFileSync(outputPath, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
const failures = [
  ['Hit@5', metrics.hitAt5 >= 0.9],
  ['Recall@5', metrics.recallAt5 >= 0.75],
  ['MRR', metrics.mrr >= 0.8],
  ['Negative-query abstention', metrics.negativeAbstentionAccuracy === 1]
].filter(([, passed]) => !passed);
if (failures.length) {
  console.error(`Benchmark thresholds failed: ${failures.map(([name]) => name).join(', ')}`);
  process.exitCode = 1;
}
