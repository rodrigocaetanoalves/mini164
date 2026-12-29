# daily-news draft only, prepared 23 December 2026, not applied

This note is for review. Nothing here has been deployed, and no live news rows have been changed.

## What changes

daily-news sets status to draft on every item instead of publishing classified items directly. Unclassified items were already drafts. After this change, classified items are drafts as well, so a person reviews each new item before it can appear on the feed.

public.ingest_news reads it->>'status' and only defaults to published when status is blank. daily-news will send status draft on every item, so no SQL change is needed for daily-news.

## How to apply after approval

Deploy handover/migrations/daily_news_draft_only_20261223_edge_function.ts to Supabase project zxemttgikhcusnxlfhjs, slug daily-news, verify_jwt false, import_map false, replacing version 8.

## How to roll back

Redeploy handover/migrations/daily_news_draft_only_20261223_edge_function_before.ts to slug daily-news with verify_jwt false. That file is the currently deployed version 8 source.

## If it went wrong

If the function failed to deploy or errored on scheduled runs, new news drafts would stop being collected until rolled back; existing published news items are untouched.
