# LD-122 collector country flags and per-country rankings backend (live 16 Dec 2026)

Approved by Rodrigo in chat at 20:19 UK. Applied as migration ld122_country_flags_rankings (version 20261216202621, 20:26 UK).
Backups first: backup.member_settings_20261216_ld122 (10 rows) and backup.objects_20261216_ld122 (definitions and grants of leaderboard, my_rank, my_country, set_my_country, plus member_settings columns, grants and policies). Neither anon nor authenticated can read them. Box copy: /workspace/mymini164-backups/ld122/ld122_backup_20261216.json.
Rollback: ld122_country_flags_down.sql (restores the old leaderboard and my_rank exactly; drops members' show_flag choices).
Tests: 71 of 71 passed dry (rolled back) and again against the live objects (rolled back). See ld122_country_flags_test_log.txt.

## Contract for the screens (all authenticated only, anon refused with 42501)

- public.member_settings.show_flag boolean not null default true. Members can read and change only their own row (existing RLS).
- my_show_flag() returns boolean. STABLE, security invoker. true when the member has no row yet; null when not signed in.
- set_show_flag(p_show boolean) returns boolean. VOLATILE, security invoker. 28000 if not signed in, 22023 if p_show is null. Keeps country. Returns p_show.
- collector_countries(p_ids uuid[]) returns table(user_id uuid, country text). SECURITY DEFINER, STABLE. First 200 distinct non-null ids, in input order. Only members with show_flag true and a country set, and nobody blocked either way. Null or empty p_ids gives 0 rows. Call with {p_ids: [...]}.
- leaderboard(metric text default 'score', brand_filter text default null, limit_n integer default 50, offset_n integer default 0, p_country text default null) returns table(rank integer, user_id uuid, username text, display_name text, avatar_url text, value numeric, extra text, friend_state text, is_me boolean).
- my_rank(metric text default 'score', brand_filter text default null, p_country text default null) returns table(rank integer, eligible integer, value numeric, participating boolean).
  - The old 4-argument leaderboard and 2-argument my_rank are dropped, so existing calls by name or position work unchanged on the new ones.
  - p_country null or blank: the global board, exactly as before.
  - p_country is trimmed and upper-cased. Not two letters: 0 rows.
  - Country board: only members with that country and show_flag true, numbered from 1 within the country. Applies to brand boards, the value board and all other boards.
  - Five-collector floor inside both functions: if fewer than 5 ranked collectors (rankings opt in, not excluded, at least one release) in that country show their flag, 0 rows, whatever the caller's own settings.
  - my_rank with a country for a caller who hides their flag, or is in another country, or is not on that board: 0 rows.
- ranking_countries() returns table(country text, ranked integer). SECURITY DEFINER, STABLE. Countries with at least 5 ranked collectors showing their flag, ordered by ranked desc, country asc. Use it to decide which country tables to offer.

## Live data on 16 Dec 2026
Ranked collectors showing flags by country: GB 3, UA 1. ranking_countries() returns no rows, and every country board returns 0 rows, until a country reaches 5 ranked collectors.

## Notes
- Security advisor: no new anon-callable function. The new definer functions appear only under the usual "authenticated can execute security definer function" warning, as leaderboard and my_rank did before. The one anon definer warning is the existing log_client_error.
- index.html, bundles and workflows not touched.
