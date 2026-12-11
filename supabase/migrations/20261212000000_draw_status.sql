-- =============================================================================
-- Manual draw status (2026-12-12)
--
-- The admin marks today's draw as "live" (results are being published) and then "completed"
-- (every prize is out). The website shows this as a badge on the homepage list and on the
-- result pages for that day only.
--
-- Kept in its own table, NOT on draw_results: "live" is usually set before any prize exists,
-- and an empty draw_results row would show up as a result in the mobile app.
--
-- Writes go through the website's admin API with the service-role key; the public can only read.
-- Safe to run more than once.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.draw_status (
  draw_date    DATE        NOT NULL,
  lottery_code TEXT        NOT NULL,
  status       TEXT        NOT NULL CHECK (status IN ('live', 'completed')),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (draw_date, lottery_code)
);

ALTER TABLE public.draw_status ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_draw_status" ON public.draw_status;
CREATE POLICY "public_read_draw_status" ON public.draw_status
  FOR SELECT TO anon, authenticated USING (true);

-- Full row on UPDATE/DELETE events, so pages can apply the change straight from the socket.
ALTER TABLE public.draw_status REPLICA IDENTITY FULL;

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.draw_status;
EXCEPTION WHEN duplicate_object THEN
  RAISE NOTICE 'Table draw_status is already in supabase_realtime';
END $$;
