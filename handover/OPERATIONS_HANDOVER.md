# Operations handover

Checked against `main` at `a802427f7cf2f03fe3cebef76a8c2b4bed7c6aa4` (18 December 2026). Every name below was read from this checkout: `.github/workflows/`, `supabase/migrations/`, `builder/src/`, `pay/index.html`, `pricing/index.html`, `privacy.html`, and `handover/`. Where a live database value is quoted, the sentence names the handover file that recorded it. This note does not query Supabase.

The project URL used by the catalogue publish workflow is `https://zxemttgikhcusnxlfhjs.supabase.co`.

## 1. Paddle webhooks and billing

The website starts a subscription from Account, or from the free-plan limit sheet. `builder/src/index.shell.html` posts to the edge function `create-checkout-session` with the signed-in member's token and a body `{ plan }` (`monthly` or `yearly`). A referral code is added only while `REFERRAL_UI` is true. That constant is `false`, so the body sent today has no code. The function must answer `{ url }` with an `https` address. The browser then leaves for that address.

`pay/index.html` is the public checkout page, served at `/pay`. `create-checkout-session` is expected to return `https://mymini164.com/pay?_ptxn=txn_...`. This page opens Paddle.js inline for that transaction id. A paid checkout is sent to `https://mymini164.com/?billing=success`. A closed unpaid checkout is sent to `https://mymini164.com/?billing=cancelled`. Price ids are not in the page. The comment in the page says the transaction is built server side and must use the live price ids in `paywall_plans.paddle_price_id`.

Live and sandbox. The page now in the tree is the live checkout. Commit `65364d279` ("pay: switch Paddle checkout page to live client token") replaced a sandbox copy. The old copy set Paddle's environment to sandbox and accepted only a `test_` client token. The current page does not call `Paddle.Environment.set`, so Paddle.js uses production. It opens a checkout only when the client token matches `live_` plus 27 letters or digits. Anything else, including a token from the other Paddle environment, stops with "Payments are not open yet." The client token is public by design. The same comment says an API key, a webhook secret and a notification secret must not be put in this file.

After `?billing=success`, the shell polls `my_paywall_status` up to ten times, two seconds apart, until `state` is `subscriber`. The comment there says the payment reaches the site through Paddle's webhook a moment after the page returns. This repository has no webhook function source, and no file names the webhook secret.

Manage subscription calls `create-portal-session` with an empty body. The server looks up that account's Paddle customer. Error codes the shell turns into plain sentences:

- checkout: `already_subscribed`, `referral_discount_not_configured`, `referral_check_failed`, `billing_not_configured`, `live_payments_not_enabled`
- portal: `no_subscription`, `billing_not_configured`, `live_payments_not_enabled`, `portal_not_configured`

`billing_not_configured` and `live_payments_not_enabled` are shown as "Subscriptions are not open yet." Deleting an account is blocked when `my_paywall_status.billing_source` is `paddle` (the server error `active_paddle_subscription` uses the same message). An Apple subscription does not block deletion. The shell tells that member to cancel in Apple Settings.

Plans and entitlements, from `handover/backups/plan_a_20261213_schema.sql` (shape on 13 December 2026, before `paywall_config.plan_a` existed). That file records columns and checks. It does not hold price ids or keys.

`public.paywall_plans`: `code` (`monthly` or `yearly`), `label`, `amount_minor`, `currency` (must be lower case, default `gbp`), `billing_interval` (`month` or `year`), `active`, `stripe_price_id`, `app_store_product_id`, `google_play_product_id`, `paddle_price_id`, `updated_at`. At that backup: monthly 199 gbp, yearly 1499 gbp, both active. No lifetime row, and the check does not allow one. The limit sheet reads `code,amount_minor,currency` for active rows and falls back to £1.99 and £14.99 (`builder/src/app_suffix.js`).

`public.entitlements`: primary key `(user_id, kind)`. `kind` is `founding` or `subscription`. `provider` is `founding`, `admin`, `stripe`, `paddle`, `app_store` or `google_play`. `status` is `active`, `trialing`, `past_due`, `incomplete`, `canceled` or `expired`. Also `plan_code`, `provider_customer_id`, `provider_subscription_id`, `current_period_end`, `cancel_at_period_end`, `source_observed_at`, `last_event_id`, `reason`, `founding_notified_at`, `granted_at`, `updated_at`. Founding rows must use provider `founding`, status `active`, and no period end. At that backup: four active founding rows and one canceled Paddle test subscription. An admin trial (status `trialing`, period end 12 January 2027) was added after the backup and was left as a subscriber.

