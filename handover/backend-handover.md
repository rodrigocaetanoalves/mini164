# myMINI164 backend handover

Written 23 December 2026 by the Lead Developer. Read only: nothing in Supabase, GitHub, Paddle or any other service was changed for this document. No secret values are written here, only secret names.

Home: handover/backend-handover.md in the mini164 repository, beside the earlier handover notes.

Sources: the live Supabase project Mini164 (ref zxemttgikhcusnxlfhjs, London), read through the Supabase connector on 23 December 2026; the public repository rodrigocaetanoalves/mini164 at main commit 0e0705a25 (23 December 2026, 16:56 UTC, 11:56 New York time); the live site bundle p/app-abd13453b660.js; the earlier notes handover/OPERATIONS_HANDOVER.md (18 December 2026) and handover/REBUILD.md (13 December 2026) in the repository; and an earlier site and Drive note from 1 December 2026 kept on the Lead Developer's computer.

Times: pg_cron runs in GMT, which is UTC. GitHub schedules are UTC. In December, New York time is UTC minus 5 hours.

Counts at the time of writing:

- public schema: 71 tables and 6 views
- private schema: 19 tables
- backup schema: 60 tables (copies taken before changes)
- database functions: 271 (166 in public, 105 in private), of which 34 return trigger
- edge functions: 14
- pg_cron jobs: 18, of which 17 active (shop-basis added and daily-metrics paused on 28 December 2026)
- triggers on public, private and auth tables: 47
- GitHub Actions workflows on main: 4, plus the built-in Pages build
- accounts: 15 auth users, 15 profiles, 970 user_cars rows

## Roles from 23 December 2026

From 23 December 2026, Rodrigo has made Claude Code (the native app session) the main developer of the app and the website. It is staged, and only stage 1 is in force now.

Stage 1, in force: Claude Code is the lead and the gate. Every change to the website, the database, the server functions or the apps comes to Claude Code for review before it goes live, whoever wrote it: a pull request, or the SQL with its rollback. Claude Code reads it, then asks Rodrigo for the go-ahead, then checks the live result. This replaces any line in this handover that says the Lead Developer may put a change live and tell Rodrigo afterwards. From now on nothing goes live, and no stored member data is changed, without that review and Rodrigo's go-ahead, except a rollback of something that has just gone wrong, which the Lead Developer does first and reports at once.

The Lead Developer carries on doing the hands-on website and database work and keeps its routines (shop stock and price check, new missing-car and correction reports). Claude in Cowork keeps catalogue rows and takes website tasks only when handed one.

Stage 2, not started: Claude Code writes the website's code through pull requests and the Lead Developer reviews.

Stage 3, not started: database changes by Claude Code, each with a rollback and Rodrigo's OK; the Lead Developer reviews and keeps its routines.

Rules at every stage: one writer per thing; nobody approves their own work; real members worldwide, so copy rows before changing stored data, touch only the named rows, keep unknown fields on save, and check the live result.

## 1. Tables and views

Row level security (RLS) is on for every table in public and private. "No policy" means RLS is on and there is no policy, so browsers and signed-in members cannot read or write the table directly; only the service role and security definer functions can. Unless a line says otherwise, policies are for the signed-in role (authenticated). The signed-out role (anon) can select only one table, public.paywall_plans.

### 1.1 public schema, tables

Accounts and settings

- profiles: one row per account (display name, username, role, account state, bio). RLS: the owner or an admin may read and update; there is no insert or delete policy, the sign-up trigger creates the row.
- user_prefs: per-member app preferences as JSON. RLS: owner only, all four actions.
- user_privacy: who may see a member's collection, wishlist and activity, ranking opt-ins, message privacy. RLS: owner may insert and update; owner or admin may read. Since 28 December 2026 members cannot update excluded_from_rankings (a moderation flag) or user_id.
- member_settings: share_prices (leave the member out of anonymous price metrics), country, show_flag. RLS: owner only.
- notification_prefs: release_alerts switch per member. RLS: owner only.
- reserved_usernames: names nobody may claim. RLS: no policy.
- invoice_addresses: each member's private email import address token. RLS: owner may read; the token is made and rotated by RPCs.

Collections

- user_cars: a member's cars, one row per member per car number. The car itself is the JSON column data (state o, quantity q, copies cp, price paid pd in pounds, and so on). From 23 December 2026 a typed price also keeps pa (the amount as typed) and pc (its currency), and a typed worth keeps va and vc beside v, on the car and on each copy. status, qty, want, paid and is_custom are generated columns read from data; paid is taken from data.pd. RLS: owner only, all four actions.
- user_lists: custom lists. RLS: owner only.
- user_sales: a member's own sale records, feeding anonymous sold metrics. RLS: owner only.
- showcase_releases: cars a member pins on their profile. RLS: owner only.
- user_badges: badges earned, one row per member per badge. RLS: owner or admin may read; a member may insert only engine or backfill badges that are not honours; only an admin may update or delete.
- featured_badges: badges a member chooses to show. RLS: owner only.

Catalogue

- catalogue_releases: the published catalogue the rankings and scarcity divide by (104,092 rows today). RLS: signed-in members may read; only an admin may write.
- catalogue_meta: catalogue version and car count. RLS: as catalogue_releases.
- catalogue_publish_log: one row per publish (131 rows, latest 23 December 2026, 16:25 UTC, 11:25 New York time). RLS: as catalogue_releases.
- catalogue_aliases: old car number to new car number. RLS: as catalogue_releases.
- catalogue_submissions: "Can't find your car?" reports from members. RLS: a member inserts and reads their own, an admin reads and updates all, a member may delete their own while it is still new.
- catalogue_reports: "report a problem" corrections from members. RLS: same pattern as catalogue_submissions.
- barcode_staging: barcodes found in data already held, for review. RLS: admin read and update only.

Community

- follows: one-way follows. RLS: either side may read or delete; a member may insert only as the follower, not themself, and not across a block.
- friendships: one row per pair of friends. RLS: either friend may read or delete; no insert policy (made by accept_friend_request).
- friend_requests: friend requests and their state. RLS: sender or receiver may read; changes go through RPCs.
- user_blocks: one-way blocks. RLS: only the blocker may read, insert or delete.
- notifications: in-app notifications (kinds seen: badge, catalogue, follow, founding, friend_accepted, friend_request, like, message_request, news). RLS: owner may read, update and delete. Since 28 December 2026 members can update read_at only.
- collector_activity: activity feed items. RLS: owner may delete; read by the owner, or by friends when the owner's activity visibility is friends (and the matching public or follow rules).
- activity_likes, activity_comments: likes and comments on activity. RLS: no policy; reached only through the activity RPCs.
- conversations: one-to-one message threads. RLS: the two members may read; writes go through RPCs.
- conversation_members_state: last read, archived and declined state per member per thread. RLS: owner may read.
- messages: messages, optionally with an image. RLS: members of the thread may read messages that are not hidden.
- message_reports: member reports of messages. RLS: no policy; admin RPCs only.
- push_tokens: device push tokens for the native apps. RLS: owner may read and delete; registering goes through register_push_token. Live since 29 Dec 2026 (migration recorded as 20261229000356 android_push, file 20261229090000_android_push.sql): platform is ios or android, and each member keeps the 10 iPhones and the 10 Android phones seen last (register_push_token drops the older ones).
- car_reviews: one review per member per car. RLS: signed-in members read reviews that are not hidden (the author and admins also see hidden ones); the author inserts; the author or an admin updates or deletes.
- review_reports: member reports of reviews. RLS: reporter or admin may read; a reporter inserts an open report on a review they can see; admin updates.
- user_photos: member photos of cars in the user-photos bucket. RLS: owner may insert, update and delete; read by the owner, or by others when checked, not hidden, and privacy allows (everyone, or friends).
- photo_reports: member reports of photos. RLS: same pattern as review_reports.
- brand_follows: makers a member follows. RLS: owner only.
- events: die-cast events. RLS: signed-in members read; admin writes.
- event_saves: events a member saved. RLS: owner only.
- news_sources: news sources and their robots and check state. RLS: signed-in members read; admin writes.
- news_items: news items. RLS: signed-in members read published items, admins read all; admin writes.
- news_mentions: which source mentioned a news item. RLS: signed-in members read; admin writes.
- news_runs: log of news ingest runs. RLS: admin only.

