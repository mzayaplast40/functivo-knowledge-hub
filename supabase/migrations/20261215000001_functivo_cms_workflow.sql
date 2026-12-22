-- Functivo Knowledge Hub — Phase 02 editorial CMS hardening.
-- Apply after 20261213000000 and 20261214000000, and after the role-extension
-- migration 20261215000000. This is a staging migration; do not apply to a live
-- database until backup, staging review and owner approval are complete.

begin;

-- ---------------------------------------------------------------------------
-- Workflow extensions: Needs Update, archive metadata and scheduled publish.
-- ---------------------------------------------------------------------------
alter table public.fkh_content_items
  drop constraint if exists fkh_content_items_status_check;

alter table public.fkh_content_items
  add constraint fkh_content_items_status_check
  check (status in ('draft','in_review','approved','published','needs_update','rejected','archived'));

alter table public.fkh_content_items
  add column if not exists scheduled_publish_at timestamptz,
  add column if not exists archived_at timestamptz,
  add column if not exists archive_note text not null default '';

alter table public.fkh_content_items
  drop constraint if exists fkh_content_schedule_state;
alter table public.fkh_content_items
  add constraint fkh_content_schedule_state
  check (scheduled_publish_at is null or status = 'approved');

alter table public.fkh_review_tasks
  add column if not exists assigned_by uuid references auth.users(id) on delete set null,
  add column if not exists assigned_at timestamptz;

create index if not exists fkh_content_scheduled_idx
  on public.fkh_content_items(scheduled_publish_at)
  where scheduled_publish_at is not null and status = 'approved';
create index if not exists fkh_review_assigned_idx
  on public.fkh_review_tasks(assigned_to, status, created_at asc);

-- ---------------------------------------------------------------------------
-- Source provenance fields and claim-level evidence links.
-- ---------------------------------------------------------------------------
alter table public.fkh_content_sources
  add column if not exists source_type text not null default 'reference'
    check (source_type in ('official','primary','independent','academic','reference','archive')),
  add column if not exists publisher_url text
    check (publisher_url is null or publisher_url ~ '^https://[^[:space:]]+$'),
  add column if not exists source_published_at date,
  add column if not exists verified_at timestamptz,
  add column if not exists verification_note text not null default ''
    check (char_length(verification_note) <= 2000);

create table if not exists public.fkh_content_claims (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.fkh_content_items(id) on delete cascade,
  field_key text not null check (char_length(btrim(field_key)) between 2 and 120),
  claim_text text not null check (char_length(btrim(claim_text)) between 2 and 4000),
  verification_status text not null default 'needs_review'
    check (verification_status in ('needs_review','supported','disputed','historical','unverified')),
  created_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
  verified_by uuid references auth.users(id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(content_id, field_key, claim_text)
);

create table if not exists public.fkh_claim_sources (
  claim_id uuid not null references public.fkh_content_claims(id) on delete cascade,
  source_id uuid not null references public.fkh_content_sources(id) on delete restrict,
  evidence_note text not null default '' check (char_length(evidence_note) <= 2000),
  created_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  primary key (claim_id, source_id)
);

create index if not exists fkh_claim_content_idx
  on public.fkh_content_claims(content_id, verification_status);
create index if not exists fkh_claim_sources_source_idx
  on public.fkh_claim_sources(source_id);

-- ---------------------------------------------------------------------------
-- Shared role semantics. Owner is Super Admin; content_admin is Administrator.
-- Content Manager owns editorial operations, not identity-provider settings.
-- ---------------------------------------------------------------------------
create or replace function public.fkh_cms_list_users(p_search text default '', p_limit integer default 50)
returns table (
  user_id uuid,
  display_name text,
  username text,
  account_status text,
  roles text[]
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  return query
    select p.id, p.display_name, p.username, p.account_status,
      coalesce(array_agg(r.role::text order by r.role::text) filter (where r.role is not null), array[]::text[])
    from public.fkh_user_profiles p
    left join public.fkh_user_roles r on r.user_id = p.id
    where coalesce(p_search,'') = ''
       or p.display_name ilike '%' || left(p_search,80) || '%'
       or coalesce(p.username,'') ilike '%' || left(p_search,80) || '%'
       or p.id::text = p_search
    group by p.id
    order by p.display_name asc
    limit greatest(1, least(coalesce(p_limit,50),100));
end;
$$;

create or replace function public.fkh_cms_list_reviewers(p_limit integer default 100)
returns table (user_id uuid, display_name text, username text)
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then
    raise exception 'not_authorized' using errcode='42501';
  end if;
  return query
    select p.id,p.display_name,p.username
    from public.fkh_user_profiles p
    join public.fkh_user_roles r on r.user_id=p.id
    where p.account_status='active' and r.role::text in ('owner','content_admin','content_manager','content_reviewer')
    group by p.id,p.display_name,p.username
    order by p.display_name asc
    limit greatest(1,least(coalesce(p_limit,100),200));
end;
$$;

create or replace function public.fkh_cms_set_user_role(p_user_id uuid, p_role text, p_granted boolean default true)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_role public.fkh_role;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if p_role is null or p_role not in ('content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer') then
    raise exception 'invalid_cms_role' using errcode = '22023';
  end if;
  if p_role = 'content_admin' and not private.fkh_has_active_role(array['owner']) then
    raise exception 'owner_required_for_admin_role' using errcode = '42501';
  end if;
  if p_user_id = auth.uid() and p_role = 'content_admin' and not p_granted then
    raise exception 'self_admin_revocation_requires_owner' using errcode = '42501';
  end if;
  if not exists (select 1 from public.fkh_user_profiles p where p.id=p_user_id and p.account_status='active') then
    raise exception 'active_user_not_found' using errcode = 'P0002';
  end if;
  v_role := p_role::public.fkh_role;
  if p_granted then
    insert into public.fkh_user_roles(user_id,role,granted_by)
    values (p_user_id,v_role,auth.uid())
    on conflict (user_id,role) do nothing;
  else
    delete from public.fkh_user_roles where user_id=p_user_id and role=v_role;
  end if;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),case when p_granted then 'cms.role.granted' else 'cms.role.revoked' end,
    'user',p_user_id::text,jsonb_build_object('role',p_role));
  return jsonb_build_object('ok',true,'user_id',p_user_id,'role',p_role,'granted',p_granted);
