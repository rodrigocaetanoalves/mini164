# LD-116 want-list price-drop alerts (backend), 15 December 2026

State: built, switched OFF. Nothing is shown to members until Rodrigo says yes.

Flag: public.paywall_config.price_drop_alerts_enabled (default false). To turn on (Rodrigo's yes only): update public.paywall_config set price_drop_alerts_enabled = true where id = 1;
Cron: mymini164-price-drop-alerts, 5 21 * * * (pg_cron, GMT, after the 20:35 capture). Runs private.price_drop_alerts_run(false), which does nothing while the flag is false.
Dry run any time: select private.price_drop_alerts_run(true); (counts only, works with the flag off).

Rules built in:
- Want list: user_cars.want > 0 and status = 0. Ceiling: user_cars.data.mx (GBP number). No ceiling, no alert.
- Shop price: market_observations kind retail, not excluded, price_gbp set, listing_tag normal or chase, shop active, written within the shop's max_age_hours. Cheapest shop per member and car.
- Plan: account_state_for in subscriber or founding (the same entitlements check the paywall uses).
- Dedupe: private.price_drop_alert_log, one row per member and car. New alert only if the price is lower than the last alerted price, or 7 days have passed.
- Output: one row in public.notifications (kind catalogue, payload.source price_drop, payload.car, shop, price_gbp, text). No email.
- Not done: the app does not yet draw payload.source price_drop specially (the text and car link use the existing catalogue notification display). Opt-out preference not added (notification_prefs untouched).

Backup: backup.paywall_config_20261215_ld116 (table altered). Rollback: handover/migrations/ld116_price_drop_alerts_rollback_20261215.sql and /workspace/mymini164-backups/.
Not touched: public.user_lists, public.car_reviews, user_cars rows, notifications table definition.