Rankings and scarcity

- ranking_aggregates: one row per collector with ranking figures, recomputed from scratch. RLS: admin only; members see rankings through leaderboard functions.
- ranking_brand_aggregates: per collector per maker figures. RLS: admin only.
- ranking_config: ranking algorithm and weights. RLS: signed-in members read; admin writes.
- ranking_runs: log of ranking recomputes. RLS: signed-in members read; admin writes.
- release_ownership: anonymous counts of distinct collectors per car. RLS: admin only.
- release_ownership_history: daily snapshots of those counts. RLS: admin only.
- brand_collectors: collectors relevant to each maker, the scarcity denominator. RLS: admin only.
- brand_catalogue_size: releases per maker. RLS: signed-in members read; admin writes.
- scarcity_config: scarcity thresholds. RLS: signed-in members read.

Market prices and rates

- market_sources: the shops read for prices (27 rows, all active, in AU, BR, DE, GB, HK, IN, IT, JP, MY and SG). RLS: admin read only.
- market_observations: every price observation, shop, sold or seen (about 147,600 rows). RLS: signed-in members read; admin writes.
- market_metrics: older per-car market figures. RLS: signed-in members read.
- market_retail_metrics: shop price range per car over 90 days. RLS: signed-in members read.
- market_daily_metrics: daily per-car metrics for graphs. RLS: signed-in members read.
- fx_rates: exchange rates per day (720 rows, latest 22 December 2026). RLS: signed-in members read.
- price_reports: member-reported seen prices, admin approved. RLS: the member or an admin may read; writes go through RPCs.

Membership and billing

- entitlements: the single record of paid or granted access (founding, subscription, trials). RLS: a member reads their own row; writes only by the service role and migrations.
- paywall_config: paywall switches. Today: enforcing true, free_cap 100, plan_a true, members_paid_enabled true, price_drop_alerts_enabled true. RLS: signed-in members read.
- paywall_plans: monthly £1.99 and yearly £14.99, both active, with Paddle and App Store product ids; no Stripe or Google Play ids. RLS: anon and signed-in members may read active rows.
- billing_customers: member to payment provider customer id. RLS: no policy.
- billing_events: billing webhook events received, for idempotency and audit. RLS: no policy.
- apple_subscriptions: App Store subscriptions (0 rows today). RLS: a member reads their own.
- plan_a_codes: Plan A invite codes. RLS: no policy; reached through plan_a RPCs.
- plan_a_referrals: Plan A invite records. RLS: no policy; reached through plan_a RPCs.

Invoice import and AI

- invoice_imports: orders read from forwarded emails, waiting for the member to confirm (7 rows, latest 21 December 2026). RLS: owner may read; owner may update status only to confirmed or dismissed.
- invoice_import_lines: lines of those imports and their catalogue match. RLS: owner may read and update.
- ai_scans: log of AI car scans with token use and estimated cost. RLS: a member reads their own.

### 1.2 public schema, views

Views have no RLS of their own. All six are readable by signed-in members and not by anon.

- brand_collectors_public: thresholded summary of brand_collectors. Security definer on purpose (reviewed 8 December 2026, says the view comment).
- release_ownership_public: thresholded summary of release_ownership. Security definer on purpose (same review).
- market_daily_metrics_shown: daily metrics rows that meet the figure_shown rule. Security invoker.
- market_value_shop_basis: shop-basis market value per car from each shop's latest read, with bars and change. Security invoker. Since 28 December 2026 it reads the table market_value_shop_basis_cache (RLS on, members read only), which private.refresh_shop_basis fills from the view market_value_shop_basis_live (not open to members).
- market_value_shop_special: special listings (chase, signed, set bundle, opened, damaged) kept apart from the market value. Security invoker.
- market_value_shop_special_daily: one row per car, tag and day for special listing graphs. Security invoker.

### 1.3 private schema

The private schema is not exposed through the data API in normal use. authenticated has USAGE on the schema, but no private table grants SELECT to anon or authenticated, except through the two policies named below, which still need a table grant to matter. All 19 tables have RLS on.

- admin_actions: audit log of admin actions. RLS on, no policy.
- admin_removed_cars: cars an admin removed from a member's collection, kept so they can be restored. RLS on, no policy.
- auto_follow_issued: record that a new member was made to follow the creator once. RLS on, no policy.
- client_errors: front-end error log, scrubbed of emails and tokens, purged after 30 days. RLS on, no policy.
- honour_titles: honorary badge names and descriptions. RLS on, no policy.
- job_runs: one row per scheduled market job run, kept 90 days. RLS on, policy lets admins read.
- job_secret: shared secrets the database jobs present to edge functions. Names only: news, photo_purge, prices, push_send. RLS on, no policy.
- member_limit_overrides: extra collection slots given to a member by an admin. RLS on, no policy.
- member_settings_20261216_countries: a saved copy of member_settings from 16 December 2026. RLS on, no policy.
- message_image_purge_queue: message images waiting to be deleted from storage. RLS on, no policy.
- pending_migrations: collections prepared for a person before they sign up, claimed by handle_new_user on sign-up; make_admin can make that account an admin. RLS on, no policy. This differs from the older known issue, which said RLS was off (see section 8).
- photo_purge_queue: deleted accounts whose stored photos must be removed. RLS on, no policy.
- platform: platform settings. Keys: creator_id (the account every new collector follows once) and creator_follow_backfill (a one-time backfill that must not be run again). RLS on, no policy.
- price_drop_alert_log: last price-drop alert per member, car and shop. RLS on, policy lets a member read their own rows.
- publish_token: token hashes for catalogue publishing in chunks. RLS on, no policy.
- rankings_dirty: flag and error record for ranking recomputes (see section 8). RLS on, no policy.
- release_alert_seen: cars already seen by the release alerts job. RLS on, no policy.
- release_alert_state: watermark and last run of the release alerts job. RLS on, no policy.
- scarcity_mapping: catalogue number to maker list for the nightly scarcity refresh, built from the live bundle. RLS on, no policy.

