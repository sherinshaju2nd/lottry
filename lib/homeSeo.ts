import { cache } from "react";
import {
  WEEKLY_LOTTERIES,
  resolveLotteryDisplayMeta,
  type StructuredDrawResult,
} from "@/lib/supabase";
import {
  getCachedDrawSummariesForLottery,
  getCachedDrawsForDate,
  getCachedLotteries,
  getCachedPostponedDraws,
} from "@/lib/drawCache";
import { formatDrawDateDotted, getExpectedDrawCode } from "@/lib/drawIndexing";
import {
  DRAW_EVENT_LOCATION,
  DRAW_EVENT_ORGANIZER,
  DRAW_EVENT_PERFORMER,
  buildDrawTicketOffer,
} from "@/lib/drawEventSchema";
import { PRIZE_TIER_MESSAGE_KEY, getPrizeTierStatus } from "@/lib/liveStatus";
import { getWeeklyScheduleEntries } from "@/lib/homeInitialData";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SITE_URL,
  type Locale,
} from "@/lib/i18n/config";
import { formatIsoDate, formatWeekday } from "@/lib/i18n/format";
import { localizedUrl } from "@/lib/i18n/paths";
import { getT, localizeAmount } from "@/lib/i18n/server";

/**
 * Today's homepage SEO package (title, description, JSON-LD inputs), shared by the homepage's
 * generateMetadata and its JSON-LD. Reads only through the change-driven data cache
 * (lib/drawCache.ts). React cache() shares one result per render.
 *
 * Title, description and keywords: buildHomeSeoText (the wording that ranked from September to
 * 11 December 2026, e.g. "LIVE Kerala Lottery Result Today (29.11.2026) | Samrudhi (SM-86) Results"; before the draw it
 * carries the expected draw number, the bare lottery code only when that number is unknown).
 */

const SITE_NAME = "Kerala Lottery Result Today";

/** Which title/description pattern applies today. */
export type HomeSeoVariant = "noDraw" | "live" | "out" | "fallback";

export interface TodaySEOData {
  /** English title / description / keywords. */
  title: string;
  description: string;
  keywords: string[];
  variant: HomeSeoVariant;
  /** Lottery code ("KR", "XN"). */
  lotteryKey: string;
  lotteryName: string;
  /** Draw code ("KR-779"), or the lottery code when the draw number is unknown. */
  lotteryCode: string;
  lotteryNameMl: string;
  jackpot: string;
  /** Ticket price as stored ("₹50"), "" when unknown. */
  ticketPrice: string;
  /** 1st prize ticket once it is published, else "". */
  firstTicket: string;
  /** "11.12.2026" */
  formattedDate: string;
  /** "2026-12-11" */
  isoDate: string;
  weekday: string;
  isBumper: boolean;
  isPostponed: boolean;
  /** As entered by the admin; "" falls back to the localized "Draw Postponed". */
  postponedReason?: string;
  /** postponed_draws.status ("postponed", "cancelled", …). */
  postponedStatus?: string;
  /** Today's synced result, when the draw has started. */
  drawResult: StructuredDrawResult | null;
}

type SeoData = Omit<TodaySEOData, "title" | "description" | "keywords">;

export const getTodayISTInfo = (now: Date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    weekday: "long",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((p) => p.type === type)?.value ?? "";
  const isoDate = `${part("year")}-${part("month")}-${part("day")}`;
  return {
    formattedDate: formatDrawDateDotted(isoDate),
    isoDate,
    weekday: part("weekday"),
  };
};

/** "₹1 Crore" / "1 Crore" → "₹1 Crore" (the catalog already carries the ₹ sign). */
const withRupee = (amount: string): string =>
  amount.trim().startsWith("₹") ? amount.trim() : `₹${amount.trim()}`;

const BUMPER_JACKPOT_FALLBACK = "Bumper Jackpot";

/** Jackpot as stored ("₹1 Crore", "Bumper Jackpot"). */
const localizeJackpot = (locale: Locale, amount: string): string =>
  localizeAmount(locale, amount);

