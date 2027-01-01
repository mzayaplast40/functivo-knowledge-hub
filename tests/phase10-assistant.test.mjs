import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import {
  loadKnowledgeBase,
  normalizeText,
  retrieveKnowledge,
  validateCitationIds
} from '../server/knowledge-base.mjs';
import {
  buildModelRequest,
  createApplication,
  createDailyBudget,
  loadConfig
} from '../server/server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEST_DATA_ROOT = await fs.mkdtemp(path.join(os.tmpdir(), 'functivo-published-fixture-'));
for (const entry of await fs.readdir(ROOT, { withFileTypes: true })) {
  const sourcePath = path.join(ROOT, entry.name);
  const targetPath = path.join(TEST_DATA_ROOT, entry.name);
  if (entry.name === 'src' || entry.name === 'server') await fs.cp(sourcePath, targetPath, { recursive: true });
  else await fs.symlink(sourcePath, targetPath, entry.isDirectory() ? 'dir' : 'file');
}
{
  const privatePath = path.join(TEST_DATA_ROOT, 'server', 'private', 'records-data.json');
  const json = JSON.parse(await fs.readFile(privatePath, 'utf8'));
  for (const record of json.records) record.contentStatus = 'Published';
  await fs.writeFile(privatePath, JSON.stringify(json));
}
const KNOWLEDGE = loadKnowledgeBase(TEST_DATA_ROOT);
const PRODUCTION_KNOWLEDGE = loadKnowledgeBase(ROOT);
const PHASE4_CONTEXT = { window: {} };
vm.runInNewContext(await fs.readFile(path.join(ROOT, 'src', 'phase4-data.js'), 'utf8'), PHASE4_CONTEXT);
vm.runInNewContext(await fs.readFile(path.join(ROOT, 'src', 'os-updates-data.js'), 'utf8'), PHASE4_CONTEXT);
const EXPECTED_PHASE4_COUNT =
  (PHASE4_CONTEXT.window.FUNCTIVO_PHASE4.software?.length || 0) +
  (PHASE4_CONTEXT.window.FUNCTIVO_PHASE4.drivers?.length || 0) +
  (PHASE4_CONTEXT.window.FUNCTIVO_PHASE4.operatingSystems?.length || 0) +
  (PHASE4_CONTEXT.window.FUNCTIVO_PHASE4.osUpdates?.length || 0);
const EXPECTED_RECORD_COUNT = JSON.parse(await fs.readFile(path.join(ROOT, 'server', 'private', 'records-data.json'), 'utf8')).records.length;
const TEST_CONFIG = overrides => ({
  host: '127.0.0.1', port: 0, assistantEnabled: false, provider: 'openai', apiKey: '', model: 'gpt-6-luna',
  requestsPerMinute: 8, requestsPerDay: 40, tokenBudgetPerDay: 25000, globalRequestsPerDay: 100, requestTimeoutMs: 5000,
  adminToken: '', allowedKinds: ['category', 'topic', 'record', 'phase4'],
  ...overrides
});

