import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { getMessages, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import SupportClient, { BUY_ME_A_COFFEE_URL } from "./SupportClient";

const PATH = "/support";

/** Search keywords (brand and product names). */
const SUPPORT_KEYWORDS = [
  "Support Kerala Lottery",
  "Buy Me a Coffee Sherin80",
  "Kerala Lottery Result Development Support",
  "Kerala Lottery App Support",
  "Kerala Lottery AI Scanner Support",
  "Donate Kerala Lottery Results",
];

/** Page metadata. */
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

export async function generateMetadata(): Promise<Metadata> {
  return EN_METADATA;
}

export default async function SupportPage({ params }: PageProps<"/[lang]/support">) {
  const locale = await resolveLocale(params);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DonateAction",
    name: "Support Kerala Lottery Results Development",
    description: "Financial support to maintain live draw servers, AI OCR models, and ad-free utility services.",
    url: localizedUrl(locale, PATH),
    ...({}),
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