`public.paywall_config` at that backup: single row `id = 1`, `enforcing` (true), `free_cap` (25), founding window, founding badge id and name. Later files add columns. `handover/migrations/ld99_free_cap_migration_20261215.sql` records a 15 December pre-image of `plan_a true`, `enforcing true`, `free_cap 25`, and says the file itself is unapplied. `handover/migrations/ld116_price_drop_alerts_migration_20261215.sql` adds `price_drop_alerts_enabled` (default false).

`my_paywall_status` is what the page reads. The 13 December note says it then returned `enforcing`, `free_cap`, `social_free`, `held`, `allowance`, `state` and `founding_badge_name`. The shell now also reads `billing_source` (`paddle` or `apple`). The Plan A block also reads `plan_a`. The shell comment dated 18 December 2026 says Apple billing stays false until the RPC returns `billing_source`.

Pricing pages. `pricing/index.html` is the same bytes as `handover/pricing-plan-a.html`: free for up to 100 cars, extra cars from invites, Collector at £1.99 a month or £14.99 a year including VAT. `handover/pricing-today.html` is the older 25 car page. `handover/TERMS_WORDING_20261215.md` says Plan A has been live since 15 December 2026 and that `handover/PRICING_PLAN_A.md` is a historical record of the old page. The pricing page is static. It cannot read `paywall_config.plan_a`.

`privacy.html` (last updated 18 December 2026) says website payments are taken by Paddle, card details never reach MYMINI164, and Paddle tells the site the subscription state. Subscriptions bought in the iPhone or iPad app store Apple's transaction reference, product, status and end date.

## 2. Paywall and feature switches

Page literals, in `builder/src/index.shell.html`. Changing either one means editing the shell and rebuilding. They are not database flags.

- `PAYWALL_UI` is `true`. The comment calls it the switch for every paywall and referral change in the page, the shell and the application. While it is false, none of that code runs.
- `REFERRAL_UI` is `false`. While it is false there is no shop-code box, no `?ref=` memory, and no code on checkout. The comment says to set it true only together with the referral SQL. The call to `my_referral_summary` is still behind that flag, with the comment "migration not applied: nothing shown".

Database flags the page also requires:

- `paywall_config.enforcing` and `referral_config.enabled`. The shell comment says the page literal and those two database switches must all be on before a member sees the paywall and shop-code UI. With `REFERRAL_UI` false, the shop-code UI is off even if `referral_config.enabled` is true.
- `paywall_config.plan_a`. `builder/src/blocks/20-feature-plan-a-start.html` turns Plan A on only when `my_paywall_status` returns `plan_a === true` and `enforcing === true`. Otherwise the block draws nothing. `window.m164Paid()` is true when Plan A is off, when the paywall is not enforcing, or when `state` is not `free`. `state` `subscriber` covers active, trialing and past_due whose period has not ended, including an admin trial. `founding` is paid for life.
- `builder/src/blocks/21-feature-plan-a-gates.html` uses `m164Paid()`. While Plan A is on and the member is free, Select, My lists and the car-page market value ask for the Collector plan. Adding cars by hand, CSV import, what you paid and your own value stay free.
- `builder/src/blocks/40-fix-ld99-plan-a-text.html` rewrites the built-in "25 cars" limit-sheet line to the Plan A wording (100, plus 25 per friend who adds 10 cars, up to 250), and rewrites a founding notice that still says 25. The comment says that notice rewrite does nothing once `ld99_free_cap_migration` is applied. The SQL file is still marked unapplied.
- `paywall_config.price_drop_alerts_enabled`. See section 3. It does not change the page.
- `builder/src/blocks/30-feature-release-alerts-start.html` is a per-member Settings switch. It reads `release_alerts_enabled` and saves with `set_release_alerts`.
- `builder/src/blocks/48-feature-admin-mode.html` is a browser switch (`localStorage` key `m164-adminmode`), off by default. It only hides admin tools in this browser. Database rules are unchanged.
- `builder/src/blocks/38-feature-member-prices.html` adds the Privacy switch "Use my prices in the price guide" (`my_share_prices`, `set_share_prices`). The name `members_paid_enabled` appears only in `handover/WAITING_FOR_RODRIGO_20261215.md`. This checkout does not show its current value.

