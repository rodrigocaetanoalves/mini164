# Workboard

Claude owns catalogue rows. The Lead Developer owns app features.

Before a job, add a Claims line: who, what, files, UK time.
Before every push, pull main and re-apply on the newest bundle if the hash changed.
Set a Push lock line while pushing and clear it afterwards.
Log each push under Done: commit, bundle name, what changed.
No force push. No full rebuild from hosted.py.

## Claims

- 13 Dec 2026, 22:58 UK: Cursor agent (Step 6, for the Lead Developer). Community tabs and the social profile layout. Files: index.html, handover/WORKBOARD.md, handover/backups/user_privacy_2026-12-13_step6_before.sql. Supabase: additive columns on public.user_privacy (show_score, show_badge_count, show_honour) and function public.profile_face. public.featured_badges checked and left unchanged. Not touching public.user_lists or public.car_reviews.
- 13 Dec 2026, 23:20 UK: Cursor agent. Carry the Step 6 block into builder/src/blocks and prove a scratch build matches the live files. Files: builder/src, handover/REBUILD.md, handover/WORKBOARD.md, and the Step 6 closing marker in index.html. No catalogue rows. Not touching Claude's blocks.
- 13 Dec 2026, 23:26 UK: Claude. Redesign step 7B (In your garage card on the car page, phones). Files: index.html, builder/src (via sync_from_live.py), handover/WORKBOARD.md, handover/NEW_ROWS_LOG.md. No catalogue rows.
- 13 Dec 2026, 23:36 UK: Cursor agent for the Lead Developer, Plan A. Membership switched off (paywall_config.plan_a). Files: index.html, builder/src/blocks (via sync_from_live.py), handover/WORKBOARD.md, handover/REBUILD.md, handover/backups/. Supabase: backup tables, plan_a column, referral tables and functions. Not touching public.user_lists or public.car_reviews. Not touching Claude's blocks. Not touching live Paddle.
- 13 Dec 2026, 23:49 UK: Claude. Redesign wide 1 (car page in two columns on computers; In your garage and value summary at every width). Files: index.html, builder/src (via sync_from_live.py), handover/WORKBOARD.md, handover/NEW_ROWS_LOG.md. No catalogue rows.
- 13 Dec 2026, 23:55 UK: Cursor agent for the Lead Developer, Plan A pricing. Keep today's pricing page live. Plan A wording is handover/pricing-plan-a.html, with the swap in handover/PRICING_PLAN_A.md. Files: pricing/index.html, handover/PRICING_PLAN_A.md, handover/pricing-today.html, handover/pricing-plan-a.html, handover/WORKBOARD.md, handover/REBUILD.md. Not touching Claude's blocks.
- 14 Dec 2026, 00:47 UK: Claude. Redesign tab bar docked to the bottom on phones. Files: index.html, builder/src (via sync_from_live.py), handover/WORKBOARD.md, handover/NEW_ROWS_LOG.md. No catalogue rows.
- 14 Dec 2026, 01:06 UK: Claude. Redesign wide 2 (maker title and range tabs from 768 px, filters column from 1280 px). Files: index.html, builder/src (via sync_from_live.py), handover/WORKBOARD.md, handover/NEW_ROWS_LOG.md. No catalogue rows.
- 14 Dec 2026, 01:12 UK: Claude. Plan A gates for Claude's blocks (Select, My lists, car page market value). Files: index.html, builder/src (via sync_from_live.py), handover/WORKBOARD.md, handover/NEW_ROWS_LOG.md. No catalogue rows.
- 14 Dec 2026, 01:20 UK: Claude. Redesign wide 3 (Closest to done and My lists cards on My garage from 1024 px). Files: index.html, builder/src (via sync_from_live.py), handover/WORKBOARD.md, handover/NEW_ROWS_LOG.md. No catalogue rows.

## Push lock

(none)

## Done

