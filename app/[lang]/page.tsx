import type { Metadata } from "next";
import { AdContainer, DisplayAd, MultiplexAd } from "@/components/ads/Ads";
import Link from "@/components/i18n/LocaleLink";
import HomeLiveClient from "./HomeLiveClient";
import { getLotteryUrl, type StructuredDrawResult } from "@/lib/supabase";
import { getCachedDrawStatuses, getCachedHomeDraws } from "@/lib/drawCache";
import { expireAtMidnightIST } from "@/lib/dayRollover";
import { DRAW_STATUS_DISPLAY, getDrawStatusLabel, pickDrawStatus, type DrawStatus, type DrawStatusRecord } from "@/lib/drawStatus";
import {
  buildHomeJsonLd,
  getHomeSeoVars,
  getTodaySEOPackage,
  type TodaySEOData,
} from "@/lib/homeSeo";
import { formatDrawDateDotted, getUpcomingWeeklyDraws } from "@/lib/drawIndexing";
import { WEEKLY_LOTTERIES } from "@/lib/lotteryCatalog";
import { PRIZE_TIER_MESSAGE_KEY, formatISTTime, getPrizeTierStatus } from "@/lib/liveStatus";
import { HERO_ART } from "@/lib/heroBanner";
import { TicketStub } from "@/components/TicketStub";
import { I18nProvider } from "@/lib/i18n/client";
import { type Locale } from "@/lib/i18n/config";
import { getLegacyEnglishRootMetadata } from "@/lib/i18n/legacyEnglishMetadata";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";

// Results syncs call revalidatePageInAllLocales("/") on demand, and expireAtMidnightIST() below ends
// the cached copy when the day changes; live numbers reach the browser over the socket in
// HomeLiveClient. This is only the upper limit.
export const revalidate = 86400;

/** Title and description follow today's draw (LIVE before the 1st prize, OUT + ticket after). */
export async function generateMetadata(): Promise<Metadata> {
  // English: the old homepage had no metadata of its own and showed the root layout's (title of the
  // day, two Open Graph images), so it keeps exactly that.
  const { title, ...legacy } = await getLegacyEnglishRootMetadata();
    const absolute = title && typeof title === "object" && "default" in title ? title.default : String(title ?? "");
    return { ...legacy, title: { absolute } };
}

const hasFirstPrize = (draw?: StructuredDrawResult | null): boolean => {
  const ticket = draw?.first?.ticket?.trim() ?? "";
  return ticket.length > 3 && !/^(pending|n\/a)$/i.test(ticket);
};

interface TodayDrawSummaryProps {
  locale: Locale;
  seo: TodaySEOData;
  previousDraw?: StructuredDrawResult;
  recentDraws: StructuredDrawResult[];
  updatedAt: string;
  /** Admin-set status of today's draw (live / completed), or null. */
  drawStatus: DrawStatus | null;
}

/**
 * Plain, server-rendered summary of today's and the previous draw. The live hero above is a
 * client component; this block gives crawlers the date in every format people search for
 * (11.12.2026 / 11-12-2026 / 11 December 2026) and links to the dated result pages.
 */
