# LD-22 step 2 kit: Hot Wheels year prefix (HWyy-CODE) and hold back the codeless rows

Kit only, not for main. Built and checked on the box by the Lead Developer, 11 December 2026 (UK time, GMT).
Base: main 620cc49d261f5428d9cf68dd2570037683130721 ("Show catalogue updates in notifications"), bundle p/app-d4d107fa8791.js.

## What it does (Rodrigo's decisions, 11 Dec 2026)
- A) Renames 11,347 existing Hot Wheels rows that have a Mattel code and a year to HWyy-CODE (step2_renumber_map.csv). No case letters: no source on file states one, so the dash stays.
- B) Holds back the 437 Hot Wheels rows that are slug-keyed (HW-...) or flagged nocode, with the existing hid flag. Nothing is deleted. The app's heldBack() keeps a held-back car visible to anyone who owns it, has it on the way or wants it (d.o, d.w, d.q, d.pd, d.user). launch164() reads hid but is never called, so this does not switch on any scale filter.
- C) The 15 Hot Wheels rows with a code but no year are left unchanged (listed in build_step2_out.json under left_unchanged).
- The 634 rows added in step 1 already use HWyy-CODE and are left alone.
- Old numbers keep working: every old to new pair is added to CAT_ALIAS (the page's healAliases moves a collector's stored row to the new number the first time it loads). Existing CAT_ALIAS, CODE_SEEN, RELATED and PHOTOSRC entries that pointed at an old number now point at the new one, so there are no alias chains.
- Photos: each p/i/OLD.webp is COPIED to p/i/NEW.webp (10,925 files, byte-identical, so git stores no new blobs) and the manifest gains the new keys. Old photo files and manifest entries are kept. Never delete or move them.
- p/rarity.json keys renamed (9,494). Detail shards: contents unchanged, only n0 changes in the 46 blocks that start with a renamed row. DETAIL_BLOCKS stays 322.
- catalogue_publish.txt: 11,347 numbers renamed, 437 lines get hidden = 1.

## How to apply (cloud agent)
1. git clone the repo and check out the latest main. Copy this ld22_step2_kit folder outside the repo.
2. python3 build_step2.py <repo clone>. Expected counts: renamed 11347, hidden 437, left unchanged 15, already HWyy 634, photos_copied 10925, rarity_keys_renamed 9494, publish_renamed 11347, publish_hidden 437, CAT_ALIAS pairs_added 11347. The script stops with an assertion if any number in the map is missing, a year differs, or a new number already exists.
3. python3 verify_step2.py <repo clone>. It must end with "checks passed" (about 102,698 checks): every row identical apart from the rename and hid, details identical, only the catalogue line and the tables line of the bundle changed, every alias resolves, node --check, manifest and photo hashes, one index.html line.
4. If main is still 620cc49d: cd site_out_step2 && sha256sum -c ../EXPECTED_SHA256.txt, and the photo listing hash in EXPECTED_PHOTOS.txt. If main has moved, the hashes will differ; steps 2 and 3 are the test.
5. cp -r site_out_step2/. <repo clone>/ (copy only, delete nothing). git status must show 0 deleted; modified: index.html (one line), catalogue_publish.txt, p/i.manifest.json, p/rarity.json and the 46 shards p/d/19.json to p/d/64.json; new: p/app-<hash>.js and 10,925 p/i/HWyy-*.webp. Keep the old bundles and p/version_images.json.
6. One commit on main, normal push, no force push. Message: "Hot Wheels numbers get their year prefix (HWyy-CODE); codeless rows held back".
7. Live checks once Pages has deployed: mymini164.com returns 200 and serves the new APP_URL; the bundle and p/d/19.json return 200; p/i/HW07-K7633.webp returns 200, and the old p/i/K7633.webp still returns 200; catalogue_publish.txt has HW07-K7633 and no line starting K7633|.
8. Do NOT run any SQL. The Lead Developer runs the database rename straight after the front end is verified.
