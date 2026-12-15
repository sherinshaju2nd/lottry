import type { Metadata } from "next";
import { DisplayAd, MultiplexAd } from "@/components/ads/Ads";
import { renderRich } from "@/components/i18n/RichText";
import { cache } from "react";
import Link from "@/components/i18n/LocaleLink";
import { getLotteryUrl, resolveLotteryDisplayMeta, type StructuredDrawResult } from "@/lib/supabase";
import { getCachedDrawsForDate, getCachedRecentDraws } from "@/lib/drawCache";
import { formatDrawDateDotted, getTodayIST } from "@/lib/drawIndexing";
import { PRIZE_TIERS, type PrizeTierKey } from "@/lib/drawTickets";
import { TicketStub } from "@/components/TicketStub";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL, type Locale } from "@/lib/i18n/config";
import { formatIsoDate, formatWeekday, intlLocale } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getT, resolveLocale, localizeAmount } from "@/lib/i18n/server";
import type { MessageKey } from "@/lib/i18n/messages";


/**
 * "Kerala lottery result yesterday": yesterday's (IST) draw with the full winners list.
 * If there was no draw yesterday (holiday / postponement), it shows the latest draw before today
 * and says so. Refreshed by the 00:15 IST midnight job (/api/cron/midnight) and every 5 minutes.
 */
export const revalidate = 300;

const PAGE_PATH = "/kerala-lottery-result-yesterday";

type PageParams = PageProps<"/[lang]/kerala-lottery-result-yesterday">;