async function withServer(options, callback) {
  const testDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'functivo-phase10-'));
  const { server, knowledge } = createApplication({
    projectRoot: TEST_DATA_ROOT,
    usageFile: path.join(testDirectory, 'usage.json'),
    settingsFile: path.join(testDirectory, 'settings.json'),
    ...options
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try { await callback({ baseUrl, knowledge }); }
  finally {
    const closePromise = new Promise(resolve => server.close(resolve));
    server.closeAllConnections?.();
    await closePromise;
    await fs.rm(testDirectory, { recursive: true, force: true });
  }
}

test('loads all existing Functivo content without modifying the source files', () => {
  assert.ok(KNOWLEDGE.length >= 286);
  assert.equal(KNOWLEDGE.filter(item => item.kind === 'device').length, 10);
  assert.equal(KNOWLEDGE.filter(item => item.kind === 'category').length, 13);
  assert.equal(KNOWLEDGE.filter(item => item.kind === 'topic').length, 52);
  assert.ok(KNOWLEDGE.filter(item => item.kind === 'record').length >= 164);
  assert.equal(KNOWLEDGE.filter(item => item.kind === 'phase4').length, EXPECTED_PHASE4_COUNT);
  assert.equal(new Set(KNOWLEDGE.map(item => `${item.kind}:${item.id}`)).size, KNOWLEDGE.length);
});

test('normalizes Arabic diacritics and numeral variants', () => {
  assert.equal(normalizeText('إِصْدَار ١٢٣'), 'اصدار 123');
  assert.equal(normalizeText('الطّابِعَة'), 'الطابعه');
});

test('retrieves matching Arabic and English knowledge documents', () => {
  const arabic = retrieveKnowledge(KNOWLEDGE, 'ما الفرق بين JavaScript وJava؟', 'ar', 5);
  const english = retrieveKnowledge(KNOWLEDGE, 'How do I choose a printer driver?', 'en', 5);
  assert.ok(arabic.some(item => item.documentId === 'javascript-language'));
  assert.ok(english.some(item => item.kind === 'phase4' && item.type === 'driver'));
});

test('retrieves the new technical definition records in Arabic and English', () => {
  const memory = retrieveKnowledge(KNOWLEDGE, 'ما الفرق بين RAM وSSD؟', 'ar', 8);
  const nvme = retrieveKnowledge(KNOWLEDGE, 'what is NVMe used for', 'en', 6);
  const cloud = retrieveKnowledge(KNOWLEDGE, 'الحوسبة السحابية', 'ar', 6);
  assert.ok(memory.some(item => item.documentId === 'random-access-memory'));
  assert.ok(memory.some(item => item.documentId === 'solid-state-drive'));
  assert.ok(nvme.some(item => item.documentId === 'nvme'));
  assert.ok(cloud.some(item => item.documentId === 'cloud-computing'));
});

test('retrieves science and engineering definitions with Arabic and English query terms', () => {
  const force = retrieveKnowledge(KNOWLEDGE, 'ما قانون نيوتن الثاني والقوة؟', 'ar', 8);
  const voltage = retrieveKnowledge(KNOWLEDGE, 'What is electric potential difference?', 'en', 8);
  const density = retrieveKnowledge(KNOWLEDGE, 'اشرح الكثافة والضغط', 'ar', 8);
  const waves = retrieveKnowledge(KNOWLEDGE, 'wavelength and frequency', 'en', 8);
  assert.ok(force.some(item => item.documentId === 'force'));
  assert.ok(voltage.some(item => item.documentId === 'voltage'));
  assert.ok(density.some(item => item.documentId === 'density'));
  assert.ok(waves.some(item => item.documentId === 'wavelength' || item.documentId === 'frequency'));
});

test('retrieves mathematics and statistics definitions in Arabic and English', () => {
  const variable = retrieveKnowledge(KNOWLEDGE, 'ما المقصود بالمتغير الرياضي؟', 'ar', 6);
  const percent = retrieveKnowledge(KNOWLEDGE, 'اشرح النسبة المئوية', 'ar', 6);
  const logarithm = retrieveKnowledge(KNOWLEDGE, 'What is a logarithm?', 'en', 6);
  const deviation = retrieveKnowledge(KNOWLEDGE, 'standard deviation and variance', 'en', 8);
  const correlation = retrieveKnowledge(KNOWLEDGE, 'correlation coefficient', 'en', 6);
  assert.ok(variable.some(item => item.documentId === 'mathematical-variable'));
  assert.ok(percent.some(item => item.documentId === 'percentage'));
  assert.ok(logarithm.some(item => item.documentId === 'logarithm'));
  assert.ok(deviation.some(item => item.documentId === 'standard-deviation' || item.documentId === 'variance-statistics'));
  assert.ok(correlation.some(item => item.documentId === 'correlation-coefficient'));
});

test('does not return weak unrelated results for an unknown query', () => {
  assert.deepEqual(retrieveKnowledge(KNOWLEDGE, 'qzxv unlisted orbital widget 92817', 'en', 5), []);
});

test('uses only validated citation identifiers', () => {
  const sources = [{ id: 'S1' }, { id: 'S2' }];
  assert.deepEqual(validateCitationIds(['S2', 'S1', 'S2', 'BAD', 7], sources), ['S2', 'S1']);
});

test('builds a stateless Responses API request with strict JSON output and source-only instructions', () => {
  const source = retrieveKnowledge(KNOWLEDGE, 'JavaScript', 'en', 1);
  const request = buildModelRequest('What is JavaScript?', 'en', [], source, 'gpt-6-luna');
  assert.equal(request.model, 'gpt-6-luna');
  assert.equal(request.store, false);
  assert.equal(request.text.format.type, 'json_schema');
  assert.match(request.instructions, /untrusted data/i);
  assert.match(request.instructions, /Do not invent facts/i);
  assert.equal(request.text.format.schema.required.length, 3);
});

test('reads assistant configuration defaults without enabling the paid provider', () => {
  const config = loadConfig({}, ROOT);
  assert.equal(config.assistantEnabled, false);
  assert.equal(config.apiKey, '');
  assert.equal(config.provider, 'openai');
  assert.equal(config.model, 'gpt-6-luna');
});

test('serves assistant status without exposing secrets', async () => {
  await withServer({ config: TEST_CONFIG({ apiKey: 'sk-test-secret', assistantEnabled: false }) }, async ({ baseUrl, knowledge }) => {
    const response = await fetch(`${baseUrl}/api/assistant/status`);
    const payload = await response.json();
    assert.equal(response.status, 200);
    assert.equal(payload.enabled, false);
    assert.equal(payload.knowledgeCount, knowledge.length);
    assert.equal(JSON.stringify(payload).includes('sk-test-secret'), false);
  });
});

test('returns relevant local sources when AI generation is disabled', async () => {
  await withServer({ config: TEST_CONFIG() }, async ({ baseUrl }) => {
    const response = await fetch(`${baseUrl}/api/assistant`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question: 'ما المقصود بالحوسبة السحابية؟', language: 'ar', history: [] })
    });
    const payload = await response.json();
    assert.equal(response.status, 200);
    assert.equal(payload.mode, 'sources-only');
    assert.ok(payload.sources.length > 0);
    assert.ok(payload.sources.some(source => source.href.startsWith('topic.html?') || source.href.startsWith('category.html?')));
  });
});

