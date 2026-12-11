import { cache } from "react";
import { getCachedDrawSummariesForMonth, getCachedPublishedDrawDates } from "@/lib/drawCache";
import { getTodayIST } from "@/lib/drawIndexing";
import { sortDrawsNewestFirst, type StructuredDrawResult } from "@/lib/supabase";

/**
 * SERVER-ONLY data helpers for the "Kerala lottery result chart" pages (/chart, /chart/{year},
 * /chart/{year}/{month}). Everything is read through lib/drawCache.ts, so the chart pages cost no
 * extra database egress: month summaries (no `prizes` JSON) plus the list of published draw dates.
 */

export const CHART_BASE_PATH = "/chart";
export const CHART_FIRST_YEAR = 2015;
export const SITE_URL = "https://www.keralalotteryresultstoday.in";

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const pad2 = (n: number): string => String(n).padStart(2, "0");

/** "2026-12" for (2026, 12). */
export const toMonthKey = (year: number, month: number): string => `${year}-${pad2(month)}`;

export const getChartYearPath = (year: number): string => `${CHART_BASE_PATH}/${year}`;
export const getChartMonthPath = (year: number, month: number): string => `${CHART_BASE_PATH}/${year}/${pad2(month)}`;
export const getChartMonthCsvPath = (year: number, month: number): string => `${getChartMonthPath(year, month)}/csv`;

/** Current IST year and month as numbers. */
export const getCurrentYearMonthIST = (): { year: number; month: number } => {
  const [year = 0, month = 0] = getTodayIST().split("-").map(Number);
  return { year, month };
};

/** "2026" → 2026 when it is a 4-digit year in [2015, current IST year]; otherwise null. */
export const parseChartYear = (raw: string): number | null => {
  if (!/^\d{4}$/.test(raw)) return null;
  const year = Number(raw);
  const { year: currentYear } = getCurrentYearMonthIST();
  return year >= CHART_FIRST_YEAR && year <= currentYear ? year : null;
};

/** "01".."12" → 1..12 when the month is not in the future (IST); otherwise null. */
export const parseChartMonth = (year: number, raw: string): number | null => {
  if (!/^(0[1-9]|1[0-2])$/.test(raw)) return null;
  const month = Number(raw);
  const { year: currentYear, month: currentMonth } = getCurrentYearMonthIST();
  return year < currentYear || month <= currentMonth ? month : null;
};

const PLACEHOLDER = /^(pending|n\/?a|nan|null|undefined|-+)$/i;

/** A stored value that is real data (not "", "n/a", "nan", "pending"). */
export const isRealValue = (value?: string | null): value is string => {
  const clean = value?.trim() ?? "";
  return clean.length > 0 && !PLACEHOLDER.test(clean);
};

/** A real winning ticket number (not a placeholder). */
export const isRealTicket = (ticket?: string | null): ticket is string =>
  isRealValue(ticket) && ticket.trim().length > 3;

/** "Friday" for "2026-12-11". */
export const weekdayOf = (isoDate: string): string =>
  new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });

/** The 14 Kerala districts with the older/English spellings that appear in agent addresses. */
const KERALA_DISTRICTS: ReadonlyArray<{ name: string; aliases: string[] }> = [
  { name: "Thiruvananthapuram", aliases: ["thiruvananthapuram", "trivandrum", "tvm"] },
  { name: "Kollam", aliases: ["kollam", "quilon"] },
  { name: "Pathanamthitta", aliases: ["pathanamthitta"] },
  { name: "Alappuzha", aliases: ["alappuzha", "alleppey", "alapuzha"] },
  { name: "Kottayam", aliases: ["kottayam"] },
  { name: "Idukki", aliases: ["idukki"] },
  { name: "Ernakulam", aliases: ["ernakulam", "kochi", "cochin"] },
  { name: "Thrissur", aliases: ["thrissur", "trichur", "thrisur"] },
  { name: "Palakkad", aliases: ["palakkad", "palghat", "palakad"] },
  { name: "Malappuram", aliases: ["malappuram", "malapuram"] },
  { name: "Kozhikode", aliases: ["kozhikode", "calicut"] },
  { name: "Wayanad", aliases: ["wayanad", "wayanadu"] },
  { name: "Kannur", aliases: ["kannur", "cannanore"] },
  { name: "Kasaragod", aliases: ["kasaragod", "kasargod", "kasaragode"] },
];

export const OTHER_PLACE_LABEL = "Other / place not matched to a district";

/** Kerala district named in a 1st-prize location string, or null when none matches. */
export const getDistrictFromLocation = (location?: string | null): string | null => {
  if (!isRealValue(location)) return null;
  const text = location.toLowerCase();
  return KERALA_DISTRICTS.find(({ aliases }) => aliases.some((alias) => text.includes(alias)))?.name ?? null;
};

export interface ChartRow {
  date: string;
  weekday: string;
  drawName: string;
  drawCode: string;
  lotteryCode: string;
  ticket: string | null;
  place: string | null;
}

