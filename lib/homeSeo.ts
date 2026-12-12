import { cache } from "react";
import { WEEKLY_LOTTERIES, resolveLotteryDisplayMeta, type StructuredDrawResult } from "@/lib/supabase";
import {
  getCachedDrawSummariesForLottery,
  getCachedDrawsForDate,
  getCachedLotteries,
  getCachedPostponedDraws,
} from "@/lib/drawCache";
import { formatDrawDateDotted, formatDrawDateLong, getExpectedDrawCode } from "@/lib/drawIndexing";
import { getPrizeTierStatus } from "@/lib/liveStatus";

/**
 * Today's homepage SEO package (title, description, JSON-LD inputs), shared by the root layout's
 * generateMetadata and the homepage JSON-LD. Reads only through the change-driven data cache
 * (lib/drawCache.ts). React cache() shares one result per render.
 *
 * Title pattern (keep it stable all day, ~75 chars, keyword first, date + draw code):
 *   before the draw: "Kerala Lottery Result Today LIVE 12.12.2026: Karunya KR-779 (3 PM)"
 *   after the 1st prize: "Kerala Lottery Result Today 11.12.2026 OUT: Suvarna Keralam SK-81 – RG 919492"
 * Descriptions lead with "Kerala Lottery Result Today Live" + "live updates from 2:55 PM", "winning numbers",
 * "full winners list", "official PDF": the wording of the snippets that rank for the live queries.
 * The 1st prize ticket goes in the description, not the title: a title that changes several
 * times a day is more often rewritten by Google, and 100+ character titles were cut off.
 */

export const SITE_URL = "https://www.keralalotteryresultstoday.in";
const SITE_NAME = "Kerala Lottery Result Today";

export interface TodaySEOData {
  title: string;
  description: string;
  keywords: string[];
  lotteryName: string;
  lotteryCode: string;
  lotteryNameMl: string;
  jackpot: string;
  /** "11.12.2026" */
  formattedDate: string;
  /** "2026-12-11" */
  isoDate: string;
  weekday: string;
  isBumper: boolean;
  isPostponed: boolean;
  postponedReason?: string;
  /** Today's synced result, when the draw has started. */
  drawResult: StructuredDrawResult | null;
}

export const getTodayISTInfo = (now: Date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    weekday: "long",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes): string => parts.find((p) => p.type === type)?.value ?? "";
  const isoDate = `${part("year")}-${part("month")}-${part("day")}`;
  return { formattedDate: formatDrawDateDotted(isoDate), isoDate, weekday: part("weekday") };
};

/** "₹1 Crore" / "1 Crore" → "₹1 Crore" (the catalog already carries the ₹ sign). */
const withRupee = (amount: string): string => (amount.trim().startsWith("₹") ? amount.trim() : `₹${amount.trim()}`);

const baseKeywords = (formattedDate: string): string[] => [
  "Kerala Lottery Result Today",
  `Kerala Lottery Result ${formattedDate}`,
  `Kerala Lottery Result ${formattedDate.replace(/\./g, "-")}`,
  "Kerala Lottery Result Today Live",
  "Kerala Lottery Result Today 3pm",
  "Kerala Lottery Result Yesterday",
  "Kerala Jackpot Result",
  "Kerala Lottery Result Chart",
  "കേരള ലോട്ടറി ഫലം ഇന്ന്",
  "கேரளா லாட்டரி ரிசல்ட்",
];