### 1.4 backup schema

60 tables, each a copy of a table or definition taken before a change between 9 and 23 December 2026. The name says what was copied, the date, and the change it was taken for. The schema is not usable by anon or authenticated (no USAGE), so these tables are not reachable from the site. Some copies hold member data (for example user_cars and notifications copies). None of them is used by the site.

- auth_users_triggers_20261215_photopurge: saved copy. RLS: on, no policy.
- collector_activity_20261215_photoposts: saved copy. RLS: on, no policy.
- cron_job_20261213: saved copy. RLS: on, no policy.
- cron_job_20261215_clienterrors: saved copy. RLS: off.
- cron_job_20261215_joblog: saved copy. RLS: off.
- delete_my_account_def_20261215_photopurge: saved copy. RLS: on, no policy.
- entitlements_20261213_plana: saved copy. RLS: on, no policy.
- entitlements_20261214_admin: saved copy. RLS: on, no policy.
- entitlements_20261223_xmas_promo: saved copy. RLS: on, no policy.
- fn_plan_a_bonus_slots_20261215: saved copy. RLS: on, no policy.
- friends_with_car_20261209: saved copy. RLS: on, no policy.
- friendships_20261216_ld121: saved copy. RLS: off.
- function_grants_20261214: saved copy. RLS: on, no policy.
- fx_rates_20261213: saved copy. RLS: on, no policy.
- fx_rates_20261215_foundations: saved copy. RLS: on, no policy.
- job_secret_names_20261213: saved copy. RLS: on, no policy.
- market_daily_metrics_20261215_conf: saved copy. RLS: off.
- market_metrics_20261213: saved copy. RLS: on, no policy.
- market_observations_20261213: saved copy. RLS: on, no policy.
- market_observations_20261214_edition: saved copy. RLS: on, no policy.
- market_observations_20261215_foundations: saved copy. RLS: on, no policy.
- market_observations_20261215_fresh: saved copy. RLS: off.
- market_observations_pre_ld108_20261215: saved copy. RLS: off.
- market_retail_metrics_20261214_edition: saved copy. RLS: on, no policy.
- market_retail_metrics_20261215_foundations: saved copy. RLS: on, no policy.
- market_retail_metrics_pre_ld106_20261215: saved copy. RLS: off.
- market_sources_20261215_country: saved copy. RLS: on, no policy.
- market_sources_20261215_ld111: saved copy. RLS: on, no policy.
- market_sources_20261215_ld112: saved copy. RLS: on, no policy.
- market_sources_20261215_ld113: saved copy. RLS: on, no policy.
- market_sources_20261215_ld117: saved copy. RLS: off.
- market_sources_20261215_maxage: saved copy. RLS: on, no policy.
- market_sources_20261216_ld111: saved copy. RLS: on, no policy.
- member_settings_20261215_country: saved copy. RLS: on, no policy.
- member_settings_20261216_ld122: saved copy. RLS: off.
- notifications_20261209: saved copy. RLS: on, no policy.
- notifications_20261209_defs: saved copy. RLS: on, no policy.
- notifications_20261213_alerts: saved copy. RLS: on, no policy.
- notifications_20261215_country: saved copy. RLS: on, no policy.
- notifications_20261215_ld99: saved copy. RLS: on, no policy.
- notifications_20261216_ld121: saved copy. RLS: off.
- objects_20261216_ld121: saved copy. RLS: off.
- objects_20261216_ld122: saved copy. RLS: off.
- paywall_config_20261213_plana: saved copy. RLS: on, no policy.
- paywall_config_20261215_ld116: saved copy. RLS: off.
- paywall_config_20261215_ld99: saved copy. RLS: on, no policy.
- paywall_config_20261215_paidsold: saved copy. RLS: off.
- paywall_config_20261215_plana_on: saved copy. RLS: on, no policy.
- paywall_plans_20261213_plana: saved copy. RLS: on, no policy.
- paywall_plans_20261215_plana_on: saved copy. RLS: on, no policy.
- profiles_20261214_admin: saved copy. RLS: on, no policy.
- ranking_aggregates_20261212: saved copy. RLS: on, no policy.
- ranking_brand_aggregates_20261212: saved copy. RLS: on, no policy.
- user_badges_20261214_admin: saved copy. RLS: on, no policy.
- user_cars_20261214_admin: saved copy. RLS: on, no policy.
- user_cars_65eee3e3_20261215_inozetek2: saved copy. RLS: on, no policy.
- user_cars_65eee3e3_20261215_ontheway: saved copy. RLS: on, no policy.
- user_cars_laal_20261223_typed: saved copy of one member's cars taken before their typed prices were set. RLS: on, no policy.
- user_photos_20261215_photoposts: saved copy. RLS: on, no policy.
- user_privacy_20261216_ld121: saved copy. RLS: off.

### 1.5 Storage

Two private buckets: user-photos (4 files today) and message-images. Seven storage policies, all for signed-in members: a member may insert, update and delete only inside their own folder; they may read their own files, and files that a user_photos row or a message they can see points to.

### 1.6 Other schemas

auth, storage, realtime, cron, net, vault, extensions and supabase_migrations are managed by Supabase. They hold the sign-in accounts, stored files, cron schedule, HTTP responses, Vault secrets and the migration history (137 recorded migrations, latest wave_a_rls_member_settings_backup on 19 December 2026). Extensions installed: pg_cron 1.6.4, pg_net 0.20.4, pg_stat_statements, pgcrypto, plpgsql, supabase_vault, uuid-ossp.

## 2. RPCs and database functions

