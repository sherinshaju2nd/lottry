import { SLUG_TO_LOTTERY_CODE, getLotteryCodeFromSlug, getLotterySlug } from "./lotterySlugs";
import { BUMPER_LOTTERIES, WEEKLY_LOTTERIES } from "./lotteryCatalog";

/**
 * Draw types and pure helpers shared by the server and the browser. Browser code imports from here,
 * not from lib/supabase.ts: that module creates the Supabase client, which would put the whole
 * library (~65 KB compressed) in every page's first download.
 */
export * from "./lotteryConfig";
export * from "./lotterySlugs";
export * from "./lotteryCatalog";

export interface FirstPrize {
  ticket?: string;
  location?: string;
  agent?: string;
  agency_no?: string;
}

export interface PrizeData {
  consolation?: string[];
  "2nd"?: string[];
  "3rd"?: string[];
  "4th"?: string[];
  "5th"?: string[];
  "6th"?: string[];
  "7th"?: string[];
  "8th"?: string[];
  "9th"?: string[];
  amounts?: Record<string, string>;
  guess?: string[];
  mc?: string[];
}

export interface StructuredDrawResult {
  id?: number;
  draw_date: string;
  draw_name: string;
  draw_code: string;
  lottery_code: string;
  first: FirstPrize;
  prizes: PrizeData;
  created_at?: string;
}

export const LOTTERY_LOGOS: Record<string, string> = {
  // Weekly lottery codes
  BT: "/lottry-logos/bhagyathara-lottery-logo.jpg",
  SS: "/lottry-logos/sthreesakthi-lottery-logo.jpg",
  DL: "/lottry-logos/dhanalekshmi-lottery-logo.jpg",
  KN: "/lottry-logos/karunyaplus-lottery-logo.jpg",
  SK: "/lottry-logos/suvarnakeralam-lottery-logo.jpg",
  KR: "/lottry-logos/karunya-lottery-logo.jpg",
  SM: "/lottry-logos/samrudhi-lottery-logo.jpg",
  // Bumper lottery codes
  XN: "/lottry-logos/christmas-new-year-bumper-lottery-logo.jpg",
  SB: "/lottry-logos/summer-bumper-lottery-logo.jpg",
  VB: "/lottry-logos/vishu-bumper-lottery-logo.jpg",
  MB: "/lottry-logos/monsoon-bumper-lottery-logo.jpg",
  TH: "/lottry-logos/thiruvonam-bumper-lottery-logo.jpg",
  PB: "/lottry-logos/pooja-bumper-lottery-logo.jpg",
  // Weekly lottery slugs
  bhagyathara: "/lottry-logos/bhagyathara-lottery-logo.jpg",
  sthreesakthi: "/lottry-logos/sthreesakthi-lottery-logo.jpg",
  "sthree-sakthi": "/lottry-logos/sthreesakthi-lottery-logo.jpg",
  dhanalekshmi: "/lottry-logos/dhanalekshmi-lottery-logo.jpg",
  karunyaplus: "/lottry-logos/karunyaplus-lottery-logo.jpg",
  "karunya-plus": "/lottry-logos/karunyaplus-lottery-logo.jpg",
  suvarnakeralam: "/lottry-logos/suvarnakeralam-lottery-logo.jpg",
  "suvarna-keralam": "/lottry-logos/suvarnakeralam-lottery-logo.jpg",
  karunya: "/lottry-logos/karunya-lottery-logo.jpg",
  samrudhi: "/lottry-logos/samrudhi-lottery-logo.jpg",
  // Bumper lottery slugs
  "christmas-new-year-bumper":
    "/lottry-logos/christmas-new-year-bumper-lottery-logo.jpg",
  "christmas-new-year":
    "/lottry-logos/christmas-new-year-bumper-lottery-logo.jpg",
  "xmas-new-year-bumper":
    "/lottry-logos/christmas-new-year-bumper-lottery-logo.jpg",
  "summer-bumper": "/lottry-logos/summer-bumper-lottery-logo.jpg",
  summer: "/lottry-logos/summer-bumper-lottery-logo.jpg",
  "vishu-bumper": "/lottry-logos/vishu-bumper-lottery-logo.jpg",
  vishu: "/lottry-logos/vishu-bumper-lottery-logo.jpg",
  "monsoon-bumper": "/lottry-logos/monsoon-bumper-lottery-logo.jpg",
  monsoon: "/lottry-logos/monsoon-bumper-lottery-logo.jpg",
  "thiruvonam-bumper": "/lottry-logos/thiruvonam-bumper-lottery-logo.jpg",
  thiruvonam: "/lottry-logos/thiruvonam-bumper-lottery-logo.jpg",
  "onam-bumper": "/lottry-logos/thiruvonam-bumper-lottery-logo.jpg",
  "pooja-bumper": "/lottry-logos/pooja-bumper-lottery-logo.jpg",
  pooja: "/lottry-logos/pooja-bumper-lottery-logo.jpg",
};