export const getTodaySEOPackage = cache(async (): Promise<TodaySEOData> => {
  const { formattedDate, isoDate, weekday } = getTodayISTInfo();
  const longDate = formatDrawDateLong(isoDate);
  const weekly = WEEKLY_LOTTERIES.find(({ day }) => day.toLowerCase() === weekday.toLowerCase()) ?? WEEKLY_LOTTERIES[0];

  const base = {
    formattedDate,
    isoDate,
    weekday,
    isBumper: false,
    isPostponed: false,
    drawResult: null,
  };

  try {
    const [{ data: postponedList }, { data: lotteries }, { data: todaysDraws }] = await Promise.all([
      getCachedPostponedDraws(isoDate),
      getCachedLotteries(),
      getCachedDrawsForDate(isoDate),
    ]);

    // 1. Today's draw postponed / cancelled
    const [postponed] = postponedList;
    if (postponed) {
      const reason = postponed.reason || "Draw Postponed";
      return {
        ...base,
        title: `Kerala Lottery Result Today ${formattedDate} | No Draw Today (${reason})`,
        description: `Kerala Lottery notice for ${longDate}: today's draw is ${postponed.status.toUpperCase()} (${reason}). See the new draw date, yesterday's result, the weekly schedule and previous results.`,
        keywords: [...baseKeywords(formattedDate), "Kerala Lottery postponed today"],
        lotteryName: "Kerala Lottery",
        lotteryCode: postponed.lottery_code || "",
        lotteryNameMl: "കേരള ലോട്ടറി",
        jackpot: "₹1 Crore",
        isPostponed: true,
        postponedReason: reason,
      };
    }

    const drawResult = todaysDraws.find(({ draw_name }) => Boolean(draw_name)) ?? null;
    const firstTicket = drawResult?.first?.ticket?.trim() ?? "";
    const hasFirstPrize = firstTicket.length > 3 && !/^(pending|n\/a)$/i.test(firstTicket);

    // 2. Bumper draw day (lotteries.draw_date is admin-managed)
    const bumperDraw = lotteries.find(({ is_bumper, draw_date }) => is_bumper && draw_date === isoDate) ?? null;
    if (bumperDraw) {
      const code = drawResult?.draw_code || bumperDraw.code;
      const jackpot = bumperDraw.jackpot?.trim() ? withRupee(bumperDraw.jackpot) : "Bumper Jackpot";
      return {
        ...base,
        title: hasFirstPrize
          ? `Kerala Lottery Result Today ${formattedDate} OUT: ${bumperDraw.name} ${code} – ${firstTicket}`
          : `Kerala Lottery Result Today LIVE ${formattedDate}: ${bumperDraw.name} ${code} (2 PM)`,
        description: hasFirstPrize
          ? `Kerala Lottery Result Today Live ${formattedDate}: ${bumperDraw.name} ${code} winning numbers out – 1st prize ${jackpot} ${firstTicket}. Full winners list, ticket checker and PDF.`
          : `Kerala Lottery Result Today Live ${formattedDate}: ${bumperDraw.name} ${code} live updates from 2 PM – winning numbers, ${jackpot} 1st prize and full winners list. Official PDF by 4 PM.`,
        keywords: [...baseKeywords(formattedDate), `${bumperDraw.name} Result Today`, `${bumperDraw.name} ${code} Result`],
        lotteryName: bumperDraw.name,
        lotteryCode: code,
        lotteryNameMl: "കേരള ലോട്ടറി",
        jackpot,
        isBumper: true,
        drawResult,
      };
    }

    // 3. Weekly draw (result synced or not yet). From 00:00 the new day's lottery is announced with
    //    its expected draw number (last week's code + 1), prizes and ticket price.
    const name = drawResult?.draw_name || weekly.name;
    const previousDraws = drawResult ? [] : (await getCachedDrawSummariesForLottery(weekly.code, 3)).data;
    const code =
      drawResult?.draw_code || getExpectedDrawCode(weekly.code, isoDate, previousDraws, weekly.day) || drawResult?.lottery_code || weekly.code;
    const { jackpot: rawJackpot } = resolveLotteryDisplayMeta(weekly.code);
    const jackpot = withRupee(rawJackpot);
    return {
      ...base,
      // Before the draw: LIVE + time; once the 1st prize is in: OUT + the winning ticket.
      title: hasFirstPrize
        ? `Kerala Lottery Result Today ${formattedDate} OUT: ${name} ${code} – ${firstTicket}`
        : `Kerala Lottery Result Today LIVE ${formattedDate}: ${name} ${code} (3 PM)`,
      description: hasFirstPrize
        ? `Kerala Lottery Result Today Live ${formattedDate}: ${name} ${code} winning numbers out – jackpot ${jackpot} won by ${firstTicket}. Full winners list, ticket checker and PDF.`
        : `Kerala Lottery Result Today Live ${formattedDate}: ${name} ${code} live updates from 2:55 PM – winning numbers, ${jackpot} 1st prize and full winners list. Official PDF by 4 PM.`,
      keywords: [...baseKeywords(formattedDate), `${name} Result Today`, `${name} ${code} Result`, `${weekly.nameMl} ഫലം`],
      lotteryName: name,
      lotteryCode: code,
      lotteryNameMl: weekly.nameMl,
      jackpot,
      drawResult,
    };
  } catch (err: unknown) {
    console.error("[homeSeo] today SEO package failed:", err instanceof Error ? err.message : String(err));
    return {
      ...base,
      title: `Kerala Lottery Result Today LIVE ${formattedDate}: ${weekly.name} ${weekly.code} (3 PM)`,
      description: `Kerala Lottery Result Today ${formattedDate}: ${weekly.name} LIVE from 3 PM. Winning numbers, prize list, ticket checker and Result PDF.`,
      keywords: baseKeywords(formattedDate),
      lotteryName: weekly.name,
      lotteryCode: weekly.code,
      lotteryNameMl: weekly.nameMl,
      jackpot: withRupee(weekly.jackpot ?? "1 Crore"),
    };
  }
});

