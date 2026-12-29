-- Instant notifications on Android: the server may hold an Android phone's token and tell push-send about it.
-- The iPhone side stays as it is: push_user_context still gives the iPhone tokens under 'tokens' and nothing else there;
-- the Android ones are a list of their own, 'android_tokens', which the push-send live today does not read.
-- So this and the new push-send can go live in either order. The three functions are the live ones of 28 Dec 2026
-- with only the lines for Android changed, and in register_push_token a limit of 10 iPhones and 10 Android phones for each member.
-- LIVE since 29 Dec 2026, 00:03 UTC. Its version in the live database is 20261229000356 (name android_push), not the number in this file name.
-- Do not apply it again. No row changes when this runs. Rollback: 20261229090000_android_push_rollback.sql
begin;
alter table public.push_tokens drop constraint push_tokens_platform_check;
alter table public.push_tokens add constraint push_tokens_platform_check check (platform in ('ios', 'android'));

CREATE OR REPLACE FUNCTION public.register_push_token(p_token text, p_platform text DEFAULT 'ios'::text, p_environment text DEFAULT 'production'::text, p_device_name text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_token text := btrim(coalesce(p_token, ''));
  v_platform text := lower(btrim(coalesce(p_platform, '')));
  v_env text := lower(btrim(coalesce(p_environment, '')));
  v_device text := nullif(left(btrim(coalesce(p_device_name, '')), 120), '');
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'sign in required' USING ERRCODE = '42501';
  END IF;
  IF length(v_token) < 16 OR length(v_token) > 512 THEN
    RAISE EXCEPTION 'invalid push token' USING ERRCODE = '22023';
  END IF;
  IF v_platform NOT IN ('ios', 'android') THEN
    RAISE EXCEPTION 'unsupported platform' USING ERRCODE = '22023';
  END IF;
  IF v_env NOT IN ('sandbox', 'production') THEN
    RAISE EXCEPTION 'invalid environment' USING ERRCODE = '22023';
  END IF;

  -- One phone of a member at a time, so two starting together count each other.
  PERFORM pg_advisory_xact_lock(hashtextextended('push_tokens:' || v_uid::text, 0));

  INSERT INTO public.push_tokens (user_id, token, platform, environment, device_name, last_seen_at)
  VALUES (v_uid, v_token, v_platform, v_env, v_device, now())
  ON CONFLICT (token) DO UPDATE SET
    user_id = v_uid,
    platform = EXCLUDED.platform,
    environment = EXCLUDED.environment,
    device_name = COALESCE(EXCLUDED.device_name, public.push_tokens.device_name),
    last_seen_at = now();

  -- A member keeps the 10 iPhones and the 10 Android phones seen last, so neither kind pushes out the other;
  -- the one registering now always stays.
  -- A phone dropped here that is still in use registers again at its next start.
  DELETE FROM public.push_tokens pt
  WHERE pt.user_id = v_uid AND pt.platform = v_platform
    AND pt.id NOT IN (
      SELECT k.id FROM public.push_tokens k
      WHERE k.user_id = v_uid AND k.platform = v_platform
      ORDER BY (k.token = v_token) DESC, k.last_seen_at DESC, k.created_at DESC, k.id
      LIMIT 10
    );
END
$function$;

CREATE OR REPLACE FUNCTION public.push_user_context(p_user_id uuid, p_actor_id uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_unread_notifs integer;
  v_unread_msgs integer;
  v_waiting_reqs integer;
  v_release_alerts boolean;
  v_actor_name text;
  v_tokens jsonb;
  v_android jsonb;
BEGIN
  SELECT count(*)::integer INTO v_unread_notifs
  FROM public.notifications n
  WHERE n.user_id = p_user_id
    AND n.read_at IS NULL
    AND (n.actor_id IS NULL OR NOT private.blocked_between(n.user_id, n.actor_id));

  SELECT coalesce(sum(x.unread), 0)::integer INTO v_unread_msgs
  FROM (
    SELECT (
      SELECT count(*)
      FROM public.messages m
      WHERE m.conversation_id = c.id
        AND m.sender_id <> p_user_id
        AND m.hidden_at IS NULL
        AND m.created_at > coalesce(s.last_read_at, '-infinity'::timestamptz)
    ) AS unread
    FROM public.conversations c
    LEFT JOIN public.conversation_members_state s
      ON s.conversation_id = c.id AND s.user_id = p_user_id
    WHERE p_user_id IN (c.user_a, c.user_b)
      AND s.archived_at IS NULL
      AND s.declined_at IS NULL
      AND NOT private.blocked_between(c.user_a, c.user_b)
  ) x;

  SELECT count(*)::integer INTO v_waiting_reqs
  FROM public.conversations c
  LEFT JOIN public.conversation_members_state s
    ON s.conversation_id = c.id AND s.user_id = p_user_id
  WHERE p_user_id IN (c.user_a, c.user_b)
    AND c.status = 'request'
    AND c.requested_by IS DISTINCT FROM p_user_id
    AND s.archived_at IS NULL
    AND s.declined_at IS NULL
    AND NOT private.blocked_between(c.user_a, c.user_b);

  SELECT coalesce(
    (SELECT np.release_alerts FROM public.notification_prefs np WHERE np.user_id = p_user_id),
    true
  ) INTO v_release_alerts;

  IF p_actor_id IS NOT NULL THEN
    SELECT coalesce(nullif(btrim(pr.display_name), ''), pr.username)
    INTO v_actor_name
    FROM public.profiles pr
    WHERE pr.id = p_actor_id;
  END IF;

  SELECT coalesce(
    jsonb_agg(jsonb_build_object('token', pt.token, 'environment', pt.environment)),
    '[]'::jsonb
  ) INTO v_tokens
  FROM public.push_tokens pt
  WHERE pt.user_id = p_user_id AND pt.platform = 'ios';

  SELECT coalesce(jsonb_agg(jsonb_build_object('token', pt.token)), '[]'::jsonb) INTO v_android
  FROM public.push_tokens pt
  WHERE pt.user_id = p_user_id AND pt.platform = 'android';

  RETURN jsonb_build_object(
    'badge', v_unread_notifs + v_unread_msgs + v_waiting_reqs,
    'unread_notifications', v_unread_notifs,
    'messages_unread_total', v_unread_msgs,
    'waiting_requests', v_waiting_reqs,
    'release_alerts', v_release_alerts,
    'actor_name', v_actor_name,
    'tokens', v_tokens,
    'android_tokens', v_android
  );
END
$function$;

-- 'created_at' lets the phone see that its own 15 minute check has announced the same thing already.
CREATE OR REPLACE FUNCTION private.dispatch_push_notification()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_secret text;
BEGIN
  IF NEW.read_at IS NOT NULL THEN
    RETURN NEW;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.push_tokens pt WHERE pt.user_id = NEW.user_id AND pt.platform IN ('ios', 'android')) THEN
    RETURN NEW;
  END IF;

  SELECT js.secret INTO v_secret FROM private.job_secret js WHERE js.name = 'push_send';
  IF v_secret IS NULL THEN
    RETURN NEW;
  END IF;

  BEGIN
    PERFORM net.http_post(
      url := 'https://zxemttgikhcusnxlfhjs.supabase.co/functions/v1/push-send',
      headers := jsonb_build_object(
        'content-type', 'application/json',
        'x-job-secret', v_secret
      ),
      body := jsonb_build_object(
        'notification_id', NEW.id,
        'created_at', NEW.created_at,
        'user_id', NEW.user_id,
        'kind', NEW.kind,
        'actor_id', NEW.actor_id,
        'payload', coalesce(NEW.payload, '{}'::jsonb)
      ),
      timeout_milliseconds := 5000
    );
  EXCEPTION WHEN OTHERS THEN
    NULL;
  END;

  RETURN NEW;
END
$function$;
commit;