/**
 * Get the official lottery logo URL for any lottery code, slug, or name
 */
export function getLotteryLogo(codeOrName: string): string | null {
  if (!codeOrName) return null;
  const upper = codeOrName.toUpperCase().trim();
  if (LOTTERY_LOGOS[upper]) return LOTTERY_LOGOS[upper];

  const lower = codeOrName.toLowerCase().trim();
  if (LOTTERY_LOGOS[lower]) return LOTTERY_LOGOS[lower];

  const code = SLUG_TO_LOTTERY_CODE[lower];
  if (code && LOTTERY_LOGOS[code]) return LOTTERY_LOGOS[code];

  if (lower.includes("bhagya")) return LOTTERY_LOGOS.BT;
  if (lower.includes("sthree") || lower.includes("sakthi"))
    return LOTTERY_LOGOS.SS;
  if (lower.includes("dhana") || lower.includes("lekshmi"))
    return LOTTERY_LOGOS.DL;
  if (lower.includes("karunya plus") || lower.includes("karunyaplus"))
    return LOTTERY_LOGOS.KN;
  if (lower.includes("suvarna") || lower.includes("keralam"))
    return LOTTERY_LOGOS.SK;
  if (lower.includes("karunya")) return LOTTERY_LOGOS.KR;
  if (lower.includes("samrudhi")) return LOTTERY_LOGOS.SM;

  // Bumper fallbacks
  if (lower.includes("thiruvonam") || lower.includes("onam"))
    return LOTTERY_LOGOS.TH;
  if (lower.includes("vishu")) return LOTTERY_LOGOS.VB;
  if (
    lower.includes("christmas") ||
    lower.includes("xmas") ||
    lower.includes("new year")
  )
    return LOTTERY_LOGOS.XN;
  if (lower.includes("pooja") || lower.includes("puja"))
    return LOTTERY_LOGOS.PB;
  if (lower.includes("monsoon")) return LOTTERY_LOGOS.MB;
  if (lower.includes("summer")) return LOTTERY_LOGOS.SB;

  return null;
}

/**
 * Small (192 px WebP, ~8 KB) logo for on-page use; the logos are shown at 22–72 px. The full
 * 800 px JPG from getLotteryLogo stays for JSON-LD. Both are built by scripts/build-lottery-images.mjs.
 */
export const getLotteryLogoThumb = (codeOrName: string): string | null =>
  getLotteryLogo(codeOrName)?.replace(/\.jpg$/, ".webp") ?? null;

/** 1200×630 share preview for a lottery (public/og/{slug}.jpg), or the site-wide one. */
export const getLotteryShareImage = (code: string): string =>
  getLotteryLogo(code) ? `/og/${getLotterySlug(code)}.jpg` : "/og-image.png";

/**
 * Get the official 1st prize jackpot amount for any lottery code or name
 */
