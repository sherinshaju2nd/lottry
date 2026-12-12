import React from "react";
import type { Metadata } from "next";
import { DEFAULT_LOCALE, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import SupportClient from "../support/SupportClient";

const CANONICAL_PATH = "/support";

/** English metadata exactly as before the language work (only hreflang is added). */
const EN_METADATA: Metadata = {
  title: "Buy Me a Coffee | Support Kerala Lottery Development",
  description:
    "Buy us a coffee to support the ongoing development of Kerala Lottery Results Today. Help fuel 3:00 PM zero-lag live servers, AI Ticket Scanner OCR improvements, and keep the app 100% ad-free.",
  alternates: {
    canonical: `${SITE_URL}${CANONICAL_PATH}`,
  },
};

/** /buy-me-a-coffee 308-redirects to /support; if it is ever rendered, /support is canonical. */
export async function generateMetadata({ params }: PageProps<"/[lang]/buy-me-a-coffee">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, CANONICAL_PATH);
  const t = getT(locale, "support");
  return buildPageMetadata({
    locale,
    path: CANONICAL_PATH,
    title: t("bmcMetaTitle"),
    description: t("bmcMetaDescription"),
  });
}

export default async function BuyMeACoffeePage({ params }: PageProps<"/[lang]/buy-me-a-coffee">) {
  const locale = await resolveLocale(params);
  return (
    <I18nProvider messages={getMessages(locale, ["support"])}>
      <SupportClient />
    </I18nProvider>
  );
}
