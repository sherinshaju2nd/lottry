import { createClient } from "@supabase/supabase-js";
export * from "./lotteryConfig";
export * from "./lotterySlugs";
import { SLUG_TO_LOTTERY_CODE, getLotteryCodeFromSlug, getLotterySlug } from "./lotterySlugs";
import { PRIZE_LIST_TIER_KEYS, mergeKeepingStored, replacePrizeTickets } from "./drawTickets";
import type { DrawStatus, DrawStatusRecord } from "./drawStatus";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://dqsoseefmiwyjkgqmphh.supabase.co";
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_bF2JcJ0IPvCaVgeybXJKGw_JBtrS7sx";

export const supabase = createClient(supabaseUrl, supabaseKey);

// Server-only client for ALL writes and private config (app_config, cron_logs).
// SUPABASE_SERVICE_ROLE_KEY has no NEXT_PUBLIC_ prefix, so it is never bundled for the
// browser; in the browser this resolves to the read-only public client.
// Once supabase/migrations/20261104000000_lock_down_public_writes.sql is applied, anon
// writes are rejected, so the service-role key MUST be set on the server (Vercel env).
const serviceRoleKey =
  typeof window === "undefined" ? process.env.SUPABASE_SERVICE_ROLE_KEY : undefined;

if (typeof window === "undefined" && !serviceRoleKey) {
  console.warn(
    "[supabase] SUPABASE_SERVICE_ROLE_KEY is not set: server writes fall back to the public key and will fail once public writes are locked down.",
  );
}

export const supabaseServer = serviceRoleKey
  ? createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  : supabase;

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

export * from "./lotteryCatalog";
import { BUMPER_LOTTERIES, WEEKLY_LOTTERIES } from "./lotteryCatalog";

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

export const bustDrawResultsCache = (): void => {
  // Cache invalidation hook
};

/** JSON with object keys sorted at every level, so equal data always gives the same string. */
const stableStringify = (value: unknown): string =>
  JSON.stringify(value, (_key, val: unknown) =>
    val && typeof val === "object" && !Array.isArray(val)
      ? Object.fromEntries(Object.entries(val as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b)))
      : val,
  );

type DrawContent = { draw_name?: unknown; draw_code?: unknown; first_prize?: unknown; prizes?: unknown };

/**
 * True when two draw rows hold exactly the same result data (key order ignored, array order
 * respected). Used to skip writing a sync result that brings nothing new.
 */
export const isSameDrawContent = (a: DrawContent, b: DrawContent): boolean =>
  stableStringify({ draw_name: a.draw_name, draw_code: a.draw_code, first_prize: a.first_prize, prizes: a.prizes }) ===
  stableStringify({ draw_name: b.draw_name, draw_code: b.draw_code, first_prize: b.first_prize, prizes: b.prizes });

/** Postgres unique_violation: a row for this date + lottery was inserted meanwhile. */
const UNIQUE_VIOLATION = "23505";

export interface SaveDrawOptions {
  /**
   * Manual admin sync of one source: its non-empty ticket lists overwrite the stored ones (see
   * replacePrizeTickets) and it may fill in missing prize amounts and the agency number. Without
   * it (cron) only tickets, location and agent are updated, and the longer ticket list is kept.
   */
  manual?: boolean;
}

/** What an API sync may write. The lottery is decided by date (lib/drawIdentity), never by the API. */
export interface SyncedDraw {
  draw_date: string;
  lottery_code: string;
  draw_name: string;
  /** Used only when no entry exists for this date yet. */
  newDrawCode: string;
  first: FirstPrize;
  prizes: PrizeData;
}

const firstTicketOf = (first: unknown): string => (first as FirstPrize | null)?.ticket?.trim() ?? "";

const parseStoredJson = (value: unknown): unknown => {
  if (typeof value !== "string") return value ?? {};
  try {
    return JSON.parse(value);
  } catch (err: unknown) {
    console.warn("[supabase] stored draw JSON unreadable, using API data:", err instanceof Error ? err.message : String(err));
    return {};
  }
};

/** Only the consolation and 2nd – 9th ticket lists of an API payload. */
const pickPrizeTickets = (prizes: PrizeData): PrizeData =>
  Object.fromEntries(
    PRIZE_LIST_TIER_KEYS.map((key) => [key, (prizes as Record<string, unknown>)[key]]).filter(([, tickets]) => Array.isArray(tickets)),
  );

/**
 * Saves an API result. An existing entry keeps its lottery, name, draw code and prize amounts:
 * only the prize results change. Returns null when nothing could be saved.
 */
