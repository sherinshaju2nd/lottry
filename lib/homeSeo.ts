import { cache } from "react";
import { WEEKLY_LOTTERIES, resolveLotteryDisplayMeta, type StructuredDrawResult } from "@/lib/supabase";
import {
  getCachedDrawSummariesForLottery,
  getCachedDrawsForDate,
  getCachedLotteries,
  getCachedPostponedDraws,
} from "@/lib/drawCache";
import { formatDrawDateDotted, getExpectedDrawCode } from "@/lib/drawIndexing";
import { PRIZE_TIER_MESSAGE_KEY, getPrizeTierStatus } from "@/lib/liveStatus";
import { getWeeklyScheduleEntries } from "@/lib/homeInitialData";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL, type Locale } from "@/lib/i18n/config";
import { formatIsoDate, formatWeekday } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { localizedUrl } from "@/lib/i18n/paths";
import { getT, localizeAmount } from "@/lib/i18n/server";
import type { MessageKey } from "@/lib/i18n/messages";

/**
 * Today's homepage SEO package (title, description, JSON-LD inputs), shared by the homepage's
 * generateMetadata and its JSON-LD. Reads only through the change-driven data cache
 * (lib/drawCache.ts). React cache() shares one result per render.
 *
 * Title pattern (keep it stable all day, ~75 chars, keyword first, date + draw code):
 *   before the draw: "Kerala Lottery Result Today LIVE 12.12.2026: Karunya KR-779 (3 PM)"
 *   after the 1st prize: "Kerala Lottery Result Today 11.12.2026 OUT: Suvarna Keralam SK-81 – RG 919492"
 * Descriptions lead with "Kerala Lottery Result Today Live" + "live updates from 2:55 PM", "winning numbers",
 * "full winners list", "official PDF": the wording of the snippets that rank for the live queries.
 * The 1st prize ticket goes in the description, not the title: a title that changes several
 * times a day is more often rewritten by Google, and 100+ character titles were cut off.
 *
 * Every language uses the same patterns with its own search phrase; the templates live in the
 * `home` message namespace (buildHomeSeoText). English output is the SEO-tuned original.
 */

const SITE_NAME = "Kerala Lottery Result Today";

/** Which title/description pattern applies today. */
export type HomeSeoVariant = "noDraw" | "live" | "out" | "fallback";

