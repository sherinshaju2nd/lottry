import type { Metadata } from "next";
import { I18nProvider } from "@/lib/i18n/client";
import { LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";

const PATH = "/guide";
const BANNER_URL = `${SITE_URL}/website-banner-1600x500.png`;

export async function generateMetadata({ params }: LayoutProps<"/[lang]/guide">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getT(locale, "guide");
  return buildPageMetadata({
    locale,
    path: PATH,
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    openGraph: { images: [{ url: BANNER_URL, width: 1600, height: 500, alt: t("ogImageAlt") }] },
    twitter: { images: [BANNER_URL] },
  });
}

export default async function GuideLayout({ children, params }: LayoutProps<"/[lang]/guide">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "guide");
  const tc = getT(locale, "common");
  const url = localizedUrl(locale, PATH);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: t("metaTitle"),
      description: t("metaDescription"),
      inLanguage: LOCALE_META[locale].bcp47,
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: tc("home"), item: localizedUrl(locale, "/") },
        { "@type": "ListItem", position: 2, name: t("breadcrumbName"), item: url },
      ],
    },
  ];

  return (
    <I18nProvider messages={getMessages(locale, ["guide"])}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {children}
    </I18nProvider>
  );
}
