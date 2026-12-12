import type { Metadata } from "next";
import { CHART_BASE_PATH, getCurrentYearMonthIST } from "@/lib/chartData";
import { YearChart, buildYearChartMetadata } from "./YearChart";

/**
 * "Kerala lottery result chart": the current (IST) year, with the two newest months in full and
 * the earlier months of the year as links. Older years live at /chart/{year}.
 */
export const revalidate = 3600;

export const generateMetadata = async (): Promise<Metadata> =>
  buildYearChartMetadata({ year: getCurrentYearMonthIST().year, path: CHART_BASE_PATH });

export default async function ChartOverviewPage() {
  const { year } = getCurrentYearMonthIST();
  return <YearChart year={year} path={CHART_BASE_PATH} fullMonths={2} />;
}
