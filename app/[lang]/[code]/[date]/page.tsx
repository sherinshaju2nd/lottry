import type { Metadata } from "next";
import { AdContainer, DisplayAd, MultiplexAd } from "@/components/ads/Ads";
import { getRelatedGuidesProps } from "@/lib/i18n/blog";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ALL_LOTTERIES,
  getLotteryCodeFromSlug,
  getLotterySlug,
  getLotteryLogo,
  getLotteryShareImage,
  getLotteryLogoAlt,
  resolveLotteryDisplayMeta,
  type StructuredDrawResult,
} from "@/lib/supabase";
import {
  getCachedDrawDates,
  getCachedDrawStatus,
  getCachedDrawSummariesForLottery,
  getCachedLotteryByCode,
  getCachedPostponement,
  getCachedRecentDraws,
  getCachedSingleDraw,
} from "@/lib/drawCache";
import DedicatedLotteryDateClient from "./DedicatedLotteryDateClient";
import DrawInsightsSection from "@/components/DrawInsightsSection";
import { cache } from "react";
import { formatDrawDateDotted, getExpectedDrawCode, isIndexableDrawPage } from "@/lib/drawIndexing";
import { I18nProvider } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL, type Locale } from "@/lib/i18n/config";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { localizePath, localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale, type Translator } from "@/lib/i18n/server";
import { altLotteryName, localizeClockTime, localizeDay } from "./drawI18n";
import { localizeAmountUnits as localizeAmount } from "@/lib/i18n/format";

// Shared between generateMetadata and the page; all reads go through the change-driven cache.
const getDrawResultCached = cache(async (code: string, date: string) => (await getCachedSingleDraw(code, date)).data);
const getPostponementCached = cache(getCachedPostponement);
const getLotteryMeta = cache(getCachedLotteryByCode);

// ISR: rendered on first visit, then served from the cache until the result changes
// (revalidatePath on sync) or after 24 h, which keeps date-based
// robots rules (60-day noindex, today/upcoming) current. generateStaticParams is what turns ISR
// on for this dynamic route in Next 16; without it every request was rendered from scratch.
export const revalidate = 86400;
export const dynamicParams = true;
export const generateStaticParams = async (): Promise<{ code: string; date: string }[]> => [];

const OFFICIAL_RESULTS_URL = "https://statelottery.kerala.gov.in/index.php/lottery-result-view";

const isKnown = (value?: string | null): value is string =>
  Boolean(value?.trim()) && !/^(n\/a|nan|na|-|null|pending)$/i.test(value?.trim() ?? "");

interface DrawPageProps {
  params: Promise<{ lang: string; code: string; date: string }>;
}

type LotteryInfo = (typeof ALL_LOTTERIES)[number];

/** Route params → locale, lottery and date (shared by generateMetadata and the page). */
const resolveDrawParams = async (params: DrawPageProps["params"]) => {
  const { lang, code: rawCode, date } = await params;
  const locale = await resolveLocale({ lang });
  const lotteryCode = getLotteryCodeFromSlug(rawCode);
  return {
    locale,
    rawCode,
    lotteryCode,
    lotterySlug: getLotterySlug(lotteryCode),
    dateParam: decodeURIComponent(date),
    lotteryInfo: ALL_LOTTERIES.find((l) => l.code === lotteryCode),
  };
};

/** Lottery name in the page language (English keeps the catalog name). */
const localLotteryName = (locale: Locale, lotteryInfo: LotteryInfo): string =>
  locale === DEFAULT_LOCALE ? lotteryInfo.name : getLotteryName(locale, lotteryInfo.code, lotteryInfo.name);

const amountWords = (tc: Translator<"common">) => ({ crore: tc("crore"), lakh: tc("lakh") });

/**
 * Server-rendered winner facts and the official source for this draw: the details that make a
 * dated result page more than a copy of the prize list (and that crawlers see without JS).
 */
