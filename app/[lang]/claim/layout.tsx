import type { Metadata } from "next";
import { LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getT, resolveLocale } from "@/lib/i18n/server";

const CLAIM_PATH = "/claim";
const BANNER_URL = `${SITE_URL}/website-banner-1600x500.png`;

export async function generateMetadata({ params }: LayoutProps<"/[lang]/claim">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getT(locale, "claim");
  return buildPageMetadata({
    locale,
    path: CLAIM_PATH,
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    openGraph: { images: [{ url: BANNER_URL, width: 1600, height: 500, alt: t("ogImageAlt") }] },
    twitter: { images: [BANNER_URL] },
  });
}

export default async function ClaimLayout({ children, params }: LayoutProps<"/[lang]/claim">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "claim");
  const tc = getT(locale, "common");
  const url = localizedUrl(locale, CLAIM_PATH);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: t("metaTitle"),
    description: t("metaDescription"),
    inLanguage: LOCALE_META[locale].bcp47,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: tc("home"), item: localizedUrl(locale, "/") },
        { "@type": "ListItem", position: 2, name: t("breadcrumb"), item: url },
      ],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      {children}
    </>
  );
}
