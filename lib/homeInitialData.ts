import { WEEKLY_LOTTERIES, hasAnyDrawResult, type StructuredDrawResult } from "@/lib/supabase";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { formatWeekday, intlLocale } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";

/**
 * Pure helpers for the homepage's draw state, shared by the server (first render) and the
 * client (HomeLiveClient's loadRecentDrawsMap). Keep these in sync with that function's rules.
 */

/** Today's date in IST as "YYYY-MM-DD". */
export const getISTToday = (): string => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/** The IST date `offsetDays` from today as "YYYY-MM-DD" (e.g. -1 = yesterday). */
export const getISTDateOffset = (offsetDays: number): string =>
  new Date(Date.now() + offsetDays * 86_400_000).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/**
 * Draws dated before this (i.e. older than yesterday) are "history": they don't change during a
 * live draw, so the server caches them separately from the live/recent draws.
 */
export const getHistoryCutoffDate = (): string => getISTDateOffset(-1);

/** Newest draw per lottery code (input must be newest-first). */
export const buildRecentDrawsMap = (draws: StructuredDrawResult[]): Record<string, StructuredDrawResult> =>
  draws.reduce<Record<string, StructuredDrawResult>>((map, draw) => {
    const code = (draw.lottery_code || "").toUpperCase();
    return code && !map[code] ? { ...map, [code]: draw } : map;
  }, {});

export interface HomeDrawState {
  todayDrawResult: StructuredDrawResult | null;
  latestPreviousDraw: StructuredDrawResult | null;
}

/** Same selection as loadRecentDrawsMap: today's published result, and the most recent earlier draw. */
export const deriveHomeDrawState = (draws: StructuredDrawResult[], today: string): HomeDrawState => ({
  todayDrawResult: draws.find((d) => d.draw_date === today && hasAnyDrawResult(d)) ?? null,
  latestPreviousDraw: draws.find((d) => d.draw_date !== today) || draws[1] || draws[0] || null,
});

/** Draws embedded in the first HTML: enough for the first screen; the full list loads after hydration. */
export const INITIAL_DRAW_COUNT = 16;

/** Rows per homepage list page (first load and every "Load more" request). */
export const HOME_DRAWS_PAGE_SIZE = 20;

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export interface WeeklyScheduleEntry {
  /** Localized weekday ("Monday", "തിങ്കളാഴ്‌ച"). */
  weekday: string;
  /** Localized lottery name. */
  name: string;
  code: string;
}

/**
 * The weekly draws Monday to Sunday in a language (homepage FAQ JSON-LD and roster note).
 * Weekday names come from Intl via a reference week (5–11 January 2026 runs Monday to Sunday).
 */
export const getWeeklyScheduleEntries = (locale: Locale): WeeklyScheduleEntry[] =>
  WEEKDAYS.flatMap((day, index) => {
    const lottery = WEEKLY_LOTTERIES.find((l) => l.day === day);
    if (!lottery) return [];
    return [
      {
        weekday: formatWeekday(locale, `2026-01-${String(5 + index).padStart(2, "0")}`),
        name: getLotteryName(locale, lottery.code, lottery.name),
        code: lottery.code,
      },
    ];
  });

/** Lottery name on the homepage: English keeps the database name, other languages translate it. */
export const homeLotteryName = (
  locale: Locale,
  code: string | null | undefined,
  dbName: string | null | undefined,
): string => (locale === DEFAULT_LOCALE ? (dbName ?? code ?? "") : getLotteryName(locale, code, dbName));

/** "A, B, and C" in English (the original roster note), the language's own list style elsewhere. */
export const formatHomeList = (locale: Locale, items: string[]): string =>
  locale === DEFAULT_LOCALE && items.length > 2
    ? `${items.slice(0, -1).join(", ")}, and ${items.at(-1)}`
    : new Intl.ListFormat(intlLocale(locale), { type: "conjunction" }).format(items);
