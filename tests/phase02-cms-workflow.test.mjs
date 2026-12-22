import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Readable } from 'node:stream';
import { createPlatformRouter } from '../server/platform-routes.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => fs.readFileSync(path.join(ROOT, name), 'utf8');
const ITEM_ID = '11111111-1111-4111-8111-111111111111';
const USER_ID = '22222222-2222-4222-8222-222222222222';
const SOURCE_ID = '33333333-3333-4333-8333-333333333333';

function harness(roles = ['content_manager'], options = {}) {
  const platformSchemaReady = options.platformSchemaReady !== false;
  const cmsSchemaReady = options.cmsSchemaReady !== false;
  const calls = [];
  const auth = {
    isConfigured: async () => true,
    getSessionContext: async () => ({
      authenticated: true,
      user: { id: USER_ID, displayName: 'Test User', roles },
      accessToken: 'test-token'
    }),
    originIsAllowed: () => true,
    verifyCsrf: () => true
  };
  const data = {
    rpc: async (name, args, token) => {
      calls.push({ type: 'rpc', name, args, token });
      if (name === 'fkh_platform_schema_ready') return platformSchemaReady;
      if (name === 'fkh_cms_schema_ready') return cmsSchemaReady;
      if (name === 'fkh_cms_list_users' || name === 'fkh_cms_list_reviewers' || name === 'fkh_cms_audit_history') return [];
      if (name === 'fkh_import_content_bundle') return { ok: true, imported: args.p_items.length };
      if (name === 'fkh_cms_create_content_item') return { id: ITEM_ID, entity_type: args.p_entity_type, slug: args.p_slug, status: 'draft' };
      if (name === 'fkh_cms_update_content_item') return { ok: true, id: args.p_content_id, saved: true };
      return { ok: true };
    },
    select: async (...args) => { calls.push({ type: 'select', args }); return []; },
    insert: async (...args) => { calls.push({ type: 'insert', args }); return [{ id: ITEM_ID }]; },
    update: async (...args) => { calls.push({ type: 'update', args }); return [{ id: ITEM_ID }]; },
    upsert: async (...args) => { calls.push({ type: 'upsert', args }); return []; },
    remove: async (...args) => { calls.push({ type: 'remove', args }); return []; }
  };
  const config = { cmsEnabled: true, communityEnabled: false, authEnabled: true, analyticsEnabled: false, knowledgeGraphEnabled: false };
  const router = createPlatformRouter({ auth, data, config });

  async function request(method, pathname, body = undefined, search = '') {
    const stream = body === undefined ? Readable.from([]) : Readable.from([Buffer.from(JSON.stringify(body))]);
    stream.method = method;
    stream.headers = { origin: 'http://localhost' };
    stream.socket = { remoteAddress: '127.0.0.1' };
    const response = {
      statusCode: 0, headers: {}, body: '',
      setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
      writeHead(status, headers = {}) { this.statusCode = status; Object.assign(this.headers, Object.fromEntries(Object.entries(headers).map(([k,v])=>[k.toLowerCase(),v]))); },
      end(value = '') { this.body = String(value); }
    };
    const handled = await router.handle(stream, response, pathname, new URLSearchParams(search));
    assert.equal(handled, true, `${method} ${pathname} should be handled by the CMS router`);
    return { status: response.statusCode, payload: response.body ? JSON.parse(response.body) : null, response };
  }
  return { request, calls };
}

const validBundle = () => ({
  schemaVersion: 'fkh-cms-bundle/1',
  items: [{
    entityType: 'definition', slug: 'example-term', category: 'technology', metadata: { reviewed: false },
    translations: {
      ar: { slug: 'example-term-ar', title: 'مصطلح تجريبي', summary: 'ملخص عربي لهذا المصطلح التجريبي', body: 'شرح' },
      en: { slug: 'example-term-en', title: 'Example term', summary: 'An English summary for this example term', body: 'Explanation' }
    },
    sources: [{ title: 'Official source', publisher: 'Example Publisher', url: 'https://example.com/source', claimSupported: 'Definition claim', sourceType: 'official', publisherUrl: 'https://example.com', sourcePublishedAt: '2026-01-01' }],
    media: [{ mediaUrl: '/assets/example.webp', mediaRole: 'illustration', altText: { ar: 'صورة توضيحية', en: 'Illustration' }, licenseName: 'CC0' }]
  }]
});

test('CMS role routes deny editors access to user administration and manager-only audit', async () => {
  const editor = harness(['content_editor']);
  assert.equal((await editor.request('GET', '/api/cms/users')).status, 403);
  assert.equal((await editor.request('GET', '/api/cms/audit')).status, 403);
  assert.equal(editor.calls.some(call => ['fkh_cms_list_users','fkh_cms_audit_history'].includes(call.name)), false);

  const manager = harness(['content_manager']);
  const audit = await manager.request('GET', '/api/cms/audit');
  assert.equal(audit.status, 200);
  assert.ok(manager.calls.some(call => call.name === 'fkh_cms_audit_history'));
});