Last recorded Plan A database state. The unapplied free-cap file's pre-image, captured 15 December 2026, is `plan_a true`, `enforcing true`, `free_cap 25`. `handover/TERMS_WORDING_20261215.md` says the plan itself has been live since that day. `builder/src/app_suffix.js` still contains the built-in 25 car sentence. Block 40 rewrites it on the page. `free_cap` is what the founding notice copies, and what the allowance uses when `plan_a` is off (`ld99` file comment). With `plan_a` on, that comment says enforcement does not use `free_cap`.

How to toggle Plan A without the page and the database disagreeing:

1. Read `my_paywall_status` for one account and confirm `plan_a` and `enforcing` before changing anything.
2. The public pricing page does not follow the column. `handover/PRICING_PLAN_A.md` says to copy `handover/pricing-plan-a.html` onto `pricing/index.html` in the same change as setting `plan_a` true, and to copy `handover/pricing-today.html` back in the same change as setting it false. The Plan A copy is already the live `pricing/index.html` (same bytes). Turning the wording off is the `pricing-today.html` copy, committed and pushed to `main`.
3. Leave `PAYWALL_UI` true if members should still see Account plan controls. Setting it false hides the whole paywall UI, including the return from Paddle, and needs a rebuild.
4. Leave `REFERRAL_UI` false unless the referral SQL is applied in the same change. Plan A invites are separate: the Plan A block calls `plan_a_attach` and `plan_a_summary`, and only while the server says Plan A is on.
5. Do not edit `p/prices.json`, `builder/src/shelf.json` or a built `p/` file to change a switch.

`builder/src/blocks/20-feature-plan-a-start.html` also gates scan, CSV, portfolio, value, stats and buy views for a free member while the server switch is on. Collector-only blocks (own photos, community photo posts, shop prices, AI scan) call `m164Paid()` or show the Collector prompt.

## 3. Scheduled jobs and GitHub Actions

Three workflows, all under `.github/workflows/`.

`pages.yml`, name "Deploy static content to Pages". On every push to `main`, and `workflow_dispatch`. Permissions: contents read, pages write, id-token write. No secret. The deploy step sets `timeout: 1800000` (30 minutes), because the site's sync can take longer than the default 10. Concurrency group `pages`, in-progress runs are not cancelled.

How the site is published since 29 December 2026 (pull request 210, merge 08ed86380). The Pages setting in GitHub is "GitHub Actions", so `pages.yml` is the only publisher. Before that it was "Deploy from a branch", and GitHub also published the whole repository on every push. `tools/site_upload.py` chooses the files: the pages, `robots.txt` and the like, and `p/`. The folders builder, handover, tools, supabase and .github, `README.md`, `catalogue_publish.txt`, `p/i.manifest.json`, `p/mercari_sold.json` and `p/mercari_rotation.json` stay in the repository and answer 404 on the site. It then lists every address the page, the application, the small pages, both apps and the server functions ask for. If one is missing the run fails before the upload, and the site stays as it was. The list with its proofs is in pull request 210. A new address that only an app or a server function reads must be added to `ASKED` in that script. A new kind of file outside `p/` must be added to `SERVED`.

Seen on the day of the change: the merge was pushed at 11:40 UTC, ten minutes before the setting was changed, so GitHub's old publisher ran once more on that push and the site served the whole repository again until `pages.yml` was started by hand at 12:43 UTC (run 52523109160). The first price read after that (commit 35aad3931, 13:17 UTC) started `pages.yml` itself and no other publisher ran. To check which way the site was published, ask for `tools/save_prices.py` on the site: 404 means `pages.yml` published it.

A failed run named "NOT PUBLISHED, these addresses are used and would be missing" means the site is still the previous version. Put the file back or correct the address, and push.

Old application files (`p/app-*.js`): `--builds all` in `pages.yml` keeps every one on the site. A number keeps those that were live in the last so many days.

Rollback of the way of publishing: in GitHub, Settings, Pages, set the source back to "Deploy from a branch", branch `main`, folder `/`; then revert merge 08ed86380. GitHub then publishes the whole repository again. Reverting alone also works while the setting stays "GitHub Actions", because the older `pages.yml` uploads the whole repository itself. Rollback of a bad page or catalogue is a revert of that pull request, as before.

