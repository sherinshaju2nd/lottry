import { formatDrawDateDotted } from "@/lib/drawIndexing";
import { getChartRowsForMonth, parseChartMonth, parseChartYear } from "@/lib/chartData";

/** CSV download of one month of the Kerala lottery result chart (/chart/{year}/{month}/csv). */
// Daily fallback: a new draw or 1st prize refreshes its chart pages on demand (lib/drawRevalidation.ts).
export const revalidate = 86400;

/** Quotes a CSV field when needed; a leading =,+,-,@ is prefixed with ' so spreadsheets don't run it. */
const csvField = (value: string): string => {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};

export async function GET(_request: Request, { params }: { params: Promise<{ year: string; month: string }> }) {
  const { year: rawYear, month: rawMonth } = await params;
  const year = parseChartYear(rawYear);
  const month = year === null ? null : parseChartMonth(year, rawMonth);
  if (year === null || month === null) {
    return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }

  try {
    const rows = await getChartRowsForMonth(year, month);
    const lines = [
      ["Date", "Day", "Lottery", "Draw code", "1st prize ticket", "Place"],
      ...rows.map(({ date, weekday, drawName, drawCode, ticket, place }) => [
        formatDrawDateDotted(date),
        weekday,
        drawName,
        drawCode,
        ticket ?? "",
        place ?? "",
      ]),
    ].map((fields) => fields.map(csvField).join(","));
    const fileName = `kerala-lottery-result-chart-${year}-${String(month).padStart(2, "0")}.csv`;

    return new Response(`﻿${lines.join("\r\n")}\r\n`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "X-Robots-Tag": "noindex",
      },
    });
  } catch (err: unknown) {
    console.error("[chart-csv] failed to build CSV:", err instanceof Error ? err.message : String(err));
    return new Response("The chart could not be generated right now. Please try again later.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Retry-After": "300" },
    });
  }
}
