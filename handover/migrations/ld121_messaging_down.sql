-- LD-121 rollback: removes private messaging. Deletes all conversations and messages.
alter publication supabase_realtime drop table public.messages;
drop function if exists public.admin_set_message_report(uuid, text);
drop function if exists public.admin_set_message_hidden(uuid, boolean);
drop function if exists public.admin_list_message_reports(text);
drop function if exists public.report_message(uuid, text, text);
drop function if exists public.archive_conversation(uuid, boolean);
drop function if exists public.messages_unread_total();
drop function if exists public.mark_conversation_read(uuid);
drop function if exists public.conversation_messages(uuid, timestamptz, integer);
drop function if exists public.my_conversations(text);
drop function if exists public.decline_message_request(uuid);
drop function if exists public.accept_message_request(uuid);
drop function if exists public.send_message(uuid, text);
drop function if exists public.can_message(uuid);
drop function if exists public.set_message_privacy(text);
drop function if exists public.my_message_privacy();
drop trigger if exists friendships_activate_conversation on public.friendships;
drop function if exists private.msg_on_friendship();
drop function if exists private.msg_is_member(uuid, uuid);
drop function if exists private.msg_check(uuid, uuid);
drop table if exists public.message_reports;
drop table if exists public.conversation_members_state;
drop table if exists public.messages;
drop table if exists public.conversations;
delete from public.notifications where kind = 'message_request';
alter table public.notifications drop constraint notifications_kind_check;
alter table public.notifications add constraint notifications_kind_check
  check (kind = any (array['friend_request','friend_accepted','showcase_spare','news','event','ranking',
                           'founding','follow','badge','comment','like','catalogue']));
alter table public.user_privacy drop constraint if exists user_privacy_message_privacy_check;
alter table public.user_privacy drop column if exists message_privacy;
