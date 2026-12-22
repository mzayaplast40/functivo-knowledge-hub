-- Functivo Knowledge Hub — Platform foundations for Phases 11-B through 20
-- Apply after 20261213000000_functivo_knowledge_identity_security.sql.
-- This migration is isolated with fkh_ names and keeps public writes disabled
-- unless the application is explicitly configured and reviewed.

begin;

-- ---------------------------------------------------------------------------
-- Shared access helpers
-- ---------------------------------------------------------------------------
create or replace function private.fkh_has_active_role(required_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.fkh_user_roles ur
    join public.fkh_user_profiles up on up.id = ur.user_id
    where ur.user_id = (select auth.uid())
      and up.account_status = 'active'
      and ur.role::text = any(coalesce(required_roles, array[]::text[]))
  );
$$;
revoke all on function private.fkh_has_active_role(text[]) from public, anon;
grant usage on schema private to anon, authenticated;
grant execute on function private.fkh_has_active_role(text[]) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Central content model: definitions, devices, companies and editorial pages
-- ---------------------------------------------------------------------------
create table if not exists public.fkh_content_items (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null check (entity_type in ('definition','device','company','brand','product','technology','article','category','software','driver','operating_system')),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,159}$'),
  category text not null default 'general' check (char_length(category) between 2 and 100),
  status text not null default 'draft' check (status in ('draft','in_review','approved','published','rejected','archived')),
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  author_id uuid not null default auth.uid() references auth.users(id) on delete restrict,
  updated_by uuid references auth.users(id) on delete set null,
  reviewed_by uuid references auth.users(id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint fkh_content_publish_state check ((status = 'published' and published_at is not null) or status <> 'published')
);

create table if not exists public.fkh_content_translations (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.fkh_content_items(id) on delete cascade,
  locale text not null check (locale ~ '^[a-z]{2,3}(-[A-Z]{2})?$'),
  slug text not null check (slug ~ '^[a-z0-9][a-z0-9-]{1,159}$'),
  title text not null check (char_length(btrim(title)) between 2 and 180),
  summary text not null check (char_length(btrim(summary)) between 10 and 700),
  body text not null default '' check (char_length(body) <= 50000),
  seo_title text check (seo_title is null or char_length(seo_title) <= 180),
  seo_description text check (seo_description is null or char_length(seo_description) <= 320),
  created_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
  updated_at timestamptz not null default now(),
  unique(content_id, locale),
  unique(locale, slug)
);