end;
$$;

create or replace function public.fkh_cms_audit_history(p_limit integer default 100, p_before timestamptz default null)
returns table (
  id bigint,
  actor_id uuid,
  actor_name text,
  action text,
  entity_type text,
  entity_id text,
  metadata jsonb,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  return query
    select a.id,a.actor_id,p.display_name,a.action,a.entity_type,a.entity_id,a.metadata,a.created_at
    from public.fkh_audit_log a
    left join public.fkh_user_profiles p on p.id=a.actor_id
    where p_before is null or a.created_at < p_before
    order by a.created_at desc,a.id desc
    limit greatest(1,least(coalesce(p_limit,100),250));
end;
$$;

-- ---------------------------------------------------------------------------
-- Editorial task ownership and lifecycle transitions.
-- ---------------------------------------------------------------------------
create or replace function public.fkh_assign_review_task(p_task_id uuid, p_reviewer_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if not exists (
    select 1 from public.fkh_user_profiles p
    join public.fkh_user_roles r on r.user_id=p.id
    where p.id=p_reviewer_id and p.account_status='active'
      and r.role::text in ('owner','content_admin','content_manager','content_reviewer')
  ) then raise exception 'active_reviewer_not_found' using errcode = 'P0002'; end if;
  update public.fkh_review_tasks
    set assigned_to=p_reviewer_id, assigned_by=auth.uid(), assigned_at=now()
    where id=p_task_id and status='open';
  if not found then raise exception 'open_review_task_not_found' using errcode = 'P0002'; end if;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'content.review_assigned','review_task',p_task_id::text,jsonb_build_object('reviewer_id',p_reviewer_id));
  return jsonb_build_object('ok',true,'task_id',p_task_id,'assigned_to',p_reviewer_id);
end;
$$;

create or replace function public.fkh_mark_content_needs_update(p_content_id uuid, p_note text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_reviewer']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if char_length(btrim(coalesce(p_note,''))) < 5 or char_length(p_note)>2000 then
    raise exception 'update_reason_required' using errcode = '22023';
  end if;
  select * into v_item from public.fkh_content_items where id=p_content_id for update;
  if not found or v_item.status not in ('published','approved') then
    raise exception 'content_not_eligible_for_update' using errcode = '22023';
  end if;
  update public.fkh_content_items
    set status='needs_update',scheduled_publish_at=null,updated_by=auth.uid()
    where id=p_content_id;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'content.needs_update','content',p_content_id::text,jsonb_build_object('note',left(p_note,2000)));
  return jsonb_build_object('ok',true,'status','needs_update');
end;
$$;

create or replace function public.fkh_archive_content(p_content_id uuid, p_note text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if char_length(btrim(coalesce(p_note,''))) < 5 or char_length(p_note)>2000 then
    raise exception 'archive_reason_required' using errcode = '22023';
  end if;
  select * into v_item from public.fkh_content_items where id=p_content_id for update;
  if not found or v_item.status='archived' then raise exception 'content_not_archivable' using errcode = '22023'; end if;
  update public.fkh_content_items
    set status='archived',scheduled_publish_at=null,archived_at=now(),archive_note=left(p_note,2000),updated_by=auth.uid()
    where id=p_content_id;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'content.archived','content',p_content_id::text,jsonb_build_object('note',left(p_note,2000),'previous_status',v_item.status));
  return jsonb_build_object('ok',true,'status','archived');
end;
$$;

create or replace function public.fkh_schedule_content(p_content_id uuid, p_publish_at timestamptz)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if p_publish_at is null or p_publish_at < now() + interval '5 minutes' or p_publish_at > now() + interval '90 days' then
    raise exception 'invalid_schedule_time' using errcode = '22023';
  end if;
  select * into v_item from public.fkh_content_items where id=p_content_id for update;
  if not found or v_item.status <> 'approved' then raise exception 'content_not_approved' using errcode = '22023'; end if;
  if not exists (select 1 from public.fkh_content_translations t where t.content_id=p_content_id and t.locale='ar' and t.title<>'' and t.summary<>'')
     or not exists (select 1 from public.fkh_content_translations t where t.content_id=p_content_id and t.locale='en' and t.title<>'' and t.summary<>'') then
    raise exception 'required_translations_missing' using errcode = '22023';
  end if;
  if not exists (select 1 from public.fkh_content_sources s where s.content_id=p_content_id and s.verification_status='verified') then
    raise exception 'verified_source_required' using errcode = '22023';
  end if;
  if exists (select 1 from public.fkh_content_media m where m.content_id=p_content_id and m.verification_status<>'verified') then
    raise exception 'unverified_media_requires_review' using errcode = '22023';
  end if;
  update public.fkh_content_items set scheduled_publish_at=p_publish_at,updated_by=auth.uid() where id=p_content_id;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'content.scheduled','content',p_content_id::text,jsonb_build_object('publish_at',p_publish_at));
  return jsonb_build_object('ok',true,'status','approved','scheduled_publish_at',p_publish_at);
end;
$$;

