import Link from "next/link";
import HomeLiveClient from "./HomeLiveClient";
import { getLotteryUrl, type StructuredDrawResult } from "@/lib/supabase";
import { getCachedHomeDraws } from "@/lib/drawCache";
import { buildHomeJsonLd, getTodaySEOPackage, type TodaySEOData } from "@/lib/homeSeo";
import { formatDrawDateDotted, formatDrawDateLong } from "@/lib/drawIndexing";

// Results syncs call revalidatePath("/") on demand, and /api/cron/midnight refreshes it at
// 00:00 IST; this is the fallback refresh interval.
export const revalidate = 300;

const hasFirstPrize = (draw?: StructuredDrawResult | null): boolean => {
  const ticket = draw?.first?.ticket?.trim() ?? "";
  return ticket.length > 3 && !/^(pending|n\/a)$/i.test(ticket);
};

/**
 * Plain, server-rendered summary of today's and the previous draw. The live hero above is a
 * client component; this block gives crawlers the date in every format people search for
 * (11.12.2026 / 11-12-2026 / 11 December 2026) and links to the dated result pages.
 */
const TodayDrawSummary = ({ seo, previousDraw }: { seo: TodaySEOData; previousDraw?: StructuredDrawResult }) => {
  const dashedDate = seo.formattedDate.replace(/\./g, "-");
  const todayUrl = seo.isPostponed ? null : getLotteryUrl(seo.drawResult?.lottery_code || seo.lotteryCode.split("-")[0], seo.isoDate);
  const drawHour = seo.isBumper ? "2" : "3";
  const firstTicket = seo.drawResult?.first?.ticket?.trim();

  return (
    <section
      aria-labelledby="today-draw-summary"
      style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 16px 32px", color: "#1E293B", lineHeight: 1.6 }}
    >
      <h2 id="today-draw-summary" style={{ fontSize: "1.25rem", fontWeight: 800, color: "#0B3C5D", margin: "0 0 8px" }}>
        Kerala Lottery Result Today Live Updates {dashedDate}: {seo.lotteryName} {seo.lotteryCode}
      </h2>
      <p style={{ margin: "0 0 8px" }}>
        {seo.isPostponed
          ? `There is no Kerala lottery draw today, ${formatDrawDateLong(seo.isoDate)} (${seo.postponedReason}).`
          : hasFirstPrize(seo.drawResult)
            ? `Today's (${seo.weekday}, ${formatDrawDateLong(seo.isoDate)}) ${seo.lotteryName} ${seo.lotteryCode} live result is out: the 1st prize of ${seo.jackpot} went to ticket ${firstTicket}. The full winners list is above and on the result page.`
            : `Today's (${seo.weekday}, ${formatDrawDateLong(seo.isoDate)}) Kerala lottery is ${seo.lotteryName} (${seo.lotteryNameMl}). Live updates start at ${seo.isBumper ? "1:55" : "2:55"} PM and the draw is at ${drawHour} PM IST at Gorky Bhavan, Thiruvananthapuram. Winning numbers and the full winners list appear here live as each prize is drawn; the official Result PDF follows by about 4 PM.`}{" "}
        {todayUrl && (
          <Link href={todayUrl} style={{ color: "#0B3C5D", fontWeight: 700 }}>
            {seo.lotteryName} result {seo.formattedDate}
          </Link>
        )}
      </p>
      <p style={{ margin: "0 0 8px" }}>
        <strong>Kerala jackpot result today:</strong> the 1st prize (jackpot) for {seo.lotteryName} is {seo.jackpot}. We only
        publish official results; we never predict or guess numbers.
      </p>
      {previousDraw && (
        <p style={{ margin: 0 }}>
          <strong>Kerala lottery result yesterday:</strong> {previousDraw.draw_name} {previousDraw.draw_code} (
          {formatDrawDateDotted(previousDraw.draw_date)})
          {hasFirstPrize(previousDraw) ? ` — 1st prize ${previousDraw.first.ticket}` : ""}.{" "}
          <Link href="/kerala-lottery-result-yesterday" style={{ color: "#0B3C5D", fontWeight: 700 }}>
            Kerala lottery result yesterday – full winners list
          </Link>
          {" · "}
          <Link
            href={getLotteryUrl(previousDraw.lottery_code, previousDraw.draw_date)}
            style={{ color: "#0B3C5D", fontWeight: 700 }}
          >
            {previousDraw.draw_name} result {formatDrawDateDotted(previousDraw.draw_date)}
          </Link>
        </p>
      )}
    </section>
  );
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
  const previousDraw = initialDraws.find(({ draw_date }) => draw_date < seo.isoDate);
  // "<" escaped so a draw name can never close the script tag.
  const jsonLd = JSON.stringify(buildHomeJsonLd(seo)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <HomeLiveClient
        initialDraws={initialDraws}
        initialRecentMap={initialRecentMap}
        initialTotal={initialTotal}
        initialGeneratedAt={initialGeneratedAt}
      />
      <TodayDrawSummary seo={seo} previousDraw={previousDraw} />
    </>
  );
}
