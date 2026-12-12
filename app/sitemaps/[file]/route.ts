import { PREFIXED_LOCALES, isLocale } from "@/lib/i18n/config";
import {
  SITEMAP_HEADERS,
  buildSitemapEntries,
  fallbackSitemapEntries,
  renderLocaleSitemap,
  type SitemapEntry,
} from "@/lib/sitemapBuilder";

/** /sitemaps/{locale}.xml: one language's URLs with hreflang alternates (English: /sitemap.xml). */
export const revalidate = 3600;
export const dynamicParams = false;

export const generateStaticParams = (): { file: string }[] => PREFIXED_LOCALES.map((locale) => ({ file: `${locale}.xml` }));

export async function GET(_request: Request, { params }: RouteContext<"/sitemaps/[file]">): Promise<Response> {
  const { file } = await params;
  const locale = file.replace(/\.xml$/, "");
  if (!file.endsWith(".xml") || !isLocale(locale) || locale === "en") {
    return new Response("Not found", { status: 404 });
  }

  let entries: SitemapEntry[];
  try {
    entries = await buildSitemapEntries();
  } catch (err: unknown) {
    // Never serve an empty sitemap: fall back to the pages that need no database.
    console.error(`[sitemap:${locale}] build failed, serving static entries:`, err instanceof Error ? err.message : String(err));
    entries = fallbackSitemapEntries();
  }
  return new Response(renderLocaleSitemap(locale, entries), { headers: SITEMAP_HEADERS });
}