-- This RPC is callable only by the trusted service role. Configure an external
-- scheduler to invoke it after staging tests; no scheduler is enabled here.
create or replace function public.fkh_publish_due_content(p_limit integer default 25)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype; v_count integer := 0;
begin
  if coalesce(auth.role(),'') <> 'service_role' then
    raise exception 'service_role_required' using errcode = '42501';
  end if;
  for v_item in
    select * from public.fkh_content_items
    where status='approved' and scheduled_publish_at is not null and scheduled_publish_at <= now()
      and exists (select 1 from public.fkh_content_translations t where t.content_id=fkh_content_items.id and t.locale='ar' and t.title<>'' and t.summary<>'')
      and exists (select 1 from public.fkh_content_translations t where t.content_id=fkh_content_items.id and t.locale='en' and t.title<>'' and t.summary<>'')
      and exists (select 1 from public.fkh_content_sources s where s.content_id=fkh_content_items.id and s.verification_status='verified')
      and not exists (select 1 from public.fkh_content_media m where m.content_id=fkh_content_items.id and m.verification_status<>'verified')
    order by scheduled_publish_at asc
    for update skip locked
    limit greatest(1,least(coalesce(p_limit,25),100))
  loop
    update public.fkh_content_items set status='published',published_at=now(),scheduled_publish_at=null where id=v_item.id;
    insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
    values (null,'content.scheduled_published','content',v_item.id::text,jsonb_build_object('scheduled_for',v_item.scheduled_publish_at));
    v_count := v_count + 1;
  end loop;
  return v_count;
end;
$$;

-- Translator-specific write path. It cannot change record identity, category,
-- workflow status, sources, media or publication metadata.
create or replace function public.fkh_translate_content(
  p_content_id uuid, p_locale text, p_slug text, p_title text, p_summary text,
  p_body text default '', p_seo_title text default null, p_seo_description text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_translator']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if p_locale !~ '^[a-z]{2,3}(-[A-Z]{2})?$'
     or p_slug !~ '^[a-z0-9][a-z0-9-]{1,159}$'
     or char_length(btrim(coalesce(p_title,''))) not between 2 and 180
     or char_length(btrim(coalesce(p_summary,''))) not between 10 and 700
     or char_length(coalesce(p_body,'')) > 50000
     or char_length(coalesce(p_seo_title,'')) > 180
     or char_length(coalesce(p_seo_description,'')) > 320 then
    raise exception 'invalid_translation' using errcode = '22023';
  end if;
  select * into v_item from public.fkh_content_items where id=p_content_id for update;
  if not found or v_item.status='archived' then raise exception 'content_not_translatable' using errcode = '22023'; end if;
  insert into public.fkh_content_translations(content_id,locale,slug,title,summary,body,seo_title,seo_description,created_by)
  values (p_content_id,p_locale,p_slug,p_title,p_summary,coalesce(p_body,''),p_seo_title,p_seo_description,auth.uid())
  on conflict (content_id,locale) do update set
    slug=excluded.slug,title=excluded.title,summary=excluded.summary,body=excluded.body,
    seo_title=excluded.seo_title,seo_description=excluded.seo_description,updated_at=now();
  if v_item.status='published' then
    update public.fkh_content_items set status='needs_update',scheduled_publish_at=null,updated_by=auth.uid() where id=p_content_id;
    insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
    values (auth.uid(),'content.translation_changed_after_publish','content',p_content_id::text,jsonb_build_object('locale',p_locale,'new_status','needs_update'));
  else
    insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
    values (auth.uid(),'content.translation_saved','content',p_content_id::text,jsonb_build_object('locale',p_locale));
  end if;
  return jsonb_build_object('ok',true,'content_id',p_content_id,'locale',p_locale,'status',case when v_item.status='published' then 'needs_update' else v_item.status end);
end;
$$;

-- Field-level source evidence: a claim cannot be marked supported without at
-- least one source link whose source has passed editorial verification.
create or replace function public.fkh_verify_content_claim(p_claim_id uuid, p_verified boolean default true, p_note text default '')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_status text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_reviewer']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if p_verified and not exists (
    select 1 from public.fkh_claim_sources cs join public.fkh_content_sources s on s.id=cs.source_id
    where cs.claim_id=p_claim_id and s.verification_status='verified'
  ) then raise exception 'verified_claim_source_required' using errcode = '22023'; end if;
  v_status := case when p_verified then 'supported' else 'disputed' end;
  update public.fkh_content_claims set verification_status=v_status,verified_by=auth.uid(),verified_at=now(),updated_at=now()
  where id=p_claim_id;
  if not found then raise exception 'claim_not_found' using errcode = 'P0002'; end if;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'content.claim_verification','content_claim',p_claim_id::text,jsonb_build_object('status',v_status,'note',left(p_note,2000)));
  return jsonb_build_object('ok',true,'status',v_status);
end;
$$;

-- ---------------------------------------------------------------------------
-- Extend existing editorial RPC role sets and Needs Update re-submission.
-- ---------------------------------------------------------------------------
create or replace function public.fkh_add_content_claim(
  p_content_id uuid, p_field_key text, p_claim_text text, p_source_ids uuid[]
)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_claim_id uuid; v_source_count integer;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']) then
    raise exception 'not_authorized' using errcode='42501';
  end if;
  if char_length(btrim(coalesce(p_field_key,''))) not between 2 and 120
     or char_length(btrim(coalesce(p_claim_text,''))) not between 2 and 4000
     or coalesce(cardinality(p_source_ids),0) < 1 or cardinality(p_source_ids) > 10 then
    raise exception 'invalid_claim_or_sources' using errcode='22023';
  end if;
  select count(distinct s.id) into v_source_count
  from public.fkh_content_sources s
  where s.content_id=p_content_id and s.id=any(p_source_ids);
  if v_source_count <> cardinality(p_source_ids) then
    raise exception 'claim_sources_must_belong_to_content' using errcode='22023';
  end if;
  insert into public.fkh_content_claims(content_id,field_key,claim_text,created_by)
  values(p_content_id,btrim(p_field_key),btrim(p_claim_text),auth.uid())
  on conflict(content_id,field_key,claim_text) do update set updated_at=now()
  returning id into v_claim_id;
  insert into public.fkh_claim_sources(claim_id,source_id,evidence_note,created_by)
  select v_claim_id,s.id,'',auth.uid() from public.fkh_content_sources s
  where s.content_id=p_content_id and s.id=any(p_source_ids)
  on conflict(claim_id,source_id) do nothing;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values(auth.uid(),'content.claim_added','content_claim',v_claim_id::text,jsonb_build_object('content_id',p_content_id,'sources',v_source_count));
  return jsonb_build_object('ok',true,'claim_id',v_claim_id,'sources',v_source_count,'verification_status','needs_review');
