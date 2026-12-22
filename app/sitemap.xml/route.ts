import { buildSitemapEntries, fallbackSitemapEntries, renderEnglishSitemap, SITEMAP_HEADERS, type SitemapEntry } from "@/lib/sitemapBuilder";
import { expireAtMidnightIST } from "@/lib/dayRollover";

/**
 * /sitemap.xml.
 *
 * A Route Handler, not app/sitemap.ts: in production that metadata route stayed frozen at the
 * build of 2026-12-06 (neither `revalidate` nor revalidatePath refreshed it); Route Handlers
 * like /feed.xml refresh normally.
 */
// Refreshed on demand by result syncs (new draw / 1st prize) and admin article saves; expires at
// midnight IST.
export const revalidate = 86400;

export async function GET(): Promise<Response> {
  await expireAtMidnightIST();
  let entries: SitemapEntry[];
  try {
    entries = await buildSitemapEntries();
  } catch (err: unknown) {
    // Never serve an empty sitemap: fall back to the pages that need no database.
    console.error("[sitemap] build failed, serving static entries:", err instanceof Error ? err.message : String(err));
    entries = fallbackSitemapEntries();
  }
  return new Response(renderEnglishSitemap(entries), { headers: SITEMAP_HEADERS });
}