export async function saveSyncedDrawToSupabase(draw: SyncedDraw, { manual = false }: SaveDrawOptions = {}) {
  const { draw_date, lottery_code, draw_name, newDrawCode } = draw;
  const { ticket, location, agent } = draw.first;
  const first: FirstPrize = manual ? draw.first : { ticket, location, agent };
  const tickets = pickPrizeTickets(draw.prizes);

  const findExisting = () =>
    supabaseServer
      .from("draw_results")
      .select("id, draw_name, draw_code, first_prize, prizes")
      .eq("draw_date", draw_date)
      .eq("lottery_code", lottery_code);

  try {
    bustDrawResultsCache();
    let { data: existing, error: lookupError } = await findExisting();

    if (!lookupError && existing?.length === 0) {
      // Plain insert, never upsert: if the admin saves this draw at the same moment, their entry
      // stays and is updated below like any other existing entry.
      const { data: inserted, error: insertError } = await supabaseServer
        .from("draw_results")
        .insert({
          draw_date,
          draw_name,
          draw_code: newDrawCode,
          lottery_code,
          first_prize: draw.first,
          prizes: draw.prizes,
          created_at: new Date().toISOString(),
        })
        .select();
      if (!insertError && inserted?.[0]) return { ...inserted[0], changed: true, listingChanged: true };
      if (insertError?.code !== UNIQUE_VIOLATION) {
        console.error("[supabase] draw_results insert failed:", insertError?.message ?? "no row returned");
        return null;
      }
      ({ data: existing, error: lookupError } = await findExisting());
    }

    // Can't see what's stored → don't write blindly (it could wipe admin data). Next cron run retries.
    const stored = existing?.[0];
    if (lookupError || !stored) {
      console.error("[supabase] draw_results lookup failed, skipping save:", lookupError?.message ?? "no row returned");
      return null;
    }

    const storedFirst = parseStoredJson(stored.first_prize);
    const storedPrizes = parseStoredJson(stored.prizes) as PrizeData;
    const mergedTickets: PrizeData = manual ? replacePrizeTickets(storedPrizes, tickets) : mergeKeepingStored(storedPrizes, tickets);
    const update = {
      first_prize: mergeKeepingStored(storedFirst, first),
      // Manual: saved amounts win, the API only fills missing ones (arguments swapped on purpose).
      prizes: manual
        ? { ...mergedTickets, amounts: mergeKeepingStored(draw.prizes.amounts ?? {}, storedPrizes.amounts ?? {}) }
        : mergedTickets,
    };

    // Nothing new from the API (the usual case on most cron runs): skip the write entirely.
    // No write = no realtime push to every open page, no cache invalidation, no page refresh.
    const identity = { draw_name: stored.draw_name, draw_code: stored.draw_code };
    if (isSameDrawContent({ ...identity, first_prize: storedFirst, prizes: storedPrizes }, { ...identity, ...update })) {
      return { ...stored, first_prize: storedFirst, prizes: storedPrizes, changed: false, listingChanged: false };
    }

    const { data: updated, error: updateError } = await supabaseServer
      .from("draw_results")
      .update({ ...update, created_at: new Date().toISOString() })
      .eq("id", stored.id)
      .select();
    if (updateError || !updated?.[0]) {
      console.error("[supabase] draw_results update failed:", updateError?.message ?? "no row returned");
      return null;
    }
    // The sitemap and feed only list the draw and its 1st prize, not the lower tiers.
    return { ...updated[0], changed: true, listingChanged: firstTicketOf(storedFirst) !== firstTicketOf(update.first_prize) };
  } catch (err: unknown) {
    console.error("[supabase] draw_results save error:", err instanceof Error ? err.message : String(err));
    return null;
  }
}

/** Everything needed to identify the draw of `date`. Throws on any read error: never guess from partial data. */
export const queryDrawDayContext = async (date: string): Promise<{ scheduledBumperCodes: string[]; storedLotteryCodes: string[] }> => {
  const [lotteries, { data: rows }] = await Promise.all([
    queryLotteries(),
    runQuery<{ lottery_code: string }[]>("draws of the day", supabaseServer.from("draw_results").select("lottery_code").eq("draw_date", date)),
  ]);
  // An empty list would look like "no bumper today" and send bumper results to the weekly lottery.
  if (lotteries.length === 0) throw new Error("[supabase] lotteries: no rows returned, bumper schedule unknown");
  return {
    scheduledBumperCodes: lotteries.filter((l) => l.is_bumper && l.draw_date?.slice(0, 10) === date).map(({ code }) => code.toUpperCase()),
    storedLotteryCodes: rows.map(({ lottery_code }) => lottery_code),
  };
};

/** Draw codes saved before `date`, newest first: one weekly lottery, or the BR series shared by all bumpers. */
export const queryPreviousDrawCodes = async (lotteryCode: string, isBumper: boolean, date: string): Promise<string[]> => {
  const base = supabaseServer.from("draw_results").select("draw_code").lt("draw_date", date);
  const { data } = await runQuery<{ draw_code: string }[]>(
    "previous draw codes",
    (isBumper ? base.like("draw_code", "BR-%") : base.eq("lottery_code", lotteryCode)).order("draw_date", { ascending: false }).limit(10),
  );
  return data.map(({ draw_code }) => draw_code);
};

/** One lottery's draw on `date` (or its latest), or null. Never throws (see querySingleDraw). */
export async function getDrawResultFromSupabase(
  lotteryCode: string,
  date?: string,
): Promise<StructuredDrawResult | null> {
  return withFallback("getDrawResult", () => querySingleDraw(lotteryCode, date), null);
}

/** One lottery's draw dates, newest first. Never throws (see queryDrawDates). */
export async function getDrawDatesFromSupabase(
  lotteryCode: string,
): Promise<string[]> {
  return withFallback("getDrawDates", () => queryDrawDates(lotteryCode), []);
}

/** Every draw with prize lists, newest first. Never throws (see queryAllDraws). */
export async function fetchAllDrawResultsFromSupabase(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _forceRefresh = true,
): Promise<StructuredDrawResult[]> {
  return withFallback("fetchAllDrawResults", queryAllDraws, []);
}

/** One lottery's full history, newest first. Never throws (see queryDrawHistory). */
export async function getDrawHistoryFromSupabase(
  lotteryCode: string,
): Promise<StructuredDrawResult[]> {
  return withFallback("getDrawHistory", () => queryDrawHistory(lotteryCode), []);
}

export async function getRecentDrawsFromSupabase(
  limit = 35,
): Promise<StructuredDrawResult[]> {
  try {
    const { data, error } = await supabase
      .from("draw_results")
      .select("*")
      .order("draw_date", { ascending: false })
      .limit(limit);

    if (!error && data && data.length > 0) {
      return data.map((row) => {
        let firstObj: FirstPrize = {};
        let prizesObj: PrizeData = {};
        try {
          firstObj =
            typeof row.first_prize === "string"
              ? JSON.parse(row.first_prize)
              : row.first_prize || {};
        } catch {
          firstObj = {};
        }
        try {
          prizesObj =
            typeof row.prizes === "string"
              ? JSON.parse(row.prizes)
              : row.prizes || {};
        } catch {
          prizesObj = {};
        }
        return {
          id: row.id,
          draw_date: row.draw_date,
          draw_name: row.draw_name,
          draw_code: row.draw_code,
          lottery_code: row.lottery_code,
          first: firstObj,
          prizes: prizesObj,
          created_at: row.created_at,
        };
      });
    }
  } catch (e) {
    console.warn("Supabase getRecentDraws error:", e);
  }
  return [];
}