test('translators can write a locale-specific translation but cannot PATCH record identity', async () => {
  const app = harness(['content_translator']);
  const saved = await app.request('PUT', `/api/cms/items/${ITEM_ID}/translations`, {
    locale: 'fr', translation: { slug: 'exemple-terme', title: 'Terme exemple', summary: 'Résumé français pour le terme exemple', body: 'Description' }
  });
  assert.equal(saved.status, 200);
  const call = app.calls.find(entry => entry.name === 'fkh_translate_content');
  assert.equal(call.args.p_locale, 'fr');
  assert.equal(call.args.p_slug, 'exemple-terme');

  const identityPatch = await app.request('PATCH', `/api/cms/items/${ITEM_ID}`, {
    slug: 'changed-identity', translations: { ar: { title: 'عنوان', summary: 'ملخص كافٍ لهذا السجل التجريبي', body: '' } }
  });
  assert.equal(identityPatch.status, 403);
  assert.equal(app.calls.some(entry => entry.type === 'update'), false);
});

test('CMS import normalizes a valid bundle and sends only draft-only payload to the database RPC', async () => {
  const app = harness(['content_manager']);
  const result = await app.request('POST', '/api/cms/import', validBundle());
  assert.equal(result.status, 201);
  const call = app.calls.find(entry => entry.name === 'fkh_import_content_bundle');
  assert.ok(call);
  const [item] = call.args.p_items;
  assert.equal(item.translations.ar.slug, 'example-term-ar');
  assert.equal(item.sources[0].sourceType, 'official');
  assert.equal(item.media[0].mediaUrl, '/assets/example.webp');
  assert.equal(result.payload.import.imported, 1);
});

test('only Super Admin can assign the Administrator role', async () => {
  const admin = harness(['content_admin']);
  const denied = await admin.request('PATCH', `/api/cms/users/${USER_ID}/roles`, { role: 'content_admin', granted: true });
  assert.equal(denied.status, 403);
  assert.equal(admin.calls.some(entry => entry.name === 'fkh_cms_set_user_role'), false);

  const owner = harness(['owner']);
  const granted = await owner.request('PATCH', `/api/cms/users/${USER_ID}/roles`, { role: 'content_admin', granted: true });
  assert.equal(granted.status, 200);
  assert.ok(owner.calls.some(entry => entry.name === 'fkh_cms_set_user_role'));
});

test('CMS import rejects malformed translations and sources before reaching the database', async () => {
  const app = harness(['content_manager']);
  const bundle = validBundle();
  bundle.items[0].sources[0].url = 'https://example.com/source';
  bundle.items[0].sources[0].sourcePublishedAt = '2026-99-99';
  const result = await app.request('POST', '/api/cms/import', bundle);
  assert.equal(result.status, 400);
  assert.equal(app.calls.some(entry => entry.name === 'fkh_import_content_bundle'), false);
});

test('field-level claims require a valid source UUID and use an atomic evidence RPC', async () => {
  const app = harness(['content_editor']);
  const saved = await app.request('POST', `/api/cms/items/${ITEM_ID}/claims`, {
    fieldKey: 'specs.cpu', claimText: 'The processor has eight cores.', sourceIds: [SOURCE_ID]
  });
  assert.equal(saved.status, 201);
  const call = app.calls.find(entry => entry.name === 'fkh_add_content_claim');
  assert.deepEqual(call.args.p_source_ids, [SOURCE_ID]);

  const invalid = await app.request('POST', `/api/cms/items/${ITEM_ID}/claims`, {
    fieldKey: 'specs.cpu', claimText: 'Claim without evidence', sourceIds: ['not-a-uuid']
  });
  assert.equal(invalid.status, 400);
});

test('workflow transitions use the correct permissions and RPC procedures', async () => {
  const reviewer = harness(['content_reviewer']);
  const requested = await reviewer.request('POST', `/api/cms/items/${ITEM_ID}/needs-update`, { note: 'Please refresh this source' });
  assert.equal(requested.status, 200);
  assert.ok(reviewer.calls.some(entry => entry.name === 'fkh_mark_content_needs_update'));
  const forbiddenArchive = await reviewer.request('POST', `/api/cms/items/${ITEM_ID}/archive`, { note: 'No longer maintained' });
  assert.equal(forbiddenArchive.status, 403);

  const manager = harness(['content_manager']);
  const scheduledPublishAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  const scheduled = await manager.request('POST', `/api/cms/items/${ITEM_ID}/schedule`, { publishAt: scheduledPublishAt });
  assert.equal(scheduled.status, 200);
  assert.ok(manager.calls.some(entry => entry.name === 'fkh_schedule_content'));
  const past = await manager.request('POST', `/api/cms/items/${ITEM_ID}/schedule`, { publishAt: '2020-01-01T00:00:00.000Z' });
  assert.equal(past.status, 400);
  assert.equal(manager.calls.filter(entry => entry.name === 'fkh_schedule_content').length, 1);
});