export interface TodaySEOData {
  /** English title / description / keywords (the same patterns as every language, see buildHomeSeoText). */
  title: string;
  description: string;
  keywords: string[];
  variant: HomeSeoVariant;
  /** Lottery code used to look up the name in other languages ("KR", "XN"). */
  lotteryKey: string;
  lotteryName: string;
  /** Draw code ("KR-779"), or the lottery code when the draw number is unknown. */
  lotteryCode: string;
  lotteryNameMl: string;
  jackpot: string;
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
type HomeKey = MessageKey<"home">;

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

const BUMPER_JACKPOT_FALLBACK = "Bumper Jackpot";

/** Jackpot in a language (lib/i18n/server localizeAmount), plus the "Bumper Jackpot" placeholder. */
const localizeJackpot = (locale: Locale, amount: string): string =>
  locale !== DEFAULT_LOCALE && amount === BUMPER_JACKPOT_FALLBACK
    ? getT(locale, "home")("bumperJackpot")
    : localizeAmount(locale, amount);

/** Values shared by the homepage title, description, summary and JSON-LD in one language. */
export const getHomeSeoVars = (locale: Locale, seo: SeoData) => {
  const t = getT(locale, "home");
  const isEnglish = locale === DEFAULT_LOCALE;
  const status = seo.postponedStatus ?? "postponed";
  return {
    date: seo.formattedDate,
    longDate: formatIsoDate(locale, seo.isoDate),
    weekday: formatWeekday(locale, seo.isoDate),
    name: isEnglish
      ? seo.lotteryName
      : seo.variant === "noDraw"
        ? getT(locale, "common")("keralaLottery")
        : getLotteryName(locale, seo.lotteryKey, seo.lotteryName),
    code: seo.lotteryCode,
    jackpot: localizeJackpot(locale, seo.jackpot),
    ticket: seo.firstTicket,
    reason: seo.postponedReason || t("defaultPostponedReason"),
    status: isEnglish ? status.toUpperCase() : t(/cancel/i.test(status) ? "statusCancelled" : "statusPostponed"),
    /** "3 PM" (weekly) / "2 PM" (bumper). */
    drawHour: t("hourPm", { hour: seo.isBumper ? 2 : 3 }),
  };
};

const META_TITLE_KEY: Record<HomeSeoVariant, HomeKey> = {
  noDraw: "metaTitleNoDraw",
  live: "metaTitleLive",
  out: "metaTitleOut",
  fallback: "metaTitleLive",
};

const metaDescriptionKey = ({ variant, isBumper }: SeoData): HomeKey => {
  if (variant === "noDraw") return "metaDescNoDraw";
  if (variant === "fallback") return "metaDescFallback";
  if (variant === "out") return isBumper ? "metaDescOutBumper" : "metaDescOutWeekly";
  return "metaDescLive";
};

/** Homepage <title>, meta description and keywords in a language. */
export const buildHomeSeoText = (
  locale: Locale,
  seo: SeoData,
): { title: string; description: string; keywords: string[] } => {
  const t = getT(locale, "home");
  const vars = getHomeSeoVars(locale, seo);
  const liveFrom = seo.isBumper ? t("hourPm", { hour: 2 }) : t("timePm", { time: "2:55" });
  const text = { ...vars, time: vars.drawHour, liveFrom };
  const dashedDate = seo.formattedDate.replace(/\./g, "-");
  const phrase = t("searchPhrase");
  const english = getT(DEFAULT_LOCALE, "home");

  const baseKeywords = [
    // Native search phrase first on the other language pages; English keeps its original list.
    ...(locale === DEFAULT_LOCALE ? [] : [phrase, `${phrase} ${seo.formattedDate}`, `${phrase} ${dashedDate}`]),
    "Kerala Lottery Result Today",
    `Kerala Lottery Result ${seo.formattedDate}`,
    `Kerala Lottery Result ${dashedDate}`,
    "Kerala Lottery Result Today Live",
    "Kerala Lottery Result Today 3pm",
    "Kerala Lottery Result Yesterday",
    "Kerala Jackpot Result",
    "Kerala Lottery Result Chart",
    "കേരള ലോട്ടറി ഫലം ഇന്ന്",
    "கேரளா லாட்டரி ரிசல்ட்",
  ];
  const lotteryKeywords =
    seo.variant === "noDraw"
      ? ["Kerala Lottery postponed today"]
      : seo.variant === "fallback"
        ? []
        : [
            ...(locale === DEFAULT_LOCALE ? [] : [t("kwResultToday", vars), t("kwResultCode", vars)]),
            english("kwResultToday", { name: seo.lotteryName }),
            english("kwResultCode", { name: seo.lotteryName, code: seo.lotteryCode }),
            ...(seo.isBumper ? [] : [`${seo.lotteryNameMl} ഫലം`]),
          ];

  return {
    title: t(META_TITLE_KEY[seo.variant], text),
    description: t(metaDescriptionKey(seo), text),
    // Unique, in order.
    keywords: [...new Set([...baseKeywords, ...lotteryKeywords])],
  };
};

const hasRealTicket = (ticket: string): boolean => ticket.length > 3 && !/^(pending|n\/a)$/i.test(ticket);

const loadTodaySeoData = async (): Promise<SeoData> => {
  const { formattedDate, isoDate, weekday } = getTodayISTInfo();
  const weekly = WEEKLY_LOTTERIES.find(({ day }) => day.toLowerCase() === weekday.toLowerCase()) ?? WEEKLY_LOTTERIES[0];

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
    const [{ data: postponedList }, { data: lotteries }, { data: todaysDraws }] = await Promise.all([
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
        isPostponed: true,
        postponedReason: postponed.reason || "",
        postponedStatus: postponed.status,
      };
    }

    const drawResult = todaysDraws.find(({ draw_name }) => Boolean(draw_name)) ?? null;
    const ticket = drawResult?.first?.ticket?.trim() ?? "";
    const firstTicket = hasRealTicket(ticket) ? ticket : "";
    // Before the draw: LIVE + time; once the 1st prize is in: OUT + the winning ticket.
    const variant: HomeSeoVariant = firstTicket ? "out" : "live";

    // 2. Bumper draw day (lotteries.draw_date is admin-managed)
    const bumperDraw = lotteries.find(({ is_bumper, draw_date }) => is_bumper && draw_date === isoDate) ?? null;
    if (bumperDraw) {
      return {
        ...base,
        variant,
        lotteryKey: bumperDraw.code,
        lotteryName: bumperDraw.name,
        lotteryCode: drawResult?.draw_code || bumperDraw.code,
        lotteryNameMl: "കേരള ലോട്ടറി",
        jackpot: bumperDraw.jackpot?.trim() ? withRupee(bumperDraw.jackpot) : BUMPER_JACKPOT_FALLBACK,
        firstTicket,
        isBumper: true,
        drawResult,
      };
    }

    // 3. Weekly draw (result synced or not yet). From 00:00 the new day's lottery is announced with
    //    its expected draw number (last week's code + 1), prizes and ticket price.
    const previousDraws = drawResult ? [] : (await getCachedDrawSummariesForLottery(weekly.code, 3)).data;
    const code =
      drawResult?.draw_code || getExpectedDrawCode(weekly.code, isoDate, previousDraws, weekly.day) || drawResult?.lottery_code || weekly.code;
    const { jackpot } = resolveLotteryDisplayMeta(weekly.code);
    return {
      ...base,
      variant,
      lotteryKey: drawResult?.lottery_code || weekly.code,
      lotteryName: drawResult?.draw_name || weekly.name,
      lotteryCode: code,
      lotteryNameMl: weekly.nameMl,
      jackpot: withRupee(jackpot),
      firstTicket,
      drawResult,
    };
  } catch (err: unknown) {
    console.error("[homeSeo] today SEO package failed:", err instanceof Error ? err.message : String(err));
    return {
      ...base,
      variant: "fallback",
      lotteryKey: weekly.code,
      lotteryName: weekly.name,
      lotteryCode: weekly.code,
      lotteryNameMl: weekly.nameMl,
      jackpot: withRupee(weekly.jackpot ?? "1 Crore"),
    };
  }
};

