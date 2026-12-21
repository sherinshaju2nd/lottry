import type { Metadata } from "next";
import { AdContainer, MultiplexAd } from "@/components/ads/Ads";
import { notFound } from "next/navigation";
import { getChartYearPath, parseChartYear } from "@/lib/chartData";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { YearChart, buildYearChartMetadata } from "../YearChart";

/** "Kerala lottery result chart {year}": every month of one year in full. */
// Daily fallback: a new draw or 1st prize refreshes its chart pages on demand (lib/drawRevalidation.ts).
export const revalidate = 86400;
export const dynamicParams = true;
export const generateStaticParams = async (): Promise<{ year: string }[]> => [];

type YearPageProps = PageProps<"/[lang]/chart/[year]">;

export async function generateMetadata({ params }: YearPageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const year = parseChartYear((await params).year);
  if (year === null) return { title: getT(locale, "chart")("chartName") };
  return buildYearChartMetadata({ locale, year, path: getChartYearPath(year) });
}

export default async function ChartYearPage({ params }: YearPageProps) {
  const locale = await resolveLocale(params);
  const year = parseChartYear((await params).year);
  if (year === null) notFound();
  return (
    <>
      <YearChart locale={locale} year={year} path={getChartYearPath(year)} />
      <AdContainer>
        <MultiplexAd />
      </AdContainer>
    </>
  );
}
