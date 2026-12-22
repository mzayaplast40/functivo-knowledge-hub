-- Functivo Knowledge Hub — Phase 11-A
-- Supabase PostgreSQL identity, account profiles, roles and audit foundation.
-- This migration is intentionally isolated with the fkh_ prefix so it can
-- coexist with other Functivo modules in the same Supabase project.
-- Apply only after reviewing the target project and taking a backup.

begin;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

-- Roles are assigned only by a trusted project owner through SQL or a future
-- server-only administration workflow. Authenticated users cannot grant roles.
do $$
begin
  create type public.fkh_role as enum (
    'owner',
    'content_admin',
    'content_editor',
    'content_reviewer',
    'community_admin',
    'moderator',
    'member',
    'viewer'
  );
exception
  when duplicate_object then null;
end
$$;

create table if not exists public.fkh_user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 2 and 60),
  username text unique,
  bio text not null default '' check (char_length(bio) <= 280),
  profile_visibility text not null default 'public'
    check (profile_visibility in ('public', 'members', 'private')),
  allow_mentions boolean not null default false,
  account_status text not null default 'active'
    check (account_status in ('active', 'suspended', 'deleted')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint fkh_username_format check (
    username is null or username ~ '^[a-z0-9_]{3,30}$'
  )
);

create table if not exists public.fkh_user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.fkh_role not null,
  granted_by uuid references auth.users(id) on delete set null,
  granted_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table if not exists public.fkh_audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null check (char_length(btrim(action)) between 2 and 100),
  entity_type text not null check (char_length(btrim(entity_type)) between 2 and 80),
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists fkh_user_roles_role_idx
  on public.fkh_user_roles(role, granted_at desc);
create index if not exists fkh_audit_log_created_idx
  on public.fkh_audit_log(created_at desc);
create index if not exists fkh_audit_log_actor_idx
  on public.fkh_audit_log(actor_id, created_at desc);

create or replace function public.fkh_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke all on function public.fkh_set_updated_at() from public, anon, authenticated;

drop trigger if exists fkh_user_profiles_set_updated_at on public.fkh_user_profiles;
create trigger fkh_user_profiles_set_updated_at
before update on public.fkh_user_profiles
for each row execute function public.fkh_set_updated_at();

-- Create a low-PII profile and baseline member role for each new Supabase Auth
-- account. Email confirmation is enforced by Supabase Auth configuration.
create or replace function public.fkh_handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  candidate_name text;
begin
  candidate_name := left(
    btrim(coalesce(
      new.raw_user_meta_data ->> 'display_name',
      split_part(coalesce(new.email, ''), '@', 1),
      'Functivo member'
    )),
    60
  );
  if char_length(candidate_name) < 2 then
    candidate_name := 'Functivo member';
  end if;

  insert into public.fkh_user_profiles (id, display_name)
  values (new.id, candidate_name)
  on conflict (id) do nothing;

  insert into public.fkh_user_roles (user_id, role)
  values (new.id, 'member'::public.fkh_role)
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

revoke all on function public.fkh_handle_new_auth_user() from public, anon, authenticated;
drop trigger if exists fkh_on_auth_user_created on auth.users;
create trigger fkh_on_auth_user_created
after insert on auth.users
for each row execute function public.fkh_handle_new_auth_user();

-- A narrowly scoped helper for future RLS policies and server-side checks.
-- The function can inspect the caller's role rows but cannot accept another
-- user's ID. Its schema is not intended to be exposed through the Data API.
create or replace function private.fkh_has_any_role(required_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.fkh_user_roles as user_role
    where user_role.user_id = (select auth.uid())
      and user_role.role::text = any(coalesce(required_roles, array[]::text[]))
  );
$$;

revoke all on function private.fkh_has_any_role(text[]) from public, anon;
grant execute on function private.fkh_has_any_role(text[]) to authenticated;

-- A non-sensitive readiness probe lets the Node server fail closed before it
-- accepts registrations if this migration has not yet been applied.
create or replace function public.fkh_auth_schema_ready()
returns boolean
language sql
stable
as $$
  select
    to_regclass('public.fkh_user_profiles') is not null
    and to_regclass('public.fkh_user_roles') is not null
    and exists (
      select 1
      from pg_catalog.pg_trigger as trigger_info
      where trigger_info.tgname = 'fkh_on_auth_user_created'
        and trigger_info.tgrelid = to_regclass('auth.users')
        and not trigger_info.tgisinternal
    );
$$;

revoke all on function public.fkh_auth_schema_ready() from public;
grant execute on function public.fkh_auth_schema_ready() to anon, authenticated;

-- Enable RLS on all application tables. No public/anonymous read is granted.
alter table public.fkh_user_profiles enable row level security;
alter table public.fkh_user_roles enable row level security;
alter table public.fkh_audit_log enable row level security;

revoke all on public.fkh_user_profiles from anon, authenticated;
revoke all on public.fkh_user_roles from anon, authenticated;
revoke all on public.fkh_audit_log from anon, authenticated;

grant select on public.fkh_user_profiles to authenticated;
grant update (display_name, username, bio, profile_visibility, allow_mentions)
  on public.fkh_user_profiles to authenticated;
grant select on public.fkh_user_roles to authenticated;
grant select, insert on public.fkh_audit_log to service_role;

-- Users can read and edit only their own non-security profile fields.
drop policy if exists fkh_profiles_read_own on public.fkh_user_profiles;
create policy fkh_profiles_read_own
on public.fkh_user_profiles
for select
to authenticated
using ((select auth.uid()) = id);

drop policy if exists fkh_profiles_update_own on public.fkh_user_profiles;
create policy fkh_profiles_update_own
on public.fkh_user_profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

-- Users can see their own roles, but cannot add, remove or edit any role.
drop policy if exists fkh_roles_read_own on public.fkh_user_roles;
create policy fkh_roles_read_own
on public.fkh_user_roles
for select
to authenticated
using ((select auth.uid()) = user_id);

-- No policies are defined for fkh_audit_log: ordinary users cannot read or
-- write the security log. Trusted server/service-role operations are separate.

commit;
