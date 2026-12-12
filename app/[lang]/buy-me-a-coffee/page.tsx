import React from "react";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import SupportClient from "../support/SupportClient";

/** /buy-me-a-coffee 308-redirects to /support; if it is ever rendered, /support is canonical. */
export async function generateMetadata({ params }: PageProps<"/[lang]/buy-me-a-coffee">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "support");
  return buildPageMetadata({
    locale,
    path: "/support",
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
