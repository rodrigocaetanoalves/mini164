-- Community photo posts, photo reports, and a photo target for activity likes.
-- Review this file, take a backup, then apply it. This pull request does not
-- run it against the live database.
--
-- Does not change public.user_lists or public.car_reviews.
-- Owners of public.user_photos may still update only caption and privacy.
-- hidden_at is not granted for insert or update.

-- A moderator can hide a photo without deleting it. Other collectors only see
-- a photo that has been checked, is not hidden, and is shared with friends or
-- everyone. The owner still sees their own row.
alter table public.user_photos
  add column hidden_at timestamptz;

comment on column public.user_photos.hidden_at is
  'Set when an administrator hides the photo. Null means it is not hidden.';

grant select (hidden_at) on public.user_photos to authenticated;

drop policy user_photos_select on public.user_photos;
create policy user_photos_select
  on public.user_photos
  for select
  to authenticated
  using (
    (user_id = (select auth.uid()))
    or (
      hidden_at is null
      and checked_at is not null
      and (
        privacy = 'everyone'
        or (
          privacy = 'friends'
          and private.are_friends((select auth.uid()), user_id)
        )
      )
    )
  );

-- A non-admin member cannot set or clear hidden_at, even if a later grant
-- allows the column. The edge function that checks a photo runs without a
-- member session, so a null auth.uid() is left alone.
create or replace function private.user_photos_hide_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $fn$
begin
  if tg_op = 'UPDATE'
     and new.hidden_at is distinct from old.hidden_at
     and auth.uid() is not null
     and not coalesce((select private.is_admin()), false) then
    raise exception 'Only an administrator can hide a photo'
      using errcode = '42501';
  end if;
  return new;
end;
$fn$;

revoke all on function private.user_photos_hide_guard() from public, anon;
grant execute on function private.user_photos_hide_guard() to authenticated, service_role;

create trigger user_photos_hide_guard
  before update on public.user_photos
  for each row execute function private.user_photos_hide_guard();

-- Likes and comments already hang off collector_activity. A shared, checked
-- photo gets one activity row of kind photo so activity_like, activity_comment_add,
-- activity_comments and activity_social can take that id. The row is removed
-- when the photo is no longer shared, fails its check, is hidden, or is deleted.
alter table public.collector_activity
  drop constraint collector_activity_kind_check;

alter table public.collector_activity
  add constraint collector_activity_kind_check
  check (kind = any (array[
    'added_car'::text,
    'added_showcase'::text,
    'earned_badge'::text,
    'completed_range'::text,
    'milestone'::text,
    'looking_for'::text,
    'spare'::text,
    'photo'::text
  ]));

alter table public.collector_activity
  add column photo_id uuid;

alter table public.collector_activity
  add constraint collector_activity_photo_id_fkey
  foreign key (photo_id) references public.user_photos (id) on delete cascade;

alter table public.collector_activity
  add constraint collector_activity_photo_id_key unique (photo_id);

create or replace function private.sync_photo_activity()
returns trigger
language plpgsql
security definer
set search_path = ''
as $fn$
begin
  if tg_op = 'DELETE' then
    delete from public.collector_activity where photo_id = old.id;
    return old;
  end if;

  if new.hidden_at is not null
     or new.checked_at is null
     or new.privacy not in ('friends', 'everyone') then
    delete from public.collector_activity where photo_id = new.id;
    return new;
  end if;

  insert into public.collector_activity (user_id, kind, car_number, photo_id, meta)
  values (new.user_id, 'photo', new.car_code, new.id, '{}'::jsonb)
  on conflict (photo_id) do nothing;

  return new;
end;
$fn$;

revoke all on function private.sync_photo_activity() from public, anon;
grant execute on function private.sync_photo_activity() to authenticated, service_role;

create trigger user_photos_activity
  after insert or update or delete on public.user_photos
  for each row execute function private.sync_photo_activity();

-- Photos already shared and checked, if any, get an activity row now.
insert into public.collector_activity (user_id, kind, car_number, photo_id, meta)
select p.user_id, 'photo', p.car_code, p.id, '{}'::jsonb
  from public.user_photos p
 where p.hidden_at is null
   and p.checked_at is not null
   and p.privacy in ('friends', 'everyone')
   and not exists (
     select 1 from public.collector_activity a where a.photo_id = p.id
   );

