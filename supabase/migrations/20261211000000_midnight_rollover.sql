-- =============================================================================
-- Midnight day rollover (2026-12-11)
--
-- 00:15 IST  main run   → GET /api/cron/midnight
-- 00:30 IST  retry run  → only if the 00:15 call did not come back with HTTP 200
--
-- The route marks the homepage, sitemap, feed and today's lottery pages stale and requests
-- them, so crawlers get today's <title>/description (it used to serve yesterday's cached copy
-- while the page rebuilt in the background). It also pings IndexNow.
--
-- How the retry knows: the main run stores its pg_net request id in app_config
-- ('midnight_rollover_request'). The retry looks that id up in net._http_response
-- (pg_net keeps responses for 6 hours) and skips when it was a 200 from today.
--
-- DEPLOY THE WEBSITE FIRST (the route must exist), then apply this migration.
-- pg_cron runs in UTC: 18:45 UTC = 00:15 IST, 19:00 UTC = 00:30 IST.
-- =============================================================================

CREATE OR REPLACE FUNCTION public.trigger_midnight_rollover(is_retry boolean DEFAULT false)
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, net, pg_temp
AS $$
DECLARE
  base_url   text;
  secret     text;
  last_req   text;
  last_ok    boolean := false;
  request_id bigint;
BEGIN
  IF is_retry THEN
    SELECT value INTO last_req FROM public.app_config WHERE key = 'midnight_rollover_request';
    IF last_req ~ '^\d+$' THEN
      SELECT (r.status_code = 200 AND r.created > now() - interval '1 hour')
        INTO last_ok
        FROM net._http_response r
       WHERE r.id = last_req::bigint;
    END IF;
    IF coalesce(last_ok, false) THEN
      RETURN NULL; -- 00:15 run succeeded: nothing to do
    END IF;
  END IF;

  SELECT value INTO base_url FROM public.app_config WHERE key = 'app_url';
  SELECT value INTO secret   FROM public.app_config WHERE key = 'cron_secret';
  base_url := coalesce(nullif(base_url, ''), 'https://www.keralalotteryresultstoday.in');

  request_id := net.http_get(
    url := rtrim(base_url, '/') || '/api/cron/midnight',
    params := jsonb_build_object('run', CASE WHEN is_retry THEN 'retry' ELSE 'main' END),
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || coalesce(secret, ''),
      'User-Agent', 'Supabase-pg_cron/1.0'
    ),
    timeout_milliseconds := 60000
  );

  INSERT INTO public.app_config (key, value)
  VALUES ('midnight_rollover_request', request_id::text)
  ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

  RETURN request_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.trigger_midnight_rollover(boolean) FROM PUBLIC, anon, authenticated;

DO $$
DECLARE j text;
BEGIN
  FOREACH j IN ARRAY ARRAY['lottery_midnight_rollover', 'lottery_midnight_rollover_retry'] LOOP
    IF EXISTS (SELECT 1 FROM cron.job WHERE jobname = j) THEN
      PERFORM cron.unschedule(j);
    END IF;
  END LOOP;
END $$;

-- 00:15 IST main run
SELECT cron.schedule('lottery_midnight_rollover', '45 18 * * *', 'SELECT public.trigger_midnight_rollover(false);');
-- 00:30 IST retry, only when the main run failed
SELECT cron.schedule('lottery_midnight_rollover_retry', '0 19 * * *', 'SELECT public.trigger_midnight_rollover(true);');

-- Check:
--   SELECT jobname, schedule FROM cron.job WHERE jobname LIKE 'lottery_midnight_rollover%';
--   SELECT r.id, r.created, r.status_code, left(r.content, 200)
--     FROM net._http_response r
--    WHERE r.id = (SELECT value::bigint FROM public.app_config WHERE key = 'midnight_rollover_request');
-- Rollback:
--   SELECT cron.unschedule('lottery_midnight_rollover');
--   SELECT cron.unschedule('lottery_midnight_rollover_retry');
--   DROP FUNCTION IF EXISTS public.trigger_midnight_rollover(boolean);
--   DELETE FROM public.app_config WHERE key = 'midnight_rollover_request';