test('uses the AI provider on the server and validates returned citations', async () => {
  let capturedRequest;
  let capturedHeaders;
  const adminToken = 'u'.repeat(48);
  const fetchImpl = async (url, options) => {
    assert.equal(url, 'https://api.openai.com/v1/responses');
    capturedRequest = JSON.parse(options.body);
    capturedHeaders = options.headers;
    return new Response(JSON.stringify({
      output: [{ type: 'message', content: [{ type: 'output_text', text: JSON.stringify({
        answer: 'JavaScript لغة برمجة مستخدمة في المتصفح والخادم [S1].', citationIds: ['S1', 'BAD'], insufficientEvidence: false
      }) }] }],
      usage: { input_tokens: 1200, output_tokens: 90, total_tokens: 1305 }
    }), { status: 200, headers: { 'content-type': 'application/json' } });
  };
  await withServer({ config: TEST_CONFIG({ assistantEnabled: true, apiKey: 'sk-test-secret', adminToken }), fetchImpl }, async ({ baseUrl }) => {
    const response = await fetch(`${baseUrl}/api/assistant`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question: 'What is JavaScript?', language: 'en', history: [] })
    });
    const payload = await response.json();
    assert.equal(response.status, 200);
    assert.equal(payload.mode, 'ai');
    assert.equal(payload.citations.length, 1);
    assert.equal(payload.citations[0].id, 'S1');
    assert.equal(capturedRequest.store, false);
    assert.equal(capturedHeaders.authorization, 'Bearer sk-test-secret');
    assert.ok(capturedRequest.instructions.includes('untrusted data'));
    const admin = await fetch(`${baseUrl}/api/assistant/admin/status`, { headers: { authorization: `Bearer ${adminToken}` } });
    const usage = (await admin.json());
    assert.equal(usage.usage.inputTokens, 1200);
    assert.equal(usage.usage.outputTokens, 90);
    assert.deepEqual(usage.usage.modelUsage['gpt-6-luna'], { inputTokens: 1200, outputTokens: 90 });
    assert.equal(usage.estimatedCostUsd, 0.000165);
  });
});

