import type { Metadata } from "next";
import Link from "next/link";
import {
  CHART_BASE_PATH,
  SITE_URL,
  getChartMonthPath,
  getChartRowsForMonth,
  getChartYearPath,
  getPublishedMonthsOfYear,
  getPublishedYears,
  type ChartRow,
} from "@/lib/chartData";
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
  monthLabel,
  temporalCoverageOf,
  type Crumb,
} from "./ChartSections";

/**
 * One year of the result chart. Used by /chart (current year, latest months in full, the rest as
 * links) and /chart/{year} (every month in full).
 */

interface YearChartOptions {
  year: number;
  /** "/chart" for the overview, "/chart/{year}" for a year page. */
  path: string;
  /** How many of the newest months are shown as full tables; the rest are listed as links. */
  fullMonths?: number;
}

export const buildYearChartMetadata = async ({ year, path }: YearChartOptions): Promise<Metadata> => {
  const months = await getPublishedMonthsOfYear(year);
  const pageUrl = `${SITE_URL}${path}`;
  const title = `Kerala Lottery Result Chart ${year}: Month-Wise 1st Prize Winners`;
  const description = `Kerala lottery result chart ${year}: month-wise table of every draw with date, draw code, 1st prize ticket and place. Old results and winners by district.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: pageUrl },
    ...(months.length === 0 ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url: pageUrl, siteName: "Kerala Lottery Result Today", type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
  };
};

export const YearChart = async ({ year, path, fullMonths }: YearChartOptions) => {
  const [months, years] = await Promise.all([getPublishedMonthsOfYear(year), getPublishedYears()]);
  const rowsByMonth: Array<{ month: number; rows: ChartRow[] }> = await Promise.all(
    months.map(async (month) => ({ month, rows: await getChartRowsForMonth(year, month) })),
  );
  const shownInFull = fullMonths === undefined ? rowsByMonth : rowsByMonth.slice(0, fullMonths);
  const asLinks = fullMonths === undefined ? [] : rowsByMonth.slice(fullMonths).map(({ month }) => month);
  const allRows = rowsByMonth.flatMap(({ rows }) => rows);
  const [latest] = allRows;
  const isOverview = path === CHART_BASE_PATH;

  const crumbs: Crumb[] = [
    { name: "Kerala Lottery Result Today", path: "/" },
    { name: "Result Chart", path: CHART_BASE_PATH },
    ...(isOverview ? [] : [{ name: String(year), path: getChartYearPath(year) }]),
  ];
  const description = `Month-wise Kerala lottery result chart for ${year}: every draw with its date, lottery name, draw code, 1st prize winning ticket and selling place.`;

  return (
    <article style={ARTICLE_STYLE}>
      <ChartJsonLd
        crumbs={crumbs}
        name={`Kerala Lottery Result Chart ${year}`}
        description={description}
        path={path}
        temporalCoverage={temporalCoverageOf(year)}
      />
      <Breadcrumbs crumbs={crumbs} />

      <h1 style={H1_STYLE}>Kerala Lottery Result Chart {year}</h1>
      <p style={{ margin: "0 0 16px" }}>
        {latest
          ? `${allRows.length} Kerala lottery draws have been published for ${year} so far, month by month below (newest first). The latest is ${latest.drawName} ${latest.drawCode}${latest.ticket ? `, whose 1st prize went to ticket ${latest.ticket}` : ""}. Each row shows the date, day, lottery and draw code, the 1st prize ticket and the selling place; open a draw for the full winners list.`
          : `No Kerala lottery result for ${year} has been published yet. Older results are listed by year below.`}
      </p>

      {shownInFull.map(({ month, rows }) => (
        <section key={month} aria-labelledby={`chart-${year}-${month}`}>
          <h2 id={`chart-${year}-${month}`} style={H2_STYLE}>
            <Link href={getChartMonthPath(year, month)} style={{ color: "inherit" }}>
              Kerala lottery result chart {monthLabel(year, month)}
            </Link>
          </h2>
          <ChartTable rows={rows} caption={`Kerala lottery results ${monthLabel(year, month)} (newest first)`} />
          {rows.length > 0 && (
            <p style={{ margin: "6px 0 0", fontSize: "0.9rem" }}>
              <CsvLink year={year} month={month} />
            </p>
          )}
        </section>
      ))}

      {asLinks.length > 0 && (
        <section>
          <h2 style={H2_STYLE}>Earlier months of {year}</h2>
          <MonthLinks year={year} months={asLinks} />
        </section>
      )}

      {allRows.length > 0 && <DistrictTable rows={allRows} periodLabel={String(year)} />}

      <YearLinks years={years} current={year} />
      <MoreLinks />
    </article>
  );
};
