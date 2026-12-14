-- Plan A, applied switched off. paywall_config.plan_a defaults to false.
-- While it is false, collection_allowance and the car cap behave as before.
-- No Paddle object is created or changed. No entitlement row is written.
-- public.user_lists and public.car_reviews are not touched.

ALTER TABLE public.paywall_config
  ADD COLUMN plan_a boolean NOT NULL DEFAULT false;

COMMENT ON COLUMN public.paywall_config.plan_a IS
  'Plan A switch. False: free cap stays free_cap (25) and nothing new is shown. True: free allowance is 100 plus 25 per qualified referral, up to 250, and the page may gate Collector features.';

CREATE TABLE public.plan_a_codes (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  code text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT plan_a_codes_code_chk CHECK (code ~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8}$')
);

CREATE TABLE public.plan_a_referrals (
  referred_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  referrer_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  code text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  rewarded_at timestamptz,
  CONSTRAINT plan_a_referrals_not_self CHECK (referrer_id <> referred_id)
);

CREATE INDEX plan_a_referrals_referrer_idx
  ON public.plan_a_referrals (referrer_id);

COMMENT ON TABLE public.plan_a_codes IS
  'One invite code per member. Created only while Plan A is on.';

COMMENT ON TABLE public.plan_a_referrals IS
  'One row per friend. A reward is latched once, when that friend is a new account with a verified email and at least 10 counted cars.';

ALTER TABLE public.plan_a_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_a_referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_a_codes FORCE ROW LEVEL SECURITY;
ALTER TABLE public.plan_a_referrals FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.plan_a_codes FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.plan_a_referrals FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION private.plan_a_bonus_slots(p_uid uuid)
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO ''
AS $$
  SELECT CASE
    WHEN p_uid IS NULL OR p_uid IS DISTINCT FROM (SELECT auth.uid()) THEN 0
    ELSE LEAST(150, 25 * (
      SELECT count(*)::integer
        FROM public.plan_a_referrals r
       WHERE r.referrer_id = p_uid
         AND r.rewarded_at IS NOT NULL
    ))
  END
$$;