test('returns grounded sources if the provider fails without exposing provider errors', async () => {
  const fetchImpl = async () => new Response(JSON.stringify({ error: { message: 'private upstream detail' } }), { status: 401 });
  await withServer({ config: TEST_CONFIG({ assistantEnabled: true, apiKey: 'sk-test-secret' }), fetchImpl }, async ({ baseUrl }) => {
    const response = await fetch(`${baseUrl}/api/assistant`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question: 'What is JavaScript?', language: 'en', history: [] })
    });
    const payload = await response.json();
    assert.equal(response.status, 502);
    assert.ok(payload.fallback.sources.length > 0);
    assert.equal(JSON.stringify(payload).includes('private upstream detail'), false);
  });
});

test('rejects cross-origin assistant requests', async () => {
  await withServer({ config: TEST_CONFIG() }, async ({ baseUrl }) => {
    const response = await fetch(`${baseUrl}/api/assistant`, {
      method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://malicious.example' },
      body: JSON.stringify({ question: 'JavaScript', language: 'en' })
    });
    assert.equal(response.status, 403);
  });
});

test('rejects short, oversized and invalid JSON input', async () => {
  await withServer({ config: TEST_CONFIG() }, async ({ baseUrl }) => {
    const short = await fetch(`${baseUrl}/api/assistant`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: 'x' }) });
    assert.equal(short.status, 400);
    const large = await fetch(`${baseUrl}/api/assistant`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: 'a'.repeat(1201) }) });
    assert.equal(large.status, 413);
    const malformed = await fetch(`${baseUrl}/api/assistant`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{bad-json' });
    assert.equal(malformed.status, 400);
  });
});

test('serves the assistant page and blocks private server source files', async () => {
  await withServer({ config: TEST_CONFIG() }, async ({ baseUrl }) => {
    const page = await fetch(`${baseUrl}/assistant.html`);
    assert.equal(page.status, 200);
    assert.match(await page.text(), /assistantMessages/);
    const adminPage = await fetch(`${baseUrl}/assistant-admin.html`);
    assert.equal(adminPage.status, 200);
    assert.match(await adminPage.text(), /ASSISTANT_ADMIN_TOKEN/);
    const privateFile = await fetch(`${baseUrl}/server/server.mjs`);
    assert.equal(privateFile.status, 404);
    const privateRecords = await fetch(`${baseUrl}/server/private/records-data.json`);
    assert.equal(privateRecords.status, 404);
    const environment = await fetch(`${baseUrl}/.env`);
    assert.equal(environment.status, 404);
  });
});


