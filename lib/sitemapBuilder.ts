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
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { isTranslatedPath } from "@/lib/i18n/routes";
import { hasBlogTranslation } from "@/lib/i18n/blog";

/**
 * Sitemap data, shared by /sitemap.xml (English, old format) and /sitemaps/{locale}.xml (one per
 * language, each URL with its hreflang alternates). News articles (English only; see
 * lib/i18n/routes.ts) are listed in the English sitemap only.
 *
 * lastmod is only given where it is real (Google ignores lastmod on sites where it is always
 * "now"): draw pages use the result's created_at, lottery hubs their newest draw, the homepage
 * today's IST midnight or its newest result, articles their updated date.
 */

export interface SitemapEntry {
  /** Path without a language prefix ("/", "/karunya/2026-12-12"). */
  path: string;
  lastModified?: Date;
  /** Body translated: listed in every language with hreflang. */
  translated: boolean;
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

const entry = (path: string, lastModified?: Date, translated = isTranslatedPath(path)): SitemapEntry => ({
  path,
  lastModified,
  translated,
});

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

  // Today's scheduled weekly draw page exists from 00:00 IST, before its result is in.
  const weekday = new Date(`${today}T00:00:00+05:30`).toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "Asia/Kolkata",
  });
  const todaysWeekly = WEEKLY_LOTTERIES.find(({ day }) => day.toLowerCase() === weekday.toLowerCase());
  const upcomingEntries = [
    ...(todaysWeekly ? [entry(getLotteryUrl(todaysWeekly.code, today), todayMidnightIST)] : []),
    ...upcomingBumpers.map(({ code, date }) => entry(getLotteryUrl(code, date))),
  ];

  const blogEntries = getAllBlogs()
    .filter(({ slug }) => !NOINDEX_BLOG_SLUGS.has(slug))
    // Indexable in every language only when every language has the post translated.
    .map(({ slug, updatedDate }) =>
      entry(getBlogPath(slug), toDate(updatedDate), LOCALES.every((locale) => hasBlogTranslation(locale, slug))),
    );
  const articleEntries = articles.map(({ slug, updated_at }) => entry(getArticlePath(slug), toDate(updated_at), false));
  const listingLastModified = latestOf(
    ...blogEntries.map(({ lastModified }) => lastModified),
    ...articleEntries.map(({ lastModified }) => lastModified),
  );

  return [
    // Homepage title/description switch to the new day's draw at 00:00 IST.
    entry("/", latestOf(todayMidnightIST, newestResult)),
    // Switches to the previous day's draw at 00:00 IST.
    entry("/kerala-lottery-result-yesterday", todayMidnightIST),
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

const alternateLinks = (path: string): string =>
  [
    ...LOCALES.map((locale) => ({ hreflang: LOCALE_META[locale].hreflang, href: localizedUrl(locale, path) })),
    { hreflang: "x-default", href: localizedUrl(DEFAULT_LOCALE, path) },
  ]
    .map(({ hreflang, href }) => `\n    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href)}"/>`)
    .join("");

/** <urlset> for one language: its URLs, each translated page with all hreflang alternates. */
export const renderLocaleSitemap = (locale: Locale, entries: SitemapEntry[]): string => {
  const seen = new Set<string>();
  const urls = entries
    .filter(({ translated }) => translated || locale === DEFAULT_LOCALE)
    .filter(({ path }) => (seen.has(path) ? false : (seen.add(path), true)))
    .map(({ path, lastModified, translated }) => {
      const lastmod = lastModified ? `\n    <lastmod>${lastModified.toISOString()}</lastmod>` : "";
      const alternates = translated ? alternateLinks(path) : "";
      return `  <url>\n    <loc>${escapeXml(localizedUrl(locale, path))}</loc>${lastmod}${alternates}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
};

/**
 * /sitemap.xml: the English URLs in exactly the format it had before the language work (Search
 * Console reads this file). The hreflang alternates live in the language sitemaps, which list
 * the English URL too; Google accepts hreflang declared in either direction.
 */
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
  "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
};