test('Phase 02 SQL pins security-definer functions, RLS, verified evidence and service-role scheduling', () => {
  const sql = read('supabase/migrations/20261215000001_functivo_cms_workflow.sql');
  for (const fn of [
    'fkh_cms_list_users','fkh_cms_list_reviewers','fkh_cms_set_user_role','fkh_cms_audit_history',
    'fkh_assign_review_task','fkh_mark_content_needs_update','fkh_archive_content','fkh_schedule_content',
    'fkh_publish_due_content','fkh_translate_content','fkh_verify_content_claim','fkh_add_content_claim','fkh_import_content_bundle'
  ]) {
    const at = sql.indexOf(`function public.${fn}`);
    assert.ok(at >= 0, `${fn} migration definition missing`);
    assert.match(sql.slice(at, at + 700), /security definer/i, `${fn} must be security-definer`);
    assert.match(sql.slice(at, at + 700), /set search_path = ''/i, `${fn} must pin search_path`);
  }
  assert.match(sql, /alter table public\.fkh_content_claims enable row level security/i);
  assert.match(sql, /alter table public\.fkh_claim_sources enable row level security/i);
  assert.match(sql, /create policy fkh_sources_read[\s\S]*?content_manager[\s\S]*?content_translator[\s\S]*?viewer/i);
  assert.match(sql, /create policy fkh_revisions_editor_read[\s\S]*?content_manager[\s\S]*?content_translator[\s\S]*?viewer/i);
  assert.match(sql, /create policy fkh_review_tasks_editor_read[\s\S]*?content_manager/i);
  assert.match(sql, /create policy fkh_relationships_insert[\s\S]*?content_manager/i);
  assert.match(sql, /verified_claim_source_required/);
  assert.match(sql, /grant insert \(content_id,title,publisher,url,claim_supported,accessed_at,license,source_type,publisher_url,source_published_at\)[\s\S]*?on public\.fkh_content_sources to authenticated/i);
  assert.match(sql, /grant execute on function public\.fkh_publish_due_content\(integer\) to service_role/i);
  assert.doesNotMatch(sql, /grant insert[^;]*fkh_content_claims/i);
  assert.doesNotMatch(sql, /grant insert[^;]*fkh_claim_sources/i);
});

test('editing an existing CMS record never pre-fills the add-source form and duplicates the source', () => {
  const cmsJs = read('src/cms.js');
  assert.match(cmsJs, /Existing sources remain visible in the registry; keep the add-source form blank/);
  assert.doesNotMatch(cmsJs, /const firstSource=\(result\.sources\|\|\)\[0\]/);
});

test('CMS remains opt-in and Phase 02 does not enable live external services', () => {
  assert.match(read('.env.example'), /^CMS_ENABLED=false$/m);
  const sql = read('supabase/migrations/20261215000001_functivo_cms_workflow.sql');
  assert.match(sql, /no scheduler is enabled here/i);
  assert.match(sql, /grant execute on function public\.fkh_publish_due_content\(integer\) to service_role/i);
});


test('CMS creation writes item, Arabic/English translations and sources atomically through one RPC', async () => {
  const app = harness(['content_editor']);
  const created = await app.request('POST', '/api/cms/items', {
    entityType: 'definition', slug: 'atomic-example', category: 'technology', metadata: { reviewed: false },
    translations: {
      ar: { title: 'تعريف ذري', summary: 'ملخص عربي صالح لهذا التعريف التجريبي', body: 'شرح عربي.' },
      en: { title: 'Atomic definition', summary: 'A valid English summary for this sample definition', body: 'English explanation.' }
    },
    sources: [{ title: 'Official reference', publisher: 'Example Publisher', url: 'https://example.com/reference', sourceType: 'official', claimSupported: 'Supports the definition.' }]
  });
  assert.equal(created.status, 201);
  const write = app.calls.find(call => call.name === 'fkh_cms_create_content_item');
  assert.ok(write);
  assert.equal(write.args.p_translations.length, 2);
  assert.equal(write.args.p_sources.length, 1);
  assert.equal(write.args.p_sources[0].source_type, 'official');
  assert.equal(app.calls.filter(call => ['insert','upsert','update'].includes(call.type)).length, 0);
});

