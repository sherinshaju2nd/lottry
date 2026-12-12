import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { FAQ_PATH, getFaqItems } from "./faqData";

const BANNER_URL = `${SITE_URL}/website-banner-1600x500.png`;

/** English metadata exactly as before the language work (only hreflang is added). */
const EN_METADATA: Metadata = {
  title: { absolute: "Kerala Lottery FAQ: Result Time, Ticket Check, Claim & Tax" },
  description:
    "Find answers to frequently asked questions about Kerala Lottery draws, timings, ticket purchase rules, tax rates, prize claims, and result timings.",
  alternates: {
    canonical: `${SITE_URL}${FAQ_PATH}`,
  },
  openGraph: {
    title: "Kerala Lottery FAQ: Result Time, Ticket Check, Claim & Tax",
    description:
      "Find answers to frequently asked questions about Kerala Lottery draws, timings, ticket purchase rules, tax rates, and prize claims.",
    url: `${SITE_URL}${FAQ_PATH}`,
    siteName: "Kerala Lottery Result Today",
    images: [{ url: BANNER_URL, width: 1600, height: 500, alt: "Kerala Lottery FAQ Banner" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala Lottery Frequently Asked Questions FAQ",
    description:
      "Frequently asked questions about Kerala State Lotteries, draw timings, rules, prize claim procedures, and tax deductions.",
    images: [BANNER_URL],
  },
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]/faq">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, FAQ_PATH);
  const t = getT(locale, "faq");
  return buildPageMetadata({
    locale,
    path: FAQ_PATH,
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    openGraph: { images: [{ url: BANNER_URL, width: 1600, height: 500, alt: t("ogImageAlt") }] },
    twitter: { images: [BANNER_URL] },
  });
}

export default async function FAQLayout({ children, params }: LayoutProps<"/[lang]/faq">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "faq");
  const tc = getT(locale, "common");
  const url = localizedUrl(locale, FAQ_PATH);

  const mainEntity = getFaqItems(locale).map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  }));

  // English keeps its old bare FAQPage; the other languages get the localized page entity.
  const faqSchema =
    locale === DEFAULT_LOCALE
      ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity }
      : {
          "@context": "https://schema.org",
          "@type": "FAQPage",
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
          mainEntity,
        };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {children}
    </>
  );
}
