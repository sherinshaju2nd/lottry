import { revalidatePath } from "next/cache";
import { LOCALES, PREFIXED_LOCALES } from "./config";

/** Route path of a page in app/[lang] for one language ("/" → "/ml", "/karunya" → "/ml/karunya"). */
export const internalPagePath = (locale: string, path: string): string => (path === "/" ? `/${locale}` : `/${locale}${path}`);

/**
 * revalidatePath for a public page in every language. Public pages are rendered by
 * app/[lang]/...; English URLs are rewritten to /en/... by proxy.ts, and revalidatePath needs
 * the rewritten (route) path, so a bare revalidatePath("/karunya") would refresh nothing.
 * Route handlers outside app/[lang] (/sitemap.xml, /feed.xml) still use revalidatePath directly.
 */
export const revalidatePageInAllLocales = (path: string): void => {
  LOCALES.forEach((locale) => revalidatePath(internalPagePath(locale, path)));
};

/** The sitemap index and every per-language sitemap (Route Handlers, so their own paths). */
export const revalidateSitemaps = (): void => {
  revalidatePath("/sitemap.xml");
  PREFIXED_LOCALES.forEach((locale) => revalidatePath(`/sitemaps/${locale}.xml`));
};
