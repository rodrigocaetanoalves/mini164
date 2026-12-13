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

## Push lock

- 13 Dec 2026, 23:22 UK: Cursor agent pushing the Step 6 builder source. Files: builder/src/blocks/15-redesign-step-6-start.html, builder/src/blocks/order.txt, builder/src/versions.json, handover/REBUILD.md, handover/WORKBOARD.md, index.html (Step 6 marker and scrim only). Bundle p/app-15dc45edcdb9.js unchanged.

## Done

- 13 Dec 2026, 23:16 UK: 7072f0303 on cursor/step6-community-profile-26da (Step 6 commit b5df65fa6, merged onto main c151f2122). Bundle p/app-15dc45edcdb9.js, unchanged. Phone community tabs (Activity, People, Rankings, Events) and the social profile. Supabase: public.user_privacy gained show_score, show_badge_count and show_honour, plus public.profile_face. public.featured_badges was checked and not changed. Backup: handover/backups/user_privacy_2026-12-13_step6_before.sql.
