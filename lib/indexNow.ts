import {
  ALL_LOTTERIES,
  fetchDrawResultsForSitemap,
  getAnnouncedBumperDraws,
  getLotteryUrl,
} from "@/lib/supabase";
import { getAllBlogs, getBlogPath } from "@/data/blogs";
import { getIndexCutoffDate, getTodayIST } from "@/lib/drawIndexing";

export const INDEXNOW_KEY = "a6e8b2c4d9f148739201567bcde3fa48";
export const HOST_NAME = "www.keralalotteryresultstoday.in";
export const SITE_URL = `https://${HOST_NAME}`;

export interface IndexNowResult {
  success: boolean;
  status?: number;
  error?: string;
  count: number;
  urls?: string[];
}

/** Every indexable URL on the site (static pages, lottery pages, recent draws, announced bumpers). */
const buildFullUrlList = async (): Promise<string[]> => {
  const staticPages = [
    SITE_URL,
    `${SITE_URL}/lotteries`,
    `${SITE_URL}/kerala-lottery-result-yesterday`,
    `${SITE_URL}/kerala-lottery-result-tomorrow`,
    `${SITE_URL}/analytics`,
    `${SITE_URL}/search`,
    `${SITE_URL}/kerala-lottery-app`,
    `${SITE_URL}/claim`,
    `${SITE_URL}/guide`,
    `${SITE_URL}/faq`,
    `${SITE_URL}/support`,
    `${SITE_URL}/privacy-policy`,
    `${SITE_URL}/terms-conditions`,
    `${SITE_URL}/disclaimer`,
    `${SITE_URL}/about`,
    `${SITE_URL}/contact`,
    `${SITE_URL}/blog`,
    ...getAllBlogs().map(({ slug }) => `${SITE_URL}${getBlogPath(slug)}`),
  ];
  const categoryPages = ALL_LOTTERIES.map((l) => `${SITE_URL}${getLotteryUrl(l.code)}`);

  let drawPages: string[] = [];
  try {
    const today = getTodayIST();
    const [draws, upcoming] = await Promise.all([
      fetchDrawResultsForSitemap(90, getIndexCutoffDate(today)), // recent, still-indexable draws only
      getAnnouncedBumperDraws(today),
    ]);
    drawPages = [
      ...upcoming.map(({ code, date }) => `${SITE_URL}${getLotteryUrl(code, date)}`),
      ...draws.map((d) => `${SITE_URL}${getLotteryUrl(d.lottery_code, d.draw_date)}`),
    ];
  } catch (err: unknown) {
    console.warn("[indexnow] sitemap fetch failed:", err instanceof Error ? err.message : String(err));
  }

  return Array.from(new Set([...staticPages, ...categoryPages, ...drawPages]));
};

/** Submits the given URLs (or the full site list when none are given) to IndexNow. Never throws. */
export const submitUrlsToIndexNow = async (customUrls?: string[]): Promise<IndexNowResult> => {
  const urlList = customUrls && customUrls.length > 0 ? customUrls : await buildFullUrlList();
  const payload = {
    host: HOST_NAME,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList,
  };

  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });
    return { success: response.ok, status: response.status, count: urlList.length, urls: urlList };
  } catch (err: unknown) {
    const error = err instanceof Error ? err.message : String(err);
    console.warn("[indexnow] submit failed:", error);
    return { success: false, error, count: urlList.length };
  }
};
