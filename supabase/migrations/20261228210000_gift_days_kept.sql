-- A member on a gifted Collector month (provider 'admin') can subscribe before it ends and keeps the free days.
-- There is one subscription row per member, so the paid plan replaces the gift. This remembers the gift:
--   1. when a paid plan replaces a live gift, the days left are written down once, with the date the paid
--      period should run to (its first end plus the days left). The payment function asks for that date.
--      Changing plan (monthly to yearly) gives a new purchase: the gift moves to it, with days not added yet.
--   2. when that paid plan stops (a refund, a cancel at once) before the gift would have ended, the gift comes back.
-- Never blocks a payment: if anything here fails, the payment is stored as before and a warning is logged.
-- Rollback: 20261228210000_gift_days_kept_rollback.sql
create table if not exists private.gift_days (
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null,
  subscription_id text not null,
  gift_until timestamptz not null,
  gift_status text not null,
  gift_plan text,
  gift_reason text,
  extend_to timestamptz not null,
  created_at timestamptz not null default now(),
  extended_at timestamptz,
  failed_at timestamptz,          -- the payment company refused for good: the days are owed, to be added by hand
  failed_why text,
  restored_at timestamptz,
  stopped_at timestamptz,         -- when the paid plan was cancelled, by the payment company's clock
  primary key (user_id, provider, subscription_id)
);
create index if not exists gift_days_by_subscription on private.gift_days (provider, subscription_id);
alter table private.gift_days enable row level security;
revoke all on private.gift_days from public;

create or replace function private.entitlements_gift() returns trigger
language plpgsql security definer set search_path to '' as $$
declare g private.gift_days%rowtype;
begin
  if old.kind <> 'subscription' or new.last_event_id is not distinct from old.last_event_id then return new; end if;
  begin
    if old.provider = 'admin' and new.provider in ('paddle','google_play')
       and old.status in ('active','trialing','past_due') and old.current_period_end > now() then
      -- a message no newer than the one that gave the gift back must not bring the stopped plan to life
      if exists (select 1 from private.gift_days d
           where new.source_observed_at <= greatest(old.source_observed_at, d.stopped_at) and d.user_id = old.user_id and d.provider = new.provider
             and d.subscription_id = new.provider_subscription_id and d.restored_at is not null) then
        return old;
      end if;
      if new.status in ('active','trialing') and new.current_period_end > now() and new.provider_subscription_id is not null then
        insert into private.gift_days (user_id, provider, subscription_id, gift_until, gift_status, gift_plan, gift_reason, extend_to)
        values (new.user_id, new.provider, new.provider_subscription_id, old.current_period_end, old.status, old.plan_code, old.reason,
                date_trunc('second', new.current_period_end + (old.current_period_end - now())))
        on conflict do nothing;
      end if;
    elsif old.provider in ('paddle','google_play') and new.provider = old.provider
       and new.provider_subscription_id is distinct from old.provider_subscription_id
       and old.status in ('active','trialing','past_due') and old.current_period_end > now()
       and not (new.status in ('active','trialing','past_due') and coalesce(new.current_period_end > now(), false)) then
      -- the end of an earlier plan must not end the plan that is paid now
      return old;
    elsif old.provider in ('paddle','google_play') and new.provider = old.provider
       and new.provider_subscription_id is distinct from old.provider_subscription_id and new.provider_subscription_id is not null
       and new.status in ('active','trialing') and new.current_period_end > now() then
      -- the member changed plan: the gift goes with them, once. Days already added are part of what the change was worth.
      update private.gift_days d set restored_at = now()
       where d.user_id = old.user_id and d.provider = old.provider and d.subscription_id = old.provider_subscription_id
         and d.restored_at is null and (d.gift_until > now() or (d.extended_at is null and d.extend_to > now()))
      returning * into g;
      if found then
        insert into private.gift_days (user_id, provider, subscription_id, gift_until, gift_status, gift_plan, gift_reason, extend_to, extended_at)
        values (new.user_id, new.provider, new.provider_subscription_id, g.gift_until, g.gift_status, g.gift_plan, g.gift_reason,
                date_trunc('second', new.current_period_end + case when g.extended_at is null then greatest(g.extend_to - old.current_period_end, interval '0') else interval '0' end), g.extended_at)
        on conflict do nothing;
      end if;
    elsif old.provider in ('paddle','google_play') and new.provider = old.provider
       and new.provider_subscription_id is not distinct from old.provider_subscription_id
       and not (new.status in ('active','trialing','past_due') and coalesce(new.current_period_end > now(), false)) then
      select * into g from private.gift_days d
       where d.user_id = old.user_id and d.provider = old.provider
         and d.subscription_id = old.provider_subscription_id and d.gift_until > now() and d.restored_at is null;   -- given back once only
      if found then
        new.provider := 'admin'; new.status := g.gift_status; new.plan_code := g.gift_plan;
        new.current_period_end := g.gift_until; new.cancel_at_period_end := true; new.reason := g.gift_reason;
        new.provider_customer_id := null; new.provider_subscription_id := null;
        update private.gift_days d set restored_at = now()
         where d.user_id = g.user_id and d.provider = g.provider and d.subscription_id = g.subscription_id;
      end if;
    end if;
  exception when others then
    raise warning 'entitlements_gift: %', sqlerrm;
  end;
  return new;
