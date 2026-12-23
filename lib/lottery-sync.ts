import {
  queryDrawDayContext,
  queryPreviousDrawCodes,
  saveSyncedDrawToSupabase,
  StructuredDrawResult,
  type SaveDrawOptions,
} from "./supabase";
import { nextCodeForLottery, resolveDrawIdentity } from "./drawIdentity";
import { broadcastFirstPrizeResult, BroadcastExecutionReport } from "./broadcaster";
import { getISTToday } from "./homeInitialData";
import {
  describeAttempts,
  describeOtherDates,
  isTodaysAttempt,
  fetchFromSources,
  fetchSource,
  getApiSources,
  summarizeAttempts,
  type SourceAttempt,
  type SourceAttemptSummary,
} from "./apiSources";
import { notifyDrawIssue, notifySourceFailures, type AlertTrigger } from "./sourceAlerts";

export interface SyncLotteryResult {
  success: boolean;
  data?: StructuredDrawResult;
  error?: string;
  broadcast?: BroadcastExecutionReport | null;
  /** Name of the API source whose data was used. */
  source?: string;
  /** Result of every source tried this run (for logs / admin). */
  attempts?: SourceAttemptSummary[];
  /**
   * False when the API returned nothing new (the stored row already had this data, so nothing
   * was written). Callers refresh caches/pages only when this is true.
   */
  changed?: boolean;
  /**
   * True when the draw is new or its name, code or 1st prize changed: what the sitemap and feed
   * show. False for lower prize tiers arriving during the live draw.
   */
  listingChanged?: boolean;
  /** True when nothing was saved on purpose: today's draw is not out yet, or its lottery is unclear. */
  skipped?: boolean;
}

const errorMessage = (err: unknown, fallback = "Sync failed"): string =>
  err instanceof Error ? err.message : String(err ?? fallback);

/**
 * Saves an API response under the lottery drawn that day and broadcasts the 1st prize (deduplicated).
 * The date decides the lottery; when the API clearly contradicts it, nothing is saved and the team
 * is emailed.
 */
const saveSourceResponse = async (
  chosen: SourceAttempt,
  attemptSummary: SourceAttemptSummary[],
  trigger: AlertTrigger,
  saveOptions: SaveDrawOptions = {},
): Promise<SyncLotteryResult> => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- upstream JSON, validated fields below
  const json = chosen.json as any;
  const sourceName = chosen.source.name;
  const drawDate = String(json.draw_date).trim().slice(0, 10);
  const apiDrawCode = String(json.draw_code).trim().toUpperCase();
  const apiDrawName = String(json.draw_name ?? "");

  const block = async (reason: string): Promise<SyncLotteryResult> => {
    const error = `${sourceName}: ${reason} Nothing was saved.`;
    console.error(`[sync] blocked: ${error}`);
    await notifyDrawIssue({ key: `blocked:${drawDate}`, title: "Lottery result NOT saved: please check", message: error, trigger });
    return { success: false, skipped: true, error, source: sourceName, attempts: attemptSummary };
  };

  const dayContext = await queryDrawDayContext(drawDate);
  const identity = resolveDrawIdentity({ date: drawDate, ...dayContext, apiDrawCode, apiDrawName });
  if (!identity.ok) return block(identity.reason);
  const { lottery } = identity;

  // The draw code is written only when today's entry does not exist yet.
  let newDrawCode = "";
  if (!dayContext.storedLotteryCodes.includes(lottery.code)) {
    const previousCodes = await queryPreviousDrawCodes(lottery.code, Boolean(lottery.is_bumper), drawDate);
    const nextCode = nextCodeForLottery(lottery, previousCodes, apiDrawCode);
    if (!nextCode) return block(`No draw code could be worked out for ${lottery.name} on ${drawDate}. Save today's entry in the admin panel first.`);
    newDrawCode = nextCode;
    if (newDrawCode !== apiDrawCode) {
      const message = `${lottery.name} ${drawDate} was saved as ${newDrawCode} (last code + 1), but ${sourceName} says ${apiDrawCode}. If ${newDrawCode} is wrong, correct it in the admin panel; the cron will keep your code.`;
      console.warn(`[sync] ${message}`);
      await notifyDrawIssue({ key: `code:${drawDate}`, title: "Check today's draw code", message, trigger });
    }
  }

  const payload: StructuredDrawResult = {
    draw_date: drawDate,
    draw_name: lottery.name,
    draw_code: newDrawCode,
    lottery_code: lottery.code,
    first: json.first ?? {},
    prizes: json.prizes ?? {},
  };

  // Save exclusively to Supabase DB. Never broadcast or report success for an unsaved result.
  const saved = await saveSyncedDrawToSupabase({ ...payload, newDrawCode }, saveOptions);
  if (!saved) {
    return {
      success: false,
      error: `Failed to save ${lottery.code} ${drawDate} to the database (check SUPABASE_SERVICE_ROLE_KEY).`,
      source: sourceName,
      attempts: attemptSummary,
    };
  }

  // Report what is actually stored: an existing entry keeps its draw code and name, and stored
  // values may have been kept over empty/shorter API data.
  const storedRow = saved as {
    draw_name?: string;
    draw_code?: string;
    first_prize?: StructuredDrawResult["first"];
    prizes?: StructuredDrawResult["prizes"];
    changed?: boolean;
    listingChanged?: boolean;
  };
  const storedIdentity = {
    draw_name: storedRow.draw_name ?? payload.draw_name,
    draw_code: storedRow.draw_code ?? payload.draw_code,
  };

  // Auto-broadcast 1st Prize to Telegram Channels/Groups and WhatsApp (runs with smart deduplication)
  let broadcastResult: BroadcastExecutionReport | null = null;
  try {
    broadcastResult = await broadcastFirstPrizeResult({ ...payload, ...storedIdentity });
  } catch (bErr: unknown) {
    console.warn("[Broadcast Error during sync]:", errorMessage(bErr));
  }

  return {
    success: true,
    data: {
      ...payload,
      ...storedIdentity,
      first: storedRow.first_prize ?? payload.first,
      prizes: storedRow.prizes ?? payload.prizes,
    },
    broadcast: broadcastResult,
    source: sourceName,
    attempts: attemptSummary,
    changed: storedRow.changed !== false,
    listingChanged: storedRow.listingChanged !== false,
  };
};

