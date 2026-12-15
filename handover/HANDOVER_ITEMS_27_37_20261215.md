# Handover: items 27 to 37, 15 December 2026 (database only)

Project Mini164 (zxemttgikhcusnxlfhjs). No index.html, repo or members' data changed. Files are in /workspace/mymini164-backups/.

Item 28 market_daily_metrics (done earlier): columns mid_low, mid_high, n_sources, newest_obs, confidence on public.market_daily_metrics and public.market_daily_metrics_shown. Check: select confidence, count(*) from public.market_daily_metrics_shown group by 1;  Backup: backup.market_daily_metrics_20261215_conf.

Item 29 freshness: private.enforce_market_freshness(p_dry_run boolean default false), cron job 14 mymini164-market-freshness at 03:45 UTC via private.run_job('freshness'). Stale rows are set excluded=true, exclude_why='stale' (so every metric already ignores them); delete_on_end sources have stale rows deleted. Rule values live in market_sources.max_age_hours (null = never stale) and delete_on_end; all are currently null/false, so the first run changed 0 rows. Check: select private.enforce_market_freshness(true); select * from private.job_runs where job_name='freshness'. Backup: backup.market_observations_20261215_fresh.

Item 31 coverage: public.admin_price_coverage() (admin only), first row ALL BRANDS then per brand: total_cars, no_shop_price, one_source_only, newest_older_than_90d. Counts released, not cancelled, not held back catalogue cars; a shop price is a non-excluded retail observation. Check: select * from public.admin_price_coverage() while signed in as admin (in SQL as postgres it is refused).

Item 27 barcodes: public.barcode_staging (admin select, admin update of status only), filled once from EAN/UPC codes in market_observations.source_url (check digit validated, no websites fetched). Nothing written to the catalogue. Check: select kind, status, count(*) from public.barcode_staging group by 1,2;

Item 19 market_sources: 11 shop rows already present with terms_status (all 'unknown', max_age_hours null, delete_on_end false). No change in this batch. Check: select id, name, terms_status, max_age_hours, delete_on_end from public.market_sources.

Item 32 daily run logging: private.job_runs, private.run_job(text), private.job_runs_reconcile(), public.admin_job_runs(p_days int default 7) (admin only). Cron jobs 6, 7, 8 (price-capture), 9 (retail-metrics), 12 (fx-refresh), 13 (daily-metrics), 14 (freshness) now call private.run_job(...). Job 15 mymini164-job-reconcile runs every 20 minutes and confirms the http result of the capture and fx jobs (they are sent asynchronously). Check: select * from private.job_runs order by id desc limit 20. Original job commands: cron_jobs_before_20261215.sql; table copy backup.cron_job_20261215_joblog.

Item 37 advisors: performance advisor listed no auth_rls_initplan, no duplicate index. A scan of all 143 policies in public and private found every auth.uid() already wrapped, so no policy was changed (all saved in rls_policies_before_20261215.sql). One unindexed foreign key fixed: entitlements_plan_code_idx on public.entitlements(plan_code). Check: select indexname from pg_indexes where indexname='entitlements_plan_code_idx';

Observation for Claude: the 01:35 UTC price capture on 15 December inserted 0 rows because the prices file it reads is dated 2026-12-14T11:41Z. Nothing newer than 14 December exists in market_observations, so there are no 15 December metrics yet. Check: select max(observed_on) from public.market_observations;
