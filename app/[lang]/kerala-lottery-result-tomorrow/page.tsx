import type { Metadata } from "next";
import { cache } from "react";
import { DisplayAd } from "@/components/ads/Ads";
import Link from "@/components/i18n/LocaleLink";
import { getCachedDrawSummariesForLottery, getCachedLotteries, getCachedPostponement } from "@/lib/drawCache";
import { addDaysISO, formatDrawDateDotted, getExpectedDrawCode, getTodayIST, weekdayOfISO } from "@/lib/drawIndexing";
import { SITE_URL, type Locale } from "@/lib/i18n/config";
import { formatIsoDate, formatWeekday } from "@/lib/i18n/format";
import { localizedUrl } from "@/lib/i18n/paths";
import { getT, localizeAmount, resolveLocale } from "@/lib/i18n/server";
import { WEEKLY_LOTTERIES } from "@/lib/lotteryCatalog";
import { getLotteryUrl } from "@/lib/lotterySlugs";
import { expireAtMidnightIST } from "@/lib/dayRollover";
import { resolveLotteryDisplayMeta, type LotteryRecord } from "@/lib/supabase";

/**
 * "Kerala lottery result tomorrow": tomorrow's (IST) draw, with a stable URL that can build up
 * ranking (the per-date pages change every day). The title also carries the dotted date, so
 * "kerala lottery result 22.12.2026" searches match it too. Lists the next 7 draw dates and the
 * announced bumper dates for "kerala lottery draw dates" / "bumper next date" searches.
 * Expires at midnight IST (lib/dayRollover.ts) and is refreshed on demand when a future draw
 * changes (postponement, lottery/bumper edits: lib/drawRevalidation.ts).
 */
export const revalidate = 86400;

const PAGE_PATH = "/kerala-lottery-result-tomorrow";
const DATE_TABLE_DAYS = 7;

type PageParams = PageProps<"/[lang]/kerala-lottery-result-tomorrow">;

interface ScheduledDraw {
  code: string;
  date: string;
  name: string;
  nameMl: string;
  weekday: string;
  /** "Sthree Sakthi SS-551", or the bare name when the draw number can't be trusted. */
  label: string;
  isBumper: boolean;
  drawTime: string;
  jackpot: string;
  ticketPrice: string;
  postponed: boolean;
}

/** Weekly draw and any announced bumper on one date. */
const drawsOnDate = (
  date: string,
  bumpers: LotteryRecord[],
  expectedCodes: Record<string, (date: string, weekday: string) => string | null>,
  records: LotteryRecord[],
): Omit<ScheduledDraw, "postponed">[] => {
  const weekday = weekdayOfISO(date);
  const weekly = WEEKLY_LOTTERIES.filter(({ day }) => day === weekday).map(({ code, name, nameMl }) => ({
    code,
    name,
    nameMl,
    isBumper: false,
    drawCode: expectedCodes[code]?.(date, weekday) ?? null,
  }));
  const bumper = bumpers
    .filter(({ draw_date }) => draw_date === date)
    .map(({ code, name, name_ml }) => ({ code, name, nameMl: name_ml ?? name, isBumper: true, drawCode: null }));

  return [...bumper, ...weekly].map(({ code, name, nameMl, isBumper, drawCode }) => {
    const meta = resolveLotteryDisplayMeta(code, records.find((record) => record.code === code));
    return {
      code,
      date,
      name,
      nameMl,
      weekday,
      label: drawCode ? `${name} ${drawCode}` : name,
      isBumper,
      drawTime: meta.drawTime,
      jackpot: meta.jackpot,
      ticketPrice: meta.ticketPrice,
    };
  });
};

interface TomorrowData {
  tomorrow: string;
  draws: ScheduledDraw[];
  /** Next DATE_TABLE_DAYS dates from tomorrow, one row per draw. */
  schedule: Omit<ScheduledDraw, "postponed">[];
  bumpers: LotteryRecord[];
}