271 functions. "Website" means the name appears as an rpc call in the live index.html or the live bundle p/app-abd13453b660.js. The calls the native apps make today are listed in section 2.4. They were supplied from the iPhone app source on 23 December 2026; Android mirrors the iPhone app. Functions built for the apps are named as such from their own comments. "Job" means a pg_cron job or a trigger. SD means security definer (runs with the owner's rights and bypasses RLS, so it must check the caller itself).

Grants, in short: almost every public RPC is executable by authenticated and service_role and not by anon. anon can execute only public.log_client_error, which is meant to accept signed-out errors. The Supabase security advisor still reports 102 security definer functions executable by signed-in users and 1 by the public; that is expected for an RPC design, but each one relies on its own checks.

### 2.1 Called by the website (seen in the live files)

Account and profile: claim_username, set_privacy, profile_face, creator_id, my_country, set_my_country, my_show_flag, set_show_flag, collector_countries, delete_my_account, catalogue_is_published, my_paywall_status, plan_a_attach, plan_a_summary.

Community: find_collectors, collector_card, follow_user, unfollow_user, remove_follower, followers_of, following_of, block_user, unblock_user, my_blocks, send_friend_request, accept_friend_request, decline_friend_request, cancel_friend_request, my_friend_requests, my_friends, remove_friend, friends_with_car, compare_collections, compare_summary, compare_wants, view_activity, view_badges, view_showcase, activity_feed, activity_like, activity_social, activity_comments, activity_comment_add, activity_comment_delete, log_activity.

Messages: my_conversations, conversation_messages, send_message, mark_conversation_read, messages_unread_total, accept_message_request, decline_message_request, archive_conversation, can_message, my_message_privacy, set_message_privacy, report_message.

Notifications: notif_list, notif_unread, notif_mark_read, notif_badge.

News and events: news_feed, events_feed.

Rankings: leaderboard, my_rank, my_ranking_summary, ranking_brands, ranking_countries.

Photos: community_photo_posts, car_photo_names, delete_my_photo, set_photo_privacy, report_photo.

Member prices: members_price_metrics, record_sale, report_seen_price, my_share_prices, set_share_prices, release_alerts_enabled, set_release_alerts.

Invoice import: my_invoice_address, rotate_my_invoice_address.

Admin: admin_add_car, admin_remove_car, admin_restore_car, admin_list_removed_cars, admin_search_members, admin_member_overview, admin_member_cars, admin_member_lists, admin_grant_access, admin_extend_access, admin_end_access, admin_set_extra_slots, admin_grant_title, admin_revoke_title, admin_list_titles, admin_list_actions, admin_job_runs, admin_price_coverage, admin_price_sources, admin_list_message_reports, admin_set_message_report, admin_set_message_hidden, admin_list_photo_reports, admin_set_photo_hidden, admin_list_price_reports, admin_set_price_report, admin_set_review_hidden.

Surprise: the live bundle still calls my_referral_summary, which does not exist in the database, and there is no referral_config table. The call sits behind the REFERRAL_UI switch, which is false, so members do not reach it today.

Not seen in the live files, but public and callable by signed-in members: ensure_privacy_row (a trigger function).

### 2.2 Other public functions, by who calls them

Called by edge functions or the service role only (service_role grant, not authenticated):

- billing_apply_event: writes entitlements from Paddle webhook events, idempotent on provider and event id. Called by billing-webhook.
- capture_shop_prices: stores shop prices from p/prices.json. Called by price-capture. Its statement timeout was raised to 120 seconds on 16 December 2026. It ends with private.apply_edition_exclusions, which marks special editions found by words in the shop links (private.edition_targets). Since 29 December 2026 that step uses the indexes mo_edition_words, mo_edition_long and mo_edition_marked; the word list in the function and in the first index must stay the same.
- store_fx_rates: stores daily exchange rates. Called by fx-refresh and price-capture.
- verify_job_secret: checks the job secret an edge function was given against private.job_secret. Called by daily-news, price-capture, fx-refresh, purge-user-photos and push-send.
- publish_catalogue and publish_catalogue_chunk: upsert catalogue rows from catalogue_publish.txt. Called by the GitHub workflow Publish catalogue to Supabase. Upsert only, never deletes.
- apply_catalogue_alias: moves collections from an old car number to a new one.
- ingest_news, ingest_events, news_run_start, news_run_finish, news_run_is_due, news_sources_due, news_source_result, news_source_robots, news_health, news_dedupe_key, refresh_event_status: the news ingest steps. Called by daily-news.
- photo_purge_pending, photo_purge_mark, message_image_purge_pending, message_image_purge_mark: the photo purge queues. Called by purge-user-photos.
- push_user_context: the recipient's tokens and the text for a push. Called by push-send. Live since 29 Dec 2026: the Android tokens come in a list of their own, android_tokens; tokens stays iPhone only.
- invoice_inbound_secrets: returns the Resend secrets from Vault. Called by invoice-inbound.
- recompute_rankings, recompute_rankings_forced: ranking recompute. The nightly rankings job calls recompute_rankings.
- refresh_scarcity: scarcity refresh with a mapping.
- ranking_population, owned_car_numbers, follow_counts, are_friends, blocked_between, can_view_collection, can_view_profile, can_view_wishlist, is_collector_account, is_following, username_available, mark_notifications_read, my_notifications, my_unread_count: helpers for server-side callers.

Callable by signed-in members but not seen in the live website files (may be used by the native apps, by older code, or not at all; not verified):

- admin_client_errors: admin view of the client error log. The 15 December notes say there is no screen for it yet.
- car_photos_for, my_car_photos: photos on a car.
- collection_size, wishlist_size: counts.
- delete_my_sale, my_sales: a member's sale records.
- log_client_error: records a front-end error; signed-out callers allowed, rate limited.
- register_push_token, unregister_push_token: push tokens for the native apps.
- view_collection, view_wishlist: another member's collection or wishlist, subject to their privacy.

Trigger functions in public: car_reviews_guard, ensure_privacy_row, user_lists_cap, user_lists_touch (see section 4).

### 2.3 private schema functions

Not callable from the site, except that a few are granted to authenticated for use inside RLS policies: is_admin, are_friends, blocked_between, account_state_for, apple_subscription_live, collection_allowance, member_extra_slots, plan_a_bonus_slots, plan_a_attach, plan_a_summary. The website calls the public wrappers plan_a_attach and plan_a_summary.

Admin internals behind the public admin_ RPCs: admin_add_car, admin_allowance, admin_assert, admin_end_access, admin_extend_access, admin_grant_access, admin_grant_title, admin_list_actions, admin_list_removed_cars, admin_list_titles, admin_log, admin_member_cars, admin_member_lists, admin_member_overview, admin_remove_car, admin_require_member, admin_restore_car, admin_revoke_title, admin_search_members, admin_set_extra_slots.

Jobs: run_job (dispatcher that logs to private.job_runs and knows price-capture, retail-metrics, fx-refresh, daily-metrics, freshness and client-errors-purge), run_price_capture and run_fx_refresh (HTTP calls to the edge functions through pg_net), run_photo_purge (HTTP call to purge-user-photos), job_runs_reconcile (confirms the HTTP result of the capture and fx jobs), refresh_retail_metrics, refresh_daily_metrics, enforce_market_freshness, purge_client_errors, invoice_purge_old, prune_activity, refresh_scarcity_nightly, release_alerts_plan, release_alerts_run, price_drop_alerts_plan, price_drop_alerts_run, apply_edition_exclusions, edition_targets, recompute_rankings_internal, rankings_retry_dirty, rank_brands, rank_denoms, rank_owned, rank_people, rank_ranges, rank_score.

Membership: collection_allowance, member_extra_slots, sync_account_state, award_founding_badges, issue_founding_notice, plan_a_attach, plan_a_bonus_slots, plan_a_consider, plan_a_new_code, plan_a_summary, apple_subscription_live.

Helpers: account_state_for, are_friends, blocked_between, can_see_activity, creator_uuid, gtin_ok, in_open_rankings, is_admin, is_publisher, issue_auto_follow, members_price_raw (anonymous paid, sold and seen prices; paid comes from data.pd), msg_check, msg_is_member, notify, safe_date, shelf_visible, totals_visible, invoice_inbound_secrets (service_role only).

Trigger functions in private (30): see section 4. Those whose names differ from their triggers are private.clear_message_notification (conv_state_read_clears_notif), private.guard_founding_row (entitlements_founding_guard), private.log_photo_report_status (photo_reports_log_status), private.paywall_config_changed (paywall_config_touch) and private.user_photos_guard (user_photos_guard_ins and user_photos_guard_upd).

Surprise: rankings read catalogue market_value and counts, not the price a member typed. A search of all function bodies found pd or paid only in private.admin_add_car, private.admin_member_cars, private.admin_member_overview, private.handle_new_user, private.members_price_raw and public.log_activity, and log_activity strips pd, paid, price, cost, v and value from the activity body. No ranking function reads pd. No function mentions pa, pc, va or vc yet.

### 2.4 Calls the native apps make today

These are the server calls the iPhone app makes today, as supplied from the iPhone app source on 23 December 2026. Android mirrors the iPhone app.

RPCs the iPhone app calls today: activity_comment_add, activity_comment_delete, activity_comments, activity_feed, activity_like, activity_social, view_activity, log_activity, block_user, unblock_user, my_blocks, can_message, send_message, conversation_messages, mark_conversation_read, my_conversations, messages_unread_total, report_message, my_message_privacy, set_message_privacy, follow_user, unfollow_user, remove_follower, followers_of, following_of, send_friend_request, accept_friend_request, decline_friend_request, cancel_friend_request, remove_friend, my_friends, my_friend_requests, friends_with_car, find_collectors, collector_card, collector_countries, compare_summary, view_badges, view_showcase, claim_username, leaderboard, my_rank, my_ranking_summary, ranking_brands, ranking_countries, events_feed, news_feed, notif_badge, notif_list, notif_mark_read, notif_unread, release_alerts_enabled, set_release_alerts, community_photo_posts, car_photo_names, delete_my_photo, report_photo, set_photo_privacy, members_price_metrics, report_seen_price, record_sale, my_invoice_address, rotate_my_invoice_address, my_paywall_status, my_country, set_my_country, my_show_flag, set_show_flag, my_share_prices, set_share_prices, set_privacy, delete_my_account.

Tables and views read or written directly: user_cars, user_prefs, user_privacy, profiles, member_settings, user_lists, user_badges, featured_badges, showcase_releases, user_photos, car_reviews, review_reports, event_saves, invoice_imports, invoice_import_lines, catalogue_submissions, catalogue_reports, market_metrics, market_observations, market_retail_metrics, market_value_shop_basis, crowd_value_config, crowd_value_latest, crowd_value_points, portfolio_value_snapshots, scarcity_config, brand_collectors_public, release_ownership_public.

crowd_value_config, crowd_value_latest, crowd_value_points and portfolio_value_snapshots were listed from the iPhone app source. The live website bundle refers to the same four. None of them exists in the Mini164 database. The app treats a missing table as nothing to show, so nothing breaks. They look like a collector value feature whose server part was never built. This is unfinished; no action is needed now.

Storage bucket: user-photos.

Edge functions: check-user-photo, identify-car.

Not wired yet on the iPhone, waiting on Apple enrolment: apple-verify, register_push_token, unregister_push_token. The Android app calls the two push functions in builds from version 1.4 on that have the Firebase settings.

## 3. Edge functions

14 edge functions, all ACTIVE. Their source is not in the repository (there is no supabase/functions folder), so it was read from the deployed functions. SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by the Supabase platform to every function. "JWT check" is the verify_jwt setting.

- apple-verify: checks a StoreKit 2 signed transaction from the iPhone app and records it in apple_subscriptions and entitlements. Not wired in the iPhone app yet, waiting on Apple enrolment. JWT check off; it checks the caller's token itself. Secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
- google-billing (deployed 28 Dec 2026, version 1): the Collector plan bought in the Android app. One function, two callers: the app posts { purchase_token } with the member's Bearer token; Google posts Pub/Sub pushes, checked against Google's signature. Each time it asks Google for the subscription's present state, writes through billing_apply_event (provider google_play) and only then acknowledges the purchase, so an unconfirmed purchase is refunded by Google after three days. JWT check off; it checks both callers itself. Secrets: GOOGLE_PLAY_SERVICE_ACCOUNT, GOOGLE_PUSH_EMAIL. Without the first it answers 503 not_configured. my_paywall_status names these plans billing_source google (migration 20261228_google_billing_source.sql, applied 28 Dec 2026; rollback at its foot). Play Console: product collector, base plans monthly and yearly (both active), app com.mymini164.android. Google Cloud project mymini164: topic play-billing, push subscription play-billing-push.
- apple-notifications: App Store Server Notifications endpoint. JWT check off; it verifies Apple's signed payload against the pinned Apple Root CA G3. Writes apple_subscriptions, entitlements and billing_events, never overwriting founding or Paddle rows. Secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
- billing-webhook: Paddle webhook. JWT check off; checks the Paddle-Signature header. Writes entitlements through billing_apply_event. It also calls referral_record_payment and referral_record_refund, which do not exist; the code treats that as referrals off. Secrets: PADDLE_WEBHOOK_SECRET, PADDLE_API_KEY, and optional PADDLE_ENVIRONMENT, BILLING_ALLOW_LIVE, PADDLE_WEBHOOK_TOLERANCE_SECONDS, PADDLE_PRICE_ID_MONTHLY, PADDLE_PRICE_ID_YEARLY, plus the platform secrets.
- create-checkout-session: starts a Paddle checkout for the signed-in member and returns the /pay URL. JWT check on. Also calls referral_claim_code_for and referral_checkout_offer_for, which do not exist. Secrets: PADDLE_API_KEY, PADDLE_ENVIRONMENT, BILLING_ALLOW_LIVE, PADDLE_CHECKOUT_PAGE_URL, APP_ORIGIN, and the price id names above, plus the platform secrets.
- create-portal-session: opens the Paddle customer portal for the member. JWT check on. Secrets: PADDLE_API_KEY, PADDLE_ENVIRONMENT, BILLING_ALLOW_LIVE, APP_ORIGIN, plus the platform secrets.
- check-user-photo: called by the website and by the native apps after a photo upload. Refuses anything that is not a clean JPEG, PNG or WebP without EXIF, XMP or IPTC, then marks the photo checked; a refused photo is deleted. JWT check on. Secrets: platform secrets.
- check-message-photo: the same check for message images. JWT check on. Secrets: platform secrets.
- identify-car: AI car scan for Collector members, 20 a day, with a monthly spend cap; sends the photo to Anthropic and does not store it. The native apps call it. JWT check off; checks the token itself. Secrets: ANTHROPIC_API_KEY, SUPABASE_ANON_KEY, and settings AI_SCAN_DISABLED, IDENTIFY_CAR_DISABLED, AI_SCAN_DAILY_LIMIT, IDENTIFY_CAR_DAILY_LIMIT, AI_SCAN_MONTHLY_BUDGET_USD, IDENTIFY_CAR_MONTHLY_BUDGET_USD, AI_SCAN_MODEL, IDENTIFY_CAR_MODEL, plus the platform secrets.
- invoice-inbound: Resend inbound webhook for order emails forwarded to add-<token>@in.mymini164.com. Checks the Resend signature, reads the email in memory, and writes invoice_imports and invoice_import_lines for the member to confirm. JWT check off. Secrets: RESEND_WEBHOOK_SECRET and RESEND_API_KEY, kept in Supabase Vault and read through invoice_inbound_secrets, plus the platform secrets.
- daily-news: reads registered news sources once a day, respecting robots.txt, and writes news_items, news_mentions and events. Called hourly by cron, but it runs only when due. JWT check off; checks the x-job-secret header (job secret name news). Secrets: platform secrets.
- fx-refresh: reads ECB rates from frankfurter.dev and stores them through store_fx_rates. JWT check off; checks the job secret (name prices). Secrets: platform secrets.
- price-capture: reads the site's p/prices.json and p/shop_titles.json and the frankfurter.dev rates, and stores them through capture_shop_prices and store_fx_rates. JWT check off; checks the job secret (name prices). Secrets: platform secrets.
- purge-user-photos: deletes stored photos of deleted accounts and message images hidden by an admin. JWT check off; checks the job secret (name photo_purge). Secrets: platform secrets.
- push-send: sends Apple push notifications (APNs) for new notifications. JWT check off; accepts the service role key or the job secret (name push_send). If the APNs secrets are missing it answers ok with skipped apns_not_configured. Secrets: APNS_KEY_P8, APNS_KEY_ID, APNS_TEAM_ID, optional APNS_TOPIC, plus the platform secrets. Version 6, live since 29 Dec 2026: it also sends to Android phones through Firebase Cloud Messaging (project mymini164-89f71) with the key in FCM_SERVICE_ACCOUNT, or when that is not set the payments account in GOOGLE_PLAY_SERVICE_ACCOUNT (play-billing in project mymini164, which has the role Firebase Cloud Messaging API Admin on mymini164-89f71 since 28 Dec 2026; the Firebase Cloud Messaging API has to be on in both projects, and is). The Firebase project comes from the optional FCM_PROJECT_ID, else mymini164-89f71, never from the key. Without either key the Android phones are skipped, and missing APNs secrets no longer stop them. An Android notification never holds the text of a message or comment, only who wrote. The source is now in supabase/functions/push-send (index.ts is the wiring, handler.ts and fcm.ts the work), with tests.

Whether each named secret is actually set could not be checked: the connector used here cannot list edge function secrets. Android push works with the payments account (tried 29 Dec 2026 with two test accounts on an emulator: 6 notifications, 6 sent, 0 failed; block, sign out and two accounts on one phone behave). No iPhone has registered yet.

## 4. Scheduled jobs and triggers

### 4.1 pg_cron jobs (18, daily-metrics paused, times in GMT)

| Job | Schedule | What it does | What breaks if it stops |
| --- | --- | --- | --- |
| mymini164-daily-news | 7 minutes past every hour | Calls the daily-news edge function with the news job secret | News and events stop updating |
| mymini164-nightly-scarcity | 03:15 daily | private.refresh_scarcity_nightly | Scarcity and rarity figures go stale |
| mymini164-nightly-rankings | 00:20 daily | public.recompute_rankings | Rankings rely only on the live triggers and the retry job |
| mymini164-rankings-retry | every minute | private.rankings_retry_dirty | Rankings left dirty by a failed live refresh stay stale |
| mymini164-price-capture-0135 | 01:35 daily | private.run_job('price-capture'), which calls the price-capture edge function | That day's shop prices and rates are not copied into the database |
| mymini164-price-capture-1235 | 12:35 daily | same | same |
| mymini164-price-capture-2035 | 20:35 daily | same | same |
| mymini164-retail-metrics | 03:50 daily | private.refresh_retail_metrics | Shop price ranges go stale |
| mymini164-daily-metrics | 04:10, 13:10 and 21:10 | private.refresh_daily_metrics. Paused 28 December 2026: it timed out twice a day and nothing reads its table | Nothing today. To start again: select cron.alter_job(13, active := true) |
| mymini164-shop-basis | 00:05, 02:05, 13:05 and 21:05 | private.refresh_shop_basis (added 28 December 2026) | Shop values stay at the last refill, with no error shown |
| mymini164-market-freshness | 03:45 daily | private.enforce_market_freshness, marking old observations stale | Old shop prices keep counting |
| mymini164-fx-refresh | 03:30 daily | private.run_fx_refresh, which calls the fx-refresh edge function | Exchange rates stop updating daily |
| mymini164-job-reconcile | every 20 minutes | private.job_runs_reconcile | Job log shows HTTP jobs without their result |
| mymini164-release-alerts | 07:00 daily | private.release_alerts_run(false,false) | Members stop getting new release notifications |
| mymini164-price-drop-alerts | 21:05 daily | private.price_drop_alerts_run(false) | No price-drop notifications |
| mymini164-photo-purge | every 15 minutes | private.run_photo_purge, which calls purge-user-photos | Photos of deleted accounts and hidden message images stay in storage |
| mymini164-invoice-purge | 03:40 daily | private.invoice_purge_old, deleting unconfirmed imports after 30 days | Old unconfirmed imports pile up |
| mymini164-client-errors-purge | 03:25 daily | private.purge_client_errors, deleting errors older than 30 days | The error log grows |

Health seen on 23 December 2026: every cron job reported succeeded in cron.job_run_details over the last 3 days, but that only means the SQL ran. In private.job_runs, price-capture failed on its last 3 runs (22 December 20:35, 23 December 01:35 and 12:35 GMT) with "Timeout of 120000 ms reached". The newest market_observations day is 22 December 2026, and the newest market_daily_metrics day is 22 December 2026. So the database copy of shop prices has not moved since the evening of 22 December 2026. Whether the edge function finished after the caller gave up was not checked. Other logged jobs (client-errors-purge, daily-metrics, freshness, fx-refresh, retail-metrics) all succeeded over the last 7 days. fx_rates latest as_of is 22 December 2026, which fits a daily 03:30 run.

Emailed orders have no scheduled reader: invoice-inbound runs when Resend calls it. The only related job is the invoice purge.

### 4.2 GitHub Actions

- Deploy static content to Pages (pages.yml): on every push to main and on demand. Publishes the whole repository to GitHub Pages, with a 30 minute deploy timeout. No secret.
- pages build and deployment: GitHub's own Pages build, still running on pushes. Why both run is not recorded.
- Publish catalogue to Supabase (publish-catalogue.yml): on a push to main that changes catalogue_publish.txt, and on demand. Sends the file in chunks of 2000 lines to publish_catalogue. Uses the repository secret SUPABASE_SERVICE_KEY. Without it, it skips quietly. Recent runs (22 and 23 December 2026) did send the catalogue, and catalogue_publish_log has 131 rows, so the secret is set now.
- Refresh shop prices (refresh-prices.yml): scheduled 11:17 and 22:17 UTC, and on demand. Runs tools/refresh_prices.py, commits p/prices.json, p/shop_titles.json and tools/kidbx_refs.json, and asks pages.yml to deploy. A scheduled run skips when p/prices.json is under 12 hours old. No secret. The file notes that GitHub had been starting scheduled runs about 11 hours late.
- Market value history (market-history.yml): scheduled 12:40 UTC, and on demand. Reads a slice of sold Mercari Japan listings and writes p/mercari_sold.json, p/market_history.json and p/mercari_rotation.json, then asks pages.yml to deploy. No secret.
- LD215 fold three releases and LD218 fold one release: listed as active workflows in Actions, but their files are not on main today. They appear to have been one-off workflows; not verified.

Failed deploys seen: Deploy static content to Pages failed at the deploy step on 22 December 2026, 19:32 UTC (a dispatch after the price refresh) and on 23 December 2026, 16:03 UTC (merge of pull request 31). In both cases GitHub's own Pages build succeeded, and later deploys succeeded, the latest at 16:56 UTC on 23 December 2026.

### 4.3 Triggers (47 on public, private and auth tables)

Sign-up and accounts (auth.users)

- on_auth_user_created: private.handle_new_user creates the profile and prefs, makes the new member follow the creator once, and claims any pending_migrations row for that email, which can also make the account an admin.
- on_auth_user_privacy: public.ensure_privacy_row creates the privacy row.
- on_auth_user_xmas_2026_trial: private.xmas_2026_signup_trial gives new accounts created from 23 to 31 December 2026 one month of Collector as an admin trial.
- on_auth_user_deleted_photo_purge: private.queue_photo_purge queues the deleted account's photos for removal.

Collection and membership (user_cars)

- user_cars_cap: private.enforce_collection_cap applies the free plan limit.
- user_cars_founding_notice: private.founding_notice_on_write.
- plan_a_on_car: private.plan_a_on_car, Plan A invite rewards.
- user_cars_touch: private.touch_updated_at.
- rankings_live_user_cars_ins, _upd, _del: private.rankings_live_refresh recomputes rankings after each statement.

Rankings elsewhere: rankings_live_profiles_ins, _upd, _del on profiles; rankings_live_user_badges_ins, _upd, _del on user_badges; rankings_live_user_privacy_ins, _upd, _del on user_privacy.

Notifications

- notify_on_follow on follows; notify_on_badge on user_badges; messages_notify on messages (private.notify_new_message).
- notify_catalogue_outcome on catalogue_submissions and catalogue_reports when the status becomes accepted, rejected or duplicate.
- notifications_guard before insert on notifications.
- notifications_push_dispatch after insert or update of created_at on notifications: private.dispatch_push_notification calls push-send when the member has an iPhone or Android push token. Errors are swallowed, so a push failure never blocks the notification. Android tokens count, and created_at is sent along, since 29 Dec 2026.
- conv_state_read_clears_notif on conversation_members_state.
- friendships_activate_conversation on friendships (private.msg_on_friendship).
- Not attached: private.notify_on_friend_request and private.notify_on_friendship exist but no trigger uses them. Friend request notifications are presumably written inside the friend request RPCs; not verified.

Membership records

- entitlements_mirror, entitlements_touch, entitlements_founding_guard (founding rows cannot be changed or deleted) on entitlements.
- apple_subscriptions_mirror on apple_subscriptions.
- paywall_config_after and paywall_config_touch on paywall_config.

Photos, reviews, lists, prices

- user_photos_activity (private.sync_photo_activity), user_photos_guard_ins, user_photos_guard_upd, user_photos_hide_guard on user_photos.
- photo_reports_log_status on photo_reports.
- car_reviews_guard on car_reviews.
- user_lists_cap and user_lists_touch on user_lists.
- mo_before_write on market_observations (sets price_gbp and related fields).
- profiles_guard (private.guard_profile_privileges stops a member changing their own role) and profiles_touch on profiles.
- user_prefs_touch on user_prefs.

## 5. Website build and deploy

The repository holds both the built site (index.html, p/, catalogue_publish.txt, static pages) and the builder (builder/hosted.py and builder/src). handover/WORKBOARD.md says "No full rebuild from hosted.py", so recent changes are usually patched into the live bundle and index.html rather than rebuilt from source. The builder is used to check that the source still matches.

Steps, from handover/REBUILD.md and the workflows:

1. Pull main. If main moved, run python3 builder/sync_from_live.py so builder/src matches the live files.
2. Make the change in builder/src (a block in builder/src/blocks, listed in order.txt, or the app source), or patch the live bundle as recent work has done.
3. Build into a folder outside the checkout: python3 builder/hosted.py --out /tmp/m164-rebuild. The bundle is named p/app-<hash>.js from its own sha256.
4. Check: python3 builder/diff_live.py /tmp/m164-rebuild, and node --check on the bundle. index.html must name exactly one bundle. Old bundles and photos are never deleted.
5. Copy the checked output into the checkout, update the bundle name in index.html, and commit builder/src as well.
6. Push to main, usually through a pull request that is then merged. From 23 December 2026 that merge waits for Claude Code's review and Rodrigo's go-ahead. handover/WORKBOARD.md asks for a push lock line while pushing, and forbids force pushes.
7. The push starts pages.yml, which deploys main to GitHub Pages at mymini164.com. If catalogue_publish.txt changed, publish-catalogue.yml also sends the catalogue to Supabase.
8. Check the live site: the bundle named in https://mymini164.com/ and the Pages run result.

Who does which step from 23 December 2026:

- Steps 1 to 5, the change and the build: the Lead Developer carries on doing the hands-on website and database work. A coding agent working for the Lead Developer makes the change on a branch and builds and checks it there. Claude in Cowork keeps catalogue rows and takes website tasks only when handed one. Claude in Cowork has also changed the site itself, pushing directly to main on 16 and 17 December 2026.
- Step 6, putting it on main: every change to the website, the database, the server functions or the apps comes to Claude Code for review before it goes live, whoever wrote it: a pull request, or the SQL with its rollback. Claude Code reads it, then asks Rodrigo for the go-ahead. After that go-ahead the change may be put on main. Nobody approves their own work. A rollback of something that has just gone wrong is done first by the Lead Developer and reported at once. The Lead Developer and Claude in Cowork act through the GitHub account rodrigocaetanoalves.
- Steps 7 and 8, the deploy: GitHub Actions deploys main to GitHub Pages. After the go-ahead, Claude Code checks the live result.
- The iPhone and Android apps are built outside this repository by their own native app sessions. Every change to the apps comes to Claude Code for review before it goes live.

Rollback:

- Site: revert the commit on main (git revert), which starts a new Pages deploy. Older bundles stay in the tree, so a reverted index.html still finds its bundle (handover/ROLLBACK_LD114.md). Re-running pages.yml on an earlier commit is not a recorded procedure.
- Database: changes are made with a backup first, into the backup schema or handover/backups, and several changes have a down or rollback SQL file in handover/migrations. Restoring is a manual SQL step; there is no recorded automatic rollback.
- Edge functions: earlier versions are kept only as copies on the Lead Developer's computer. No recorded rollback procedure.

## 6. Where secrets are kept

Names only. No values were read or written.

- GitHub repository secrets: SUPABASE_SERVICE_KEY, used only by publish-catalogue.yml. The other workflows use only the workflow's own token. The only collaborator on the repository is rodrigocaetanoalves, as admin. Whoever acts through that account, including the Lead Developer and Claude in Cowork, can change repository secrets.
- Supabase edge function secrets: the names listed in section 3 (PADDLE_API_KEY, PADDLE_WEBHOOK_SECRET, PADDLE_ENVIRONMENT, BILLING_ALLOW_LIVE, PADDLE_CHECKOUT_PAGE_URL, PADDLE_PRICE_ID_MONTHLY, PADDLE_PRICE_ID_YEARLY, PADDLE_WEBHOOK_TOLERANCE_SECONDS, APP_ORIGIN, ANTHROPIC_API_KEY, APNS_KEY_P8, APNS_KEY_ID, APNS_TEAM_ID, APNS_TOPIC, and the AI scan settings). SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and SUPABASE_ANON_KEY are supplied by the platform. Changed in the Supabase dashboard, or through the Supabase connector, by anyone with access to the Mini164 project. The Lead Developer works on this project through that connector. The list of people with project access was not checked.
- Supabase Vault: RESEND_API_KEY and RESEND_WEBHOOK_SECRET, used by invoice-inbound. These are the only two Vault secrets. Changed by anyone with database access to the Mini164 project.
- Database table private.job_secret: job secrets named news, photo_purge, prices and push_send, shared between cron jobs, triggers and edge functions. Changed by anyone with database access to the Mini164 project.
- Public by design: the Supabase publishable key in the site, and the Paddle live client token in pay/index.html.
- Outside accounts (Paddle, Apple, Resend, Squarespace, GitHub, Anthropic) hold their own keys. Whoever is signed in to each of those accounts can change its keys. The Lead Developer uses the Paddle, Resend and GitHub connectors for this work.

## 7. Outside services and accounts

- GitHub: repository rodrigocaetanoalves/mini164, Actions, and GitHub Pages hosting.
- Supabase: project Mini164, London. Accounts, database, storage, edge functions, cron.
- Domain: mymini164.com at Squarespace Domains, registered until 26 September 2028 (from the 1 December 2026 review).
- Paddle: website subscriptions, live checkout at /pay, webhook to billing-webhook.
- Apple: App Store in-app subscriptions (apple-verify, apple-notifications) and push notifications (APNs, push-send). The native bundle id in the function source is com.mymini164.native.
- Google Play: paywall_plans has a google_play_product_id column, empty today. No Google Play billing function exists.
- Resend: receives forwarded order emails on in.mymini164.com and calls invoice-inbound.
- Anthropic: the AI car scan in identify-car.
- Exchange rates: frankfurter.dev (ECB rates) for the database jobs fx-refresh and price-capture. The website also reads open.er-api.com when the page loads, and falls back to the rates built into the site bundle.
- Shops: 27 price sources in market_sources across ten countries, plus shops listed in Where to buy. Mercari Japan sold listings feed the market history workflow. Gadsby's prices are fed by hand from tools/manual_prices.
- News sources: news_sources table.
- Google Fonts: fonts on the site.
- Email contact: the live site and its contact page show support@mymini164.com.

## 8. Known weak spots and unfinished work

- Price capture timing out: the last 3 price-capture runs failed with a 120 second HTTP timeout, and the database copy of shop prices stops at 22 December 2026. Needs checking.
- Rankings error record: private.rankings_dirty shows dirty false, but last_error "21000 DELETE requires a WHERE clause" and failures 1641. Live recomputes are still being logged, so this may be an old error that is never cleared. Not diagnosed.
- Catalogue publish secret: the known issue said SUPABASE_SERVICE_KEY was missing so the publish skipped. It is no longer true: the runs on 22 and 23 December 2026 sent the catalogue, and catalogue_releases holds 104,092 rows.
- private.pending_migrations: the known issue said RLS was off. It is on now, with no policy. Anyone who can write to it with make_admin true could make a new account an admin, so it should stay closed to clients.
- backup schema: 15 backup tables have RLS off, but the schema is not usable by anon or authenticated.
- Supabase security advisor, 23 December 2026: 2 security definer views (the two documented as on purpose), leaked password protection disabled, 1 security definer function executable by the public (log_client_error, by design), 102 executable by signed-in users, and 69 tables with RLS on and no policy (including the backup tables).
- Referral code left over: billing-webhook and create-checkout-session call referral functions that do not exist, and the bundle calls my_referral_summary, which does not exist. Harmless while referrals are off.
- Collector value tables unfinished: crowd_value_config, crowd_value_latest, crowd_value_points and portfolio_value_snapshots are named by the iPhone app and the live website bundle, but none exists in the Mini164 database. The app treats a missing table as nothing to show, so nothing breaks. They look like a collector value feature whose server part was never built. No action is needed now.
- Push: Android is live since 29 Dec 2026. No iPhone has registered yet. Whether the APNs secrets are set was not checked.
- Two Pages deployers run on each push, and pages.yml has failed twice recently while GitHub's own build succeeded.
- News: the latest news_runs show sources_checked 0, and run 114 on 22 December 2026 was not ok. Not diagnosed.
- market_sources.terms_status is unknown for all 27 shops.
- Pull request 37, typed prices (pa, pc, va, vc): merged to main on 23 December 2026 after Rodrigo's go-ahead. The iPhone app (commit 2e4d023) and the Android app (commit 15fc1c6) keep these fields. One member's 18 prices were then given pa and pc from the rupee figures that member typed. No other stored prices, and no other stored member data, are to be changed without Claude Code's review and Rodrigo's go-ahead.
- Pull requests 1 and 26 are also open.
- Unfinished work held by the Lead Developer: the paywall and entitlement build is live; username sign-in and passkeys are paused by Rodrigo until Mini GT is complete; interface languages are queued for last; the matcher for product-page shops waits on Rodrigo; dated prices for Gadsby's wait on Gadsby's reply.
- Older waiting items from the 15 December 2026 notes, not rechecked today: email alerts, staged barcodes, affiliate sign-ups, eBay developer sign-up, the Tomica rule, and catalogue questions for Rodrigo.
- Edge function source and most database migrations are not in the repository, so the deployed functions and the database are the only full record.
- Security headers: _headers is ignored by GitHub Pages (1 December 2026 review).

## 9. Routine tasks the Lead Developer does without being asked

The Lead Developer keeps these routines. A check that only reads may still run. Any change those routines would make to the website, the database, the server functions, the apps or stored member data comes to Claude Code for review and waits for Rodrigo's go-ahead, except a rollback of something that has just gone wrong, which the Lead Developer does first and reports at once.

The Lead Developer's own routines:

- UK shop stock and price check, enabled, every 2 days around 09:00 UK. Read-only check of UK die-cast shop stock and prices, reports the cheapest shops to Rodrigo.
- myMINI164 new missing-car and correction reports, enabled, daily around 09:00 UK. Read-only check of new catalogue_submissions and catalogue_reports, then the Lead Developer works through them. Working through a report that would change stored data or the live site waits for that review and go-ahead.
- After tonight's price refresh check, a paused one-off from 16 December 2026.

Other bots' routines for myMINI164, listed separately:

- myMINI164 News Editor: daily news check.
- Diecast Hunter: restock watches.

## Gaps not verified

- Whether each edge function secret is set.
- The full list of people with access to the Supabase project and to the outside accounts.
- Why price-capture times out, why rankings_dirty records an error, and why news runs checked 0 sources.