/**
 * Cron / header button: all enabled sources in parallel, highest-priority usable answer wins.
 * Emails the team when a source fails (see lib/sourceAlerts; throttled, never blocks the sync).
 */
export const fetchAndSyncLatestLottery = async (trigger: AlertTrigger = "cron"): Promise<SyncLotteryResult> => {
  try {
    const sources = await getApiSources();
    const { chosen, attempts } = await fetchFromSources(sources);
    const attemptSummary = summarizeAttempts(attempts);
    await notifySourceFailures({ attempts, trigger, usedSource: chosen?.json ? chosen.source.name : undefined, allSourcesTried: true });

    const otherDates = describeOtherDates(attempts);
    if (!chosen?.json && otherDates) {
      return {
        success: false,
        skipped: true,
        error: `No source has today's (${getISTToday()}) result yet: ${otherDates}. Nothing saved; only today's draw is synced.`,
        attempts: attemptSummary,
      };
    }
    if (!chosen?.json) {
      return {
        success: false,
        error: `All ${attempts.length} API source(s) failed — ${describeAttempts(attempts)}`,
        attempts: attemptSummary,
      };
    }
    return await saveSourceResponse(chosen, attemptSummary, trigger);
  } catch (err: unknown) {
    return { success: false, error: errorMessage(err, "Failed to fetch from the API sources") };
  }
};

export interface SourceSyncOutcome {
  sourceId: string;
  name: string;
  result: SyncLotteryResult;
}

/**
 * Admin "Sync all": every enabled saved source, one at a time, lowest priority first, so the
 * highest-priority source is written last and its numbers win when sources disagree.
 */
export const fetchAndSyncAllSources = async (): Promise<SourceSyncOutcome[]> => {
  const targets = (await getApiSources()).filter(({ enabled }) => enabled).reverse();
  const outcomes: SourceSyncOutcome[] = [];
  for (const { id, name } of targets) {
    outcomes.push({ sourceId: id, name, result: await fetchAndSyncFromSource(id) });
  }
  return outcomes;
};

/**
 * Admin "Sync" on one row of the API Sources tab: calls only that saved source (enabled or not)
 * and writes its latest draw to the database.
 */
export const fetchAndSyncFromSource = async (sourceId: string): Promise<SyncLotteryResult> => {
  try {
    const source = (await getApiSources()).find(({ id }) => id === sourceId);
    if (!source) {
      return { success: false, error: "This source is not saved yet. Click “Save order & sources” first, then sync." };
    }

    const attempt = await fetchSource(source);
    const attemptSummary = summarizeAttempts([attempt]);
    await notifySourceFailures({ attempts: [attempt], trigger: "admin-source-sync", allSourcesTried: false });
    if (!attempt.ok || !attempt.json) {
      return { success: false, error: `${source.name}: ${attempt.error ?? "no data returned"}`, source: source.name, attempts: attemptSummary };
    }
    if (!isTodaysAttempt(attempt)) {
      return {
        success: false,
        skipped: true,
        error: `${source.name} shows the ${attempt.drawDate} draw, not today's (${getISTToday()}). Nothing saved; only today's draw is synced.`,
        source: source.name,
        attempts: attemptSummary,
      };
    }
    // Manual sync keeps the admin's draw code / name and prize amounts, but the 1st – 9th prize
    // tickets are replaced with this source's (non-empty) values.
    return await saveSourceResponse(attempt, attemptSummary, "admin-source-sync", { manual: true });
  } catch (err: unknown) {
    return { success: false, error: errorMessage(err, "Failed to sync this source") };
  }
};