export function getLotteryJackpot(
  codeOrSlug?: string,
  customJackpot?: string,
): string {
  if (customJackpot && customJackpot.trim()) return customJackpot.trim();
  if (!codeOrSlug) return "₹1 Crore";
  const canonicalCode =
    getLotteryCodeFromSlug(codeOrSlug) || codeOrSlug.toUpperCase();
  const match = ALL_LOTTERIES.find((l) => l.code === canonicalCode);
  if (match && typeof match.jackpot === "string") return match.jackpot;
  return "₹1 Crore";
}

/**
 * Get SEO-optimized alt text for a lottery logo
 */
export function getLotteryLogoAlt(lotteryName: string, day?: string): string {
  const cleanName = lotteryName ? lotteryName.trim() : "Kerala";
  const dayStr = day ? ` (${day})` : "";
  return `${cleanName} Lottery Official Logo${dayStr} - Kerala State Lottery Results Today`;
}

export const ALL_LOTTERIES = [...WEEKLY_LOTTERIES, ...BUMPER_LOTTERIES];

interface LotteryDbMeta {
  jackpot?: string | null;
  ticket_price?: string | null;
  draw_time?: string | null;
}

/**
 * Jackpot / ticket price / draw time for a lottery: database value first
 * (admin-managed `lotteries` row), then the static catalogue, then a generic default.
 */
export const resolveLotteryDisplayMeta = (
  lotteryCode: string,
  dbMeta?: LotteryDbMeta | null,
) => {
  const info = ALL_LOTTERIES.find((l) => l.code === lotteryCode);
  const isBumper = Boolean(info?.is_bumper);
  return {
    isBumper,
    jackpot: dbMeta?.jackpot?.trim() || info?.jackpot || (isBumper ? "₹10 Crore" : "₹1 Crore"),
    ticketPrice: dbMeta?.ticket_price?.trim() || info?.ticket_price || (isBumper ? "₹300" : "₹50"),
    drawTime: dbMeta?.draw_time?.trim() || (isBumper ? "2:00 PM" : "3:00 PM"),
  };
};

export const hasAnyDrawResult = (
  draw: StructuredDrawResult | null | undefined,
): boolean => {
  if (!draw) return false;
  if (
    draw.first?.ticket &&
    draw.first.ticket.trim().length > 0 &&
    draw.first.ticket.toLowerCase() !== "pending" &&
    draw.first.ticket.toLowerCase() !== "n/a"
  ) {
    return true;
  }
  if (!draw.prizes) return false;
  const tiers = [
    "consolation",
    "2nd",
    "3rd",
    "4th",
    "5th",
    "6th",
    "7th",
    "8th",
    "9th",
  ] as const;
  const prizeObj = draw.prizes as unknown as Record<string, unknown>;
  for (const tier of tiers) {
    const arr = prizeObj[tier];
    if (Array.isArray(arr) && arr.length > 0) {
      return true;
    }
  }
  for (const key of Object.keys(draw.prizes)) {
    if (["amounts", "guess", "mc"].includes(key)) continue;
    const val = prizeObj[key];
    if (Array.isArray(val) && val.length > 0) return true;
  }
  return false;
};

export interface PostponedDraw {
  id?: number;
  draw_date: string;
  lottery_code: string;
  status: string; // 'postponed' | 'cancelled' | 'no_draw' | 'holiday'
  reason: string;
  rescheduled_date?: string | null;
  disable_cron: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface LotteryRecord {
  id?: number;
  day: string;
  name: string;
  name_ml?: string;
  code: string;
  draw_time?: string;
  is_bumper?: boolean;
  jackpot?: string;
  ticket_price?: string;
  draw_date?: string;
  draw_season?: string;
  created_at?: string;
}

export interface CronLog {
  id?: number;
  execution_time?: string;
  trigger_source: string;
  status: "success" | "skipped" | "failed";
  message: string;
  details?: unknown;
  duration_ms?: number;
  created_at?: string;
}

export interface CronConfig {
  cron_enabled: boolean;
  // Weekly Multi-Phase Settings
  cron_start_time: string; // Phase 1 Start (e.g. 15:00)
  cron_phase1_end_time?: string; // Phase 1 End / Phase 2 Start (e.g. 16:00)
  cron_end_time: string; // Phase 2 End (e.g. 17:00)
  cron_frequency_mins: string; // Phase 1 Interval Mins (e.g. 1)
  cron_phase2_frequency_mins?: string; // Phase 2 Interval Mins (e.g. 5)

