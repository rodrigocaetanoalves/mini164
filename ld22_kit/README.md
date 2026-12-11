# LD-22 step 1 build kit (Hot Wheels, 634 wiki-sourced rows)

Kit only. Nothing here is served by the site. Built and checked on the box by the Lead Developer, 11 December 2026 (UK time, GMT).

Base: main c6d32ea5212a22e952e1921f964353f67874400a ("Show the Unit H company address in the site footer").

## What it does
Adds 634 coded Hot Wheels rows from PREPARED_hotwheels_safe_add_rows.csv, keyed HWyy-CODE (for example HW23-HKB89), marked wiki-sourced (p = "hwwiki" and a detail note "Source: the Hot Wheels fan wiki only (wiki-sourced), not yet confirmed by Mattel"). The 243 codeless rows are dropped. No case letter is applied (no source states one). Rows are appended at the end; every old row and detail is unchanged. No photo, no hid, scale 1:64 in catalogue_publish.txt.

## How to apply (cloud agent)
1. git clone the repo, check out main, confirm HEAD is c6d32ea5. If main has moved and touched index.html, p/app-*.js, p/d/ or catalogue_publish.txt, still run step 2: build_step1.py reads APP_URL, DETAIL_VER and DETAIL_BLOCKS from the clone's own index.html, so it rebuilds on top of the new main. Then the hashes below will differ; use the checks in step 4 instead.
2. Copy this kit folder outside the repo, then: python3 build_step1.py <path to repo clone>
   Expected print: "rows 79777 -> 80411 bundle app-d757d7b5eecb.js ver cf3a3f899e56 blocks 322 changed [319, 320, 321]" and "new 634 skipped 0 dropped codeless 243".
3. cd site_out_step1 && sha256sum -c ../EXPECTED_SHA256.txt (all OK on base c6d32ea5).
4. Copy site_out_step1/* over the repo (copy only, delete nothing). git status must show exactly: modified index.html (line 2178 only), catalogue_publish.txt (+634 lines at the end), p/d/319.json; new p/app-d757d7b5eecb.js, p/d/320.json, p/d/321.json. Run node --check on the new bundle. Keep the old bundle p/app-4cac17a02763.js and p/version_images.json.
5. One commit on main, message "Add 634 wiki-sourced Hot Wheels rows (HWyy-CODE keys)". Normal push, no force push.
6. After Pages deploys: https://mymini164.com/ returns 200 and serves APP_URL p/app-d757d7b5eecb.js; that bundle, p/d/320.json and p/d/321.json return 200; catalogue_publish.txt contains HW23-HKB89, HW95-91320, HW10-W2321 and HW13-W2321.
7. Do not commit this kit to main. Delete nothing.
