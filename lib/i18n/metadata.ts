/**
 * Page metadata: self-canonical, Open Graph and Twitter defaults. Server only (reads the "seo"
 * namespace).
 */
import type { Metadata } from "next";
import { LOCALE_META, SITE_URL, type Locale } from "./config";
import { localizedUrl } from "./paths";
import { getT } from "./server";

type OpenGraph = NonNullable<Metadata["openGraph"]>;
type Twitter = NonNullable<Metadata["twitter"]>;

export interface PageMetadataInput {
  locale: Locale;
  /** Path: "/", "/karunya", "/karunya/2026-12-12". */
  path: string;
  /** Plain titles get the layout's " | Kerala Lottery" suffix; { absolute } does not. */
  title: string | { absolute: string };
  description: string;
  /** Page-specific robots (old draws, noindex posts). */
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
  robots,
  keywords,
  openGraph,
  twitter,
  other,
}: PageMetadataInput): Metadata => {
  const t = getT(locale, "seo");
  const url = localizedUrl(locale, path);
  const text = titleText(title);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    ...(robots ? { robots } : {}),
    openGraph: {
      siteName: t("siteName"),
      type: "website",
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1024, height: 1024, alt: t("siteName") }],
      ...openGraph,
      title: text,
      description,
      url,
      locale: LOCALE_META[locale].ogLocale,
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
