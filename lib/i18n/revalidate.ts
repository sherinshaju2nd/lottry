import { revalidatePath } from "next/cache";
import { DEFAULT_LOCALE } from "./config";

/** Route path of a public page in app/[lang] ("/" → "/en", "/karunya" → "/en/karunya"). */
export const internalPagePath = (locale: string, path: string): string => (path === "/" ? `/${locale}` : `/${locale}${path}`);

/**
 * revalidatePath for a public page. Public pages are rendered by app/[lang]/...; proxy.ts
 * rewrites URLs to /en/..., and revalidatePath needs the rewritten (route) path, so a bare
 * revalidatePath("/karunya") would refresh nothing. Route handlers (/sitemap.xml, /feed.xml)
 * still use revalidatePath directly.
 */
export const revalidatePageInAllLocales = (path: string): void => {
  revalidatePath(internalPagePath(DEFAULT_LOCALE, path));
};

/** The sitemap (a Route Handler, so its own path). */
export const revalidateSitemaps = (): void => {
  revalidatePath("/sitemap.xml");
};
