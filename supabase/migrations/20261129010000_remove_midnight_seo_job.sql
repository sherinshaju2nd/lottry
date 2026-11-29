-- =============================================================================
-- Remove the midnight SEO job (2026-11-29)
--
-- The 00:00 IST job that called /api/cron/midnight is removed, together with its trigger
-- function and the route. Pages still refresh on their own: on every result change
-- (revalidatePath on sync) and after 24 h (revalidate = 86400).
-- The cron history clean-up it also did is kept as a SQL-only job (no website call).
-- =============================================================================

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM cron.job WHERE jobname = 'lottery_midnight_seo') THEN
    PERFORM cron.unschedule('lottery_midnight_seo');
  END IF;
  IF EXISTS (SELECT 1 FROM cron.job WHERE jobname = 'cron_history_cleanup') THEN
    PERFORM cron.unschedule('cron_history_cleanup');
  END IF;
END $$;

DROP FUNCTION IF EXISTS public.trigger_midnight_seo();

-- 00:00 IST: keep only 7 days of cron history.
SELECT cron.schedule(
  'cron_history_cleanup',
  '30 18 * * *',
  $cmd$DELETE FROM cron.job_run_details WHERE end_time < now() - interval '7 days';$cmd$
);
