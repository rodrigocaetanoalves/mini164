-- find_collectors: full search needs 2 letters or more (Rodrigo: "Yes, change it", 26 Dec 2026).
CREATE OR REPLACE FUNCTION public.find_collectors(q text DEFAULT NULL::text, limit_n integer DEFAULT 24, offset_n integer DEFAULT 0)
 RETURNS TABLE(user_id uuid, username text, display_name text, avatar_url text, bio text, favourite_brands text[], friend_state text, i_follow boolean, is_creator boolean, unique_releases integer, brands_collected integer)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare me uuid := auth.uid(); needle text; pat text; cid uuid; browse boolean := false;
begin
  if me is null then return; end if;
  needle := nullif(btrim(coalesce(q, '')), '');
  -- 26 Dec 2026: the whole membership is no longer listed to anyone who opens the page.
  -- With fewer than two letters typed, only the people the caller already has a tie
  -- with come back (friends, people they follow, a pending request either way).
  if needle is null or char_length(needle) < 2 then browse := true; needle := null; end if;
  -- What was typed, as letters. Backslash first: escaping it after the others would
  -- escape the escapes.
  pat := case when needle is null then null
              else '%' || replace(replace(replace(needle, '\', '\\'), '%', '\%'), '_', '\_') || '%'
         end;
  cid := public.creator_id();
  return query
  select pr.id, pr.username, pr.display_name, pr.avatar_url, pr.bio, pr.favourite_brands,
    case
      when pr.id = me then 'self'
      when public.are_friends(me, pr.id) then 'friends'
      when exists (select 1 from public.friend_requests r
                    where r.from_user = me and r.to_user = pr.id and r.state='pending') then 'sent'
      when exists (select 1 from public.friend_requests r
                    where r.from_user = pr.id and r.to_user = me and r.state='pending') then 'received'
      else 'none'
    end,
    public.is_following(me, pr.id),
    (pr.id = cid),
    -- WITHHELD AS NULL, not as nought. A closed collection is not an empty one.
    -- And LEFT JOINed, because an inner join against catalogue_releases made every open
    -- collection read as nought too, which is the same lie from the other direction.
    case when private.totals_visible(me, pr.id) then
      (select count(*)::integer from public.user_cars uc
         left join public.catalogue_releases cr on cr.car_number = uc.car_number
        where uc.user_id = pr.id and uc.status = 1
          and coalesce(cr.is_set,false)=false)
    end,
    -- Brands cannot be counted without catalogue data, so this one stays an inner join and
    -- reads nought until the catalogue is published. That is the honest answer.
    case when private.totals_visible(me, pr.id) then
      (select count(distinct b)::integer from public.user_cars uc
         join public.catalogue_releases cr on cr.car_number = uc.car_number
         cross join lateral unnest(cr.brands) b
        where uc.user_id = pr.id and uc.status = 1 and not cr.is_set)
    end
  from public.profiles pr
  where public.is_collector_account(pr.id)
    and pr.id <> me
    and not public.blocked_between(me, pr.id)
    and (not browse
         or public.are_friends(me, pr.id)
         or public.is_following(me, pr.id)
         or exists (select 1 from public.friend_requests r
                     where r.state = 'pending'
                       and ((r.from_user = me and r.to_user = pr.id) or (r.from_user = pr.id and r.to_user = me))))
    and (pat is null
         or pr.username ilike pat escape '\'
         or pr.display_name ilike pat escape '\'
         or exists (select 1 from unnest(pr.favourite_brands) fb where fb ilike pat escape '\'))
  order by (pr.id = cid) desc,
           coalesce(nullif(btrim(pr.display_name), ''), pr.username, '') asc,
           pr.id asc
  limit greatest(1, least(50, coalesce(limit_n, 24)))
  offset greatest(0, coalesce(offset_n, 0));
end $function$;