/** Values shared by the homepage title, description, summary and JSON-LD in one language. */
export const getHomeSeoVars = (locale: Locale, seo: SeoData) => {
  const t = getT(locale, "home");
  const status = seo.postponedStatus ?? "postponed";
  return {
    date: seo.formattedDate,
    longDate: formatIsoDate(locale, seo.isoDate),
    weekday: formatWeekday(locale, seo.isoDate),
    name: seo.lotteryName,
    code: seo.lotteryCode,
    jackpot: localizeJackpot(locale, seo.jackpot),
    ticket: seo.firstTicket,
    reason: seo.postponedReason || t("defaultPostponedReason"),
    status: status.toUpperCase(),
    /** "3 PM" (weekly) / "2 PM" (bumper). */
    drawHour: t("hourPm", { hour: seo.isBumper ? 2 : 3 }),
  };
};

/** "LIVE Kerala Lottery Result Today (29.11.2026)": the title prefix that ranked from Sep to Dec 2026. */
const titlePrefix = (date: string): string =>
  `LIVE Kerala Lottery Result Today (${date})`;

/**
 * Homepage <title>, meta description and keywords. The wording is the one the homepage used from
 * September to 11 December 2026 (the snippet Google ranked), restored as it was except the
 * jackpot, which no longer doubles the ₹ sign ("₹₹1 Crore").
 */
export const buildHomeSeoText = (
  _locale: Locale,
  seo: SeoData,
): { title: string; description: string; keywords: string[] } => {
  const {
    formattedDate: date,
    lotteryName: name,
    lotteryCode: code,
    firstTicket: ticket,
  } = seo;
  const prefix = titlePrefix(date);

  // 1. Today's draw postponed / cancelled
  if (seo.variant === "noDraw") {
    const reason = seo.postponedReason || "Draw Postponed";
    return {
      title: `${prefix} | No Draw Today (${reason})`,
      description: `Kerala Lottery notice for today (${date}): Today's draw is ${(seo.postponedStatus ?? "postponed").toUpperCase()} due to ${reason}. Check upcoming draw schedule, prize lists, and previous results.`,
      keywords: [
        "Kerala Lottery Result Today",
        `Kerala Lottery ${date}`,
        "Kerala Lottery postponed",
        "today draw cancelled",
      ],
    };
  }

  // 2. Bumper draw day
  if (seo.isBumper) {
    return {
      title: `${prefix} | ${name} (${code}) Results`,
      description: `Kerala Lottery Result Today (${date}) for ${name} (${code}) Bumper Lottery. Check live 2:00 PM winning ticket numbers, 1st prize bumper jackpot, full prize breakdown, and Result PDF.`,
      keywords: [
        "LIVE Kerala Lottery Result Today",
        `${name} Result Today`,
        `${name} ${code} Results`,
        `${name} Lottery Result ${date}`,
        "Kerala Bumper Lottery Result",
        "Kerala Lottery Result Today Live",
        "Kerala State Lottery",
      ],
    };
  }

  // 3. Data could not be loaded
  if (seo.variant === "fallback") {
    return {
      title: `${prefix} | ${name} Results`,
      description:
        "Get Kerala Lottery Result Today LIVE at 3 PM. Check today's winning ticket numbers, prize list, weekly draw schedule, and historical results instantly.",
      keywords: ["Kerala Lottery Result Today", "Kerala State Lottery Results"],
    };
  }

  // 4. Today's result is synced (the draw has started)
  if (seo.drawResult) {
    return {
      title: `${prefix} | ${name} (${code}) Results`,
      description: `Kerala Lottery Result Today (${date}) for ${name} (${code}). Check today's 1st prize winning ticket numbers${ticket ? ` (${ticket})` : ""}, live 3 PM draw results, prize breakdown, and Result PDF download.`,
      keywords: [
        "LIVE Kerala Lottery Result Today",
        `${name} Result Today`,
        `${name} ${code} Results`,
        `${name} Result ${date}`,
        "Kerala Lottery Result Today Live 3 PM",
        "kerala state lottery result today",
      ],
    };
  }

  // 5. Before the draw: today's weekly lottery from 00:00 IST, with its expected draw number
  //    ("SM-86"); the bare lottery code ("SM") only when the number is unknown.
  const shortCode = seo.lotteryKey || code;
  return {
    title: `${prefix} | ${name} (${code}) Results`,
    description: `Kerala Lottery Result Today (${date}) for ${name} (${seo.lotteryNameMl}, ${code}). Check 1st prize ${seo.jackpot} winning ticket, live 3:00 PM draw results, prize chart, and PDF download.`,
    keywords: [
      "LIVE Kerala Lottery Result Today",
      `${name} Result Today`,
      `${name} ${code} Results`,
      ...(code !== shortCode ? [`${name} ${shortCode} Results`] : []),
      `${name} Kerala Lottery`,
      `${seo.lotteryNameMl} ഫലം`,
      `Kerala Lottery Result ${date}`,
      "how to see kerala lottery result",
      "kerala lottery ticket search",
      "kerala lottery ticket checker",
      "kerala state lottery result today",
      "Karunya Result",
      "Karunya Plus Result",
      "Dhanalekshmi Result",
      "Bhagyathara Result",
      "Samrudhi Result",
      "Suvarna Keralam Result",
      "Sthree Sakthi Result",
      "ഇന്നത്തെ കേരള ലോട്ടറി ഫലങ്ങൾ",
      "Kerala Lottery Result Yesterday",
      "Kerala Jackpot Result",
      "LIVE Kerala Jackpot Result",
      "Kerala Lottery Result Chart",
      "കേരള ലോട്ടറി ഫലം ഇന്ന്",
      "கேரளா லாட்டரி ரிசல்ட்",
      "Kerala Lottery Result Today",
      `Kerala Lottery Result ${seo.formattedDate}`,
      "Kerala Lottery Result Today Live",
      "Kerala Lottery Result Today 3pm",
    ],
  };
};

