import type { Metadata } from "next";
import { I18nProvider } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";

const PATH = "/guide";
const BANNER_URL = `${SITE_URL}/website-banner-1600x500.png`;

/** English metadata exactly as before the language work (only hreflang is added). */
const EN_METADATA: Metadata = {
  title: { absolute: "Kerala Lottery Prize Structure: 1st to 9th Prizes, Rules & Tax" },
  description:
    "Kerala lottery prize structure explained: 1st prize jackpot to 9th prize and consolation for weekly and bumper draws, plus draw rules and tax deductions.",
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    title: "Kerala Lottery Prize Structure: 1st to 9th Prizes, Rules & Tax",
    description:
      "Comprehensive guide to Kerala State Lotteries. Learn about daily draw schedules, bumper lotteries, prize structures, and rules.",
    url: `${SITE_URL}${PATH}`,
    siteName: "Kerala Lottery Result Today",
    images: [{ url: BANNER_URL, width: 1600, height: 500, alt: "Kerala Lottery Complete Guide Banner" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala Lottery Guide, Rules, Schedule & Tax Info",
    description: "Complete guide to Kerala State Lotteries: draw schedules, ticket rules, prize claims, and tax rates.",
    images: [BANNER_URL],
  },
};

/** English JSON-LD exactly as before: a bare BreadcrumbList. */
const EN_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Complete Lottery Guide", item: `${SITE_URL}${PATH}` },
  ],
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]/guide">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, PATH);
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

  const schema =
    locale === DEFAULT_LOCALE
      ? EN_SCHEMA
      : [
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
