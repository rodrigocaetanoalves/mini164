# Rebuilding myMINI164 from source

Levelled against main `df34725ca37f418265423d82d3815b3377ec3f64` (13 December 2026, 22:56 UTC, "Feature: reviews on the car page (Claude)").

A scratch build from `builder/` matches that commit byte for byte on every file the builder writes, including the bundle hash `p/app-15dc45edcdb9.js`. The comparison covered 383 files. `node --check` passed.

The same check was run again after the Step 6 block was lifted into `builder/src/blocks/15-redesign-step-6-start.html`. The scratch folder still matched the checkout byte for byte, and the bundle name was still `p/app-15dc45edcdb9.js`.

The older compilers (the 16 October source archive and `MINI164_source_recovered_2026-12-08.tgz` on Drive) do not know about the rows and page blocks added after they were saved. Do not run them against this catalogue. The builder that reproduces the live site is `builder/hosted.py`.

## What the builder writes

From `builder/src` it writes:

- `index.html`, with the bundle script line filled in and the marked blocks inserted before `</body>`
- `p/app-<hash>.js`, named from the sha256 of its own bytes (first 12 hex digits)
- `catalogue_publish.txt`
- `p/d/*.json` (the detail slots, including `dicts.json`)
- `p/i.manifest.json` (the images index)
- `p/extra.json`, `p/rarity.json`, `p/prices.json`, `p/version_images.json`
- the small brand files in `p/` (icons, favicon, web manifest)
- the static pages (`contact.html`, `privacy.html`, `terms.html`, `404.html`, `pay/`, `pricing/`, `refund/`, `refunds/`, `robots.txt`, `sitemap.xml`, `CNAME`, `_headers`, `.nojekyll`), copied unchanged

It does not write the photographs in `p/i/`. Those stay in the checkout. Pass `--link-photos` only when you want a scratch folder that can show pictures. It hard-links them and does not rewrite them.

It does not delete old `p/app-*.js` bundles. A scratch folder contains only the bundle it just built. The copies already in the checkout stay there.

## Rebuild

From the repository root, into a folder that is not the checkout:

```
python3 builder/hosted.py --out /tmp/m164-rebuild
python3 builder/diff_live.py /tmp/m164-rebuild
node --check /tmp/m164-rebuild/p/app-*.js
```

`diff_live.py` exits 0 when every compared file matches. It exits 1 when something else differs. A new bundle hash, and only that, is reported and still exits 0, because the hash is the name of the file.

The builder does not read a key. The publishable Supabase key is already in the live page, so it is in `builder/src/index.shell.html` as well. The service role key is the GitHub Actions secret `SUPABASE_SERVICE_KEY`, used only by `.github/workflows/publish-catalogue.yml`. Do not copy that secret into the repository or into the builder.

Do not run the "Publish catalogue to Supabase" workflow as part of a rebuild. It starts on its own when a push to main changes the root `catalogue_publish.txt`. Building into a scratch folder does not do that.

## When main has moved

Another checkout can patch the live bundle, the detail slots, the publish file or `index.html` while this source sits still. Before you open a pull request, or before any scratch build you mean to compare with live:

```
git pull origin main
python3 builder/sync_from_live.py
python3 builder/hosted.py --out /tmp/m164-rebuild
python3 builder/diff_live.py /tmp/m164-rebuild
```

`sync_from_live.py` rewrites `builder/src` from the checkout. It keeps `builder/src/incoming/`. It does not edit `index.html`, `p/` or the root publish file. Commit the refreshed `builder/src` with a note of the new main commit, or the next rebuild will be behind again.

`sync_from_live.py` refuses to finish if splitting the page or the bundle and putting them back does not match the live bytes.

## Adding a release

Do not patch `p/app-*.js`, a detail slot or the root publish file by hand. Add one JSON file per release under `builder/src/incoming/`:

```
{
  "code": "EXAMPLE1",
  "brand": "Mini GT",
  "marque": "Honda",
  "title": "Honda Civic Type R Championship White",
  "scale": "1:64",
  "source": "rodrigo-list",
  "photo": false
}
```

Required fields are `code`, `brand`, `marque` and `title`. Optional fields:

- `scale` (default `1:64`), `released` (default 1), `cancelled` (default 0), `is_set` (default 0), `family`, `price`, `box`, `source` (default `rodrigo-list`)
- `photo`: when true, put `EXAMPLE1.webp` next to the JSON, or set `photo_file` to the webp path
- `extra`: sparse shelf fields (for example `col` or `cb`) for the rare row that needs one

Then:

```
python3 builder/apply_incoming.py
```

That appends the row to the shelf, gives it an empty detail slot (a new shard if the last one is already 250 rows), appends a 13-field line to `builder/src/catalogue/catalogue_publish.txt`, and, when there is a photo, copies the webp to `builder/src/catalogue/new_images/` and adds it to the images index. The JSON moves to `builder/src/incoming/applied/` so it is not added twice. `--dry-run` prints the codes and writes nothing.

Log the row in `handover/NEW_ROWS_LOG.md`, then rebuild and diff. Commit the builder source. Copying the scratch output over the live files is a separate step, and only after the checklist below.

The publish file is copied, not rebuilt from the shelf. Rebuilding it from the shelf would drop two lines the live file still has: a second line for `452026600`, and `MGT00731` (taken out of the shelf when it became `MGT00760`). The publish workflow upserts and never deletes, so those lines stay. New rows are appended. They are not a reason to regenerate the whole file.