// ---------------------------------------------------------------------------
// Egress-friendly draw queries. `prizes` is the heavy JSON column, so list views
// select DRAW_SUMMARY_COLUMNS and only the draws actually shown in full get it.
// ---------------------------------------------------------------------------

/** Every column the app reads from draw_results except the heavy `prizes` JSON. */
export const DRAW_SUMMARY_COLUMNS =
  "id, draw_date, draw_name, draw_code, lottery_code, first_prize, created_at";
/** Every column the app reads from draw_results (same data as `select("*")`). */
export const DRAW_FULL_COLUMNS = `${DRAW_SUMMARY_COLUMNS}, prizes`;
/** Every column of the lotteries table (matches LotteryRecord). */
export const LOTTERY_COLUMNS =
  "id, day, name, name_ml, code, draw_time, is_bumper, jackpot, ticket_price, draw_date, draw_season, created_at";

interface DrawResultRow {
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

// ---------------------------------------------------------------------------
// Strict queries: THROW on any database error (never return a fake empty result), so the
// server data cache (lib/drawCache.ts) can never store a failure. The exported `get*`
// functions keep the old forgiving behaviour (log + fallback) for every other caller.
// ---------------------------------------------------------------------------

type SupabaseQuery = PromiseLike<{ data: unknown; error: { message: string } | null; count?: number | null }>;

const runQuery = async <T>(label: string, query: SupabaseQuery): Promise<{ data: T; count: number | null }> => {
  const { data, error, count = null } = await query;
  if (error) throw new Error(`[supabase] ${label}: ${error.message}`);
  return { data: (data ?? []) as T, count };
};

/** Runs a strict query; on error logs it and returns `fallback` (the old non-throwing behaviour). */
const withFallback = async <T>(label: string, run: () => Promise<T>, fallback: T): Promise<T> => {
  try {
    return await run();
  } catch (err: unknown) {
    console.error(`[supabase] ${label} failed:`, err instanceof Error ? err.message : String(err));
    return fallback;
  }
};

const monthRange = (month: string): { start: string; next: string } | null => {
  const [year, mon] = month.split("-").map(Number);
  if (!year || !mon || mon < 1 || mon > 12) return null;
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    start: `${year}-${pad(mon)}-01`,
    next: mon === 12 ? `${year + 1}-01-01` : `${year}-${pad(mon + 1)}-01`,
  };
};

/** Every draw with full prize lists, newest first (ticket search / admin). */
export const queryAllDraws = async (): Promise<StructuredDrawResult[]> => {
  const { data } = await runQuery<DrawResultRow[]>(
    "all draws",
    supabase.from("draw_results").select(DRAW_FULL_COLUMNS).order("draw_date", { ascending: false }),
  );
  return data.map(mapDrawResultRow);
};

/** Full draws in a date range (`from` inclusive, `before` exclusive), newest first. */
export const queryDrawsInDateRange = async ({ from, before }: { from?: string; before?: string }): Promise<StructuredDrawResult[]> => {
  let query = supabase.from("draw_results").select(DRAW_FULL_COLUMNS);
  if (from) query = query.gte("draw_date", from);
  if (before) query = query.lt("draw_date", before);
  const { data } = await runQuery<DrawResultRow[]>("draws in range", query.order("draw_date", { ascending: false }));
  return data.map(mapDrawResultRow);
};

/** One lottery's full history, newest first. */
export const queryDrawHistory = async (lotteryCode: string): Promise<StructuredDrawResult[]> => {
  const { data } = await runQuery<DrawResultRow[]>(
    "draw history",
    supabase
      .from("draw_results")
      .select(DRAW_FULL_COLUMNS)
      .eq("lottery_code", lotteryCode.toUpperCase())
      .order("draw_date", { ascending: false }),
  );
  return data.map(mapDrawResultRow);
};

/** One lottery's draw dates, newest first. */
export const queryDrawDates = async (lotteryCode: string): Promise<string[]> => {
  const { data } = await runQuery<{ draw_date: string }[]>(
    "draw dates",
    supabase
      .from("draw_results")
      .select("draw_date")
      .eq("lottery_code", lotteryCode.toUpperCase())
      .order("draw_date", { ascending: false }),
  );
  return data.map((d) => d.draw_date);
};

/** One lottery's draw on `date` (or its latest draw when no date), or null when none exists. */
export const querySingleDraw = async (lotteryCode: string, date?: string): Promise<StructuredDrawResult | null> => {
  const base = supabase.from("draw_results").select(DRAW_FULL_COLUMNS).eq("lottery_code", lotteryCode.toUpperCase());
  const { data } = await runQuery<DrawResultRow[]>(
    "single draw",
    date ? base.eq("draw_date", date) : base.order("draw_date", { ascending: false }).limit(1),
  );
  return data[0] ? mapDrawResultRow(data[0]) : null;
};

/** Postponed draws (optionally for one date), newest first. */
export const queryPostponedDraws = async (date?: string): Promise<PostponedDraw[]> => {
  const base = supabase.from("postponed_draws").select("*").order("draw_date", { ascending: false });
  const { data } = await runQuery<PostponedDraw[]>("postponed draws", date ? base.eq("draw_date", date) : base);
  return data;
};

/** Admin-set draw statuses (live / completed) for one date. */
/** PostgREST "table not in schema cache" / Postgres "undefined table". */
const MISSING_TABLE_CODES = new Set(["PGRST205", "42P01"]);
let warnedDrawStatusMissing = false;

