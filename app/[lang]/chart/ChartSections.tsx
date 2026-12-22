import type { Metadata } from "next";
import Link from "@/components/i18n/LocaleLink";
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
import { type Locale } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { getT, type Translator } from "@/lib/i18n/server";

/** Shared server-rendered building blocks for /chart, /chart/{year} and /chart/{year}/{month}. */

export const ARTICLE_STYLE = {
  maxWidth: 960,
  margin: "0 auto",
  padding: "24px 16px 48px",
  color: "#1E293B",
  lineHeight: 1.6,
  overflowWrap: "break-word",
} as const;
export const H1_STYLE = { fontSize: "1.6rem", fontWeight: 900, color: "#0B3C5D", margin: "0 0 8px" } as const;
export const H2_STYLE = { fontSize: "1.2rem", fontWeight: 800, color: "#0B3C5D", margin: "20px 0 8px" } as const;
export const LINK_STYLE = { color: "#0B3C5D", fontWeight: 700 } as const;

const cellStyle = { padding: "8px 10px", borderBottom: "1px solid #E2E8F0", verticalAlign: "top" } as const;
const headCellStyle = { ...cellStyle, verticalAlign: "bottom" } as const;
const headRowStyle = { background: "#0B3C5D", color: "#FFFFFF", textAlign: "left" } as const;
const tableStyle = { width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" } as const;

/** "December 2026" (English keeps the catalogue month names). */
export const monthLabel = (locale: Locale, year: number, month: number): string =>
  `${MONTH_NAMES[month - 1] ?? ""} ${year}`;

/** Lottery name of a chart row (English keeps the stored draw name). */
export const chartLotteryName = (locale: Locale, { lotteryCode, drawName }: Pick<ChartRow, "lotteryCode" | "drawName">): string =>
  drawName;

/** "Karunya KR-779". */
export const chartDrawLabel = (locale: Locale, row: Pick<ChartRow, "lotteryCode" | "drawName" | "drawCode">): string =>
  `${chartLotteryName(locale, row)} ${row.drawCode}`;

/** District names from lib/chartData ("Thrissur", OTHER_PLACE_LABEL); English keeps them as stored. */
const districtLabel = (locale: Locale, t: Translator<"chart">, district: string): string =>
  district;

/** Last day (YYYY-MM-DD) of a month. */
const lastDayOfMonth = (year: number, month: number): string =>
  new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);

/** ISO 8601 interval for a month or a year, e.g. "2026-12-01/2026-12-31". */
export const temporalCoverageOf = (year: number, month?: number): string =>
  month
    ? `${year}-${String(month).padStart(2, "0")}-01/${lastDayOfMonth(year, month)}`
    : `${year}-01-01/${year}-12-31`;

