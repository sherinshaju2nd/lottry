import { NextResponse } from "next/server";
import {
  supabase,
  WEEKLY_LOTTERIES,
  getLotterySlug,
} from "@/lib/supabase";
import { getAllBlogs, getBlogPath } from "@/data/blogs";
import { fetchArticlesForSitemap, getArticlePath, getCategoryMeta } from "@/lib/articles";
import { expireAtMidnightIST } from "@/lib/dayRollover";
// Refreshed on demand by result syncs (new draw / 1st prize) and admin article saves; expires at
// midnight IST.
export const revalidate = 86400;

function getTodayISTInfo() {
  const now = new Date();
  const istParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    weekday: "long",
  }).formatToParts(now);

  const day = istParts.find((p) => p.type === "day")?.value || "";
  const month = istParts.find((p) => p.type === "month")?.value || "";
  const year = istParts.find((p) => p.type === "year")?.value || "";
  const weekday = istParts.find((p) => p.type === "weekday")?.value || "";

  const formattedDate = `${day}.${month}.${year}`;
  const isoDate = `${year}-${month}-${day}`;

  return { formattedDate, isoDate, weekday };
}

export async function GET() {
  await expireAtMidnightIST();
  const baseUrl = "https://www.keralalotteryresultstoday.in";
  const { formattedDate, isoDate, weekday } = getTodayISTInfo();

  try {
    const { data: draws, error } = await supabase
      .from("draw_results")
      .select("draw_name, draw_code, lottery_code, draw_date, first_prize, created_at")
      .order("draw_date", { ascending: false })
      .limit(30);

    if (error || !draws) {
      throw error || new Error("Failed to load draws for RSS feed");
    }

    const todayDrawAlreadyRecorded = draws.some((d) => d.draw_date === isoDate);

    // Build today's active draw preview if not yet drawn (e.g. between 12:00 Midnight and 3:00 PM)
    let todayItemXml = "";
    if (!todayDrawAlreadyRecorded) {
      const fallback =
        WEEKLY_LOTTERIES.find((l) => l.day.toLowerCase() === weekday.toLowerCase()) ||
        WEEKLY_LOTTERIES[0];
      const todaySlug = getLotterySlug(fallback.code);
      const todayUrl = `${baseUrl}/${todaySlug}/${isoDate}`;
      const todayTitle = `LIVE: Kerala Lottery Result Today (${formattedDate}) | ${fallback.name} (${fallback.code}) Live Draw at 3:00 PM`;
      const todayDesc = `Today's Kerala State Lottery is ${fallback.name} (${fallback.nameMl}, ${fallback.code}) with a 1st Prize of ${fallback.jackpot || "₹1 Crore"}. Official live draw starts at 3:00 PM IST from Gorky Bhavan, Thiruvananthapuram. Check winning numbers and prize chart live.`;

      todayItemXml = `    <item>
      <title><![CDATA[${todayTitle}]]></title>
      <link>${todayUrl}</link>
      <guid isPermaLink="true">${todayUrl}</guid>
      <description><![CDATA[${todayDesc}]]></description>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <category>Kerala Lottery Today</category>
    </item>\n`;
    }

    const itemsXml = draws
      .map((draw: any) => {
        const slug = getLotterySlug(draw.lottery_code);
        const url = `${baseUrl}/${slug}/${draw.draw_date}`;
        let firstTicket = "";
        try {
          const fp = typeof draw.first_prize === "string" ? JSON.parse(draw.first_prize) : draw.first_prize;
          firstTicket = fp?.ticket || "";
        } catch {
          firstTicket = "";
        }
        const firstPrizeTicket = firstTicket ? ` | 1st Prize: ${firstTicket}` : "";
        const title = `${draw.draw_name} (${draw.draw_code || draw.lottery_code}) Results Today ${draw.draw_date}${firstPrizeTicket}`;
        const description = `Live Kerala State Lottery results for ${draw.draw_name} (${draw.draw_code || draw.lottery_code}) held on ${draw.draw_date}. Check winning ticket numbers, prize list breakdown, and gazette status.`;
        const pubDate = draw.created_at
          ? new Date(draw.created_at).toUTCString()
          : new Date(draw.draw_date).toUTCString();

        return `    <item>
      <title><![CDATA[${title}]]></title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description><![CDATA[${description}]]></description>
      <pubDate>${pubDate}</pubDate>
      <category>Kerala Lottery Results</category>
    </item>`;
      })
      .join("\n");

    const blogItemsXml = getAllBlogs()
      .map(({ slug, title, description, publishedDate, category }) => {
        const url = `${baseUrl}${getBlogPath(slug)}`;
        return `    <item>
      <title><![CDATA[${title}]]></title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description><![CDATA[${description}]]></description>
      <pubDate>${new Date(`${publishedDate}T09:00:00+05:30`).toUTCString()}</pubDate>
      <category>${category}</category>
    </item>`;
      })
      .join("\n");

    const cdata = (value: string) => value.replace(/]]>/g, "]]]]><![CDATA[>");
    const articleItemsXml = (await fetchArticlesForSitemap())
      .slice(0, 50)
      .map(({ slug, title, excerpt, category, published_at }) => {
        const url = `${baseUrl}${getArticlePath(slug)}`;
        return `    <item>
      <title><![CDATA[${cdata(title)}]]></title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description><![CDATA[${cdata(excerpt)}]]></description>
      <pubDate>${new Date(published_at ?? Date.now()).toUTCString()}</pubDate>
      <category>${getCategoryMeta(category).label}</category>
    </item>`;
      })
      .join("\n");

    const latestBuildDate = new Date().toUTCString();

    const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Kerala Lottery Result Today - Official Daily Live Results Feed</title>
    <link>${baseUrl}</link>
    <description>Daily updated Kerala state lottery draw results, winning numbers, prize charts, and pdf publications.</description>
    <language>en-IN</language>
    <lastBuildDate>${latestBuildDate}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
${todayItemXml}${itemsXml}
${articleItemsXml}
${blogItemsXml}
  </channel>
</rss>`;

    return new NextResponse(rssXml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (err: any) {
    return new NextResponse(
      `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Kerala Lottery</title><link>${baseUrl}</link><description>Daily Updates</description></channel></rss>`,
      {
        headers: { "Content-Type": "application/xml; charset=utf-8" },
      }
    );
  }
}
