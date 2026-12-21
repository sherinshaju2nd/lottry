import { revalidatePath, revalidateTag } from "next/cache";
import { getLotterySlug } from "./supabase";
import { DRAW_DATA_TAG, DRAW_HISTORY_TAG } from "./drawCache";
import { getHistoryCutoffDate } from "./homeInitialData";
import { getTodayIST } from "./drawIndexing";
import { CHART_BASE_PATH, getChartMonthCsvPath, getChartMonthPath, getChartYearPath } from "./chartData";
import { revalidatePageInAllLocales, revalidateSitemaps } from "./i18n/revalidate";

type DrawRef = { lottery_code?: string; draw_date?: string } | null | undefined;

/**
 * Refreshes every cached page that shows a draw result (ISR pages are cached for up to 24h).
 * Call after any successful write of a draw result: cron, manual sync, or per-source sync.
 * Also clear the API data cache (refreshAfterDrawChange does both).
 */
/**
 * Pages that list draws with their 1st prize (charts, /lotteries, the recent-draws box on blog
 * posts). Cached for 24 h, so they are refreshed here when a draw's listing changes. Pages are
 * only marked stale: each one is rebuilt on its next visit, not all at once.
 */
const revalidateListingPages = (draw?: DrawRef): void => {
  revalidatePageInAllLocales("/lotteries");
  revalidatePath("/[lang]/blog/[slug]", "page");
  const [year = 0, month = 0] = draw?.draw_date?.split("-").map(Number) ?? [];
  if (!year || !month) {
    revalidatePath("/[lang]/chart", "layout"); // unknown draw: every chart page
    return;
  }
  revalidatePageInAllLocales(CHART_BASE_PATH);
  revalidatePageInAllLocales(getChartYearPath(year));
  revalidatePageInAllLocales(getChartMonthPath(year, month));
  revalidatePageInAllLocales(getChartMonthCsvPath(year, month));
};

export interface DrawRefreshOptions {
  /**
   * Rebuild the sitemap and feed too. Default true (admin edits, webhooks, unknown changes);
   * result syncs pass false when only lower prize tiers changed, which those two don't show.
   */
  listing?: boolean;
}

export const revalidateDrawPages = (draw?: DrawRef, { listing = true }: DrawRefreshOptions = {}): void => {
  try {
    // Pages (app/[lang]); route handlers: their own path.
    revalidatePageInAllLocales("/");
    if (listing) {
      revalidateSitemaps();
      revalidatePath("/feed.xml");
      revalidateListingPages(draw);
    }
    // Shows yesterday's full winners list: refresh only when an older draw changed (or unknown),
    // so today's live syncs don't rebuild it on every update.
    const today = getTodayIST();
    if (!draw?.draw_date || draw.draw_date < today) {
      revalidatePageInAllLocales("/kerala-lottery-result-yesterday");
    }
    // Lists upcoming draw dates: refresh when a future draw changed (postponement, bumper or
    // lottery edit) or the change is unknown; today's live syncs leave it alone.
    if (!draw?.draw_date || draw.draw_date > today) {
      revalidatePageInAllLocales("/kerala-lottery-result-tomorrow");
    }
    // llms.txt lists announced bumper draws (lotteries table): admin lottery edits pass no draw.
    if (!draw?.draw_date) {
      revalidatePath("/llms.txt");
      revalidatePath("/llms-full.txt");
    }
    const lotterySlug = draw?.lottery_code ? getLotterySlug(draw.lottery_code) : "";
    if (lotterySlug) {
      revalidatePageInAllLocales(`/${lotterySlug}`);
      if (draw?.draw_date) revalidatePageInAllLocales(`/${lotterySlug}/${draw.draw_date}`);
    }
  } catch (err: unknown) {
    console.warn("[revalidateDrawPages] cache refresh failed:", err instanceof Error ? err.message : String(err));
  }
};

/** A database read that started just before a write can finish just after the first invalidation. */
const READ_RACE_WINDOW_MS = 2500;

/**
 * The history cache (draws older than yesterday) only needs clearing when an old draw changed,
 * or when we don't know which draw changed (deletes by id, lottery/postponement edits, webhook
 * without a record). Live syncs of today's/yesterday's draw leave it untouched.
 */
const touchesHistory = (draws: DrawRef[]): boolean =>
  draws.some((draw) => !draw?.draw_date || draw.draw_date < getHistoryCutoffDate());

const expireDrawDataTags = (draws: DrawRef[]): void => {
  try {
    // expire: 0 → the next read goes to the database (no stale copy is served during a live draw).
    revalidateTag(DRAW_DATA_TAG, { expire: 0 });
    if (touchesHistory(draws)) revalidateTag(DRAW_HISTORY_TAG, { expire: 0 });
  } catch (err: unknown) {
    console.warn("[invalidateDrawData] tag revalidation failed:", err instanceof Error ? err.message : String(err));
  }
};

/**
 * Marks the server data cache (lib/drawCache.ts) as changed. Call ONLY after a real database
 * change to draw_results, postponed_draws or lotteries — this is what makes the next request
 * read Supabase; without it every request is served from the cache. Pass the changed draw(s)
 * when known (omit for "unknown", which also clears the history cache).
 *
 * Invalidates twice: immediately, and again after a short wait, so a read that was already in
 * flight when the write committed can't leave an outdated copy in the cache. Await it in the
 * route handler (these are cron/admin routes, so the extra ~2.5s is harmless).
 */
export const invalidateDrawData = async (draws: DrawRef[] = [null]): Promise<void> => {
  expireDrawDataTags(draws);
  await new Promise((resolve) => setTimeout(resolve, READ_RACE_WINDOW_MS));
  expireDrawDataTags(draws);
};

/**
 * Data cache invalidation + page refresh, for routes that changed a draw. The data tags are
 * expired BEFORE the pages, so a page rebuilt right away already reads the new data.
 */
export const refreshAfterDrawChange = async (draw?: DrawRef, options: DrawRefreshOptions = {}): Promise<void> => {
  expireDrawDataTags([draw]);
  revalidateDrawPages(draw, options);
  await invalidateDrawData([draw]);
};