`publish-catalogue.yml`, name "Publish catalogue to Supabase". On a push to `main` that changes `catalogue_publish.txt`, and `workflow_dispatch`. Secret: repository secret `SUPABASE_SERVICE_KEY` (the service role key). If it is empty the job prints that there is nothing to publish and skips. It does not fail the job. With the key set, it posts `catalogue_publish.txt` in chunks of 2000 lines to `/rest/v1/rpc/publish_catalogue` with `final_chunk` on the last chunk, then reads the latest `catalogue_publish_log` row. The workflow comment says the database function upserts on car number and deletes nothing. `handover/REBUILD.md` says this secret is used only by this workflow, and must not be copied into the repo or the builder. `handover/QUESTIONS_FOR_RODRIGO.md` item 2 (13 December 2026) says publishes had succeeded, for example run `49131907418`. This checkout cannot see whether the secret is set today. The skip path is still in the workflow, so an empty secret is still a silent skip. `.github/workflows/refresh-prices.yml` says it does not use this secret.

`refresh-prices.yml`, name "Refresh shop prices". Schedule `17 11 * * *` and `17 22 * * *` (UTC), plus `workflow_dispatch`. No secret. It uses the workflow token. Permissions: contents write, actions write. Timeout 300 minutes (comment: KidBX reads each in-stock product page). A scheduled run skips when `p/prices.json` field `updated` is under 720 minutes old. A manual run never skips. The job runs `tools/refresh_prices.py`, then `tools/save_prices.py` (pull request 208) commits `p/prices.json`, `p/shop_titles.json` and `tools/kidbx_refs.json` when they changed and pushes to `main`. When `main` changed those files during the read, it puts the two together. A read that cannot be saved is kept for 30 days as the artifact `shop-read-not-saved`. A push made with the workflow token does not start other workflows, so the job then runs `gh workflow run pages.yml --ref main`.

The comment in that file (LD-118, 16 December 2026) is the known timing issue: GitHub had been starting the scheduled run about 11 hours late (the 00:01 runs on 13 and 14 December started at 10:54 and 11:40; the 22:17 run for 15 December started at 09:49 on 16 December), and the job takes about 1 hour 40 minutes with KidBX. The 11:17 UTC schedule is there so a late start lands around 22:50 and finishes before the 01:35 capture. The 22:17 UTC schedule remains as a fallback and skips itself when the file is already fresh. Shops the script cannot read keep their last prices, marked not re-checked. Gadsby's is one of those: `handover/MANUAL_PRICES.md` says the daily job rebuilds the Gadsby's entry from the newest `tools/manual_prices/gadsbys_minigt_instock_YYYY-MM-DD.csv`.

Supabase `pg_cron`. `supabase/migrations/` has one file, `20261215010000_community_photo_posts.sql`, and it schedules nothing. The jobs below are recorded in handover notes and in `handover/migrations/`, not in `supabase/migrations/`.

From `handover/HANDOVER_ITEMS_27_37_20261215.md` (database work on 15 December, logged as applied there):

- Jobs 6, 7 and 8, name `price-capture` in `private.run_job`. One of them is the 20:35 run, and a 01:35 UTC capture is also named in that file. They call the `price-capture` edge function, which calls `public.capture_shop_prices`.
- Job 9, `retail-metrics`.
- Job 12, `fx-refresh`. Sent over HTTP. Job 15 confirms the HTTP result.
- Job 13, `daily-metrics`. `handover/WAITING_FOR_RODRIGO_20261215.md` says that, as a stopgap for the late price file, job 13 also runs at 13:10 and 21:10 UTC.
- Job 14, `mymini164-market-freshness`, 03:45 UTC, `private.run_job('freshness')`, which calls `private.enforce_market_freshness`. `market_sources.max_age_hours` was null and `delete_on_end` false, so the first run changed 0 rows.
- Job 15, `mymini164-job-reconcile`, every 20 minutes, `private.job_runs_reconcile()`, confirming the HTTP result of the capture and fx jobs.

From `handover/HANDOVER_ITEMS_33_40_20261215.md`: job 16, `mymini164-client-errors-purge`, 03:25 UTC, `private.run_job('client-errors-purge')`, which calls `private.purge_client_errors()` (rows older than 30 days).

