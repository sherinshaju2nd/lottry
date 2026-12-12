import type { Metadata } from "next";
import { getRelatedGuidesProps } from "@/lib/i18n/blog";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import {
  ALL_LOTTERIES,
  getLotteryCodeFromSlug,
  getLotterySlug,
  getLotteryLogo,
  resolveLotteryDisplayMeta,
} from "@/lib/supabase";
import { getCachedDrawHistory, getCachedLotteryByCode } from "@/lib/drawCache";
import { formatDrawDateDotted } from "@/lib/drawIndexing";
import { I18nProvider } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL, type Locale } from "@/lib/i18n/config";
import { getLocalizedLotteryEditorial } from "@/lib/i18n/editorial";
import { formatIsoDate } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { localizePath, localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import LotteryDetailsClient from "./LotteryDetailsClient";
import { localizeDrawDay, translatedOnly } from "./lotteryLocale";
import { localizeAmountUnits } from "@/lib/i18n/format";

// ISR: each lottery page is rendered on its first visit and then served from the cache.
// It is re-rendered only when a result changes (revalidatePath in lib/drawRevalidation.ts)
// or after 24 h. Without generateStaticParams, Next 16
// renders this route on EVERY request (that was 72% of all Supabase traffic).
export const revalidate = 86400;
export const dynamicParams = true;
export const generateStaticParams = async (): Promise<{ code: string }[]> => [];

// One cached read per render, shared by generateMetadata and the page.
const getHistory = cache(async (code: string) => (await getCachedDrawHistory(code)).data);
const getLotteryMeta = cache(getCachedLotteryByCode);

interface LotteryPageProps {
  params: Promise<{ lang: string; code: string }>;
}

const todayIst = (): string => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/**
 * Everything metadata, JSON-LD and the page share, in one language. Cached per render, so
 * generateMetadata and the page read Supabase and build the editorial only once.
 */
const getLotteryPageData = cache(async (locale: Locale, rawCode: string) => {
  const lotteryCode = getLotteryCodeFromSlug(rawCode);
  const lotterySlug = getLotterySlug(lotteryCode);
  const lotteryInfo = ALL_LOTTERIES.find((l) => l.code === lotteryCode);
  if (!lotteryInfo) return null;

  const [drawHistory, dbMeta] = await Promise.all([getHistory(lotteryCode), getLotteryMeta(lotteryCode)]);
  const tc = getT(locale, "common");
  const t = getT(locale, "lottery");
  const amountWords = { crore: tc("crore"), lakh: tc("lakh") };
  const { jackpot: catalogJackpot, ticketPrice: catalogTicketPrice } = resolveLotteryDisplayMeta(lotteryCode);

  const latestDraw = drawHistory?.[0] ?? null;
  const latestFirstAmount = latestDraw?.prizes?.amounts?.["1st"];
  // The page prefers the latest draw's own 1st prize; metadata keeps the configured jackpot.
  const pageJackpot =
    dbMeta?.jackpot?.trim() || (latestFirstAmount ? `₹${latestFirstAmount}` : undefined) || catalogJackpot;
  const metaJackpot = dbMeta?.jackpot?.trim() || catalogJackpot;
  const ticketPrice = dbMeta?.ticket_price?.trim() || catalogTicketPrice;
  const drawTime = dbMeta?.draw_time || (lotteryInfo.is_bumper ? "2:00 PM" : "3:00 PM");

  const editorialArgs = [
    lotteryCode,
    lotteryInfo.name,
    lotteryInfo.nameMl,
    lotteryInfo.day,
    pageJackpot,
    ticketPrice,
  ] as const;
  const editorial = getLocalizedLotteryEditorial(locale, ...editorialArgs);
  // English copy, to tell translated editorial strings from not-yet-translated ones.
  const englishEditorial = locale === DEFAULT_LOCALE ? editorial : getLocalizedLotteryEditorial(DEFAULT_LOCALE, ...editorialArgs);

  const isConfirmedUpcoming = Boolean(dbMeta?.draw_date && dbMeta.draw_date >= todayIst());
  const targetDate = isConfirmedUpcoming ? dbMeta?.draw_date : latestDraw?.draw_date || dbMeta?.draw_date;

  return {
    t,
    tc,
    lotteryCode,
    lotterySlug,
    lotteryInfo,
    drawHistory,
    dbMeta,
    latestDraw,
    editorial,
    englishEditorial,
    isConfirmedUpcoming,
    targetDate,
    drawTime,
    ticketPrice: localizeAmountUnits(locale, ticketPrice, amountWords),
    pageJackpot: localizeAmountUnits(locale, pageJackpot, amountWords),
    metaJackpot: localizeAmountUnits(locale, metaJackpot, amountWords),
    name: getLotteryName(locale, lotteryCode, lotteryInfo.name),
    day: localizeDrawDay(locale, lotteryInfo.day, t("bumperDay")),
    formattedDate: targetDate ? formatIsoDate(locale, targetDate) : "",
    pagePath: `/${lotterySlug}`,
  };
});

export const generateMetadata = async ({ params }: LotteryPageProps): Promise<Metadata> => {
  const locale = await resolveLocale(params);
  const { code: rawCode } = await params;
  const data = await getLotteryPageData(locale, rawCode);

  if (!data) {
    const t = getT(locale, "lottery");
    return {
      title: { absolute: t("notFoundTitle") },
      description: t("notFoundDescription"),
      robots: { index: false, follow: false },
    };
  }

  const {
    t,
    lotteryCode,
    lotteryInfo,
    dbMeta,
    latestDraw,
    editorial,
    englishEditorial,
    isConfirmedUpcoming,
    targetDate,
    drawTime,
    ticketPrice,
    metaJackpot: jackpot,
    name,
    day,
    formattedDate,
    pagePath,
  } = data;

  const absoluteLogoUrl = `${SITE_URL}${getLotteryLogo(lotteryCode) || "/logo-round-512.png"}`;
  const ogImageUrl = `${SITE_URL}/og-image.png`;

  // Title: name + "Result Today" + draw code + dotted date ("Bhagyathara Lottery Result Today BT-83
  // (07.12.2026)"), which is how people search ("BT-83 result", "result 07.12.2026"). Before a
  // bumper draw the title announces the draw date instead of claiming a result "today".
  const isUpcomingBumper = Boolean(lotteryInfo.is_bumper && isConfirmedUpcoming && latestDraw?.draw_date !== dbMeta?.draw_date);
  const drawCode = isUpcomingBumper ? "" : latestDraw?.draw_code?.trim() || lotteryInfo.code;
  const dottedDate = targetDate ? formatDrawDateDotted(targetDate) : "";
  const latestTicket = isUpcomingBumper ? "" : latestDraw?.first?.ticket?.trim() ?? "";

  // Per-lottery search-targeted copy (editorial.seo) wins while a bumper draw is upcoming,
  // once it exists in this language.
  const seoField = <K extends "upcomingTitle" | "upcomingDescription" | "keywords">(key: K) =>
    translatedOnly(locale, editorial.seo?.[key], englishEditorial.seo?.[key]);
  const fillDate = (template?: string) => template?.replaceAll("{date}", formattedDate);
  const upcomingTitle = fillDate(seoField("upcomingTitle"));
  const upcomingDescription = fillDate(seoField("upcomingDescription"));

  const resultTitle = dottedDate ? t("metaTitle", { name, drawCode, date: dottedDate }) : "";
  const title = isUpcomingBumper
    ? upcomingTitle ?? t("metaTitleUpcoming", { name, date: dottedDate, jackpot, price: ticketPrice })
    : dottedDate
      ? latestTicket
        ? t("metaTitleFirstPrize", { title: resultTitle, ticket: latestTicket })
        : resultTitle
      : t("metaTitleNoDate", { name, code: lotteryInfo.code });

  const schedule = lotteryInfo.is_bumper
    ? isConfirmedUpcoming && formattedDate
      ? t("scheduleBumperOn", { date: formattedDate, time: drawTime })
      : t("scheduleBumper", { time: drawTime })
    : t("scheduleWeekly", { day, time: drawTime });
  const descriptionVars = { name, nameMl: editorial.nameMl, jackpot, price: ticketPrice, schedule };
  const description = isUpcomingBumper
    ? upcomingDescription ?? t("metaDescriptionUpcoming", { ...descriptionVars, date: formattedDate, time: drawTime })
    : dottedDate
      ? t("metaDescription", { ...descriptionVars, drawCode, date: dottedDate })
      : t("metaDescriptionNoDate", descriptionVars);

  const englishKeywords = [
    `${lotteryInfo.name} Lottery Result Today`,
    `${lotteryInfo.name} Kerala Lottery Result`,
    `${lotteryInfo.name} ${lotteryInfo.code} result`,
    `${lotteryInfo.code} lottery result`,
    `${editorial.nameMl} ലോട്ടറി ഫലം`,
    `${editorial.nameMl} ഇന്നത്തെ റിസൾട്ട്`,
    `${editorial.hindiName || `${lotteryInfo.name} लॉटरी`}`,
    `${editorial.teluguName || `${lotteryInfo.name} లాటరీ`}`,
    `${editorial.kannadaName || `${lotteryInfo.name} ಲಾಟರಿ`}`,
    `${lotteryInfo.name} ticket price`,
    `${lotteryInfo.name} 1st prize ${jackpot}`,
    `${lotteryInfo.name} winning numbers`,
    `${lotteryInfo.name} previous results`,
    `Kerala state lotteries results`,
    `Gorky Bhavan Thiruvananthapuram draw`,
    `Kerala lottery live draw today 3pm`,
  ];
  const localizedKeywords = [
    t("keywordResultToday", { name }),
    t("keywordCodeResult", { name, code: lotteryInfo.code }),
    `${lotteryInfo.name} Lottery Result Today`,
    `${lotteryInfo.code} lottery result`,
    t("keywordTicketPrice", { name }),
    t("keywordWinningNumbers", { name }),
    t("keywordPreviousResults", { name }),
    t("keywordKeralaResult"),
  ];
  const keywords =
    seoField("keywords") ?? (locale === DEFAULT_LOCALE ? englishKeywords : localizedKeywords);

  const images = [
    {
      url: ogImageUrl,
      width: 1200,
      height: 630,
      alt: t("ogImageAlt", { name, code: lotteryInfo.code }),
      type: "image/png",
    },
    {
      url: absoluteLogoUrl,
      width: 800,
      height: 800,
      alt: t("logoAlt", { name, day }),
      type: "image/jpeg",
    },
  ];
  const twitterImages = [ogImageUrl, absoluteLogoUrl];

  // English keeps the metadata object the page had before the language work; only hreflang is added.
  if (locale === DEFAULT_LOCALE) {
    const canonical = localizedUrl(locale, pagePath);
    return withLanguageAlternates(
      {
        title: { absolute: title }, // already contains "Kerala"; the "| Kerala Lottery" suffix pushed it past 85 chars
        description,
        keywords,
        alternates: { canonical },
        openGraph: {
          title,
          description,
          url: canonical,
          siteName: "Kerala Lottery Results Today",
          locale: "en_IN",
          type: "website",
          images,
        },
        twitter: { card: "summary_large_image", title, description, images: twitterImages },
      },
      pagePath,
    );
  }

  return buildPageMetadata({
    locale,
    path: pagePath,
    title: { absolute: title },
    description,
    keywords,
    openGraph: { images },
    twitter: { images: twitterImages },
  });
};

const LotteryDetailsPage = async ({ params }: LotteryPageProps) => {
  // Taken before the draws are read, so the client can tell if a later fetch is newer.
  const initialGeneratedAt = new Date().toISOString();
  const locale = await resolveLocale(params);
  const { code: rawCode } = await params;
  const data = await getLotteryPageData(locale, rawCode);

  if (!data) {
    notFound();
  }

  const {
    t,
    tc,
    lotteryCode,
    lotterySlug,
    lotteryInfo,
    drawHistory,
    dbMeta,
    editorial,
    englishEditorial,
    drawTime,
    ticketPrice,
    pageJackpot: jackpot,
    name,
    day,
    formattedDate,
    pagePath,
  } = data;

  // Enforce canonical slug URL (e.g. /BT or /bt -> /bhagyathara), keeping the language.
  if (rawCode !== lotterySlug) {
    permanentRedirect(localizePath(locale, pagePath));
  }

  const pageUrl = localizedUrl(locale, pagePath);
  // English JSON-LD stays as it was before the language work: no @id, no inLanguage.
  const isEnglish = locale === DEFAULT_LOCALE;
  const inLanguage = isEnglish ? {} : { inLanguage: LOCALE_META[locale].bcp47 };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: tc("home"), item: localizedUrl(locale, "/") },
      { "@type": "ListItem", position: 2, name: t("breadcrumbLottery", { name }), item: pageUrl },
    ],
  };

  // No Product/Offer/AggregateRating schema: this site does not sell tickets and has no
  // first-party reviews — fabricated ratings violate Google's structured-data & AdSense policies.
  const schemaVars = { name, nameMl: lotteryInfo.nameMl, day, time: drawTime, jackpot, price: ticketPrice };
  const schemeSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    ...(!isEnglish && { "@id": `${pageUrl}#webpage` }),
    name: t("schemaName", { name, code: lotteryInfo.code }),
    description: lotteryInfo.is_bumper ? t("schemaDescriptionBumper", schemaVars) : t("schemaDescriptionWeekly", schemaVars),
    url: pageUrl,
    ...inLanguage,
    image: `${SITE_URL}${getLotteryLogo(lotteryCode) || "/logo-round-512.png"}`,
    // Points crawlers at the next bumper in the season, matching the visible "Next Bumper" section.
    ...(editorial.nextBumper && {
      relatedLink: localizedUrl(locale, `/${getLotterySlug(editorial.nextBumper.code)}`),
    }),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...inLanguage,
    mainEntity: editorial.faqItems.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <I18nProvider messages={getMessages(locale, ["lottery"])}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, schemeSchema, faqSchema]),
        }}
      />
      <LotteryDetailsClient
        lotteryInfo={lotteryInfo}
        lotteryCode={lotteryCode}
        lotterySlug={lotterySlug}
        initialDraws={drawHistory}
        initialGeneratedAt={initialGeneratedAt}
        initialLotteryMeta={dbMeta}
        editorial={editorial}
        h1Pattern={translatedOnly(locale, editorial.h1Pattern, englishEditorial.h1Pattern)}
        latestFormattedDate={formattedDate}
        relatedGuides={getRelatedGuidesProps(locale, lotteryCode, lotteryInfo.name)}
      />
    </I18nProvider>
  );
};

export default LotteryDetailsPage;
