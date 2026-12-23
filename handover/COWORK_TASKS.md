# For Claude in Cowork, from Rodrigo through Claude Code, 23 Dec 2026.

## What changed

- Claude Code is the main developer and the gate for the apps and the website.
- Nothing goes live and no stored member data changes without Claude Code's review and Rodrigo's go-ahead.
- Catalogue rows stay yours.
- No direct pushes to main. Every change goes on a branch with a pull request. Tell Rodrigo the link.
- Website code, database and server functions only when Claude Code hands you a task.
- If something you pushed has just broken the live site, revert first and say so at once.

## Answer first, in one message, changing nothing

1. Anything of yours queued, half pushed or scheduled that would reach the live site or database.
2. Today's shop price change (ModelKit and Diecast Silk Road out of the price runs): the commit, the files, and whether the 758 prices were deleted or only marked not to count.
3. A list of working files and notes that exist only on the Cowork disk or in the project's files and memory, and put the ones a developer needs into handover/ on a pull request.
4. Any rule from Rodrigo in the project memory that is not yet in WORKBOARD.md or REBUILD.md.

## Tasks in order

1. Wrong photos: check against the live site and report which are still wrong with the correct source for each: Spark Y281, Y411, Y420; Schuco 452030900; Mini GT QZ00101, QZ00201, QZ00301, QZ00401, QZ00501, QZ00502, QZ00204, QZ00302, KHMG030, KHMG048, KHMG049; Pop Race PRE039. Report, then a pull request.
2. Mini GT completeness, Rodrigo's top catalogue priority: the 87 Mini GT numbers with no car and any release the maker lists that we do not hold, with evidence for each.
3. needs_code.csv: rows held by maker, and which could be released now with evidence of a maker code.
4. corrections.csv: which logged corrections are still not applied, grouped by kind with counts.
5. Public repository check, read only: anything personal in handover/backups or the ROW_BACKUP files (member ids, emails, prices paid). List file names, do not paste contents.
6. Bring REBUILD.md up to date (block count, row count, current bundle, Plan A) on a pull request.

## Rules

- The maker's code only, never invented.
- Sets as sets.
- Versions inside one entry.
- New rows only unless backed up and logged.
- The publish file appended, never regenerated.

## Not yours

- The car value question (UK shops only or overseas with an allowance) is for Rodrigo and Claude Code.
