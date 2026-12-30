const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const { loadPrivateRecords } = require('./helpers/records-data.cjs');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const privateData = loadPrivateRecords(ROOT);

function createTempProject({ includeSchemas = true, records }) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'functivo-phase02-'));
  fs.mkdirSync(path.join(temp, 'scripts'), { recursive: true });
  fs.mkdirSync(path.join(temp, 'server', 'private'), { recursive: true });
  fs.mkdirSync(path.join(temp, 'src'), { recursive: true });
  fs.copyFileSync(
    path.join(ROOT, 'scripts/build-public-records.mjs'),
    path.join(temp, 'scripts/build-public-records.mjs')
  );
  if (includeSchemas) {
    fs.copyFileSync(
      path.join(ROOT, 'src/data-schemas.js'),
      path.join(temp, 'src/data-schemas.js')
    );
  }
  const payload = { ...structuredClone(privateData), records };
  fs.writeFileSync(path.join(temp, 'server/private/records-data.json'), JSON.stringify(payload));
  return temp;
}

function runProjector(tempDir) {
  return spawnSync(process.execPath, [path.join(tempDir, 'scripts/build-public-records.mjs')], {
    encoding: 'utf8'
  });
}

function validSample(id = 'central-processing-unit') {
  const found = privateData.records.find(record => record.id === id);
  assert.ok(found, `Expected baseline record ${id}`);
  return structuredClone(found);
}

test('projector fails closed when src/data-schemas.js is missing', () => {
  const temp = createTempProject({ includeSchemas: false, records: [validSample()] });
  try {
    const result = runProjector(temp);
    assert.notEqual(result.status, 0, 'Projector must refuse to run without src/data-schemas.js');
    assert.equal(fs.existsSync(path.join(temp, 'src/records-data.js')), false);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

test('projector projects all valid Published records cleanly', () => {
  const expectedCount = privateData.records.filter(r => r.contentStatus === 'Published').length;
  const temp = createTempProject({ records: structuredClone(privateData.records) });
  try {
    const result = runProjector(temp);
    assert.equal(result.status, 0, result.stderr || result.stdout);
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(temp, 'src/records-data.js'), 'utf8'), context);
    assert.equal(context.window.FUNCTIVO_RECORDS.records.length, expectedCount);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

test('projector excludes Draft, In Review, Approved, Needs Update, and Archived records from public output', () => {
  const baseIds = [
    'central-processing-unit',
    'isa',
    'device-hp-laserjet-4103fdw',
    'apple-inc',
    'brand-apple'
  ];
  const records = baseIds
    .map(id => privateData.records.find(record => record.id === id))
    .filter(Boolean)
    .map(record => structuredClone(record));
  const extra = privateData.records.find(record => !baseIds.includes(record.id) && record.type === 'definition');
  records.push(structuredClone(extra));

  assert.equal(records.length, 6);
  const statuses = ['Published', 'Draft', 'In Review', 'Approved', 'Needs Update', 'Archived'];
  records.forEach((record, index) => {
    record.contentStatus = statuses[index];
  });
  records[0].relatedIds = records.slice(1).map(record => record.id);

  const temp = createTempProject({ records });
  try {
    const result = runProjector(temp);
    assert.equal(result.status, 0, result.stderr || result.stdout);
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(temp, 'src/records-data.js'), 'utf8'), context);
    const projected = context.window.FUNCTIVO_RECORDS.records;
    assert.deepEqual(Array.from(projected, item => item.id), [records[0].id]);
    assert.equal(projected[0].contentStatus, 'Published');
    assert.deepEqual(Array.from(projected[0].relatedIds), [], 'Relations to non-Published records must be stripped');
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

test('projector blocks Published records that fail validateRecord', () => {
  const invalidCases = [
    ['missing required titleEn', (r) => { r.titleEn = ''; }],
    ['missing required summary', (r) => { r.summary = ''; }],
    ['missing required description on definition', (r) => { r.description = ''; }],
    ['fewer than 2 sources on definition', (r) => { r.sources = r.sources.slice(0, 1); }],
    ['non-https source URL', (r) => { r.sources[0].url = 'http://example.com/insecure'; }],
    ['invalid lastVerified date', (r) => { r.lastVerified = '2026-99-99'; }],
    ['invalid slug format', (r) => { r.slug = 'Bad Slug!'; }]
  ];

  for (const [label, mutate] of invalidCases) {
    const record = validSample('central-processing-unit');
    record.contentStatus = 'Published';
    mutate(record);
    const temp = createTempProject({ records: [record] });
    try {
      const result = runProjector(temp);
      assert.notEqual(result.status, 0, `Expected projector failure for: ${label}`);
      assert.match(result.stderr + result.stdout, /validateRecord/);
      assert.equal(
        fs.existsSync(path.join(temp, 'src/records-data.js')),
        false,
        `Public projection must not be written for: ${label}`
      );
    } finally {
      fs.rmSync(temp, { recursive: true, force: true });
    }
  }
});

test('admin.html, cms.html, and server routes integrate centralized schemas while keeping external services disabled', () => {
  const adminHtml = read('admin.html');
  const adminJs = read('src/admin.js');
  const cmsHtml = read('cms.html');
  const cmsJs = read('src/cms.js');
  const platformRoutes = read('server/platform-routes.mjs');
  const serverMjs = read('server/server.mjs');
  const envExample = read('.env.example');

  assert.ok(adminHtml.indexOf('src/data-schemas.js') >= 0 && adminHtml.indexOf('src/data-schemas.js') < adminHtml.indexOf('src/admin.js'));
  assert.ok(cmsHtml.indexOf('src/data-schemas.js') >= 0 && cmsHtml.indexOf('src/data-schemas.js') < cmsHtml.indexOf('src/cms.js'));
  assert.match(adminHtml, /id="fieldContentStatus"/);
  assert.match(adminHtml, /id="editorValidation"/);
  for (const state of ['Draft', 'In Review', 'Approved', 'Published', 'Needs Update', 'Archived']) {
    assert.ok(adminHtml.includes(`value="${state}"`), `admin.html must expose lifecycle state ${state}`);
    assert.ok(adminJs.includes(`"${state}"`), `src/admin.js must recognize lifecycle state ${state}`);
  }
  assert.match(adminJs, /FUNCTIVO_DATA_SCHEMAS/);
  assert.match(adminJs, /validateAdminRecord/);
  assert.match(adminJs, /attemptingPublish && !validation\.valid/);
  assert.match(adminJs, /r\.contentStatus === "Published" \? "published" : "review"/);
  assert.match(cmsJs, /FUNCTIVO_DATA_SCHEMAS/);
  assert.match(platformRoutes, /require\('\.\.\/src\/data-schemas\.js'\)/);
  assert.match(platformRoutes, /dataSchemas\.isHttpsUrl/);
  assert.match(platformRoutes, /dataSchemas\.isValidDateOnly/);
  assert.match(envExample, /^CMS_ENABLED=(?:false)?$/m);
  assert.match(envExample, /^AUTH_ENABLED=(?:false)?$/m);
  assert.match(serverMjs, /value\('CMS_ENABLED',\s*'false'\)\.toLowerCase\(\)\s*===\s*'true'/);
  assert.match(serverMjs, /value\('AUTH_ENABLED',\s*'false'\)\.toLowerCase\(\)\s*===\s*'true'/);
});
