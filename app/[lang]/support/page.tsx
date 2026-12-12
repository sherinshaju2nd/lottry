import React from "react";
import { LOCALE_META } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { buildPageMetadata } from "@/lib/i18n/metadata";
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

export async function generateMetadata({ params }: PageProps<"/[lang]/support">) {
  const locale = await resolveLocale(params);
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DonateAction",
    name: t("supportDevelopment"),
    description: t("jsonLdDescription"),
    url: localizedUrl(locale, PATH),
    inLanguage: LOCALE_META[locale].bcp47,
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
