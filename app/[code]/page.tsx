import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ALL_LOTTERIES,
  getLotteryCodeFromSlug,
  getLotterySlug,
  getLotteryLogo,
  getLotteryLogoAlt,
  resolveLotteryDisplayMeta,
} from "@/lib/supabase";
import { getCachedDrawHistory, getCachedLotteryByCode } from "@/lib/drawCache";
import { getLotteryEditorialContent } from "@/lib/lotteryEditorialData";
import LotteryDetailsClient from "./LotteryDetailsClient";
import { cache } from "react";
import { formatDrawDateDotted } from "@/lib/drawIndexing";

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

interface PageProps {
  params: Promise<{ code: string }>;
}

function formatDisplayDate(dateStr?: string): string {
  if (!dateStr) return "";
  try {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const d = new Date(year, month, day);
      return d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }
  } catch {}
  return dateStr;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const rawCode = resolvedParams.code;
  const lotteryCode = getLotteryCodeFromSlug(rawCode);
  const lotterySlug = getLotterySlug(lotteryCode);
  const lotteryInfo = ALL_LOTTERIES.find((l) => l.code === lotteryCode);

  if (!lotteryInfo) {
    return { title: "Lottery Not Found - Kerala Lottery Results Today" };
  }

  const [drawHistory, dbMeta] = await Promise.all([getHistory(lotteryCode), getLotteryMeta(lotteryCode)]);
  const todayISTDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const isConfirmedUpcoming = Boolean(
    dbMeta?.draw_date && dbMeta.draw_date >= todayISTDate
  );

  const latestDrawDate = isConfirmedUpcoming
    ? dbMeta?.draw_date
    : drawHistory?.[0]?.draw_date || dbMeta?.draw_date;
  const formattedDate = formatDisplayDate(latestDrawDate);

  const jackpot =
    dbMeta?.jackpot?.trim() ||
    resolveLotteryDisplayMeta(lotteryCode).jackpot;

  const ticketPrice =
    dbMeta?.ticket_price?.trim() ||
    resolveLotteryDisplayMeta(lotteryCode).ticketPrice;

  const editorial = getLotteryEditorialContent(
    lotteryCode,
    lotteryInfo.name,
    lotteryInfo.nameMl,
    lotteryInfo.day,
    jackpot,
    ticketPrice
  );

  const baseUrl = "https://www.keralalotteryresultstoday.in";
  const canonicalUrl = `${baseUrl}/${lotterySlug}`;
  const logoUrl = getLotteryLogo(lotteryCode) || "/logo-round-512.png";
  const absoluteLogoUrl = `${baseUrl}${logoUrl}`;
  const ogImageUrl = `${baseUrl}/og-image.png`;

  // Title: name + "Result Today" + draw code + dotted date ("Bhagyathara Lottery Result Today BT-83
  // (07.12.2026)"), which is how people search ("BT-83 result", "result 07.12.2026"). Before a
  // bumper draw the title announces the draw date instead of claiming a result "today".
  const latestDraw = drawHistory?.[0];
  const isUpcomingBumper = Boolean(lotteryInfo.is_bumper && isConfirmedUpcoming && latestDraw?.draw_date !== dbMeta?.draw_date);
  const drawCode = isUpcomingBumper ? "" : latestDraw?.draw_code?.trim() || lotteryInfo.code;
  const dottedDate = latestDrawDate ? formatDrawDateDotted(latestDrawDate) : "";
  const latestTicket = isUpcomingBumper ? "" : latestDraw?.first?.ticket?.trim() ?? "";
  const drawTime = dbMeta?.draw_time || (lotteryInfo.is_bumper ? "2:00 PM" : "3:00 PM");

  const title = isUpcomingBumper
    ? `${lotteryInfo.name} Result: Draw ${dottedDate}, 1st Prize ${jackpot}, Ticket ${ticketPrice}`
    : dottedDate
      ? `${lotteryInfo.name} Lottery Result Today ${drawCode} (${dottedDate})${latestTicket ? `: 1st Prize ${latestTicket}` : ""}`
      : `${lotteryInfo.name} Lottery Result Today (${lotteryInfo.code}) - Official Draw`;

  const schedule = lotteryInfo.is_bumper
    ? `Draw${isConfirmedUpcoming && formattedDate ? ` on ${formattedDate}` : ""} at ${drawTime}`
    : `Drawn every ${lotteryInfo.day} at ${drawTime}`;
  const description = isUpcomingBumper
    ? `${lotteryInfo.name} (${editorial.nameMl}) draw on ${formattedDate} at ${drawTime}: 1st prize ${jackpot}, ticket price ${ticketPrice}. Prize structure, previous winners and the live result here on draw day.`
    : `${lotteryInfo.name} (${editorial.nameMl}) lottery result today${dottedDate ? ` ${drawCode} (${dottedDate})` : ""}: 1st prize ${jackpot}, ticket ${ticketPrice}. Winning numbers, previous results and Result PDF. ${schedule} at Gorky Bhavan.`;

  const keywords = [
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

  return {
    title: { absolute: title }, // already contains "Kerala"; the "| Kerala Lottery" suffix pushed it past 85 chars
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Kerala Lottery Results Today",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${lotteryInfo.name} (${lotteryInfo.code}) Lottery Result Today - Kerala State Lotteries`,
          type: "image/png",
        },
        {
          url: absoluteLogoUrl,
          width: 800,
          height: 800,
          alt: getLotteryLogoAlt(lotteryInfo.name, lotteryInfo.day),
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl, absoluteLogoUrl],
    },
  };
}

