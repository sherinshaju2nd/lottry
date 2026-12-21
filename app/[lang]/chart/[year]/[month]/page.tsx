import type { Metadata } from "next";
import { DisplayAd, MultiplexAd } from "@/components/ads/Ads";
import { notFound } from "next/navigation";
import Link from "@/components/i18n/LocaleLink";
import {
  getAdjacentMonths,
  getChartMonthCsvPath,
  getChartMonthPath,
  getChartRowsForMonth,
  getChartYearPath,
  getPublishedYears,
  parseChartMonth,
  parseChartYear,
} from "@/lib/chartData";
import { formatDrawDateDotted } from "@/lib/drawIndexing";
import { getT, resolveLocale } from "@/lib/i18n/server";
import {
  ARTICLE_STYLE,
  Breadcrumbs,
  ChartJsonLd,
  ChartTable,
  CsvLink,
  DistrictTable,
  H1_STYLE,
  H2_STYLE,
  LINK_STYLE,
  MoreLinks,
  YearLinks,
  buildChartCrumbs,
  chartDrawLabel,
  monthLabel,
  temporalCoverageOf,
  buildChartMetadata,
} from "../../ChartSections";

/** "Kerala lottery result chart {Month} {Year}": every draw of one month with the 1st prize winner. */
// Daily fallback: a new draw or 1st prize refreshes its chart pages on demand (lib/drawRevalidation.ts).
export const revalidate = 86400;
export const dynamicParams = true;
export const generateStaticParams = async (): Promise<{ year: string; month: string }[]> => [];

type MonthPageProps = PageProps<"/[lang]/chart/[year]/[month]">;

const resolveParams = async (params: MonthPageProps["params"]): Promise<{ year: number; month: number } | null> => {
  const { year: rawYear, month: rawMonth } = await params;
  const year = parseChartYear(rawYear);
  const month = year === null ? null : parseChartMonth(year, rawMonth);
  return year === null || month === null ? null : { year, month };
};

export async function generateMetadata({ params }: MonthPageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getT(locale, "chart");
  const resolved = await resolveParams(params);
  if (!resolved) return { title: t("chartName") };
  const { year, month } = resolved;
  const label = monthLabel(locale, year, month);
  const rows = await getChartRowsForMonth(year, month);
  return buildChartMetadata({
    locale,
    path: getChartMonthPath(year, month),
    title: t("metaTitleMonth", { month: label }),
    description: t("metaDescriptionMonth", { month: label, count: rows.length }),
    // A month with no draws yet (e.g. the 1st of a month) stays out of the index.
    noindex: rows.length === 0,
  });
}

export default async function ChartMonthPage({ params }: MonthPageProps) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "chart");
  const resolved = await resolveParams(params);
  if (!resolved) notFound();
  const { year, month } = resolved;
  const label = monthLabel(locale, year, month);
  const path = getChartMonthPath(year, month);

  const [rows, { prev, next }, years] = await Promise.all([
    getChartRowsForMonth(year, month),
    getAdjacentMonths(year, month),
    getPublishedYears(),
  ]);
  const [latest] = rows;
  const oldest = rows.at(-1);

  const crumbs = buildChartCrumbs(locale, year, month);
  const description = t("datasetDescription", { period: label });

  return (
    <article style={ARTICLE_STYLE}>
      <ChartJsonLd
        locale={locale}
        crumbs={crumbs}
        name={t("h1", { period: label })}
        description={description}
        path={path}
        temporalCoverage={temporalCoverageOf(year, month)}
        csvPath={rows.length > 0 ? getChartMonthCsvPath(year, month) : undefined}
      />
      <Breadcrumbs crumbs={crumbs} locale={locale} />

      <h1 style={H1_STYLE}>{t("h1", { period: label })}</h1>
      <p style={{ margin: "0 0 16px" }}>
        {latest && oldest
          ? `${t(rows.length === 1 ? "monthIntroOne" : "monthIntroMany", {
              count: rows.length,
              month: label,
              from: formatDrawDateDotted(oldest.date),
              to: formatDrawDateDotted(latest.date),
            })} ${t("monthIntroLatest", {
              draw: chartDrawLabel(locale, latest),
              winner: latest.ticket ? t("monthIntroWinner", { ticket: latest.ticket }) : "",
            })}`
          : t("monthIntroEmpty", { month: label })}
      </p>

      <ChartTable rows={rows} caption={t("tableCaption", { period: label })} locale={locale} />
      {rows.length > 0 && (
        <p style={{ margin: "8px 0 0" }}>
          <CsvLink year={year} month={month} locale={locale} />
        </p>
      )}

      {rows.length > 0 && <DisplayAd variant="horizontal" />}

      {rows.length > 0 && <DistrictTable rows={rows} periodLabel={label} locale={locale} />}

      <nav aria-label={t("monthNavLabel")}>
        <h2 style={H2_STYLE}>{t("otherMonths")}</h2>
        <p style={{ margin: 0 }}>
          {prev ? (
            <Link href={getChartMonthPath(prev.year, prev.month)} style={LINK_STYLE}>
              ← {monthLabel(locale, prev.year, prev.month)}
            </Link>
          ) : null}
          {prev && next ? " · " : ""}
          {next ? (
            <Link href={getChartMonthPath(next.year, next.month)} style={LINK_STYLE}>
              {monthLabel(locale, next.year, next.month)} →
            </Link>
          ) : null}
          {prev || next ? " · " : ""}
          <Link href={getChartYearPath(year)} style={LINK_STYLE}>
            {t("allMonthsOf", { year })}
          </Link>
        </p>
      </nav>

      <YearLinks years={years} current={year} locale={locale} />
      <MoreLinks locale={locale} />
      {rows.length > 0 && <MultiplexAd />}
    </article>
  );
}
