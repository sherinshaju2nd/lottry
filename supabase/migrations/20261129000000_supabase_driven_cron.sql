-- =============================================================================
-- Supabase-driven cron (2026-11-29)
--
-- * The DATABASE decides when the result sync runs, from the admin-panel settings in
--   app_config (cron_enabled, cron_[bumper_]start_time / phase1_end_time / end_time /
--   frequency_mins / phase2_frequency_mins) plus lotteries (bumper day) and
--   postponed_draws (disable_cron). The website is only called inside the window.
--   Same rules as app/api/cron/route.ts, which skips its own checks for these calls.
-- * Exactly two jobs:
--     lottery_sync_master_daily  every minute 13:30-17:29 IST (SQL no-op outside the window)
--     lottery_midnight_seo       00:00 IST: /api/cron/midnight + cron history clean-up
-- * Removes the two broken midnight jobs (endpoint did not exist, both returned 404) and the
--   publicly callable trigger_midnight_sync(url, secret).
-- Rollback: see the bottom of this file.
-- =============================================================================

-- 1. Security: drop the public SSRF-capable function, lock down rls_auto_enable
DROP FUNCTION IF EXISTS public.trigger_midnight_sync(text, text);
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;

-- 2. Admin-panel window: bumper 14:00-16:30, weekly 15:00-16:30 IST
INSERT INTO public.app_config (key, value, updated_at) VALUES
  ('cron_start_time', '15:00', now()),
  ('cron_phase1_end_time', '16:00', now()),
  ('cron_end_time', '16:30', now()),
  ('cron_bumper_start_time', '14:00', now()),
  ('cron_bumper_phase1_end_time', '16:00', now()),
  ('cron_bumper_end_time', '16:30', now())
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = EXCLUDED.updated_at;

-- 3. Window decision (pure SQL, no HTTP). Returns NULL when the sync should run now,
--    otherwise the reason it is skipped.
CREATE OR REPLACE FUNCTION public.sync_skip_reason(p_now timestamptz DEFAULT now())
RETURNS text
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  cfg       jsonb;
  ist       timestamp := p_now AT TIME ZONE 'Asia/Kolkata';
  today     date := (p_now AT TIME ZONE 'Asia/Kolkata')::date;
  cur_min   int := extract(hour FROM ist)::int * 60 + extract(minute FROM ist)::int;
  minute_of_hour int := extract(minute FROM ist)::int;
  v_bumper  boolean;
  prefix    text;
  start_min int;
  p1_min    int;
  end_min   int;
  freq      int;
BEGIN
  SELECT coalesce(jsonb_object_agg(key, value), '{}'::jsonb) INTO cfg
  FROM public.app_config WHERE key LIKE 'cron\_%';

  IF coalesce(cfg->>'cron_enabled', 'true') = 'false' THEN
    RETURN 'disabled in admin panel';
  END IF;

  v_bumper := EXISTS (SELECT 1 FROM public.lotteries l WHERE l.is_bumper AND l.draw_date = today);
  prefix := CASE WHEN v_bumper THEN 'cron_bumper_' ELSE 'cron_' END;

  start_min := extract(epoch FROM coalesce(nullif(cfg->>(prefix || 'start_time'), ''), CASE WHEN v_bumper THEN '14:00' ELSE '15:00' END)::time)::int / 60;
  p1_min    := extract(epoch FROM coalesce(nullif(cfg->>(prefix || 'phase1_end_time'), ''), '16:00')::time)::int / 60;
  end_min   := extract(epoch FROM coalesce(nullif(cfg->>(prefix || 'end_time'), ''), '16:30')::time)::int / 60;

  IF cur_min < start_min OR cur_min > end_min THEN
    RETURN format('outside %s window', CASE WHEN v_bumper THEN 'bumper' ELSE 'weekly' END);
  END IF;

  IF cur_min < p1_min THEN
    freq := coalesce(nullif(cfg->>(prefix || 'frequency_mins'), '')::int, 1);
  ELSE
    freq := coalesce(nullif(cfg->>(prefix || 'phase2_frequency_mins'), '')::int, 5);
  END IF;
  IF freq > 1 AND minute_of_hour % freq <> 0 THEN
    RETURN format('throttled (%s min interval)', freq);
  END IF;

  IF EXISTS (SELECT 1 FROM public.postponed_draws pd WHERE pd.draw_date = today AND pd.disable_cron) THEN
    RETURN 'draw postponed / holiday';
  END IF;

  RETURN NULL;