export const queryDrawStatuses = async (date: string): Promise<DrawStatusRecord[]> => {
  const { data, error } = await supabase
    .from("draw_status")
    .select("draw_date, lottery_code, status, updated_at")
    .eq("draw_date", date);
  if (error) {
    // Before supabase/migrations/20261212000000_draw_status.sql is applied the table does not
    // exist: that only means "no status set", so pages show no badge (warned once per server).
    if (MISSING_TABLE_CODES.has(error.code ?? "")) {
      if (!warnedDrawStatusMissing) {
        warnedDrawStatusMissing = true;
        console.warn("[supabase] draw_status table not found: apply migration 20261212000000_draw_status.sql to enable result status badges.");
      }
      return [];
    }
    throw new Error(`[supabase] draw statuses: ${error.message}`);
  }
  return (data ?? []) as DrawStatusRecord[];
};

/** Sets (or, with status null, clears) the admin status of one draw. Server-only (service role). */
export const saveDrawStatus = async (
  draw_date: string,
  lottery_code: string,
  status: DrawStatus | null,
): Promise<{ success: boolean; data?: DrawStatusRecord | null; error?: string }> => {
  const code = lottery_code.toUpperCase();
  try {
    if (!status) {
      const { error } = await supabaseServer.from("draw_status").delete().eq("draw_date", draw_date).eq("lottery_code", code);
      return error ? { success: false, error: error.message } : { success: true, data: null };
    }
    const { data, error } = await supabaseServer
      .from("draw_status")
      .upsert({ draw_date, lottery_code: code, status, updated_at: new Date().toISOString() }, { onConflict: "draw_date,lottery_code" })
      .select("draw_date, lottery_code, status, updated_at")
      .single();
    return error ? { success: false, error: error.message } : { success: true, data: data as DrawStatusRecord };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[supabase] saveDrawStatus failed:", message);
    return { success: false, error: message };
  }
};

/** The lotteries table, ordered by id (may be empty). */
export const queryLotteries = async (): Promise<LotteryRecord[]> => {
  const { data } = await runQuery<LotteryRecord[]>(
    "lotteries",
    supabase.from("lotteries").select(LOTTERY_COLUMNS).order("id", { ascending: true }),
  );
  return data;
};

/** One page of draws (newest first) without `prizes`, plus the total row count for "load more". */
export const queryDrawSummariesPage = async (
  offset = 0,
  limit = 20,
): Promise<{ results: StructuredDrawResult[]; total: number }> => {
  const { data, count } = await runQuery<DrawResultRow[]>(
    "draw page",
    supabase
      .from("draw_results")
      .select(DRAW_SUMMARY_COLUMNS, { count: "exact" })
      .order("draw_date", { ascending: false })
      .order("lottery_code", { ascending: true })
      .range(offset, offset + limit - 1),
  );
  const results = data.map(mapDrawResultRow);
  return { results, total: count ?? offset + results.length };
};
export const getDrawSummariesPage = (offset = 0, limit = 20) =>
  withFallback("getDrawSummariesPage", () => queryDrawSummariesPage(offset, limit), { results: [], total: 0 });

/** Draws of one calendar month ("YYYY-MM") without `prizes` — for the home calendar dots. */
export const queryDrawSummariesForMonth = async (month: string): Promise<StructuredDrawResult[]> => {
  const range = monthRange(month);
  if (!range) return [];
  const { data } = await runQuery<DrawResultRow[]>(
    "draw month",
    supabase
      .from("draw_results")
      .select(DRAW_SUMMARY_COLUMNS)
      .gte("draw_date", range.start)
      .lt("draw_date", range.next)
      .order("draw_date", { ascending: false }),
  );
  return data.map(mapDrawResultRow);
};
export const getDrawSummariesForMonth = (month: string) =>
  withFallback("getDrawSummariesForMonth", () => queryDrawSummariesForMonth(month), []);

/** Every distinct draw date (newest first) — only the date column, for date-picker dots. */
export const queryPublishedDrawDates = async (): Promise<string[]> => {
  const { data } = await runQuery<{ draw_date: string }[]>(
    "published dates",
    supabase.from("draw_results").select("draw_date").order("draw_date", { ascending: false }).limit(5000),
  );
  return [...new Set(data.map((r) => r.draw_date))];
};
export const getPublishedDrawDates = () => withFallback("getPublishedDrawDates", queryPublishedDrawDates, []);

/** Latest draws of one lottery (newest first) without `prizes`. */
export const queryDrawSummariesForLottery = async (lotteryCode: string, limit = 10): Promise<StructuredDrawResult[]> => {
  const { data } = await runQuery<DrawResultRow[]>(
    "lottery recent",
    supabase
      .from("draw_results")
      .select(DRAW_SUMMARY_COLUMNS)
      .eq("lottery_code", lotteryCode.toUpperCase())
      .order("draw_date", { ascending: false })
      .limit(limit),
  );
  return data.map(mapDrawResultRow);
};
export const getDrawSummariesForLottery = (lotteryCode: string, limit = 10) =>
  withFallback("getDrawSummariesForLottery", () => queryDrawSummariesForLottery(lotteryCode, limit), []);

/** Full draws (with `prizes`) for one date ("YYYY-MM-DD"). */
export const queryDrawsForDate = async (date: string): Promise<StructuredDrawResult[]> => {
  const { data } = await runQuery<DrawResultRow[]>(
    "draws for date",
    supabase.from("draw_results").select(DRAW_FULL_COLUMNS).eq("draw_date", date).order("lottery_code", { ascending: true }),
  );
  return data.map(mapDrawResultRow);
};
export const getDrawsForDate = (date: string) => withFallback("getDrawsForDate", () => queryDrawsForDate(date), []);

/** The latest `limit` draws (with `prizes`), newest first. */
export const queryRecentDraws = async (limit: number): Promise<StructuredDrawResult[]> => {
  const { data } = await runQuery<DrawResultRow[]>(
    "recent draws",
    supabase.from("draw_results").select(DRAW_FULL_COLUMNS).order("draw_date", { ascending: false }).limit(limit),
  );
  return data.map(mapDrawResultRow);
};

/**
 * Full draws (with `prizes`) for the latest `dateCount` distinct draw dates, plus any `extraDates`
 * (e.g. today). Newest first. Used by the homepage hero and the AI routes.
 */
