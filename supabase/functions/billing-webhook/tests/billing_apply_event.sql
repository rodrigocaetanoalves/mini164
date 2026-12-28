-- Copy of the live function (28 Dec 2026), for the tests only.
CREATE OR REPLACE FUNCTION public.billing_apply_event(p_provider text, p_event_id text, p_event_type text, p_livemode boolean, p_user_id uuid, p_ent jsonb)
 RETURNS text
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare
  v_rows     integer;
  v_old      public.entitlements%rowtype;
  v_status   text;
  v_end      timestamptz;
  v_seen     timestamptz;
  v_outcome  text;
begin
  if p_provider not in ('stripe','paddle','app_store','google_play') then
    raise exception 'unknown provider %', p_provider;
  end if;
  insert into public.billing_events (provider, event_id, event_type, livemode, user_id)
  values (p_provider, p_event_id, p_event_type, coalesce(p_livemode, false), p_user_id)
  on conflict (provider, event_id) do nothing;
  get diagnostics v_rows = row_count;
  if v_rows = 0 then
    return 'duplicate';
  end if;

  if p_user_id is null or p_ent is null then
    v_outcome := 'ignored';
  else
    v_status := p_ent->>'status';
    v_end    := (p_ent->>'current_period_end')::timestamptz;
    v_seen   := coalesce((p_ent->>'observed_at')::timestamptz, now());
    select * into v_old from public.entitlements
     where user_id = p_user_id and kind = 'subscription' for update;
    if found and v_old.provider <> p_provider
       and v_old.status in ('active','trialing','past_due') and v_old.current_period_end > now()
       and not (v_status in ('active','trialing','past_due') and v_end > now()) then
      -- never let one provider's lapse cancel another provider's live grant
      v_outcome := 'kept_other_provider';
    elsif found and v_old.provider = p_provider and v_old.source_observed_at > v_seen then
      v_outcome := 'stale';
    else
      insert into public.entitlements as e
        (user_id, kind, provider, status, plan_code, provider_customer_id,
         provider_subscription_id, current_period_end, cancel_at_period_end,
         source_observed_at, last_event_id, reason)
      values
        (p_user_id, 'subscription', p_provider, v_status,
         nullif(p_ent->>'plan_code',''), p_ent->>'customer_id', p_ent->>'subscription_id',
         v_end, coalesce((p_ent->>'cancel_at_period_end')::boolean, false),
         v_seen, p_event_id, p_event_type)
      on conflict (user_id, kind) do update set
         provider                 = excluded.provider,
         status                   = excluded.status,
         plan_code                = excluded.plan_code,
         provider_customer_id     = excluded.provider_customer_id,
         provider_subscription_id = excluded.provider_subscription_id,
         current_period_end       = excluded.current_period_end,
         cancel_at_period_end     = excluded.cancel_at_period_end,
         source_observed_at       = excluded.source_observed_at,
         last_event_id            = excluded.last_event_id,
         reason                   = excluded.reason;
      v_outcome := 'applied';
    end if;
  end if;

  update public.billing_events set outcome = v_outcome, processed_at = now()
   where provider = p_provider and event_id = p_event_id;
  return v_outcome;
end
$function$
;