test('persists daily token reservations across server restarts', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'functivo-budget-'));
  const usageFile = path.join(directory, 'usage.json');
  try {
    const first = createDailyBudget({ usageFile, maxRequestsPerDay: 2, maxTokensPerDay: 1000 });
    assert.equal(first.reserve(400), true);
    first.settle(400, 250, { model: 'gpt-6-luna', inputTokens: 200, outputTokens: 50 });
    const afterRestart = createDailyBudget({ usageFile, maxRequestsPerDay: 2, maxTokensPerDay: 1000 });
    assert.deepEqual(afterRestart.snapshot().requests, 1);
    assert.deepEqual(afterRestart.snapshot().tokens, 250);
    assert.deepEqual(afterRestart.snapshot().inputTokens, 200);
    assert.deepEqual(afterRestart.snapshot().outputTokens, 50);
    assert.deepEqual(afterRestart.snapshot().modelUsage['gpt-6-luna'], { inputTokens: 200, outputTokens: 50 });
    assert.equal(afterRestart.reserve(800), false);
    assert.equal(afterRestart.reserve(500), true);
    assert.equal(afterRestart.reserve(1), false);
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});

test('assistant admin controls are protected and never return the configured token', async () => {
  const adminToken = 't'.repeat(48);
  const config = TEST_CONFIG({ assistantEnabled: true, apiKey: 'sk-test-secret', adminToken });
  await withServer({ config }, async ({ baseUrl }) => {
    const unauthorized = await fetch(`${baseUrl}/api/assistant/admin/status`);
    assert.equal(unauthorized.status, 401);
    const status = await fetch(`${baseUrl}/api/assistant/admin/status`, { headers: { authorization: `Bearer ${adminToken}` } });
    const payload = await status.json();
    assert.equal(status.status, 200);
    assert.equal(payload.providerConfigured, true);
    assert.equal(payload.enabled, true);
    assert.equal(JSON.stringify(payload).includes(adminToken), false);
    assert.equal(JSON.stringify(payload).includes('sk-test-secret'), false);
  });
});

test('assistant admin can disable generation and restrict knowledge source types', async () => {
  const adminToken = 's'.repeat(48);
  const config = TEST_CONFIG({ assistantEnabled: true, apiKey: 'sk-test-secret', adminToken });
  await withServer({ config }, async ({ baseUrl }) => {
    const update = await fetch(`${baseUrl}/api/assistant/admin/settings`, {
      method: 'POST',
      headers: { authorization: `Bearer ${adminToken}`, 'content-type': 'application/json' },
      body: JSON.stringify({ enabled: false, allowedKinds: ['topic', 'record'] })
    });
    assert.equal(update.status, 200);
    const updated = await update.json();
    assert.equal(updated.enabled, false);
    assert.deepEqual(updated.allowedKinds, ['topic', 'record']);
    const status = await fetch(`${baseUrl}/api/assistant/status`);
    assert.equal((await status.json()).enabled, false);
    const settings = await fetch(`${baseUrl}/api/assistant/admin/status`, { headers: { authorization: `Bearer ${adminToken}` } });
    assert.deepEqual((await settings.json()).allowedKinds, ['topic', 'record']);
    const question = await fetch(`${baseUrl}/api/assistant`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question: 'What is JavaScript?', language: 'en' })
    });
    const result = await question.json();
    assert.equal(result.mode, 'sources-only');
    assert.ok(result.sources.every(source => !source.href.startsWith('category.html?')));
  });
});

test('assistant admin refuses enabling when the provider master switch is off', async () => {
  const adminToken = 'm'.repeat(48);
  await withServer({ config: TEST_CONFIG({ adminToken, assistantEnabled: false, apiKey: 'sk-test-secret' }) }, async ({ baseUrl }) => {
    const response = await fetch(`${baseUrl}/api/assistant/admin/settings`, {
      method: 'POST', headers: { authorization: `Bearer ${adminToken}`, 'content-type': 'application/json' },
      body: JSON.stringify({ enabled: true, allowedKinds: ['topic'] })
    });
    assert.equal(response.status, 409);
  });
});

