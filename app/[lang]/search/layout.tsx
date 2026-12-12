import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { SEARCH_FAQ_KEYS } from "@/lib/i18n/messages/search";
import { getT, resolveLocale } from "@/lib/i18n/server";

const PAGE_PATH = "/search";
const BANNER_URL = `${SITE_URL}/website-banner-1600x500.png`;

interface SearchLayoutProps {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Pick<SearchLayoutProps, "params">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getT(locale, "search");
  const seo = getT(locale, "seo");
  return buildPageMetadata({
    locale,
    path: PAGE_PATH,
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    openGraph: {
      images: [
        { url: BANNER_URL, width: 1600, height: 500, alt: t("ogImageAlt") },
        { url: `${SITE_URL}/og-image.png`, width: 1024, height: 1024, alt: seo("siteName") },
      ],
    },
    twitter: { images: [BANNER_URL] },
  });
}

export default async function SearchLayout({ children, params }: SearchLayoutProps) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "search");
  const common = getT(locale, "common");
  const pageUrl = localizedUrl(locale, PAGE_PATH);
  const inLanguage = LOCALE_META[locale].bcp47;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: common("home"), item: localizedUrl(locale, "/") },
      { "@type": "ListItem", position: 2, name: t("breadcrumbName"), item: pageUrl },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage,
    mainEntity: SEARCH_FAQ_KEYS.map(([question, answer]) => ({
      "@type": "Question",
      name: t(question),
      acceptedAnswer: { "@type": "Answer", text: t(answer) },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, faqSchema]).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
