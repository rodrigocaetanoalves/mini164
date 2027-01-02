-- Rollback of 20261228233243_server_only_fields_notifications_privacy.sql. After this, members can again update every column of their own notifications and privacy row.
begin;

revoke update (read_at) on table public.notifications from authenticated;
grant update on table public.notifications to authenticated;

revoke update (
    activity_visibility, collection_visibility, wishlist_visibility, message_privacy,
    rankings_opt_in, value_ranking_opt_in,
    show_badge_count, show_honour, show_score, updated_at
  ) on table public.user_privacy from authenticated;
grant update on table public.user_privacy to authenticated;

commit;