From `handover/migrations/ld116_price_drop_alerts_migration_20261215.sql` and `handover/HANDOVER_LD116_PRICE_DROP_ALERTS_20261215.md`: `mymini164-price-drop-alerts`, `5 21 * * *` (the note says pg_cron runs in GMT, after the 20:35 capture). The command is `select private.price_drop_alerts_run(false)`. `p_dry false` is the real run. The function reads `price_drop_alerts_enabled` and, while that is false, returns `skipped` and writes nothing. `p_dry true` counts only and works with the flag off. To turn alerts on, the handover says Rodrigo's yes, then `update public.paywall_config set price_drop_alerts_enabled = true where id = 1`. The cron command already passes `false`. The flag is what gates it.

`handover/migrations/ld119_capture_timeout_migration.sql` (applied 16 December 2026, about 12:48 UTC): the 12:35 UTC capture failed because `capture_shop_prices` inherited the authenticator role's 8 second `statement_timeout`. The function's own timeout was set to 120 seconds. A rerun via `private.run_job('price-capture')` then inserted 11,165 rows for 21 shops.

Check runs with `select * from private.job_runs order by id desc limit 20` and `public.admin_job_runs` (admin only). The original cron commands are named as `cron_jobs_before_20261215.sql` in the items 27 to 37 note. That file is not in this checkout.

## 4. Invoice import pipeline

A member's import address is `add-` plus the token from `my_invoice_address`, at `in.mymini164.com` (`builder/src/app_suffix.js`). `rotate_my_invoice_address` replaces it and the old address stops. The Account panel copies the address and lists pending imports.

`privacy.html` says Resend receives the forwarded order email and passes it on to be read. The email itself is not kept. Unconfirmed imports are deleted after 30 days. The kept fields are shop, date, cars and prices, shown for the member to check.

The client comment names the server reader `invoice-inbound`. Nothing in the browser calls that function. Its source is not in this repository, so this note cannot list its JWT setting, its secrets, or a parser file. There is no eBay parser and no per-shop parser in the tree. eBay in the app is a sentence when no tracked shop has the car in stock ("It is an eBay hunt"), and an example in the "Bought from" field. `handover/HANDOVER_SHOP_VALUE_20261215.md` says eBay is not used for market value. `handover/HANDOVER_LD103_LD117_20261215.md` still lists eBay developer and EPN sign-ups as waiting on Rodrigo.

What the client does with rows the server has already written:

- Reads `invoice_imports` where `status` is `pending` (columns include `kind`, `shop`, `order_number`, `order_date`, `currency`, `total`, `subject`, `parse_notes`) and `invoice_import_lines` (`raw_name`, `raw_code`, `qty`, `unit_price`, `matched_car_number`, `confidence`, `match_method`, `include`).
- Drops a server match the catalogue on the device does not have.
- If a line has no match, a local fuzzy match may fill it when confidence is at least 0.5 and at least two name tokens hit (`window.M164_INVOICE_FUZZY`).
- A language blister or packaging phrase in the raw name (the pattern lists german, swedish, hungarian, chinese, japanese, french, italian, spanish, english, korean, thai, dutch, polish, czech, danish, finnish, norwegian, portuguese, arabic, turkish, greek, russian, then blister, packaging, card or box) selects that version's catalogue row when one exists. Otherwise the main car is used and the version is kept in the note.
- A `parse_notes.notes` entry that starts with `balance due ` is copied into the car note.
- Nothing is written to the collection until the member confirms. Confirm calls `patch()`, the same write path as any other edit, so the free-plan cap applies. Lines the cap refuses are not marked added.
- `kind` `shipping` moves a car that is on the way (`o` 2) to owned (`o` 1). Any other kind adds copies as on the way, with the unit price converted to GBP when `RATES` has that currency, the order date, and the shop.

`git log -S invoice-inbound -- builder/src/app_suffix.js` shows one commit, `c151f2122` ("Carry the live site into the builder so a rebuild matches main"). No later commit on that file introduces the invoice reader. The language-version match and the balance-due note are in the current file. They are not a separate later fix in this repository.

## 5. Edge functions inventory

