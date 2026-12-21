import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { revalidatePageInAllLocales, revalidateSitemaps } from "@/lib/i18n/revalidate";
import { isAuthorizedCronRequest } from "@/lib/cronAuth";
import { addDaysISO, getTodayIST, getUpcomingWeeklyDraws } from "@/lib/drawIndexing";
import { submitUrlsToIndexNow, SITE_URL } from "@/lib/indexNow";
import { WEEKLY_LOTTERIES, getAnnouncedBumperDraws, getLotteryUrl } from "@/lib/supabase";

/**
 * Day rollover: pg_cron `lottery_midnight_rollover` at 00:15 IST, and
 * `lottery_midnight_rollover_retry` at 00:30 IST only when the 00:15 call did not return 200
 * (see supabase/migrations/20261211000000_midnight_rollover.sql). So this route answers 503 when
 * the homepage could not be refreshed, which makes the retry run.
 *
 * The homepage <title>, description and JSON-LD carry today's date and today's draw. Without this
 * job the first request after midnight (often Googlebot) got yesterday's cached HTML while the
 * page rebuilt in the background (stale-while-revalidate), so Google kept indexing the previous
 * day's title well into the night. This route marks the day-dependent pages stale, then requests
 * them so the fresh copy is already cached before crawlers arrive, and pings IndexNow (Bing etc.).
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const WARM_TIMEOUT_MS = 20_000;

const warm = async (url: string): Promise<{ url: string; status: number | string }> => {
  try {
    const res = await fetch(url, {
      cache: "no-store",
      headers: { "User-Agent": "KLRT-midnight-warmup/1.0" },
      signal: AbortSignal.timeout(WARM_TIMEOUT_MS),
    });
    await res.arrayBuffer(); // finish the render so the cache entry is written
    return { url, status: res.status };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`[midnight] warm ${url} failed:`, message);
    return { url, status: message };
  }
};

const handle = async (req: NextRequest): Promise<NextResponse> => {
  if (!(await isAuthorizedCronRequest(req))) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const today = getTodayIST();
  const weekday = new Date(`${today}T00:00:00+05:30`).toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "Asia/Kolkata",
  });
  const weekly = WEEKLY_LOTTERIES.find(({ day }) => day.toLowerCase() === weekday.toLowerCase());
  const bumpersToday = (await getAnnouncedBumperDraws(today)).filter(({ date }) => date === today);
  const todaysCodes = [...bumpersToday.map(({ code }) => code), ...(weekly ? [weekly.code] : [])];
  // Weekly draw pages 1..WEEKLY_ANNOUNCE_DAYS days ahead: rendered and sent to IndexNow before
  // draw day, so search engines know the URL when draw-day searches start.
  const upcomingDrawPaths = getUpcomingWeeklyDraws(WEEKLY_LOTTERIES, today)
    .filter(({ date }) => date > today)
    .map(({ code, date }) => getLotteryUrl(code, date));
  // Yesterday's weekly lottery hub: its "next draw" link moves on to next week's date.
  const [yesterdaysWeekly] = getUpcomingWeeklyDraws(WEEKLY_LOTTERIES, addDaysISO(today, -1), 0);

  const paths = [
    "/",
    "/kerala-lottery-result-yesterday",
    "/kerala-lottery-result-tomorrow",
    "/chart",
    "/sitemap.xml",
    "/feed.xml",
    "/llms.txt",
    "/llms-full.txt",
    "/lotteries",
    ...todaysCodes.flatMap((code) => [getLotteryUrl(code), getLotteryUrl(code, today)]),
    ...upcomingDrawPaths,
    ...(yesterdaysWeekly ? [getLotteryUrl(yesterdaysWeekly.code)] : []),
  ];

  const revalidated: string[] = [];
  for (const path of paths) {
    try {
      // Pages (app/[lang]); route handlers (sitemap, feed) by their own path.
      if (path === "/sitemap.xml") revalidateSitemaps();
      else if (path.endsWith(".xml") || path.endsWith(".txt")) revalidatePath(path);
      else revalidatePageInAllLocales(path);
      revalidated.push(path);
    } catch (err: unknown) {
      console.error(`[midnight] revalidatePath(${path}) failed:`, err instanceof Error ? err.message : String(err));
    }
  }

  // Two passes: the first visit after revalidatePath renders the new day; the second confirms
  // the cached copy (and covers a visit that raced the invalidation).
  const urls = paths.map((path) => `${SITE_URL}${path === "/" ? "" : path}`);
  const firstPass = await Promise.all(urls.map(warm));
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const secondPass = await Promise.all(urls.map(warm));

  const run = req.nextUrl.searchParams.get("run") ?? "manual";
  const homeOk = [firstPass, secondPass].some((pass) => pass[0]?.status === 200);
  // Only ping IndexNow once the new day is actually being served.
  const indexNow = homeOk
    ? await submitUrlsToIndexNow(urls.filter((url) => !url.endsWith(".xml") && !url.endsWith(".txt")))
    : { success: false, status: undefined, error: "skipped: homepage not refreshed", count: 0 };

  const log = `[midnight] run=${run} ${today} (${weekday}) refreshed ${revalidated.length} paths, homepage ${homeOk ? "OK" : "FAILED"}; IndexNow ${indexNow.status ?? indexNow.error}`;
  if (homeOk) console.info(log);
  else console.error(log);
  return NextResponse.json({
    success: homeOk,
    run,
    today,
    weekday,
    todaysCodes,
    upcomingDrawPaths,
    revalidated,
    warmed: { firstPass, secondPass },
    indexNow: { success: indexNow.success, status: indexNow.status, count: indexNow.count },
  }, { status: homeOk ? 200 : 503 });
};

export const GET = handle;
export const POST = handle;
