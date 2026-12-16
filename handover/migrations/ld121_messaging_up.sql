-- LD-121 private messaging between members (myMINI164)
-- Dry-tested in a rolled-back transaction (73 of 73 passed), then applied on 16 Dec 2026 with Rodrigo's yes.
-- Backups: backup.*_20261216_ld121 and /workspace/mymini164-backups/ld121/
-- Backup first: public.notifications constraint and public.user_privacy are touched (additive).
-- Does not touch public.user_lists, public.car_reviews or index.html.

-- 1. Setting: lives with the other privacy settings
alter table public.user_privacy
  add column if not exists message_privacy text not null default 'everyone';
alter table public.user_privacy drop constraint if exists user_privacy_message_privacy_check;
alter table public.user_privacy add constraint user_privacy_message_privacy_check
  check (message_privacy in ('everyone','fof','friends'));

-- 2. One new notification kind for a message request
alter table public.notifications drop constraint notifications_kind_check;
alter table public.notifications add constraint notifications_kind_check
  check (kind = any (array['friend_request','friend_accepted','showcase_spare','news','event','ranking',
                           'founding','follow','badge','comment','like','catalogue','message_request']));

-- 3. Tables
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references auth.users(id) on delete cascade,
  user_b uuid not null references auth.users(id) on delete cascade,
  status text not null default 'request' check (status in ('request','active')),
  requested_by uuid references auth.users(id) on delete set null,
  started_as_request boolean not null default false,
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now(),
  constraint conversations_ordered check (user_a < user_b),
  constraint conversations_pair_unique unique (user_a, user_b)
);
create index conversations_a_last_idx on public.conversations (user_a, last_message_at desc);
create index conversations_b_last_idx on public.conversations (user_b, last_message_at desc);
create index conversations_requests_idx on public.conversations (requested_by, created_at);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  hidden_at timestamptz
);
create index messages_conv_created_idx on public.messages (conversation_id, created_at desc);
create index messages_sender_created_idx on public.messages (sender_id, created_at desc);

create table public.conversation_members_state (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  last_read_at timestamptz,
  archived_at timestamptz,
  declined_at timestamptz,
  primary key (conversation_id, user_id)
);
create index conversation_members_state_user_idx on public.conversation_members_state (user_id);

create table public.message_reports (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.messages(id) on delete cascade,
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in ('spam','offensive','wrong car','other')),
  note text check (note is null or char_length(note) <= 500),
  status text not null default 'open' check (status in ('open','dismissed','actioned')),
  created_at timestamptz not null default now(),
  constraint message_reports_once unique (message_id, reporter_id)
);
create index message_reports_status_idx on public.message_reports (status, created_at);
create index message_reports_reporter_idx on public.message_reports (reporter_id);

-- 4. Access: read only for the two members, writes only through the functions below
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.conversation_members_state enable row level security;
alter table public.message_reports enable row level security;
revoke all on public.conversations, public.messages, public.conversation_members_state, public.message_reports from anon, authenticated, public;
grant select on public.conversations, public.messages, public.conversation_members_state to authenticated;

create policy conversations_select_members on public.conversations for select to authenticated
  using ((select auth.uid()) = user_a or (select auth.uid()) = user_b);
create policy messages_select_members on public.messages for select to authenticated
  using (hidden_at is null and exists (select 1 from public.conversations c
         where c.id = messages.conversation_id
           and ((select auth.uid()) = c.user_a or (select auth.uid()) = c.user_b)));
create policy conversation_members_state_select_own on public.conversation_members_state for select to authenticated
  using (user_id = (select auth.uid()));
-- message_reports: no policy, no grant; admins read it only through admin_list_message_reports()