const getTomorrowData = cache(async (): Promise<TomorrowData> => {
  const today = getTodayIST();
  const tomorrow = addDaysISO(today, 1);
  const [{ data: records }, ...history] = await Promise.all([
    getCachedLotteries(),
    ...WEEKLY_LOTTERIES.map(({ code }) => getCachedDrawSummariesForLottery(code, 3)),
  ]);
  const expectedCodes = Object.fromEntries(
    WEEKLY_LOTTERIES.map(({ code }, index) => [
      code,
      (date: string, weekday: string) => getExpectedDrawCode(code, date, history[index]?.data ?? [], weekday),
    ]),
  );
  const lastTableDate = addDaysISO(tomorrow, DATE_TABLE_DAYS - 1);
  const bumpers = records
    .filter(({ is_bumper, draw_date }) => is_bumper && draw_date && draw_date >= tomorrow)
    .sort((a, b) => (a.draw_date ?? "").localeCompare(b.draw_date ?? ""));
  const schedule = Array.from({ length: DATE_TABLE_DAYS }, (_, offset) => addDaysISO(tomorrow, offset)).flatMap((date) =>
    drawsOnDate(date, bumpers.filter(({ draw_date }) => (draw_date ?? "") <= lastTableDate), expectedCodes, records),
  );
  const tomorrowDraws = schedule.filter(({ date }) => date === tomorrow);
  const postponements = await Promise.all(tomorrowDraws.map(({ code }) => getCachedPostponement(tomorrow, code)));
  const draws = tomorrowDraws.map((draw, index) => ({ ...draw, postponed: postponements[index] !== null }));

  return { tomorrow, draws, schedule, bumpers };
});

const longDateOf = (locale: Locale, isoDate: string): string =>
  `${formatWeekday(locale, isoDate)}, ${formatIsoDate(locale, isoDate)}`;

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getT(locale, "tomorrow");
  const { tomorrow, draws } = await getTomorrowData();
  const [main] = draws;
  const date = formatDrawDateDotted(tomorrow);
  const baseTitle = t("metaTitle", { date });
  const title = main ? `${baseTitle}: ${draws.map(({ label }) => label).join(" & ")}` : baseTitle;
  const description = main
    ? t("metaDescription", {
        date,
        draw: main.label,
        time: main.drawTime,
        jackpot: localizeAmount(locale, main.jackpot),
        price: main.ticketPrice,
      })
    : t("metaDescriptionNoDraw", { date });
  const url = localizedUrl(locale, PAGE_PATH);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Kerala Lottery Result Today", type: "article", locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
  };
}

const CARD = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7";
const LINK = "font-bold text-[#0B3C5D] underline-offset-4 hover:underline";

