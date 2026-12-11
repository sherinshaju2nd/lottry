import Link from "next/link";
import { getLotteryUrl } from "@/lib/supabase";
import { formatDrawDateDotted } from "@/lib/drawIndexing";
import {
  CHART_BASE_PATH,
  MONTH_NAMES,
  SITE_URL,
  countWinnersByDistrict,
  getChartMonthCsvPath,
  getChartMonthPath,
  getChartYearPath,
  type ChartRow,
} from "@/lib/chartData";

/** Shared server-rendered building blocks for /chart, /chart/{year} and /chart/{year}/{month}. */

export const ARTICLE_STYLE = {
  maxWidth: 960,
  margin: "0 auto",
  padding: "24px 16px 48px",
  color: "#1E293B",
  lineHeight: 1.6,
} as const;
export const H1_STYLE = { fontSize: "1.6rem", fontWeight: 900, color: "#0B3C5D", margin: "0 0 8px" } as const;
export const H2_STYLE = { fontSize: "1.2rem", fontWeight: 800, color: "#0B3C5D", margin: "20px 0 8px" } as const;
export const LINK_STYLE = { color: "#0B3C5D", fontWeight: 700 } as const;

const cellStyle = { padding: "8px 10px", borderBottom: "1px solid #E2E8F0", verticalAlign: "top" } as const;
const headRowStyle = { background: "#0B3C5D", color: "#FFFFFF", textAlign: "left" } as const;
const tableStyle = { width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" } as const;

export const monthLabel = (year: number, month: number): string => `${MONTH_NAMES[month - 1] ?? ""} ${year}`;

/** Last day (YYYY-MM-DD) of a month. */
const lastDayOfMonth = (year: number, month: number): string =>
  new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);

/** ISO 8601 interval for a month or a year, e.g. "2026-12-01/2026-12-31". */
export const temporalCoverageOf = (year: number, month?: number): string =>
  month
    ? `${year}-${String(month).padStart(2, "0")}-01/${lastDayOfMonth(year, month)}`
    : `${year}-01-01/${year}-12-31`;

