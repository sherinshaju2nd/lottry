/**
 * Locale-aware paths and URLs. Dependency-free (proxy, server and client).
 */
import { DEFAULT_LOCALE, LOCALES, SITE_URL, isLocale, type Locale } from "./config";

/** Splits "/ml/karunya" into { locale: "ml", path: "/karunya" }; unprefixed paths are English. */
export const splitLocale = (pathname: string): { locale: Locale; path: string } => {
  const [, first = "", ...rest] = pathname.split("/");
  // "/en/..." only exists internally (the proxy rewrites English URLs to it while rendering).
  if (isLocale(first)) {
    return { locale: first, path: `/${rest.join("/")}` };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
};

/** Path without its locale prefix ("/ml/faq" → "/faq", "/ml" → "/"). */
export const stripLocale = (pathname: string): string => splitLocale(pathname).path;

const isInternalPath = (href: string): boolean => href.startsWith("/") && !href.startsWith("//");

/** Paths that exist only once, in English (admin, API, feeds, files). */
const UNLOCALIZED_PREFIXES = ["/admin", "/api/", "/_next/", "/.well-known/"];

const isUnlocalizedPath = (path: string): boolean =>
  UNLOCALIZED_PREFIXES.some((prefix) => path === prefix.replace(/\/$/, "") || path.startsWith(prefix)) ||
  /\/[^/?#]+\.[a-z0-9]+(?:[?#]|$)/i.test(path);

/**
 * Adds the locale prefix to an internal path ("/karunya" → "/ml/karunya", "/" → "/ml").
 * English paths, external URLs, anchors, admin/API routes and files are returned unchanged.
 */
export const localizePath = (locale: Locale, href: string): string => {
  if (locale === DEFAULT_LOCALE || !isInternalPath(href) || isUnlocalizedPath(href)) return href;
  const { path } = splitLocale(href);
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/?") || path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
};

/** Absolute URL of a path in a locale (canonical, hreflang, sitemap, JSON-LD). */
export const localizedUrl = (locale: Locale, path: string): string => {
  const localized = localizePath(locale, path);
  return localized === "/" ? SITE_URL : `${SITE_URL}${localized}`;
};

/** hreflang map for a path: every language plus x-default (English). */
export const buildLanguageAlternates = (path: string): Record<string, string> => ({
  ...Object.fromEntries(LOCALES.map((locale) => [locale, localizedUrl(locale, path)])),
  "x-default": localizedUrl(DEFAULT_LOCALE, path),
});