end;
$$;

create or replace function public.fkh_submit_content(p_content_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  select * into v_item from public.fkh_content_items where id=p_content_id for update;
  if not found or (v_item.author_id<>auth.uid() and not private.fkh_has_active_role(array['owner','content_admin','content_manager'])) then
    raise exception 'content_not_found_or_not_editable' using errcode = '42501';
  end if;
  if v_item.status not in ('draft','rejected','needs_update') then raise exception 'invalid_content_state' using errcode = '22023'; end if;
  update public.fkh_content_items set status='in_review',scheduled_publish_at=null,updated_by=auth.uid() where id=p_content_id;
  insert into public.fkh_review_tasks(content_id,submitted_by) values (p_content_id,auth.uid());
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'content.submitted','content',p_content_id::text,jsonb_build_object('previous_status',v_item.status));
  return jsonb_build_object('ok',true,'status','in_review');
end;
$$;

create or replace function public.fkh_review_content(p_content_id uuid, p_decision text, p_note text default '')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare v_item public.fkh_content_items%rowtype; v_status text; v_task public.fkh_review_tasks%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_reviewer']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;
  if p_decision not in ('approve','reject') or char_length(coalesce(p_note,''))>2000 then raise exception 'invalid_review_decision' using errcode = '22023'; end if;
  select * into v_item from public.fkh_content_items where id=p_content_id for update;
  if not found or v_item.status<>'in_review' then raise exception 'content_not_in_review' using errcode = '22023'; end if;
  if v_item.author_id=auth.uid() and not private.fkh_has_active_role(array['owner','content_admin']) then raise exception 'self_review_not_allowed' using errcode = '42501'; end if;
  select * into v_task from public.fkh_review_tasks where content_id=p_content_id and status='open' order by created_at desc limit 1 for update;
  if found and v_task.assigned_to is not null and v_task.assigned_to<>auth.uid()
     and not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then
    raise exception 'review_task_assigned_to_another_reviewer' using errcode = '42501';
  end if;
  v_status := case when p_decision='approve' then 'approved' else 'rejected' end;
  update public.fkh_content_items set status=v_status,reviewed_by=auth.uid(),updated_by=auth.uid() where id=p_content_id;
  update public.fkh_review_tasks set status=v_status,decision_note=left(coalesce(p_note,''),2000),resolved_at=now()
   where id=v_task.id;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'content.reviewed','content',p_content_id::text,jsonb_build_object('decision',v_status,'note',left(coalesce(p_note,''),2000)));
  return jsonb_build_object('ok',true,'status',v_status);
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
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then raise exception 'not_authorized' using errcode = '42501'; end if;
  select * into v_item from public.fkh_content_items where id=p_content_id for update;
  if not found or v_item.status<>'approved' then raise exception 'content_not_approved' using errcode = '22023'; end if;
  if not exists (select 1 from public.fkh_content_translations t where t.content_id=p_content_id and t.locale='ar' and t.title<>'' and t.summary<>'')
     or not exists (select 1 from public.fkh_content_translations t where t.content_id=p_content_id and t.locale='en' and t.title<>'' and t.summary<>'') then raise exception 'required_translations_missing' using errcode = '22023'; end if;
  if not exists (select 1 from public.fkh_content_sources s where s.content_id=p_content_id and s.verification_status='verified') then raise exception 'verified_source_required' using errcode = '22023'; end if;
  if exists (select 1 from public.fkh_content_media m where m.content_id=p_content_id and m.verification_status<>'verified') then raise exception 'unverified_media_requires_review' using errcode = '22023'; end if;
  update public.fkh_content_items set status='published',published_at=now(),scheduled_publish_at=null,archived_at=null,archive_note='',updated_by=auth.uid() where id=p_content_id;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'content.published','content',p_content_id::text,'{}'::jsonb);
  return jsonb_build_object('ok',true,'status','published');
end;
$$;

