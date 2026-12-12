import fs from "fs";
import path from "path";
import { getAnnouncedBumperDraws, getLotteryUrl } from "@/lib/supabase";
import { formatDrawDateLong, getTodayIST } from "@/lib/drawIndexing";
import { LOCALE_META, PREFIXED_LOCALES } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";

const SITE_URL = "https://www.keralalotteryresultstoday.in";
const ANNOUNCED_DRAWS_TOKEN = "{{ANNOUNCED_BUMPER_DRAWS}}";

/** Markdown list of announced upcoming bumper draws, from lotteries.draw_date. */
const renderAnnouncedBumperDraws = async (): Promise<string> => {
  const draws = await getAnnouncedBumperDraws(getTodayIST());
  if (draws.length === 0) {
    return `- No bumper draw date is currently announced. See ${SITE_URL}/lotteries for the schedule.`;
  }
  return draws
    .map(({ code, name, date, drawTime, jackpot, ticketPrice }) => {
      const dateLong = formatDrawDateLong(date);
      const facts = [
        `Draw on ${dateLong} at ${drawTime} IST`,
        jackpot && `1st Prize ${jackpot}`,
        ticketPrice && `ticket ${ticketPrice}`,
      ].filter(Boolean);
      return `- [${name} (${code}) Result – ${dateLong}](${SITE_URL}${getLotteryUrl(code, date)}): ${facts.join(", ")}. Live winning numbers, prize chart and Result PDF.`;
    })
    .join("\n");
};

/** The site in other languages (same pages under a language prefix). */
const renderLanguageSection = (): string =>
  [
    "",
    "---",
    "",
    "## Other Languages",
    "Every page except the news articles (results, lottery pages, dated result pages, charts, ticket search, guides, FAQ, blog posts, about and legal pages) is also published in six Indian languages, at the same paths under a language prefix (for example /ml/karunya). Cite the page in the user's language when one exists.",
    ...PREFIXED_LOCALES.map((locale) => `- [${LOCALE_META[locale].englishName} (${LOCALE_META[locale].nativeName})](${localizedUrl(locale, "/")})`),
    "",
  ].join("\n");

/** Reads content/<file> and fills dynamic sections from the database. */
export const renderLlmsFile = async (fileName: "llms.txt" | "llms-full.txt"): Promise<string> => {
  const template = fs.readFileSync(path.join(process.cwd(), "content", fileName), "utf-8");
  const filled = template.includes(ANNOUNCED_DRAWS_TOKEN)
    ? template.replace(ANNOUNCED_DRAWS_TOKEN, await renderAnnouncedBumperDraws())
    : template;
  return `${filled.trimEnd()}\n${renderLanguageSection()}`;
};

/** Shared GET handler body for /llms.txt and /llms-full.txt. */
export const llmsTextResponse = async (fileName: "llms.txt" | "llms-full.txt"): Promise<Response> => {
  try {
    return new Response(await renderLlmsFile(fileName), {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err: unknown) {
    console.error(`[llms] Error rendering content/${fileName}:`, err instanceof Error ? err.message : String(err));
    return new Response("Not Found", { status: 404 });
  }
};