export interface DistrictCount {
  district: string;
  count: number;
}

const toChartRow = ({ draw_date, draw_name, draw_code, lottery_code, first }: StructuredDrawResult): ChartRow => ({
  date: draw_date,
  weekday: weekdayOf(draw_date),
  drawName: draw_name?.trim() ?? "",
  drawCode: draw_code?.trim() ?? "",
  lotteryCode: lottery_code,
  ticket: isRealTicket(first?.ticket) ? first.ticket.trim() : null,
  place: isRealValue(first?.location) ? first.location.trim() : null,
});

/** Chart rows of one month, newest first; draws without a name are skipped. Cached per request. */
export const getChartRowsForMonth = cache(async (year: number, month: number): Promise<ChartRow[]> => {
  const { data } = await getCachedDrawSummariesForMonth(toMonthKey(year, month));
  return sortDrawsNewestFirst(data.filter(({ draw_name }) => Boolean(draw_name?.trim()))).map(toChartRow);
});

/** "YYYY-MM" keys of every month with at least one published draw, newest first. */
export const getPublishedMonthKeys = cache(async (): Promise<string[]> => {
  const { data } = await getCachedPublishedDrawDates();
  return [...new Set(data.map((date) => date.slice(0, 7)))]
    .filter((key) => /^\d{4}-\d{2}$/.test(key))
    .sort((a, b) => b.localeCompare(a));
});

/** Years with at least one published draw, newest first. */
export const getPublishedYears = async (): Promise<number[]> => {
  const keys = await getPublishedMonthKeys();
  return [...new Set(keys.map((key) => Number(key.slice(0, 4))))].filter((y) => y >= CHART_FIRST_YEAR);
};

/** Months (1..12, newest first) of `year` that have published draws. */
export const getPublishedMonthsOfYear = async (year: number): Promise<number[]> => {
  const keys = await getPublishedMonthKeys();
  return keys.filter((key) => key.startsWith(`${year}-`)).map((key) => Number(key.slice(5, 7)));
};

/** 1st-prize winners per district, most first; unmatched places grouped last. */
export const countWinnersByDistrict = (rows: ReadonlyArray<ChartRow>): DistrictCount[] => {
  const counts = rows.reduce<Record<string, number>>((acc, { place, ticket }) => {
    if (!ticket || !place) return acc;
    const district = getDistrictFromLocation(place) ?? OTHER_PLACE_LABEL;
    return { ...acc, [district]: (acc[district] ?? 0) + 1 };
  }, {});
  return Object.entries(counts)
    .map(([district, count]) => ({ district, count }))
    .sort((a, b) => {
      if (a.district === OTHER_PLACE_LABEL) return 1;
      if (b.district === OTHER_PLACE_LABEL) return -1;
      return b.count - a.count || a.district.localeCompare(b.district);
    });
};

/** Previous / next month that has published draws (or null at either end). */
export const getAdjacentMonths = async (
  year: number,
  month: number,
): Promise<{ prev: { year: number; month: number } | null; next: { year: number; month: number } | null }> => {
  const keys = await getPublishedMonthKeys();
  const current = toMonthKey(year, month);
  const toYm = (key?: string) => (key ? { year: Number(key.slice(0, 4)), month: Number(key.slice(5, 7)) } : null);
  // keys are newest first: the next month is the last key above `current`, the previous the first below.
  const newer = keys.filter((key) => key > current);
  const older = keys.filter((key) => key < current);
  return { prev: toYm(older[0]), next: toYm(newer.at(-1)) };
};

export interface ChartSitemapEntry {
  /** Path relative to the site root, e.g. "/chart/2026/12". */
  path: string;
  /** Latest draw date (YYYY-MM-DD) covered by the page. */
  lastModified: string;
}

/**
 * Every chart URL worth listing in the sitemap: /chart, one /chart/{year} per year with draws,
 * and one /chart/{year}/{month} per month with draws (newest first). The CSV routes are not
 * HTML pages and are not listed.
 */
export const getChartSitemapPaths = async (): Promise<ChartSitemapEntry[]> => {
  const { data: dates } = await getCachedPublishedDrawDates();
  const latestIn = (prefix: string) => dates.filter((d) => d.startsWith(prefix)).sort().at(-1) ?? "";
  const monthKeys = await getPublishedMonthKeys();
  const years = await getPublishedYears();
  const { year: currentYear } = getCurrentYearMonthIST();

  return [
    { path: CHART_BASE_PATH, lastModified: latestIn(`${currentYear}-`) || latestIn("") },
    ...years.map((year) => ({ path: getChartYearPath(year), lastModified: latestIn(`${year}-`) })),
    ...monthKeys
      .filter((key) => Number(key.slice(0, 4)) >= CHART_FIRST_YEAR)
      .map((key) => ({
        path: getChartMonthPath(Number(key.slice(0, 4)), Number(key.slice(5, 7))),
        lastModified: latestIn(key),
      })),
  ];
};