-- Add explicit audit coverage for direct editorial writes that are permitted by
-- RLS. Workflow state transitions already write their own detailed audit rows.
create or replace function public.fkh_audit_content_mutation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare v_action text; v_entity_type text; v_entity_id text; v_metadata jsonb;
begin
  v_entity_type := tg_table_name;
  if tg_table_name='fkh_content_items' then
    v_entity_id := coalesce(new.id,old.id)::text;
    if tg_op='INSERT' then v_action:='content.created'; v_metadata:=jsonb_build_object('status',new.status,'entity_type',new.entity_type);
    elsif tg_op='UPDATE' and new.status is distinct from old.status then return new;
    elsif tg_op='UPDATE' then v_action:='content.updated'; v_metadata:=jsonb_build_object('changed','identity_or_metadata');
    else v_action:='content.deleted'; v_metadata:='{}'::jsonb; end if;
  elsif tg_table_name='fkh_content_translations' then
    v_entity_id:=coalesce(new.content_id,old.content_id)::text;
    if tg_op='INSERT' then v_action:='content.translation_created'; v_metadata:=jsonb_build_object('locale',new.locale);
    elsif tg_op='UPDATE' then v_action:='content.translation_updated'; v_metadata:=jsonb_build_object('locale',new.locale);
    else v_action:='content.translation_deleted'; v_metadata:=jsonb_build_object('locale',old.locale); end if;
  elsif tg_table_name='fkh_content_sources' then
    v_entity_id:=coalesce(new.id,old.id)::text;
    if tg_op='INSERT' then v_action:='content.source_added'; v_metadata:=jsonb_build_object('content_id',new.content_id);
    elsif tg_op='UPDATE' and new.verification_status is distinct from old.verification_status then return new;
    elsif tg_op='UPDATE' then v_action:='content.source_updated'; v_metadata:=jsonb_build_object('content_id',new.content_id);
    else v_action:='content.source_removed'; v_metadata:=jsonb_build_object('content_id',old.content_id); end if;
  elsif tg_table_name='fkh_content_media' then
    v_entity_id:=coalesce(new.id,old.id)::text;
    if tg_op='INSERT' then v_action:='content.media_added'; v_metadata:=jsonb_build_object('content_id',new.content_id,'role',new.media_role);
    elsif tg_op='UPDATE' and new.verification_status is distinct from old.verification_status then return new;
    elsif tg_op='UPDATE' then v_action:='content.media_updated'; v_metadata:=jsonb_build_object('content_id',new.content_id,'role',new.media_role);
    else v_action:='content.media_removed'; v_metadata:=jsonb_build_object('content_id',old.content_id); end if;
  else
    if tg_op='DELETE' then return old; else return new; end if;
  end if;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),v_action,v_entity_type,v_entity_id,coalesce(v_metadata,'{}'::jsonb));
  if tg_op='DELETE' then return old; else return new; end if;
end;
$$;

revoke all on function public.fkh_audit_content_mutation() from public,anon,authenticated;
drop trigger if exists fkh_audit_content_items on public.fkh_content_items;
create trigger fkh_audit_content_items after insert or update or delete on public.fkh_content_items
for each row execute function public.fkh_audit_content_mutation();
drop trigger if exists fkh_audit_content_translations on public.fkh_content_translations;
create trigger fkh_audit_content_translations after insert or update or delete on public.fkh_content_translations
for each row execute function public.fkh_audit_content_mutation();
drop trigger if exists fkh_audit_content_sources on public.fkh_content_sources;
create trigger fkh_audit_content_sources after insert or update or delete on public.fkh_content_sources
for each row execute function public.fkh_audit_content_mutation();
drop trigger if exists fkh_audit_content_media on public.fkh_content_media;
create trigger fkh_audit_content_media after insert or update or delete on public.fkh_content_media
for each row execute function public.fkh_audit_content_mutation();

create or replace function public.fkh_audit_claim_mutation()
returns trigger language plpgsql security definer set search_path = '' as $$
declare v_entity_id text;
begin
  -- Claim verification has its own detailed audit row; avoid a duplicate
  -- generic update event for the same decision.
  if tg_op='UPDATE' then return new; end if;
  if tg_table_name='fkh_content_claims' then
    if tg_op='DELETE' then v_entity_id:=old.id::text; else v_entity_id:=new.id::text; end if;
  else
    if tg_op='DELETE' then v_entity_id:=old.claim_id::text || ':' || old.source_id::text;
    else v_entity_id:=new.claim_id::text || ':' || new.source_id::text; end if;
  end if;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata)
  values(auth.uid(),case
      when tg_op='DELETE' then case when tg_table_name='fkh_content_claims' then 'content.claim_removed' else 'content.claim_source_removed' end
      when tg_op='UPDATE' then 'content.claim_updated'
      else case when tg_table_name='fkh_content_claims' then 'content.claim_added' else 'content.claim_source_added' end
    end,tg_table_name,v_entity_id,'{}'::jsonb);
  if tg_op='DELETE' then return old; else return new; end if;
end;
$$;
revoke all on function public.fkh_audit_claim_mutation() from public,anon,authenticated;
drop trigger if exists fkh_audit_content_claims on public.fkh_content_claims;
create trigger fkh_audit_content_claims after insert or update or delete on public.fkh_content_claims
for each row execute function public.fkh_audit_claim_mutation();
drop trigger if exists fkh_audit_claim_sources on public.fkh_claim_sources;
create trigger fkh_audit_claim_sources after insert or update or delete on public.fkh_claim_sources
for each row execute function public.fkh_audit_claim_mutation();

