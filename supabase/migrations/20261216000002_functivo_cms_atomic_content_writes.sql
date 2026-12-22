-- Functivo Knowledge Hub — Phase 02 atomic CMS content writes.
-- Apply only after the Phase 02 workflow migration on a backed-up Staging DB.
-- This migration keeps CMS opt-in and does not enable external services.

begin;

-- Create a content item, its required Arabic/English translations, and its
-- unverified source records in one PostgreSQL transaction. A failure in any
-- component rolls back the complete operation.
create or replace function public.fkh_cms_create_content_item(
  p_entity_type text,
  p_slug text,
  p_category text,
  p_metadata jsonb,
  p_translations jsonb,
  p_sources jsonb default '[]'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_content_id uuid;
  v_translation jsonb;
  v_source jsonb;
  v_locale text;
  v_translation_count integer;
  v_locale_count integer;
  v_sources jsonb := coalesce(p_sources, '[]'::jsonb);
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;

  if p_entity_type not in ('definition','device','company','brand','product','technology','article','category','software','driver','operating_system')
     or coalesce(p_slug,'') !~ '^[a-z0-9][a-z0-9-]{1,159}$'
     or char_length(btrim(coalesce(p_category,''))) not between 2 and 100
     or jsonb_typeof(coalesce(p_metadata,'{}'::jsonb)) <> 'object'
     or jsonb_typeof(p_translations) is distinct from 'array'
     or jsonb_typeof(v_sources) is distinct from 'array' then
    raise exception 'invalid_content_payload' using errcode = '22023';
  end if;
  if jsonb_array_length(p_translations) <> 2 or jsonb_array_length(v_sources) > 20 then
    raise exception 'invalid_content_payload' using errcode = '22023';
  end if;

  select count(*), count(distinct value->>'locale')
    into v_translation_count, v_locale_count
    from jsonb_array_elements(p_translations);
  if v_translation_count <> 2 or v_locale_count <> 2
     or not exists (select 1 from jsonb_array_elements(p_translations) t(value) where value->>'locale'='ar')
     or not exists (select 1 from jsonb_array_elements(p_translations) t(value) where value->>'locale'='en') then
    raise exception 'required_translations_missing_or_duplicate' using errcode = '22023';
  end if;

  for v_translation in select value from jsonb_array_elements(p_translations)
  loop
    v_locale := v_translation->>'locale';
    if v_locale not in ('ar','en')
       or char_length(btrim(coalesce(v_translation->>'title',''))) not between 2 and 180
       or char_length(btrim(coalesce(v_translation->>'summary',''))) not between 10 and 700
       or char_length(coalesce(v_translation->>'body','')) > 50000
       or char_length(coalesce(v_translation->>'seo_title','')) > 180
       or char_length(coalesce(v_translation->>'seo_description','')) > 320
       or (nullif(v_translation->>'slug','') is not null and (v_translation->>'slug') !~ '^[a-z0-9][a-z0-9-]{1,159}$') then
      raise exception 'invalid_content_translation' using errcode = '22023';
    end if;
  end loop;

  insert into public.fkh_content_items(entity_type,slug,category,metadata,author_id,status)
  values(p_entity_type,p_slug,btrim(p_category),coalesce(p_metadata,'{}'::jsonb),auth.uid(),'draft')
  returning id into v_content_id;

  for v_translation in select value from jsonb_array_elements(p_translations)
  loop
    v_locale := v_translation->>'locale';
    insert into public.fkh_content_translations(
      content_id,locale,slug,title,summary,body,seo_title,seo_description,created_by
    ) values (
      v_content_id,
      v_locale,
      coalesce(nullif(v_translation->>'slug',''),p_slug || '-' || v_locale),
      v_translation->>'title',
      v_translation->>'summary',
      coalesce(v_translation->>'body',''),
      nullif(v_translation->>'seo_title',''),
      nullif(v_translation->>'seo_description',''),
      auth.uid()
    );
  end loop;

  for v_source in select value from jsonb_array_elements(v_sources)
  loop
    if char_length(btrim(coalesce(v_source->>'title',''))) not between 2 and 220
       or coalesce(v_source->>'url','') !~ '^https://[^[:space:]]+$'
       or char_length(coalesce(v_source->>'publisher','')) > 160
       or char_length(coalesce(v_source->>'claim_supported','')) > 1200
       or char_length(coalesce(v_source->>'license','')) > 180
       or coalesce(v_source->>'source_type','reference') not in ('official','primary','independent','academic','reference','archive')
       or (nullif(v_source->>'publisher_url','') is not null and (v_source->>'publisher_url') !~ '^https://[^[:space:]]+$') then
      raise exception 'invalid_content_source' using errcode = '22023';
    end if;
    insert into public.fkh_content_sources(
      content_id,title,publisher,url,claim_supported,accessed_at,license,
      source_type,publisher_url,source_published_at,verification_status,created_by
    ) values (
      v_content_id,btrim(v_source->>'title'),coalesce(v_source->>'publisher',''),v_source->>'url',
      coalesce(v_source->>'claim_supported',''),coalesce(nullif(v_source->>'accessed_at','')::date,current_date),
      coalesce(v_source->>'license',''),coalesce(v_source->>'source_type','reference'),
      nullif(v_source->>'publisher_url',''),nullif(v_source->>'source_published_at','')::date,
      'unverified',auth.uid()
    );
  end loop;

  return jsonb_build_object(
    'id',v_content_id,'entity_type',p_entity_type,'slug',p_slug,
    'category',btrim(p_category),'metadata',coalesce(p_metadata,'{}'::jsonb),'status','draft'
  );
end;
$$;

-- Update an editable draft/rejected/needs-update item, its Arabic/English
-- translations, and any newly supplied sources atomically. Workflow status is
-- deliberately not an argument and cannot be changed by this procedure.
create or replace function public.fkh_cms_update_content_item(
  p_content_id uuid,
  p_slug text,
  p_category text,
  p_metadata jsonb,
  p_translations jsonb,
  p_sources jsonb default '[]'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_item public.fkh_content_items%rowtype;
  v_translation jsonb;
  v_source jsonb;
  v_locale text;
  v_translation_count integer;
  v_locale_count integer;
  v_sources jsonb := coalesce(p_sources, '[]'::jsonb);
  v_next_slug text;
begin
  if auth.uid() is null or not private.fkh_has_active_role(array['owner','content_admin','content_manager','content_editor']) then
    raise exception 'not_authorized' using errcode = '42501';
  end if;

  select * into v_item from public.fkh_content_items where id=p_content_id for update;
  if not found then raise exception 'content_item_not_found' using errcode = 'P0002'; end if;
  if v_item.status not in ('draft','rejected','needs_update') then
    raise exception 'content_state_not_editable' using errcode = '22023';
  end if;
  if v_item.author_id <> auth.uid()
     and not private.fkh_has_active_role(array['owner','content_admin','content_manager']) then
    raise exception 'content_not_editable_by_user' using errcode = '42501';
  end if;

  if (p_slug is not null and p_slug !~ '^[a-z0-9][a-z0-9-]{1,159}$')
     or (p_category is not null and char_length(btrim(p_category)) not between 2 and 100)
     or (p_metadata is not null and jsonb_typeof(p_metadata) <> 'object')
     or jsonb_typeof(p_translations) is distinct from 'array'
     or jsonb_typeof(v_sources) is distinct from 'array' then
    raise exception 'invalid_content_payload' using errcode = '22023';
  end if;
  if jsonb_array_length(p_translations) <> 2 or jsonb_array_length(v_sources) > 20 then
    raise exception 'invalid_content_payload' using errcode = '22023';
  end if;

  select count(*), count(distinct value->>'locale')
    into v_translation_count, v_locale_count
    from jsonb_array_elements(p_translations);
  if v_translation_count <> 2 or v_locale_count <> 2
     or not exists (select 1 from jsonb_array_elements(p_translations) t(value) where value->>'locale'='ar')
     or not exists (select 1 from jsonb_array_elements(p_translations) t(value) where value->>'locale'='en') then
    raise exception 'required_translations_missing_or_duplicate' using errcode = '22023';
  end if;

  v_next_slug := coalesce(p_slug,v_item.slug);
  update public.fkh_content_items
    set slug=coalesce(p_slug,slug),
        category=coalesce(nullif(btrim(p_category),''),category),
        metadata=coalesce(p_metadata,metadata),
        updated_by=auth.uid(),updated_at=now()
    where id=p_content_id;

  for v_translation in select value from jsonb_array_elements(p_translations)
  loop
    v_locale := v_translation->>'locale';
    if v_locale not in ('ar','en')
       or char_length(btrim(coalesce(v_translation->>'title',''))) not between 2 and 180
       or char_length(btrim(coalesce(v_translation->>'summary',''))) not between 10 and 700
       or char_length(coalesce(v_translation->>'body','')) > 50000
       or char_length(coalesce(v_translation->>'seo_title','')) > 180
       or char_length(coalesce(v_translation->>'seo_description','')) > 320
       or (nullif(v_translation->>'slug','') is not null and (v_translation->>'slug') !~ '^[a-z0-9][a-z0-9-]{1,159}$') then
      raise exception 'invalid_content_translation' using errcode = '22023';
    end if;
    insert into public.fkh_content_translations(
      content_id,locale,slug,title,summary,body,seo_title,seo_description,created_by
    ) values (
      p_content_id,v_locale,coalesce(nullif(v_translation->>'slug',''),v_next_slug || '-' || v_locale),
      v_translation->>'title',v_translation->>'summary',coalesce(v_translation->>'body',''),
      nullif(v_translation->>'seo_title',''),nullif(v_translation->>'seo_description',''),auth.uid()
    ) on conflict (content_id,locale) do update set
      slug=excluded.slug,title=excluded.title,summary=excluded.summary,body=excluded.body,
      seo_title=excluded.seo_title,seo_description=excluded.seo_description,updated_at=now();
  end loop;

  for v_source in select value from jsonb_array_elements(v_sources)
  loop
    if char_length(btrim(coalesce(v_source->>'title',''))) not between 2 and 220
       or coalesce(v_source->>'url','') !~ '^https://[^[:space:]]+$'
       or char_length(coalesce(v_source->>'publisher','')) > 160
       or char_length(coalesce(v_source->>'claim_supported','')) > 1200
       or char_length(coalesce(v_source->>'license','')) > 180
       or coalesce(v_source->>'source_type','reference') not in ('official','primary','independent','academic','reference','archive')
       or (nullif(v_source->>'publisher_url','') is not null and (v_source->>'publisher_url') !~ '^https://[^[:space:]]+$') then
      raise exception 'invalid_content_source' using errcode = '22023';
    end if;
    insert into public.fkh_content_sources(
      content_id,title,publisher,url,claim_supported,accessed_at,license,
      source_type,publisher_url,source_published_at,verification_status,created_by
    ) values (
      p_content_id,btrim(v_source->>'title'),coalesce(v_source->>'publisher',''),v_source->>'url',
      coalesce(v_source->>'claim_supported',''),coalesce(nullif(v_source->>'accessed_at','')::date,current_date),
      coalesce(v_source->>'license',''),coalesce(v_source->>'source_type','reference'),
      nullif(v_source->>'publisher_url',''),nullif(v_source->>'source_published_at','')::date,
      'unverified',auth.uid()
    );
  end loop;

  return jsonb_build_object('ok',true,'id',p_content_id,'saved',true,'status',v_item.status);
end;
$$;

revoke all on function public.fkh_cms_create_content_item(text,text,text,jsonb,jsonb,jsonb) from public,anon;
revoke all on function public.fkh_cms_update_content_item(uuid,text,text,jsonb,jsonb,jsonb) from public,anon;
grant execute on function public.fkh_cms_create_content_item(text,text,text,jsonb,jsonb,jsonb) to authenticated;
grant execute on function public.fkh_cms_update_content_item(uuid,text,text,jsonb,jsonb,jsonb) to authenticated;

commit;
