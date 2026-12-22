import { unstable_cache } from "next/cache";
import { getTodayIST } from "./drawIndexing";

const DAY_SECONDS = 86_400;
const IST_OFFSET_SECONDS = 5.5 * 3600;
/** Never rebuild more often than this, even in the last seconds of the day. */
const MIN_TTL_SECONDS = 60;

/** Seconds left until midnight IST. */
export const secondsUntilMidnightIST = (now: Date = new Date()): number =>
  Math.max(MIN_TTL_SECONDS, DAY_SECONDS - (Math.floor(now.getTime() / 1000 + IST_OFFSET_SECONDS) % DAY_SECONDS));

/**
 * SERVER-ONLY. Makes the page or route being rendered expire at midnight IST at the latest, so its
 * date and "today's draw" change with the day without a scheduled job. Next uses the shortest cache
 * time read during a render as the page's own, so this reads one tiny entry with that lifetime.
 * Result syncs still refresh pages on demand (lib/drawRevalidation.ts).
 */
export const expireAtMidnightIST = async (): Promise<void> => {
  const today = getTodayIST();
  await unstable_cache(async () => today, ["ist-day", today], { revalidate: secondsUntilMidnightIST() })();
};
