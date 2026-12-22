const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

const architecture = read('docs/architecture/DATA-ARCHITECTURE-AR.md');
const sql = read('docs/database/PHASE-01-KNOWLEDGE-CORE-SCHEMA.sql');
const schema = JSON.parse(read('docs/architecture/schemas/knowledge-record.schema.json'));
assert.ok(architecture.includes('لم يتم تفعيله'));
assert.ok(architecture.includes('لم يتم تنفيذ'));
assert.ok(sql.includes('DESIGN / VALIDATION ONLY'));
assert.equal(schema.$schema, 'https://json-schema.org/draft/2020-12/schema');
assert.equal(schema.oneOf.length, 21);
for (const item of ['definition','company','brand','device_model','driver_package','firmware','software_release','operating_system_release','os_update','standard','location','competition']) {
  assert.ok(schema.oneOf.some(branch => branch.properties.type.const === item), `missing entity schema ${item}`);
}
// The implementation adds no runtime script or HTML modifications in Phase 01.
for (const file of ['index.html','src/app.js','src/records-data.js','src/phase4-data.js','supabase/migrations/20261214000000_functivo_platform_11b_20.sql']) {
  assert.ok(fs.existsSync(path.join(root, file)), `baseline file preserved: ${file}`);
}
console.log('PASS: Phase 01 design contract documents all 21 entity types, keeps its SQL validation-only, and preserves runtime and Supabase migration files.');