  // Bumper Multi-Phase Settings
  cron_bumper_start_time: string; // Bumper Phase 1 Start (e.g. 14:00)
  cron_bumper_phase1_end_time?: string; // Bumper Phase 1 End / Phase 2 Start (e.g. 16:00)
  cron_bumper_end_time: string; // Bumper Phase 2 End (e.g. 18:00)
  cron_bumper_frequency_mins?: string; // Bumper Phase 1 Interval Mins (e.g. 1)
  cron_bumper_phase2_frequency_mins?: string; // Bumper Phase 2 Interval Mins (e.g. 5)

  app_url?: string;
  cron_secret?: string;
  last_broadcast_key?: string;
  last_broadcast_draw?: string;
  last_broadcast_time?: string;
}

export interface DrawResultRow {
  id?: number;
  draw_date: string;
  draw_name: string;
  draw_code: string;
  lottery_code: string;
  first_prize?: unknown;
  prizes?: unknown;
  created_at?: string;
}

const parseJsonColumn = <T extends object>(value: unknown): T => {
  try {
    return (typeof value === "string" ? JSON.parse(value) : value || {}) as T;
  } catch {
    return {} as T;
  }
};

/** Row → StructuredDrawResult. A row selected without `prizes` gets `prizes: {}`. */
export const mapDrawResultRow = (row: DrawResultRow): StructuredDrawResult => ({
  id: row.id,
  draw_date: row.draw_date,
  draw_name: row.draw_name,
  draw_code: row.draw_code,
  lottery_code: row.lottery_code,
  first: parseJsonColumn<FirstPrize>(row.first_prize),
  prizes: parseJsonColumn<PrizeData>(row.prizes),
  created_at: row.created_at,
});

/** Newest-first order used everywhere (draw_date desc, then lottery_code for a stable page order). */
export const sortDrawsNewestFirst = (draws: StructuredDrawResult[]): StructuredDrawResult[] =>
  [...draws].sort(
    (a, b) =>
      b.draw_date.localeCompare(a.draw_date) ||
      (a.lottery_code ?? "").localeCompare(b.lottery_code ?? ""),
  );

const drawKey = (d: StructuredDrawResult) => `${d.draw_date}|${(d.lottery_code ?? "").toUpperCase()}`;
const hasPrizeData = (d: StructuredDrawResult) => Object.keys(d.prizes ?? {}).length > 0;

/**
 * Merges draw lists by (draw_date, lottery_code). Entries from `incoming` win, but a full row's
 * `prizes` are never replaced by a summary row's empty ones. Result is newest-first.
 */
export const mergeDrawLists = (
  incoming: StructuredDrawResult[],
  existing: StructuredDrawResult[] = [],
): StructuredDrawResult[] => {
  const byKey = new Map(existing.map((d) => [drawKey(d), d]));
  incoming.forEach((draw) => {
    const prev = byKey.get(drawKey(draw));
    byKey.set(
      drawKey(draw),
      prev && !hasPrizeData(draw) && hasPrizeData(prev) ? { ...draw, prizes: prev.prizes } : draw,
    );
  });
  return sortDrawsNewestFirst([...byKey.values()]);
};

// ---------------------------------------------------------------------------
// Live freshness: every draw row a page receives (socket push or API fetch) is stamped with
// when it was read from the database — the socket's commit_timestamp, or the API response's
// `generatedAt`. A row is only replaced by a version stamped at the same time or later, so a
// CDN-cached response can never roll back newer data the socket already delivered.
// ---------------------------------------------------------------------------

export type DrawFreshnessStore = Map<string, { draw: StructuredDrawResult; at: number }>;

/**
 * When a socket says a postponement/lottery changed, pages refetch it from the API. The server
 * clears its data cache twice over ~2.5s after a write, so the refetch waits a little longer and
 * adds `fresh` to skip the CDN copy — guaranteeing it sees the change.
 */
export const LIVE_CHANGE_REFETCH_DELAY_MS = 3000;
export const withFreshParam = (url: string): string =>
  `${url}${url.includes("?") ? "&" : "?"}fresh=${Date.now()}`;

export const createDrawFreshnessStore = (): DrawFreshnessStore => new Map();

const toStampMs = (stamp?: string | number | null): number => {
  if (typeof stamp === "number") return stamp;
  const ms = Date.parse(stamp ?? "");
  return Number.isFinite(ms) ? ms : 0;
};

/**
 * Records `rows` (read from the database at `readAt`) and returns them with any row replaced
 * by a fresher version already known. Rows without prize lists keep the known prizes.
 */
export const resolveFreshDraws = (
  store: DrawFreshnessStore,
  rows: StructuredDrawResult[],
  readAt?: string | number | null,
): StructuredDrawResult[] => {
  const at = toStampMs(readAt);
  return rows.map((row) => {
    const key = drawKey(row);
    const known = store.get(key);
    if (known && known.at > at) return known.draw;
    const draw = !hasPrizeData(row) && known && hasPrizeData(known.draw) ? { ...row, prizes: known.draw.prizes } : row;
    store.set(key, { draw, at });
    return draw;
  });
};

/** Single-row form of resolveFreshDraws. */
export const resolveFreshDraw = (
  store: DrawFreshnessStore,
  row: StructuredDrawResult,
  readAt?: string | number | null,
): StructuredDrawResult => resolveFreshDraws(store, [row], readAt)[0];

/** Parses a realtime `postgres_changes` payload for draw_results (null for deletes / bad rows). */
export const drawFromRealtimePayload = (payload: {
  new?: unknown;
  commit_timestamp?: string;
}): { draw: StructuredDrawResult; at: string | number } | null => {
  const row = payload.new as Partial<DrawResultRow> | undefined;
  if (!row?.draw_date || !row.lottery_code) return null;
  return {
    draw: mapDrawResultRow(row as DrawResultRow),
    at: payload.commit_timestamp ?? Date.now(),
  };
};

export interface PrizeMatchResult {
  isMatch: boolean;
  seriesNote?: string;
  exactSeriesMatch: boolean;
}

export function validateTicketMatch(
  rawQuery: string,
  rawPrize: string,
): { isMatch: boolean; exactSeriesMatch: boolean; seriesNote?: string } {
  const queryDigits = rawQuery.replace(/\D/g, "");
  const querySeries = rawQuery
    .replace(/[^A-Z]/gi, "")
    .trim()
    .toUpperCase();

  const prizeDigits = rawPrize.replace(/\D/g, "");
  const prizeSeries = rawPrize
    .replace(/[^A-Z]/gi, "")
    .trim()
    .toUpperCase();

  if (!queryDigits || !prizeDigits || queryDigits.length < 4) {
    return { isMatch: false, exactSeriesMatch: false };
  }

  // 1. Check Digits Match (Strict Kerala Lottery Rules)
  let digitsMatch = false;

  if (prizeDigits.length === 6) {
    // 6-digit prize (1st, 2nd, 3rd, Consolation) STRICTLY requires full 6-digit ticket from user
    if (queryDigits.length === 6 && queryDigits === prizeDigits) {
      digitsMatch = true;
    } else {
      return { isMatch: false, exactSeriesMatch: false };
    }
  } else {
    // 4-digit or partial prize (4th to 9th Prize)
    if (queryDigits === prizeDigits) {
      digitsMatch = true;
    } else if (queryDigits.length >= prizeDigits.length) {
      // User entered 6-digit ticket or 5-digit number matching the last 4 digits
      digitsMatch = queryDigits.endsWith(prizeDigits);
    } else {
      return { isMatch: false, exactSeriesMatch: false };
    }
  }

  if (!digitsMatch) {
    return { isMatch: false, exactSeriesMatch: false };
  }

  // 2. Check Series (first 2 letters)
  if (prizeSeries) {
    if (querySeries) {
      if (querySeries === prizeSeries) {
        return { isMatch: true, exactSeriesMatch: true };
      } else {
        // User specified a series, but it doesn't match the prize series
        return { isMatch: false, exactSeriesMatch: false };
      }
    } else {
      // User entered 6 digits without series. Digits match, but series requirement exists
      return {
        isMatch: true,
        exactSeriesMatch: false,
        seriesNote: `Requires series '${prizeSeries}'`,
      };
    }
  }

  // Prize has no series restriction (e.g. 4-digit prize 0417)
  return { isMatch: true, exactSeriesMatch: true };
}

export interface TopPrizeHint {
  tier: string;
  ticket: string;
  amount?: string;
}

/**
 * Checks if a 4- or 5-digit search matches the trailing digits of top 6-digit prizes
 * (1st, 2nd, 3rd, Consolation), so we can guide the user to enter all 6 digits.
 */
export const findTopPrizePartialHint = (
  rawQuery: string,
  draw: { first?: { ticket?: string }; prizes?: PrizeData },
): TopPrizeHint | null => {
  const queryDigits = rawQuery.replace(/\D/g, "");
  if (!queryDigits || queryDigits.length < 4 || queryDigits.length >= 6) {
    return null;
  }

  // 1. Check 1st Prize
  if (draw.first?.ticket) {
    const firstDigits = draw.first.ticket.replace(/\D/g, "");
    if (firstDigits.length === 6 && firstDigits.endsWith(queryDigits)) {
      return {
        tier: "1st Prize",
        ticket: draw.first.ticket,
        amount: draw.prizes?.amounts?.["1st"] || "₹70,00,000/-",
      };
    }
  }

  // 2. Check 2nd, 3rd, and Consolation
  const topTiers = ["2nd", "3rd", "consolation"] as const;
  for (const tier of topTiers) {
    const nums = draw.prizes?.[tier] || [];
    const amount = draw.prizes?.amounts?.[tier];
    for (const num of nums) {
      const numDigits = String(num).replace(/\D/g, "");
      if (numDigits.length === 6 && numDigits.endsWith(queryDigits)) {
        return {
          tier: tier === "consolation" ? "Consolation Prize" : `${tier} Prize`,
          ticket: String(num),
          amount,
        };
      }
    }
  }

  return null;
}

export function formatTicketSearchInput(text: string): string {
  if (!text) return "";

  // Extract up to 2 letters (series) and up to 6 digits (ticket number)
  const letters = text
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase()
    .slice(0, 2);
  const digits = text.replace(/\D/g, "").slice(0, 6);

  if (letters.length > 0) {
    if (digits.length > 0) {
      return `${letters} ${digits}`;
    }
    // If user typed a space after letters, retain it
    if (text.endsWith(" ") || text.includes(" ")) {
      return `${letters} `;
    }
    return letters;
  }

  // If digits only
  return digits;
}

export function getSearchFeedbackMessage(
  queryInput: string,
  drawDate?: string,
  topHint?: TopPrizeHint | null,
): string {
  const queryDigits = queryInput.replace(/\D/g, "");
  const dateStr = drawDate ? ` for ${drawDate}` : "";

  if (topHint) {
    return `Note: 4-digit search "${queryInput}" matches the ending digits of ${topHint.tier} (${topHint.ticket}${topHint.amount ? ` • ${topHint.amount}` : ""}). To verify if your ticket won, please enter your full 6-digit ticket with series (e.g. ${topHint.ticket}). 4-digit queries only win prizes starting from 4th Prize.`;
  }

  if (queryDigits.length >= 4 && queryDigits.length < 6) {
    return `Ticket "${queryInput}" did not match any prize starting from 4th to 9th Prize${dateStr}. To check 1st, 2nd, 3rd, or Consolation prizes, please enter your full 6-digit ticket number.`;
  }

  return `Ticket "${queryInput}" did not win any prize in the lottery${dateStr}.`;
}
