-- Undoes 20261228220000_message_ticks.sql. The apps show no ticks when the functions are missing.
-- private.read_receipts is kept on purpose: it holds the choice of members who switched "viewed" off.
drop function if exists public.conversation_ticks(uuid);
drop function if exists public.mark_messages_delivered();
drop function if exists public.set_read_receipts(boolean);
drop function if exists public.my_read_receipts();
drop table if exists private.message_ticks_start;
alter table public.conversation_members_state drop column if exists last_delivered_at;
