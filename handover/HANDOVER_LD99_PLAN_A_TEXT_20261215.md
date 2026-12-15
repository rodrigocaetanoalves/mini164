# LD99: Plan A text fixes (15 December 2026, UK time)

Branch: ld99-plan-a-text-fixes on rodrigocaetanoalves/mini164, created from main e645fa51b. Nothing is pushed to main, nothing merged, no pull request, nothing applied to the live database.

## What is fixed

2. Limit sheet text (25 cars before the server status loads). The app builds the sheet with a built-in line "The free plan holds up to 25 cars...". The new block rewrites exactly that line to the Plan A wording (100 cars, 25 more per friend who adds 10 cars, up to 250). Result: it says 100 before the status loads and after. When the status has loaded, the existing FEATURE PLAN A block still writes the member's own allowance as before (the new block never touches that text, so they do not fight).
3. Founding notice ("The free plan now holds 25 cars"). The 25 comes from the database: public.paywall_config.free_cap is 25, and private.issue_founding_notice copies it into the notice payload. The one existing notice also stores 25. Fixed in two layers: the block shows 100 in the bell list for any notice that says 25 (works now, before any database change); the migration ld99_free_cap_migration sets free_cap to 100 and that one stored notice to 100 (unapplied).
4. Admin views and invite bonuses. private.plan_a_bonus_slots returns 0 unless the caller is that member. Correction to my earlier note: the current admin screens are not affected, because private.admin_allowance computes the bonus itself behind private.admin_assert(). The gap is any other code that asks collection_allowance about another member. The migration ld99_bonus_slots_migration lets private.is_admin() callers get the real value; members still get 0 for anyone but themselves (unapplied).
A11Y-006 Theme picker. The skin buttons and the Light or Dark buttons (the ones with data-skin or data-mode) become role menuitemradio with aria-checked kept in step with the existing tick. The other switches in that menu keep their own roles and are not touched.

## Skipped

UX-005 (old savechanges, loadchanges and autosave code). Not small and not safe to do in this pass. The three elements have no markup anywhere in the app (no id="savechanges", "loadchanges" or "autosave" in the app prefix, shell or bundle), so the buttons never appear, and the handlers are dead on the page. But the code behind them is shared: saveChanges is also called from another path (app_suffix.js line 6503), and fsFlush, the file handle (FSH), the IndexedDB handle and the Backup and Load functions form one save-file feature that markDirty and the sync dot still use. Removing it means editing app_suffix.js and rebuilding the 15.9 MB hashed bundle (new hash, new script line, old bundle left behind), which would also clash with the photo fixes and notes sweep branches that change the bundle. It needs its own pass.

## Approach (REBUILD.md): override block, not a bundle edit

Chosen: a new marked block in index.html, carried into builder/src/blocks. Why: the 25 lines in the bundle (app_suffix.js lines 6016 and 12170) would need a bundle rebuild and a push of the 15.9 MB bundle; the block is 3.9 KB, merges cleanly with other branches, and follows the same pattern the FEATURE PLAN A block already uses for this sheet. Uses no colours or CSS and adds no elements, so nothing can sit under the tab bar and all six skins in dark and light are unaffected. No app function is removed.

## Files changed

- index.html: one block added before </body>: FIX LD99 PLAN A TEXT (66 lines). Nothing else changed.
- builder/src/blocks/40-fix-ld99-plan-a-text.html (new): the block (numbered 40 when combined with the notes sweep, which is block 39).
- builder/src/blocks/order.txt: one line added.
- builder/src/versions.json: level_commit refreshed to e645fa51b (sync_from_live.py).
- handover/migrations/: the four SQL files below (copies).
- handover/HANDOVER_LD99_PLAN_A_TEXT_20261215.md: this file.

## Migration files (unapplied; also in /workspace/mymini164-backups/)

- ld99_free_cap_migration_20261215.sql and ld99_free_cap_rollback_20261215.sql
- ld99_bonus_slots_migration_20261215.sql and ld99_bonus_slots_rollback_20261215.sql
Both pairs were run in a scratch in-memory Postgres with stand-in tables: bonus slots for a member with 8 rewarded friends: member asking about self 150, admin asking about that member 150 (was 0), another member 0, null 0; free_cap 25 to 100 and back, notice payload 25 to 100 and back, bonus function restored. Take the usual backup before applying (the free_cap file lists the pre-image).

## Checks

- Scratch build: python3 builder/hosted.py --out /workspace/ld99/build-final then python3 builder/diff_live.py: exit 0, 383 files compared, bundle name and bytes match, every compared file matches the branch byte for byte, node --check passed. Baseline main built the same way also matched. Before adding the block the only difference between scratch builds was index.html, exactly the inserted block.
- builder/sync_from_live.py ran clean on the branch (it lifts the block and checks the rebuild).
- Headless Chromium against a local build of main (before) and the branch (after), mock backend and a made-up account only (no real account, nothing leaves the box), 390 x 844 and 1366 x 800, dark and light, status not loaded and loaded: 24 text checks, no page errors. Limit sheet before: 25 when the status has not loaded, 100 when loaded. After: 100 both ways. Founding notice before: 25. After: 100. Theme picker before: role menuitem, no checked state. After: menuitemradio with aria-checked true on the chosen skin and mode, following clicks (amethyst checked after choosing it, light checked after choosing Light).
- Control lists, signed in, all 16 views the page lists plus the theme picker, the limit sheet and the notification panel, phone and desktop: 40 lists, 15,803 controls before, 0 lost. The only change is the founding notice sentence (25 to 100). Files: /workspace/ld99/qa/control_compare.txt and results.json.

## Screenshots (/workspace/screens/ld99/)

limit_sheet_{before,after}_{phone,desktop}_{unloaded,loaded}_{dark,light}.png, theme_picker_{before,after}_{phone,desktop}_unloaded_{dark,light}.png, founding_notice_{before,after}_{phone,desktop}_unloaded_{dark,light}.png. unloaded means the paywall status call failed, loaded means it answered.

## How to push

Option A, push_files of the named files to main: index.html, builder/src/blocks/40-fix-ld99-plan-a-text.html, builder/src/blocks/order.txt, builder/src/versions.json, handover/migrations/*.sql, handover/HANDOVER_LD99_PLAN_A_TEXT_20261215.md. Option B, squash merge the branch. Either way, index.html work is one change at a time: tell Claude before it goes live. If the photo fixes or notes sweep go first, rebase: run python3 builder/sync_from_live.py, rebuild and rerun diff_live.py (the block file name and order.txt line may need renumbering, for example 40). Then run the two SQL migrations only with Rodrigo's own yes and a backup. The block is safe to ship before the SQL: it already shows 100.
If Plan A is ever switched off, remove this block (the limit sheet line would still say 100).