At this commit there is no `supabase/functions/` directory. `git log --all -- supabase/functions` is empty. There is no `config.toml`, so JWT mode (`verify_jwt`) and function secrets are not configured in the repo. The names below are the ones the site and the handover notes actually use. Required secrets are not named anywhere in the tree, except the GitHub secret in section 3, which is not an edge-function secret.

Called from the browser with the member's token (`callFn` in `builder/src/index.shell.html` posts to `/functions/v1/<name>` after refreshing the session):

- `create-checkout-session`. Starts a Paddle transaction. See section 1. The function re-checks who is asking. Secrets are not named. The error `live_payments_not_enabled` means live billing can be switched off on the server without a site change.
- `create-portal-session`. Opens Paddle's customer portal for this account. Empty body. Secrets are not named.

Called from the browser with `AUTH.rest` (the member session):

- `check-user-photo`. `builder/src/blocks/35-feature-own-photos.html` and `builder/src/blocks/37-feature-community-photos.html` post `{ id }` to `/../../functions/v1/check-user-photo` after the photo is stored. The 16 December workboard entry says the old `/../functions/v1/...` path was resolved under `/rest/` and returned 404. The community block treats HTTP 422 as a refused photo. `builder/src/blocks/46-fix-photo-metadata.html` redraws the JPEG on a canvas so iPhone EXIF, XMP and IPTC are dropped before this check. `supabase/migrations/20261215010000_community_photo_posts.sql` says the check runs without a member session, so a null `auth.uid()` is left alone by the hide guard. That is a database comment, not a `verify_jwt` setting. The migration header says the pull request does not apply the file.
- `identify-car`. `builder/src/blocks/51-feature-ai-scan.html` (18 December 2026). The comment says Grok, live that day, Collector plan only, 20 photos a day, photo not stored. The page posts `{ image, hint? }` (JPEG, longest side 1280, kept under about 2 MB). Status 401 needs sign-in, 403 or `not_collector` opens the Collector prompt, 413 is too large, 422 is no car in the photo, 429 is the daily 20, 503 is busy. Matching against the catalogue happens on the device. `privacy.html` also describes an AI scanner in the iPhone or iPad app whose photo goes to Anthropic. That paragraph does not name `identify-car`. Treat them as two descriptions until the function source is in the repo.

Named, not called from the browser, source not in the tree:

- `invoice-inbound`. Reads a forwarded order email. See section 4. `privacy.html` names Resend as the receiver. No signing secret is written down.
- `price-capture`. Handover notes call this an edge function. Cron jobs 6, 7 and 8 call it through `private.run_job('price-capture')`. It calls `public.capture_shop_prices`. LD-104 note: version 2 passes shop titles. LD-108 note: version 3 passes special-listing tags (`sp`). Before-copies are named as files under `/workspace/mymini164-backups/`, which is not in this checkout. Secrets are not named.

`fx-refresh` (cron job 12) is an HTTP call whose result job 15 reconciles. The notes do not call it an edge function, and there is no source for it here.

## 6. Half-finished or waiting work

`handover/WORKBOARD.md` push lock is `(none)`. Its Claims list is a log of past claims, not an open queue.

Still marked off or unapplied in the files themselves:

- Want-list price-drop alerts. Flag `price_drop_alerts_enabled` default false. Cron is installed and returns skipped while the flag is false. The app does not draw `payload.source` `price_drop` as its own layout, and no opt-out was added (`handover/HANDOVER_LD116_PRICE_DROP_ALERTS_20261215.md`).
- `handover/migrations/ld99_free_cap_migration_20261215.sql` and `ld99_bonus_slots_migration_20261215.sql` still say unapplied. The free-cap file's pre-image is `free_cap` 25 while the live pricing page and block 40 say 100. Apply only with a backup. The block is safe before the SQL. If Plan A is later switched off, the block's own comment says to remove it, because the limit sheet would still say 100.
- `handover/migrations/ld110_country_notification_PREPARED_NOT_RUN_20261215.sql`. "Choose your country" notices. The file says run only when the shops-by-country front end is live and Rodrigo has been told. The block is in `builder/src/blocks/42-feature-shops-by-country.html`. No later note in `handover/` says the insert ran.
- `supabase/migrations/20261215010000_community_photo_posts.sql`. Header: review, backup, then apply. The pull request does not run it. The 15 December workboard entry says the same. Photo blocks in the page assume `user_photos`, `check-user-photo`, and the photo RPCs. This checkout has no later note that the migration was applied.
- Client errors. `handover/HANDOVER_ITEMS_33_40_20261215.md` says the table, `log_client_error`, `admin_client_errors` and the purge cron exist, and there is no screen yet.
- Shop freshness ages. Item 29 and the 15 December waiting list say `market_sources.max_age_hours` is unset, so job 14 changes nothing. No later handover file records a value.
- `members_paid_enabled`. Only named in the 15 December waiting list, "stays off until you confirm the privacy line". The member-prices block and the privacy notice for members' prices are in the tree. The flag's live value is not.

