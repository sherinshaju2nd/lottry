import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/i18n/config";
import { getMessages, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import SupportClient from "../support/SupportClient";

const CANONICAL_PATH = "/support";

/** Page metadata. */
const EN_METADATA: Metadata = {
  title: "Buy Me a Coffee | Support Kerala Lottery Development",
  description:
    "Buy us a coffee to support the ongoing development of Kerala Lottery Results Today. Help fuel 3:00 PM zero-lag live servers, AI Ticket Scanner OCR improvements, and keep the app 100% ad-free.",
  alternates: {
    canonical: `${SITE_URL}${CANONICAL_PATH}`,
  },
};

/** /buy-me-a-coffee 308-redirects to /support; if it is ever rendered, /support is canonical. */
export async function generateMetadata(): Promise<Metadata> {
  return EN_METADATA;
}

export default async function BuyMeACoffeePage({ params }: PageProps<"/[lang]/buy-me-a-coffee">) {
  const locale = await resolveLocale(params);
  return (
    <I18nProvider messages={getMessages(locale, ["support"])}>
      <SupportClient />
    </I18nProvider>
  );
}
