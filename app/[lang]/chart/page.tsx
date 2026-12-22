import type { Metadata } from "next";
import { AdContainer, MultiplexAd } from "@/components/ads/Ads";
import { CHART_BASE_PATH, getCurrentYearMonthIST } from "@/lib/chartData";
import { expireAtMidnightIST } from "@/lib/dayRollover";
import { resolveLocale } from "@/lib/i18n/server";
import { YearChart, buildYearChartMetadata } from "./YearChart";

/**
 * "Kerala lottery result chart": the current (IST) year, with the two newest months in full and
 * the earlier months of the year as links. Older years live at /chart/{year}.
 */
// Daily fallback: a new draw or 1st prize refreshes its chart pages on demand (lib/drawRevalidation.ts).
export const revalidate = 86400;

export const generateMetadata = async ({ params }: PageProps<"/[lang]/chart">): Promise<Metadata> =>
  buildYearChartMetadata({
    locale: await resolveLocale(params),
    year: getCurrentYearMonthIST().year,
    path: CHART_BASE_PATH,
  });

export default async function ChartOverviewPage({ params }: PageProps<"/[lang]/chart">) {
  await expireAtMidnightIST();
  const locale = await resolveLocale(params);
  const { year } = getCurrentYearMonthIST();
  return (
    <>
      <YearChart locale={locale} year={year} path={CHART_BASE_PATH} fullMonths={2} />
      <AdContainer>
        <MultiplexAd />
      </AdContainer>
    </>
  );
}
