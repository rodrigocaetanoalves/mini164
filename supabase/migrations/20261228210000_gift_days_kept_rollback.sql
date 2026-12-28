-- Undoes 20261228210000_gift_days_kept.sql. Put the earlier billing-webhook and create-checkout-session back first.
-- The table is kept on purpose: it says who was promised which days.
drop trigger if exists entitlements_gift on public.entitlements;
drop function if exists private.entitlements_gift();
drop function if exists public.gift_days_due(text,text);
drop function if exists public.gift_days_done(text,text);
drop function if exists public.gift_days_failed(text,text,text);
drop function if exists public.gift_plan_stopped(uuid,text,text,timestamptz);
