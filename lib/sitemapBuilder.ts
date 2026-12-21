import { getAllBlogs, getBlogPath } from "@/data/blogs";
import { fetchArticlesForSitemap, getArticlePath } from "@/lib/articles";
import {
  ALL_LOTTERIES,
  BUMPER_LOTTERIES,
  WEEKLY_LOTTERIES,
  fetchDrawResultsForSitemap,
  getAnnouncedBumperDraws,
  getLotteryUrl,
} from "@/lib/supabase";
import { getIndexCutoffDate, getTodayIST, getUpcomingWeeklyDraws } from "@/lib/drawIndexing";
import { getChartSitemapPaths } from "@/lib/chartData";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";

/**
 * Sitemap data for /sitemap.xml.
 *
 * lastmod is only given where it is real (Google ignores lastmod on sites where it is always
 * "now"): draw pages use the result's created_at, lottery hubs their newest draw, the homepage
 * today's IST midnight or its newest result, articles their updated date.
 */

export interface SitemapEntry {
  /** Path ("/", "/karunya/2026-12-12"). */
  path: string;
  lastModified?: Date;
}

const STATIC_PATHS = [
  "/lotteries",
  "/kerala-lottery-tax-calculator",
  "/kerala-lottery-app",
  "/claim",
  "/guide",
  "/faq",
  "/about",
  "/contact",
  "/disclaimer",
  "/privacy-policy",
  "/terms-conditions",
];

/** Blog posts kept out of search (also read by app/[lang]/blog/[slug]/page.tsx for its noindex). */
export const NOINDEX_BLOG_SLUGS = new Set([
  "how-digital-platforms-help-access-lottery-information",
  "responsible-online-lottery-information-sharing",
  // Same topic as the post above; kept out of search so the two don't compete.
  "importance-of-responsible-lottery-information-sharing",
]);

const BUMPER_CODES = BUMPER_LOTTERIES.map(({ code }) => code);

const toDate = (value?: string | null): Date | undefined => {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
};

const latestOf = (...dates: (Date | undefined)[]): Date | undefined =>
  dates.reduce<Date | undefined>((latest, date) => (date && (!latest || date > latest) ? date : latest), undefined);

const entry = (path: string, lastModified?: Date): SitemapEntry => ({ path, lastModified });

export const buildSitemapEntries = async (): Promise<SitemapEntry[]> => {
  const today = getTodayIST();
  const todayMidnightIST = new Date(`${today}T00:00:00+05:30`);

  // Weekly draws inside the index window + every bumper draw (bumpers never leave the index).
  const [recentDraws, bumperDraws, upcomingBumpers, articles, chartPaths] = await Promise.all([
    fetchDrawResultsForSitemap(undefined, getIndexCutoffDate(today)),
    fetchDrawResultsForSitemap(undefined, undefined, BUMPER_CODES),
    getAnnouncedBumperDraws(today),
    fetchArticlesForSitemap(),
    getChartSitemapPaths().catch((err: unknown) => {
      console.error("[sitemap] chart paths failed:", err instanceof Error ? err.message : String(err));
      return [];
    }),
  ]);
  const draws = [...recentDraws, ...bumperDraws];

  const drawEntries = draws
    .sort((a, b) => b.draw_date.localeCompare(a.draw_date))
    .map(({ lottery_code, draw_date, created_at }) =>
      entry(getLotteryUrl(lottery_code, draw_date), toDate(created_at) ?? toDate(`${draw_date}T15:00:00+05:30`)),
    );

  // Newest result per lottery → lastmod of its hub page.
  const newestByCode = draws.reduce<Record<string, Date | undefined>>(
    (acc, { lottery_code, draw_date, created_at }) => ({
      ...acc,
      [lottery_code]: latestOf(acc[lottery_code], toDate(created_at) ?? toDate(`${draw_date}T15:00:00+05:30`)),
    }),
    {},
  );
  const newestResult = latestOf(...Object.values(newestByCode));

  // Scheduled weekly draw pages from today to WEEKLY_ANNOUNCE_DAYS ahead, before their result is
  // in, so Google has crawled the URL by draw day. Each one changes at 00:00 IST of its day at the
  // latest (countdown → draw day), which is its lastmod; announced ones keep today's midnight.
  const upcomingWeeklyEntries = getUpcomingWeeklyDraws(WEEKLY_LOTTERIES, today).map(({ code, date }) =>
    entry(getLotteryUrl(code, date), todayMidnightIST),
  );
  const upcomingEntries = [
    ...upcomingWeeklyEntries,
    ...upcomingBumpers.map(({ code, date }) => entry(getLotteryUrl(code, date))),
  ];

  const blogEntries = getAllBlogs()
    .filter(({ slug }) => !NOINDEX_BLOG_SLUGS.has(slug))
    .map(({ slug, updatedDate }) => entry(getBlogPath(slug), toDate(updatedDate)));
  const articleEntries = articles.map(({ slug, updated_at }) => entry(getArticlePath(slug), toDate(updated_at)));
  const listingLastModified = latestOf(
    ...blogEntries.map(({ lastModified }) => lastModified),
    ...articleEntries.map(({ lastModified }) => lastModified),
  );

  return [
    // Homepage title/description switch to the new day's draw at 00:00 IST.
    entry("/", latestOf(todayMidnightIST, newestResult)),
    // Switches to the previous day's draw at 00:00 IST.
    entry("/kerala-lottery-result-yesterday", todayMidnightIST),
    entry("/kerala-lottery-result-tomorrow", todayMidnightIST),
    ...ALL_LOTTERIES.map(({ code }) => entry(getLotteryUrl(code), newestByCode[code])),
    ...upcomingEntries,
    ...drawEntries,
    ...chartPaths.map(({ path, lastModified }) =>
      entry(path, toDate(lastModified ? `${lastModified}T16:00:00+05:30` : undefined)),
    ),
    ...STATIC_PATHS.map((path) => entry(path)),
    entry("/blog", listingLastModified),
    ...articleEntries,
    ...blogEntries,
  ];
};

/** Pages that need no database, for when the full build fails (never serve an empty sitemap). */
export const fallbackSitemapEntries = (): SitemapEntry[] => [
  entry("/"),
  ...ALL_LOTTERIES.map(({ code }) => entry(getLotteryUrl(code))),
  ...STATIC_PATHS.map((path) => entry(path)),
];

const escapeXml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** /sitemap.xml */
export const renderEnglishSitemap = (entries: SitemapEntry[]): string => {
  const seen = new Set<string>();
  const urls = entries
    .map(({ path, lastModified }) => ({ url: localizedUrl(DEFAULT_LOCALE, path), lastModified }))
    .filter(({ url }) => (seen.has(url) ? false : (seen.add(url), true)))
    .map(({ url, lastModified }) => {
      const lastmod = lastModified ? `\n    <lastmod>${lastModified.toISOString()}</lastmod>` : "";
      return `  <url>\n    <loc>${escapeXml(url)}</loc>${lastmod}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

export const SITEMAP_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=900, s-maxage=900, stale-while-revalidate=1800",
};
