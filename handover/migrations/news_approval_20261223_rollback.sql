-- news_approval_20261223_rollback.sql
-- UNAPPLIED. Drops the four news approval functions added by
-- news_approval_20261223.sql. Does not change any news_items row.

drop function if exists public.admin_review_news(uuid, text, text);
drop function if exists private.admin_review_news(uuid, text, text);
drop function if exists public.admin_list_news(text, integer, integer);
drop function if exists private.admin_list_news(text, integer, integer);