const WinnerDetails = ({ draw, lotteryName, t }: { draw: StructuredDrawResult; lotteryName: string; t: Translator<"draw"> }) => {
  const { ticket, location, agent, agency_no: agencyNo } = draw.first ?? {};
  const hasTicket = isKnown(ticket);
  // getT leaves {link} in place when no vars are given, so the link can sit inside the sentence.
  const [verifyBefore = "", verifyAfter = ""] = t("verifyText").split("{link}");
  return (
    <section
      aria-labelledby="winner-details-heading"
      style={{ maxWidth: 896, margin: "0 auto 32px", padding: "0 16px", color: "#1E293B", lineHeight: 1.6 }}
    >
      <h2 id="winner-details-heading" style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0F172A", margin: "0 0 8px" }}>
        {t("winnerHeading", { name: lotteryName, code: draw.draw_code })}
      </h2>
      <ul style={{ margin: "0 0 8px", paddingLeft: 20 }}>
        <li>{t("winnerTicket", { ticket: hasTicket ? ticket : t("notPublishedYet") })}</li>
        {isKnown(location) && <li>{t("soldAt", { location })}</li>}
        {isKnown(agent) && (
          <li>
            {t("agentLine", { agent })}
            {isKnown(agencyNo) ? t("agencyNo", { no: agencyNo }) : ""}
          </li>
        )}
      </ul>
      <p style={{ margin: 0 }}>
        {verifyBefore}
        <a href={OFFICIAL_RESULTS_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#0B3C5D", fontWeight: 700 }}>
          {t("verifyLink")}
        </a>
        {verifyAfter}
      </p>
    </section>
  );
};

export async function generateMetadata({ params }: DrawPageProps): Promise<Metadata> {
  const { locale, lotteryCode, lotterySlug, dateParam, lotteryInfo } = await resolveDrawParams(params);
  const t = getT(locale, "draw");
  const tc = getT(locale, "common");

  if (!lotteryInfo) {
    // English: the old page title, which no route template suffixed.
    return {
      title: locale === DEFAULT_LOCALE ? { absolute: t("metaNotFoundTitle") } : t("metaNotFoundTitle"),
      description: t("metaNotFoundDescription"),
      robots: { index: false, follow: false },
    };
  }

  const [dbMeta, drawResult, postponement] = await Promise.all([
    getLotteryMeta(lotteryCode),
    getDrawResultCached(lotteryCode, dateParam),
    getPostponementCached(dateParam, lotteryCode),
  ]);

  // Same index window for every language: old weekly draws, empty past dates and random
  // future dates → noindex, follow.
  const indexable = isIndexableDrawPage({
    announcedDrawDate: lotteryInfo.is_bumper ? dbMeta?.draw_date : null,
    date: dateParam,
    weeklyDay: lotteryInfo.is_bumper ? undefined : lotteryInfo.day,
    hasResult: drawResult !== null,
    isPostponed: postponement !== null,
    isBumper: Boolean(lotteryInfo.is_bumper),
  });

  const name = localLotteryName(locale, lotteryInfo);
  const alt = altLotteryName(locale, lotteryInfo.name, lotteryInfo.nameMl);
  const words = amountWords(tc);
  const jackpot = localizeAmount(locale, dbMeta?.jackpot?.trim() || resolveLotteryDisplayMeta(lotteryCode).jackpot, words);
  const ticketPrice = dbMeta?.ticket_price?.trim() || resolveLotteryDisplayMeta(lotteryCode).ticketPrice;
  // 1200×630 lottery card: WhatsApp/Facebook show it as a large preview (the square logo was cropped).
  const shareImage = getLotteryShareImage(lotteryCode);
  // Dotted date + draw code, as searched: "kerala lottery result 05.12.2026", "KR-778 result".
  const dottedDate = /^\d{4}-\d{2}-\d{2}$/.test(dateParam) ? formatDrawDateDotted(dateParam) : dateParam;
  // No result yet (today / upcoming weekly draw): last draw code + 1, e.g. KR-779.
  const previousDraws =
    drawResult || lotteryInfo.is_bumper ? [] : (await getCachedDrawSummariesForLottery(lotteryCode, 3)).data;
  const drawCode =
    drawResult?.draw_code?.trim() || getExpectedDrawCode(lotteryCode, dateParam, previousDraws, lotteryInfo.day) || "";
  // A bare internal code ("XN", "KR") is not a draw number, so it stays out of the title.
  const lottery = drawCode ? `${name} ${drawCode}` : name;
  const firstTicket = drawResult?.first?.ticket?.trim();
  const titleVars = { lottery, date: dottedDate, jackpot, ticket: firstTicket };
  const title = lotteryInfo.is_bumper
    ? t("metaTitleBumper", titleVars)
    : t(firstTicket ? "metaTitleWinner" : "metaTitlePending", titleVars);
  const description = t(firstTicket ? "metaDescWinner" : "metaDescPending", {
    lottery,
    altName: alt.text,
    date: dottedDate,
    jackpot,
    ticket: firstTicket,
    price: ticketPrice,
  });

  const isBumper = Boolean(lotteryInfo.is_bumper || lotteryCode.startsWith("Bumper"));
  const drawTimeLabel = isBumper ? "2pm" : "3pm";
  const englishName = lotteryInfo.name;

  // Native search phrases first on translated pages; the English ones stay (people type both).
  const localizedKeywords =
    locale === DEFAULT_LOCALE
      ? []
      : [
          `${name} ${tc("result")} ${dottedDate}`,
          `${name} ${tc("result")} ${dateParam}`,
          `${tc("keralaLotteryResult")} ${dottedDate}`,
          `${tc("keralaLotteryResult")} ${tc("today")}`,
          ...(drawCode ? [`${drawCode} ${tc("result")}`] : []),
        ];

  const keywords = [
    ...localizedKeywords,
    // 1. Core Brand & Date Queries
    `${englishName} result ${dateParam}`,
    `${englishName} lottery result today`,
    `Kerala lottery result ${dateParam}`,
    `Kerala lottery ${drawTimeLabel} result ${dateParam}`,
    `Kerala lottery result today live`,
    `${lotteryInfo.code} lottery result ${dateParam}`,

    // 2. High-Intent Winning Numbers & Prize Queries
    `${englishName} winning numbers`,
    `${englishName} 1st prize ${jackpot}`,
    `${englishName} prize chart`,
    `Kerala lottery ticket search ${dateParam}`,
    `Verify kerala lottery ticket online`,

    // 3. Result PDF & Verification Queries
    `Kerala government gazette lottery result ${dateParam}`,
    `${englishName.toLowerCase()} result pdf download`,
    `Official kerala lottery result pdf ${dateParam}`,
    `statelottery.kerala.gov.in result`,

    // 4. Malayalam Search Queries (High Volume in Kerala)
    `${lotteryInfo.nameMl} ഫലം ${dateParam}`,
    `കേരള ലോട്ടറി റിസൾട്ട് ഇന്ന്`,
    `${lotteryInfo.nameMl} ലോട്ടറി നറുക്കെടുപ്പ്`,
    `${lotteryInfo.nameMl} ഇന്നത്തെ റിസൾട്ട്`,

    // 5. Bumper-Specific Queries
    ...(isBumper
      ? [
          `${englishName} live draw`,
          `Kerala bumper lottery result ${dateParam}`,
          `Kerala bumper winning numbers`,
          `${englishName} prize structure`,
          `${englishName} ticket price ${ticketPrice}`,
          `Kerala state bumper draw 2pm`,
        ]
      : [`Weekly kerala lottery ${englishName}`, `${englishName} live draw 3pm`]),
  ];

  const path = `/${lotterySlug}/${dateParam}`;

  // English keeps the metadata it had before the language work (only hreflang is added). Its old
  // route layout set a plain-string title, so the root " | Kerala Lottery" template never applied.
  if (locale === DEFAULT_LOCALE) {
    const url = localizedUrl(locale, path);
    return withLanguageAlternates(
      {
        title: { absolute: title },
        description,
        keywords,
        ...(!indexable && { robots: { index: false, follow: true } }),
        alternates: { canonical: url },
        openGraph: {
          title,
          description,
          url,
          siteName: tc("siteName"),
          images: [{ url: shareImage, width: 1200, height: 630, alt: getLotteryLogoAlt(lotteryInfo.name, lotteryInfo.day) }],
          type: "article",
        },
        twitter: { card: "summary_large_image", title, description, images: [shareImage] },
      },
      path,
    );
  }

  return buildPageMetadata({
    locale,
    path,
    // The title already names the site's subject (Kerala lottery); the suffix only pushed it past ~60 chars.
    title: { absolute: title },
    description,
    keywords,
    robots: indexable ? undefined : { index: false, follow: true },
    openGraph: {
      siteName: tc("siteName"),
      images: [
        {
          url: shareImage,
          width: 1200,
          height: 630,
          alt: t("logoAlt", { name, day: localizeDay(locale, lotteryInfo.day, tc("bumper")) }),
        },
      ],
      type: "article",
    },
    twitter: { images: [shareImage] },
  });
}

export default async function DedicatedLotteryDateDetailsPage({ params }: DrawPageProps) {
  // Taken before the draw is read, so the client can tell if a later fetch is newer.
  const initialGeneratedAt = new Date().toISOString();
  const { locale, rawCode, lotteryCode, lotterySlug, dateParam, lotteryInfo } = await resolveDrawParams(params);

  if (!lotteryInfo) {
    notFound();
  }

  // Enforce canonical slug URL (e.g. /BT/2026-10-03 -> /bhagyathara/2026-10-03), in the same language
  if (rawCode !== lotterySlug) {
    permanentRedirect(localizePath(locale, `/${lotterySlug}/${encodeURIComponent(dateParam)}`));
  }

  const t = getT(locale, "draw");
  const tc = getT(locale, "common");

  const [drawResult, { data: availableDates }, postponement, { data: recentOtherDraws }, lotteryDbMeta, drawStatus] =
    await Promise.all([
      getDrawResultCached(lotteryCode, dateParam),
      getCachedDrawDates(lotteryCode),
      getPostponementCached(dateParam, lotteryCode),
      getCachedRecentDraws(10),
      getLotteryMeta(lotteryCode),
      getCachedDrawStatus(dateParam, lotteryCode),
    ]);

  // Previous draw of the same lottery, for the server-rendered comparison summary
  const previousDate = drawResult ? availableDates.find((d) => d < dateParam) : undefined;
  const previousDraw = previousDate ? await getDrawResultCached(lotteryCode, previousDate) : null;

  const now = new Date();
  const todayISTDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(now);

  const name = localLotteryName(locale, lotteryInfo);
  const alt = altLotteryName(locale, lotteryInfo.name, lotteryInfo.nameMl);
  const words = amountWords(tc);
  const lotteryPath = `/${lotterySlug}`;
  const drawPath = `/${lotterySlug}/${dateParam}`;
  const drawUrl = localizedUrl(locale, drawPath);
  // English JSON-LD stays as it was before the language work: no inLanguage, no @id.
  const isEnglish = locale === DEFAULT_LOCALE;
  const inLanguageField = isEnglish ? {} : { inLanguage: LOCALE_META[locale].bcp47 };
  const drawCodeOrCode = drawResult?.draw_code || lotteryInfo.code;

  const jackpotAmount = localizeAmount(
    locale,
    lotteryDbMeta?.jackpot?.trim() ||
      (drawResult?.prizes?.amounts?.["1st"] ? `₹${drawResult.prizes.amounts["1st"]}` : undefined) ||
      resolveLotteryDisplayMeta(lotteryCode).jackpot,
    words,
  );

  const dbTicketPrice = lotteryDbMeta?.ticket_price?.trim() || resolveLotteryDisplayMeta(lotteryCode).ticketPrice;

  const numericPrice = dbTicketPrice.replace(/[^0-9.]/g, "") || (lotteryInfo.is_bumper ? "500" : "50");
  const drawTime = localizeClockTime(
    locale,
    lotteryDbMeta?.draw_time || (lotteryInfo.is_bumper ? "2:00 PM" : "3:00 PM"),
    dateParam,
  );
  const firstPrizeTime = localizeClockTime(locale, lotteryInfo.is_bumper ? "2:30 PM" : "3:10 PM", dateParam);
  const drawTimeISO = lotteryInfo.is_bumper ? "14:00:00+05:30" : "15:00:00+05:30";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: tc("home"),
        item: localizedUrl(locale, "/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t("ldBreadcrumbLottery", { name }),
        item: localizedUrl(locale, lotteryPath),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: t("ldBreadcrumbDate", { date: dateParam }),
        item: drawUrl,
      },
    ],
  };

  const firstTicket = drawResult?.first?.ticket;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    ...inLanguageField,
    headline: t(firstTicket ? "ldHeadlineWinner" : "ldHeadline", {
      name,
      code: drawCodeOrCode,
      date: dateParam,
      ticket: firstTicket,
    }),
    datePublished: drawResult?.created_at || `${dateParam}T${drawTimeISO}`,
    dateModified: drawResult?.created_at || new Date().toISOString(),
    mainEntityOfPage: drawUrl,
    author: {
      "@type": "Organization",
      name: "Kerala Lottery Results Team",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      ...(isEnglish ? {} : { "@id": `${SITE_URL}/#organization` }),
      name: "Kerala Lottery Result Today",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo-master-1024.png`,
      },
    },
    description: t("ldArticleDescription", { name, altName: alt.text, date: dateParam, jackpot: jackpotAmount }),
  };

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    ...inLanguageField,
    name: t("ldEventName", { name, code: lotteryInfo.code, date: dateParam }),
    startDate: `${dateParam}T${drawTimeISO}`,
    endDate: `${dateParam}T17:00:00+05:30`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Gorky Bhavan",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Near Bakery Junction",
        addressLocality: "Thiruvananthapuram",
        addressRegion: "Kerala",
        postalCode: "695014",
        addressCountry: "IN",
      },
    },
    image: `${SITE_URL}${getLotteryLogo(lotteryCode) || "/logo-round-512.png"}`,
    description: t("ldEventDescription", {
      name,
      altName: alt.text,
      date: dateParam,
      time: drawTime,
      jackpot: jackpotAmount,
    }),
    offers: {
      "@type": "Offer",
      price: numericPrice,
      priceCurrency: "INR",
      availability: "https://schema.org/InStoreOnly",
      url: drawUrl,
    },
    organizer: {
      "@type": "Organization",
      name: "Directorate of Kerala State Lotteries",
      url: "https://statelottery.kerala.gov.in",
    },
  };

  const faqVars = { name, date: dateParam, time: drawTime, firstTime: firstPrizeTime, jackpot: jackpotAmount, price: dbTicketPrice };
  const faqPairs = [
    ["ldFaqWhenQ", "ldFaqWhenA"],
    ["ldFaqJackpotQ", "ldFaqJackpotA"],
    ["ldFaqPriceQ", "ldFaqPriceA"],
    ["ldFaqCheckQ", "ldFaqCheckA"],
    ["ldFaqClaimQ", "ldFaqClaimA"],
  ] as const;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...inLanguageField,
    mainEntity: faqPairs.map(([question, answer]) => ({
      "@type": "Question",
      name: t(question, faqVars),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(answer, faqVars),
      },
    })),
  };

  const structuredSchemas = drawResult
    ? [breadcrumbSchema, articleSchema, faqSchema]
    : [breadcrumbSchema, eventSchema, faqSchema];

  return (
    <I18nProvider messages={getMessages(locale, ["draw"])}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredSchemas),
        }}
      />
      <DedicatedLotteryDateClient
        lotteryInfo={lotteryInfo}
        lotteryCode={lotteryCode}
        lotterySlug={lotterySlug}
        dateParam={dateParam}
        initialDrawResult={drawResult}
        initialGeneratedAt={initialGeneratedAt}
        initialAvailableDates={availableDates}
        initialPostponement={postponement}
        initialDrawStatus={drawStatus}
        recentOtherDraws={recentOtherDraws}
        serverTodayDate={todayISTDate}
        initialLotteryMeta={lotteryDbMeta}
        relatedGuides={getRelatedGuidesProps(locale, lotteryCode, lotteryInfo.name)}
      />
      {/* Ads only when the result exists (no ads on empty / pending draw pages): ADS_PLACEMENT_PLAN.md */}
      {drawResult && (
        <>
          <AdContainer>
            <DisplayAd variant="afterResults" />
          </AdContainer>
          <DrawInsightsSection
            draw={drawResult}
            previousDraw={previousDraw}
            lotteryName={lotteryInfo.name}
            lotterySlug={lotterySlug}
            locale={locale}
          />
          <AdContainer>
            <DisplayAd variant="square" />
          </AdContainer>
          <WinnerDetails draw={drawResult} lotteryName={name} t={t} />
          <AdContainer>
            <MultiplexAd />
          </AdContainer>
        </>
      )}
    </I18nProvider>
  );
}
