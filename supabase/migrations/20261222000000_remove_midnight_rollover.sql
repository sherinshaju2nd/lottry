-- =============================================================================
-- Remove the midnight day rollover (2026-12-22)
--
-- The 00:15 / 00:30 IST jobs that called /api/cron/midnight are removed: pages now expire at
-- midnight IST by themselves (frontend/lib/dayRollover.ts).
--
-- DEPLOY THE WEBSITE FIRST, then run this. The live result sync is not touched.
-- Undo: run 20261211000000_midnight_rollover.sql again and restore the route from git.
-- =============================================================================

DO $$
DECLARE j text;
BEGIN
  FOREACH j IN ARRAY ARRAY['lottery_midnight_rollover', 'lottery_midnight_rollover_retry'] LOOP
    IF EXISTS (SELECT 1 FROM cron.job WHERE jobname = j) THEN
      PERFORM cron.unschedule(j);
    END IF;
  END LOOP;
END $$;

DROP FUNCTION IF EXISTS public.trigger_midnight_rollover(boolean);
DELETE FROM public.app_config WHERE key = 'midnight_rollover_request';

-- Check (must return no rows):
SELECT jobname, schedule FROM cron.job WHERE jobname LIKE 'lottery_midnight_rollover%';