const PUBLISHER = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-master-1024.png` },
};

/**
 * Homepage JSON-LD. It had been built in app/layout.tsx but its <script> was dropped on
 * 2026-09-20, so the live homepage carried no structured data at all.
 * Only types Google can use are kept: BroadcastEvent without a VideoObject and a
 * MobileApplication without ratings were dropped (both report as invalid items).
 */
export const buildHomeJsonLd = (
  seo: TodaySEOData,
  now: Date = new Date(),
  /** When the draw data was last refreshed (result sync); defaults to now. */
  updatedAt: string = now.toISOString(),
): Record<string, unknown>[] => {
  const drawTime = seo.isBumper ? "14:00:00" : "15:00:00";
  const firstTicket = seo.drawResult?.first?.ticket?.trim();
  const dayStart = `${seo.isoDate}T00:00:00+05:30`;
  const published = seo.drawResult?.created_at ?? dayStart;
  // One update per prize tier published so far, newest (lowest) tier first.
  const tierUpdates = getPrizeTierStatus(seo.drawResult)
    .filter(({ announced }) => announced)
    .map(({ key, label, tickets }) => ({
      "@type": "BlogPosting",
      headline: `${seo.lotteryName} ${seo.lotteryCode} ${label}: ${key === "1st" || tickets.length <= 3 ? tickets.join(", ") : `${tickets.length} winning numbers`}`,
      articleBody: `${label} winning numbers for ${seo.lotteryName} ${seo.lotteryCode} (${seo.formattedDate}): ${tickets.slice(0, 40).join(", ")}`,
      datePublished: published,
      dateModified: updatedAt,
      author: { "@id": `${SITE_URL}/#organization` },
    }))
    .reverse();

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ["Kerala Lottery Results Today", "KL Result Today"],
      url: SITE_URL,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    { "@context": "https://schema.org", ...PUBLISHER },
    {
      "@context": "https://schema.org",
      "@type": "LiveBlogPosting",
      "@id": `${SITE_URL}/#live-${seo.isoDate}`,
      headline: seo.title.slice(0, 110),
      description: seo.description,
      url: SITE_URL,
      inLanguage: "en-IN",
      about: {
        "@type": "Event",
        name: `Kerala State Lottery ${seo.lotteryName} draw`,
        startDate: `${seo.isoDate}T${drawTime}+05:30`,
        location: { "@type": "Place", name: "Gorky Bhavan", address: "Near Bakery Junction, Thiruvananthapuram, Kerala" },
      },
      coverageStartTime: dayStart,
      coverageEndTime: `${seo.isoDate}T23:59:59+05:30`,
      datePublished: dayStart,
      dateModified: updatedAt,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: PUBLISHER,
      image: [`${SITE_URL}/og-image.png`],
      liveBlogUpdate: tierUpdates.length > 0 ? tierUpdates : [
        {
          "@type": "BlogPosting",
          headline: firstTicket
            ? `${seo.lotteryName} ${seo.lotteryCode} result ${seo.formattedDate}: 1st prize ${firstTicket}`
            : `${seo.lotteryName} ${seo.lotteryCode} draw ${seo.formattedDate} — live from ${seo.isBumper ? "2" : "3"} PM`,
          articleBody: seo.description,
          datePublished: published,
          dateModified: updatedAt,
          author: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `What time is the Kerala Lottery ${seo.lotteryName} result today (${seo.formattedDate})?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: seo.isBumper
              ? `The ${seo.lotteryName} draw starts at 2:00 PM IST at Gorky Bhavan, Thiruvananthapuram. Winning numbers appear here live, and the official Result PDF follows by about 4 PM.`
              : `The ${seo.lotteryName} draw starts at 3:00 PM IST at Gorky Bhavan, Thiruvananthapuram. Winning numbers appear here live, and the official Result PDF follows by about 4 PM.`,
          },
        },
        {
          "@type": "Question",
          name: "Which Kerala lottery is drawn on each day of the week?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Monday Bhagyathara (BT), Tuesday Sthree Sakthi (SS), Wednesday Dhanalekshmi (DL), Thursday Karunya Plus (KN), Friday Suvarna Keralam (SK), Saturday Karunya (KR), Sunday Samrudhi (SM). All weekly draws are at 3 PM with a ₹1 Crore first prize.",
          },
        },
        {
          "@type": "Question",
          name: "How can I check my Kerala Lottery ticket number?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Open ${SITE_URL}/search and enter your full ticket number or its last 4 digits to see every prize it matches. Always confirm a win against the official Kerala Gazette before claiming.`,
          },
        },
        {
          "@type": "Question",
          name: "How long do I have to claim a Kerala Lottery prize?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Winning tickets must be surrendered within 90 days of the draw (Kerala Paper Lotteries Rules as amended in 2024) at a District Lottery Office or the Directorate of State Lotteries, with ID proof.",
          },
        },
      ],
    },
  ];
};
