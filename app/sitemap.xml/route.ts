import { buildSitemapEntries, fallbackSitemapEntries, renderEnglishSitemap, SITEMAP_HEADERS, type SitemapEntry } from "@/lib/sitemapBuilder";

/**
 * /sitemap.xml: the English sitemap, same URLs and format as before the language work. The six
 * language sitemaps are /sitemaps/{ml,ta,hi,te,kn,bn}.xml (listed in robots.txt).
 *
 * A Route Handler, not app/sitemap.ts: in production that metadata route stayed frozen at the
 * build of 2026-12-06 (neither `revalidate` nor revalidatePath refreshed it); Route Handlers
 * like /feed.xml refresh normally.
 */
export const revalidate = 3600; // also refreshed on-demand: revalidatePath("/sitemap.xml") on sync + midnight

export async function GET(): Promise<Response> {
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