## Adding a block

Page additions (the redesign steps, the market-value wording, bulk edit, CSV import, share frames, lists, reviews, and anything in the same shape) live in `builder/src/blocks/`. `order.txt` is the order they are inserted. The shell is `builder/src/index.shell.html`. It has `<!-- BUILDER_BLOCKS -->` where the blocks go, and a placeholder for the bundle script line.

To add one:

1. Save the whole block as `builder/src/blocks/NN-short-name.html`, including its opening comment and its closing comment.
2. The first line must start with `<!-- NAME (` and the block must contain `<!-- /NAME -->`. NAME is capitals, digits and spaces, as in `<!-- FEATURE LISTS (`.
3. Add the filename to `builder/src/blocks/order.txt` at the position it should appear.
4. Rebuild. A block file that is not listed in `order.txt` stops the build, so a file cannot sit in the folder and be left out by accident.

Do not edit `index.html` on main to add the block. If one was added there anyway, run `sync_from_live.py`. It lifts every block that matches the marker above into `builder/src/blocks/` and checks that the shell plus those blocks rebuilds the live page.

Blocks on this level, in page order:

1. REDESIGN STEP 1
2. REDESIGN STEP 2
3. REDESIGN STEP 3
4. REDESIGN STEP 5
5. REDESIGN SETTING
6. REDESIGN STEP 4
7. REDESIGN STEP 4B
8. REDESIGN STEP 7
9. FIX MARKET VALUE LABEL
10. FEATURE BULK EDIT
11. FEATURE CSV IMPORT
12. FEATURE SHARE FRAMES
13. FEATURE LISTS
14. FEATURE REVIEWS
15. REDESIGN STEP 7B
16. REDESIGN WIDE 1
17. REDESIGN STEP 6 START
18. FEATURE PLAN A START

Step 5 sits before step 4 because that is the order in the live page. Keep that order. Step 7B, then Wide 1, then Step 6, is the order in the live page. The Step 6 block closes with `<!-- /REDESIGN STEP 6 START -->`, which is the marker the builder reads. FEATURE PLAN A START is switched off until `paywall_config.plan_a` is true. It does not change the bundle. The pricing page does not read that switch. Today's wording stays in `pricing/index.html`. The Plan A wording and the swap step are in `handover/PRICING_PLAN_A.md`.

## Checklist before a rebuilt bundle goes live

1. `git pull origin main`. If it moved, run `python3 builder/sync_from_live.py` and read the `builder/src` diff before anything else.
2. `builder/src/incoming/` has no `.json` files left unapplied.
3. `python3 builder/hosted.py --out /tmp/m164-rebuild` (a folder outside the checkout).
4. `python3 builder/diff_live.py /tmp/m164-rebuild` exits 0. Read every line it prints.
5. `node --check` on the bundle in the scratch folder.
6. The scratch `index.html` names exactly one `p/app-*.js`, and that file is the one you just checked.
7. Spot-check codes from the latest entries in `handover/NEW_ROWS_LOG.md`. Each code is in the shelf and in `catalogue_publish.txt` in the scratch folder.
8. Every name in `builder/src/blocks/order.txt` appears in the scratch `index.html`.
9. Leave old bundles and photographs where they are. Do not delete them.
10. Do not copy the scratch folder onto the checkout until the diff is understood. A hash change means `index.html` in the checkout must be updated to the new name, and the previous bundle file stays.
11. Do not start the Supabase publish workflow by hand. Pushing a changed root `catalogue_publish.txt` to main starts it. Do that only when a catalogue publish is intended.
12. After a daily price refresh, sync again before the next rebuild. `p/prices.json` in the builder is a copy from the levelled commit. A newer root file will show up as a diff until you sync.

## Diff against the levelled commit

Compared 383 files. Every one matches byte for byte. The bundle name matches as well: `p/app-15dc45edcdb9.js`.

Left out of the comparison, on purpose, and unchanged in the checkout:

- `p/i/*.webp` (the photographs). `p/i.manifest.json` was compared and matches.
- Older `p/app-*.js` files. The build writes the current bundle only.
- `handover/`, `tools/`, `.github/`, `README.md`, and `builder/` itself. The static pages the site serves were compared and match.

Facts preserved because the files match, not because the build invented them:

- The shelf holds 88,531 releases. `catalogue_publish.txt` has 88,533 lines. One extra line is a second copy of `452026600`. The other is `MGT00731`, which is not in the shelf.
- `DETAIL_VER` is `69fa2fd2f4c7`, the first 12 hex digits of the sha256 of the last detail shard (`p/d/354.json`). There are 355 shards (`0.json` to `354.json`) plus `dicts.json`. The block size is 250.
- `EXTRA_VER` on the page is `eaedfdddb5f9`. The sha256 of the current `extra.json` begins `ca3c8841cba6`, so the query string was not bumped when that file later changed. The builder keeps `eaedfdddb5f9` while `extra.json` still has the sha256 recorded in `builder/src/versions.json`. If `extra.json` in the source changes, the next build sets `EXTRA_VER` to the first 12 hex digits of the new file.

LD-62 to LD-69 and the catalogue rows patched into the live bundle are in the shelf and in the app source (`app_prefix.js` and `app_suffix.js`). A rebuild keeps them because they are in that source, not because the old compiler was replayed.