export const ChartTable = ({ rows, caption }: { rows: ReadonlyArray<ChartRow>; caption: string }) => {
  if (rows.length === 0) return <p>No Kerala lottery results have been published for this period yet.</p>;
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={tableStyle}>
        <caption style={{ textAlign: "left", fontSize: "0.85rem", color: "#475569", paddingBottom: 6 }}>{caption}</caption>
        <thead>
          <tr style={headRowStyle}>
            <th scope="col" style={cellStyle}>Date</th>
            <th scope="col" style={cellStyle}>Day</th>
            <th scope="col" style={cellStyle}>Lottery &amp; draw code</th>
            <th scope="col" style={cellStyle}>1st prize ticket</th>
            <th scope="col" style={cellStyle}>Place</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ date, weekday, drawName, drawCode, lotteryCode, ticket, place }) => (
            <tr key={`${lotteryCode}-${date}-${drawCode}`}>
              <td style={{ ...cellStyle, whiteSpace: "nowrap" }}>
                <time dateTime={date}>{formatDrawDateDotted(date)}</time>
              </td>
              <td style={cellStyle}>{weekday}</td>
              <td style={cellStyle}>
                <Link href={getLotteryUrl(lotteryCode, date)} style={LINK_STYLE}>
                  {drawName} {drawCode}
                </Link>
              </td>
              <td style={{ ...cellStyle, fontWeight: 700, whiteSpace: "nowrap" }}>{ticket ?? "Not published"}</td>
              <td style={cellStyle}>{place ?? "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const DistrictTable = ({ rows, periodLabel }: { rows: ReadonlyArray<ChartRow>; periodLabel: string }) => {
  const counts = countWinnersByDistrict(rows);
  return (
    <section>
      <h2 style={H2_STYLE}>1st prize winners by district – {periodLabel}</h2>
      {counts.length === 0 ? (
        <p>The selling place of the 1st prize ticket is not listed for the draws in this period.</p>
      ) : (
        <>
          <p style={{ margin: "0 0 8px" }}>
            Counted from the place of the selling agent printed with each 1st prize result. Draws without a listed
            place are not counted.
          </p>
          <table style={{ ...tableStyle, maxWidth: 520 }}>
            <thead>
              <tr style={headRowStyle}>
                <th scope="col" style={cellStyle}>District</th>
                <th scope="col" style={cellStyle}>1st prize winners</th>
              </tr>
            </thead>
            <tbody>
              {counts.map(({ district, count }) => (
                <tr key={district}>
                  <th scope="row" style={{ ...cellStyle, textAlign: "left", fontWeight: 600 }}>{district}</th>
                  <td style={cellStyle}>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  );
};

export const CsvLink = ({ year, month }: { year: number; month: number }) => (
  <a href={getChartMonthCsvPath(year, month)} style={LINK_STYLE} download>
    Download {monthLabel(year, month)} chart (CSV)
  </a>
);

export const MonthLinks = ({ year, months }: { year: number; months: ReadonlyArray<number> }) => (
  <ul style={{ margin: 0, paddingLeft: 20, columns: "2 200px" }}>
    {months.map((month) => (
      <li key={month}>
        <Link href={getChartMonthPath(year, month)} style={{ color: "#0B3C5D" }}>
          Kerala lottery result chart {monthLabel(year, month)}
        </Link>
      </li>
    ))}
  </ul>
);

export const YearLinks = ({ years, current }: { years: ReadonlyArray<number>; current?: number }) => (
  <nav aria-label="Result chart by year">
    <h2 style={H2_STYLE}>Kerala lottery old results by year</h2>
    <p style={{ margin: 0 }}>
      {years.map((year, index) => (
        <span key={year}>
          {index > 0 ? " · " : ""}
          {year === current ? (
            <strong>{year}</strong>
          ) : (
            <Link href={getChartYearPath(year)} style={LINK_STYLE}>
              {year}
            </Link>
          )}
        </span>
      ))}
    </p>
  </nav>
);

export const MoreLinks = () => (
  <section>
    <h2 style={H2_STYLE}>Latest Kerala lottery results</h2>
    <ul style={{ margin: 0, paddingLeft: 20 }}>
      <li>
        <Link href="/" style={LINK_STYLE}>Kerala lottery result today (live)</Link>
      </li>
      <li>
        <Link href="/kerala-lottery-result-yesterday" style={LINK_STYLE}>Kerala lottery result yesterday</Link>
      </li>
      <li>
        <Link href={CHART_BASE_PATH} style={LINK_STYLE}>Kerala lottery result chart (this year)</Link>
      </li>
      <li>
        <Link href="/search" style={LINK_STYLE}>Check your ticket number</Link>
      </li>
    </ul>
    <p style={{ margin: "12px 0 0", fontSize: "0.9rem", color: "#475569" }}>
      This chart is a record of past results only. Lottery draws are random, so past winning numbers say nothing about
      future draws. Always confirm a win against the official Kerala Government Gazette before claiming.
    </p>
  </section>
);

export interface Crumb {
  name: string;
  path: string;
}

export const Breadcrumbs = ({ crumbs }: { crumbs: ReadonlyArray<Crumb> }) => (
  <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", marginBottom: 8 }}>
    {crumbs.map(({ name, path }, index) => (
      <span key={path}>
        {index > 0 ? " › " : ""}
        {index === crumbs.length - 1 ? (
          name
        ) : (
          <Link href={path} style={{ color: "#0B3C5D" }}>
            {name}
          </Link>
        )}
      </span>
    ))}
  </nav>
);

interface ChartJsonLdProps {
  crumbs: ReadonlyArray<Crumb>;
  name: string;
  description: string;
  path: string;
  temporalCoverage: string;
  /** Optional CSV path: adds a DataDownload distribution. */
  csvPath?: string;
}

export const ChartJsonLd = ({ crumbs, name, description, path, temporalCoverage, csvPath }: ChartJsonLdProps) => {
  const organization = { "@type": "Organization", name: "Kerala Lottery Result Today", url: SITE_URL };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(({ name: crumbName, path: crumbPath }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumbName,
        item: `${SITE_URL}${crumbPath === "/" ? "" : crumbPath}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name,
      description,
      url: `${SITE_URL}${path}`,
      temporalCoverage,
      spatialCoverage: { "@type": "Place", name: "Kerala, India" },
      keywords: ["Kerala lottery result chart", "Kerala lottery old results", "Kerala lottery 1st prize winners"],
      creator: organization,
      publisher: organization,
      isAccessibleForFree: true,
      ...(csvPath
        ? {
            distribution: [
              { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}${csvPath}` },
            ],
          }
        : {}),
    },
  ];
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
  );
};