REVOKE ALL ON FUNCTION private.plan_a_bonus_slots(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.plan_a_bonus_slots(uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION private.collection_allowance(p_uid uuid)
RETURNS integer
LANGUAGE sql
STABLE
SET search_path TO ''
AS $$
  SELECT CASE
    WHEN EXISTS (
      SELECT 1 FROM public.entitlements e
       WHERE e.user_id = p_uid
         AND e.kind = 'founding'
         AND e.status = 'active')
    THEN NULL
    WHEN EXISTS (
      SELECT 1 FROM public.entitlements e
       WHERE e.user_id = p_uid
         AND e.kind = 'subscription'
         AND e.status IN ('active', 'trialing', 'past_due')
         AND e.current_period_end > now())
    THEN NULL
    WHEN COALESCE((SELECT c.plan_a FROM public.paywall_config c WHERE c.id = 1), false)
    THEN LEAST(250, 100 + private.plan_a_bonus_slots(p_uid))
    ELSE (SELECT c.free_cap FROM public.paywall_config c WHERE c.id = 1)
  END
$$;

CREATE OR REPLACE FUNCTION public.my_paywall_status()
RETURNS jsonb
LANGUAGE sql
STABLE
SET search_path TO ''
AS $$
  SELECT jsonb_build_object(
    'enforcing', c.enforcing,
    'free_cap', c.free_cap,
    'plan_a', c.plan_a,
    'referral_slots', CASE
      WHEN c.plan_a THEN private.plan_a_bonus_slots((SELECT auth.uid()))
      ELSE 0 END,
    'social_free', true,
    'held', (SELECT count(*) FROM public.user_cars u
              WHERE u.user_id = (SELECT auth.uid())
                AND u.status IN (1, 2)),
    'allowance', private.collection_allowance((SELECT auth.uid())),
    'state', private.account_state_for((SELECT auth.uid())),
    'founding_badge_name', c.founding_badge_name)
  FROM public.paywall_config c
  WHERE c.id = 1
$$;

CREATE OR REPLACE FUNCTION private.plan_a_new_code()
RETURNS text
LANGUAGE plpgsql
SET search_path TO ''
AS $$
DECLARE
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  made text;
  n int;
  i int;
BEGIN
  FOR n IN 1..20 LOOP
    made := '';
    FOR i IN 1..8 LOOP
      made := made || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    END LOOP;
    IF NOT EXISTS (SELECT 1 FROM public.plan_a_codes c WHERE c.code = made) THEN
      RETURN made;
    END IF;
  END LOOP;
  RAISE EXCEPTION 'plan_a_code_exhausted';
END
$$;

REVOKE ALL ON FUNCTION private.plan_a_new_code() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION private.plan_a_consider(p_referred uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $$
DECLARE
  v_referrer uuid;
  v_rewarded timestamptz;
  v_email text;
  v_confirmed timestamptz;
  v_referrer_email text;
  v_cars integer;
BEGIN
  IF NOT COALESCE((SELECT c.plan_a FROM public.paywall_config c WHERE c.id = 1), false) THEN
    RETURN;
  END IF;
  IF p_referred IS NULL THEN
    RETURN;
  END IF;
  SELECT r.referrer_id, r.rewarded_at
    INTO v_referrer, v_rewarded
    FROM public.plan_a_referrals r
   WHERE r.referred_id = p_referred;
  IF NOT FOUND OR v_rewarded IS NOT NULL OR v_referrer = p_referred THEN
    RETURN;
  END IF;
  SELECT u.email, u.email_confirmed_at
    INTO v_email, v_confirmed
    FROM auth.users u
   WHERE u.id = p_referred;
  IF v_confirmed IS NULL THEN
    RETURN;
  END IF;
  SELECT u.email INTO v_referrer_email FROM auth.users u WHERE u.id = v_referrer;
  IF v_email IS NOT NULL AND v_referrer_email IS NOT NULL
     AND lower(v_email) = lower(v_referrer_email) THEN
    RETURN;
  END IF;
  SELECT count(*)::integer INTO v_cars
    FROM public.user_cars c
   WHERE c.user_id = p_referred
     AND c.status IN (1, 2);
  IF COALESCE(v_cars, 0) < 10 THEN
    RETURN;
  END IF;
  UPDATE public.plan_a_referrals r
     SET rewarded_at = now()
   WHERE r.referred_id = p_referred
     AND r.rewarded_at IS NULL;
END
$$;

REVOKE ALL ON FUNCTION private.plan_a_consider(uuid) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION private.plan_a_on_car()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    PERFORM private.plan_a_consider(OLD.user_id);
    RETURN OLD;
  END IF;
  PERFORM private.plan_a_consider(NEW.user_id);
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING 'plan_a_on_car: %', SQLERRM;
  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END
$$;

REVOKE ALL ON FUNCTION private.plan_a_on_car() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS plan_a_on_car ON public.user_cars;
CREATE TRIGGER plan_a_on_car
  AFTER INSERT OR UPDATE OR DELETE ON public.user_cars
  FOR EACH ROW
  EXECUTE FUNCTION private.plan_a_on_car();

CREATE OR REPLACE FUNCTION private.plan_a_attach(p_code text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_code text := upper(regexp_replace(coalesce(p_code, ''), '\s', '', 'g'));
  v_referrer uuid;
  v_code_at timestamptz;
  v_created timestamptz;
  v_email text;
  v_referrer_email text;
BEGIN
  IF NOT COALESCE((SELECT c.plan_a FROM public.paywall_config c WHERE c.id = 1), false) THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'not_enabled');
  END IF;
  IF v_uid IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'not_signed_in');
  END IF;
  IF v_code !~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8}$' THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'unknown_code');
  END IF;
  SELECT c.user_id, c.created_at INTO v_referrer, v_code_at
    FROM public.plan_a_codes c
   WHERE c.code = v_code;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'unknown_code');
  END IF;
  IF v_referrer = v_uid THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'own_code');
  END IF;
  SELECT u.created_at, u.email INTO v_created, v_email
    FROM auth.users u
   WHERE u.id = v_uid;
  IF v_created IS NULL OR v_created < v_code_at OR v_created < now() - interval '24 hours' THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'existing_account');
  END IF;
  SELECT u.email INTO v_referrer_email FROM auth.users u WHERE u.id = v_referrer;
  IF v_email IS NOT NULL AND v_referrer_email IS NOT NULL
     AND lower(v_email) = lower(v_referrer_email) THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'own_code');
  END IF;
  IF EXISTS (SELECT 1 FROM public.plan_a_referrals r WHERE r.referred_id = v_uid) THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'already_attached');
  END IF;
  INSERT INTO public.plan_a_referrals (referred_id, referrer_id, code)
  VALUES (v_uid, v_referrer, v_code);
  RETURN jsonb_build_object('ok', true);
