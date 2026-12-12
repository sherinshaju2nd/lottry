/**
 * Which pages are translated. Dependency-free (sitemap, metadata, switcher).
 *
 * Every page exists in every language. News articles are written in the admin panel and stored
 * in the database in English only, so their /ml/... copies keep a translated header and footer
 * but are noindex, canonical to the English URL, and left out of hreflang and the sitemaps.
 * Blog posts (code-based guides) are translated per post: see lib/i18n/blog.ts hasBlogTranslation.
 */
const UNTRANSLATED_PREFIXES = ["/news"];

const matchesPrefix = (path: string, prefix: string): boolean => path === prefix || path.startsWith(`${prefix}/`);

/** True when the page at this (unprefixed) path has a translated body. */
export const isTranslatedPath = (path: string): boolean => !UNTRANSLATED_PREFIXES.some((prefix) => matchesPrefix(path, prefix));