export const queryDrawsForLatestDates = async (
  dateCount = 2,
  extraDates: string[] = [],
): Promise<StructuredDrawResult[]> => {
  const { data: dateRows } = await runQuery<{ draw_date: string }[]>(
    "latest dates",
    supabase.from("draw_results").select("draw_date").order("draw_date", { ascending: false }).limit(dateCount * 5),
  );
  const latestDates = [...new Set(dateRows.map((r) => r.draw_date))].slice(0, dateCount);
  const dates = [...new Set([...latestDates, ...extraDates])];
  if (dates.length === 0) return [];
  const { data } = await runQuery<DrawResultRow[]>(
    "latest draws",
    supabase.from("draw_results").select(DRAW_FULL_COLUMNS).in("draw_date", dates).order("draw_date", { ascending: false }),
  );
  return sortDrawsNewestFirst(data.map(mapDrawResultRow));
};
export const getDrawsForLatestDates = (dateCount = 2, extraDates: string[] = []) =>
  withFallback("getDrawsForLatestDates", () => queryDrawsForLatestDates(dateCount, extraDates), []);

/**
 * Lightweight sitemap-only fetch: only retrieves lottery_code, draw_date, created_at.
 * Uses range-based pagination to bypass Supabase's default 1000-row cap,
 * ensuring ALL draw result pages are included in the sitemap.
 */
export interface AnnouncedBumperDraw {
  code: string;
  name: string;
  date: string;
  drawTime: string;
  jackpot: string | null;
  ticketPrice: string | null;
}

/**
 * Bumper draw dates announced by the department, as set by admins in the
 * `lotteries.draw_date` column. Single source of truth for upcoming bumper draws.
 */
export async function getAnnouncedBumperDraws(
  fromDate?: string,
): Promise<AnnouncedBumperDraw[]> {
  try {
    let query = supabase
      .from("lotteries")
      .select("code, name, draw_date, draw_time, jackpot, ticket_price")
      .eq("is_bumper", true)
      .not("draw_date", "is", null);
    if (fromDate) query = query.gte("draw_date", fromDate);

    const { data, error } = await query.order("draw_date", { ascending: true });
    if (error) {
      console.error("[supabase] announced bumper draws error:", error.message);
      return [];
    }
    return (data ?? [])
      .filter((row) => Boolean(row.code && row.draw_date))
      .map(({ code, name, draw_date, draw_time, jackpot, ticket_price }) => ({
        code,
        name: name ?? ALL_LOTTERIES.find((l) => l.code === code)?.name ?? code,
        date: draw_date,
        drawTime: draw_time ?? "2:00 PM",
        jackpot: jackpot ?? ALL_LOTTERIES.find((l) => l.code === code)?.jackpot ?? null,
        ticketPrice: ticket_price ?? null,
      }));
  } catch (err: unknown) {
    console.error(
      "[supabase] announced bumper draws exception:",
      err instanceof Error ? err.message : String(err),
    );
    return [];
  }
}