export default async function KeralaLotteryResultTomorrowPage({ params }: PageParams) {
  await expireAtMidnightIST();
  const locale = await resolveLocale(params);
  const t = getT(locale, "tomorrow");
  const { tomorrow, draws, schedule, bumpers } = await getTomorrowData();
  const date = formatDrawDateDotted(tomorrow);
  const longDate = longDateOf(locale, tomorrow);
  const [main] = draws;
  const pageUrl = localizedUrl(locale, PAGE_PATH);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("homeCrumb"), item: localizedUrl(locale, "/") },
        { "@type": "ListItem", position: 2, name: t("pageName"), item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: t("datesHeading"),
      itemListElement: schedule.map(({ code, date: drawDate, label }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `Kerala Lottery Result ${formatDrawDateDotted(drawDate)}: ${label}`,
        url: `${SITE_URL}${getLotteryUrl(code, drawDate)}`,
      })),
    },
  ];

  return (
    <article className="mx-auto max-w-5xl px-4 pb-12 pt-5 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label={t("breadcrumbLabel")} className="mb-3 text-sm text-slate-500">
        <Link href="/" className={LINK}>
          {t("homeCrumb")}
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{t("crumb")}</span>
      </nav>

      <header className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-[#0B3C5D] px-5 py-5 text-white sm:px-7">
          <p className="text-sm font-semibold text-sky-100">{longDate}</p>
          <h1 className="mt-1 break-words text-2xl font-black leading-tight sm:text-3xl">
            {t("h1", { date })}
            {main ? ` – ${draws.map(({ label }) => label).join(" & ")}` : ""}
          </h1>
        </div>

        <div className="px-5 py-5 sm:px-7">
          <p className="max-w-3xl leading-relaxed text-slate-700">
            {main
              ? t("intro", { longDate, draws: draws.map(({ label, nameMl }) => `${label} (${nameMl})`).join(" and "), date, time: main.drawTime })
              : t("introNoDraw", { longDate })}{" "}
            {t("verifyNote")}
          </p>

          {draws
            .filter(({ postponed }) => postponed)
            .map(({ code, label }) => (
              <p key={code} role="status" className="mt-3 rounded-lg bg-amber-50 px-3 py-2 font-semibold text-amber-900">
                {t("postponed", { draw: label, date })}
              </p>
            ))}

          {main && (
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { term: t("factDrawTime"), detail: t("timeIst", { time: main.drawTime }) },
                { term: t("factFirstPrize"), detail: localizeAmount(locale, main.jackpot) },
                { term: t("factTicketPrice"), detail: main.ticketPrice },
                { term: t("factResultPdf"), detail: t("factResultPdfValue") },
              ].map(({ term, detail }) => (
                <div key={term} className="rounded-xl bg-slate-50 px-3 py-2.5">
                  <dt className="text-sm text-slate-500">{term}</dt>
                  <dd className="font-extrabold text-slate-900">{detail}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {draws.map(({ code, label }) => (
              <Link prefetch={false}
                key={code}
                href={getLotteryUrl(code, tomorrow)}
                className="inline-flex max-w-full items-center justify-center rounded-lg bg-[#0B3C5D] px-4 py-2 text-center font-bold text-white hover:bg-[#0F2C59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3C5D]"
              >
                {t("drawPageLink", { date, draw: label })}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {draws.map(({ code, label, nameMl, weekday, drawTime, isBumper }) => (
        <section key={code} aria-labelledby={`draw-${code}`} className={`mt-5 ${CARD}`}>
          <h2 id={`draw-${code}`} className="break-words text-lg font-extrabold text-[#0B3C5D] sm:text-xl">
            {t("drawHeading", { draw: label, date })}
          </h2>
          {!isBumper && <p className="mt-2 text-slate-700">{t("drawText", { draw: label, nameMl, weekday, time: drawTime })}</p>}
          <Link prefetch={false} href={getLotteryUrl(code, tomorrow)} className={`mt-3 inline-block ${LINK}`}>
            {t("drawPageLink", { date, draw: label })}
          </Link>
        </section>
      ))}

      {main && <DisplayAd variant="horizontal" />}

      <section aria-labelledby="draw-dates" className={`mt-5 ${CARD}`}>
        <h2 id="draw-dates" className="text-lg font-extrabold text-[#0B3C5D] sm:text-xl">
          {t("datesHeading")}
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[20rem] text-left">
            <caption className="sr-only">{t("datesCaption")}</caption>
            <thead className="border-b border-slate-200 text-sm text-slate-500">
              <tr>
                <th scope="col" className="py-2 pr-3 font-semibold">{t("colDate")}</th>
                <th scope="col" className="py-2 pr-3 font-semibold">{t("colDay")}</th>
                <th scope="col" className="py-2 font-semibold">{t("colLottery")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schedule.map(({ code, date: drawDate, label, isBumper }) => (
                <tr key={`${code}-${drawDate}`}>
                  <td className="py-2.5 pr-3 tabular-nums text-slate-700">{formatDrawDateDotted(drawDate)}</td>
                  <td className="py-2.5 pr-3 text-slate-700">{formatWeekday(locale, drawDate)}</td>
                  <td className="py-2.5">
                    <Link prefetch={false} href={getLotteryUrl(code, drawDate)} className={isBumper ? `${LINK} text-amber-800` : LINK}>
                      {label}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-5">
        <section aria-labelledby="bumper-dates" className={`${CARD} md:col-span-3`}>
          <h2 id="bumper-dates" className="text-base font-extrabold text-[#0B3C5D]">
            {t("bumperHeading")}
          </h2>
          {bumpers.length > 0 ? (
            <ul className="mt-2 divide-y divide-slate-100">
              {bumpers.map(({ code, name, draw_date: bumperDate = "" }) => {
                const meta = resolveLotteryDisplayMeta(code, bumpers.find((record) => record.code === code));
                return (
                  <li key={code} className="py-2.5">
                    <Link prefetch={false} href={getLotteryUrl(code, bumperDate)} className={LINK}>
                      {t("bumperItem", { name, date: formatDrawDateDotted(bumperDate), time: meta.drawTime })}
                    </Link>
                    <span className="block text-sm text-slate-500">{t("bumperJackpot", { jackpot: localizeAmount(locale, meta.jackpot) })}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-1 text-slate-600">{t("bumperNone")}</p>
          )}
          <Link href="/lotteries" className={`mt-3 inline-block ${LINK}`}>
            {t("scheduleLink")}
          </Link>
        </section>

        <section className={`${CARD} md:col-span-2`}>
          <h2 className="text-base font-extrabold text-[#0B3C5D]">{t("todayHeading")}</h2>
          <p className="mt-1 text-slate-600">{t("todayText")}</p>
          <Link
            href="/"
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-[#0B3C5D] px-4 py-2 text-center font-bold text-[#0B3C5D] hover:bg-sky-50"
          >
            {t("todayLink")}
          </Link>
          <Link href="/kerala-lottery-result-yesterday" className={`mt-3 block text-center ${LINK}`}>
            {t("yesterdayLink")}
          </Link>
        </section>
      </div>
    </article>
  );
}
