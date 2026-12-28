-- Applied to the live database on 28 Dec 2026, 23:32 UTC, with Rodrigo's yes, as migration 20261228233243.
-- Members may update only read_at on their notifications, and every choice on their privacy row except the moderation flag
-- excluded_from_rankings. Tried as a member in a rolled back transaction: the switches and read_at work, the rest is refused.
-- Rollback: 20261228233243_server_only_fields_notifications_privacy_rollback.sql
-- (a) notifications: read_at only
revoke update on table public.notifications from authenticated;
grant update (read_at) on table public.notifications to authenticated;

revoke update on table public.user_privacy from authenticated;
grant update (
    activity_visibility, collection_visibility, wishlist_visibility, message_privacy,
    rankings_opt_in, value_ranking_opt_in,
    show_badge_count, show_honour, show_score, updated_at
  ) on table public.user_privacy to authenticated;

do $check$
begin
  if has_column_privilege('authenticated', 'public.user_privacy', 'excluded_from_rankings', 'update')
     or has_column_privilege('authenticated', 'public.user_privacy', 'user_id', 'update')
     or has_column_privilege('authenticated', 'public.notifications', 'payload', 'update')
     or has_column_privilege('authenticated', 'public.notifications', 'created_at', 'update') then
    raise exception 'finding 9 check failed: a server-only column is still writable';
  end if;
  if not has_column_privilege('authenticated', 'public.notifications', 'read_at', 'update')
     or not has_column_privilege('authenticated', 'public.user_privacy', 'show_score', 'update')
     or not has_column_privilege('authenticated', 'public.user_privacy', 'show_honour', 'update')
     or not has_column_privilege('authenticated', 'public.user_privacy', 'show_badge_count', 'update')
     or not has_column_privilege('authenticated', 'public.user_privacy', 'collection_visibility', 'update') then
    raise exception 'finding 9 check failed: a member column lost its update grant';
  end if;
end
$check$;
