/**
 * Per-language page metadata: self-canonical, hreflang alternates (+ x-default = English),
 * og:locale / og:locale:alternate, and noindex for pages whose body is not translated yet.
 * Server only (reads the "seo" namespace).
 */
import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, SITE_URL, type Locale } from "./config";
import { buildLanguageAlternates, localizedUrl } from "./paths";
import { isTranslatedPath } from "./routes";
import { getT } from "./server";

type OpenGraph = NonNullable<Metadata["openGraph"]>;
type Twitter = NonNullable<Metadata["twitter"]>;

export interface PageMetadataInput {
  locale: Locale;
  /** Path without the language prefix: "/", "/karunya", "/karunya/2026-12-12". */
  path: string;
  /** Plain titles get the layout's " | Kerala Lottery" suffix; { absolute } does not. */
  title: string | { absolute: string };
  description: string;
  /** Page body exists in every language. Defaults to lib/i18n/routes isTranslatedPath(path). */
  translated?: boolean;
  /** Page-specific robots (old draws, noindex posts). Untranslated language copies are always noindex. */
  robots?: Metadata["robots"];
  keywords?: Metadata["keywords"];
  /** Extra Open Graph fields (type, images, publishedTime …); url, locale and titles are set here. */
  openGraph?: Partial<OpenGraph> & Record<string, unknown>;
  twitter?: Partial<Twitter> & Record<string, unknown>;
  other?: Metadata["other"];
}

const titleText = (title: PageMetadataInput["title"]): string => (typeof title === "string" ? title : title.absolute);

export const buildPageMetadata = ({
  locale,
  path,
  title,
  description,
  translated = isTranslatedPath(path),
  robots,
  keywords,
  openGraph,
  twitter,
  other,
}: PageMetadataInput): Metadata => {
  const t = getT(locale, "seo");
  // A language copy of an English-only page: keep it for visitors, out of the index.
  const isEnglishOnlyCopy = locale !== DEFAULT_LOCALE && !translated;
  const url = localizedUrl(locale, path);
  const canonical = isEnglishOnlyCopy ? localizedUrl(DEFAULT_LOCALE, path) : url;
  const text = titleText(title);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical,
      ...(translated ? { languages: buildLanguageAlternates(path) } : {}),
    },
    ...(isEnglishOnlyCopy ? { robots: { index: false, follow: true } } : robots ? { robots } : {}),
    openGraph: {
      siteName: t("siteName"),
      type: "website",
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1024, height: 1024, alt: t("siteName") }],
      ...openGraph,
      title: text,
      description,
      url,
      locale: LOCALE_META[locale].ogLocale,
      ...(translated
        ? { alternateLocale: LOCALES.filter((other) => other !== locale).map((other) => LOCALE_META[other].ogLocale) }
        : {}),
    } as OpenGraph,
    twitter: {
      card: "summary_large_image",
      images: [`${SITE_URL}/og-image.png`],
      ...twitter,
      title: text,
      description,
    } as Twitter,
    ...(other ? { other } : {}),
  };
};

/**
 * Metadata of a page whose body is English only (news articles from the database): English keeps
 * its metadata; the /ml, /ta … copies get noindex,follow and a canonical to the English URL.
 */
export const toEnglishOnlyCopy = (lang: string | undefined, path: string, base: Metadata): Metadata =>
  !lang || lang === DEFAULT_LOCALE
    ? base
    : { ...base, alternates: { canonical: localizedUrl(DEFAULT_LOCALE, path) }, robots: { index: false, follow: true } };

/**
 * English pages keep their metadata exactly as it was before the language work; only the
 * hreflang alternates for the 7 languages (+ x-default) are added.
 */
export const withLanguageAlternates = (metadata: Metadata, path: string): Metadata => ({
  ...metadata,
  alternates: { ...metadata.alternates, languages: buildLanguageAlternates(path) },
});
