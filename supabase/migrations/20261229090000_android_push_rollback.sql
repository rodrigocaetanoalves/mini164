-- Not run. Undoes the live migration 20261229000356 (android_push). Puts back what was live on 28 Dec 2026. Android tokens are removed (phones register again if this goes live once more);
-- iPhone tokens are not touched.
begin;
set local lock_timeout = '5s';
lock table public.push_tokens in access exclusive mode;      -- no phone can register half way through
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

  IF NOT EXISTS (SELECT 1 FROM public.push_tokens pt WHERE pt.user_id = NEW.user_id AND pt.platform = 'ios') THEN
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

  RETURN jsonb_build_object(
    'badge', v_unread_notifs + v_unread_msgs + v_waiting_reqs,
    'unread_notifications', v_unread_notifs,
    'messages_unread_total', v_unread_msgs,
    'waiting_requests', v_waiting_reqs,
    'release_alerts', v_release_alerts,
    'actor_name', v_actor_name,
    'tokens', v_tokens
  );
END
$function$;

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
  IF v_platform <> 'ios' THEN
    RAISE EXCEPTION 'unsupported platform' USING ERRCODE = '22023';
  END IF;
  IF v_env NOT IN ('sandbox', 'production') THEN
    RAISE EXCEPTION 'invalid environment' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.push_tokens (user_id, token, platform, environment, device_name, last_seen_at)
  VALUES (v_uid, v_token, v_platform, v_env, v_device, now())
  ON CONFLICT (token) DO UPDATE SET
    user_id = v_uid,
    platform = EXCLUDED.platform,
    environment = EXCLUDED.environment,
    device_name = COALESCE(EXCLUDED.device_name, public.push_tokens.device_name),
    last_seen_at = now();
END
$function$;

delete from public.push_tokens where platform = 'android';
alter table public.push_tokens drop constraint push_tokens_platform_check;
alter table public.push_tokens add constraint push_tokens_platform_check check (platform = 'ios');
commit;
