-- news_approval_20261223.sql
-- UNAPPLIED. Prepared 23 December 2026 for review. Do not run without Claude Code
-- review and Rodrigo's own yes. This pull request does not apply it.
--
-- Adds two public/private function pairs so an administrator can list news items
-- and publish or reject a draft. No existing table or row is modified.
--
-- Pattern matches public.admin_list_actions / private.admin_list_actions and
-- public.admin_set_extra_slots / private.admin_set_extra_slots:
--   LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
--   public wrapper checks private.is_admin()
--   private function calls private.admin_assert() first
--   every review that changes a row is logged with private.admin_log
--
-- Roll back with news_approval_20261223_rollback.sql.

create or replace function private.admin_list_news(
  p_status text default 'draft',
  p_limit integer default 50,
  p_offset integer default 0
)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_lim integer := greatest(1, least(200, coalesce(p_limit, 50)));
  v_off integer := greatest(0, coalesce(p_offset, 0));
  v_status text;
  v_draft integer;
  v_res jsonb;
begin
  perform private.admin_assert();

  v_status := nullif(btrim(coalesce(p_status, '')), '');
  if v_status is not null
     and v_status <> 'all'
     and v_status not in ('draft', 'published', 'rejected', 'archived') then
    raise exception 'bad_status' using errcode = '22023';
  end if;
  if v_status = 'all' then
    v_status := null;
  end if;

  select count(*)::integer
    into v_draft
    from public.news_items
   where status = 'draft';

  with m as (
    select n.id,
           n.headline,
           coalesce(n.source_name, s.name) as source_name,
           n.source_url,
           n.category,
           n.published_on,
           n.discovered_at,
           n.summary,
           n.image_url,
           n.status,
           n.verified_at,
           n.verified_by,
           n.updated_at,
           count(*) over () as total
      from public.news_items n
      left join public.news_sources s on s.key = n.source_key
     where v_status is null or n.status = v_status
     order by coalesce(n.published_on, n.discovered_at::date) desc,
              n.discovered_at desc,
              n.id desc
     limit v_lim offset v_off
  )
  select jsonb_build_object(
           'total', coalesce(max(m.total), 0),
           'draft_count', v_draft,
           'limit', v_lim,
           'offset', v_off,
           'rows', coalesce(
             jsonb_agg(
               jsonb_build_object(
                 'id', m.id,
                 'headline', m.headline,
                 'source_name', m.source_name,
                 'source_url', m.source_url,
                 'category', m.category,
                 'published_on', m.published_on,
                 'discovered_at', m.discovered_at,
                 'summary', m.summary,
                 'image_url', m.image_url,
                 'status', m.status,
                 'verified_at', m.verified_at,
                 'verified_by', m.verified_by,
                 'updated_at', m.updated_at
               )
               order by coalesce(m.published_on, m.discovered_at::date) desc,
                        m.discovered_at desc,
                        m.id desc
             ),
             '[]'::jsonb
           )
         )
    into v_res
    from m;

  return v_res;
end
$function$;

create or replace function public.admin_list_news(
  p_status text default 'draft',
  p_limit integer default 50,
  p_offset integer default 0
)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
begin
  if not private.is_admin() then raise exception 'admin_only' using errcode = '42501'; end if;
  return private.admin_list_news(p_status, p_limit, p_offset);
end
$function$;

create or replace function private.admin_review_news(
  p_id uuid,
  p_action text,
  p_category text default null
)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_target_status text;
  v_cat text;
  v_next_cat text;
  v_row public.news_items;
  v_updated public.news_items;
  v_before jsonb;
  v_after jsonb;
  v_draft integer;
begin
  perform private.admin_assert();

  if p_id is null or p_action is null or p_action not in ('publish', 'reject') then
    raise exception 'bad_action' using errcode = '22023';
  end if;
  v_target_status := case when p_action = 'publish' then 'published' else 'rejected' end;

  if p_action = 'publish' then
    v_cat := nullif(btrim(coalesce(p_category, '')), '');
    if v_cat is not null
       and v_cat not in ('new_release', 'upcoming_release', 'event', 'brand', 'collaboration', 'exclusive') then
      raise exception 'bad_category' using errcode = '22023';
    end if;
  end if;

  select *
    into v_row
    from public.news_items
   where id = p_id
     for update;
  if not found then
    raise exception 'news_not_found' using errcode = 'P0002';
  end if;

  if p_action = 'reject' then
    v_next_cat := v_row.category;
  else
    v_next_cat := coalesce(v_cat, v_row.category);
    if v_next_cat is null then
      raise exception 'category_required' using errcode = '22023';
    end if;
  end if;

  if v_row.status = v_target_status and v_row.category is not distinct from v_next_cat then
    select count(*)::integer
      into v_draft
      from public.news_items
     where status = 'draft';
    return jsonb_build_object(
      'changed', false,
      'item', to_jsonb(v_row),
      'draft_count', v_draft
    );
  end if;

  v_before := jsonb_build_object(
    'id', v_row.id,
    'headline', v_row.headline,
    'status', v_row.status,
    'category', v_row.category,
    'verified_at', v_row.verified_at,
    'verified_by', v_row.verified_by
  );

  update public.news_items
     set status = v_target_status,
         category = v_next_cat,
         verified_at = now(),
         verified_by = auth.uid(),
         updated_at = now()
   where id = p_id
   returning * into v_updated;

  v_after := jsonb_build_object(
    'id', v_updated.id,
    'headline', v_updated.headline,
    'status', v_updated.status,
    'category', v_updated.category,
    'verified_at', v_updated.verified_at,
    'verified_by', v_updated.verified_by
  );

  perform private.admin_log(null, 'news_' || p_action, v_before, v_after, left(v_row.headline, 200));

  select count(*)::integer
    into v_draft
    from public.news_items
   where status = 'draft';

  return jsonb_build_object(
    'changed', true,
    'item', to_jsonb(v_updated),
    'draft_count', v_draft
  );
end
$function$;

create or replace function public.admin_review_news(
  p_id uuid,
  p_action text,
  p_category text default null
)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
begin
  if not private.is_admin() then raise exception 'admin_only' using errcode = '42501'; end if;
  return private.admin_review_news(p_id, p_action, p_category);
end
$function$;

revoke all on function private.admin_list_news(text, integer, integer) from public, anon, authenticated, service_role;
revoke all on function private.admin_review_news(uuid, text, text) from public, anon, authenticated, service_role;
revoke all on function public.admin_list_news(text, integer, integer) from public, anon;
grant execute on function public.admin_list_news(text, integer, integer) to authenticated, service_role;
revoke all on function public.admin_review_news(uuid, text, text) from public, anon;
grant execute on function public.admin_review_news(uuid, text, text) to authenticated, service_role;
