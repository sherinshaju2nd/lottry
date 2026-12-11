import Link from "next/link";
import HomeLiveClient from "./HomeLiveClient";
import { getLotteryUrl, type StructuredDrawResult } from "@/lib/supabase";
import { getCachedHomeDraws } from "@/lib/drawCache";
import { buildHomeJsonLd, getTodaySEOPackage, type TodaySEOData } from "@/lib/homeSeo";
import { formatDrawDateDotted, formatDrawDateLong } from "@/lib/drawIndexing";
import { formatISTTime, getPrizeTierStatus } from "@/lib/liveStatus";

// Results syncs call revalidatePath("/") on demand, and /api/cron/midnight refreshes it at
// 00:15 IST; this is the fallback refresh interval.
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
const linkStyle = { color: "#0B3C5D", fontWeight: 700 } as const;
const h3Style = { fontSize: "1.05rem", fontWeight: 800, color: "#0B3C5D", margin: "16px 0 6px" } as const;

interface TodayDrawSummaryProps {
  seo: TodaySEOData;
  previousDraw?: StructuredDrawResult;
  recentDraws: StructuredDrawResult[];
  updatedAt: string;
}

const TodayDrawSummary = ({ seo, previousDraw, recentDraws, updatedAt }: TodayDrawSummaryProps) => {
  const dashedDate = seo.formattedDate.replace(/\./g, "-");
  const todayUrl = seo.isPostponed ? null : getLotteryUrl(seo.drawResult?.lottery_code || seo.lotteryCode.split("-")[0], seo.isoDate);
  const drawHour = seo.isBumper ? "2" : "3";
  const firstTicket = seo.drawResult?.first?.ticket?.trim();
  const updatedLabel = formatISTTime(updatedAt);
  const tiers = getPrizeTierStatus(seo.drawResult);
  const announcedCount = tiers.filter(({ announced }) => announced).length;

  return (
    <section
      aria-labelledby="today-draw-summary"
      style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 16px 32px", color: "#1E293B", lineHeight: 1.6 }}
    >
      <h2 id="today-draw-summary" style={{ fontSize: "1.25rem", fontWeight: 800, color: "#0B3C5D", margin: "0 0 4px" }}>
        Kerala Lottery Result Today Live Updates {dashedDate}: {seo.lotteryName} {seo.lotteryCode}
      </h2>
      {updatedLabel && (
        <p style={{ margin: "0 0 8px", fontSize: "0.9rem", color: "#475569" }}>
          <time dateTime={updatedAt}>Updated {updatedLabel}</time>
          {seo.drawResult ? ` · ${announcedCount} of ${tiers.length} prize tiers published` : ""}
        </p>
      )}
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
      {seo.drawResult && !seo.isPostponed && (
        <>
          <h3 style={h3Style}>Live prize updates</h3>
          <ul style={{ margin: "0 0 8px", paddingLeft: 20 }}>
            {tiers.map(({ key, label, tickets, announced }) => (
              <li key={key}>
                <strong>{label}:</strong>{" "}
                {announced
                  ? key === "1st" || tickets.length <= 3
                    ? tickets.join(", ")
                    : `${tickets.length} winning numbers published`
                  : "waiting for the draw"}
              </li>
            ))}
          </ul>
        </>
      )}
      <p lang="ml" style={{ margin: "0 0 8px" }}>
        <strong>ഇന്നത്തെ കേരള ലോട്ടറി ഫലം ({dashedDate}):</strong> {seo.lotteryNameMl}
        {firstTicket && hasFirstPrize(seo.drawResult) ? ` – ഒന്നാം സമ്മാനം ${firstTicket}` : ` – നറുക്കെടുപ്പ് ഉച്ചയ്ക്ക് ${drawHour} മണിക്ക്`}.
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
      {recentDraws.length > 0 && (
        <>
          <h3 style={h3Style}>Kerala lottery results – last 7 days</h3>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {recentDraws.map((draw) => (
              <li key={`${draw.lottery_code}-${draw.draw_date}`}>
                <Link href={getLotteryUrl(draw.lottery_code, draw.draw_date)} style={{ color: "#0B3C5D" }}>
                  {draw.draw_name} {draw.draw_code} result {formatDrawDateDotted(draw.draw_date)}
                </Link>
                {hasFirstPrize(draw) ? ` – 1st prize ${draw.first.ticket}` : ""}
              </li>
            ))}
          </ul>
          <p style={{ margin: "8px 0 0" }}>
            <Link href="/chart" style={linkStyle}>
              Kerala lottery result chart
            </Link>
          </p>
        </>
      )}
    </section>
  );
};

/** One row per draw (newest first) from the 7 days before today. */
const getLastSevenDays = (draws: StructuredDrawResult[], today: string): StructuredDrawResult[] => {
  const weekAgo = new Date(Date.parse(`${today}T00:00:00Z`) - 7 * 86_400_000).toISOString().slice(0, 10);
  const seen = new Set<string>();
  return draws.filter(({ draw_date, lottery_code, draw_name }) => {
    const key = `${lottery_code}-${draw_date}`;
    if (!draw_name || draw_date >= today || draw_date < weekAgo || seen.has(key)) return false;
    seen.add(key);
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
      />
      <TodayDrawSummary seo={seo} previousDraw={previousDraw} recentDraws={recentDraws} updatedAt={updatedAt} />
    </>
  );
}