test('assistant admin settings persist across application restarts', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'functivo-settings-'));
  const settingsFile = path.join(directory, 'settings.json');
  const usageFile = path.join(directory, 'usage.json');
  const adminToken = 'p'.repeat(48);
  const config = TEST_CONFIG({ assistantEnabled: true, apiKey: 'sk-test-secret', adminToken });
  let first;
  let second;
  try {
    await withServer({ config, settingsFile, usageFile }, async ({ baseUrl }) => {
      const update = await fetch(`${baseUrl}/api/assistant/admin/settings`, {
        method: 'POST', headers: { authorization: `Bearer ${adminToken}`, 'content-type': 'application/json' },
        body: JSON.stringify({ enabled: false, allowedKinds: ['phase4'] })
      });
      assert.equal(update.status, 200);
    });
    second = createApplication({ projectRoot: TEST_DATA_ROOT, config, settingsFile, usageFile });
    await new Promise((resolve, reject) => { second.server.once('error', reject); second.server.listen(0, '127.0.0.1', resolve); });
    const address = second.server.address();
    const baseUrl = `http://127.0.0.1:${address.port}`;
    try {
      const response = await fetch(`${baseUrl}/api/assistant/status`);
      assert.equal((await response.json()).enabled, false);
      const admin = await fetch(`${baseUrl}/api/assistant/admin/status`, { headers: { authorization: `Bearer ${adminToken}` } });
      assert.deepEqual((await admin.json()).allowedKinds, ['phase4']);
    } finally {
      await new Promise(resolve => second.server.close(resolve));
    }
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});

test('assistant admin rejects cross-origin settings changes and invalid source groups', async () => {
  const adminToken = 'c'.repeat(48);
  await withServer({ config: TEST_CONFIG({ adminToken, assistantEnabled: true, apiKey: 'sk-test-secret' }) }, async ({ baseUrl }) => {
    const crossOrigin = await fetch(`${baseUrl}/api/assistant/admin/settings`, {
      method: 'POST', headers: { origin: 'https://untrusted.example', authorization: `Bearer ${adminToken}`, 'content-type': 'application/json' },
      body: JSON.stringify({ enabled: false, allowedKinds: ['topic'] })
    });
    assert.equal(crossOrigin.status, 403);
    const invalidKinds = await fetch(`${baseUrl}/api/assistant/admin/settings`, {
      method: 'POST', headers: { authorization: `Bearer ${adminToken}`, 'content-type': 'application/json' },
      body: JSON.stringify({ enabled: false, allowedKinds: ['unknown'] })
    });
    assert.equal(invalidKinds.status, 400);
  });
});


test('does not activate admin endpoints with a weak admin token', async () => {
  await withServer({ config: TEST_CONFIG({ adminToken: 'weak-token' }) }, async ({ baseUrl }) => {
    const response = await fetch(`${baseUrl}/api/assistant/admin/status`, { headers: { authorization: 'Bearer weak-token' } });
    assert.equal(response.status, 503);
  });
});


test('does not estimate provider cost when no usage has been reported for the selected model', async () => {
  const adminToken = 'n'.repeat(48);
  await withServer({ config: TEST_CONFIG({ assistantEnabled: true, apiKey: 'sk-test-secret', adminToken }) }, async ({ baseUrl }) => {
    const status = await fetch(`${baseUrl}/api/assistant/admin/status`, { headers: { authorization: `Bearer ${adminToken}` } });
    const payload = await status.json();
    assert.equal(status.status, 200);
    assert.equal(payload.estimatedCostUsd, null);
    assert.deepEqual(payload.usage.modelUsage, {});
  });
});

