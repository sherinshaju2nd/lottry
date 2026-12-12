import type { Metadata } from "next";
import { renderRich } from "@/components/i18n/RichText";
import Link from "@/components/i18n/LocaleLink";
import {
  BUMPER_LOTTERIES,
  WEEKLY_LOTTERIES,
  getLotteryUrl,
  resolveLotteryDisplayMeta,
  type StructuredDrawResult,
  type WeeklyLotteryItem,
} from "@/lib/supabase";
import { getCachedRecentDraws } from "@/lib/drawCache";
import { I18nProvider } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { formatIsoDate, formatCatalogWeekday, catalogWeekdayIndex } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale, localizeAmount } from "@/lib/i18n/server";
import { seasonLabel } from "./lotteryLabels";


// Latest-result links refresh hourly; result syncs also revalidate on demand.
export const revalidate = 3600;

const PAGE_PATH = "/lotteries";

export async function generateMetadata({ params }: LayoutProps<"/[lang]/lotteries">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getT(locale, "lotteries");
  if (locale === DEFAULT_LOCALE) {
    // English keeps the metadata it had before the language versions (plus hreflang).
    const title = t("metaTitle");
    const description = t("metaDescription");
    const url = localizedUrl(locale, PAGE_PATH);
    return withLanguageAlternates(
      {
        title: { absolute: title },
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, siteName: "Kerala Lottery Result Today", type: "website" },
        twitter: { card: "summary", title, description },
      },
      PAGE_PATH,
    );
  }
  return buildPageMetadata({
    locale,
    path: PAGE_PATH,
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    twitter: { card: "summary" },
  });
}

/** Newest stored draw per lottery code (draws come back newest first). */
const latestByCode = (draws: StructuredDrawResult[]): Map<string, StructuredDrawResult> =>
  draws.reduce((map, draw) => (map.has(draw.lottery_code) ? map : map.set(draw.lottery_code, draw)), new Map<string, StructuredDrawResult>());

const LatestCell = ({
  lottery,
  latest,
  locale,
}: {
  lottery: WeeklyLotteryItem;
  latest?: StructuredDrawResult;
  locale: Locale;
}) =>
  latest ? (
    <Link href={getLotteryUrl(lottery.code, latest.draw_date)} className="font-semibold text-sky-800 underline">
      {latest.draw_code || lottery.code} · {formatIsoDate(locale, latest.draw_date)}
    </Link>
  ) : (
    <Link href={getLotteryUrl(lottery.code)} className="font-semibold text-sky-800 underline">
      {getT(locale, "lotteries")("resultsArchive")}
    </Link>
  );

const LotteryTable = ({
  caption,
  firstColumn,
  rows,
  latest,
  locale,
}: {
  caption: string;
  firstColumn: string;
  rows: WeeklyLotteryItem[];
  latest: Map<string, StructuredDrawResult>;
  locale: Locale;
}) => {
  const t = getT(locale, "lotteries");
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th scope="col" className="px-3 py-2 align-bottom font-semibold">{firstColumn}</th>
            <th scope="col" className="px-3 py-2 align-bottom font-semibold">{t("colLottery")}</th>
            <th scope="col" className="px-3 py-2 align-bottom font-semibold">{t("colTicket")}</th>
            <th scope="col" className="px-3 py-2 align-bottom font-semibold">{t("colFirstPrize")}</th>
            <th scope="col" className="px-3 py-2 align-bottom font-semibold">{t("colLatest")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((lottery) => {
            const { jackpot, ticketPrice } = resolveLotteryDisplayMeta(lottery.code);
            const name = locale === DEFAULT_LOCALE ? lottery.name : getLotteryName(locale, lottery.code, lottery.name);
            return (
              <tr key={lottery.code} className="border-t border-slate-100 align-top">
                <td className="px-3 py-2 text-slate-700">
                  {lottery.draw_season
                    ? seasonLabel(locale, lottery.code, lottery.draw_season, t)
                    : formatCatalogWeekday(locale, lottery.day)}
                </td>
                <td className="px-3 py-2">
                  <Link href={getLotteryUrl(lottery.code)} className="font-bold text-slate-900 hover:underline">
                    {name}
                  </Link>{" "}
                  <span className="text-slate-500">
                    ({lottery.code}){locale === "ml" ? "" : ` · ${lottery.nameMl}`}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-700">{lottery.ticket_price ?? ticketPrice}</td>
                <td className="px-3 py-2 text-slate-700">{localizeAmount(locale, lottery.jackpot ?? jackpot)}</td>
                <td className="px-3 py-2">
                  <LatestCell lottery={lottery} latest={latest.get(lottery.code)} locale={locale} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

/**
 * /lotteries: the interactive list (page.tsx) renders in the browser, so this layout adds
 * server-rendered context: a heading, an intro, and a full schedule table with latest results.
 */
export default async function LotteriesLayout({ children, params }: LayoutProps<"/[lang]/lotteries">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "lotteries");
  const latest = latestByCode((await getCachedRecentDraws(60)).data);
  const dayIndex = (day: string): number => catalogWeekdayIndex(day);
  const weekly = [...WEEKLY_LOTTERIES].sort((a, b) => dayIndex(a.day) - dayIndex(b.day));

  return (
    <I18nProvider messages={getMessages(locale, ["lotteries"])}>
      <header className="mx-auto max-w-[900px] px-3 pt-5 sm:px-6">
        <h1 className="break-words text-2xl font-black text-[#0B3C5D] sm:text-3xl">{t("h1")}</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          {t("intro", { weekly: WEEKLY_LOTTERIES.length, bumper: BUMPER_LOTTERIES.length })}
        </p>
      </header>

      {children}

      <section aria-labelledby="lottery-schedule-heading" className="mx-auto max-w-[900px] px-3 pb-10 text-slate-800 sm:px-6">
        <h2 id="lottery-schedule-heading" className="mb-3 mt-6 text-xl font-extrabold text-slate-900">
          {t("weeklyScheduleHeading")}
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-slate-600">{t("weeklyScheduleText")}</p>
        <LotteryTable caption={t("weeklyCaption")} firstColumn={t("colDrawDay")} rows={weekly} latest={latest} locale={locale} />

        <h2 className="mb-3 mt-8 text-xl font-extrabold text-slate-900">{t("bumperHeading")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-slate-600">{t("bumperText")}</p>
        <LotteryTable
          caption={t("bumperCaption")}
          firstColumn={t("colSeason")}
          rows={BUMPER_LOTTERIES}
          latest={latest}
          locale={locale}
        />

        <p className="mt-6 text-xs leading-relaxed text-slate-500">
          {renderRich(t("footnote"), { values: {
            site: (
              <a
                href="https://statelottery.kerala.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sky-800 underline"
              >
                statelottery.kerala.gov.in
              </a>
            ),
            claimGuide: (
              <Link href="/claim" className="font-semibold text-sky-800 underline">
                {t("claimGuide")}
              </Link>
            ),
          } })}
        </p>
      </section>
    </I18nProvider>
  );
}