const hasRealTicket = (ticket: string): boolean =>
  ticket.length > 3 && !/^(pending|n\/a)$/i.test(ticket);

const loadTodaySeoData = async (): Promise<SeoData> => {
  const { formattedDate, isoDate, weekday } = getTodayISTInfo();
  const weekly =
    WEEKLY_LOTTERIES.find(
      ({ day }) => day.toLowerCase() === weekday.toLowerCase(),
    ) ?? WEEKLY_LOTTERIES[0];

  const base = {
    formattedDate,
    isoDate,
    weekday,
    isBumper: false,
    isPostponed: false,
    firstTicket: "",
    drawResult: null,
  };

  try {
    const [
      { data: postponedList },
      { data: lotteries },
      { data: todaysDraws },
    ] = await Promise.all([
      getCachedPostponedDraws(isoDate),
      getCachedLotteries(),
      getCachedDrawsForDate(isoDate),
    ]);

    // 1. Today's draw postponed / cancelled
    const [postponed] = postponedList;
    if (postponed) {
      return {
        ...base,
        variant: "noDraw",
        lotteryKey: postponed.lottery_code || "",
        lotteryName: "Kerala Lottery",
        lotteryCode: postponed.lottery_code || "",
        lotteryNameMl: "കേരള ലോട്ടറി",
        jackpot: "₹1 Crore",
        ticketPrice: "",
        isPostponed: true,
        postponedReason: postponed.reason || "",
        postponedStatus: postponed.status,
      };
    }

    const drawResult =
      todaysDraws.find(({ draw_name }) => Boolean(draw_name)) ?? null;
    const ticket = drawResult?.first?.ticket?.trim() ?? "";
    const firstTicket = hasRealTicket(ticket) ? ticket : "";
    // Before the draw: LIVE + time; once the 1st prize is in: OUT + the winning ticket.
    const variant: HomeSeoVariant = firstTicket ? "out" : "live";

    // 2. Bumper draw day (lotteries.draw_date is admin-managed)
    const bumperDraw =
      lotteries.find(
        ({ is_bumper, draw_date }) => is_bumper && draw_date === isoDate,
      ) ?? null;
    if (bumperDraw) {
      return {
        ...base,
        variant,
        lotteryKey: bumperDraw.code,
        lotteryName: bumperDraw.name,
        lotteryCode: drawResult?.draw_code || bumperDraw.code,
        lotteryNameMl: "കേരള ലോട്ടറി",
        jackpot: bumperDraw.jackpot?.trim()
          ? withRupee(bumperDraw.jackpot)
          : BUMPER_JACKPOT_FALLBACK,
        ticketPrice: resolveLotteryDisplayMeta(bumperDraw.code, bumperDraw)
          .ticketPrice,
        firstTicket,
        isBumper: true,
        drawResult,
      };
    }

    // 3. Weekly draw (result synced or not yet). From 00:00 the new day's lottery is announced with
    //    its expected draw number (last week's code + 1), prizes and ticket price.
    const previousDraws = drawResult
      ? []
      : (await getCachedDrawSummariesForLottery(weekly.code, 3)).data;
    const code =
      drawResult?.draw_code ||
      getExpectedDrawCode(weekly.code, isoDate, previousDraws, weekly.day) ||
      drawResult?.lottery_code ||
      weekly.code;
    const { jackpot, ticketPrice } = resolveLotteryDisplayMeta(weekly.code);
    return {
      ...base,
      variant,
      lotteryKey: drawResult?.lottery_code || weekly.code,
      lotteryName: drawResult?.draw_name || weekly.name,
      lotteryCode: code,
      lotteryNameMl: weekly.nameMl,
      jackpot: withRupee(jackpot),
      ticketPrice,
      firstTicket,
      drawResult,
    };
  } catch (err: unknown) {
    console.error(
      "[homeSeo] today SEO package failed:",
      err instanceof Error ? err.message : String(err),
    );
    return {
      ...base,
      variant: "fallback",
      lotteryKey: weekly.code,
      lotteryName: weekly.name,
      lotteryCode: weekly.code,
      lotteryNameMl: weekly.nameMl,
      jackpot: withRupee(weekly.jackpot ?? "1 Crore"),
      ticketPrice: resolveLotteryDisplayMeta(weekly.code).ticketPrice,
    };
  }
};

