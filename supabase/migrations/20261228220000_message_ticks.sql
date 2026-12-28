-- Ticks on messages: sent, delivered, viewed. Only adds things: no existing function, policy or row changes.
-- The sender never learns WHEN somebody read or was online, only up to which of their own messages the ticks go.
-- Nothing is said about a message request (the app promises that), about blocked members, or about messages
-- sent before this went live. A member can switch "viewed" off; then they do not see it for others either.
-- Rollback: 20261228220000_message_ticks_rollback.sql
alter table public.conversation_members_state add column if not exists last_delivered_at timestamptz;

create table if not exists private.message_ticks_start (one boolean primary key default true check (one), starts_at timestamptz not null default now());
insert into private.message_ticks_start default values on conflict do nothing;
alter table private.message_ticks_start enable row level security;
revoke all on private.message_ticks_start from public;

-- No row means on. "since" stops messages read while it was off from being shown once it is on again.
create table if not exists private.read_receipts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  is_on boolean not null,
  since timestamptz not null default now()
);
alter table private.read_receipts enable row level security;
revoke all on private.read_receipts from public;

create or replace function public.my_read_receipts() returns boolean
language sql stable security definer set search_path to '' as $$
  select case when auth.uid() is null then null
    else coalesce((select r.is_on from private.read_receipts r where r.user_id = auth.uid()), true) end
$$;

create or replace function public.set_read_receipts(p_on boolean) returns boolean
language plpgsql security definer set search_path to '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if p_on is null then raise exception 'bad_value' using errcode = '22023'; end if;
  insert into private.read_receipts as r (user_id, is_on, since) values (me, p_on, clock_timestamp())
  on conflict (user_id) do update set is_on = excluded.is_on, since = excluded.since where r.is_on is distinct from excluded.is_on;
  return p_on;
end $$;

-- The phone or the website has fetched what is waiting: everything up to now has arrived.
create or replace function public.mark_messages_delivered() returns void
language plpgsql security definer set search_path to '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  update public.conversation_members_state s set last_delivered_at = clock_timestamp()
    from public.conversations c
   where s.user_id = me and c.id = s.conversation_id and c.status = 'active' and me in (c.user_a, c.user_b)
     and c.last_message_at > coalesce(s.last_delivered_at, '-infinity'::timestamptz)   -- quiet chats cost nothing
     and not private.blocked_between(c.user_a, c.user_b)
     and exists (select 1 from public.messages m where m.conversation_id = c.id and m.sender_id <> me
                  and m.created_at > coalesce(s.last_delivered_at, '-infinity'::timestamptz));
end $$;

-- For my own messages in one chat. No tick before ticks_from; delivered up to delivered_upto;
-- viewed from viewed_from up to viewed_upto; otherwise sent. All four are empty when nothing may be said.
create or replace function public.conversation_ticks(p_conversation_id uuid)
returns table (ticks_from timestamptz, delivered_upto timestamptz, viewed_from timestamptz, viewed_upto timestamptz)
language plpgsql stable security definer set search_path to '' as $$
declare me uuid := auth.uid(); c record; o uuid; s record; v_start timestamptz; v_from timestamptz; v_on boolean;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  select * into c from public.conversations x where x.id = p_conversation_id and me in (x.user_a, x.user_b);
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
  o := case when c.user_a = me then c.user_b else c.user_a end;
  select t.starts_at into v_start from private.message_ticks_start t;
  if c.status <> 'active' or private.blocked_between(me, o) then
    return query select v_start, null::timestamptz, null::timestamptz, null::timestamptz; return;
  end if;
  select x.last_read_at, x.last_delivered_at into s from public.conversation_members_state x where x.conversation_id = c.id and x.user_id = o;
  select coalesce(bool_and(r.is_on), true), greatest(v_start, max(r.since)) into v_on, v_from
    from private.read_receipts r where r.user_id in (me, o);
  return query select v_start,
    (select max(m.created_at) from public.messages m where m.conversation_id = c.id and m.sender_id = me
       and m.created_at >= v_start and m.created_at <= greatest(s.last_delivered_at, s.last_read_at)),
    -- my own first viewed message, never the moment the other member switched the setting
    case when v_on then (select min(m.created_at) from public.messages m where m.conversation_id = c.id and m.sender_id = me
       and m.created_at >= v_from and m.created_at <= s.last_read_at) end,
    case when v_on then (select max(m.created_at) from public.messages m where m.conversation_id = c.id and m.sender_id = me
       and m.created_at >= v_from and m.created_at <= s.last_read_at) end;
end $$;

revoke all on function public.my_read_receipts(), public.set_read_receipts(boolean), public.mark_messages_delivered(), public.conversation_ticks(uuid) from public, anon;
grant execute on function public.my_read_receipts(), public.set_read_receipts(boolean), public.mark_messages_delivered(), public.conversation_ticks(uuid) to authenticated;
