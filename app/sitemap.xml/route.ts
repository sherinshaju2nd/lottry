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
import { getIndexCutoffDate, getTodayIST } from "@/lib/drawIndexing";
import { getChartSitemapPaths } from "@/lib/chartData";

/**
 * XML sitemap as a plain Route Handler (same pattern as /feed.xml).
 *
 * It used to be app/sitemap.ts. In production that metadata route stayed frozen at the build of
 * 2026-12-06: neither `revalidate = 3600` nor revalidatePath("/sitemap.xml") on sync refreshed
 * it, so no result page drawn after that deploy was ever listed. /feed.xml, a Route Handler with
 * the same settings, refreshes normally, so the sitemap now uses that shape.
 *
 * lastmod is only given where it is real (Google ignores lastmod on sites where it is always
 * "now"): draw pages use the result's created_at, lottery hubs their newest draw, the homepage
 * today's IST midnight or its newest result, articles their updated date.
 */
export const revalidate = 3600; // also refreshed on-demand: revalidatePath("/sitemap.xml") on sync + midnight

const BASE_URL = "https://www.keralalotteryresultstoday.in";

interface SitemapEntry {
  url: string;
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

const NOINDEX_BLOG_SLUGS = new Set([
  "how-digital-platforms-help-access-lottery-information",
  "responsible-online-lottery-information-sharing",
]);

const BUMPER_CODES = BUMPER_LOTTERIES.map(({ code }) => code);

const escapeXml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const toDate = (value?: string | null): Date | undefined => {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
};

const latestOf = (...dates: (Date | undefined)[]): Date | undefined =>
  dates.reduce<Date | undefined>((latest, date) => (date && (!latest || date > latest) ? date : latest), undefined);

const renderXml = (entries: SitemapEntry[]): string => {
  const seen = new Set<string>();
  const urls = entries
    .filter(({ url }) => (seen.has(url) ? false : (seen.add(url), true)))
    .map(({ url, lastModified }) => {
      const lastmod = lastModified ? `\n    <lastmod>${lastModified.toISOString()}</lastmod>` : "";
      return `  <url>\n    <loc>${escapeXml(url)}</loc>${lastmod}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

const buildEntries = async (): Promise<SitemapEntry[]> => {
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

  const drawEntries: SitemapEntry[] = draws
    .sort((a, b) => b.draw_date.localeCompare(a.draw_date))
    .map(({ lottery_code, draw_date, created_at }) => ({
      url: `${BASE_URL}${getLotteryUrl(lottery_code, draw_date)}`,
      lastModified: toDate(created_at) ?? toDate(`${draw_date}T15:00:00+05:30`),
    }));

  // Newest result per lottery → lastmod of its hub page.
  const newestByCode = draws.reduce<Record<string, Date | undefined>>(
    (acc, { lottery_code, draw_date, created_at }) => ({
      ...acc,
      [lottery_code]: latestOf(acc[lottery_code], toDate(created_at) ?? toDate(`${draw_date}T15:00:00+05:30`)),
    }),
    {},
  );
  const newestResult = latestOf(...Object.values(newestByCode));

  // Today's scheduled weekly draw page exists from 00:00 IST, before its result is in.
  const weekday = new Date(`${today}T00:00:00+05:30`).toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "Asia/Kolkata",
  });
  const todaysWeekly = WEEKLY_LOTTERIES.find(({ day }) => day.toLowerCase() === weekday.toLowerCase());
  const upcomingEntries: SitemapEntry[] = [
    ...(todaysWeekly ? [{ url: `${BASE_URL}${getLotteryUrl(todaysWeekly.code, today)}`, lastModified: todayMidnightIST }] : []),
    ...upcomingBumpers.map(({ code, date }) => ({ url: `${BASE_URL}${getLotteryUrl(code, date)}` })),
  ];

  const blogEntries: SitemapEntry[] = getAllBlogs()
    .filter(({ slug }) => !NOINDEX_BLOG_SLUGS.has(slug))
    .map(({ slug, updatedDate }) => ({ url: `${BASE_URL}${getBlogPath(slug)}`, lastModified: toDate(updatedDate) }));
  const articleEntries: SitemapEntry[] = articles.map(({ slug, updated_at }) => ({
    url: `${BASE_URL}${getArticlePath(slug)}`,
    lastModified: toDate(updated_at),
  }));
  const listingLastModified = latestOf(
    ...blogEntries.map(({ lastModified }) => lastModified),
    ...articleEntries.map(({ lastModified }) => lastModified),
  );

  return [
    // Homepage title/description switch to the new day's draw at 00:00 IST.
    { url: BASE_URL, lastModified: latestOf(todayMidnightIST, newestResult) },
    // Switches to the previous day's draw at 00:00 IST.
    { url: `${BASE_URL}/kerala-lottery-result-yesterday`, lastModified: todayMidnightIST },
    ...ALL_LOTTERIES.map(({ code }) => ({ url: `${BASE_URL}${getLotteryUrl(code)}`, lastModified: newestByCode[code] })),
    ...upcomingEntries,
    ...drawEntries,
    ...chartPaths.map(({ path, lastModified }) => ({ url: `${BASE_URL}${path}`, lastModified: toDate(lastModified ? `${lastModified}T16:00:00+05:30` : undefined) })),
    ...STATIC_PATHS.map((path) => ({ url: `${BASE_URL}${path}` })),
    { url: `${BASE_URL}/blog`, lastModified: listingLastModified },
    ...articleEntries,
    ...blogEntries,
  ];
};

export async function GET(): Promise<Response> {
  let entries: SitemapEntry[];
  try {
    entries = await buildEntries();
  } catch (err: unknown) {
    // Never serve an empty sitemap: fall back to the pages that need no database.
    console.error("[sitemap] build failed, serving static entries:", err instanceof Error ? err.message : String(err));
    entries = [
      { url: BASE_URL },
      ...ALL_LOTTERIES.map(({ code }) => ({ url: `${BASE_URL}${getLotteryUrl(code)}` })),
      ...STATIC_PATHS.map((path) => ({ url: `${BASE_URL}${path}` })),
    ];
  }

  return new Response(renderXml(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