end $$;
revoke all on function private.entitlements_gift() from public;
create or replace trigger entitlements_gift before update on public.entitlements
  for each row execute function private.entitlements_gift();

-- For the payment functions only: the date still to be asked for, and marking it done.
create or replace function public.gift_days_due(p_provider text, p_subscription_id text) returns timestamptz
language sql stable security definer set search_path to '' as $$
  select d.extend_to from private.gift_days d
   where d.provider = p_provider and d.subscription_id = p_subscription_id
     and d.extended_at is null and d.failed_at is null and d.restored_at is null and d.extend_to > now()
   order by d.created_at limit 1
$$;
create or replace function public.gift_days_done(p_provider text, p_subscription_id text) returns void
language sql security definer set search_path to '' as $$
  update private.gift_days d set extended_at = now()
   where d.provider = p_provider and d.subscription_id = p_subscription_id and d.extended_at is null and d.restored_at is null
$$;
create or replace function public.gift_days_failed(p_provider text, p_subscription_id text, p_why text) returns void
language sql security definer set search_path to '' as $$
  update private.gift_days d set failed_at = now(), failed_why = left(p_why, 200)
   where d.provider = p_provider and d.subscription_id = p_subscription_id and d.extended_at is null and d.restored_at is null
$$;
-- A cancel can arrive before the delayed "active" message of the same plan. Remembered, so that the older message
-- cannot start a plan that is already over. Does nothing unless the member is on a live gift.
create or replace function public.gift_plan_stopped(p_user_id uuid, p_provider text, p_subscription_id text, p_at timestamptz) returns void
language sql security definer set search_path to '' as $$
  insert into private.gift_days as d (user_id, provider, subscription_id, gift_until, gift_status, gift_plan, gift_reason, extend_to, restored_at, stopped_at)
  select e.user_id, p_provider, p_subscription_id, e.current_period_end, e.status, e.plan_code, e.reason, e.current_period_end, now(), p_at
    from public.entitlements e
   where e.user_id = p_user_id and e.kind = 'subscription' and e.provider = 'admin'
     and e.status in ('active','trialing','past_due') and e.current_period_end > now()
  on conflict (user_id, provider, subscription_id) do update set stopped_at = greatest(d.stopped_at, excluded.stopped_at)
$$;
revoke all on function public.gift_plan_stopped(uuid,text,text,timestamptz) from public, anon, authenticated;
grant execute on function public.gift_plan_stopped(uuid,text,text,timestamptz) to service_role;
revoke all on function public.gift_days_due(text,text), public.gift_days_done(text,text), public.gift_days_failed(text,text,text) from public, anon, authenticated;
grant execute on function public.gift_days_due(text,text), public.gift_days_done(text,text), public.gift_days_failed(text,text,text) to service_role;
