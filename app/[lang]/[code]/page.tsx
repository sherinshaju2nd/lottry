import type { Metadata } from "next";
import { AdContainer, MultiplexAd } from "@/components/ads/Ads";
import { getRelatedGuidesProps } from "@/lib/i18n/blog";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import {
  ALL_LOTTERIES,
  getLotteryCodeFromSlug,
  getLotterySlug,
  getLotteryLogo,
  getLotteryShareImage,
  resolveLotteryDisplayMeta,
} from "@/lib/supabase";
import { getCachedDrawHistory, getCachedLotteries, getCachedLotteryByCode } from "@/lib/drawCache";
import { getBumperPastDraws, getExpectedBumperDrawCode } from "@/lib/bumperHistory";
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

/** Collapses the double space an empty {code} leaves behind. */
const collapse = (text: string): string => text.replace(/\s{2,}/g, " ").trim();

/** Fills {date} and {code} in editorial copy (titles, descriptions, H1 patterns). */
const fillBumperTemplate = (template: string | undefined, { date, code }: { date?: string; code: string }) => {
  if (template === undefined) return undefined;
  const withCode = collapse(template.replaceAll("{code}", code));
  return date === undefined ? withCode : withCode.replaceAll("{date}", date);
};

/** "2:00 PM" → "14:00:00"; anything unparseable → the bumper default. */
const to24hTime = (time: string): string => {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(time.trim());
  if (!match) return "14:00:00";
  const [, h, m, period] = match;
  const hours = (Number(h) % 12) + (period.toUpperCase() === "PM" ? 12 : 0);
  return `${String(hours).padStart(2, "0")}:${m}:00`;
};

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

  const today = todayIst();
  const isConfirmedUpcoming = Boolean(dbMeta?.draw_date && dbMeta.draw_date >= today);
  const targetDate = isConfirmedUpcoming ? dbMeta?.draw_date : latestDraw?.draw_date || dbMeta?.draw_date;
  // Announced bumper draw that has not happened yet (the page then targets it, not last year's).
  const isUpcomingBumper = Boolean(lotteryInfo.is_bumper && isConfirmedUpcoming && latestDraw?.draw_date !== dbMeta?.draw_date);

  // Bumper draw number people search for: the expected BR number while the draw is upcoming
  // (BR-113), otherwise the latest drawn one (BR-112).
  let bumperDrawCode = lotteryInfo.is_bumper ? latestDraw?.draw_code?.trim() ?? "" : "";
  if (isUpcomingBumper && dbMeta?.draw_date) {
    const { data: lotteries } = await getCachedLotteries();
    const otherBumpers = lotteries.filter((l) => l.is_bumper && l.code?.toUpperCase() !== lotteryCode);
    const bumpersDrawnBefore = otherBumpers.filter(
      ({ draw_date }) => draw_date && draw_date >= today && draw_date < (dbMeta.draw_date ?? ""),
    ).length;
    const histories = await Promise.all(otherBumpers.map(({ code }) => getHistory(code.toUpperCase())));
    const drawnCodes = [...(drawHistory ?? []), ...histories.flatMap((h) => h ?? [])].map(({ draw_code }) => draw_code);
    bumperDrawCode = getExpectedBumperDrawCode(drawnCodes, bumpersDrawnBefore);
  }
  const pastBumperDraws = lotteryInfo.is_bumper ? getBumperPastDraws(lotteryCode, drawHistory ?? []) : [];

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
    isUpcomingBumper,
    bumperDrawCode,
    pastBumperDraws,
    targetDate,
    drawTime,
    numericTicketPrice: ticketPrice.replace(/[^0-9.]/g, ""),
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
    latestDraw,
    editorial,
    englishEditorial,
    isConfirmedUpcoming,
    isUpcomingBumper,
    bumperDrawCode,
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
  // This lottery's own 1200×630 card (~50 KB) instead of the shared 330 KB og-image.png.
  const ogImageUrl = `${SITE_URL}${getLotteryShareImage(lotteryCode)}`;

  // Title: name + "Result Today" + draw code + dotted date ("Bhagyathara Lottery Result Today BT-83
  // (07.12.2026)"), which is how people search ("BT-83 result", "result 07.12.2026"). Before a
  // bumper draw the title announces the draw date and expected BR number instead of a result "today".
  const drawCode = isUpcomingBumper ? "" : latestDraw?.draw_code?.trim() || lotteryInfo.code;
  const dottedDate = targetDate ? formatDrawDateDotted(targetDate) : "";
  const latestTicket = isUpcomingBumper ? "" : latestDraw?.first?.ticket?.trim() ?? "";

  // Per-lottery search-targeted copy (editorial.seo) wins while a bumper draw is upcoming,
  // once it exists in this language.
  const seoField = <K extends "upcomingTitle" | "upcomingDescription" | "keywords">(key: K) =>
    translatedOnly(locale, editorial.seo?.[key], englishEditorial.seo?.[key]);
  const upcomingTitle = fillBumperTemplate(seoField("upcomingTitle"), { date: formattedDate, code: bumperDrawCode });
  const upcomingDescription = fillBumperTemplate(seoField("upcomingDescription"), { date: formattedDate, code: bumperDrawCode });

  const resultTitle = dottedDate ? t("metaTitle", { name, drawCode, date: dottedDate }) : "";
  const title = isUpcomingBumper
    ? upcomingTitle ?? collapse(t("metaTitleUpcoming", { name, code: bumperDrawCode, date: dottedDate, jackpot, price: ticketPrice }))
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
    ? upcomingDescription ??
      collapse(t("metaDescriptionUpcoming", { ...descriptionVars, code: bumperDrawCode, date: formattedDate, time: drawTime }))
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
      type: ogImageUrl.endsWith(".png") ? "image/png" : "image/jpeg",
    },
    {
      url: absoluteLogoUrl,
      width: 800,
      height: 800,
      alt: t("logoAlt", { name, day }),
      type: "image/jpeg",
    },
  ];
  const twitterImages = [ogImageUrl];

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
    isUpcomingBumper,
    bumperDrawCode,
    pastBumperDraws,
    drawTime,
    numericTicketPrice,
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

  // Upcoming bumper draw as an Event (Google reads date, place and organizer for draw searches).
  const eventSchema =
    isUpcomingBumper && dbMeta?.draw_date
      ? {
          "@context": "https://schema.org",
          "@type": "Event",
          ...inLanguage,
          name: collapse(t("eventName", { name, code: bumperDrawCode })),
          description: schemeSchema.description,
          startDate: `${dbMeta.draw_date}T${to24hTime(drawTime)}+05:30`,
          endDate: `${dbMeta.draw_date}T17:00:00+05:30`,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          image: [schemeSchema.image],
          url: pageUrl,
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
          organizer: {
            "@type": "Organization",
            name: "Directorate of Kerala State Lotteries",
            url: "https://statelottery.kerala.gov.in",
          },
          ...(numericTicketPrice && {
            offers: {
              "@type": "Offer",
              price: numericTicketPrice,
              priceCurrency: "INR",
              availability: "https://schema.org/InStoreOnly",
              url: pageUrl,
            },
          }),
        }
      : null;

  // H1: {code} filled here (the client fills {date}); the generic fallback names the bumper by
  // its BR number instead of this site's internal code ("XN", "PB").
  const h1Source = translatedOnly(locale, editorial.h1Pattern, englishEditorial.h1Pattern);
  const h1Pattern =
    lotteryInfo.is_bumper && bumperDrawCode
      ? fillBumperTemplate(h1Source?.replaceAll(`(${lotteryCode})`, `(${bumperDrawCode})`), { code: bumperDrawCode })
      : fillBumperTemplate(h1Source, { code: "" });

  return (
    <I18nProvider messages={getMessages(locale, ["lottery"])}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, schemeSchema, faqSchema, ...(eventSchema ? [eventSchema] : [])]),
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
        h1Pattern={h1Pattern}
        upcomingDrawCode={isUpcomingBumper ? bumperDrawCode : undefined}
        pastBumperDraws={pastBumperDraws}
        latestFormattedDate={formattedDate}
        relatedGuides={getRelatedGuidesProps(locale, lotteryCode, lotteryInfo.name)}
      />
      {/* Ads only when the lottery has published draws: ADS_PLACEMENT_PLAN.md */}
      {(drawHistory?.length ?? 0) > 0 && (
        <AdContainer>
          <MultiplexAd />
        </AdContainer>
      )}
    </I18nProvider>
  );
};

export default LotteryDetailsPage;
