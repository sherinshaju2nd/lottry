import type { Metadata } from "next";
import { LOCALE_META } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";

const ANALYTICS_PATH = "/analytics";

export async function generateMetadata({ params }: LayoutProps<"/[lang]/analytics">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getT(locale, "analytics");
  return buildPageMetadata({
    locale,
    path: ANALYTICS_PATH,
    title: t("metaTitle"),
    description: t("metaDescription"),
    // The body is translated in every language (lib/i18n/routes still lists the path).
    translated: true,
    // Kept out of the index in every language: AI "number picks" imply lottery outcomes can be
    // predicted, which contradicts /disclaimer and is a misleading-claims risk for AdSense review.
    robots: { index: false, follow: true },
  });
}

export default async function AnalyticsLayout({ children, params }: LayoutProps<"/[lang]/analytics">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "analytics");
  const tc = getT(locale, "common");

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    inLanguage: LOCALE_META[locale].bcp47,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: tc("home"), item: localizedUrl(locale, "/") },
      { "@type": "ListItem", position: 2, name: t("breadcrumb"), item: localizedUrl(locale, ANALYTICS_PATH) },
    ],
  };

  return (
    <I18nProvider messages={getMessages(locale, ["analytics", "chart"])}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </I18nProvider>
  );
}