export const getTodaySEOPackage = cache(async (): Promise<TodaySEOData> => {
  const data = await loadTodaySeoData();
  return { ...data, ...buildHomeSeoText(DEFAULT_LOCALE, data) };
});

const PUBLISHER = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-master-1024.png` },
};

/**
 * Homepage JSON-LD in the page's language. It had been built in app/layout.tsx but its <script>
 * was dropped on 2026-09-20, so the live homepage carried no structured data at all.
 * Only types Google can use are kept: BroadcastEvent without a VideoObject and a
 * MobileApplication without ratings were dropped (both report as invalid items).
 * The Organization id is shared by every language; page ids use the localized URL.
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
  const idBase = locale === DEFAULT_LOCALE ? `${SITE_URL}/` : homeUrl;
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
          tickets: key === "1st" || tickets.length <= 3 ? tickets.join(", ") : t("ldTierCount", { count: tickets.length }),
        }),
        articleBody: t("ldTierBody", { ...vars, prize, tickets: tickets.slice(0, 40).join(", ") }),
        datePublished: published,
        dateModified: updatedAt,
        author,
      };
    })
    .reverse();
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
          a: t("ldFaqTimeA", { ...vars, time: t("timePm", { time: seo.isBumper ? "2:00" : "3:00" }) }),
        },
        { q: t("ldFaqScheduleQ"), a: t("ldFaqScheduleA", { schedule }) },
        { q: t("ldFaqCheckQ"), a: t("ldFaqCheckA", { url: localizedUrl(locale, "/search") }) },
        { q: t("ldFaqClaimQ"), a: t("ldFaqClaimA") },
      ].map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
};