-- Additional append-only claim evidence permissions and row-level security.
alter table public.fkh_content_claims enable row level security;
alter table public.fkh_claim_sources enable row level security;
revoke all on public.fkh_content_claims, public.fkh_claim_sources from anon,authenticated;
grant select on public.fkh_content_claims, public.fkh_claim_sources to authenticated;
drop policy if exists fkh_claims_editor_read on public.fkh_content_claims;
create policy fkh_claims_editor_read on public.fkh_content_claims for select to authenticated
  using (private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer']));
drop policy if exists fkh_claims_editor_insert on public.fkh_content_claims;
-- Claims and their evidence links are inserted atomically through the
-- security-definer fkh_add_content_claim RPC, which checks content ownership.
drop policy if exists fkh_claim_sources_editor_read on public.fkh_claim_sources;
create policy fkh_claim_sources_editor_read on public.fkh_claim_sources for select to authenticated
  using (private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer']));
drop policy if exists fkh_claim_sources_editor_insert on public.fkh_claim_sources;

-- Align auxiliary-table reads with the CMS reader role set. The item detail
-- route fetches these tables together; omitting a legitimate reader role from
-- one policy would make the complete editor/translator/viewer detail request fail.
drop policy if exists fkh_sources_read on public.fkh_content_sources;
create policy fkh_sources_read on public.fkh_content_sources for select to anon,authenticated
  using ((verification_status='verified' and exists (select 1 from public.fkh_content_items i where i.id=content_id and i.status='published'))
    or private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer']));
drop policy if exists fkh_media_read on public.fkh_content_media;
create policy fkh_media_read on public.fkh_content_media for select to anon,authenticated
  using ((verification_status='verified' and exists (select 1 from public.fkh_content_items i where i.id=content_id and i.status='published'))
    or private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer']));
drop policy if exists fkh_revisions_editor_read on public.fkh_content_revisions;
create policy fkh_revisions_editor_read on public.fkh_content_revisions for select to authenticated
  using (private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer']));
drop policy if exists fkh_review_tasks_editor_read on public.fkh_review_tasks;
create policy fkh_review_tasks_editor_read on public.fkh_review_tasks for select to authenticated
  using (private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor','content_reviewer']));
drop policy if exists fkh_relationships_read on public.fkh_entity_relationships;
create policy fkh_relationships_read on public.fkh_entity_relationships for select to anon,authenticated
  using ((verification_status='verified' and exists (select 1 from public.fkh_content_items i where i.id=source_item_id and i.status='published')
    and exists (select 1 from public.fkh_content_items i where i.id=target_item_id and i.status='published'))
    or private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer']));
drop policy if exists fkh_relationships_insert on public.fkh_entity_relationships;
create policy fkh_relationships_insert on public.fkh_entity_relationships for insert to authenticated
  with check (created_by=auth.uid() and verification_status='pending' and private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']));

-- Role policy updates. Translator writes are available only through the
-- constrained fkh_translate_content RPC, never through general item PATCH.
drop policy if exists fkh_content_public_read on public.fkh_content_items;
create policy fkh_content_public_read on public.fkh_content_items for select to anon,authenticated
  using (status='published' or (auth.uid() is not null and private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer'])));
drop policy if exists fkh_content_editor_insert on public.fkh_content_items;
create policy fkh_content_editor_insert on public.fkh_content_items for insert to authenticated
  with check (author_id=auth.uid() and status='draft' and private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']));
drop policy if exists fkh_content_editor_update on public.fkh_content_items;
create policy fkh_content_editor_update on public.fkh_content_items for update to authenticated
  using (status in ('draft','rejected','needs_update') and (author_id=auth.uid() or private.fkh_has_active_role(array['owner','content_admin','content_manager'])))
  with check (status in ('draft','rejected','needs_update') and private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']));

drop policy if exists fkh_translations_read on public.fkh_content_translations;
create policy fkh_translations_read on public.fkh_content_translations for select to anon,authenticated
  using (exists (select 1 from public.fkh_content_items i where i.id=content_id and (i.status='published' or private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer']))));
drop policy if exists fkh_translations_insert on public.fkh_content_translations;
create policy fkh_translations_insert on public.fkh_content_translations for insert to authenticated
  with check (created_by=auth.uid() and exists (select 1 from public.fkh_content_items i where i.id=content_id and (i.author_id=auth.uid() or private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']))));
drop policy if exists fkh_translations_update on public.fkh_content_translations;
create policy fkh_translations_update on public.fkh_content_translations for update to authenticated
  using (exists (select 1 from public.fkh_content_items i where i.id=content_id and i.status in ('draft','rejected','needs_update') and (i.author_id=auth.uid() or private.fkh_has_active_role(array['owner','content_admin','content_manager']))))
  with check (exists (select 1 from public.fkh_content_items i where i.id=content_id and private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor'])));


-- Re-declare verification/restore RPCs with the Content Manager role included.
create or replace function public.fkh_verify_source(p_source_id uuid, p_verified boolean default true)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_status text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_reviewer']) then raise exception 'not_authorized' using errcode='42501'; end if;
  v_status:=case when p_verified then 'verified' else 'disputed' end;
  update public.fkh_content_sources set verification_status=v_status,verified_by=auth.uid(),verified_at=case when p_verified then now() else null end where id=p_source_id;
  if not found then raise exception 'source_not_found' using errcode='P0002'; end if;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata) values(auth.uid(),'content.source_verification','content_source',p_source_id::text,jsonb_build_object('status',v_status));
  return jsonb_build_object('ok',true,'status',v_status);
end;
$$;

create or replace function public.fkh_verify_media(p_media_id uuid, p_verified boolean default true)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_status text; v_media public.fkh_content_media%rowtype;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_reviewer']) then raise exception 'not_authorized' using errcode='42501'; end if;
  select * into v_media from public.fkh_content_media where id=p_media_id for update;
  if not found then raise exception 'media_not_found' using errcode='P0002'; end if;
  if p_verified and (v_media.license_name='' or v_media.source_url is null or v_media.alt_text='{}'::jsonb) then raise exception 'media_rights_and_alt_required' using errcode='22023'; end if;
  v_status:=case when p_verified then 'verified' else 'rejected' end;
  update public.fkh_content_media set verification_status=v_status,verified_by=auth.uid() where id=p_media_id;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata) values(auth.uid(),'content.media_verification','content_media',p_media_id::text,jsonb_build_object('status',v_status));
  return jsonb_build_object('ok',true,'status',v_status);
end;
$$;

create or replace function public.fkh_verify_relationship(p_relationship_id uuid, p_verified boolean default true)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_status text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_reviewer']) then raise exception 'not_authorized' using errcode='42501'; end if;
  v_status:=case when p_verified then 'verified' else 'rejected' end;
  update public.fkh_entity_relationships set verification_status=v_status,verified_by=auth.uid() where id=p_relationship_id;
  if not found then raise exception 'relationship_not_found' using errcode='P0002'; end if;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata) values(auth.uid(),'knowledge_graph.relationship_verification','entity_relationship',p_relationship_id::text,jsonb_build_object('status',v_status));
  return jsonb_build_object('ok',true,'status',v_status);
end;
$$;

create or replace function public.fkh_restore_content_revision(p_revision_id bigint)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_revision public.fkh_content_revisions%rowtype; v_content public.fkh_content_items%rowtype; v_locale text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']) then raise exception 'not_authorized' using errcode='42501'; end if;
  select * into v_revision from public.fkh_content_revisions where id=p_revision_id for update;
  if not found then raise exception 'revision_not_found' using errcode='P0002'; end if;
  select * into v_content from public.fkh_content_items where id=v_revision.content_id for update;
  if not found or (v_content.author_id<>auth.uid() and not private.fkh_has_active_role(array['owner','content_admin','content_manager'])) then raise exception 'content_not_editable' using errcode='42501'; end if;
  if v_content.status not in ('draft','rejected','needs_update') and not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then raise exception 'published_content_restore_requires_admin' using errcode='42501'; end if;
  if v_revision.revision_kind='item' then
    update public.fkh_content_items set slug=v_revision.revision_data->>'slug',category=coalesce(v_revision.revision_data->>'category','general'),metadata=coalesce(v_revision.revision_data->'metadata','{}'::jsonb),updated_by=auth.uid(),updated_at=now() where id=v_revision.content_id;
  elsif v_revision.revision_kind='translation' then
    v_locale:=v_revision.revision_data->>'locale';
    if v_locale is null then raise exception 'revision_locale_missing' using errcode='22023'; end if;
    update public.fkh_content_translations set slug=v_revision.revision_data->>'slug',title=v_revision.revision_data->>'title',summary=v_revision.revision_data->>'summary',body=coalesce(v_revision.revision_data->>'body',''),seo_title=v_revision.revision_data->>'seo_title',seo_description=v_revision.revision_data->>'seo_description',updated_at=now() where content_id=v_revision.content_id and locale=v_locale;
    if not found then insert into public.fkh_content_translations(content_id,locale,slug,title,summary,body,seo_title,seo_description,created_by) values(v_revision.content_id,v_locale,v_revision.revision_data->>'slug',v_revision.revision_data->>'title',v_revision.revision_data->>'summary',coalesce(v_revision.revision_data->>'body',''),v_revision.revision_data->>'seo_title',v_revision.revision_data->>'seo_description',auth.uid()); end if;
  else raise exception 'unsupported_revision_kind' using errcode='22023'; end if;
  insert into public.fkh_audit_log(actor_id,action,entity_type,entity_id,metadata) values(auth.uid(),'content.revision_restored','content',v_revision.content_id::text,jsonb_build_object('revision_id',p_revision_id,'kind',v_revision.revision_kind));
  return jsonb_build_object('ok',true,'content_id',v_revision.content_id,'revision_id',p_revision_id,'kind',v_revision.revision_kind);
end;
$$;

-- Transactional draft-only bundle import. A malformed row aborts the whole import.
create or replace function public.fkh_import_content_bundle(p_items jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_item jsonb; v_translation record; v_source jsonb; v_media jsonb;
  v_content_id uuid; v_entity_type text; v_slug text; v_category text;
  v_ids uuid[] := array[]::uuid[]; v_count integer := 0; v_translations jsonb;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then raise exception 'not_authorized' using errcode='42501'; end if;
  if jsonb_typeof(p_items)<>'array' or jsonb_array_length(p_items)<1 or jsonb_array_length(p_items)>50 then raise exception 'invalid_import_bundle' using errcode='22023'; end if;
  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_entity_type:=v_item->>'entityType'; v_slug:=v_item->>'slug'; v_category:=coalesce(v_item->>'category','general'); v_translations:=v_item->'translations';
    if v_entity_type not in ('definition','device','company','brand','product','technology','article','category','software','driver','operating_system') or v_slug !~ '^[a-z0-9][a-z0-9-]{1,159}$' or char_length(v_category) not between 2 and 100 or jsonb_typeof(v_translations)<>'object' or not (v_translations ? 'ar' and v_translations ? 'en') then raise exception 'invalid_import_item' using errcode='22023'; end if;
    insert into public.fkh_content_items(entity_type,slug,category,metadata,author_id,status) values(v_entity_type,v_slug,v_category,case when jsonb_typeof(v_item->'metadata')='object' then v_item->'metadata' else '{}'::jsonb end,auth.uid(),'draft') returning id into v_content_id;
    for v_translation in select key,value from jsonb_each(v_translations)
    loop
      if v_translation.key !~ '^[a-z]{2,3}(-[A-Z]{2})?$' or char_length(btrim(coalesce(v_translation.value->>'title',''))) not between 2 and 180 or char_length(btrim(coalesce(v_translation.value->>'summary',''))) not between 10 and 700 or char_length(coalesce(v_translation.value->>'body',''))>50000 then raise exception 'invalid_import_translation' using errcode='22023'; end if;
      insert into public.fkh_content_translations(content_id,locale,slug,title,summary,body,seo_title,seo_description,created_by) values(v_content_id,v_translation.key,coalesce(nullif(v_translation.value->>'slug',''),v_slug||'-'||v_translation.key),v_translation.value->>'title',v_translation.value->>'summary',coalesce(v_translation.value->>'body',''),v_translation.value->>'seoTitle',v_translation.value->>'seoDescription',auth.uid());
    end loop;
    for v_source in select value from jsonb_array_elements(coalesce(v_item->'sources','[]'::jsonb))
    loop
      if char_length(btrim(coalesce(v_source->>'title',''))) not between 2 and 220 or coalesce(v_source->>'url','') !~ '^https://[^[:space:]]+$' then raise exception 'invalid_import_source' using errcode='22023'; end if;
      insert into public.fkh_content_sources(content_id,title,publisher,url,claim_supported,accessed_at,license,source_type,publisher_url,source_published_at,verification_status,created_by) values(v_content_id,v_source->>'title',left(coalesce(v_source->>'publisher',''),160),v_source->>'url',left(coalesce(v_source->>'claimSupported',''),1200),coalesce(nullif(v_source->>'accessedAt','')::date,current_date),left(coalesce(v_source->>'license',''),180),case when v_source->>'sourceType' in ('official','primary','independent','academic','reference','archive') then v_source->>'sourceType' else 'reference' end,case when coalesce(v_source->>'publisherUrl','') ~ '^https://[^[:space:]]+$' then v_source->>'publisherUrl' else null end,nullif(v_source->>'sourcePublishedAt','')::date,'unverified',auth.uid());
    end loop;
    for v_media in select value from jsonb_array_elements(coalesce(v_item->'media','[]'::jsonb))
    loop
      if coalesce(v_media->>'mediaUrl','') !~ '^(https://[^[:space:]]+|/assets/[A-Za-z0-9_./-]+)$' or coalesce(v_media->>'mediaRole','illustration') not in ('cover','gallery','illustration','logo','diagram') then raise exception 'invalid_import_media' using errcode='22023'; end if;
      insert into public.fkh_content_media(content_id,media_url,source_url,media_role,alt_text,license_name,license_url,attribution,verification_status,created_by) values(v_content_id,v_media->>'mediaUrl',case when coalesce(v_media->>'sourceUrl','') ~ '^https://[^[:space:]]+$' then v_media->>'sourceUrl' else null end,coalesce(v_media->>'mediaRole','illustration'),coalesce(v_media->'altText','{}'::jsonb),left(coalesce(v_media->>'licenseName',''),180),case when coalesce(v_media->>'licenseUrl','') ~ '^https://[^[:space:]]+$' then v_media->>'licenseUrl' else null end,left(coalesce(v_media->>'attribution',''),500),'unverified',auth.uid());
    end loop;
    v_ids:=array_append(v_ids,v_content_id); v_count:=v_count+1;
  end loop;
  insert into public.fkh_audit_log(actor_id,action,entity_type,metadata) values(auth.uid(),'cms.bundle_imported','content_bundle',jsonb_build_object('count',v_count,'content_ids',to_jsonb(v_ids)));
  return jsonb_build_object('ok',true,'imported',v_count,'content_ids',to_jsonb(v_ids),'status','draft');
end;
$$;

-- The source API now records provenance columns added by this migration.
-- Replace the old column-level INSERT grant so PostgREST can write these fields.
revoke insert (content_id,title,publisher,url,claim_supported,accessed_at,license)
  on public.fkh_content_sources from authenticated;
grant insert (content_id,title,publisher,url,claim_supported,accessed_at,license,source_type,publisher_url,source_published_at)
  on public.fkh_content_sources to authenticated;

-- Extend insert/read policies for content managers and read-only roles.
drop policy if exists fkh_sources_insert on public.fkh_content_sources;
create policy fkh_sources_insert on public.fkh_content_sources for insert to authenticated
  with check (created_by=auth.uid() and private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']));
drop policy if exists fkh_media_insert on public.fkh_content_media;
create policy fkh_media_insert on public.fkh_content_media for insert to authenticated
  with check (created_by=auth.uid() and verification_status in ('unverified','needs_review') and private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']));

-- Grant RPC access only after all security predicates are in place.
revoke all on function public.fkh_cms_list_users(text,integer) from public,anon;
revoke all on function public.fkh_cms_set_user_role(uuid,text,boolean) from public,anon;
revoke all on function public.fkh_cms_list_reviewers(integer) from public,anon;
revoke all on function public.fkh_cms_audit_history(integer,timestamptz) from public,anon;
revoke all on function public.fkh_assign_review_task(uuid,uuid) from public,anon;
revoke all on function public.fkh_mark_content_needs_update(uuid,text) from public,anon;
revoke all on function public.fkh_archive_content(uuid,text) from public,anon;
revoke all on function public.fkh_schedule_content(uuid,timestamptz) from public,anon;
revoke all on function public.fkh_publish_due_content(integer) from public,anon,authenticated;
revoke all on function public.fkh_translate_content(uuid,text,text,text,text,text,text,text) from public,anon;
revoke all on function public.fkh_verify_content_claim(uuid,boolean,text) from public,anon;
revoke all on function public.fkh_add_content_claim(uuid,text,text,uuid[]) from public,anon;
revoke all on function public.fkh_import_content_bundle(jsonb) from public,anon;

grant execute on function public.fkh_cms_list_users(text,integer) to authenticated;
grant execute on function public.fkh_cms_set_user_role(uuid,text,boolean) to authenticated;
grant execute on function public.fkh_cms_list_reviewers(integer) to authenticated;
grant execute on function public.fkh_cms_audit_history(integer,timestamptz) to authenticated;
grant execute on function public.fkh_assign_review_task(uuid,uuid) to authenticated;
grant execute on function public.fkh_mark_content_needs_update(uuid,text) to authenticated;
grant execute on function public.fkh_archive_content(uuid,text) to authenticated;
grant execute on function public.fkh_schedule_content(uuid,timestamptz) to authenticated;
grant execute on function public.fkh_publish_due_content(integer) to service_role;
grant execute on function public.fkh_translate_content(uuid,text,text,text,text,text,text,text) to authenticated;
grant execute on function public.fkh_verify_content_claim(uuid,boolean,text) to authenticated;
grant execute on function public.fkh_add_content_claim(uuid,text,text,uuid[]) to authenticated;
grant execute on function public.fkh_import_content_bundle(jsonb) to authenticated;

commit;
