-- LD-116 rollback: want-list price-drop alerts. Backup table backup.paywall_config_20261215_ld116 is kept.
select cron.unschedule(jobid) from cron.job where jobname = 'mymini164-price-drop-alerts';
drop function if exists private.price_drop_alerts_run(boolean);
drop function if exists private.price_drop_alerts_plan();
drop table if exists private.price_drop_alert_log;
alter table public.paywall_config drop column if exists price_drop_alerts_enabled;
-- Notifications already created (payload source 'price_drop') stay; none exist while the flag is off.
-- To remove any: delete from public.notifications where payload ->> 'source' = 'price_drop';