const shiftDate = (isoDate: string, days: number): string =>
  new Date(Date.parse(`${isoDate}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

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

/** Lottery name in the page language (English keeps the stored draw name). */
const lotteryNameOf = (locale: Locale, { lottery_code, draw_name }: StructuredDrawResult): string =>
  locale === DEFAULT_LOCALE ? draw_name : getLotteryName(locale, lottery_code, draw_name);

const drawLabelOf = (locale: Locale, draw: StructuredDrawResult): string =>
  `${lotteryNameOf(locale, draw)} ${draw.draw_code}`;

/** "Saturday, 12 December 2026" in the page language. */
const longDateOf = (locale: Locale, isoDate: string): string =>
  `${formatWeekday(locale, isoDate)}, ${formatIsoDate(locale, isoDate)}`;

const tierLabelKey = (key: PrizeTierKey): MessageKey<"common"> =>
  key === "consolation" ? "prizeConsolation" : `prize${key}`;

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

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getT(locale, "yesterday");
  const { yesterday, shownDate, draws } = await getYesterdayData();
  const [main] = draws;
  const dotted = formatDrawDateDotted(shownDate ?? yesterday);
  const ticket = isRealTicket(main?.first?.ticket) ? main.first.ticket : "";
  const jackpot = localizeAmount(locale, main ? resolveLotteryDisplayMeta(main.lottery_code).jackpot : "₹1 Crore");
  const baseTitle = t("metaTitle", { date: dotted });

  const title = main ? `${baseTitle}: ${drawLabelOf(locale, main)}${ticket ? ` – ${ticket}` : ""}` : baseTitle;
  const description = main
    ? t("metaDescription", {
        date: dotted,
        draw: drawLabelOf(locale, main),
        winner: ticket ? t("metaDescriptionWinner", { amount: jackpot, ticket }) : "",
      })
    : t("metaDescriptionNoDraw", { date: dotted });

  if (locale === DEFAULT_LOCALE) {
    // English keeps the metadata it had before the language versions (plus hreflang).
    const url = localizedUrl(locale, PAGE_PATH);
    return withLanguageAlternates(
      {
        title: { absolute: title },
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, siteName: "Kerala Lottery Result Today", type: "article", locale: "en_IN" },
        twitter: { card: "summary_large_image", title, description },
      },
      PAGE_PATH,
    );
  }

  return buildPageMetadata({
    locale,
    path: PAGE_PATH,
    title: { absolute: title },
    description,
    openGraph: { type: "article" },
  });
}

const isKnownPlace = (value?: string | null): value is string =>
  Boolean(value?.trim()) && !/^(n\/a|nan|na|-|null)$/i.test(value?.trim() ?? "");

/** Prize tiers with their published numbers (1st prize first, as on the official result). */
const getPrizeRows = (draw: StructuredDrawResult) =>
  PRIZE_TIERS.map(({ key, defaultAmount }) => ({
    key,
    amount: formatAmount(draw.prizes?.amounts?.[key] ?? defaultAmount),
    tickets:
      key === "1st" ? (isRealTicket(draw.first?.ticket) ? [draw.first.ticket] : []) : (draw.prizes?.[key] ?? []),
  })).filter(({ tickets }) => tickets.length > 0);

/** Full winners list: one block per prize tier, numbers as ticket stubs in a responsive grid. */
const PrizeList = ({ draw, locale }: { draw: StructuredDrawResult; locale: Locale }) => {
  const t = getT(locale, "yesterday");
  const tc = getT(locale, "common");
  const rows = getPrizeRows(draw).filter(({ key }) => key !== "1st");
  if (rows.length === 0) {
    return <p className="text-slate-600">{t("prizeListPending")}</p>;
  }
  return (
    <div className="divide-y divide-slate-100">
      {rows.map(({ key, amount, tickets }) => {
        const label = tc(tierLabelKey(key));
        const shortNumbers = tickets.every((ticket) => ticket.trim().length <= 4);
        return (
          <section key={key} aria-label={`${label} ${amount}`} className="py-4 first:pt-0 last:pb-0">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="min-w-0 font-extrabold text-slate-900">{label}</h3>
              <span className="text-sm font-bold text-[#0B3C5D]">
                {amount}
                {tickets.length > 1 ? (
                  <span className="font-normal text-slate-500"> ({tc("numbersCount", { count: tickets.length })})</span>
                ) : null}
              </span>
            </div>
            <ul
              className={`grid gap-1.5 ${
                shortNumbers ? "grid-cols-5 sm:grid-cols-8 md:grid-cols-10" : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
              }`}
            >
              {tickets.map((ticket, index) => (
                <li key={`${ticket}-${index}`} className="flex">
                  <TicketStub ticket={ticket} size="sm" fill />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
};

export default async function KeralaLotteryResultYesterdayPage({ params }: PageParams) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "yesterday");
  const tc = getT(locale, "common");
  const { yesterday, shownDate, draws, recent } = await getYesterdayData();
  const isYesterday = shownDate === yesterday;
  const shown = shownDate ?? yesterday;
  const dotted = formatDrawDateDotted(shown);
  const dashed = dotted.replace(/\./g, "-");
  const [main] = draws;
  const earlier = recent.filter(({ draw_date }) => draw_date < shown).slice(0, 7);
  const pageUrl = localizedUrl(locale, PAGE_PATH);
  const mainJackpot = main ? localizeAmount(locale, resolveLotteryDisplayMeta(main.lottery_code).jackpot) : "";
  const isEnglish = locale === DEFAULT_LOCALE;
  const drawLabels = draws.map((draw) => drawLabelOf(locale, draw));
  const drawList = isEnglish
    ? drawLabels.join(" and ")
    : new Intl.ListFormat(intlLocale(locale), { type: "conjunction" }).format(drawLabels);
  // English JSON-LD stays as it was before the language versions (no inLanguage / @id).
  const organizationId = isEnglish ? {} : { "@id": `${SITE_URL}/#organization` };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("homeCrumb"), item: localizedUrl(locale, "/") },
        { "@type": "ListItem", position: 2, name: t("pageName"), item: pageUrl },
      ],
    },
    ...(main
      ? [
          {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: `${t("pageName")} ${dotted}: ${drawLabelOf(locale, main)}`,
            ...(isEnglish ? {} : { inLanguage: LOCALE_META[locale].bcp47 }),
            datePublished: main.created_at ?? `${shown}T15:00:00+05:30`,
            dateModified: main.created_at ?? `${shown}T16:00:00+05:30`,
            mainEntityOfPage: pageUrl,
            image: [`${SITE_URL}/og-image.png`],
            author: { "@type": "Organization", ...organizationId, name: "Kerala Lottery Result Today", url: SITE_URL },
            publisher: {
              "@type": "Organization",
              ...organizationId,
              name: "Kerala Lottery Result Today",
              logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-master-1024.png` },
            },
          },
        ]
      : []),
  ];

  return (
    <article className="mx-auto max-w-5xl px-4 pb-12 pt-5 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label={t("breadcrumbLabel")} className="mb-3 text-sm text-slate-500">
        <Link href="/" className="font-semibold text-[#0B3C5D] underline-offset-4 hover:underline">
          {t("homeCrumb")}
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{tc("yesterday")}</span>
      </nav>

      {/* Headline card */}
      <header className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-[#0B3C5D] px-5 py-5 text-white sm:px-7">
          <p className="text-sm font-semibold text-sky-100">
            {main
              ? isYesterday
                ? longDateOf(locale, shown)
                : t("latestDraw", { date: longDateOf(locale, shown) })
              : formatIsoDate(locale, yesterday)}
          </p>
          <h1 className="mt-1 break-words text-2xl font-black leading-tight sm:text-3xl">
            {t("h1", { date: dashed })}
            {main ? ` – ${drawLabelOf(locale, main)}` : ""}
          </h1>
        </div>

        <div className="px-5 py-5 sm:px-7">
          {main && isRealTicket(main.first?.ticket) && (
            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div>
                <p className="text-sm text-slate-500">{t("firstPrizeAmount", { amount: mainJackpot })}</p>
                <TicketStub ticket={main.first.ticket} size="lg" />
              </div>
              {isKnownPlace(main.first?.location) && (
                <div className="min-w-0">
                  <p className="text-sm text-slate-500">{t("soldAt")}</p>
                  <p className="font-bold text-slate-900">{main.first.location}</p>
                </div>
              )}
            </div>
          )}

          {main ? (
            <p className="max-w-3xl leading-relaxed text-slate-700">
              {isYesterday
                ? t("introYesterday", { date: longDateOf(locale, shown), draws: drawList })
                : t("introNoDraw", {
                    yesterday: formatIsoDate(locale, yesterday),
                    draw: drawLabelOf(locale, main),
                    date: longDateOf(locale, shown),
                  })}{" "}
              {isRealTicket(main.first?.ticket) ? t("introWinner", { amount: mainJackpot, ticket: main.first.ticket }) : ""}{" "}
              {t("verifyNote")}
            </p>
          ) : (
            <p className="text-slate-700">
              {renderRich(t("notAvailable"), { values: {
                link: (
                  <Link href="/" className="font-bold text-[#0B3C5D] underline">
                    {t("todayResultLink")}
                  </Link>
                ),
              } })}
            </p>
          )}

          {main && (
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link
                href={getLotteryUrl(main.lottery_code, main.draw_date)}
                className="inline-flex max-w-full items-center rounded-lg bg-[#0B3C5D] px-4 py-2 font-bold text-white hover:bg-[#0F2C59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3C5D]"
              >
                {t("resultPageLink", { draw: drawLabelOf(locale, main) })}
              </Link>
              <Link href="/search" className="font-bold text-[#0B3C5D] underline-offset-4 hover:underline">
                {t("checkTicket")}
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Full winners list per draw */}
      {draws.map((draw) => (
        <section
          key={`${draw.lottery_code}-${draw.draw_date}`}
          aria-labelledby={`winners-${draw.lottery_code}`}
          className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <h2 id={`winners-${draw.lottery_code}`} className="mb-4 break-words text-lg font-extrabold text-[#0B3C5D] sm:text-xl">
            {t("winnersHeading", { draw: drawLabelOf(locale, draw), date: formatDrawDateDotted(draw.draw_date) })}
          </h2>
          <PrizeList draw={draw} locale={locale} />
        </section>
      ))}

      {main && <DisplayAd variant="horizontal" />}

      <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-5">
        {/* Today */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
          <h2 className="text-base font-extrabold text-[#0B3C5D]">{t("todayHeading")}</h2>
          <p className="mt-1 text-slate-600">{t("todayText")}</p>
          <Link
            href="/"
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-[#0B3C5D] px-4 py-2 text-center font-bold text-[#0B3C5D] hover:bg-sky-50"
          >
            {t("todayLink")}
          </Link>
        </section>

        {/* Previous results */}
        {earlier.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-3">
            <h2 className="text-base font-extrabold text-[#0B3C5D]">{t("previousHeading")}</h2>
            <ul className="mt-2 divide-y divide-slate-100">
              {earlier.map((draw) => (
                <li key={`${draw.lottery_code}-${draw.draw_date}`}>
                  <Link
                    href={getLotteryUrl(draw.lottery_code, draw.draw_date)}
                    className="flex items-center justify-between gap-3 py-2.5 hover:bg-slate-50 sm:grid sm:grid-cols-[5.5rem_1fr_auto]"
                  >
                    <span className="hidden text-sm tabular-nums text-slate-500 sm:inline">{formatDrawDateDotted(draw.draw_date)}</span>
                    <span className="min-w-0 font-semibold text-slate-800">
                      {lotteryNameOf(locale, draw)} <span className="text-slate-500">{draw.draw_code}</span>
                      <span className="sr-only"> {t("resultSr")}</span>
                      <span className="block text-sm font-normal tabular-nums text-slate-500 sm:hidden">
                        {formatDrawDateDotted(draw.draw_date)}
                      </span>
                    </span>
                    {isRealTicket(draw.first?.ticket) ? <TicketStub ticket={draw.first.ticket} /> : <span />}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/chart" className="mt-3 inline-block font-bold text-[#0B3C5D] underline-offset-4 hover:underline">
              {t("chartLink")}
            </Link>
          </section>
        )}
      </div>

      {main && <MultiplexAd />}
    </article>
  );
}
