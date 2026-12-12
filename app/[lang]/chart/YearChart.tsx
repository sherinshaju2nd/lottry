import type { Metadata } from "next";
import Link from "@/components/i18n/LocaleLink";
import {
  CHART_BASE_PATH,
  getChartMonthPath,
  getChartRowsForMonth,
  getPublishedMonthsOfYear,
  getPublishedYears,
  type ChartRow,
} from "@/lib/chartData";
import type { Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { getT } from "@/lib/i18n/server";
import {
  ARTICLE_STYLE,
  Breadcrumbs,
  ChartJsonLd,
  ChartTable,
  CsvLink,
  DistrictTable,
  H1_STYLE,
  H2_STYLE,
  MonthLinks,
  MoreLinks,
  YearLinks,
  buildChartCrumbs,
  chartDrawLabel,
  monthLabel,
  temporalCoverageOf,
} from "./ChartSections";

/**
 * One year of the result chart. Used by /chart (current year, latest months in full, the rest as
 * links) and /chart/{year} (every month in full).
 */

interface YearChartOptions {
  locale: Locale;
  year: number;
  /** "/chart" for the overview, "/chart/{year}" for a year page. */
  path: string;
  /** How many of the newest months are shown as full tables; the rest are listed as links. */
  fullMonths?: number;
}

export const buildYearChartMetadata = async ({ locale, year, path }: YearChartOptions): Promise<Metadata> => {
  const t = getT(locale, "chart");
  const months = await getPublishedMonthsOfYear(year);
  return buildPageMetadata({
    locale,
    path,
    title: { absolute: t("metaTitleYear", { year }) },
    description: t("metaDescriptionYear", { year }),
    ...(months.length === 0 ? { robots: { index: false, follow: true } } : {}),
  });
};

export const YearChart = async ({ locale, year, path, fullMonths }: YearChartOptions) => {
  const t = getT(locale, "chart");
  const [months, years] = await Promise.all([getPublishedMonthsOfYear(year), getPublishedYears()]);
  const rowsByMonth: Array<{ month: number; rows: ChartRow[] }> = await Promise.all(
    months.map(async (month) => ({ month, rows: await getChartRowsForMonth(year, month) })),
  );
  const shownInFull = fullMonths === undefined ? rowsByMonth : rowsByMonth.slice(0, fullMonths);
  const asLinks = fullMonths === undefined ? [] : rowsByMonth.slice(fullMonths).map(({ month }) => month);
  const allRows = rowsByMonth.flatMap(({ rows }) => rows);
  const [latest] = allRows;
  const isOverview = path === CHART_BASE_PATH;

  const crumbs = buildChartCrumbs(locale, isOverview ? undefined : year);
  const description = t("datasetDescription", { period: year });

  return (
    <article style={ARTICLE_STYLE}>
      <ChartJsonLd
        locale={locale}
        crumbs={crumbs}
        name={t("h1", { period: year })}
        description={description}
        path={path}
        temporalCoverage={temporalCoverageOf(year)}
      />
      <Breadcrumbs crumbs={crumbs} locale={locale} />

      <h1 style={H1_STYLE}>{t("h1", { period: year })}</h1>
      <p style={{ margin: "0 0 16px" }}>
        {latest
          ? t("yearIntro", {
              count: allRows.length,
              year,
              draw: chartDrawLabel(locale, latest),
              winner: latest.ticket ? t("yearIntroWinner", { ticket: latest.ticket }) : "",
            })
          : t("yearIntroEmpty", { year })}
      </p>

      {shownInFull.map(({ month, rows }) => (
        <section key={month} aria-labelledby={`chart-${year}-${month}`}>
          <h2 id={`chart-${year}-${month}`} style={H2_STYLE}>
            <Link href={getChartMonthPath(year, month)} style={{ color: "inherit" }}>
              {t("monthHeading", { month: monthLabel(locale, year, month) })}
            </Link>
          </h2>
          <ChartTable rows={rows} caption={t("tableCaption", { period: monthLabel(locale, year, month) })} locale={locale} />
          {rows.length > 0 && (
            <p style={{ margin: "6px 0 0", fontSize: "0.9rem" }}>
              <CsvLink year={year} month={month} locale={locale} />
            </p>
          )}
        </section>
      ))}

      {asLinks.length > 0 && (
        <section>
          <h2 style={H2_STYLE}>{t("earlierMonths", { year })}</h2>
          <MonthLinks year={year} months={asLinks} locale={locale} />
        </section>
      )}

      {allRows.length > 0 && <DistrictTable rows={allRows} periodLabel={String(year)} locale={locale} />}

      <YearLinks years={years} current={year} locale={locale} />
      <MoreLinks locale={locale} />
    </article>
  );
};