END
$$;

REVOKE ALL ON FUNCTION private.plan_a_attach(text) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION private.plan_a_summary()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_on boolean;
  v_code text;
  v_friends integer;
  v_rewarded integer;
  v_extra integer;
  v_friend uuid;
  n int;
BEGIN
  SELECT COALESCE(c.plan_a, false) INTO v_on
    FROM public.paywall_config c
   WHERE c.id = 1;
  IF NOT COALESCE(v_on, false) THEN
    RETURN jsonb_build_object('enabled', false);
  END IF;
  IF v_uid IS NULL THEN
    RETURN jsonb_build_object('enabled', true, 'signed_in', false);
  END IF;
  FOR n IN 1..5 LOOP
    EXIT WHEN EXISTS (SELECT 1 FROM public.plan_a_codes c WHERE c.user_id = v_uid);
    BEGIN
      INSERT INTO public.plan_a_codes (user_id, code)
      VALUES (v_uid, private.plan_a_new_code());
    EXCEPTION WHEN unique_violation THEN
      NULL;
    END;
  END LOOP;
  SELECT c.code INTO v_code FROM public.plan_a_codes c WHERE c.user_id = v_uid;
  PERFORM private.plan_a_consider(v_uid);
  FOR v_friend IN
    SELECT r.referred_id
      FROM public.plan_a_referrals r
     WHERE r.referrer_id = v_uid
       AND r.rewarded_at IS NULL
  LOOP
    PERFORM private.plan_a_consider(v_friend);
  END LOOP;
  SELECT count(*)::integer,
         count(*) FILTER (WHERE r.rewarded_at IS NOT NULL)::integer
    INTO v_friends, v_rewarded
    FROM public.plan_a_referrals r
   WHERE r.referrer_id = v_uid;
  v_extra := LEAST(150, 25 * COALESCE(v_rewarded, 0));
  RETURN jsonb_build_object(
    'enabled', true,
    'signed_in', true,
    'code', v_code,
    'link', 'https://mymini164.com/?invite=' || v_code,
    'base', 100,
    'each', 25,
    'max_free', 250,
    'friends', COALESCE(v_friends, 0),
    'rewarded', COALESCE(v_rewarded, 0),
    'extra_slots', v_extra,
    'allowance', private.collection_allowance(v_uid)
  );
END
$$;

REVOKE ALL ON FUNCTION private.plan_a_summary() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.plan_a_attach(p_code text)
RETURNS jsonb
LANGUAGE sql
SECURITY INVOKER
SET search_path TO ''
AS $$
  SELECT private.plan_a_attach(p_code)
$$;

CREATE OR REPLACE FUNCTION public.plan_a_summary()
RETURNS jsonb
LANGUAGE sql
SECURITY INVOKER
SET search_path TO ''
AS $$
  SELECT private.plan_a_summary()
$$;

REVOKE ALL ON FUNCTION public.plan_a_attach(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.plan_a_summary() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.plan_a_attach(text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.plan_a_summary() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.plan_a_attach(text) TO authenticated;
GRANT EXECUTE ON FUNCTION private.plan_a_summary() TO authenticated;
