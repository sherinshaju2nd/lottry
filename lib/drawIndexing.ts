/**
 * Decides which /{lottery}/{date} pages are worth indexing, so Google doesn't
 * spend crawl budget on empty "no result" pages ("Crawled – currently not indexed").
 * Announced bumper dates come from the `lotteries.draw_date` column (admin-managed).
 */

const WEEKLY_LOOKAHEAD_DAYS = 7;
/**
 * Weekly result pages older than this many days get `noindex, follow` and drop out of the sitemap.
 * Was 60: that de-indexed pages still earning clicks (people check old tickets for months).
 * Bumper results are never put out of the index (see isIndexableDrawPage): "thiruvonam bumper
 * 2026 result" is searched long after the draw, and /thiruvonam-bumper/2026-09-26 was the site's
 * #2 page by clicks when the 60-day rule switched it to noindex.
 */
export const INDEX_WINDOW_DAYS = 180;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const getTodayIST = (): string =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

const daysBetween = (fromISO: string, toISO: string): number =>
  Math.round((Date.parse(`${toISO}T00:00:00Z`) - Date.parse(`${fromISO}T00:00:00Z`)) / 86_400_000);

/** Oldest draw date (ISO, IST) that is still indexable: today − INDEX_WINDOW_DAYS. */
export const getIndexCutoffDate = (today: string = getTodayIST()): string =>
  new Date(Date.parse(`${today}T00:00:00Z`) - INDEX_WINDOW_DAYS * 86_400_000).toISOString().slice(0, 10);

/** True when a draw date is more than INDEX_WINDOW_DAYS days in the past. */
export const isBeyondIndexWindow = (date: string, today: string = getTodayIST()): boolean =>
  daysBetween(date, today) > INDEX_WINDOW_DAYS;

interface IndexableDrawInput {
  date: string;
  /** Weekday name for weekly lotteries (e.g. "Monday"); undefined for bumpers. */
  weeklyDay?: string;
  /** The lottery's announced draw date from `lotteries.draw_date` (bumpers). */
  announcedDrawDate?: string | null;
  hasResult: boolean;
  isPostponed: boolean;
  /** Bumper draws: a published result stays indexable forever (evergreen search demand). */
  isBumper?: boolean;
  today?: string;
}

export const isIndexableDrawPage = ({
  date,
  weeklyDay,
  announcedDrawDate,
  hasResult,
  isPostponed,
  isBumper = false,
  today = getTodayIST(),
}: IndexableDrawInput): boolean => {
  if (isBumper && hasResult) return true;
  // Old weekly results: keep links followable but out of the index, even when a result exists
  if (isBeyondIndexWindow(date, today)) return false;
  if (hasResult || isPostponed || date === today) return true;
  if (date < today) return false; // past date with no published result

  if (announcedDrawDate === date) return true;
  if (!weeklyDay) return false; // unannounced future bumper date

  const drawWeekday = WEEKDAYS[new Date(`${date}T00:00:00Z`).getUTCDay()];
  return drawWeekday === weeklyDay && daysBetween(today, date) <= WEEKLY_LOOKAHEAD_DAYS;
};

/**
 * How many days ahead a weekly draw page is announced (sitemap, IndexNow, "next draw" links).
 * Two days gives Google time to crawl the URL before draw-day searches start; the same URL then
 * becomes the result page, so it keeps that age.
 */
export const WEEKLY_ANNOUNCE_DAYS = 2;

/** "2026-12-18" + 2 → "2026-12-20" (date-only, timezone-free). */
export const addDaysISO = (isoDate: string, days: number): string =>
  new Date(Date.parse(`${isoDate}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

/** Weekday name ("Saturday") of an ISO date. */
export const weekdayOfISO = (isoDate: string): string => WEEKDAYS[new Date(`${isoDate}T00:00:00Z`).getUTCDay()] ?? "";

/**
 * Weekly draws from today to today + aheadDays, in date order: one per day (the lottery whose
 * weekday matches). Used to publish upcoming draw pages before their result exists.
 */
export const getUpcomingWeeklyDraws = <T extends { code: string; day: string }>(
  weeklyLotteries: readonly T[],
  today: string = getTodayIST(),
  aheadDays: number = WEEKLY_ANNOUNCE_DAYS,
): { lottery: T; code: string; date: string }[] =>
  Array.from({ length: aheadDays + 1 }, (_, offset) => addDaysISO(today, offset)).flatMap((date) => {
    const weekday = weekdayOfISO(date).toLowerCase();
    const lottery = weeklyLotteries.find(({ day }) => day.toLowerCase() === weekday);
    return lottery ? [{ lottery, code: lottery.code, date }] : [];
  });

/**
 * Next weekly draw date that still has no result: the first `weeklyDay` on or after today, or
 * the week after when today's result is already published.
 */
export const getNextWeeklyDrawDate = (
  weeklyDay: string,
  latestResultDate?: string | null,
  today: string = getTodayIST(),
): string | null => {
  const offset = Array.from({ length: 7 }, (_, days) => days).find(
    (days) => weekdayOfISO(addDaysISO(today, days)).toLowerCase() === weeklyDay.toLowerCase(),
  );
  if (offset === undefined) return null;
  const nextDate = addDaysISO(today, offset);
  return latestResultDate && latestResultDate >= nextDate ? addDaysISO(nextDate, 7) : nextDate;
};

/** "2026-11-28" → "28 November 2026" (IST-agnostic, date-only). */
export const formatDrawDateLong = (isoDate: string): string =>
  new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/**
 * Draw number of a weekly draw that has no result yet: the lottery's previous draw code + 1
 * (KR-778 on 05.12 → KR-779 on 12.12). Only trusted when the previous draw is a plain
 * "{CODE}-{n}" of the same lottery within the last 8 days; otherwise returns null and callers
 * fall back to the bare code (KR).
 */
export const getExpectedDrawCode = (
  lotteryCode: string,
  date: string,
  previousDraws: ReadonlyArray<{ draw_code?: string | null; draw_date: string }>,
  /** The lottery's draw weekday ("Saturday"); a date on any other weekday gets no code. */
  weeklyDay?: string,
): string | null => {
  if (weeklyDay && WEEKDAYS[new Date(`${date}T00:00:00Z`).getUTCDay()] !== weeklyDay) return null;
  const previous = previousDraws.find(({ draw_date }) => draw_date < date);
  const match = previous?.draw_code?.trim().toUpperCase().match(/^([A-Z]{2})-(\d{1,4})$/);
  if (!previous || !match || match[1] !== lotteryCode.toUpperCase()) return null;
  const gap = daysBetween(previous.draw_date, date);
  if (gap < 1 || gap > 8) return null;
  return `${match[1]}-${Number(match[2]) + 1}`;
};

/** "2026-12-11" → "11.12.2026" — the date format people type in "kerala lottery result 11.12.2026". */
export const formatDrawDateDotted = (isoDate: string): string => {
  const [year = "", month = "", day = ""] = isoDate.split("-");
  return `${day}.${month}.${year}`;
};

/** "2026-11-28" → "28 Nov" */
export const formatDrawDateShort = (isoDate: string): string =>
  new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
