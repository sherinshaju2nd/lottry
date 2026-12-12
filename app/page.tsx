import Link from "next/link";
import HomeLiveClient from "./HomeLiveClient";
import { getLotteryUrl, type StructuredDrawResult } from "@/lib/supabase";
import { getCachedDrawStatuses, getCachedHomeDraws } from "@/lib/drawCache";
import { DRAW_STATUS_DISPLAY, pickDrawStatus, type DrawStatus, type DrawStatusRecord } from "@/lib/drawStatus";
import { buildHomeJsonLd, getTodaySEOPackage, type TodaySEOData } from "@/lib/homeSeo";
import { formatDrawDateDotted, formatDrawDateLong } from "@/lib/drawIndexing";
import { formatISTTime, getPrizeTierStatus } from "@/lib/liveStatus";
import { TicketStub } from "@/components/TicketStub";

// Results syncs call revalidatePath("/") on demand, and /api/cron/midnight refreshes it at
// 00:15 IST; this is the fallback refresh interval.
export const revalidate = 300;

const hasFirstPrize = (draw?: StructuredDrawResult | null): boolean => {
  const ticket = draw?.first?.ticket?.trim() ?? "";
  return ticket.length > 3 && !/^(pending|n\/a)$/i.test(ticket);
};

interface TodayDrawSummaryProps {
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
const TodayDrawSummary = ({ seo, previousDraw, recentDraws, updatedAt, drawStatus }: TodayDrawSummaryProps) => {
  const dashedDate = seo.formattedDate.replace(/\./g, "-");
  const todayUrl = seo.isPostponed ? null : getLotteryUrl(seo.drawResult?.lottery_code || seo.lotteryCode.split("-")[0], seo.isoDate);
  const drawHour = seo.isBumper ? "2" : "3";
  const liveFrom = seo.isBumper ? "1:55 PM" : "2:55 PM";
  const firstTicket = hasFirstPrize(seo.drawResult) ? (seo.drawResult?.first?.ticket?.trim() ?? "") : "";
  // Only show a time from today: before the first sync of the day the data was last read yesterday.
  const updatedIsToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date(updatedAt)) === seo.isoDate;
  const updatedLabel = updatedIsToday ? formatISTTime(updatedAt) : "";
  const tiers = getPrizeTierStatus(seo.drawResult);
  const announcedCount = tiers.filter(({ announced }) => announced).length;
  // The admin's manual status wins over the guess from the published prizes.
  const status = seo.isPostponed
    ? { text: "No draw today", dot: "bg-slate-400", tone: "bg-slate-100 text-slate-700" }
    : drawStatus
      ? { text: DRAW_STATUS_DISPLAY[drawStatus].label, dot: DRAW_STATUS_DISPLAY[drawStatus].dot, tone: DRAW_STATUS_DISPLAY[drawStatus].tone }
      : firstTicket
      ? { text: "Result out", dot: "bg-emerald-500", tone: "bg-emerald-50 text-emerald-800" }
      : { text: `Live from ${liveFrom}`, dot: "bg-red-500 animate-pulse motion-reduce:animate-none", tone: "bg-red-50 text-red-700" };

  return (
    <section aria-labelledby="today-draw-summary" className="mx-auto max-w-5xl px-4 pb-10 pt-6 text-slate-800">
      {/* Today's draw */}
      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-bold ${status.tone}`}>
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${status.dot}`} />
              {status.text}
            </span>
            {updatedLabel && (
              <time dateTime={updatedAt} className="text-slate-500">
                Updated {updatedLabel}
              </time>
            )}
          </div>
          <h2 id="today-draw-summary" className="text-xl font-extrabold leading-snug text-[#0B3C5D] sm:text-2xl">
            Kerala Lottery Result Today Live Updates {dashedDate}: {seo.lotteryName} {seo.lotteryCode}
          </h2>
          <p lang="ml" className="mt-1 font-semibold text-slate-600">
            ഇന്നത്തെ കേരള ലോട്ടറി ഫലം ({dashedDate}): {seo.lotteryNameMl}
            {firstTicket ? ` – ഒന്നാം സമ്മാനം ${firstTicket}` : ` – നറുക്കെടുപ്പ് ഉച്ചയ്ക്ക് ${drawHour} മണിക്ക്`}
          </p>
        </div>

        <div className="px-5 py-5 sm:px-7">
          {firstTicket && (
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="font-bold text-slate-700">1st prize ({seo.jackpot})</span>
              <TicketStub ticket={firstTicket} size="lg" />
            </div>
          )}
          <p className="max-w-3xl leading-relaxed text-slate-700">
            {seo.isPostponed
              ? `There is no Kerala lottery draw today, ${formatDrawDateLong(seo.isoDate)} (${seo.postponedReason}).`
              : firstTicket
                ? `Today's (${seo.weekday}, ${formatDrawDateLong(seo.isoDate)}) ${seo.lotteryName} ${seo.lotteryCode} live result is out: the 1st prize of ${seo.jackpot} went to ticket ${firstTicket}. The full winners list is above and on the result page.`
                : `Today's (${seo.weekday}, ${formatDrawDateLong(seo.isoDate)}) Kerala lottery is ${seo.lotteryName} (${seo.lotteryNameMl}). Live updates start at ${liveFrom} and the draw is at ${drawHour} PM IST at Gorky Bhavan, Thiruvananthapuram. Winning numbers and the full winners list appear here live as each prize is drawn; the official Result PDF follows by about 4 PM.`}
          </p>

