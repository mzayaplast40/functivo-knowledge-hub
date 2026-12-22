import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => fs.readFileSync(path.join(ROOT, name), 'utf8');

test('platform migration contains the shared content, media, workflow and graph model', () => {
  const sql = read('supabase/migrations/20261214000000_functivo_platform_11b_20.sql');
  for (const table of [
    'fkh_content_items','fkh_content_translations','fkh_content_sources','fkh_content_media',
    'fkh_content_revisions','fkh_review_tasks','fkh_entity_relationships'
  ]) assert.match(sql, new RegExp(`create table if not exists public\\.${table}`, 'i'));
  assert.match(sql, /create or replace function public\.fkh_submit_content/i);
  assert.match(sql, /create or replace function public\.fkh_review_content/i);
  assert.match(sql, /create or replace function public\.fkh_publish_content/i);
  assert.match(sql, /create or replace function public\.fkh_restore_content_revision/i);
  assert.match(sql, /create or replace view public\.fkh_content_quality_issues/i);
});

test('platform migration keeps role and moderation decisions in security-definer RPCs', () => {
  const sql = read('supabase/migrations/20261214000000_functivo_platform_11b_20.sql');
  for (const fn of ['fkh_submit_content','fkh_review_content','fkh_publish_content','fkh_verify_source','fkh_verify_media','fkh_verify_relationship','fkh_moderate_comment','fkh_resolve_report','fkh_restore_content_revision']) {
    const start = sql.indexOf(`function public.${fn}`);
    assert.ok(start >= 0, `${fn} is missing`);
    const block = sql.slice(start, start + 1200);
    assert.match(block, /security definer/i, `${fn} must be security-definer`);
    assert.match(block, /set search_path = ''/i, `${fn} must pin search_path`);
  }
  assert.match(sql, /p_action='action_report'[\s\S]*?set status='hidden'/i);
  assert.match(sql, /published_content_restore_requires_admin/);
});

test('public reads have explicit grants while writes remain gated by RLS', () => {
  const sql = read('supabase/migrations/20261214000000_functivo_platform_11b_20.sql');
  for (const table of [
    'fkh_content_items','fkh_content_translations','fkh_content_sources','fkh_content_media',
    'fkh_community_comments','fkh_community_reactions'
  ]) assert.match(sql, new RegExp(`alter table public\\.${table} enable row level security`, 'i'));
  assert.match(sql, /grant select on public\.fkh_community_comments to anon, authenticated/i);
  assert.match(sql, /grant select on public\.fkh_community_reactions to anon, authenticated/i);
  assert.match(sql, /create policy fkh_comments_read[\s\S]*?status='approved'/i);
  assert.match(sql, /create policy fkh_comments_insert[\s\S]*?status='pending'/i);
  assert.match(sql, /create policy fkh_analytics_admin_read[\s\S]*?content_admin/i);
  assert.match(sql, /grant execute on function public\.fkh_log_public_event\(text,text,text,jsonb\) to anon, authenticated/i);
});

test('unverified media cannot pass the publishing gate and verification requires provenance', () => {
  const sql = read('supabase/migrations/20261214000000_functivo_platform_11b_20.sql');
  assert.match(sql, /media_rights_and_alt_required/);
  assert.match(sql, /license_name='' or v_media\.source_url is null or v_media\.alt_text='\{\}'::jsonb/i);
  assert.match(sql, /unverified_media_requires_review/);
  assert.match(sql, /verified_source_required/);
});

test('CMS and profile pages are private, noindex and expose their new tools', () => {
  const cms = read('cms.html');
  const profile = read('profile.html');
  const cmsJs = read('src/cms.js');
  const profileJs = read('src/profile.js');
  assert.match(cms, /noindex,nofollow,noarchive/);
  assert.match(cms, /data-view="moderation"/);
  assert.match(cms, /id="addMedia"/);
  assert.match(cms, /id="revisionRows"/);
  assert.match(cmsJs, /api\/community\/moderation\/queue/);
  assert.match(cmsJs, /api\/cms\/revisions/);
  assert.match(cmsJs, /api\/cms\/items\/\$\{state\.currentId\}\/media/);
  assert.match(profile, /noindex,nofollow,noarchive/);
  assert.match(profileJs, /api\/community\/profile\/me/);
  assert.match(profileJs, /x-csrf-token/);
});

test('data adapter validates upsert resolution and supports idempotent reaction inserts', () => {
  const adapter = read('server/supabase-data.mjs');
  const routes = read('server/platform-routes.mjs');
  assert.match(adapter, /ignore-duplicates/);
  assert.match(adapter, /Invalid upsert resolution/);
  assert.match(routes, /resolution: 'ignore-duplicates'/);
  assert.match(routes, /user_id: `eq\.\$\{result\.context\.user\.id\}`/);
});