create table if not exists public.fkh_content_sources (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.fkh_content_items(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 2 and 220),
  publisher text not null default '' check (char_length(publisher) <= 160),
  url text not null check (url ~ '^https://[^[:space:]]+$'),
  claim_supported text not null default '' check (char_length(claim_supported) <= 1200),
  accessed_at date not null default current_date,
  license text not null default '' check (char_length(license) <= 180),
  verification_status text not null default 'unverified' check (verification_status in ('unverified','verified','disputed','expired')),
  verified_by uuid references auth.users(id) on delete set null,
  created_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table if not exists public.fkh_content_media (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.fkh_content_items(id) on delete cascade,
  media_url text not null check (media_url ~ '^(https://[^[:space:]]+|/assets/[A-Za-z0-9_./-]+)$'),
  source_url text check (source_url is null or source_url ~ '^https://[^[:space:]]+$'),
  media_role text not null default 'illustration' check (media_role in ('cover','gallery','illustration','logo','diagram')),
  alt_text jsonb not null default '{}'::jsonb check (jsonb_typeof(alt_text) = 'object'),
  license_name text not null default '' check (char_length(license_name) <= 180),
  license_url text check (license_url is null or license_url ~ '^https://[^[:space:]]+$'),
  attribution text not null default '' check (char_length(attribution) <= 500),
  verification_status text not null default 'unverified' check (verification_status in ('unverified','verified','rejected','needs_review')),
  verified_by uuid references auth.users(id) on delete set null,
  created_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table if not exists public.fkh_content_revisions (
  id bigint generated always as identity primary key,
  content_id uuid not null references public.fkh_content_items(id) on delete cascade,
  revision_kind text not null check (revision_kind in ('item','translation')),
  revision_data jsonb not null check (jsonb_typeof(revision_data) = 'object'),
  changed_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.fkh_review_tasks (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.fkh_content_items(id) on delete cascade,
  submitted_by uuid not null references auth.users(id) on delete restrict,
  assigned_to uuid references auth.users(id) on delete set null,
  status text not null default 'open' check (status in ('open','approved','rejected','cancelled')),
  decision_note text not null default '' check (char_length(decision_note) <= 2000),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create index if not exists fkh_content_items_status_idx on public.fkh_content_items(status, updated_at desc);
create index if not exists fkh_content_items_type_category_idx on public.fkh_content_items(entity_type, category);
create index if not exists fkh_content_translations_title_idx on public.fkh_content_translations using gin (to_tsvector('simple', title || ' ' || summary));
create index if not exists fkh_content_sources_content_idx on public.fkh_content_sources(content_id, verification_status);
create index if not exists fkh_content_media_content_idx on public.fkh_content_media(content_id, verification_status);
create index if not exists fkh_content_revisions_content_idx on public.fkh_content_revisions(content_id, created_at desc);
create index if not exists fkh_review_tasks_status_idx on public.fkh_review_tasks(status, created_at desc);

create or replace function public.fkh_capture_content_revision()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_table_name = 'fkh_content_items' then
    insert into public.fkh_content_revisions(content_id, revision_kind, revision_data, changed_by)
    values (old.id, 'item', to_jsonb(old), auth.uid());
    new.updated_at := now();
    new.updated_by := auth.uid();
  elsif tg_table_name = 'fkh_content_translations' then
    insert into public.fkh_content_revisions(content_id, revision_kind, revision_data, changed_by)
    values (old.content_id, 'translation', to_jsonb(old), auth.uid());
    new.updated_at := now();
  end if;
  return new;
end;
$$;
revoke all on function public.fkh_capture_content_revision() from public, anon, authenticated;
drop trigger if exists fkh_content_items_revision on public.fkh_content_items;
create trigger fkh_content_items_revision before update on public.fkh_content_items
for each row execute function public.fkh_capture_content_revision();
drop trigger if exists fkh_content_translations_revision on public.fkh_content_translations;
create trigger fkh_content_translations_revision before update on public.fkh_content_translations
for each row execute function public.fkh_capture_content_revision();

-- Editors can save drafts; publication state is changed only through workflow RPCs.
create or replace function public.fkh_submit_content(p_content_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_editor']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  select * into v_item from public.fkh_content_items where id = p_content_id for update;
  if not found or (v_item.author_id <> auth.uid() and not private.fkh_has_active_role(array['owner','content_admin'])) then
    raise exception 'content_not_found_or_not_editable' using errcode = '42501';
  end if;
  if v_item.status not in ('draft','rejected') then
    raise exception 'invalid_content_state' using errcode = '22023';
  end if;
  update public.fkh_content_items set status = 'in_review', updated_by = auth.uid() where id = p_content_id;
  insert into public.fkh_review_tasks(content_id, submitted_by) values (p_content_id, auth.uid());
  insert into public.fkh_audit_log(actor_id, action, entity_type, entity_id, metadata)
  values (auth.uid(), 'content.submitted', 'content', p_content_id::text, '{}'::jsonb);
  return jsonb_build_object('ok', true, 'status', 'in_review');
end;
$$;

create or replace function public.fkh_review_content(p_content_id uuid, p_decision text, p_note text default '')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype; v_status text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_reviewer']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if p_decision not in ('approve','reject') or char_length(coalesce(p_note,'')) > 2000 then
    raise exception 'invalid_review_decision' using errcode = '22023';
  end if;
  select * into v_item from public.fkh_content_items where id = p_content_id for update;
  if not found or v_item.status <> 'in_review' then
    raise exception 'content_not_in_review' using errcode = '22023';
  end if;
  if v_item.author_id = auth.uid() and not private.fkh_has_active_role(array['owner','content_admin']) then
    raise exception 'self_review_not_allowed' using errcode = '42501';
  end if;
  v_status := case when p_decision = 'approve' then 'approved' else 'rejected' end;
  update public.fkh_content_items
     set status = v_status, reviewed_by = auth.uid(), updated_by = auth.uid()
   where id = p_content_id;
  update public.fkh_review_tasks
     set status = v_status, decision_note = left(coalesce(p_note,''),2000), resolved_at = now()
   where id = (select id from public.fkh_review_tasks where content_id = p_content_id and status = 'open' order by created_at desc limit 1);
  insert into public.fkh_audit_log(actor_id, action, entity_type, entity_id, metadata)
  values (auth.uid(), 'content.reviewed', 'content', p_content_id::text, jsonb_build_object('decision',v_status));
  return jsonb_build_object('ok', true, 'status', v_status);
end;
$$;

create or replace function public.fkh_publish_content(p_content_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  select * into v_item from public.fkh_content_items where id = p_content_id for update;
  if not found or v_item.status <> 'approved' then
    raise exception 'content_not_approved' using errcode = '22023';
  end if;
  if not exists (select 1 from public.fkh_content_translations t where t.content_id = p_content_id and t.locale = 'ar' and t.title <> '' and t.summary <> '')
     or not exists (select 1 from public.fkh_content_translations t where t.content_id = p_content_id and t.locale = 'en' and t.title <> '' and t.summary <> '') then
    raise exception 'required_translations_missing' using errcode = '22023';
  end if;
  if not exists (select 1 from public.fkh_content_sources s where s.content_id = p_content_id and s.verification_status = 'verified') then
    raise exception 'verified_source_required' using errcode = '22023';
  end if;
  if exists (select 1 from public.fkh_content_media m where m.content_id = p_content_id and m.verification_status <> 'verified') then
    raise exception 'unverified_media_requires_review' using errcode = '22023';
  end if;
  update public.fkh_content_items
     set status = 'published', published_at = now(), updated_by = auth.uid()
   where id = p_content_id;
  insert into public.fkh_audit_log(actor_id, action, entity_type, entity_id, metadata)
  values (auth.uid(), 'content.published', 'content', p_content_id::text, '{}'::jsonb);
  return jsonb_build_object('ok', true, 'status', 'published');
end;
$$;

create or replace function public.fkh_verify_source(p_source_id uuid, p_verified boolean default true)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_status text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_reviewer']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  v_status := case when p_verified then 'verified' else 'disputed' end;
  update public.fkh_content_sources
     set verification_status = v_status, verified_by = auth.uid()
   where id = p_source_id;
  if not found then raise exception 'source_not_found' using errcode = 'P0002'; end if;
  insert into public.fkh_audit_log(actor_id, action, entity_type, entity_id, metadata)
  values (auth.uid(), 'content.source_verification', 'content_source', p_source_id::text, jsonb_build_object('status',v_status));
  return jsonb_build_object('ok',true,'status',v_status);
end;
$$;

create or replace function public.fkh_verify_media(p_media_id uuid, p_verified boolean default true)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_status text;
  v_media public.fkh_content_media%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_reviewer']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  select * into v_media from public.fkh_content_media where id=p_media_id for update;
  if not found then raise exception 'media_not_found' using errcode = 'P0002'; end if;
  if p_verified and (v_media.license_name='' or v_media.source_url is null or v_media.alt_text='{}'::jsonb) then
    raise exception 'media_rights_and_alt_required' using errcode = '22023';
  end if;
  v_status := case when p_verified then 'verified' else 'rejected' end;
  update public.fkh_content_media set verification_status=v_status, verified_by=auth.uid() where id=p_media_id;
  insert into public.fkh_audit_log(actor_id, action, entity_type, entity_id, metadata)
  values (auth.uid(), 'content.media_verification', 'content_media', p_media_id::text, jsonb_build_object('status',v_status));
  return jsonb_build_object('ok',true,'status',v_status);
end;
$$;

create or replace function public.fkh_verify_relationship(p_relationship_id uuid, p_verified boolean default true)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_status text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_reviewer']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  v_status := case when p_verified then 'verified' else 'rejected' end;
  update public.fkh_entity_relationships set verification_status=v_status, verified_by=auth.uid()
   where id=p_relationship_id;
  if not found then raise exception 'relationship_not_found' using errcode = 'P0002'; end if;
  insert into public.fkh_audit_log(actor_id, action, entity_type, entity_id, metadata)
  values (auth.uid(), 'knowledge_graph.relationship_verification', 'entity_relationship', p_relationship_id::text, jsonb_build_object('status',v_status));
  return jsonb_build_object('ok',true,'status',v_status);
end;
$$;

revoke all on function public.fkh_submit_content(uuid) from public, anon;
revoke all on function public.fkh_review_content(uuid,text,text) from public, anon;
revoke all on function public.fkh_publish_content(uuid) from public, anon;
revoke all on function public.fkh_verify_source(uuid,boolean) from public, anon;
revoke all on function public.fkh_verify_media(uuid,boolean) from public, anon;
revoke all on function public.fkh_verify_relationship(uuid,boolean) from public, anon;
grant execute on function public.fkh_submit_content(uuid) to authenticated;
grant execute on function public.fkh_review_content(uuid,text,text) to authenticated;
grant execute on function public.fkh_publish_content(uuid) to authenticated;
grant execute on function public.fkh_verify_source(uuid,boolean) to authenticated;
grant execute on function public.fkh_verify_media(uuid,boolean) to authenticated;
grant execute on function public.fkh_verify_relationship(uuid,boolean) to authenticated;

-- Restore a content revision without reverting workflow status or security fields.
create or replace function public.fkh_restore_content_revision(p_revision_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_revision public.fkh_content_revisions%rowtype;
  v_content public.fkh_content_items%rowtype;
  v_locale text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_editor']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  select * into v_revision from public.fkh_content_revisions where id=p_revision_id for update;
  if not found then raise exception 'revision_not_found' using errcode = 'P0002'; end if;
  select * into v_content from public.fkh_content_items where id=v_revision.content_id for update;
  if not found or (v_content.author_id <> auth.uid() and not private.fkh_has_active_role(array['owner','content_admin'])) then
    raise exception 'content_not_editable' using errcode = '42501';
  end if;
  if v_content.status not in ('draft','rejected') and not private.fkh_has_active_role(array['owner','content_admin']) then
    raise exception 'published_content_restore_requires_admin' using errcode = '42501';
  end if;
  if v_revision.revision_kind='item' then
    update public.fkh_content_items
       set slug=v_revision.revision_data->>'slug',
           category=coalesce(v_revision.revision_data->>'category','general'),
           metadata=coalesce(v_revision.revision_data->'metadata','{}'::jsonb),
           updated_by=auth.uid(), updated_at=now()
     where id=v_revision.content_id;
  elsif v_revision.revision_kind='translation' then
    v_locale := v_revision.revision_data->>'locale';
    if v_locale is null then raise exception 'revision_locale_missing' using errcode = '22023'; end if;
    update public.fkh_content_translations
       set slug=v_revision.revision_data->>'slug',
           title=v_revision.revision_data->>'title',
           summary=v_revision.revision_data->>'summary',
           body=coalesce(v_revision.revision_data->>'body',''),
           seo_title=v_revision.revision_data->>'seo_title',
           seo_description=v_revision.revision_data->>'seo_description',
           updated_at=now()
     where content_id=v_revision.content_id and locale=v_locale;
    if not found then
      insert into public.fkh_content_translations(content_id,locale,slug,title,summary,body,seo_title,seo_description,created_by)
      values (v_revision.content_id,v_locale,v_revision.revision_data->>'slug',v_revision.revision_data->>'title',
        v_revision.revision_data->>'summary',coalesce(v_revision.revision_data->>'body',''),
        v_revision.revision_data->>'seo_title',v_revision.revision_data->>'seo_description',auth.uid());
    end if;
  else
    raise exception 'unsupported_revision_kind' using errcode = '22023';
  end if;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'content.revision_restored','content',v_revision.content_id::text,jsonb_build_object('revision_id',p_revision_id,'kind',v_revision.revision_kind));
  return jsonb_build_object('ok',true,'content_id',v_revision.content_id,'revision_id',p_revision_id,'kind',v_revision.revision_kind);
end;
$$;
revoke all on function public.fkh_restore_content_revision(bigint) from public, anon;
grant execute on function public.fkh_restore_content_revision(bigint) to authenticated;

-- ---------------------------------------------------------------------------
-- Knowledge graph: typed, sourced, reviewable relationships
-- ---------------------------------------------------------------------------
create table if not exists public.fkh_entity_relationships (
  id uuid primary key default gen_random_uuid(),
  source_item_id uuid not null references public.fkh_content_items(id) on delete cascade,
  target_item_id uuid not null references public.fkh_content_items(id) on delete cascade,
  relationship_type text not null check (relationship_type in ('manufactures','owns_brand','contains_component','uses_technology','belongs_to_category','related_term','explained_by','produced_by','part_of','compatible_with')),
  source_id uuid references public.fkh_content_sources(id) on delete set null,
  verification_status text not null default 'pending' check (verification_status in ('pending','verified','rejected')),
  created_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
  verified_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  check (source_item_id <> target_item_id),
  unique(source_item_id, target_item_id, relationship_type)
);
create index if not exists fkh_entity_relationships_source_idx on public.fkh_entity_relationships(source_item_id, verification_status);
create index if not exists fkh_entity_relationships_target_idx on public.fkh_entity_relationships(target_item_id, verification_status);

-- ---------------------------------------------------------------------------
-- Community 11-B: comments, reactions, reports, moderation and public profiles
-- ---------------------------------------------------------------------------
create table if not exists public.fkh_community_comments (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('definition','device','company','brand','product','article','topic','page')),
  target_slug text not null check (target_slug ~ '^[a-z0-9][a-z0-9-]{1,159}$'),
  parent_id uuid references public.fkh_community_comments(id) on delete cascade,
  author_id uuid not null default auth.uid() references auth.users(id) on delete restrict,
  author_display_name text not null check (char_length(btrim(author_display_name)) between 2 and 60),
  body text not null check (char_length(btrim(body)) between 3 and 2000),
  status text not null default 'pending' check (status in ('pending','approved','rejected','hidden')),
  moderation_note text not null default '' check (char_length(moderation_note) <= 1000),
  moderated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.fkh_community_reactions (
  id uuid primary key default gen_random_uuid(),
  comment_id uuid not null references public.fkh_community_comments(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  reaction text not null check (reaction in ('like','useful','insightful')),
  created_at timestamptz not null default now(),
  unique(comment_id, user_id, reaction)
);

create table if not exists public.fkh_community_reports (
  id uuid primary key default gen_random_uuid(),
  comment_id uuid not null references public.fkh_community_comments(id) on delete cascade,
  reporter_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  reason text not null check (reason in ('spam','abuse','misinformation','copyright','privacy','other')),
  details text not null default '' check (char_length(details) <= 1200),
  status text not null default 'open' check (status in ('open','reviewed','dismissed','actioned')),
  reviewed_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique(comment_id, reporter_id)
);

create table if not exists public.fkh_moderation_actions (
  id bigint generated always as identity primary key,
  comment_id uuid references public.fkh_community_comments(id) on delete set null,
  report_id uuid references public.fkh_community_reports(id) on delete set null,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null check (action in ('approve','reject','hide','restore','dismiss_report','action_report')),
  note text not null default '' check (char_length(note) <= 1200),
  created_at timestamptz not null default now()
);

create index if not exists fkh_comments_target_idx on public.fkh_community_comments(target_type, target_slug, status, created_at desc);
create index if not exists fkh_comments_author_idx on public.fkh_community_comments(author_id, created_at desc);
create index if not exists fkh_reactions_comment_idx on public.fkh_community_reactions(comment_id);
create index if not exists fkh_reports_status_idx on public.fkh_community_reports(status, created_at desc);

create or replace function public.fkh_validate_comment_parent()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.parent_id is not null and not exists (
    select 1 from public.fkh_community_comments parent
    where parent.id = new.parent_id
      and parent.target_type = new.target_type
      and parent.target_slug = new.target_slug
      and parent.status = 'approved'
  ) then
    raise exception 'invalid_comment_parent' using errcode = '22023';
  end if;
  return new;
end;
$$;
revoke all on function public.fkh_validate_comment_parent() from public, anon, authenticated;
drop trigger if exists fkh_community_comment_parent_check on public.fkh_community_comments;
create trigger fkh_community_comment_parent_check
before insert on public.fkh_community_comments
for each row execute function public.fkh_validate_comment_parent();

create or replace function public.fkh_moderate_comment(p_comment_id uuid, p_action text, p_note text default '')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_status text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','community_admin','moderator']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if p_action not in ('approve','reject','hide','restore') or char_length(coalesce(p_note,'')) > 1000 then
    raise exception 'invalid_moderation_action' using errcode = '22023';
  end if;
  v_status := case p_action when 'approve' then 'approved' when 'reject' then 'rejected' when 'hide' then 'hidden' else 'approved' end;
  update public.fkh_community_comments
     set status = v_status, moderation_note = left(coalesce(p_note,''),1000), moderated_by = auth.uid(), updated_at = now()
   where id = p_comment_id;
  if not found then raise exception 'comment_not_found' using errcode = 'P0002'; end if;
  insert into public.fkh_moderation_actions(comment_id, actor_id, action, note)
  values (p_comment_id, auth.uid(), p_action, left(coalesce(p_note,''),1200));
  insert into public.fkh_audit_log(actor_id, action, entity_type, entity_id, metadata)
  values (auth.uid(), 'community.comment_moderated', 'community_comment', p_comment_id::text, jsonb_build_object('action',p_action));
  return jsonb_build_object('ok', true, 'status', v_status);
end;
$$;
revoke all on function public.fkh_moderate_comment(uuid,text,text) from public, anon;
grant execute on function public.fkh_moderate_comment(uuid,text,text) to authenticated;

create or replace function public.fkh_resolve_report(p_report_id uuid, p_action text, p_note text default '')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_status text; v_report public.fkh_community_reports%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','community_admin','moderator']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if p_action not in ('dismiss_report','action_report') or char_length(coalesce(p_note,'')) > 1200 then
    raise exception 'invalid_report_action' using errcode = '22023';
  end if;
  select * into v_report from public.fkh_community_reports where id=p_report_id for update;
  if not found or v_report.status <> 'open' then
    raise exception 'report_not_open' using errcode = '22023';
  end if;
  v_status := case when p_action='dismiss_report' then 'dismissed' else 'actioned' end;
  update public.fkh_community_reports set status=v_status, reviewed_by=auth.uid() where id=p_report_id;
  if p_action='action_report' then
    update public.fkh_community_comments
       set status='hidden', moderation_note=left(coalesce(p_note,'Action taken from report.'),1000),
           moderated_by=auth.uid(), updated_at=now()
     where id=v_report.comment_id;
  end if;
  insert into public.fkh_moderation_actions(comment_id,report_id,actor_id,action,note)
  values (v_report.comment_id,p_report_id,auth.uid(),p_action,left(coalesce(p_note,''),1200));
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'community.report_resolved','community_report',p_report_id::text,jsonb_build_object('status',v_status));
  return jsonb_build_object('ok',true,'status',v_status);
end;
$$;
revoke all on function public.fkh_resolve_report(uuid,text,text) from public, anon;
grant execute on function public.fkh_resolve_report(uuid,text,text) to authenticated;

create or replace function public.fkh_public_profile_by_username(p_username text)
returns table(username text, display_name text, bio text)
language sql
stable
security definer
set search_path = ''
as $$
  select p.username, p.display_name, p.bio
  from public.fkh_user_profiles p
  where p.username = lower(p_username)
    and (p.profile_visibility = 'public'
      or (p.profile_visibility = 'members' and auth.uid() is not null))
    and p.account_status = 'active'
  limit 1;
$$;
revoke all on function public.fkh_public_profile_by_username(text) from public;
grant execute on function public.fkh_public_profile_by_username(text) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Analytics 13: privacy-minimised event collection, no IP/device fingerprint
-- ---------------------------------------------------------------------------
create table if not exists public.fkh_analytics_events (
  id bigint generated always as identity primary key,
  event_type text not null check (event_type in ('page_view','search_submit','assistant_open','content_feedback')),
  route text not null check (route ~ '^/[A-Za-z0-9/_-]{1,200}$'),
  locale text not null default 'ar' check (locale in ('ar','en')),
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  actor_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists fkh_analytics_events_date_idx on public.fkh_analytics_events(created_at desc);
create index if not exists fkh_analytics_events_type_idx on public.fkh_analytics_events(event_type, created_at desc);

create or replace function public.fkh_log_public_event(p_event_type text, p_route text, p_locale text default 'ar', p_metadata jsonb default '{}'::jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_meta jsonb;
begin
  if p_event_type not in ('page_view','search_submit','assistant_open','content_feedback') then
    raise exception 'invalid_event_type' using errcode = '22023';
  end if;
  if p_route !~ '^/[A-Za-z0-9/_-]{1,200}$' or p_locale not in ('ar','en') then
    raise exception 'invalid_event_route' using errcode = '22023';
  end if;
  -- Whitelist aggregate counters only; raw queries, email, IP and user-agent are never stored.
  v_meta := jsonb_strip_nulls(jsonb_build_object(
    'queryLength', case when coalesce(p_metadata->>'queryLength','') ~ '^[0-9]{1,4}$' then least((p_metadata->>'queryLength')::int,1000) else null end,
    'resultsCount', case when coalesce(p_metadata->>'resultsCount','') ~ '^[0-9]{1,5}$' then least((p_metadata->>'resultsCount')::int,10000) else null end
  ));
  insert into public.fkh_analytics_events(event_type,route,locale,metadata,actor_id)
  values (p_event_type,p_route,p_locale,v_meta,auth.uid());
  return jsonb_build_object('ok',true);
end;
$$;
revoke all on function public.fkh_log_public_event(text,text,text,jsonb) from public;
grant execute on function public.fkh_log_public_event(text,text,text,jsonb) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Knowledge & Entity Quality Center 20: actionable data completeness view
-- ---------------------------------------------------------------------------
create or replace view public.fkh_content_quality_issues
with (security_invoker = true)
as
  select i.id as content_id, i.entity_type, i.slug, 'missing_ar_translation'::text as issue_code,
         'high'::text as priority, 'Arabic title or summary is missing'::text as description
  from public.fkh_content_items i
  where i.status <> 'archived'
    and not exists (select 1 from public.fkh_content_translations t where t.content_id=i.id and t.locale='ar' and t.title<>'' and t.summary<>'')
  union all
  select i.id, i.entity_type, i.slug, 'missing_en_translation', 'high', 'English title or summary is missing'
  from public.fkh_content_items i
  where i.status <> 'archived'
    and not exists (select 1 from public.fkh_content_translations t where t.content_id=i.id and t.locale='en' and t.title<>'' and t.summary<>'')
  union all
  select i.id, i.entity_type, i.slug, 'missing_verified_source', 'high', 'No verified source is linked to this item'
  from public.fkh_content_items i
  where i.status <> 'archived'
    and not exists (select 1 from public.fkh_content_sources s where s.content_id=i.id and s.verification_status='verified')
  union all
  select i.id, i.entity_type, i.slug, 'missing_verified_media', 'medium', 'No verified media asset is linked to this item'
  from public.fkh_content_items i
  where i.status <> 'archived'
    and not exists (select 1 from public.fkh_content_media m where m.content_id=i.id and m.verification_status='verified');

-- Readiness check used by the application to fail closed until this migration exists.
create or replace function public.fkh_platform_schema_ready()
returns boolean
language sql
stable
as $$
  select to_regclass('public.fkh_content_items') is not null
     and to_regclass('public.fkh_content_translations') is not null
     and to_regclass('public.fkh_community_comments') is not null
     and to_regclass('public.fkh_analytics_events') is not null
     and to_regclass('public.fkh_entity_relationships') is not null
     and to_regclass('public.fkh_content_quality_issues') is not null;
$$;
revoke all on function public.fkh_platform_schema_ready() from public;
grant execute on function public.fkh_platform_schema_ready() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- RLS and grants: deny by default, then grant precise capabilities
-- ---------------------------------------------------------------------------
alter table public.fkh_content_items enable row level security;
alter table public.fkh_content_translations enable row level security;
alter table public.fkh_content_sources enable row level security;
alter table public.fkh_content_media enable row level security;
alter table public.fkh_content_revisions enable row level security;
alter table public.fkh_review_tasks enable row level security;
alter table public.fkh_entity_relationships enable row level security;
alter table public.fkh_community_comments enable row level security;
alter table public.fkh_community_reactions enable row level security;
alter table public.fkh_community_reports enable row level security;
alter table public.fkh_moderation_actions enable row level security;
alter table public.fkh_analytics_events enable row level security;

revoke all on public.fkh_content_items, public.fkh_content_translations, public.fkh_content_sources,
  public.fkh_content_media, public.fkh_content_revisions, public.fkh_review_tasks,
  public.fkh_entity_relationships, public.fkh_community_comments,
  public.fkh_community_reactions, public.fkh_community_reports,
  public.fkh_moderation_actions, public.fkh_analytics_events from anon, authenticated;

-- Content read: public sees published only; editorial roles see the full workflow.
grant select on public.fkh_content_items, public.fkh_content_translations to anon, authenticated;
grant insert (entity_type,slug,category,metadata) on public.fkh_content_items to authenticated;
grant update (slug,category,metadata) on public.fkh_content_items to authenticated;
grant select on public.fkh_content_translations to anon, authenticated;
grant insert (content_id,locale,slug,title,summary,body,seo_title,seo_description) on public.fkh_content_translations to authenticated;
grant update (slug,title,summary,body,seo_title,seo_description) on public.fkh_content_translations to authenticated;
grant select on public.fkh_content_sources, public.fkh_content_media to anon, authenticated;
grant insert (content_id,title,publisher,url,claim_supported,accessed_at,license) on public.fkh_content_sources to authenticated;
grant insert (content_id,media_url,source_url,media_role,alt_text,license_name,license_url,attribution) on public.fkh_content_media to authenticated;
grant select on public.fkh_content_revisions, public.fkh_review_tasks to authenticated;
grant select, insert on public.fkh_entity_relationships to authenticated;
grant select on public.fkh_community_comments to anon, authenticated;
grant delete on public.fkh_community_comments to authenticated;
grant insert (target_type,target_slug,parent_id,author_display_name,body) on public.fkh_community_comments to authenticated;
grant select on public.fkh_community_reactions to anon, authenticated;
grant insert, delete on public.fkh_community_reactions to authenticated;
grant select on public.fkh_community_reports to authenticated;
grant insert (comment_id,reason,details) on public.fkh_community_reports to authenticated;
grant select on public.fkh_moderation_actions to authenticated;
grant select on public.fkh_analytics_events to authenticated;
grant select on public.fkh_content_quality_issues to authenticated;

-- Content table policies.
drop policy if exists fkh_content_public_read on public.fkh_content_items;
create policy fkh_content_public_read on public.fkh_content_items for select to anon, authenticated
using (status='published' or (auth.uid() is not null and private.fkh_has_active_role(array['owner','content_admin','content_editor','content_reviewer'])));
drop policy if exists fkh_content_editor_insert on public.fkh_content_items;
create policy fkh_content_editor_insert on public.fkh_content_items for insert to authenticated
with check (author_id=auth.uid() and status='draft' and private.fkh_has_active_role(array['owner','content_admin','content_editor']));
drop policy if exists fkh_content_editor_update on public.fkh_content_items;
create policy fkh_content_editor_update on public.fkh_content_items for update to authenticated
using (status in ('draft','rejected') and (author_id=auth.uid() or private.fkh_has_active_role(array['owner','content_admin'])))
with check (status in ('draft','rejected') and private.fkh_has_active_role(array['owner','content_admin','content_editor']));

-- Translations inherit item visibility and editor rights.
drop policy if exists fkh_translations_read on public.fkh_content_translations;
create policy fkh_translations_read on public.fkh_content_translations for select to anon, authenticated
using (exists (select 1 from public.fkh_content_items i where i.id=content_id and (i.status='published' or private.fkh_has_active_role(array['owner','content_admin','content_editor','content_reviewer']))));
drop policy if exists fkh_translations_insert on public.fkh_content_translations;
create policy fkh_translations_insert on public.fkh_content_translations for insert to authenticated
with check (created_by=auth.uid() and exists (select 1 from public.fkh_content_items i where i.id=content_id and (i.author_id=auth.uid() or private.fkh_has_active_role(array['owner','content_admin','content_editor']))));
drop policy if exists fkh_translations_update on public.fkh_content_translations;
create policy fkh_translations_update on public.fkh_content_translations for update to authenticated
using (exists (select 1 from public.fkh_content_items i where i.id=content_id and i.status in ('draft','rejected') and (i.author_id=auth.uid() or private.fkh_has_active_role(array['owner','content_admin']))))
with check (exists (select 1 from public.fkh_content_items i where i.id=content_id and private.fkh_has_active_role(array['owner','content_admin','content_editor'])));

-- Sources/media: only editorial roles can add; public sees verified assets attached to published content.
drop policy if exists fkh_sources_read on public.fkh_content_sources;
create policy fkh_sources_read on public.fkh_content_sources for select to anon, authenticated
using (verification_status='verified' and exists (select 1 from public.fkh_content_items i where i.id=content_id and i.status='published')
  or private.fkh_has_active_role(array['owner','content_admin','content_editor','content_reviewer']));
drop policy if exists fkh_sources_insert on public.fkh_content_sources;
create policy fkh_sources_insert on public.fkh_content_sources for insert to authenticated
with check (created_by=auth.uid() and private.fkh_has_active_role(array['owner','content_admin','content_editor']));
drop policy if exists fkh_media_read on public.fkh_content_media;
create policy fkh_media_read on public.fkh_content_media for select to anon, authenticated
using (verification_status='verified' and exists (select 1 from public.fkh_content_items i where i.id=content_id and i.status='published')
  or private.fkh_has_active_role(array['owner','content_admin','content_editor','content_reviewer']));
drop policy if exists fkh_media_insert on public.fkh_content_media;
create policy fkh_media_insert on public.fkh_content_media for insert to authenticated
with check (created_by=auth.uid() and verification_status in ('unverified','needs_review') and private.fkh_has_active_role(array['owner','content_admin','content_editor']));

-- Workflow records are visible only to editorial roles. Writes are RPC-only.
drop policy if exists fkh_revisions_editor_read on public.fkh_content_revisions;
create policy fkh_revisions_editor_read on public.fkh_content_revisions for select to authenticated
using (private.fkh_has_active_role(array['owner','content_admin','content_editor','content_reviewer']));
drop policy if exists fkh_review_tasks_editor_read on public.fkh_review_tasks;
create policy fkh_review_tasks_editor_read on public.fkh_review_tasks for select to authenticated
using (private.fkh_has_active_role(array['owner','content_admin','content_editor','content_reviewer']));

-- Relationships are pending until a reviewer verifies them. Public sees only verified graph edges.
drop policy if exists fkh_relationships_read on public.fkh_entity_relationships;
create policy fkh_relationships_read on public.fkh_entity_relationships for select to anon, authenticated
using ((verification_status='verified' and exists (select 1 from public.fkh_content_items i where i.id=source_item_id and i.status='published')
  and exists (select 1 from public.fkh_content_items i where i.id=target_item_id and i.status='published'))
  or private.fkh_has_active_role(array['owner','content_admin','content_editor','content_reviewer']));
drop policy if exists fkh_relationships_insert on public.fkh_entity_relationships;
create policy fkh_relationships_insert on public.fkh_entity_relationships for insert to authenticated
with check (created_by=auth.uid() and verification_status='pending' and private.fkh_has_active_role(array['owner','content_admin','content_editor']));

-- Community: public sees approved comments only; members can create pending comments.
drop policy if exists fkh_comments_read on public.fkh_community_comments;
create policy fkh_comments_read on public.fkh_community_comments for select to anon, authenticated
using (status='approved' or author_id=auth.uid() or private.fkh_has_active_role(array['owner','community_admin','moderator']));
drop policy if exists fkh_comments_insert on public.fkh_community_comments;
create policy fkh_comments_insert on public.fkh_community_comments for insert to authenticated
with check (author_id=auth.uid() and status='pending' and private.fkh_has_active_role(array['owner','community_admin','moderator','member']));
drop policy if exists fkh_comments_delete_own_pending on public.fkh_community_comments;
create policy fkh_comments_delete_own_pending on public.fkh_community_comments for delete to authenticated
using (author_id=auth.uid() and status='pending');

drop policy if exists fkh_reactions_read on public.fkh_community_reactions;
create policy fkh_reactions_read on public.fkh_community_reactions for select to anon, authenticated
using (exists (select 1 from public.fkh_community_comments c where c.id=comment_id and c.status='approved'));
drop policy if exists fkh_reactions_insert on public.fkh_community_reactions;
create policy fkh_reactions_insert on public.fkh_community_reactions for insert to authenticated
with check (user_id=auth.uid() and private.fkh_has_active_role(array['owner','community_admin','moderator','member']));
drop policy if exists fkh_reactions_delete on public.fkh_community_reactions;
create policy fkh_reactions_delete on public.fkh_community_reactions for delete to authenticated using (user_id=auth.uid());

drop policy if exists fkh_reports_insert on public.fkh_community_reports;
create policy fkh_reports_insert on public.fkh_community_reports for insert to authenticated
with check (reporter_id=auth.uid() and status='open' and private.fkh_has_active_role(array['owner','community_admin','moderator','member']));
drop policy if exists fkh_reports_read on public.fkh_community_reports;
create policy fkh_reports_read on public.fkh_community_reports for select to authenticated
using (reporter_id=auth.uid() or private.fkh_has_active_role(array['owner','community_admin','moderator']));
drop policy if exists fkh_moderation_read on public.fkh_moderation_actions;
create policy fkh_moderation_read on public.fkh_moderation_actions for select to authenticated
using (private.fkh_has_active_role(array['owner','community_admin','moderator']));

-- Analytics are written through the allowlisted RPC only; readers are administrators.
drop policy if exists fkh_analytics_admin_read on public.fkh_analytics_events;
create policy fkh_analytics_admin_read on public.fkh_analytics_events for select to authenticated
using (private.fkh_has_active_role(array['owner','content_admin']));

commit;
