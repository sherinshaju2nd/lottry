import React from "react";
import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import SupportClient, { BUY_ME_A_COFFEE_URL } from "./SupportClient";

const PATH = "/support";

/** Search keywords (brand and product names, kept in English for every language). */
const SUPPORT_KEYWORDS = [
  "Support Kerala Lottery",
  "Buy Me a Coffee Sherin80",
  "Kerala Lottery Result Development Support",
  "Kerala Lottery App Support",
  "Kerala Lottery AI Scanner Support",
  "Donate Kerala Lottery Results",
];

/** English metadata exactly as before the language work (only hreflang is added). */
const EN_METADATA: Metadata = {
  title: "Support Kerala Lottery Development | Buy Me a Coffee",
  description:
    "Support the ongoing development of Kerala Lottery Results Today. Buy us a coffee to fuel 3:00 PM zero-lag live servers, AI Ticket Scanner OCR improvements, and keep the app 100% ad-free.",
  keywords: SUPPORT_KEYWORDS,
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Support Us | Buy Me a Coffee - Kerala Lottery Results",
    description:
      "Support our independent development to keep Kerala Lottery Results lightning-fast, 100% free, and ad-free.",
    url: `${SITE_URL}${PATH}`,
    siteName: "Kerala Lottery Result Today",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Support Us | Buy Me a Coffee - Kerala Lottery Results",
    description: "Fuel 3:00 PM zero-lag live draw servers and AI Ticket Scanner upgrades. Buy us a coffee!",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/support">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, PATH);
  const t = getT(locale, "support");
  return buildPageMetadata({
    locale,
    path: PATH,
    title: t("metaTitle"),
    description: t("metaDescription"),
    keywords: SUPPORT_KEYWORDS,
    robots: { index: false, follow: true },
  });
}

export default async function SupportPage({ params }: PageProps<"/[lang]/support">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "support");
  const isEnglish = locale === DEFAULT_LOCALE;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DonateAction",
    name: isEnglish ? "Support Kerala Lottery Results Development" : t("supportDevelopment"),
    description: isEnglish
      ? "Financial support to maintain live draw servers, AI OCR models, and ad-free utility services."
      : t("jsonLdDescription"),
    url: localizedUrl(locale, PATH),
    // English JSON-LD stays as it was before the language work (no inLanguage).
    ...(isEnglish ? {} : { inLanguage: LOCALE_META[locale].bcp47 }),
    recipient: {
      "@type": "Person",
      name: "Sherin",
      sameAs: BUY_ME_A_COFFEE_URL,
    },
  };

  return (
    <I18nProvider messages={getMessages(locale, ["support"])}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SupportClient />
    </I18nProvider>
  );
}
