-- Rollback of 20261228232226_privacy_checks_fail_closed.sql. After this, a member with no privacy row gives "unknown" again.
begin;

CREATE OR REPLACE FUNCTION public.can_view_collection(viewer uuid, owner uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select case
    when viewer is null or owner is null then false
    when viewer = owner then true
    when public.blocked_between(viewer, owner) then false
    else (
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
    )
  end;
$function$;

CREATE OR REPLACE FUNCTION public.can_view_wishlist(viewer uuid, owner uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select case
    when viewer is null or owner is null then false
    when viewer = owner then true
    when public.blocked_between(viewer, owner) then false
    else (
      select case p.wishlist_visibility
               when 'public'  then true
               when 'friends' then public.are_friends(viewer, owner)
               else false
             end
      from public.user_privacy p where p.user_id = owner
    )
  end;
$function$;

commit;
