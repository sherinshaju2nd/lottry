import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ALL_LOTTERIES,
  getLotteryCodeFromSlug,
  getLotterySlug,
  getLotteryLogo,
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

/**
 * Server-rendered winner facts and the official source for this draw: the details that make a
 * dated result page more than a copy of the prize list (and that crawlers see without JS).
 */
const WinnerDetails = ({ draw, lotteryName }: { draw: StructuredDrawResult; lotteryName: string }) => {
  const { ticket, location, agent, agency_no: agencyNo } = draw.first ?? {};
  const hasTicket = isKnown(ticket);
  return (
    <section
      aria-labelledby="winner-details-heading"
      style={{ maxWidth: 896, margin: "0 auto 32px", padding: "0 16px", color: "#1E293B", lineHeight: 1.6 }}
    >
      <h2 id="winner-details-heading" style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0F172A", margin: "0 0 8px" }}>
        {lotteryName} {draw.draw_code} 1st prize winner details
      </h2>
      <ul style={{ margin: "0 0 8px", paddingLeft: 20 }}>
        <li>1st prize ticket: {hasTicket ? ticket : "not published yet"}</li>
        {isKnown(location) && <li>Sold at: {location}</li>}
        {isKnown(agent) && <li>Selling agent: {agent}{isKnown(agencyNo) ? ` (agency no. ${agencyNo})` : ""}</li>}
      </ul>
      <p style={{ margin: 0 }}>
        Verify this result against the official list on the{" "}
        <a href={OFFICIAL_RESULTS_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#0B3C5D", fontWeight: 700 }}>
          Directorate of Kerala State Lotteries results page
        </a>{" "}
        and the Kerala Government Gazette before claiming. This site is independent and not affiliated with the
        Government of Kerala.
      </p>
    </section>
  );
};

interface PageProps {
  params: Promise<{ code: string; date: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const rawCode = resolvedParams.code;
  const lotteryCode = getLotteryCodeFromSlug(rawCode);
  const lotterySlug = getLotterySlug(lotteryCode);
  const dateParam = decodeURIComponent(resolvedParams.date);
  const lotteryInfo = ALL_LOTTERIES.find((l) => l.code === lotteryCode);

  if (!lotteryInfo) {
    return { title: "Lottery Result Not Found - Kerala Lottery Results Today" };
  }

  const [dbMeta, drawResult, postponement] = await Promise.all([
    getLotteryMeta(lotteryCode),
    getDrawResultCached(lotteryCode, dateParam),
    getPostponementCached(dateParam, lotteryCode),
  ]);

  const indexable = isIndexableDrawPage({
    announcedDrawDate: lotteryInfo.is_bumper ? dbMeta?.draw_date : null,
    date: dateParam,
    weeklyDay: lotteryInfo.is_bumper ? undefined : lotteryInfo.day,
    hasResult: drawResult !== null,
    isPostponed: postponement !== null,
    isBumper: Boolean(lotteryInfo.is_bumper),
  });

  const jackpot =
    dbMeta?.jackpot?.trim() ||
    resolveLotteryDisplayMeta(lotteryCode).jackpot;
  const ticketPrice =
    dbMeta?.ticket_price?.trim() ||
    resolveLotteryDisplayMeta(lotteryCode).ticketPrice;
  const logoUrl = getLotteryLogo(lotteryCode) || "/logo-round-512.png";
  // Dotted date + draw code, as searched: "kerala lottery result 05.12.2026", "KR-778 result".
  const dottedDate = /^\d{4}-\d{2}-\d{2}$/.test(dateParam) ? formatDrawDateDotted(dateParam) : dateParam;
  // No result yet (today / upcoming weekly draw): last draw code + 1, e.g. KR-779.
  const previousDraws =
    drawResult || lotteryInfo.is_bumper ? [] : (await getCachedDrawSummariesForLottery(lotteryCode, 3)).data;
  const drawCode =
    drawResult?.draw_code?.trim() || getExpectedDrawCode(lotteryCode, dateParam, previousDraws, lotteryInfo.day) || "";
  // A bare internal code ("XN", "KR") is not a draw number, so it stays out of the title.
  const codePart = drawCode ? ` ${drawCode}` : "";
  const firstTicket = drawResult?.first?.ticket?.trim();
  const title = lotteryInfo.is_bumper
    ? `${lotteryInfo.name}${codePart} Result ${dottedDate}: 1st Prize ${jackpot}`
    : `Kerala Lottery Result ${dottedDate}: ${lotteryInfo.name}${codePart}${firstTicket ? ` – 1st Prize ${firstTicket}` : " Result"}`;
  const description = `${lotteryInfo.name}${codePart} (${lotteryInfo.nameMl}) Kerala lottery result ${dottedDate}${firstTicket ? `: 1st prize ${jackpot} won by ${firstTicket}` : `, 1st prize ${jackpot}`}. Full prize list, winning numbers, ticket checker and Result PDF. Ticket price ${ticketPrice}.`;

  const isBumper = Boolean(lotteryInfo.is_bumper || lotteryCode.startsWith("Bumper"));
  const drawTimeLabel = isBumper ? "2pm" : "3pm";

  const keywords = [
    // 1. Core Brand & Date Queries
    `${lotteryInfo.name} result ${dateParam}`,
    `${lotteryInfo.name} lottery result today`,
    `Kerala lottery result ${dateParam}`,
    `Kerala lottery ${drawTimeLabel} result ${dateParam}`,
    `Kerala lottery result today live`,
    `${lotteryInfo.code} lottery result ${dateParam}`,

    // 2. High-Intent Winning Numbers & Prize Queries
    `${lotteryInfo.name} winning numbers`,
    `${lotteryInfo.name} 1st prize ${jackpot}`,
    `${lotteryInfo.name} prize chart`,
    `Kerala lottery ticket search ${dateParam}`,
    `Verify kerala lottery ticket online`,

    // 3. Result PDF & Verification Queries
    `Kerala government gazette lottery result ${dateParam}`,
    `${lotteryInfo.name.toLowerCase()} result pdf download`,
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
          `${lotteryInfo.name} live draw`,
          `Kerala bumper lottery result ${dateParam}`,
          `Kerala bumper winning numbers`,
          `${lotteryInfo.name} prize structure`,
          `${lotteryInfo.name} ticket price ${ticketPrice}`,
          `Kerala state bumper draw 2pm`,
        ]
      : [
          `Weekly kerala lottery ${lotteryInfo.name}`,
          `${lotteryInfo.name} live draw 3pm`,
        ]),
  ];

  return {
    title,
    description,
    keywords,
    // Results older than 60 days, empty past dates, random future dates → <meta name="robots" content="noindex, follow">
    ...(!indexable && { robots: { index: false, follow: true } }),
    alternates: {
      canonical: `https://www.keralalotteryresultstoday.in/${lotterySlug}/${dateParam}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.keralalotteryresultstoday.in/${lotterySlug}/${dateParam}`,
      siteName: "Kerala Lottery Results Today",
      images: [
        {
          url: logoUrl,
          width: 800,
          height: 800,
          alt: getLotteryLogoAlt(lotteryInfo.name, lotteryInfo.day),
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [logoUrl],
    },
  };
}

export default async function DedicatedLotteryDateDetailsPage({
  params,
}: PageProps) {
  // Taken before the draw is read, so the client can tell if a later fetch is newer.
  const initialGeneratedAt = new Date().toISOString();
  const resolvedParams = await params;
  const rawCode = resolvedParams.code;
  const lotteryCode = getLotteryCodeFromSlug(rawCode);
  const lotterySlug = getLotterySlug(lotteryCode);
  const dateParam = decodeURIComponent(resolvedParams.date);

  const lotteryInfo = ALL_LOTTERIES.find((l) => l.code === lotteryCode);

  if (!lotteryInfo) {
    notFound();
  }

  // Enforce canonical slug URL (e.g. /BT/2026-10-03 -> /bhagyathara/2026-10-03)
  if (rawCode !== lotterySlug) {
    permanentRedirect(`/${lotterySlug}/${encodeURIComponent(dateParam)}`);
  }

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

  const baseUrl = "https://www.keralalotteryresultstoday.in";
  const drawUrl = `${baseUrl}/${lotterySlug}/${dateParam}`;
  const firstPrizeTicket = drawResult?.first?.ticket
    ? ` - 1st Prize ${drawResult.first.ticket}`
    : "";

  const jackpotAmount =
    lotteryDbMeta?.jackpot?.trim() ||
    (drawResult?.prizes?.amounts?.["1st"]
      ? `₹${drawResult.prizes.amounts["1st"]}`
      : undefined) ||
    resolveLotteryDisplayMeta(lotteryCode).jackpot;

  const dbTicketPrice =
    lotteryDbMeta?.ticket_price?.trim() ||
    resolveLotteryDisplayMeta(lotteryCode).ticketPrice;

  const numericPrice =
    dbTicketPrice.replace(/[^0-9.]/g, "") ||
    (lotteryInfo.is_bumper ? "500" : "50");
  const drawTime =
    lotteryDbMeta?.draw_time ||
    (lotteryInfo.is_bumper ? "2:00 PM" : "3:00 PM");
  const drawTimeISO = lotteryInfo.is_bumper
    ? "14:00:00+05:30"
    : "15:00:00+05:30";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: `${lotteryInfo.name} Lottery`,
        item: `${baseUrl}/${lotterySlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${dateParam} Results`,
        item: drawUrl,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: `Kerala Lottery ${lotteryInfo.name} (${drawResult?.draw_code || lotteryInfo.code}) Result ${dateParam}${firstPrizeTicket}`,
    datePublished: drawResult?.created_at || `${dateParam}T${drawTimeISO}`,
    dateModified: drawResult?.created_at || new Date().toISOString(),
    mainEntityOfPage: drawUrl,
    author: {
      "@type": "Organization",
      name: "Kerala Lottery Results Team",
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Kerala Lottery Result Today",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logo-master-1024.png`,
      },
    },
    description: `Official Kerala State ${lotteryInfo.name} (${lotteryInfo.nameMl}) draw result for ${dateParam}. Check 1st prize ${jackpotAmount}, winning tickets, and prize chart.`,
  };

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `Kerala State ${lotteryInfo.name} (${lotteryInfo.code}) Lottery Draw ${dateParam}`,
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
    image: `${baseUrl}${getLotteryLogo(lotteryCode) || "/logo-round-512.png"}`,
    description: `Official Kerala State ${lotteryInfo.name} (${lotteryInfo.nameMl}) lottery draw scheduled on ${dateParam} at ${drawTime}. First prize jackpot is ${jackpotAmount}.`,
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
      url: baseUrl,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `When will Kerala ${lotteryInfo.name} draw result for ${dateParam} be announced?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `The official live draw for Kerala ${lotteryInfo.name} on ${dateParam} commences at ${drawTime} at Gorky Bhavan, Thiruvananthapuram. The 1st prize winning ticket is published live around ${lotteryInfo.is_bumper ? "2:30 PM" : "3:10 PM"}, followed by the full prize chart and Result PDF.`,
        },
      },
      {
        "@type": "Question",
        name: `What is the first prize jackpot for Kerala ${lotteryInfo.name} on ${dateParam}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `The 1st prize jackpot for the Kerala State ${lotteryInfo.name} draw is ${jackpotAmount}. In addition, there are consolation prizes, 2nd, 3rd, and up to 9th prize tiers.`,
        },
      },
      {
        "@type": "Question",
        name: `What is the ticket price for Kerala ${lotteryInfo.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `The official ticket price for ${lotteryInfo.name} is ${dbTicketPrice} (including GST) per ticket, available across authorized Kerala lottery agents and retail counters.`,
        },
      },
      {
        "@type": "Question",
        name: `How can I check my Kerala ${lotteryInfo.name} ticket number online?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `You can use the instant ticket search tool on this page to enter your 4-digit or 6-digit ticket number to check if you have won any prize in the ${dateParam} draw.`,
        },
      },
      {
        "@type": "Question",
        name: `How to claim Kerala lottery prize money?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Winning tickets up to ₹1,00,000 can be claimed from District Lottery Offices. Prizes above ₹1,00,000 must be submitted to the Directorate of State Lotteries or Nationalized Banks with original ticket, valid ID proofs (Aadhaar, PAN), and passport-size photos within 90 days of the draw.`,
        },
      },
    ],
  };

  const structuredSchemas = drawResult
    ? [breadcrumbSchema, articleSchema, faqSchema]
    : [breadcrumbSchema, eventSchema, faqSchema];

  return (
    <>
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
      />
      {drawResult && (
        <DrawInsightsSection
          draw={drawResult}
          previousDraw={previousDraw}
          lotteryName={lotteryInfo.name}
          lotterySlug={lotterySlug}
        />
      )}
      {drawResult && <WinnerDetails draw={drawResult} lotteryName={lotteryInfo.name} />}
    </>
  );
}
