-- Applied to the live database on 28 Dec 2026, 23:22 UTC, with Rodrigo's yes, as migration 20261228232226.
-- "May I see this collection" and "may I see this want list" answer no, not unknown, when a member has no privacy row.
-- Every member has a row, so nothing changes for anyone today: 676 viewer and owner pairs gave the same answers after it.
-- Rollback: 20261228232226_privacy_checks_fail_closed_rollback.sql
create or replace function public.can_view_collection(viewer uuid, owner uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
  select case
    when viewer is null or owner is null then false
    when viewer = owner then true
    when public.blocked_between(viewer, owner) then false
    else coalesce((
      select case p.collection_visibility
               -- "Public" means visible to the signed-in community, not to the
               -- open internet. Nothing here is served to an anonymous caller,
               -- which is the safest reading of the word and is what the
               -- setting says in as many words.
               when 'public'  then true
               when 'friends' then public.are_friends(viewer, owner)
               else false
             end
      from public.user_privacy p where p.user_id = owner
    ), false)  -- no privacy row means no (audit finding 4)
  end;
$function$;

create or replace function public.can_view_wishlist(viewer uuid, owner uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
  select case
    when viewer is null or owner is null then false
    when viewer = owner then true
    when public.blocked_between(viewer, owner) then false
    else coalesce((
      select case p.wishlist_visibility
               when 'public'  then true
               when 'friends' then public.are_friends(viewer, owner)
               else false
             end
      from public.user_privacy p where p.user_id = owner
    ), false)  -- no privacy row means no (audit finding 4)
  end;
$function$;

do $check$
declare a uuid := gen_random_uuid(); b uuid := gen_random_uuid();
begin
  if public.can_view_collection(a, b) is distinct from false
     or public.can_view_wishlist(a, b) is distinct from false then
    raise exception 'finding 4 check failed: an unknown owner must give false';
  end if;
end
$check$;
