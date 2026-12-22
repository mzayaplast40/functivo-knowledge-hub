-- Functivo Knowledge Hub — CMS workflow readiness guard.
-- Apply after the identity, platform, CMS workflow and atomic-write migrations.
-- This migration does not enable CMS or any external service.

begin;

create or replace function public.fkh_cms_schema_ready()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    to_regclass('public.fkh_user_profiles') is not null
    and to_regclass('public.fkh_user_roles') is not null
    and to_regclass('public.fkh_content_items') is not null
    and to_regclass('public.fkh_content_translations') is not null
    and to_regclass('public.fkh_content_sources') is not null
    and to_regclass('public.fkh_content_media') is not null
    and to_regclass('public.fkh_content_revisions') is not null
    and to_regclass('public.fkh_review_tasks') is not null
    and to_regclass('public.fkh_content_claims') is not null
    and to_regclass('public.fkh_claim_sources') is not null
    and to_regclass('public.fkh_audit_log') is not null
    and (
      select count(distinct p.proname)
      from pg_catalog.pg_proc p
      join pg_catalog.pg_namespace n on n.oid = p.pronamespace
      where n.nspname = 'public'
        and p.proname = any (array[
          'fkh_cms_create_content_item',
          'fkh_cms_update_content_item',
          'fkh_cms_list_users',
          'fkh_cms_list_reviewers',
          'fkh_cms_set_user_role',
          'fkh_cms_audit_history',
          'fkh_submit_content',
          'fkh_review_content',
          'fkh_publish_content',
          'fkh_translate_content',
          'fkh_add_content_claim',
          'fkh_verify_content_claim',
          'fkh_verify_source',
          'fkh_verify_media',
          'fkh_mark_content_needs_update',
          'fkh_archive_content',
          'fkh_schedule_content',
          'fkh_restore_content_revision',
          'fkh_import_content_bundle',
          'fkh_assign_review_task'
        ]::text[])
    ) = 20
    and (
      select count(*)
      from pg_catalog.pg_class c
      join pg_catalog.pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public'
        and c.relname = any (array[
          'fkh_user_profiles',
          'fkh_user_roles',
          'fkh_content_items',
          'fkh_content_translations',
          'fkh_content_sources',
          'fkh_content_media',
          'fkh_content_revisions',
          'fkh_review_tasks',
          'fkh_content_claims',
          'fkh_claim_sources',
          'fkh_audit_log'
        ]::text[])
        and c.relrowsecurity
    ) = 11
    and exists (
      select 1 from pg_catalog.pg_enum e
      join pg_catalog.pg_type t on t.oid = e.enumtypid
      join pg_catalog.pg_namespace n on n.oid = t.typnamespace
      where n.nspname = 'public' and t.typname = 'fkh_role' and e.enumlabel = 'content_manager'
    )
    and exists (
      select 1 from pg_catalog.pg_enum e
      join pg_catalog.pg_type t on t.oid = e.enumtypid
      join pg_catalog.pg_namespace n on n.oid = t.typnamespace
      where n.nspname = 'public' and t.typname = 'fkh_role' and e.enumlabel = 'content_translator'
    );
$$;

revoke all on function public.fkh_cms_schema_ready() from public;
grant execute on function public.fkh_cms_schema_ready() to anon, authenticated;

commit;