          {!seo.isPostponed && (
            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { term: "Draw", detail: `${drawHour}:00 PM, Gorky Bhavan` },
                { term: "Kerala jackpot result today", detail: `1st prize ${seo.jackpot}` },
                { term: "Result PDF", detail: "By about 4 PM" },
              ].map(({ term, detail }) => (
                <div key={term} className="rounded-xl bg-slate-50 px-4 py-3">
                  <dt className="text-sm text-slate-500">{term}</dt>
                  <dd className="font-bold text-slate-900">{detail}</dd>
                </div>
              ))}
            </dl>
          )}

          {seo.drawResult && !seo.isPostponed && (
            <div className="mt-6">
              <h3 className="mb-2 flex items-baseline justify-between gap-3 text-base font-extrabold text-[#0B3C5D]">
                Live prize updates
                <span className="text-sm font-semibold text-slate-500">
                  {announcedCount} of {tiers.length} published
                </span>
              </h3>
              <ul className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                {tiers.map(({ key, label, tickets, announced }) => (
                  <li key={key} className="flex items-center justify-between gap-3 border-b border-slate-100 py-2">
                    <span className="font-semibold text-slate-700">{label}</span>
                    {announced ? (
                      key === "1st" || tickets.length <= 2 ? (
                        <span className="flex flex-wrap justify-end gap-1">
                          {tickets.map((ticket) => (
                            <TicketStub key={ticket} ticket={ticket} />
                          ))}
                        </span>
                      ) : (
                        <span className="text-sm font-semibold text-emerald-700">{tickets.length} numbers</span>
                      )
                    ) : (
                      <span className="text-sm text-slate-400">Waiting for the draw</span>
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
                {seo.lotteryName} result {seo.formattedDate}
              </Link>
            )}
            <Link href="/search" className="font-bold text-[#0B3C5D] underline-offset-4 hover:underline">
              Check your ticket number
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500">We only publish official results; we never predict or guess numbers.</p>
        </div>
      </article>

      <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-5">
        {/* Yesterday */}
        {previousDraw && (
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
            <h3 className="text-base font-extrabold text-[#0B3C5D]">Kerala lottery result yesterday</h3>
            <p className="mt-1 text-slate-600">
              {previousDraw.draw_name} {previousDraw.draw_code}, {formatDrawDateDotted(previousDraw.draw_date)}
            </p>
            {hasFirstPrize(previousDraw) && (
              <div className="mt-4">
                <p className="mb-1 text-sm text-slate-500">1st prize</p>
                <TicketStub ticket={previousDraw.first.ticket ?? ""} size="lg" />
              </div>
            )}
            <div className="mt-5 flex flex-col gap-2">
              <Link
                href="/kerala-lottery-result-yesterday"
                className="inline-flex items-center justify-center rounded-lg border border-[#0B3C5D] px-4 py-2 font-bold text-[#0B3C5D] hover:bg-sky-50"
              >
                Kerala lottery result yesterday – full winners list
              </Link>
              <Link
                href={getLotteryUrl(previousDraw.lottery_code, previousDraw.draw_date)}
                className="text-center text-sm font-semibold text-[#0B3C5D] underline-offset-4 hover:underline"
              >
                {previousDraw.draw_name} result {formatDrawDateDotted(previousDraw.draw_date)}
              </Link>
            </div>
          </article>
        )}

        {/* Last 7 days */}
        {recentDraws.length > 0 && (
          <article className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${previousDraw ? "md:col-span-3" : "md:col-span-5"}`}>
            <h3 className="text-base font-extrabold text-[#0B3C5D]">Kerala lottery results – last 7 days</h3>
            <ul className="mt-2 divide-y divide-slate-100">
              {recentDraws.map((draw) => (
                <li key={`${draw.lottery_code}-${draw.draw_date}`}>
                  <Link
                    href={getLotteryUrl(draw.lottery_code, draw.draw_date)}
                    className="flex items-center justify-between gap-3 py-2.5 hover:bg-slate-50 sm:grid sm:grid-cols-[5.5rem_1fr_auto]"
                  >
                    <span className="hidden text-sm tabular-nums text-slate-500 sm:inline">{formatDrawDateDotted(draw.draw_date)}</span>
                    <span className="min-w-0 font-semibold text-slate-800">
                      {draw.draw_name} <span className="text-slate-500">{draw.draw_code}</span>
                      <span className="sr-only"> result</span>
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
              Kerala lottery result chart
            </Link>
          </article>
        )}
      </div>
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
export default async function HomePage() {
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
  const jsonLd = JSON.stringify(buildHomeJsonLd(seo, new Date(), updatedAt)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <HomeLiveClient
        initialDraws={initialDraws}
        initialRecentMap={initialRecentMap}
        initialTotal={initialTotal}
        initialGeneratedAt={initialGeneratedAt}
        initialDrawStatuses={initialDrawStatuses}
      />
      <TodayDrawSummary
        seo={seo}
        previousDraw={previousDraw}
        recentDraws={recentDraws}
        updatedAt={updatedAt}
        drawStatus={todayDrawStatus}
      />
    </>
  );
}
