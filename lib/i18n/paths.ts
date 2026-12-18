/**
 * Locale-aware paths and URLs. Dependency-free (proxy, server and client).
 */
import { DEFAULT_LOCALE, SITE_URL, isLocale, type Locale } from "./config";

/** Splits "/en/karunya" into { locale: "en", path: "/karunya" }; unprefixed paths are English. */
export const splitLocale = (pathname: string): { locale: Locale; path: string } => {
  const [, first = "", ...rest] = pathname.split("/");
  // "/en/..." only exists internally (the proxy rewrites English URLs to it while rendering).
  if (isLocale(first)) {
    return { locale: first, path: `/${rest.join("/")}` };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
};

/** Path without the internal /en prefix ("/en/faq" → "/faq"). */
export const stripLocale = (pathname: string): string => splitLocale(pathname).path;

const isInternalPath = (href: string): boolean => href.startsWith("/") && !href.startsWith("//");

/** Paths that exist only once, in English (admin, API, feeds, files). */
const UNLOCALIZED_PREFIXES = ["/admin", "/api/", "/_next/", "/.well-known/"];

const isUnlocalizedPath = (path: string): boolean =>
  UNLOCALIZED_PREFIXES.some((prefix) => path === prefix.replace(/\/$/, "") || path.startsWith(prefix)) ||
  /\/[^/?#]+\.[a-z0-9]+(?:[?#]|$)/i.test(path);

/**
 * Internal path for a locale. English (the only locale) has no prefix, so paths are unchanged.
 * English paths, external URLs, anchors, admin/API routes and files are returned unchanged.
 */
export const localizePath = (locale: Locale, href: string): string => {
  if (locale === DEFAULT_LOCALE || !isInternalPath(href) || isUnlocalizedPath(href)) return href;
  const { path } = splitLocale(href);
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/?") || path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
};

/** Absolute URL of a path in a locale (canonical, sitemap, JSON-LD). */
export const localizedUrl = (locale: Locale, path: string): string => {
  const localized = localizePath(locale, path);
  return localized === "/" ? SITE_URL : `${SITE_URL}${localized}`;
};