export const ChartTable = ({ rows, caption, locale }: { rows: ReadonlyArray<ChartRow>; caption: string; locale: Locale }) => {
  const t = getT(locale, "chart");
  if (rows.length === 0) return <p>{t("noResults")}</p>;
  return (
    <div style={{ overflowX: "auto", maxWidth: "100%" }}>
      <table style={tableStyle}>
        <caption style={{ textAlign: "left", fontSize: "0.85rem", color: "#475569", paddingBottom: 6 }}>{caption}</caption>
        <thead>
          <tr style={headRowStyle}>
            <th scope="col" style={headCellStyle}>{t("colDate")}</th>
            <th scope="col" style={headCellStyle}>{t("colDay")}</th>
            <th scope="col" style={headCellStyle}>{t("colLottery")}</th>
            <th scope="col" style={headCellStyle}>{t("colTicket")}</th>
            <th scope="col" style={headCellStyle}>{t("colPlace")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const { date, weekday, drawCode, lotteryCode, ticket, place } = row;
            return (
              <tr key={`${lotteryCode}-${date}-${drawCode}`}>
                <td style={{ ...cellStyle, whiteSpace: "nowrap" }}>
                  <time dateTime={date}>{formatDrawDateDotted(date)}</time>
                </td>
                <td style={cellStyle}>{weekday}</td>
                <td style={cellStyle}>
                  <Link prefetch={false} href={getLotteryUrl(lotteryCode, date)} style={LINK_STYLE}>
                    {chartDrawLabel(locale, row)}
                  </Link>
                </td>
                {/* Ticket numbers never wrap; the translated "not published" text may. */}
                <td style={{ ...cellStyle, fontWeight: 700, ...(ticket ? { whiteSpace: "nowrap" } : {}) }}>
                  {ticket ?? t("notPublished")}
                </td>
                <td style={cellStyle}>{place ?? "–"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export const DistrictTable = ({
  rows,
  periodLabel,
  locale,
}: {
  rows: ReadonlyArray<ChartRow>;
  periodLabel: string;
  locale: Locale;
}) => {
  const t = getT(locale, "chart");
  const counts = countWinnersByDistrict(rows);
  return (
    <section>
      <h2 style={H2_STYLE}>{t("districtHeading", { period: periodLabel })}</h2>
      {counts.length === 0 ? (
        <p>{t("districtNone")}</p>
      ) : (
        <>
          <p style={{ margin: "0 0 8px" }}>{t("districtNote")}</p>
          <div style={{ overflowX: "auto", maxWidth: "100%" }}>
            <table style={{ ...tableStyle, maxWidth: 520 }}>
              <thead>
                <tr style={headRowStyle}>
                  <th scope="col" style={headCellStyle}>{t("colDistrict")}</th>
                  <th scope="col" style={headCellStyle}>{t("colWinners")}</th>
                </tr>
              </thead>
              <tbody>
                {counts.map(({ district, count }) => (
                  <tr key={district}>
                    <th scope="row" style={{ ...cellStyle, textAlign: "left", fontWeight: 600 }}>
                      {districtLabel(locale, t, district)}
                    </th>
                    <td style={cellStyle}>{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
};

/** The CSV is an English data file, so its link is not localized. */
export const CsvLink = ({ year, month, locale }: { year: number; month: number; locale: Locale }) => (
  <a href={getChartMonthCsvPath(year, month)} style={LINK_STYLE} download>
    {getT(locale, "chart")("csvLink", { month: monthLabel(locale, year, month) })}
  </a>
);

export const MonthLinks = ({ year, months, locale }: { year: number; months: ReadonlyArray<number>; locale: Locale }) => {
  const t = getT(locale, "chart");
  return (
    <ul style={{ margin: 0, paddingLeft: 20, columns: "2 220px", columnGap: 24 }}>
      {months.map((month) => (
        <li key={month} style={{ breakInside: "avoid", marginBottom: 4 }}>
          <Link prefetch={false} href={getChartMonthPath(year, month)} style={{ color: "#0B3C5D" }}>
            {t("monthHeading", { month: monthLabel(locale, year, month) })}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export const YearLinks = ({ years, current, locale }: { years: ReadonlyArray<number>; current?: number; locale: Locale }) => {
  const t = getT(locale, "chart");
  return (
    <nav aria-label={t("yearNavLabel")}>
      <h2 style={H2_STYLE}>{t("oldResultsHeading")}</h2>
      <p style={{ margin: 0 }}>
        {years.map((year, index) => (
          <span key={year}>
            {index > 0 ? " · " : ""}
            {year === current ? (
              <strong>{year}</strong>
            ) : (
              <Link prefetch={false} href={getChartYearPath(year)} style={LINK_STYLE}>
                {year}
              </Link>
            )}
          </span>
        ))}
      </p>
    </nav>
  );
};

export const MoreLinks = ({ locale }: { locale: Locale }) => {
  const t = getT(locale, "chart");
  return (
    <section>
      <h2 style={H2_STYLE}>{t("moreHeading")}</h2>
      <ul style={{ margin: 0, paddingLeft: 20 }}>
        <li>
          <Link href="/" style={LINK_STYLE}>{t("moreToday")}</Link>
        </li>
        <li>
          <Link href="/kerala-lottery-result-yesterday" style={LINK_STYLE}>{t("moreYesterday")}</Link>
        </li>
        <li>
          <Link href={CHART_BASE_PATH} style={LINK_STYLE}>{t("moreChart")}</Link>
        </li>
        <li>
          <Link href="/search" style={LINK_STYLE}>{t("moreCheck")}</Link>
        </li>
      </ul>
      <p style={{ margin: "12px 0 0", fontSize: "0.9rem", color: "#475569" }}>{t("disclaimer")}</p>
    </section>
  );
};

interface ChartMetadataInput {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  /** Periods without published draws stay out of the index. */
  noindex: boolean;
}

/** Chart page metadata; Page metadata. */
export const buildChartMetadata = ({ locale, path, title, description, noindex }: ChartMetadataInput): Metadata => {
  const robots = noindex ? { robots: { index: false, follow: true } } : {};
  
  const url = localizedUrl(locale, path);
  return {
      title: { absolute: title },
      description,
      alternates: { canonical: url },
      ...robots,
      openGraph: { title, description, url, siteName: "Kerala Lottery Result Today", type: "website", locale: "en_IN" },
      twitter: { card: "summary_large_image", title, description },
    };
};

export interface Crumb {
  name: string;
  path: string;
}

/** Home › Result Chart › (year) › (month),. */
export const buildChartCrumbs = (locale: Locale, year?: number, month?: number): Crumb[] => {
  const t = getT(locale, "chart");
  return [
    { name: t("homeCrumb"), path: "/" },
    { name: t("chartCrumb"), path: CHART_BASE_PATH },
    ...(year === undefined ? [] : [{ name: String(year), path: getChartYearPath(year) }]),
    ...(year === undefined || month === undefined
      ? []
      : [{ name: monthLabel(locale, year, month), path: getChartMonthPath(year, month) }]),
  ];
};

export const Breadcrumbs = ({ crumbs, locale }: { crumbs: ReadonlyArray<Crumb>; locale: Locale }) => (
  <nav aria-label={getT(locale, "chart")("breadcrumbLabel")} style={{ fontSize: "0.85rem", marginBottom: 8 }}>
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
  locale: Locale;
  crumbs: ReadonlyArray<Crumb>;
  name: string;
  description: string;
  path: string;
  temporalCoverage: string;
  /** Optional CSV path: adds a DataDownload distribution (the CSV itself is English). */
  csvPath?: string;
}

export const ChartJsonLd = ({ locale, crumbs, name, description, path, temporalCoverage, csvPath }: ChartJsonLdProps) => {
  const t = getT(locale, "chart");
  const organization = {
    "@type": "Organization",
    ...({}),
    name: "Kerala Lottery Result Today",
    url: SITE_URL,
  };
  const pageUrl = localizedUrl(locale, path);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(({ name: crumbName, path: crumbPath }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumbName,
        item: localizedUrl(locale, crumbPath),
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      ...({}),
      name,
      description,
      url: pageUrl,
      ...({}),
      temporalCoverage,
      spatialCoverage: { "@type": "Place", name: t("placeKerala") },
      keywords: [t("keywordChart"), t("keywordOldResults"), t("keywordWinners")],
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