const TodayDrawSummary = ({ locale, seo, previousDraw, recentDraws, updatedAt, drawStatus }: TodayDrawSummaryProps) => {
  const t = getT(locale, "home");
  const common = getT(locale, "common");
  const vars = getHomeSeoVars(locale, seo);
  const drawName = ({ lottery_code, draw_name }: StructuredDrawResult): string =>
    draw_name;

  const dashedDate = seo.formattedDate.replace(/\./g, "-");
  const todayUrl = seo.isPostponed ? null : getLotteryUrl(seo.drawResult?.lottery_code || seo.lotteryCode.split("-")[0], seo.isoDate);
  const drawHour = seo.isBumper ? "2" : "3";
  const liveFrom = t("timePm", { time: seo.isBumper ? "1:55" : "2:55" });
  const firstTicket = hasFirstPrize(seo.drawResult) ? (seo.drawResult?.first?.ticket?.trim() ?? "") : "";
  // Only show a time from today: before the first sync of the day the data was last read yesterday.
  const updatedIsToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date(updatedAt)) === seo.isoDate;
  const updatedLabel = updatedIsToday ? formatISTTime(updatedAt) : "";
  const tiers = getPrizeTierStatus(seo.drawResult);
  // Tomorrow's and the day after's weekly draws (today's is the card above).
  const upcomingDraws = getUpcomingWeeklyDraws(WEEKLY_LOTTERIES, seo.isoDate).filter(({ date }) => date > seo.isoDate);
  const announcedCount = tiers.filter(({ announced }) => announced).length;
  // The admin's manual status wins over the guess from the published prizes.
  const status = seo.isPostponed
    ? { text: common("noDrawToday"), dot: "bg-slate-400", tone: "bg-slate-100 text-slate-700" }
    : drawStatus
      ? { text: getDrawStatusLabel(locale, drawStatus), dot: DRAW_STATUS_DISPLAY[drawStatus].dot, tone: DRAW_STATUS_DISPLAY[drawStatus].tone }
      : firstTicket
        ? { text: common("resultOut"), dot: "bg-emerald-500", tone: "bg-emerald-50 text-emerald-800" }
        : { text: common("liveFrom", { time: liveFrom }), dot: "bg-red-500 animate-pulse motion-reduce:animate-none", tone: "bg-red-50 text-red-700" };
  const facts = [
    { term: common("draw"), detail: t("summaryDrawDetail", { time: t("timePm", { time: `${drawHour}:00` }) }) },
    { term: t("summaryJackpotTerm"), detail: t("summaryJackpotDetail", vars) },
    { term: t("summaryPdfTerm"), detail: t("summaryPdfDetail", { time: t("hourPm", { hour: 4 }) }) },
  ];
  const summaryText = seo.isPostponed
    ? t("summaryNoDraw", { ...vars, date: vars.longDate })
    : firstTicket
      ? t("summaryOut", { ...vars, date: vars.longDate, ticket: firstTicket })
      : t("summaryLive", {
          ...vars,
          date: vars.longDate,
          // English pages name the lottery in Malayalam too; other pages add the English name.
          altName: seo.lotteryNameMl,
          liveFrom,
          drawTime: vars.drawHour,
        });

  return (
    <section aria-labelledby="today-draw-summary" className="skip-offscreen mx-auto max-w-5xl px-4 pb-10 pt-6 text-slate-800">
      {/* Today's draw */}
      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-bold ${status.tone}`}>
              <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${status.dot}`} />
              {status.text}
            </span>
            {updatedLabel && (
              <time dateTime={updatedAt} className="text-slate-500">
                {common("updatedAt", { time: updatedLabel })}
              </time>
            )}
          </div>
          <h2 id="today-draw-summary" className="text-xl font-extrabold leading-snug text-[#0B3C5D] sm:text-2xl">
            {t("summaryHeading", { ...vars, date: dashedDate })}
          </h2>
          {(
            <p lang="ml" className="mt-1 font-semibold text-slate-600">
              ഇന്നത്തെ കേരള ലോട്ടറി ഫലം ({dashedDate}): {seo.lotteryNameMl}
              {firstTicket ? ` – ഒന്നാം സമ്മാനം ${firstTicket}` : ` – നറുക്കെടുപ്പ് ഉച്ചയ്ക്ക് ${drawHour} മണിക്ക്`}
            </p>
          )}
        </div>

        <div className="px-5 py-5 sm:px-7">
          {firstTicket && (
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="font-bold text-slate-700">{t("summaryFirstPrize", vars)}</span>
              <TicketStub ticket={firstTicket} size="lg" />
            </div>
          )}
          <p className="max-w-3xl leading-relaxed text-slate-700">{summaryText}</p>

          {!seo.isPostponed && (
            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {facts.map(({ term, detail }) => (
                <div key={term} className="min-w-0 rounded-xl bg-slate-50 px-4 py-3">
                  <dt className="text-sm text-slate-500">{term}</dt>
                  <dd className="font-bold text-slate-900">{detail}</dd>
                </div>
              ))}
            </dl>
          )}

          {seo.drawResult && !seo.isPostponed && (
            <div className="mt-6">
              <h3 className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-base font-extrabold text-[#0B3C5D]">
                {t("summaryLiveUpdates")}
                <span className="text-sm font-semibold text-slate-500">
                  {t("summaryPublished", { count: announcedCount, total: tiers.length })}
                </span>
              </h3>
              <ul className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                {tiers.map(({ key, tickets, announced }) => (
                  <li key={key} className="flex items-center justify-between gap-3 border-b border-slate-100 py-2">
                    <span className="min-w-0 font-semibold text-slate-700">{common(PRIZE_TIER_MESSAGE_KEY[key])}</span>
                    {announced ? (
                      key === "1st" || tickets.length <= 2 ? (
                        <span className="flex flex-wrap justify-end gap-1">
                          {tickets.map((ticket) => (
                            <TicketStub key={ticket} ticket={ticket} />
                          ))}
                        </span>
                      ) : (
                        <span className="text-right text-sm font-semibold text-emerald-700">
                          {common("numbersCount", { count: tickets.length })}
                        </span>
                      )
                    ) : (
                      <span className="text-right text-sm text-slate-400">{t("summaryWaiting")}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            {todayUrl && (
              <Link
                href={todayUrl}
                className="inline-flex items-center rounded-lg bg-[#0B3C5D] px-4 py-2 font-bold text-white hover:bg-[#0F2C59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3C5D]"
              >
                {t("summaryResultLink", vars)}
              </Link>
            )}
            <Link href="/search" className="font-bold text-[#0B3C5D] underline-offset-4 hover:underline">
              {t("summaryCheckTicket")}
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500">{t("summaryNoPredictions")}</p>
        </div>
      </article>

      <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-5">
        {/* Yesterday */}
        {previousDraw && (
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
            <h3 className="text-base font-extrabold text-[#0B3C5D]">{t("yesterdayTitle")}</h3>
            <p className="mt-1 text-slate-600">
              {drawName(previousDraw)} {previousDraw.draw_code}, {formatDrawDateDotted(previousDraw.draw_date)}
            </p>
            {hasFirstPrize(previousDraw) && (
              <div className="mt-4">
                <p className="mb-1 text-sm text-slate-500">{t("yesterdayFirstPrize")}</p>
                <TicketStub ticket={previousDraw.first.ticket ?? ""} size="lg" />
              </div>
            )}
            <div className="mt-5 flex flex-col gap-2">
              <Link
                href="/kerala-lottery-result-yesterday"
                className="inline-flex items-center justify-center rounded-lg border border-[#0B3C5D] px-4 py-2 text-center font-bold text-[#0B3C5D] hover:bg-sky-50"
              >
                {t("yesterdayFullList")}
              </Link>
              <Link
                href={getLotteryUrl(previousDraw.lottery_code, previousDraw.draw_date)}
                className="text-center text-sm font-semibold text-[#0B3C5D] underline-offset-4 hover:underline"
              >
                {t("summaryResultLink", { name: drawName(previousDraw), date: formatDrawDateDotted(previousDraw.draw_date) })}
              </Link>
            </div>
          </article>
        )}

        {/* Last 7 days */}
        {recentDraws.length > 0 && (
          <article className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${previousDraw ? "md:col-span-3" : "md:col-span-5"}`}>
            <h3 className="text-base font-extrabold text-[#0B3C5D]">{t("last7Title")}</h3>
            <ul className="mt-2 divide-y divide-slate-100">
              {recentDraws.map((draw) => (
                <li key={`${draw.lottery_code}-${draw.draw_date}`}>
                  <Link prefetch={false}
                    href={getLotteryUrl(draw.lottery_code, draw.draw_date)}
                    className="flex items-center justify-between gap-3 py-2.5 hover:bg-slate-50 sm:grid sm:grid-cols-[5.5rem_1fr_auto]"
                  >
                    <span className="hidden text-sm tabular-nums text-slate-500 sm:inline">{formatDrawDateDotted(draw.draw_date)}</span>
                    <span className="min-w-0 font-semibold text-slate-800">
                      {drawName(draw)} <span className="text-slate-500">{draw.draw_code}</span>
                      <span className="sr-only"> {t("srResult")}</span>
                      <span className="block text-sm font-normal tabular-nums text-slate-500 sm:hidden">
                        {formatDrawDateDotted(draw.draw_date)}
                      </span>
                    </span>
                    {hasFirstPrize(draw) ? <TicketStub ticket={draw.first.ticket ?? ""} /> : <span />}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/chart" className="mt-3 inline-block font-bold text-[#0B3C5D] underline-offset-4 hover:underline">
              {t("chartLink")}
            </Link>
          </article>
        )}
      </div>

      {/* Next weekly draws: links to their pages (countdown, prize structure) before draw day. */}
      {upcomingDraws.length > 0 && (
        <article className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-sm">
          <h3 className="text-base font-extrabold text-[#0B3C5D]">{t("upcomingTitle")}</h3>
          <ul className="mt-2 divide-y divide-amber-100">
            {upcomingDraws.map(({ lottery, code, date }) => (
              <li key={`${code}-${date}`}>
                <Link prefetch={false}
                  href={getLotteryUrl(code, date)}
                  className="flex items-center justify-between gap-3 py-2.5 hover:bg-amber-50"
                >
                  <span className="min-w-0 font-semibold text-slate-800">
                    {t("upcomingItem", { name: lottery.name, date: formatDrawDateDotted(date) })}
                  </span>
                  <span className="shrink-0 text-sm font-bold text-[#0B3C5D]">{t("upcomingCountdown")}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/kerala-lottery-result-tomorrow"
            className="mt-3 inline-block font-bold text-[#0B3C5D] underline-offset-4 hover:underline"
          >
            {t("upcomingTomorrowLink", { date: formatDrawDateDotted(upcomingDraws[0]?.date ?? seo.isoDate) })}
          </Link>
        </article>
      )}
    </section>
  );
};

/** A draw code that belongs to its lottery, e.g. KR-778 for KR (not a mislabelled "KN-KY-778"). */
const hasOwnDrawCode = ({ draw_code, lottery_code }: StructuredDrawResult): boolean =>
  new RegExp(`^${lottery_code}-\\d+$`, "i").test(draw_code?.trim() ?? "");

/**
 * One row per draw (newest first) from the 7 days before today. When two rows share a date and
 * 1st prize ticket, one is a duplicate record (e.g. a mislabelled copy of the same draw): the row
 * whose draw code matches its lottery is kept.
 */
const getLastSevenDays = (draws: StructuredDrawResult[], today: string): StructuredDrawResult[] => {
  const weekAgo = new Date(Date.parse(`${today}T00:00:00Z`) - 7 * 86_400_000).toISOString().slice(0, 10);
  const inRange = draws.filter(({ draw_date, draw_name }) => Boolean(draw_name) && draw_date < today && draw_date >= weekAgo);
  const ticketKey = ({ draw_date, first }: StructuredDrawResult) => (first?.ticket?.trim() ? `${draw_date}-${first.ticket.trim()}` : "");
  const canonicalTickets = new Set(inRange.filter(hasOwnDrawCode).map(ticketKey).filter(Boolean));
  const seen = new Set<string>();
  return inRange.filter((draw) => {
    const key = `${draw.lottery_code}-${draw.draw_date}`;
    const ticket = ticketKey(draw);
    const isShadowCopy = ticket !== "" && !hasOwnDrawCode(draw) && canonicalTickets.has(ticket);
    if (seen.has(key) || isShadowCopy || (ticket && seen.has(ticket))) return false;
    seen.add(key);
    if (ticket) seen.add(ticket);
    return true;
  });
};

/**
 * Homepage server entry. Draws come from the server data cache (lib/drawCache.ts), which only
 * re-reads Supabase after a real data change. Only the latest 2 draw dates carry the full prize
 * lists; older list rows are lightweight summaries, and HomeLiveClient pages in more on
 * "Load more". Countdown, live socket updates and search still run in HomeLiveClient.
 */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  await expireAtMidnightIST();
  const locale = await resolveLocale(params);
  let initialDraws: StructuredDrawResult[] = [];
  let initialRecentMap: Record<string, StructuredDrawResult> = {};
  let initialTotal = 0;
  // When the draws were read from the database: lets the client tell whether later data is newer.
  let initialGeneratedAt = new Date(0).toISOString();

  const seoPromise = getTodaySEOPackage();
  let initialDrawStatuses: DrawStatusRecord[] = [];
  try {
    const { draws, total, recentMap, readAt } = await getCachedHomeDraws();
    initialDraws = draws;
    initialRecentMap = recentMap;
    initialTotal = total;
    initialGeneratedAt = readAt;
  } catch (err: unknown) {
    // Never block the page: the client falls back to loading the draws in the browser, as before.
    console.error("[home] initial draws fetch failed:", err instanceof Error ? err.message : String(err));
  }
  const seo = await seoPromise;
  try {
    initialDrawStatuses = (await getCachedDrawStatuses(seo.isoDate)).data;
  } catch (err: unknown) {
    console.error("[home] draw status fetch failed:", err instanceof Error ? err.message : String(err));
  }
  const todayDrawStatus = seo.isPostponed
    ? null
    : pickDrawStatus(initialDrawStatuses, seo.isoDate, seo.drawResult?.lottery_code || seo.lotteryCode.split("-")[0]);
  const previousDraw = initialDraws.find(({ draw_date }) => draw_date < seo.isoDate);
  const recentDraws = getLastSevenDays(initialDraws, seo.isoDate);
  // When the cached draw data was last read: the cache refreshes on every result sync.
  const updatedAt = initialGeneratedAt === new Date(0).toISOString() ? new Date().toISOString() : initialGeneratedAt;
  // "<" escaped so a draw name can never close the script tag.
  const jsonLd = JSON.stringify(buildHomeJsonLd(seo, locale, new Date(), updatedAt)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      {/* The banner artwork (largest thing on screen): requested from <head>, at high priority */}
      {[HERO_ART.mobile, HERO_ART.tablet, HERO_ART.desktop].map(({ media, srcSet, sizes }) => (
        <link key={media} rel="preload" as="image" type="image/webp" media={media} imageSrcSet={srcSet} imageSizes={sizes} fetchPriority="high" />
      ))}
      <I18nProvider messages={getMessages(locale, ["home", "homeViews"])}>
        <HomeLiveClient
          initialDraws={initialDraws}
          initialRecentMap={initialRecentMap}
          initialTotal={initialTotal}
          initialGeneratedAt={initialGeneratedAt}
          initialDrawStatuses={initialDrawStatuses}
        />
      </I18nProvider>
      {/* Home ads (the first one sits inside HomeLiveClient, after the results; never beside the
          ticket checker): ADS_PLACEMENT_PLAN.md */}
      <AdContainer>
        <DisplayAd variant="square" />
      </AdContainer>
      <TodayDrawSummary
        locale={locale}
        seo={seo}
        previousDraw={previousDraw}
        recentDraws={recentDraws}
        updatedAt={updatedAt}
        drawStatus={todayDrawStatus}
      />
      <AdContainer>
        <MultiplexAd />
      </AdContainer>
    </>
  );
}
