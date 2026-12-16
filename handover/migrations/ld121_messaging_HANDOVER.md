# LD-121 member messaging backend (live 16 Dec 2026)

Applied with Rodrigo's yes as migration ld121_messaging. Rollback: ld121_messaging_down.sql (drops everything it adds, deletes all messages).
Backups first: backup.notifications_20261216_ld121, backup.user_privacy_20261216_ld121, backup.friendships_20261216_ld121, backup.objects_20261216_ld121 (function, constraint, trigger and publication definitions); box copy in /workspace/mymini164-backups/ld121/.

Contract names unchanged. Additions (all optional, backward compatible):
- my_conversations(p_box) also accepts 'archived'.
- archive_conversation(p_conversation_id, p_archived boolean default true): pass false to unarchive.
- admin_set_message_report(p_report_id, p_status) to dismiss a report.
- conversations.started_as_request (for the 20 requests a day limit); conversation_members_state.declined_at (decline hides it for the recipient only).
- conversation_messages also returns from_me.
- Setting stored as public.user_privacy.message_privacy (default 'everyone').
- Notification kind 'message_request' (payload {conversation_id}), one per new request, none per message.

Rules: MS001 blocked either way; MS002 target's setting forbids; MS003 request pending and requester already sent one; MS004 over 30 messages a minute or 20 new requests a day. Other errors: 42501 not signed in or not allowed, P0002 not found or not a member, 22023 bad input or empty, 22001 over 2000 chars or note over 500, 23505 already reported.
An existing active conversation keeps working even if a member later tightens the setting. A new message clears archive for both. Becoming friends (trigger on public.friendships) or the recipient replying or accepting makes a request active.

Realtime: public.messages is in supabase_realtime. Safe: the SELECT policy only lets the two members read rows, and hidden messages are excluded (so a hide is not broadcast; clients should re-fetch on focus). Conversations and badge are not in realtime; poll my_conversations / messages_unread_total.
Account deletion: FKs to auth.users cascade, so delete_my_account removes the member's conversations and every message in them.
Admin: admin_list_message_reports and the admin setters use private.admin_assert() and log to private.admin_actions (message_reports_viewed, message_hidden, message_unhidden, message_report_status). Admins cannot read conversations directly.

Tests: 73 of 73 passed dry (rolled back) and again against the live objects (rolled back). See ld121_messaging_dry_test.sql.