-- 5. Helpers
create or replace function private.msg_check(p_me uuid, p_target uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare c record; v_level text; v_sent int;
begin
  if p_me is null then return jsonb_build_object('result','no','reason','not_signed_in'); end if;
  if p_target is null or p_target = p_me then return jsonb_build_object('result','no','reason','invalid'); end if;
  if not exists (select 1 from auth.users u where u.id = p_target) then
    return jsonb_build_object('result','no','reason','no_such_user'); end if;
  if public.blocked_between(p_me, p_target) then return jsonb_build_object('result','no','reason','blocked'); end if;
  select * into c from public.conversations
   where user_a = least(p_me, p_target) and user_b = greatest(p_me, p_target);
  if found then
    if c.status = 'active' then return jsonb_build_object('result','yes','reason','active_conversation'); end if;
    if c.requested_by = p_target then return jsonb_build_object('result','yes','reason','reply_to_request'); end if;
    select count(*) into v_sent from public.messages m where m.conversation_id = c.id and m.sender_id = p_me;
    if v_sent >= 1 and not public.are_friends(p_me, p_target) then
      return jsonb_build_object('result','no','reason','request_pending'); end if;
  end if;
  if public.are_friends(p_me, p_target) then return jsonb_build_object('result','yes','reason','friends'); end if;
  select coalesce((select up.message_privacy from public.user_privacy up where up.user_id = p_target), 'everyone') into v_level;
  if v_level = 'everyone' then return jsonb_build_object('result','request','reason','everyone'); end if;
  if v_level = 'fof' then
    if exists (select 1 from public.friendships f1
                 join public.friendships f2
                   on (case when f1.user_low = p_me then f1.user_high else f1.user_low end)
                      in (f2.user_low, f2.user_high)
                where (f1.user_low = p_me or f1.user_high = p_me)
                  and (f2.user_low = p_target or f2.user_high = p_target)
                  and not public.blocked_between(p_target, case when f1.user_low = p_me then f1.user_high else f1.user_low end)) then
      return jsonb_build_object('result','request','reason','friend_of_friend');
    end if;
    return jsonb_build_object('result','no','reason','privacy_fof');
  end if;
  return jsonb_build_object('result','no','reason','privacy_friends');
end $$;

create or replace function private.msg_is_member(p_conv uuid, p_me uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.conversations c where c.id = p_conv and p_me in (c.user_a, c.user_b));
$$;

-- becoming friends makes a pending request active
create or replace function private.msg_on_friendship()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update public.conversations set status = 'active'
   where user_a = new.user_low and user_b = new.user_high and status = 'request';
  if found then
    update public.conversation_members_state s set declined_at = null
      from public.conversations c
     where c.user_a = new.user_low and c.user_b = new.user_high and s.conversation_id = c.id;
  end if;
  return null;
end $$;
create trigger friendships_activate_conversation after insert on public.friendships
  for each row execute function private.msg_on_friendship();

-- 6. Member functions
create or replace function public.my_message_privacy()
returns text language sql stable security definer set search_path = '' as $$
  select case when auth.uid() is null then null
    else coalesce((select message_privacy from public.user_privacy where user_id = auth.uid()), 'everyone') end;
$$;

create or replace function public.set_message_privacy(p_level text)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if p_level is null or p_level not in ('everyone','fof','friends') then
    raise exception 'bad_level' using errcode = '22023'; end if;
  insert into public.user_privacy (user_id, message_privacy) values (me, p_level)
  on conflict (user_id) do update set message_privacy = excluded.message_privacy, updated_at = now();
  return p_level;
end $$;

create or replace function public.can_message(p_target uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select private.msg_check(auth.uid(), p_target);
$$;

create or replace function public.send_message(p_target uuid, p_body text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  v_body text := btrim(coalesce(p_body, ''));
  v_check jsonb; v_res text; v_reason text;
  c record; v_new boolean := false; v_cid uuid; v_mid uuid; v_now timestamptz := clock_timestamp();
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if char_length(v_body) = 0 then raise exception 'empty_message' using errcode = '22023'; end if;
  if char_length(v_body) > 2000 then raise exception 'message_too_long' using errcode = '22001'; end if;

  v_check := private.msg_check(me, p_target);
  v_res := v_check->>'result'; v_reason := v_check->>'reason';
  if v_res = 'no' then
    if v_reason = 'blocked' then raise exception 'blocked' using errcode = 'MS001'; end if;
    if v_reason = 'request_pending' then raise exception 'request_pending' using errcode = 'MS003'; end if;
    if v_reason in ('privacy_fof','privacy_friends') then raise exception 'not_allowed_by_privacy' using errcode = 'MS002'; end if;
    if v_reason = 'no_such_user' then raise exception 'no_such_user' using errcode = 'P0002'; end if;
    raise exception '%', v_reason using errcode = '22023';
  end if;

  if (select count(*) from public.messages m where m.sender_id = me and m.created_at > v_now - interval '1 minute') >= 30 then
    raise exception 'too_many_messages' using errcode = 'MS004'; end if;

  select * into c from public.conversations
   where user_a = least(me, p_target) and user_b = greatest(me, p_target) for update;
  if not found then
    if v_res = 'request' and (select count(*) from public.conversations x
         where x.requested_by = me and x.started_as_request and x.created_at > v_now - interval '1 day') >= 20 then
      raise exception 'too_many_requests' using errcode = 'MS004'; end if;
    insert into public.conversations (user_a, user_b, status, requested_by, started_as_request, created_at, last_message_at)
    values (least(me, p_target), greatest(me, p_target),
            case when v_res = 'request' then 'request' else 'active' end, me, v_res = 'request', v_now, v_now)
    on conflict (user_a, user_b) do nothing
    returning id into v_cid;
    v_new := v_cid is not null;
    select * into c from public.conversations
     where user_a = least(me, p_target) and user_b = greatest(me, p_target) for update;
    insert into public.conversation_members_state (conversation_id, user_id) values (c.id, me), (c.id, p_target)
    on conflict do nothing;
  end if;

  -- the recipient replying, or the two now being friends, makes a request active
  if c.status = 'request' and (c.requested_by = p_target or v_reason = 'friends') then
    update public.conversations set status = 'active' where id = c.id;
    update public.conversation_members_state set declined_at = null where conversation_id = c.id;
    c.status := 'active';
  end if;

  insert into public.messages (conversation_id, sender_id, body, created_at)
  values (c.id, me, v_body, v_now) returning id into v_mid;
  update public.conversations set last_message_at = v_now where id = c.id;
  update public.conversation_members_state set archived_at = null where conversation_id = c.id;
  update public.conversation_members_state set last_read_at = v_now where conversation_id = c.id and user_id = me;

  if v_new and c.status = 'request' then
    insert into public.notifications (user_id, kind, actor_id, payload)
    values (p_target, 'message_request', me, jsonb_build_object('conversation_id', c.id));
  end if;

  return jsonb_build_object('conversation_id', c.id, 'message_id', v_mid, 'status', c.status);
end $$;

create or replace function public.accept_message_request(p_conversation_id uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); c record;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  select * into c from public.conversations where id = p_conversation_id for update;
  if not found or me not in (c.user_a, c.user_b) then raise exception 'not_found' using errcode = 'P0002'; end if;
  if c.status = 'active' then return 'active'; end if;
  if c.requested_by = me then raise exception 'not_yours' using errcode = '42501'; end if;
  if public.blocked_between(c.user_a, c.user_b) then raise exception 'blocked' using errcode = 'MS001'; end if;
  update public.conversations set status = 'active' where id = c.id;
  update public.conversation_members_state set declined_at = null, archived_at = null where conversation_id = c.id;
  return 'active';
end $$;

create or replace function public.decline_message_request(p_conversation_id uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); c record;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  select * into c from public.conversations where id = p_conversation_id;
  if not found or me not in (c.user_a, c.user_b) then raise exception 'not_found' using errcode = 'P0002'; end if;
  if c.status <> 'request' or c.requested_by = me then raise exception 'not_a_request' using errcode = '22023'; end if;
  insert into public.conversation_members_state (conversation_id, user_id, declined_at) values (c.id, me, now())
  on conflict (conversation_id, user_id) do update set declined_at = now();
  return 'declined';
end $$;

create or replace function public.my_conversations(p_box text default 'inbox')
returns table (conversation_id uuid, other_id uuid, other_username text, other_display_name text,
               other_avatar_url text, last_body text, last_at timestamptz, last_from_me boolean,
               unread integer, status text)
language plpgsql stable security definer set search_path = '' as $$
#variable_conflict use_column
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if p_box is null or p_box not in ('inbox','requests','archived') then raise exception 'bad_box' using errcode = '22023'; end if;
  return query
  select c.id, o.oid, pr.username, pr.display_name, pr.avatar_url,
         left(lm.body, 120), coalesce(lm.created_at, c.last_message_at), (lm.sender_id = me),
         (select count(*)::int from public.messages m
           where m.conversation_id = c.id and m.sender_id <> me and m.hidden_at is null
             and m.created_at > coalesce(s.last_read_at, '-infinity'::timestamptz)),
         c.status
    from public.conversations c
    cross join lateral (select case when c.user_a = me then c.user_b else c.user_a end as oid) o
    left join public.conversation_members_state s on s.conversation_id = c.id and s.user_id = me
    left join public.profiles pr on pr.id = o.oid
    left join lateral (select m.body, m.created_at, m.sender_id from public.messages m
                        where m.conversation_id = c.id and m.hidden_at is null
                        order by m.created_at desc limit 1) lm on true
   where (c.user_a = me or c.user_b = me)
     and not public.blocked_between(me, o.oid)
     and s.declined_at is null
     and case p_box
           when 'inbox' then s.archived_at is null and (c.status = 'active' or c.requested_by = me)
           when 'requests' then s.archived_at is null and c.status = 'request' and c.requested_by is distinct from me
           else s.archived_at is not null end
   order by c.last_message_at desc
   limit 200;
end $$;

create or replace function public.conversation_messages(p_conversation_id uuid, p_before timestamptz default null, p_limit integer default 50)
returns table (id uuid, conversation_id uuid, sender_id uuid, body text, created_at timestamptz, from_me boolean)
language plpgsql stable security definer set search_path = '' as $$
#variable_conflict use_column
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if not private.msg_is_member(p_conversation_id, me) then raise exception 'not_found' using errcode = 'P0002'; end if;
  return query
  select m.id, m.conversation_id, m.sender_id, m.body, m.created_at, (m.sender_id = me)
    from public.messages m
   where m.conversation_id = p_conversation_id and m.hidden_at is null
     and (p_before is null or m.created_at < p_before)
   order by m.created_at desc
   limit greatest(1, least(coalesce(p_limit, 50), 100));
end $$;

create or replace function public.mark_conversation_read(p_conversation_id uuid)
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); v timestamptz := clock_timestamp();
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if not private.msg_is_member(p_conversation_id, me) then raise exception 'not_found' using errcode = 'P0002'; end if;
  insert into public.conversation_members_state (conversation_id, user_id, last_read_at) values (p_conversation_id, me, v)
  on conflict (conversation_id, user_id) do update set last_read_at = v;
  return v;
end $$;

create or replace function public.messages_unread_total()
returns integer language sql stable security definer set search_path = '' as $$
  select coalesce(sum(x.unread), 0)::int from (
    select (select count(*) from public.messages m
             where m.conversation_id = c.id and m.sender_id <> auth.uid() and m.hidden_at is null
               and m.created_at > coalesce(s.last_read_at, '-infinity'::timestamptz)) as unread
      from public.conversations c
      left join public.conversation_members_state s on s.conversation_id = c.id and s.user_id = auth.uid()
     where auth.uid() in (c.user_a, c.user_b)
       and s.archived_at is null and s.declined_at is null
       and not public.blocked_between(c.user_a, c.user_b)) x;
$$;

create or replace function public.archive_conversation(p_conversation_id uuid, p_archived boolean default true)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if not private.msg_is_member(p_conversation_id, me) then raise exception 'not_found' using errcode = 'P0002'; end if;
  insert into public.conversation_members_state (conversation_id, user_id, archived_at)
  values (p_conversation_id, me, case when coalesce(p_archived, true) then now() end)
  on conflict (conversation_id, user_id) do update set archived_at = excluded.archived_at;
  return case when coalesce(p_archived, true) then 'archived' else 'inbox' end;
end $$;

create or replace function public.report_message(p_message_id uuid, p_reason text, p_note text default null)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); v_note text := nullif(btrim(coalesce(p_note, '')), ''); m record;
begin
  if me is null then raise exception 'not_allowed' using errcode = '42501'; end if;
  if p_reason is null or p_reason not in ('spam','offensive','wrong car','other') then
    raise exception 'bad_reason' using errcode = '22023'; end if;
  if v_note is not null and char_length(v_note) > 500 then raise exception 'note_too_long' using errcode = '22001'; end if;
  select * into m from public.messages where id = p_message_id;
  if not found or m.sender_id = me or m.hidden_at is not null or not private.msg_is_member(m.conversation_id, me) then
    raise exception 'not_allowed' using errcode = '42501'; end if;
  begin
    insert into public.message_reports (message_id, reporter_id, reason, note) values (p_message_id, me, p_reason, v_note);
  exception when unique_violation then
    raise exception 'already_reported' using errcode = '23505';
  end;
  return 'ok';
end $$;

-- 7. Admin functions (server-checked, logged in private.admin_actions)
create or replace function public.admin_list_message_reports(p_status text default 'open')
returns table (report_id uuid, message_id uuid, conversation_id uuid, reason text, note text, status text,
               created_at timestamptz, reporter_id uuid, reporter_username text, sender_id uuid,
               sender_username text, body text, message_created_at timestamptz, already_hidden boolean)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
begin
  perform private.admin_assert();
  if p_status is null or p_status not in ('open','dismissed','actioned','all') then
    raise exception 'bad_status' using errcode = '22023'; end if;
  perform private.admin_log(null, 'message_reports_viewed', null, jsonb_build_object('status', p_status), null);
  return query
  select r.id, r.message_id, m.conversation_id, r.reason, r.note, r.status, r.created_at,
         r.reporter_id, rp.username, m.sender_id, sp.username, m.body, m.created_at, (m.hidden_at is not null)
    from public.message_reports r
    join public.messages m on m.id = r.message_id
    left join public.profiles rp on rp.id = r.reporter_id
    left join public.profiles sp on sp.id = m.sender_id
   where p_status = 'all' or r.status = p_status
   order by r.created_at asc
   limit 200;
end $$;

create or replace function public.admin_set_message_hidden(p_message_id uuid, p_hidden boolean)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare m record; v_count int := 0;
begin
  perform private.admin_assert();
  if p_message_id is null or p_hidden is null then raise exception 'message_id and hidden are required' using errcode = '22004'; end if;
  select * into m from public.messages where id = p_message_id for update;
  if not found then raise exception 'message not found' using errcode = 'P0002'; end if;
  update public.messages set hidden_at = case when p_hidden then coalesce(hidden_at, now()) end where id = p_message_id;
  if p_hidden then
    update public.message_reports set status = 'actioned' where message_id = p_message_id and status = 'open';
    get diagnostics v_count = row_count;
  end if;
  perform private.admin_log(m.sender_id, case when p_hidden then 'message_hidden' else 'message_unhidden' end,
    jsonb_build_object('message_id', p_message_id, 'hidden', m.hidden_at is not null),
    jsonb_build_object('message_id', p_message_id, 'hidden', p_hidden, 'reports_actioned', v_count), null);
  return jsonb_build_object('message_id', p_message_id, 'hidden', p_hidden, 'reports_actioned', v_count);
end $$;

create or replace function public.admin_set_message_report(p_report_id uuid, p_status text)
returns text language plpgsql security definer set search_path = '' as $$
declare r record;
begin
  perform private.admin_assert();
  if p_status is null or p_status not in ('open','dismissed','actioned') then raise exception 'bad_status' using errcode = '22023'; end if;
  select * into r from public.message_reports where id = p_report_id for update;
  if not found then raise exception 'report not found' using errcode = 'P0002'; end if;
  update public.message_reports set status = p_status where id = p_report_id;
  perform private.admin_log(null, 'message_report_status', jsonb_build_object('report_id', p_report_id, 'status', r.status),
    jsonb_build_object('report_id', p_report_id, 'status', p_status), null);
  return p_status;
end $$;

-- 8. Execute rights: authenticated only
revoke all on function private.msg_check(uuid, uuid), private.msg_is_member(uuid, uuid), private.msg_on_friendship() from public, anon, authenticated;
do $$
declare f text;
begin
  foreach f in array array[
    'public.my_message_privacy()','public.set_message_privacy(text)','public.can_message(uuid)',
    'public.send_message(uuid, text)','public.accept_message_request(uuid)','public.decline_message_request(uuid)',
    'public.my_conversations(text)','public.conversation_messages(uuid, timestamptz, integer)',
    'public.mark_conversation_read(uuid)','public.messages_unread_total()','public.archive_conversation(uuid, boolean)',
    'public.report_message(uuid, text, text)','public.admin_list_message_reports(text)',
    'public.admin_set_message_hidden(uuid, boolean)','public.admin_set_message_report(uuid, text)']
  loop
    execute format('revoke all on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;

-- 9. Realtime: members only, through the messages_select_members policy
alter publication supabase_realtime add table public.messages;
