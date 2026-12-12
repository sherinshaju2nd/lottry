import type { Metadata } from "next";
import { I18nProvider } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { APP_FAQS } from "./faqs";

const PATH = "/kerala-lottery-app";
const BANNER = "/website-banner-1600x500.png";
const APP_NAME = "Kerala Lottery Result Today App";
const APP_PLATFORM = {
  operatingSystem: "Android, iOS, Windows",
  applicationCategory: "EntertainmentApplication",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
} as const;

/** English metadata exactly as before the language work (only hreflang is added). */
const EN_METADATA: Metadata = {
  title: "Download Kerala Lottery Results App - Android, iPhone & Windows PC",
  description:
    "Download the Kerala Lottery Results Today app. Get real-time 3 PM live draw results, instant ticket barcode scanner, Result PDF downloads, and winning number alerts.",
  keywords: [
    "kerala lottery app download",
    "kerala lottery results app",
    "kerala lottery result today app",
    "download kerala lottery app",
    "kerala lottery ticket scanner app",
    "live kerala lottery draw app",
    "play store kerala lottery results",
    "kerala lottery app apk",
    "kerala lottery winning number checker",
    "kerala lottery app for iphone",
    "kerala lottery app for windows",
  ],
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    title: "Download Kerala Lottery Results Today App - Android, iPhone & Windows",
    description:
      "Get real-time 3:00 PM Kerala lottery results, ticket scanner, and Result PDF downloads directly on your smartphone & PC.",
    url: `${SITE_URL}${PATH}`,
    siteName: "Kerala Lottery Result Today",
    images: [
      { url: "/og-image.png", width: 1024, height: 1024, alt: "Kerala Lottery Results Today Mobile App" },
      { url: BANNER, width: 1600, height: 500, alt: "Kerala Lottery Results App Banner" },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Download Kerala Lottery Results Today App",
    description:
      "Get instant 3 PM live draw results, ticket barcode checker scanner, and Result PDF on Android, iPhone & Windows.",
    images: [BANNER],
  },
};

/** English JSON-LD exactly as before: BreadcrumbList + a bare SoftwareApplication. */
const EN_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Kerala Lottery App", item: `${SITE_URL}${PATH}` },
    ],
  },
  { "@context": "https://schema.org", "@type": "SoftwareApplication", name: APP_NAME, ...APP_PLATFORM },
];

export async function generateMetadata({ params }: LayoutProps<"/[lang]/kerala-lottery-app">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, PATH);
  const t = getT(locale, "appPage");
  return buildPageMetadata({
    locale,
    path: PATH,
    title: t("metaTitle"),
    description: t("metaDescription"),
    keywords: t("metaKeywords")
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean),
    openGraph: {
      images: [
        { url: "/og-image.png", width: 1024, height: 1024, alt: t("ogImageAlt") },
        { url: BANNER, width: 1600, height: 500, alt: t("ogBannerAlt") },
      ],
    },
    twitter: { images: [BANNER] },
  });
}

export default async function KeralaLotteryAppLayout({ children, params }: LayoutProps<"/[lang]/kerala-lottery-app">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "appPage");
  const tc = getT(locale, "common");
  const url = localizedUrl(locale, PATH);
  const inLanguage = LOCALE_META[locale].bcp47;

  const schema =
    locale === DEFAULT_LOCALE
      ? EN_SCHEMA
      : [
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: tc("home"), item: localizedUrl(locale, "/") },
              { "@type": "ListItem", position: 2, name: t("breadcrumbName"), item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "@id": `${url}#app`,
            name: APP_NAME,
            description: t("metaDescription"),
            url,
            inLanguage,
            ...APP_PLATFORM,
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            url,
            inLanguage,
            mainEntity: APP_FAQS.map(({ question, answer }) => ({
              "@type": "Question",
              name: t(question),
              acceptedAnswer: { "@type": "Answer", text: t(answer, { button: t("winInstallButton") }) },
            })),
          },
        ];

  return (
    <I18nProvider messages={getMessages(locale, ["appPage"])}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {children}
    </I18nProvider>
  );
}