-- A photo activity is visible by the photo's own privacy, not by the
-- activity-visibility setting. Every other kind keeps the old rule.
create or replace function private.can_see_activity(viewer uuid, act uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $fn$
  select exists (
    select 1
      from public.collector_activity a
      left join public.user_privacy pv on pv.user_id = a.user_id
      left join public.user_photos ph on ph.id = a.photo_id
     where a.id = act
       and viewer is not null
       and (
         (
           a.kind = 'photo'
           and ph.id is not null
           and ph.hidden_at is null
           and ph.checked_at is not null
           and (
             a.user_id = viewer
             or (
               not public.blocked_between(viewer, a.user_id)
               and (
                 ph.privacy = 'everyone'
                 or (ph.privacy = 'friends' and public.are_friends(viewer, a.user_id))
               )
             )
           )
         )
         or (
           a.kind is distinct from 'photo'
           and (
             a.user_id = viewer
             or (
               not public.blocked_between(viewer, a.user_id)
               and (
                 (coalesce(pv.activity_visibility, 'private') = 'friends' and public.are_friends(viewer, a.user_id))
                 or (coalesce(pv.activity_visibility, 'private') = 'followers' and public.is_following(viewer, a.user_id))
               )
               and (coalesce(a.car_number, '') = '' or public.can_view_collection(viewer, a.user_id))
             )
           )
         )
       )
  );
$fn$;

-- The Activity screen draws photo posts itself. Leaving kind photo in this
-- feed would also draw a plain text line for the same photo.
create or replace function public.activity_feed(limit_n integer default 40, offset_n integer default 0, scope text default 'all'::text)
returns table(id uuid, user_id uuid, username text, display_name text, avatar_url text, is_me boolean, kind text, car_number text, meta jsonb, created_at timestamp with time zone)
language plpgsql
stable
security definer
set search_path = ''
as $fn$
declare me uuid := auth.uid(); sc text := coalesce(nullif(scope,''), 'all');
begin
  if me is null then return; end if;
  if sc not in ('all', 'friends', 'following', 'mine') then return; end if;
  return query
  select a.id, a.user_id, pr.username, pr.display_name, pr.avatar_url,
         (a.user_id = me), a.kind, a.car_number, a.meta, a.created_at
    from public.collector_activity a
    join public.profiles pr on pr.id = a.user_id
    left join public.user_privacy pv on pv.user_id = a.user_id
   where a.kind is distinct from 'photo'
     and not public.blocked_between(me, a.user_id)
     and (sc = 'all'
          or (sc = 'mine'      and a.user_id = me)
          or (sc = 'friends'   and (a.user_id = me or public.are_friends(me, a.user_id)))
          or (sc = 'following' and (a.user_id = me or public.is_following(me, a.user_id))))
     and (a.user_id = me
          or (coalesce(pv.activity_visibility,'private') = 'friends'
              and public.are_friends(me, a.user_id))
          or (coalesce(pv.activity_visibility,'private') = 'followers'
              and public.is_following(me, a.user_id)))
     and (a.user_id = me
          or coalesce(a.car_number, '') = ''
          or public.can_view_collection(me, a.user_id))
   order by a.created_at desc
   limit greatest(1, least(100, coalesce(limit_n, 40)))
   offset greatest(0, coalesce(offset_n, 0));
end
$fn$;

create index user_photos_car_code_idx
  on public.user_photos (car_code);

create index user_photos_feed_idx
  on public.user_photos (created_at desc)
  where hidden_at is null
    and checked_at is not null
    and privacy in ('friends', 'everyone');

-- Photo posts for the Activity feed. Scope matches the feed switch.
-- show_name is false when the owner's profile is not open to this member.
create or replace function public.community_photo_posts(p_scope text default 'all', p_limit integer default 30)
returns table (
  photo_id uuid,
  activity_id uuid,
  user_id uuid,
  username text,
  display_name text,
  show_name boolean,
  car_code text,
  caption text,
  storage_path text,
  created_at timestamptz,
  is_me boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $fn$
declare
  me uuid := auth.uid();
  sc text := coalesce(nullif(p_scope, ''), 'all');
  n integer := greatest(1, least(60, coalesce(p_limit, 30)));
begin
  if me is null then
    return;
  end if;
  if sc not in ('all', 'friends', 'following', 'mine') then
    return;
  end if;

  return query
  select
    p.id,
    a.id,
    p.user_id,
    case when face.show_name then pr.username else null end,
    case when face.show_name then pr.display_name else null end,
    face.show_name,
    p.car_code,
    p.caption,
    p.storage_path,
    p.created_at,
    (p.user_id = me)
  from public.user_photos p
  join public.profiles pr on pr.id = p.user_id
  left join public.collector_activity a
    on a.photo_id = p.id and a.kind = 'photo'
  cross join lateral (
    select public.can_view_profile(me, p.user_id) as show_name
  ) face
  where p.hidden_at is null
    and p.checked_at is not null
    and p.privacy in ('friends', 'everyone')
    and (
      p.user_id = me
      or not public.blocked_between(me, p.user_id)
    )
    and (
      p.user_id = me
      or p.privacy = 'everyone'
      or (p.privacy = 'friends' and public.are_friends(me, p.user_id))
    )
    and (
      sc = 'all'
      or (sc = 'mine' and p.user_id = me)
      or (sc = 'friends' and (p.user_id = me or public.are_friends(me, p.user_id)))
      or (sc = 'following' and (p.user_id = me or public.is_following(me, p.user_id)))
    )
  order by p.created_at desc
  limit n;
end;
$fn$;

revoke all on function public.community_photo_posts(text, integer) from public, anon;
grant execute on function public.community_photo_posts(text, integer) to authenticated;

-- Names and captions for the car page. A name is returned only when this
-- member is allowed to see that profile.
create or replace function public.car_photo_names(p_car_code text)
returns table (
  id uuid,
  caption text,
  is_me boolean,
  show_name boolean,
  username text,
  display_name text
)
language plpgsql
stable
security definer
set search_path = ''
as $fn$
declare
  me uuid := auth.uid();
begin
  if me is null or p_car_code is null or p_car_code = '' then
    return;
  end if;

  return query
  select
    p.id,
    p.caption,
    (p.user_id = me),
    face.show_name,
    case when face.show_name then pr.username else null end,
    case when face.show_name then pr.display_name else null end
  from public.user_photos p
  join public.profiles pr on pr.id = p.user_id
  cross join lateral (
    select public.can_view_profile(me, p.user_id) as show_name
  ) face
  where p.car_code = p_car_code
    and (
      p.user_id = me
      or (
        p.hidden_at is null
        and p.checked_at is not null
        and not public.blocked_between(me, p.user_id)
        and (
          p.privacy = 'everyone'
          or (p.privacy = 'friends' and public.are_friends(me, p.user_id))
        )
      )
    )
  order by p.created_at desc
  limit 80;
end;
$fn$;

revoke all on function public.car_photo_names(text) from public, anon;
grant execute on function public.car_photo_names(text) to authenticated;

-- One open report per member per photo, same shape as review_reports.
create table public.photo_reports (
  id uuid primary key default gen_random_uuid(),
  photo_id uuid not null references public.user_photos (id) on delete cascade,
  reporter_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  reason text not null,
  note text,
  created_at timestamptz not null default now(),
  status text not null default 'open',
  constraint photo_reports_reason_check
    check (reason = any (array['spam'::text, 'offensive'::text, 'wrong car'::text, 'other'::text])),
  constraint photo_reports_note_check
    check (note is null or char_length(note) <= 500),
  constraint photo_reports_status_check
    check (status = any (array['open'::text, 'dismissed'::text, 'actioned'::text]))
);

create unique index photo_reports_one_open_per_member
  on public.photo_reports (reporter_id, photo_id)
  where status = 'open';

create index photo_reports_photo_idx
  on public.photo_reports (photo_id);

create index photo_reports_reporter_idx
  on public.photo_reports (reporter_id);

alter table public.photo_reports enable row level security;

create policy photo_reports_select
  on public.photo_reports
  for select
  to authenticated
  using (
    (reporter_id = (select auth.uid()))
    or (select private.is_admin())
  );

create policy photo_reports_insert
  on public.photo_reports
  for insert
  to authenticated
  with check (
    reporter_id = (select auth.uid())
    and status = 'open'
    and exists (
      select 1
        from public.user_photos p
       where p.id = photo_id
         and p.user_id <> (select auth.uid())
         and p.hidden_at is null
         and p.checked_at is not null
         and (
           p.privacy = 'everyone'
           or (
             p.privacy = 'friends'
             and private.are_friends((select auth.uid()), p.user_id)
           )
         )
    )
  );

create policy photo_reports_admin_update
  on public.photo_reports
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

grant select, insert on public.photo_reports to authenticated;
grant update (status) on public.photo_reports to authenticated;

create or replace function public.report_photo(p_photo uuid, p_reason text, p_note text default null)
returns text
language plpgsql
security definer
set search_path = ''
as $fn$
declare
  me uuid := auth.uid();
  v_note text := nullif(btrim(coalesce(p_note, '')), '');
  v_owner uuid;
  v_privacy text;
  v_checked timestamptz;
  v_hidden timestamptz;
begin
  if me is null then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  if p_reason is null or p_reason not in ('spam', 'offensive', 'wrong car', 'other') then
    raise exception 'bad_reason' using errcode = '22023';
  end if;
  if v_note is not null and char_length(v_note) > 500 then
    raise exception 'note_too_long' using errcode = '22001';
  end if;

  select p.user_id, p.privacy, p.checked_at, p.hidden_at
    into v_owner, v_privacy, v_checked, v_hidden
    from public.user_photos p
   where p.id = p_photo;

  if v_owner is null
     or v_owner = me
     or v_hidden is not null
     or v_checked is null
     or v_privacy not in ('friends', 'everyone')
     or public.blocked_between(me, v_owner)
     or (
       v_privacy = 'friends'
       and not public.are_friends(me, v_owner)
     ) then
    raise exception 'not_allowed' using errcode = '42501';
  end if;

  begin
    insert into public.photo_reports (photo_id, reporter_id, reason, note, status)
    values (p_photo, me, p_reason, v_note, 'open');
  exception
    when unique_violation then
      raise exception 'already_reported' using errcode = '23505';
  end;

  return 'ok';
end;
$fn$;

revoke all on function public.report_photo(uuid, text, text) from public, anon;
grant execute on function public.report_photo(uuid, text, text) to authenticated;

create or replace function public.admin_set_photo_hidden(photo_id uuid, hidden boolean)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $fn$
declare
  v_user uuid;
  v_before timestamptz;
  v_after timestamptz;
  v_privacy text;
  v_count integer := 0;
begin
  if (select auth.uid()) is null or not coalesce((select private.is_admin()), false) then
    raise exception 'admin only' using errcode = '42501';
  end if;
  if admin_set_photo_hidden.photo_id is null or admin_set_photo_hidden.hidden is null then
    raise exception 'photo_id and hidden are required' using errcode = '22004';
  end if;

  select p.user_id, p.hidden_at, p.privacy
    into v_user, v_before, v_privacy
    from public.user_photos p
   where p.id = admin_set_photo_hidden.photo_id;

  if v_user is null then
    raise exception 'photo not found' using errcode = 'P0002';
  end if;

  update public.user_photos p
     set hidden_at = case
           when admin_set_photo_hidden.hidden then coalesce(p.hidden_at, now())
           else null
         end
   where p.id = admin_set_photo_hidden.photo_id
  returning p.hidden_at into v_after;

  if admin_set_photo_hidden.hidden then
    update public.photo_reports r
       set status = 'actioned'
     where r.photo_id = admin_set_photo_hidden.photo_id
       and r.status = 'open';
    get diagnostics v_count = row_count;
  end if;

  perform private.admin_log(
    v_user,
    'hide_photo',
    jsonb_build_object(
      'photo_id', admin_set_photo_hidden.photo_id,
      'hidden_at', v_before,
      'privacy', v_privacy
    ),
    jsonb_build_object(
      'photo_id', admin_set_photo_hidden.photo_id,
      'hidden_at', v_after,
      'privacy', v_privacy,
      'reports_actioned', v_count
    ),
    null
  );

  return jsonb_build_object(
    'photo_id', admin_set_photo_hidden.photo_id,
    'hidden', v_after is not null,
    'reports_actioned', v_count
  );
end;
$fn$;

revoke all on function public.admin_set_photo_hidden(uuid, boolean) from public, anon;
grant execute on function public.admin_set_photo_hidden(uuid, boolean) to authenticated;

create or replace function public.admin_list_photo_reports()
returns table (
  report_id uuid,
  photo_id uuid,
  reason text,
  note text,
  created_at timestamptz,
  car_code text,
  caption text,
  privacy text,
  owner_username text,
  owner_name text,
  already_hidden boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $fn$
begin
  if (select auth.uid()) is null or not coalesce((select private.is_admin()), false) then
    raise exception 'admin only' using errcode = '42501';
  end if;

  return query
  select
    r.id,
    r.photo_id,
    r.reason,
    r.note,
    r.created_at,
    p.car_code,
    p.caption,
    p.privacy,
    pr.username,
    pr.display_name,
    (p.hidden_at is not null)
  from public.photo_reports r
  join public.user_photos p on p.id = r.photo_id
  left join public.profiles pr on pr.id = p.user_id
  where r.status = 'open'
  order by r.created_at asc
  limit 100;
end;
$fn$;

revoke all on function public.admin_list_photo_reports() from public, anon;
grant execute on function public.admin_list_photo_reports() to authenticated;