export async function fetchDrawResultsForSitemap(
  limit = Number.POSITIVE_INFINITY,
  /** Only draws on or after this ISO date (e.g. the noindex cutoff). */
  sinceDate?: string,
  /** Only these lottery codes (e.g. the bumper codes, which stay indexable at any age). */
  codes?: string[]
): Promise<{ lottery_code: string; draw_date: string; created_at?: string }[]> {
  const PAGE_SIZE = 1000;
  const rows: { lottery_code: string; draw_date: string; created_at?: string }[] = [];
  try {
    for (let from = 0; rows.length < limit; from += PAGE_SIZE) {
      const to = from + Math.min(PAGE_SIZE, limit - rows.length) - 1;
      let query = supabase.from("draw_results").select("lottery_code, draw_date, created_at");
      if (sinceDate) query = query.gte("draw_date", sinceDate);
      if (codes?.length) query = query.in("lottery_code", codes);
      const { data, error } = await query
        .order("draw_date", { ascending: false })
        .range(from, to);

      if (error || !data) {
        console.warn("Sitemap fetch note:", error?.message);
        break;
      }
      rows.push(...data);
      if (data.length < to - from + 1) break;
    }

    // Deduplicate by lottery_code + draw_date
    const seen = new Set<string>();
    return rows.filter((row) => {
      const key = `${row.lottery_code}::${row.draw_date}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  } catch (e) {
    console.error("Sitemap fetch error:", e);
    return [];
  }
}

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

export async function searchTicketsInSupabase(queryTicket: string) {
  return searchTicketsInDraws(queryTicket, await fetchAllDrawResultsFromSupabase());
}

/** Ticket matching over an already-loaded draw list (e.g. the server-cached list in /api/search). */
export function searchTicketsInDraws(queryTicket: string, allResults: StructuredDrawResult[]) {
  const matches: Array<{
    draw_date: string;
    draw_name: string;
    draw_code: string;
    lottery_code: string;
    prize_tier: string;
    prize_amount?: string;
    ticket_matched: string;
    series_note?: string;
  }> = [];

  const rawQuery = queryTicket.trim().toUpperCase();
  const queryDigits = rawQuery.replace(/\D/g, "");
  const querySeries = rawQuery.replace(/[^A-Z]/gi, "").trim();

  for (const draw of allResults) {
    if (draw.first?.ticket) {
      const firstRaw = draw.first.ticket.toUpperCase();
      const firstDigits = firstRaw.replace(/\D/g, "");
      const firstSeries = firstRaw.replace(/[^A-Z]/gi, "").trim();

      if (queryDigits.length === 6 && queryDigits === firstDigits) {
        if (querySeries && firstSeries && querySeries !== firstSeries) {
          // Exact 6 digits match 1st prize but different series => Consolation Prize!
          matches.push({
            draw_date: draw.draw_date,
            draw_name: draw.draw_name,
            draw_code: draw.draw_code,
            lottery_code: draw.lottery_code,
            prize_tier: "Consolation Prize",
            prize_amount: draw.prizes?.amounts?.["consolation"] || "₹8,000/-",
            ticket_matched: `${querySeries} ${queryDigits}`,
            series_note: `Consolation prize for matching 1st prize digits with series '${querySeries}' (1st prize was '${firstSeries} ${firstDigits}')`,
          });
        } else {
          const matchRes = validateTicketMatch(queryTicket, draw.first.ticket);
          if (matchRes.isMatch) {
            matches.push({
              draw_date: draw.draw_date,
              draw_name: draw.draw_name,
              draw_code: draw.draw_code,
              lottery_code: draw.lottery_code,
              prize_tier: "1st Prize Winner",
              prize_amount: draw.prizes.amounts?.["1st"] || "1,00,00,000/-",
              ticket_matched: draw.first.ticket,
              series_note: matchRes.seriesNote,
            });
          }
        }
      }
    }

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

    for (const tier of tiers) {
      const nums = draw.prizes?.[tier] || [];
      const amount = draw.prizes.amounts?.[tier];

      for (const num of nums) {
        const matchRes = validateTicketMatch(queryTicket, num);
        if (matchRes.isMatch) {
          matches.push({
            draw_date: draw.draw_date,
            draw_name: draw.draw_name,
            draw_code: draw.draw_code,
            lottery_code: draw.lottery_code,
            prize_tier:
              tier === "consolation" ? "Consolation Prize" : `${tier} Prize`,
            prize_amount: amount,
            ticket_matched: num,
            series_note: matchRes.seriesNote,
          });
        }
      }
    }
  }

  return matches;
}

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

/**
 * Check if a given date has a Bumper Lottery scheduled in Supabase
 */
export async function checkIsBumperDrawDate(
  date: string,
): Promise<LotteryRecord | null> {
  try {
    const lotteries = await getLotteriesFromSupabase();
    const bumper = lotteries.find((l) => l.is_bumper && l.draw_date === date);
    return bumper || null;
  } catch (e) {
    console.warn("checkIsBumperDrawDate error:", e);
    return null;
  }
}

/**
 * Fetch list of postponed/no-draw dates from Supabase
 */
export async function getPostponedDraws(
  date?: string,
): Promise<PostponedDraw[]> {
  return withFallback("getPostponedDraws", () => queryPostponedDraws(date), []);
}

/**
 * Check if a specific date or lottery is marked as postponed/no-draw
 */
export async function checkIsDatePostponed(
  date: string,
  lotteryCode?: string,
): Promise<PostponedDraw | null> {
  try {
    const list = await getPostponedDraws(date);
    if (!list || list.length === 0) return null;

    if (lotteryCode) {
      const codeUpper = lotteryCode.toUpperCase();
      const specific = list.find(
        (p) =>
          p.lottery_code.toUpperCase() === codeUpper ||
          p.lottery_code.toUpperCase() === "ALL",
      );
      return specific || null;
    }

    return list[0] || null;
  } catch (e) {
    console.warn("checkIsDatePostponed error:", e);
    return null;
  }
}

/**
 * Save or update a postponed draw entry
 */
export async function savePostponedDraw(
  item: Omit<PostponedDraw, "id" | "created_at" | "updated_at"> & {
    id?: number;
  },
): Promise<{ success: boolean; data?: PostponedDraw; error?: string }> {
  try {
    const payload = {
      draw_date: item.draw_date,
      lottery_code: (item.lottery_code || "ALL").toUpperCase(),
      status: item.status || "postponed",
      reason: item.reason,
      rescheduled_date: item.rescheduled_date || null,
      disable_cron: item.disable_cron ?? true,
      updated_at: new Date().toISOString(),
    };

    if (item.id) {
      const { data, error } = await supabaseServer
        .from("postponed_draws")
        .update(payload)
        .eq("id", item.id)
        .select();

      if (error) return { success: false, error: error.message };
      return { success: true, data: data?.[0] };
    } else {
      const { data, error } = await supabaseServer
        .from("postponed_draws")
        .upsert(payload, { onConflict: "draw_date,lottery_code" })
        .select();

      if (error) {
        // Fallback insert
        const { data: insData, error: insErr } = await supabaseServer
          .from("postponed_draws")
          .insert(payload)
          .select();
        if (insErr) return { success: false, error: insErr.message };
        return { success: true, data: insData?.[0] };
      }
      return { success: true, data: data?.[0] };
    }
  } catch (err: unknown) {
    return {
      success: false,
      error:
        err instanceof Error ? err.message : "Failed to save postponed draw",
    };
  }
}

/**
 * Delete a postponed draw entry
 */
export async function deletePostponedDraw(id: number): Promise<boolean> {
  try {
    const { error } = await supabaseServer
      .from("postponed_draws")
      .delete()
      .eq("id", id);
    return !error;
  } catch (e) {
    console.warn("deletePostponedDraw error:", e);
    return false;
  }
}

/**
 * Fetch all lotteries (weekly + bumper) from Supabase
 */
export async function getLotteriesFromSupabase(): Promise<LotteryRecord[]> {
  const rows = await withFallback("getLotteries", queryLotteries, []);
  return rows.length > 0 ? rows : getStaticLotteryRecords();
}

/** Static lottery list used when the lotteries table is unreachable or empty. */
export const getStaticLotteryRecords = (): LotteryRecord[] =>
  ALL_LOTTERIES.map((l, idx) => ({
    id: idx + 1,
    day: l.day,
    name: l.name,
    name_ml: l.nameMl,
    code: l.code,
    draw_time: "3:00 PM",
    is_bumper: l.is_bumper,
    jackpot: "jackpot" in l && typeof l.jackpot === "string" ? l.jackpot : undefined,
    draw_season: "draw_season" in l && typeof l.draw_season === "string" ? l.draw_season : undefined,
  }));

/**
 * Save or update lottery definition (weekly or bumper)
 */
export async function saveLotteryToSupabase(
  lottery: Partial<LotteryRecord>,
): Promise<{ success: boolean; data?: LotteryRecord; error?: string }> {
  try {
    const payload = {
      day:
        lottery.day ||
        (lottery.is_bumper
          ? `Bumper (${lottery.draw_season || "Special"})`
          : "Daily"),
      name: lottery.name,
      name_ml: lottery.name_ml || lottery.name,
      code: (lottery.code || "").toUpperCase(),
      draw_time:
        lottery.draw_time || (lottery.is_bumper ? "2:00 PM" : "3:00 PM"),
      is_bumper: !!lottery.is_bumper,
      jackpot: lottery.jackpot || null,
      ticket_price: lottery.ticket_price || null,
      draw_date: lottery.draw_date || null,
      draw_season: lottery.draw_season || null,
    };

    if (lottery.id) {
      const { data, error } = await supabaseServer
        .from("lotteries")
        .update(payload)
        .eq("id", lottery.id)
        .select();

      if (error) return { success: false, error: error.message };
      return { success: true, data: data?.[0] };
    } else {
      const { data, error } = await supabaseServer
        .from("lotteries")
        .upsert(payload, { onConflict: "code" })
        .select();

      if (error) {
        const { data: insData, error: insErr } = await supabaseServer
          .from("lotteries")
          .insert(payload)
          .select();
        if (insErr) return { success: false, error: insErr.message };
        return { success: true, data: insData?.[0] };
      }
      return { success: true, data: data?.[0] };
    }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to save lottery",
    };
  }
}

/**
 * Delete lottery definition from Supabase
 */
export async function deleteLotteryFromSupabase(id: number): Promise<boolean> {
  try {
    const { error } = await supabaseServer.from("lotteries").delete().eq("id", id);
    return !error;
  } catch (e) {
    console.warn("deleteLotteryFromSupabase error:", e);
    return false;
  }
}

/**
 * Delete draw result from Supabase
 */
export async function deleteDrawResultFromSupabase(
  id: number,
): Promise<boolean> {
  try {
    bustDrawResultsCache();
    const { error } = await supabaseServer.from("draw_results").delete().eq("id", id);
    return !error;
  } catch (e) {
    console.warn("deleteDrawResultFromSupabase error:", e);
    return false;
  }
}

/**
 * Save manual draw result (Weekly or Bumper) with complete prize structure
 */
export async function saveManualDrawResultToSupabase(
  data: StructuredDrawResult,
): Promise<{ success: boolean; data?: StructuredDrawResult; error?: string }> {
  try {
    bustDrawResultsCache();
    const rowPayload = {
      draw_date: data.draw_date,
      draw_name: data.draw_name,
      draw_code: data.draw_code,
      lottery_code: data.lottery_code.toUpperCase(),
      first_prize: data.first || {},
      prizes: data.prizes || {},
      created_at: new Date().toISOString(),
    };

    if (data.id) {
      const { data: updated, error } = await supabaseServer
        .from("draw_results")
        .update(rowPayload)
        .eq("id", data.id)
        .select();

      if (error) return { success: false, error: error.message };
      return { success: true, data: updated?.[0] };
    }

    const { data: upserted, error } = await supabaseServer
      .from("draw_results")
      .upsert(rowPayload, { onConflict: "draw_date,lottery_code" })
      .select();

    if (error) {
      const { data: inserted, error: insErr } = await supabaseServer
        .from("draw_results")
        .insert(rowPayload)
        .select();
      if (insErr) return { success: false, error: insErr.message };
      return { success: true, data: inserted?.[0] };
    }

    return { success: true, data: upserted?.[0] };
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to save draw result",
    };
  }
}

const CRON_CONFIG_KEYS = [
  "cron_enabled",
  "cron_start_time",
  "cron_phase1_end_time",
  "cron_end_time",
  "cron_frequency_mins",
  "cron_phase2_frequency_mins",
  "cron_bumper_start_time",
  "cron_bumper_phase1_end_time",
  "cron_bumper_end_time",
  "cron_bumper_frequency_mins",
  "cron_bumper_phase2_frequency_mins",
  "app_url",
  "cron_secret",
  "last_broadcast_key",
  "last_broadcast_draw",
  "last_broadcast_time",
];

/** Reads one app_config value (server only). Returns null when missing or on error. */
export async function getAppConfigValue(key: string): Promise<string | null> {
  try {
    const { data, error } = await supabaseServer.from("app_config").select("value").eq("key", key).maybeSingle();
    if (error) {
      console.warn(`getAppConfigValue(${key}) error:`, error.message);
      return null;
    }
    return (data?.value as string | undefined) ?? null;
  } catch (err: unknown) {
    console.warn(`getAppConfigValue(${key}) error:`, err instanceof Error ? err.message : String(err));
    return null;
  }
}

/**
 * Fetch dynamic Cron & App configurations from `app_config`
 */
export async function getCronConfigFromSupabase(): Promise<CronConfig> {
  const defaultConfig: CronConfig = {
    cron_enabled: true,
    cron_start_time: "15:00",
    cron_phase1_end_time: "16:00",
    cron_end_time: "17:00",
    cron_frequency_mins: "1",
    cron_phase2_frequency_mins: "5",
    cron_bumper_start_time: "14:00",
    cron_bumper_phase1_end_time: "16:00",
    cron_bumper_end_time: "18:00",
    cron_bumper_frequency_mins: "1",
    cron_bumper_phase2_frequency_mins: "5",
    app_url: "https://www.keralalotteryresultstoday.in",
    cron_secret: "",
  };

  try {
    // Only the keys used here: app_config also holds large ai_pred_* JSON blobs.
    const { data, error } = await supabaseServer.from("app_config").select("key, value").in("key", CRON_CONFIG_KEYS);
    if (!error && data) {
      const configMap: Record<string, string> = {};
      data.forEach((row: { key: string; value: string }) => {
        configMap[row.key] = row.value;
      });

      return {
        cron_enabled: configMap["cron_enabled"] !== "false",
        cron_start_time:
          configMap["cron_start_time"] || defaultConfig.cron_start_time,
        cron_phase1_end_time:
          configMap["cron_phase1_end_time"] ||
          defaultConfig.cron_phase1_end_time,
        cron_end_time:
          configMap["cron_end_time"] || defaultConfig.cron_end_time,
        cron_frequency_mins:
          configMap["cron_frequency_mins"] || defaultConfig.cron_frequency_mins,
        cron_phase2_frequency_mins:
          configMap["cron_phase2_frequency_mins"] ||
          defaultConfig.cron_phase2_frequency_mins,
        cron_bumper_start_time:
          configMap["cron_bumper_start_time"] ||
          defaultConfig.cron_bumper_start_time,
        cron_bumper_phase1_end_time:
          configMap["cron_bumper_phase1_end_time"] ||
          defaultConfig.cron_bumper_phase1_end_time,
        cron_bumper_end_time:
          configMap["cron_bumper_end_time"] ||
          defaultConfig.cron_bumper_end_time,
        cron_bumper_frequency_mins:
          configMap["cron_bumper_frequency_mins"] ||
          defaultConfig.cron_bumper_frequency_mins,
        cron_bumper_phase2_frequency_mins:
          configMap["cron_bumper_phase2_frequency_mins"] ||
          defaultConfig.cron_bumper_phase2_frequency_mins,
        app_url: configMap["app_url"] || defaultConfig.app_url,
        cron_secret: configMap["cron_secret"] || defaultConfig.cron_secret,
        // Needed by broadcaster de-duplication; without these every cron tick re-sends.
        last_broadcast_key: configMap["last_broadcast_key"],
        last_broadcast_draw: configMap["last_broadcast_draw"],
        last_broadcast_time: configMap["last_broadcast_time"],
      };
    }
  } catch (e) {
    console.warn("getCronConfigFromSupabase note:", e);
  }

  return defaultConfig;
}

/**
 * Update Cron & App configurations in `app_config`
 */
export async function updateCronConfigInSupabase(
  configs: Record<string, string>,
): Promise<{ success: boolean; error?: string }> {
  try {
    const upsertRows = Object.entries(configs).map(([key, value]) => ({
      key,
      value: String(value),
      updated_at: new Date().toISOString(),
    }));

    const { error } = await supabaseServer
      .from("app_config")
      .upsert(upsertRows, { onConflict: "key" });

    if (error) {
      console.error("updateCronConfigInSupabase error:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("updateCronConfigInSupabase error:", msg);
    return { success: false, error: msg };
  }
}

/**
 * Log cron execution to `cron_logs` table (Disabled to stop writing logs)
 */
export async function logCronExecutionInSupabase(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  log: Omit<CronLog, "id" | "created_at">,
): Promise<void> {
  // Logging disabled
  return;
}

/**
 * Get recent cron execution logs
 */
export async function getCronLogsFromSupabase(limit = 30): Promise<CronLog[]> {
  try {
    const { data, error } = await supabaseServer
      .from("cron_logs")
      .select("*")
      .order("execution_time", { ascending: false })
      .limit(limit);

    if (!error && data) {
      return data as CronLog[];
    }
  } catch (err: unknown) {
    console.warn("getCronLogsFromSupabase note:", err);
  }
  return [];
}

export interface CachedAiPatternRecord {
  lottery_code: string;
  lottery_name: string;
  draws_count: number;
  latest_draw_date?: string;
  analysis: unknown;
  updated_at?: string;
}

/**
 * Fetch cached AI pattern prediction from Supabase
 * Tries `ai_pattern_predictions` table first, falls back to `app_config` table
 */
export async function getCachedAiPatternPrediction(
  lotteryCode: string,
): Promise<CachedAiPatternRecord | null> {
  const code = (lotteryCode || "ALL").toUpperCase();

  // 1. Try dedicated ai_pattern_predictions table
  try {
    const { data, error } = await supabase
      .from("ai_pattern_predictions")
      .select("*")
      .eq("lottery_code", code)
      .maybeSingle();

    if (data && !error && data.analysis) {
      return data as CachedAiPatternRecord;
    }
  } catch (err) {
    console.warn("ai_pattern_predictions table check note:", err);
  }

  // 2. Fallback to app_config table
  try {
    const { data } = await supabase
      .from("app_config")
      .select("value, updated_at")
      .eq("key", `ai_pred_${code}`)
      .maybeSingle();

    if (data?.value) {
      const parsed = JSON.parse(data.value);
      return {
        ...parsed,
        updated_at: data.updated_at || parsed.updated_at,
      } as CachedAiPatternRecord;
    }
  } catch (err) {
    console.warn("app_config AI cache fallback note:", err);
  }

  return null;
}

/**
 * Save or update AI pattern prediction in Supabase
 * Persists to `ai_pattern_predictions` (and `app_config` as fallback)
 */
export async function saveAiPatternPrediction(
  record: CachedAiPatternRecord,
): Promise<boolean> {
  const code = (record.lottery_code || "ALL").toUpperCase();
  const now = new Date().toISOString();

  let saved = false;

  // 1. Try upserting to ai_pattern_predictions table
  try {
    const { error } = await supabaseServer.from("ai_pattern_predictions").upsert(
      {
        lottery_code: code,
        lottery_name: record.lottery_name,
        draws_count: record.draws_count,
        latest_draw_date: record.latest_draw_date || null,
        analysis: record.analysis,
        updated_at: now,
      },
      { onConflict: "lottery_code" },
    );

    if (!error) {
      saved = true;
    }
  } catch (err) {
    console.warn("ai_pattern_predictions upsert note:", err);
  }

  // 2. Always maintain backup copy in app_config
  try {
    await supabaseServer.from("app_config").upsert(
      {
        key: `ai_pred_${code}`,
        value: JSON.stringify({
          ...record,
          updated_at: now,
        }),
        updated_at: now,
      },
      { onConflict: "key" },
    );
    saved = true;
  } catch (err) {
    console.warn("app_config fallback upsert note:", err);
  }

  return saved;
}