`handover/WAITING_FOR_RODRIGO_20261215.md` is the 15 December approval list. Later notes supersede some lines. `handover/HANDOVER_LD103_LD117_20261215.md` says the photo-form fixes, the notes sweep (pull request 26) and the Plan A text fixes were put live that morning, and that Shopify shop reading was approved. Terms and refunds wording is marked live in `handover/TERMS_WORDING_20261215.md`. The price-file timing option in the waiting list (move the workflow to `17 22 * * *`) was done inside `refresh-prices.yml`, which now has both 11:17 and 22:17 UTC. GitHub access cards and the unsigned `gh` command are described as they stood on 15 December. This note does not recheck GitHub settings.

Still listed as waiting in `handover/HANDOVER_LD103_LD117_20261215.md`:

- Email alerts (items 13 and 41).
- 32 staged barcodes in `public.barcode_staging`.
- Affiliate sign-ups: Awin, Webgains, Partnerize.
- Yahoo Japan and Rakuten ids.
- eBay developer and EPN sign-ups.
- Amazon, marked low priority.
- Turning on LD-116 price-drop alerts.
- Gadsby's reply to the listing email. Separate from that, `handover/MANUAL_PRICES.md` (18 December 2026) is the hand-fed price list the daily job already rebuilds.
- The Tomica rule. Regular Tomica stays held. See `handover/TOMICA_REGULAR_HELD_20261215.md`.
- The 44 matcher moves.

`handover/QUESTIONS_FOR_RODRIGO.md` still asks for catalogue decisions: how to show Mini GT numbers with no identified car (item 1), release dates the maker sites do not give (item 3), 11 BBR products with no stock line (item 4), and real-car years stored as release years (item 5). Item 2 (Supabase publish) is marked answered.

Interface languages. No language switch exists in `builder/src/blocks/` or in the handover notes. Pages that set a language use `lang="en-GB"` (`builder/src/index.shell.html`, `pricing/index.html`, `pay/index.html`, `privacy.html`, `terms.html`, `refunds/index.html`, `values/index.html`, `contact.html`, `404.html`). The Paddle checkout sets `locale` to `en`. The device language is used for one guess: `builder/src/blocks/42-feature-shops-by-country.html` takes a region from `navigator.languages` after the time zone, to pre-fill Your country. Invoice language handling in section 4 is about blister versions, not the interface.

Native iPhone and iPad app. What this repo holds:

- Catalogue files for the app, written by `builder/hosted.py`: `p/catalogue-app.json`, `p/catalogue-app.meta.json`, and `p/catalogue-app.extras.json` (`CAT_ALIAS`, `BRAND_GROUP`, `BARCODES`, `RATES`, `EXTRA_VER`). The workboard entry of 17 December 2026 says the app downloads the catalogue when the meta version changes.
- Website guard for an Apple subscription, added in `9c4c153f8` (18 December 2026) in `builder/src/index.shell.html`. It hides Paddle checkout and the Paddle portal when `billing_source` is `apple` and `state` is `subscriber`. Until the RPC returns `billing_source`, that guard never fires.
- `paywall_plans.app_store_product_id` and `entitlements.provider` value `app_store`, recorded in the 13 December schema note.
- `privacy.html` (18 December 2026) describes Apple as Merchant for in-app subscriptions, a push token for notifications (deleted on sign-out, when Apple says it is invalid, and on account deletion), and the in-app AI scanner sending the photo to Anthropic with a 20 a day record. No function name is given for the Apple notification endpoint or the in-app scanner.

No handover file names a Supabase Dashboard setting, an App Store shared secret, or a push-key secret that is still waiting. Those items are not invented here. The nearest written gap is the `billing_source` field the website is already prepared to read.
