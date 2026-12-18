import type { Metadata } from "next";
import { SITE_URL } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";

const ANALYTICS_PATH = "/analytics";

/** Page metadata. */
const EN_METADATA: Metadata = {
  title: "Kerala Lottery Statistics & Analytics | Hot Cold Numbers & District Trends",
  description:
    "Explore Kerala Lottery number trends, most frequent 4-digit and 2-digit combinations, single-digit distributions, and Kerala 14-district 1st prize winner leaderboards.",
  keywords: [
    "Kerala lottery statistics",
    "Kerala lottery trends",
    "Kerala lottery hot numbers",
    "Kerala lottery cold numbers",
    "Kerala lottery district winners",
    "Kerala lottery frequency chart",
    "ലോട്ടറി സ്റ്റാറ്റിസ്റ്റിക്സ്",
    "കേരള ലോട്ടറി ട്രെൻഡ്സ്",
  ],
  openGraph: {
    title: "Kerala Lottery Statistics & Analytics | Hot Numbers & District Trends",
    description: "Deep data analytics and frequency patterns across Kerala State Lottery official draws.",
    url: `${SITE_URL}${ANALYTICS_PATH}`,
    siteName: "Kerala Lottery Results Today",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: `${SITE_URL}${ANALYTICS_PATH}`,
  },
  robots: { index: false, follow: true },
};

export async function generateMetadata(): Promise<Metadata> {
  return EN_METADATA;
}

export default async function AnalyticsLayout({ children, params }: LayoutProps<"/[lang]/analytics">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "analytics");
  const tc = getT(locale, "common");

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    ...({}),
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