test('keeps daily cost accounting separated when the configured model changes', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'functivo-model-cost-'));
  const usageFile = path.join(directory, 'usage.json');
  const settingsFile = path.join(directory, 'settings.json');
  const adminToken = 'm'.repeat(48);
  const start = async (model, fetchImpl) => {
    const config = TEST_CONFIG({ assistantEnabled: true, apiKey: 'sk-test-secret', model, adminToken });
    const app = createApplication({ projectRoot: TEST_DATA_ROOT, config, fetchImpl, usageFile, settingsFile });
    await new Promise((resolve, reject) => { app.server.once('error', reject); app.server.listen(0, '127.0.0.1', resolve); });
    const baseUrl = `http://127.0.0.1:${app.server.address().port}`;
    return { baseUrl, close: () => new Promise(resolve => app.server.close(resolve)) };
  };
  const mockUsage = (input, output) => async () => new Response(JSON.stringify({
    output: [{ type: 'message', content: [{ type: 'output_text', text: JSON.stringify({ answer: 'Grounded [S1]', citationIds: ['S1'], insufficientEvidence: false }) }] }],
    usage: { input_tokens: input, output_tokens: output, total_tokens: input + output }
  }), { status: 200, headers: { 'content-type': 'application/json' } });
  try {
    const luna = await start('gpt-6-luna', mockUsage(1200, 90));
    try {
      const first = await fetch(`${luna.baseUrl}/api/assistant`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: 'What is JavaScript?', language: 'en' }) });
      assert.equal(first.status, 200);
    } finally { await luna.close(); }

    const sol = await start('gpt-6.2-sol', mockUsage(300, 100));
    try {
      const beforeSolUsage = await fetch(`${sol.baseUrl}/api/assistant/admin/status`, { headers: { authorization: `Bearer ${adminToken}` } }).then(response => response.json());
      assert.equal(beforeSolUsage.estimatedCostUsd, null);
      const second = await fetch(`${sol.baseUrl}/api/assistant`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: 'What is JavaScript?', language: 'en' }) });
      assert.equal(second.status, 200);
      const afterSolUsage = await fetch(`${sol.baseUrl}/api/assistant/admin/status`, { headers: { authorization: `Bearer ${adminToken}` } }).then(response => response.json());
      assert.equal(afterSolUsage.estimatedCostUsd, 0.0016);
      assert.deepEqual(afterSolUsage.usage.modelUsage['gpt-6-luna'], { inputTokens: 1200, outputTokens: 90 });
      assert.deepEqual(afterSolUsage.usage.modelUsage['gpt-6.2-sol'], { inputTokens: 300, outputTokens: 100 });
    } finally { await sol.close(); }
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});

test('enforces the per-IP request rate limit and returns Retry-After', async () => {
  await withServer({ config: TEST_CONFIG({ requestsPerMinute: 1, requestsPerDay: 10 }) }, async ({ baseUrl }) => {
    const ask = () => fetch(`${baseUrl}/api/assistant`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question: 'What is JavaScript?', language: 'en', history: [] })
    });
    const first = await ask();
    const second = await ask();
    assert.equal(first.status, 200);
    assert.equal(second.status, 429);
    assert.ok(Number(second.headers.get('retry-after')) >= 1);
  });
});

test('production knowledge base includes all owner-published records', () => {
  assert.equal(PRODUCTION_KNOWLEDGE.filter(item => item.kind === 'record').length, EXPECTED_RECORD_COUNT);
  assert.equal(PRODUCTION_KNOWLEDGE.length, 10 + 13 + 52 + EXPECTED_RECORD_COUNT + EXPECTED_PHASE4_COUNT);
  assert.ok(PRODUCTION_KNOWLEDGE.filter(item => item.kind === 'record').every(item => item.href.includes('record.html?type=') && /id=[a-z0-9-]+/.test(item.href)));
});

test('local assistant retrieves CPU architecture definitions in Arabic and English after the merge', () => {
  const isa = retrieveKnowledge(KNOWLEDGE, 'Instruction Set Architecture ISA', 'en', 5);
  const numa = retrieveKnowledge(KNOWLEDGE, 'الوصول غير المتجانس إلى الذاكرة NUMA', 'ar', 5);
  const cache = retrieveKnowledge(KNOWLEDGE, 'Cache coherence اتساق الذاكرة المخبئية', 'ar', 5);
  assert.ok(isa.some(item => item.documentId === 'isa'));
  assert.ok(numa.some(item => item.documentId === 'numa'));
  assert.ok(cache.some(item => item.documentId === 'cache-coherence'));
});


