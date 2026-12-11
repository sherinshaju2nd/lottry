import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CHART_BASE_PATH,
  SITE_URL,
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
  monthLabel,
  temporalCoverageOf,
  type Crumb,
} from "../../ChartSections";

/** "Kerala lottery result chart {Month} {Year}": every draw of one month with the 1st prize winner. */
export const revalidate = 3600;
export const dynamicParams = true;
export const generateStaticParams = async (): Promise<{ year: string; month: string }[]> => [];

interface MonthPageProps {
  params: Promise<{ year: string; month: string }>;
}

const resolveParams = async (params: MonthPageProps["params"]): Promise<{ year: number; month: number } | null> => {
  const { year: rawYear, month: rawMonth } = await params;
  const year = parseChartYear(rawYear);
  const month = year === null ? null : parseChartMonth(year, rawMonth);
  return year === null || month === null ? null : { year, month };
};

export async function generateMetadata({ params }: MonthPageProps): Promise<Metadata> {
  const resolved = await resolveParams(params);
  if (!resolved) return { title: "Kerala Lottery Result Chart" };
  const { year, month } = resolved;
  const label = monthLabel(year, month);
  const rows = await getChartRowsForMonth(year, month);
  const pageUrl = `${SITE_URL}${getChartMonthPath(year, month)}`;
  const title = `Kerala Lottery Result Chart ${label}: All 1st Prize Winners`;
  const description = `Kerala lottery result chart for ${label}: ${rows.length} draws with date, lottery, draw code, 1st prize ticket and place, plus winners by district.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: pageUrl },
    // A month with no draws yet (e.g. the 1st of a month) stays out of the index.
    ...(rows.length === 0 ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url: pageUrl, siteName: "Kerala Lottery Result Today", type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ChartMonthPage({ params }: MonthPageProps) {
  const resolved = await resolveParams(params);
  if (!resolved) notFound();
  const { year, month } = resolved;
  const label = monthLabel(year, month);
  const path = getChartMonthPath(year, month);

  const [rows, { prev, next }, years] = await Promise.all([
    getChartRowsForMonth(year, month),
    getAdjacentMonths(year, month),
    getPublishedYears(),
  ]);
  const [latest] = rows;
  const oldest = rows.at(-1);

  const crumbs: Crumb[] = [
    { name: "Kerala Lottery Result Today", path: "/" },
    { name: "Result Chart", path: CHART_BASE_PATH },
    { name: String(year), path: getChartYearPath(year) },
    { name: label, path },
  ];
  const description = `Month-wise Kerala lottery result chart for ${label}: every draw with its date, lottery name, draw code, 1st prize winning ticket and selling place.`;

  return (
    <article style={ARTICLE_STYLE}>
      <ChartJsonLd
        crumbs={crumbs}
        name={`Kerala Lottery Result Chart ${label}`}
        description={description}
        path={path}
        temporalCoverage={temporalCoverageOf(year, month)}
        csvPath={rows.length > 0 ? getChartMonthCsvPath(year, month) : undefined}
      />
      <Breadcrumbs crumbs={crumbs} />

      <h1 style={H1_STYLE}>Kerala Lottery Result Chart {label}</h1>
      <p style={{ margin: "0 0 16px" }}>
        {latest && oldest
          ? `${rows.length} Kerala lottery draw${rows.length === 1 ? " was" : "s were"} held in ${label}, from ${formatDrawDateDotted(oldest.date)} to ${formatDrawDateDotted(latest.date)}. The latest was ${latest.drawName} ${latest.drawCode}${latest.ticket ? `, won by ticket ${latest.ticket}` : ""}. The table lists every draw with its 1st prize ticket; open a draw for the full winners list.`
          : `No Kerala lottery result has been published for ${label} yet. See today's result or the previous months below.`}
      </p>

      <ChartTable rows={rows} caption={`Kerala lottery results ${label} (newest first)`} />
      {rows.length > 0 && (
        <p style={{ margin: "8px 0 0" }}>
          <CsvLink year={year} month={month} />
        </p>
      )}

      {rows.length > 0 && <DistrictTable rows={rows} periodLabel={label} />}

      <nav aria-label="Result chart by month">
        <h2 style={H2_STYLE}>Other months</h2>
        <p style={{ margin: 0 }}>
          {prev ? (
            <Link href={getChartMonthPath(prev.year, prev.month)} style={LINK_STYLE}>
              ← {monthLabel(prev.year, prev.month)}
            </Link>
          ) : null}
          {prev && next ? " · " : ""}
          {next ? (
            <Link href={getChartMonthPath(next.year, next.month)} style={LINK_STYLE}>
              {monthLabel(next.year, next.month)} →
            </Link>
          ) : null}
          {prev || next ? " · " : ""}
          <Link href={getChartYearPath(year)} style={LINK_STYLE}>
            All months of {year}
          </Link>
        </p>
      </nav>

      <YearLinks years={years} current={year} />
      <MoreLinks />
    </article>
  );
}
