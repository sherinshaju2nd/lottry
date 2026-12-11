import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getChartYearPath, parseChartYear } from "@/lib/chartData";
import { YearChart, buildYearChartMetadata } from "../YearChart";

/** "Kerala lottery result chart {year}": every month of one year in full. */
export const revalidate = 3600;
export const dynamicParams = true;
export const generateStaticParams = async (): Promise<{ year: string }[]> => [];

interface YearPageProps {
  params: Promise<{ year: string }>;
}

export async function generateMetadata({ params }: YearPageProps): Promise<Metadata> {
  const year = parseChartYear((await params).year);
  if (year === null) return { title: "Kerala Lottery Result Chart" };
  return buildYearChartMetadata({ year, path: getChartYearPath(year) });
}

export default async function ChartYearPage({ params }: YearPageProps) {
  const year = parseChartYear((await params).year);
  if (year === null) notFound();
  return <YearChart year={year} path={getChartYearPath(year)} />;
}