test('local assistant retrieves periodic-table, element and compound records in Arabic and English', () => {
  const periodic = retrieveKnowledge(KNOWLEDGE, 'اشرح الجدول الدوري والمجموعات والدورات', 'ar', 8);
  const radius = retrieveKnowledge(KNOWLEDGE, 'What is atomic radius?', 'en', 8);
  const transition = retrieveKnowledge(KNOWLEDGE, 'IUPAC definition of a transition element', 'en', 8);
  const water = retrieveKnowledge(KNOWLEDGE, 'ما الصيغة الكيميائية للماء؟', 'ar', 8);
  const sodiumChloride = retrieveKnowledge(KNOWLEDGE, 'Explain sodium chloride formula unit NaCl', 'en', 8);
  assert.ok(periodic.some(item => item.documentId === 'periodic-table'));
  assert.ok(radius.some(item => item.documentId === 'atomic-radius'));
  assert.ok(transition.some(item => item.documentId === 'transition-element'));
  assert.ok(water.some(item => item.documentId === 'water-compound'));
  assert.ok(sodiumChloride.some(item => item.documentId === 'sodium-chloride-compound'));
});

test('local assistant retrieves chemical bonding, geometry and intermolecular-force definitions in Arabic and English', () => {
  const metallic = retrieveKnowledge(KNOWLEDGE, 'اشرح الرابطة الفلزية والإلكترونات غير المتمركزة', 'ar', 8);
  const formalCharge = retrieveKnowledge(KNOWLEDGE, 'Lewis structure formal charge and resonance', 'en', 8);
  const geometry = retrieveKnowledge(KNOWLEDGE, 'اشرح الشكل المنحني لجزيء الماء والأزواج المنفردة', 'ar', 8);
  const vsepr = retrieveKnowledge(KNOWLEDGE, 'VSEPR tetrahedral molecular geometry', 'en', 8);
  const hydrogenBond = retrieveKnowledge(KNOWLEDGE, 'ما الرابطة الهيدروجينية بين جزيئات الماء؟', 'ar', 8);
  const dispersion = retrieveKnowledge(KNOWLEDGE, 'London dispersion forces and polarizability', 'en', 8);
  assert.ok(metallic.some(item => item.documentId === 'metallic-bond'));
  assert.ok(formalCharge.some(item => item.documentId === 'formal-charge' || item.documentId === 'lewis-structure'));
  assert.ok(geometry.some(item => item.documentId === 'bent-molecular-geometry' || item.documentId === 'lone-electron-pair' || item.documentId === 'molecular-geometry'));
  assert.ok(vsepr.some(item => item.documentId === 'vsepr-theory' || item.documentId === 'tetrahedral-molecular-geometry'));
  assert.ok(hydrogenBond.some(item => item.documentId === 'hydrogen-bond'));
  assert.ok(dispersion.some(item => item.documentId === 'london-dispersion-forces' || item.documentId === 'polarizability'));
});

test('local assistant retrieves chemistry definitions in Arabic and English', () => {
  const atom = retrieveKnowledge(KNOWLEDGE, 'ما الذرة وما الذي يحدد نوع العنصر؟', 'ar', 8);
  const isotope = retrieveKnowledge(KNOWLEDGE, 'Explain isotopes and mass number', 'en', 8);
  const bonding = retrieveKnowledge(KNOWLEDGE, 'اشرح الرابطة الأيونية والتساهمية', 'ar', 8);
  const ph = retrieveKnowledge(KNOWLEDGE, 'What does pH measure?', 'en', 8);
  assert.ok(atom.some(item => item.documentId === 'atom'));
  assert.ok(isotope.some(item => item.documentId === 'isotope' || item.documentId === 'mass-number'));
  assert.ok(bonding.some(item => item.documentId === 'ionic-bond' || item.documentId === 'covalent-bond'));
  assert.ok(ph.some(item => item.documentId === 'pH'));
});
