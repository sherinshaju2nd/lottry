import type { StructuredDrawResult } from "@/lib/supabase";
import { PRIZE_TIERS, type PrizeTierKey } from "@/lib/drawTickets";

/**
 * Live-draw status helpers shared by the homepage summary and its LiveBlogPosting JSON-LD.
 * draw_results has no per-prize timestamp, so "updated" times come from when the cached draw
 * data was last read (the cache is refreshed on every result sync).
 */

export interface PrizeTierStatus {
  key: PrizeTierKey;
  label: string;
  tickets: string[];
  announced: boolean;
}

const isRealTicket = (ticket?: string): ticket is string => {
  const value = ticket?.trim() ?? "";
  return value.length > 3 && !/^(pending|n\/a|nan)$/i.test(value);
};

/** Every prize tier in draw order, with the numbers published so far. */
export const getPrizeTierStatus = (draw?: StructuredDrawResult | null): PrizeTierStatus[] =>
  PRIZE_TIERS.map(({ key, label }) => {
    const tickets =
      key === "1st"
        ? isRealTicket(draw?.first?.ticket)
          ? [draw.first.ticket]
          : []
        : (draw?.prizes?.[key] ?? []).filter((ticket) => Boolean(ticket?.trim()));
    return { key, label, tickets, announced: tickets.length > 0 };
  });

/** "2026-12-11T10:18:04Z" → "15:48 IST" (24-hour, Asia/Kolkata). */
export const formatISTTime = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime()) || date.getTime() === 0) return "";
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
  return `${time} IST`;
};
