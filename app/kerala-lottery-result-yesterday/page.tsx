import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { getLotteryUrl, resolveLotteryDisplayMeta, type StructuredDrawResult } from "@/lib/supabase";
import { getCachedDrawsForDate, getCachedRecentDraws } from "@/lib/drawCache";
import { formatDrawDateDotted, formatDrawDateLong, getTodayIST } from "@/lib/drawIndexing";
import { PRIZE_TIERS } from "@/lib/drawTickets";

/**
 * "Kerala lottery result yesterday": yesterday's (IST) draw with the full winners list.
 * If there was no draw yesterday (holiday / postponement), it shows the latest draw before today
 * and says so. Refreshed by the 00:15 IST midnight job (/api/cron/midnight) and every 5 minutes.
 */
export const revalidate = 300;

const SITE_URL = "https://www.keralalotteryresultstoday.in";
const PAGE_PATH = "/kerala-lottery-result-yesterday";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const shiftDate = (isoDate: string, days: number): string =>
  new Date(Date.parse(`${isoDate}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

const weekdayOf = (isoDate: string): string =>
  new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });

const isRealTicket = (ticket?: string): ticket is string => {
  const value = ticket?.trim() ?? "";
  return value.length > 3 && !/^(pending|n\/a|nan)$/i.test(value);
};

/** "1,00,00,000/-" → "₹1,00,00,000"; amounts already carrying ₹ are kept. */
const formatAmount = (amount: string): string => {
  // Some stored amounts use "." as the thousands separator ("5.000/-" = ₹5,000).
  const clean = amount
    .replace(/\/-$/, "")
    .trim()
    .replace(/^(₹?\d{1,3})\.(\d{3})$/, "$1,$2");
  return clean.startsWith("₹") ? clean : `₹${clean}`;
};

interface YesterdayData {
  yesterday: string;
  /** The date actually shown: yesterday, or the latest earlier draw date. */
  shownDate: string | null;
  draws: StructuredDrawResult[];
  recent: StructuredDrawResult[];
}

const getYesterdayData = cache(async (): Promise<YesterdayData> => {
  const today = getTodayIST();
  const yesterday = shiftDate(today, -1);
  const [{ data: yesterdaysDraws }, { data: recentDraws }] = await Promise.all([
    getCachedDrawsForDate(yesterday),
    getCachedRecentDraws(12),
  ]);
  const recent = recentDraws.filter(({ draw_date }) => draw_date < today);
  const named = (list: StructuredDrawResult[]) => list.filter(({ draw_name }) => Boolean(draw_name));

  if (named(yesterdaysDraws).length > 0) {
    return { yesterday, shownDate: yesterday, draws: named(yesterdaysDraws), recent };
  }
  // No draw yesterday: fall back to the latest draw before today.
  const latestDate = recent[0]?.draw_date ?? null;
  const draws = latestDate ? named((await getCachedDrawsForDate(latestDate)).data) : [];
  return { yesterday, shownDate: latestDate, draws, recent };
});

export async function generateMetadata(): Promise<Metadata> {
  const { yesterday, shownDate, draws } = await getYesterdayData();
  const [main] = draws;
  const dotted = formatDrawDateDotted(shownDate ?? yesterday);
  const ticket = isRealTicket(main?.first?.ticket) ? main.first.ticket : "";
  const jackpot = main ? resolveLotteryDisplayMeta(main.lottery_code).jackpot : "₹1 Crore";

  const title = main
    ? `Kerala Lottery Result Yesterday ${dotted}: ${main.draw_name} ${main.draw_code}${ticket ? ` – ${ticket}` : ""}`
    : `Kerala Lottery Result Yesterday ${dotted}`;
  const description = main
    ? `Kerala lottery result yesterday (${dotted}): ${main.draw_name} ${main.draw_code}${ticket ? ` 1st prize ${jackpot} won by ${ticket}` : ""}. Full winners list from 1st to 9th prize, consolation prize and result PDF.`
    : `Kerala lottery result yesterday (${dotted}): full winners list from 1st to 9th prize, consolation prize and result PDF.`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: PAGE_URL },
    openGraph: { title, description, url: PAGE_URL, siteName: "Kerala Lottery Result Today", type: "article", locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
  };
}

const cellStyle = { padding: "8px 10px", borderBottom: "1px solid #E2E8F0", verticalAlign: "top" } as const;

const PrizeTable = ({ draw }: { draw: StructuredDrawResult }) => {
  const rows = PRIZE_TIERS.map(({ key, label, defaultAmount }) => {
    const tickets =
      key === "1st" ? (isRealTicket(draw.first?.ticket) ? [draw.first.ticket] : []) : (draw.prizes?.[key] ?? []);
    const amount = formatAmount(draw.prizes?.amounts?.[key] ?? defaultAmount);
    return { key, label, amount, tickets };
  }).filter(({ tickets }) => tickets.length > 0);

  if (rows.length === 0) return <p>The prize list for this draw has not been published yet.</p>;

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
      <thead>
        <tr style={{ background: "#0B3C5D", color: "#FFFFFF", textAlign: "left" }}>
          <th style={cellStyle}>Prize</th>
          <th style={cellStyle}>Amount</th>
          <th style={cellStyle}>Winning numbers</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ key, label, amount, tickets }) => (
          <tr key={key}>
            <th scope="row" style={{ ...cellStyle, textAlign: "left", whiteSpace: "nowrap" }}>
              {label}
            </th>
            <td style={{ ...cellStyle, whiteSpace: "nowrap" }}>{amount}</td>
            <td style={{ ...cellStyle, wordBreak: "break-word" }}>
              {tickets.join(", ")}
              {key === "1st" && draw.first?.location && !/^(n\/a|nan)$/i.test(draw.first.location) ? ` (${draw.first.location})` : ""}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default async function KeralaLotteryResultYesterdayPage() {
  const { yesterday, shownDate, draws, recent } = await getYesterdayData();
  const isYesterday = shownDate === yesterday;
  const shown = shownDate ?? yesterday;
  const dashed = formatDrawDateDotted(shown).replace(/\./g, "-");
  const [main] = draws;
  const earlier = recent.filter(({ draw_date }) => draw_date < shown).slice(0, 7);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Kerala Lottery Result Today", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Kerala Lottery Result Yesterday", item: PAGE_URL },
      ],
    },
    ...(main
      ? [
          {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: `Kerala Lottery Result Yesterday ${formatDrawDateDotted(shown)}: ${main.draw_name} ${main.draw_code}`,
            datePublished: main.created_at ?? `${shown}T15:00:00+05:30`,
            dateModified: main.created_at ?? `${shown}T16:00:00+05:30`,
            mainEntityOfPage: PAGE_URL,
            image: [`${SITE_URL}/og-image.png`],
            author: { "@type": "Organization", name: "Kerala Lottery Result Today", url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "Kerala Lottery Result Today",
              logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-master-1024.png` },
            },
          },
        ]
      : []),
  ];

  return (
    <article style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px 48px", color: "#1E293B", lineHeight: 1.6 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", marginBottom: 8 }}>
        <Link href="/" style={{ color: "#0B3C5D" }}>Kerala Lottery Result Today</Link> › Yesterday
      </nav>

      <h1 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#0B3C5D", margin: "0 0 8px" }}>
        Kerala Lottery Result Yesterday ({dashed}){main ? ` – ${main.draw_name} ${main.draw_code}` : ""}
      </h1>

      {main ? (
        <p style={{ margin: "0 0 16px" }}>
          {isYesterday
            ? `Yesterday's (${weekdayOf(shown)}, ${formatDrawDateLong(shown)}) Kerala lottery was ${draws.map((d) => `${d.draw_name} ${d.draw_code}`).join(" and ")}.`
            : `There was no Kerala lottery draw yesterday (${formatDrawDateLong(yesterday)}). The latest result is ${main.draw_name} ${main.draw_code} from ${weekdayOf(shown)}, ${formatDrawDateLong(shown)}.`}{" "}
          {isRealTicket(main.first?.ticket)
            ? `The 1st prize of ${resolveLotteryDisplayMeta(main.lottery_code).jackpot} went to ticket ${main.first.ticket}.`
            : ""}{" "}
          Always confirm a win against the official Kerala Government Gazette before claiming.
        </p>
      ) : (
        <p>The previous result is not available right now. See <Link href="/">today&apos;s Kerala lottery result</Link>.</p>
      )}

      {draws.map((draw) => (
        <section key={`${draw.lottery_code}-${draw.draw_date}`} style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0B3C5D", margin: "16px 0 8px" }}>
            {draw.draw_name} {draw.draw_code} result {formatDrawDateDotted(draw.draw_date)}: full winners list
          </h2>
          <PrizeTable draw={draw} />
          <p style={{ margin: "8px 0 0" }}>
            <Link href={getLotteryUrl(draw.lottery_code, draw.draw_date)} style={{ color: "#0B3C5D", fontWeight: 700 }}>
              {draw.draw_name} {draw.draw_code} result page with PDF
            </Link>
            {" · "}
            <Link href="/search" style={{ color: "#0B3C5D", fontWeight: 700 }}>
              Check your ticket number
            </Link>
          </p>
        </section>
      ))}

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0B3C5D", margin: "16px 0 8px" }}>
          Kerala lottery result today
        </h2>
        <p style={{ margin: 0 }}>
          Today&apos;s draw is live from 3 PM (bumpers from 2 PM):{" "}
          <Link href="/" style={{ color: "#0B3C5D", fontWeight: 700 }}>
            Kerala lottery result today live
          </Link>
          .
        </p>
      </section>

      {earlier.length > 0 && (
        <section>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0B3C5D", margin: "16px 0 8px" }}>
            Previous Kerala lottery results
          </h2>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {earlier.map((draw) => (
              <li key={`${draw.lottery_code}-${draw.draw_date}`}>
                <Link href={getLotteryUrl(draw.lottery_code, draw.draw_date)} style={{ color: "#0B3C5D" }}>
                  {draw.draw_name} {draw.draw_code} result {formatDrawDateDotted(draw.draw_date)}
                </Link>
                {isRealTicket(draw.first?.ticket) ? ` – 1st prize ${draw.first.ticket}` : ""}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