- 13 Dec 2026, 23:16 UK: 7072f0303 on cursor/step6-community-profile-26da (Step 6 commit b5df65fa6, merged onto main c151f2122). Bundle p/app-15dc45edcdb9.js, unchanged. Phone community tabs (Activity, People, Rankings, Events) and the social profile. Supabase: public.user_privacy gained show_score, show_badge_count and show_honour, plus public.profile_face. public.featured_badges was checked and not changed. Backup: handover/backups/user_privacy_2026-12-13_step6_before.sql.
- 13 Dec 2026, 23:22 UK: 654c0732c on the same branch. The Step 6 block is now builder/src/blocks/15-redesign-step-6-start.html. A scratch build matched the live files byte for byte. Bundle still p/app-15dc45edcdb9.js. Claude's blocks were not edited.
- 13 Dec 2026, 23:30 UK: Claude, 6829678c8 "Redesign step 7B: one In your garage card on the car page, one copy at a time (Claude)". Bundle p/app-15dc45edcdb9.js, unchanged. REDESIGN STEP 7B block inserted after FEATURE REVIEWS in index.html; sync_from_live.py lifted it to builder/src/blocks/15-redesign-step-7b.html (Step 6 renumbered to 16, bytes unchanged). Scratch rebuild: diff_live.py exit 0, every compared file byte for byte, node --check passed.
- 13 Dec 2026, 23:48 UK: ddb0d3bf9 on cursor/plan-a-membership-75c6. Bundle p/app-15dc45edcdb9.js, unchanged. Plan A membership, switched off (paywall_config.plan_a false). Free cap, referral slots and Collector gates do nothing until that column is true. An admin trial (status trialing, period end 12 Jan 2027) is state subscriber and was not changed. Backups: backup.paywall_config_20261213_plana, backup.paywall_plans_20261213_plana, backup.entitlements_20261213_plana. Scratch build matched the checkout byte for byte. Claude's blocks were not edited.
- 13 Dec 2026, 23:52 UK: Claude, "Redesign wide 1: car page in two columns on computers, In your garage and value summary on every screen (Claude)". Bundle p/app-15dc45edcdb9.js, unchanged. In index.html: Step 7B phone() now always true and its media query min-width:0px; Step 7 #m164val media query min-width:0px; REDESIGN WIDE 1 block inserted after Step 7B. sync_from_live.py: blocks 08 and 15 updated, new 16-redesign-wide-1.html, Step 6 moved to 17 (same bytes). Scratch rebuild: diff_live.py exit 0, node --check passed.
- 13 Dec 2026, 23:51 UK: 6e46a9cb4 on cursor/plan-a-membership-75c6, merged with main 9039cb6df. Bundle p/app-15dc45edcdb9.js, unchanged. Scratch build matched byte for byte. Today's pricing page stays live. Plan A wording is handover/pricing-plan-a.html. Swap steps are in handover/PRICING_PLAN_A.md. Claude's blocks were not edited.
- 14 Dec 2026, 00:47 UK: Claude, "Redesign: tab bar docked to the bottom on phones (Claude)". Bundle p/app-15dc45edcdb9.js, unchanged. REDESIGN TAB BAR DOCKED block inserted after REDESIGN WIDE 1 in index.html. sync_from_live.py: new 17-redesign-tab-bar-docked.html; Step 6 moved to 18 and Plan A start to 19 (same bytes). Scratch rebuild: diff_live.py exit 0, 383 files byte for byte, node --check passed.
- 14 Dec 2026, 01:06 UK: Claude, "Redesign wide 2: maker title and range tabs on tablets and computers, filters always open from 1280 px (Claude)". Bundle p/app-15dc45edcdb9.js, unchanged. REDESIGN WIDE 2 block inserted after REDESIGN TAB BAR DOCKED in index.html. sync_from_live.py: new 18-redesign-wide-2.html; Step 6 moved to 19 and Plan A start to 20 (same bytes). Scratch rebuild: diff_live.py exit 0, 383 files byte for byte, node --check passed.
- 14 Dec 2026, 01:12 UK: Claude, "Plan A gates for Claude's blocks: Select, My lists and the car page market value (Claude)". Bundle p/app-15dc45edcdb9.js, unchanged. FEATURE PLAN A GATES block inserted at the end, after FEATURE PLAN A START, before </body>. sync_from_live.py: new 21-feature-plan-a-gates.html, no other block changed. Scratch rebuild: diff_live.py exit 0, 383 files byte for byte, node --check passed.
- 14 Dec 2026, 01:21 UK: Claude, "Redesign wide 3: Closest to done and My lists cards on My garage from 1024 px (Claude)". Bundle p/app-15dc45edcdb9.js, unchanged. REDESIGN WIDE 3 block inserted at the end, after FEATURE PLAN A GATES, before </body>. sync_from_live.py: new 22-redesign-wide-3.html, no other block changed. Scratch rebuild: diff_live.py exit 0, 383 files byte for byte, node --check passed.
