import type { Metadata } from "next";
import { I18nProvider } from "@/lib/i18n/client";
import { LOCALE_META } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { APP_FAQS } from "./faqs";

const PATH = "/kerala-lottery-app";
const BANNER = "/website-banner-1600x500.png";

export async function generateMetadata({ params }: LayoutProps<"/[lang]/kerala-lottery-app">): Promise<Metadata> {
  const locale = await resolveLocale(params);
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

  const schema = [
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
      name: "Kerala Lottery Result Today App",
      description: t("metaDescription"),
      url,
      inLanguage,
      operatingSystem: "Android, iOS, Windows",
      applicationCategory: "EntertainmentApplication",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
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
