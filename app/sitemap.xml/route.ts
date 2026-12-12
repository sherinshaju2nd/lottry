import { buildSitemapEntries, renderSitemapIndex, SITEMAP_HEADERS } from "@/lib/sitemapBuilder";

/**
 * /sitemap.xml: a sitemap index pointing to one sitemap per language (/sitemaps/en.xml,
 * /sitemaps/ml.xml …, built in lib/sitemapBuilder.ts). The URL stays the one registered in Search
 * Console and robots.txt.
 *
 * A Route Handler, not app/sitemap.ts: in production that metadata route stayed frozen at the
 * build of 2026-12-06 (neither `revalidate` nor revalidatePath refreshed it); Route Handlers
 * like /feed.xml refresh normally.
 */
export const revalidate = 3600; // also refreshed on-demand: revalidatePath("/sitemap.xml") on sync + midnight

export async function GET(): Promise<Response> {
  let lastModified: Date | undefined;
  try {
    const entries = await buildSitemapEntries();
    lastModified = entries.reduce<Date | undefined>(
      (latest, { lastModified: date }) => (date && (!latest || date > latest) ? date : latest),
      undefined,
    );
  } catch (err: unknown) {
    console.error("[sitemap] index lastmod failed:", err instanceof Error ? err.message : String(err));
  }
  return new Response(renderSitemapIndex(lastModified), { headers: SITEMAP_HEADERS });
}