test('CMS updates item, translations and newly added sources atomically through one RPC', async () => {
  const app = harness(['content_editor']);
  const updated = await app.request('PATCH', `/api/cms/items/${ITEM_ID}`, {
    slug: 'atomic-example-updated', category: 'technology',
    translations: {
      ar: { title: 'تعريف محدث', summary: 'ملخص عربي صالح بعد تحديث هذا التعريف', body: 'شرح محدث.' },
      en: { title: 'Updated definition', summary: 'A valid English summary after updating this definition', body: 'Updated explanation.' }
    },
    sources: [{ title: 'Second official source', publisher: 'Another Publisher', url: 'https://example.org/reference', sourceType: 'primary' }]
  });
  assert.equal(updated.status, 200);
  assert.ok(app.calls.some(call => call.name === 'fkh_cms_update_content_item'));
  assert.equal(app.calls.filter(call => ['insert','upsert','update'].includes(call.type)).length, 0);
});

test('CMS create and update reject incomplete required Arabic/English translations before database writes', async () => {
  const app = harness(['content_manager']);
  const result = await app.request('POST', '/api/cms/items', {
    entityType: 'definition', slug: 'arabic-only', category: 'technology',
    translations: { ar: { title: 'تعريف', summary: 'ملخص عربي صالح لهذا التعريف التجريبي', body: '' } }
  });
  assert.equal(result.status, 400);
  assert.equal(app.calls.some(call => call.name === 'fkh_cms_create_content_item'), false);
  assert.equal(app.calls.some(call => call.type === 'insert' || call.type === 'upsert'), false);
});

test('Phase 02 atomic write migration pins security, creates draft-only records and preserves workflow state on update', () => {
  const sql = read('supabase/migrations/20261216000002_functivo_cms_atomic_content_writes.sql');
  for (const fn of ['fkh_cms_create_content_item','fkh_cms_update_content_item']) {
    const at = sql.indexOf(`function public.${fn}`);
    assert.ok(at >= 0, `${fn} migration definition missing`);
    assert.match(sql.slice(at, at + 700), /security definer/i);
    assert.match(sql.slice(at, at + 700), /set search_path = ''/i);
  }
  assert.match(sql, /values\(p_entity_type,p_slug,btrim\(p_category\),coalesce\(p_metadata,'\{\}'::jsonb\),auth\.uid\(\),'draft'\)/i);
  assert.match(sql, /v_item\.status not in \('draft','rejected','needs_update'\)/i);
  assert.match(sql, /grant execute on function public\.fkh_cms_create_content_item\(text,text,text,jsonb,jsonb,jsonb\) to authenticated/i);
  assert.match(sql, /grant execute on function public\.fkh_cms_update_content_item\(uuid,text,text,jsonb,jsonb,jsonb\) to authenticated/i);
  assert.doesNotMatch(sql, /p_status\s+text/i);
});


test('CMS routes fail closed when the base platform schema exists but CMS workflow migrations are incomplete', async () => {
  const app = harness(['content_manager'], { platformSchemaReady:true, cmsSchemaReady:false });
  const list = await app.request('GET', '/api/cms/items');
  assert.equal(list.status, 503);
  assert.equal(app.calls.some(call => call.type === 'select' && call.args?.[0] === 'fkh_content_items'), false);
  assert.ok(app.calls.some(call => call.name === 'fkh_cms_schema_ready'));

  const status = await app.request('GET', '/api/cms/status');
  assert.equal(status.status, 200);
  assert.equal(status.payload.schemaReady, true);
  assert.equal(status.payload.cmsSchemaReady, false);
  assert.equal(status.payload.enabled, false);
  assert.ok(status.payload.missingRequirements.includes('PHASE_02_CMS_WORKFLOW_MIGRATION'));
});

test('CMS readiness migration verifies required workflow objects, role extensions and RLS before activation', () => {
  const sql = read('supabase/migrations/20261218000001_functivo_cms_schema_readiness.sql');
  assert.match(sql, /function public\.fkh_cms_schema_ready\(\)/i);
  assert.match(sql, /security definer[\s\S]*?set search_path = ''/i);
  for (const table of [
    'fkh_user_profiles','fkh_user_roles','fkh_content_items','fkh_content_translations',
    'fkh_content_sources','fkh_content_media','fkh_content_revisions','fkh_review_tasks',
    'fkh_content_claims','fkh_claim_sources','fkh_audit_log'
  ]) assert.ok(sql.includes(`'${table}'`), `Missing readiness table check: ${table}`);
  assert.match(sql, /content_manager/);
  assert.match(sql, /content_translator/);
  assert.match(sql, /relrowsecurity/);
  assert.match(sql, /grant execute on function public\.fkh_cms_schema_ready\(\) to anon, authenticated/i);
  assert.match(sql, /revoke all on function public\.fkh_cms_schema_ready\(\) from public/i);
});