END;
$$;

-- 4. The tick that pg_cron runs every minute. Calls the website only when the window says so.
CREATE OR REPLACE FUNCTION public.sync_tick()
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, net, pg_temp
AS $$
DECLARE
  base_url text;
  secret   text;
BEGIN
  IF public.sync_skip_reason() IS NOT NULL THEN
    RETURN NULL;
  END IF;

  SELECT value INTO base_url FROM public.app_config WHERE key = 'app_url';
  SELECT value INTO secret   FROM public.app_config WHERE key = 'cron_secret';
  base_url := coalesce(nullif(base_url, ''), 'https://www.keralalotteryresultstoday.in');

  RETURN net.http_get(
    url := rtrim(base_url, '/') || '/api/cron',
    params := jsonb_build_object('source', 'db-tick'),
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || coalesce(secret, ''),
      'User-Agent', 'Supabase-pg_cron/1.0'
    ),
    timeout_milliseconds := 30000
  );
END;
$$;

-- 5. Midnight SEO trigger (no arguments, not callable from the public API)
CREATE OR REPLACE FUNCTION public.trigger_midnight_seo()
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, net, pg_temp
AS $$
DECLARE
  base_url text;
  secret   text;
BEGIN
  SELECT value INTO base_url FROM public.app_config WHERE key = 'app_url';
  SELECT value INTO secret   FROM public.app_config WHERE key = 'cron_secret';
  base_url := coalesce(nullif(base_url, ''), 'https://www.keralalotteryresultstoday.in');

  RETURN net.http_get(
    url := rtrim(base_url, '/') || '/api/cron/midnight',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || coalesce(secret, ''),
      'User-Agent', 'Supabase-pg_cron/1.0'
    ),
    timeout_milliseconds := 60000
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.sync_skip_reason(timestamptz) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.sync_tick() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.trigger_midnight_seo() FROM PUBLIC, anon, authenticated;

-- 6. Jobs: remove the old ones, keep exactly two
DO $$
DECLARE j record;
BEGIN
  FOR j IN SELECT jobname FROM cron.job
           WHERE jobname IN ('midnight-seo-indexer', 'lottery_midnight_seo_ping', 'lottery_sync_master_daily', 'lottery_midnight_seo')
  LOOP
    PERFORM cron.unschedule(j.jobname);
  END LOOP;
END $$;

-- 13:30-17:29 IST every minute; sync_tick() itself enforces the admin-panel window.
SELECT cron.schedule('lottery_sync_master_daily', '* 8-11 * * *', 'SELECT public.sync_tick();');

-- 00:00 IST: midnight SEO refresh + keep only 7 days of cron history.
SELECT cron.schedule(
  'lottery_midnight_seo',
  '30 18 * * *',
  $cmd$SELECT public.trigger_midnight_seo(); DELETE FROM cron.job_run_details WHERE end_time < now() - interval '7 days';$cmd$
);

-- 7. One-off clean-up of old cron history (6.4 MB)
DELETE FROM cron.job_run_details WHERE end_time < now() - interval '7 days';

-- -----------------------------------------------------------------------------
-- Rollback (manual):
--   SELECT cron.unschedule('lottery_sync_master_daily');
--   SELECT cron.unschedule('lottery_midnight_seo');
--   SELECT cron.schedule('lottery_sync_master_daily', '* 8-13 * * *', 'SELECT public.trigger_lottery_sync();');
-- -----------------------------------------------------------------------------
