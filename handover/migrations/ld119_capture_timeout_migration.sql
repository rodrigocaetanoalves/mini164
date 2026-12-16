-- LD-119 (16 Dec 2026): the 12:35 UTC price capture failed with "canceling statement due to statement timeout".
-- The call comes through PostgREST as service_role. service_role has no statement_timeout of its own, so the
-- session keeps the authenticator role's 8 s limit. The capture now reads the bigger prices.json with KidBX,
-- and capture_shop_prices took longer than 8 s (the statement was cancelled at 12:35:12 UTC).
-- Smallest fix: give this one function its own statement_timeout. The body, owner and grants are unchanged.
-- Backup of the definition before: ld119_capture_shop_prices_before.sql

alter function public.capture_shop_prices(jsonb) set statement_timeout = '120s';

-- Applied 16 Dec 2026 about 12:48 UTC. Rerun of the capture by private.run_job('price-capture') at 12:48:28 UTC succeeded:
-- 21 shops, 11,165 rows inserted, capture_shop_prices took 15.7 s.