export default async function LotteryDetailsPage({ params }: PageProps) {
  // Taken before the draws are read, so the client can tell if a later fetch is newer.
  const initialGeneratedAt = new Date().toISOString();
  const resolvedParams = await params;
  const rawCode = resolvedParams.code;
  const lotteryCode = getLotteryCodeFromSlug(rawCode);
  const lotterySlug = getLotterySlug(lotteryCode);

  const lotteryInfo = ALL_LOTTERIES.find((l) => l.code === lotteryCode);

  if (!lotteryInfo) {
    notFound();
  }

  // Enforce canonical slug URL (e.g. /BT or /bt -> /bhagyathara)
  if (rawCode !== lotterySlug) {
    permanentRedirect(`/${lotterySlug}`);
  }

  const [drawHistory, lotteryDbMeta] = await Promise.all([getHistory(lotteryCode), getLotteryMeta(lotteryCode)]);
  const baseUrl = "https://www.keralalotteryresultstoday.in";

  const jackpotAmount =
    lotteryDbMeta?.jackpot?.trim() ||
    (drawHistory?.[0]?.prizes?.amounts?.["1st"]
      ? `₹${drawHistory[0].prizes.amounts["1st"]}`
      : undefined) ||
    resolveLotteryDisplayMeta(lotteryCode).jackpot;

  const dbTicketPrice =
    lotteryDbMeta?.ticket_price?.trim() ||
    resolveLotteryDisplayMeta(lotteryCode).ticketPrice;


  const drawTime =
    lotteryDbMeta?.draw_time ||
    (lotteryInfo.is_bumper ? "2:00 PM" : "3:00 PM");

  const editorial = getLotteryEditorialContent(
    lotteryCode,
    lotteryInfo.name,
    lotteryInfo.nameMl,
    lotteryInfo.day,
    jackpotAmount,
    dbTicketPrice
  );

  const latestDraw = drawHistory?.[0] || null;
  const todayISTDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const isConfirmedUpcoming = Boolean(
    lotteryDbMeta?.draw_date && lotteryDbMeta.draw_date >= todayISTDate
  );

  const targetDate = isConfirmedUpcoming
    ? lotteryDbMeta?.draw_date
    : latestDraw?.draw_date || lotteryDbMeta?.draw_date;

  const latestFormattedDate = formatDisplayDate(targetDate);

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
        name: `${lotteryInfo.name} Lottery Result`,
        item: `${baseUrl}/${lotterySlug}`,
      },
    ],
  };

  // No Product/Offer/AggregateRating schema: this site does not sell tickets and has no
  // first-party reviews — fabricated ratings violate Google's structured-data & AdSense policies.
  const schemeSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${lotteryInfo.name} (${lotteryInfo.code}) Lottery Results Archive`,
    description: `Independent results archive for the Kerala State ${lotteryInfo.name} (${lotteryInfo.nameMl}) ${
      lotteryInfo.is_bumper ? "bumper" : "weekly"
    } lottery, drawn ${lotteryInfo.is_bumper ? "on its announced date" : `every ${lotteryInfo.day}`} at ${drawTime}. First prize ${jackpotAmount}; ticket price ${dbTicketPrice}.`,
    url: `${baseUrl}/${lotterySlug}`,
    image: `${baseUrl}${getLotteryLogo(lotteryCode) || "/logo-round-512.png"}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: editorial.faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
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
        initialLotteryMeta={lotteryDbMeta}
        editorial={editorial}
        latestFormattedDate={latestFormattedDate}
      />
    </>
  );
}
