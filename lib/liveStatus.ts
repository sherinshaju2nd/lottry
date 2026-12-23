import type { StructuredDrawResult } from "@/lib/drawShared";
import { PRIZE_TIERS, type PrizeTierKey } from "@/lib/drawTickets";

/**
 * Live-draw status helpers shared by the homepage summary and its LiveBlogPosting JSON-LD.
 * draw_results has no per-prize timestamp, so "updated" times come from when the cached draw
 * data was last read (the cache is refreshed on every result sync).
 */

/** `common` message key of each prize tier ("1st" → "prize1st", "consolation" → "prizeConsolation"). */
export const PRIZE_TIER_MESSAGE_KEY = {
  "1st": "prize1st",
  consolation: "prizeConsolation",
  "2nd": "prize2nd",
  "3rd": "prize3rd",
  "4th": "prize4th",
  "5th": "prize5th",
  "6th": "prize6th",
  "7th": "prize7th",
  "8th": "prize8th",
  "9th": "prize9th",
} as const satisfies Record<PrizeTierKey, string>;

export type PrizeTierMessageKey = (typeof PRIZE_TIER_MESSAGE_KEY)[PrizeTierKey];

const PRIZE_TIER_KEYS = Object.keys(PRIZE_TIER_MESSAGE_KEY) as PrizeTierKey[];

/** Any tier spelling ("1st", "1ST Prize", "Consolation Prize") → its `common` key, or null. */
export const getPrizeTierMessageKey = (tier: string | null | undefined): PrizeTierMessageKey | null => {
  const normalized = (tier ?? "").trim().toLowerCase();
  const key = PRIZE_TIER_KEYS.find((candidate) => normalized === candidate || normalized.startsWith(`${candidate} `));
  return key ? PRIZE_TIER_MESSAGE_KEY[key] : null;
};

export interface PrizeTierStatus {
  key: PrizeTierKey;
  /** English label ("1st Prize"). Other languages: translate `messageKey` with the `common` namespace. */
  label: string;
  messageKey: PrizeTierMessageKey;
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
    return { key, label, messageKey: PRIZE_TIER_MESSAGE_KEY[key], tickets, announced: tickets.length > 0 };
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