/**
 * The highest-volume Google searches in India for the homepage's topic (Google Ads data,
 * Dec 2025 – Nov 2026): added to every homepage variant's keywords.
 */
const TOP_SEARCH_KEYWORDS = [
  "kerala lottery result today live",
  "kl result today",
  "kerala lottery result today",
  "kl lottery result",
  "kerala lottery",
  "kerala lottery result yesterday",
  "kerala lottery result today 3pm",
  "kerala lottery monthly chart",
  "kerala state today lottery result",
  "kerala jackpot result today",
];

/** The variant's keywords, then the top searches it does not already carry (case-insensitive). */
const withTopSearchKeywords = (keywords: string[]): string[] => {
  const seen = new Set(keywords.map((keyword) => keyword.toLowerCase()));
  return [
    ...keywords,
    ...TOP_SEARCH_KEYWORDS.filter((keyword) => !seen.has(keyword)),
  ];
};

export const getTodaySEOPackage = cache(async (): Promise<TodaySEOData> => {
  const data = await loadTodaySeoData();
  const text = buildHomeSeoText(DEFAULT_LOCALE, data);
  return { ...data, ...text, keywords: withTopSearchKeywords(text.keywords) };
});

const PUBLISHER = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-master-1024.png` },
};

/**
 * Homepage JSON-LD. It had been built in app/layout.tsx but its <script>
 * was dropped on 2026-09-20, so the live homepage carried no structured data at all.
 * Only types Google can use are kept: BroadcastEvent without a VideoObject and a
 * MobileApplication without ratings were dropped (both report as invalid items).
 * The Organization id is site-wide; page ids use the page URL.
 */
export const buildHomeJsonLd = (
  seo: TodaySEOData,
  locale: Locale = DEFAULT_LOCALE,
  now: Date = new Date(),
  /** When the draw data was last refreshed (result sync); defaults to now. */
  updatedAt: string = now.toISOString(),
): Record<string, unknown>[] => {
  const t = getT(locale, "home");
  const common = getT(locale, "common");
  const vars = getHomeSeoVars(locale, seo);
  const { title, description } = buildHomeSeoText(locale, seo);
  const inLanguage = LOCALE_META[locale].bcp47;
  const homeUrl = localizedUrl(locale, "/");
  // English keeps its long-standing ids ("https://…in/#website").
  const idBase = `${SITE_URL}/`;
  const author = { "@id": `${SITE_URL}/#organization` };
  const drawTime = seo.isBumper ? "14:00:00" : "15:00:00";
  const dayStart = `${seo.isoDate}T00:00:00+05:30`;
  const published = seo.drawResult?.created_at ?? dayStart;
  // One update per prize tier published so far, newest (lowest) tier first.
  const tierUpdates = getPrizeTierStatus(seo.drawResult)
    .filter(({ announced }) => announced)
    .map(({ key, tickets }) => {
      const prize = common(PRIZE_TIER_MESSAGE_KEY[key]);
      return {
        "@type": "BlogPosting",
        headline: t("ldTierHeadline", {
          ...vars,
          prize,
          tickets:
            key === "1st" || tickets.length <= 3
              ? tickets.join(", ")
              : t("ldTierCount", { count: tickets.length }),
        }),
        articleBody: t("ldTierBody", {
          ...vars,
          prize,
          tickets: tickets.slice(0, 40).join(", "),
        }),
        datePublished: published,
        dateModified: updatedAt,
        author,
      };
    })
    .reverse();
  const ticketOffer = buildDrawTicketOffer(seo.ticketPrice, homeUrl);
  const schedule = getWeeklyScheduleEntries(locale)
    .map(({ weekday, name, code }) => `${weekday} ${name} (${code})`)
    .join(", ");

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${idBase}#website`,
      name: getT(locale, "seo")("siteName"),
      alternateName: ["Kerala Lottery Results Today", "KL Result Today"],
      url: homeUrl,
      inLanguage,
      publisher: author,
      potentialAction: {
        "@type": "SearchAction",
        target: `${localizedUrl(locale, "/search")}?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    { "@context": "https://schema.org", ...PUBLISHER },
    {
      "@context": "https://schema.org",
      "@type": "LiveBlogPosting",
      "@id": `${idBase}#live-${seo.isoDate}`,
      headline: title.slice(0, 110),
      description,
      url: homeUrl,
      inLanguage,
      about: {
        "@type": "Event",
        name: t("ldEventName", vars),
        description,
        startDate: `${seo.isoDate}T${drawTime}+05:30`,
        endDate: `${seo.isoDate}T17:00:00+05:30`,
        eventStatus: seo.isPostponed
          ? seo.postponedStatus === "cancelled"
            ? "https://schema.org/EventCancelled"
            : "https://schema.org/EventPostponed"
          : "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        image: [`${SITE_URL}/og-image.png`],
        location: DRAW_EVENT_LOCATION,
        organizer: DRAW_EVENT_ORGANIZER,
        performer: DRAW_EVENT_PERFORMER,
        ...(ticketOffer && { offers: ticketOffer }),
      },
      coverageStartTime: dayStart,
      coverageEndTime: `${seo.isoDate}T23:59:59+05:30`,
      datePublished: dayStart,
      dateModified: updatedAt,
      author,
      publisher: PUBLISHER,
      image: [`${SITE_URL}/og-image.png`],
      liveBlogUpdate:
        tierUpdates.length > 0
          ? tierUpdates
          : [
              {
                "@type": "BlogPosting",
                headline: seo.firstTicket
                  ? t("ldHeadlineOut", vars)
                  : t("ldHeadlineLive", { ...vars, time: vars.drawHour }),
                articleBody: description,
                datePublished: published,
                dateModified: updatedAt,
                author,
              },
            ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage,
      mainEntity: [
        {
          q: t("ldFaqTimeQ", vars),
          a: t("ldFaqTimeA", {
            ...vars,
            time: t("timePm", { time: seo.isBumper ? "2:00" : "3:00" }),
          }),
        },
        { q: t("ldFaqScheduleQ"), a: t("ldFaqScheduleA", { schedule }) },
        {
          q: t("ldFaqCheckQ"),
          a: t("ldFaqCheckA", { url: localizedUrl(locale, "/search") }),
        },
        { q: t("ldFaqClaimQ"), a: t("ldFaqClaimA") },
      ].map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
};
