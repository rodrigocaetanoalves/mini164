-- LD-119 rollback: remove the function's own statement_timeout, back to the settings before LD-119
-- (only search_path=""). Body and grants are not touched by either file.

alter function public.capture_shop_prices(jsonb) reset statement_timeout;
