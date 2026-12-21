import { saveDrawResultToSupabase, StructuredDrawResult, type SaveDrawOptions } from "./supabase";
import { matchLotteryFromApi } from "./lotteryCatalog";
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
import { notifySourceFailures, type AlertTrigger } from "./sourceAlerts";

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
  /** True when nothing was saved because no source showed today's draw yet (not an error). */
  skipped?: boolean;
}

const errorMessage = (err: unknown, fallback = "Sync failed"): string =>
  err instanceof Error ? err.message : String(err ?? fallback);

/** Maps an API response to a known Kerala lottery, saves it, and broadcasts the 1st prize (deduplicated). */
const saveSourceResponse = async (
  chosen: SourceAttempt,
  attemptSummary: SourceAttemptSummary[],
  saveOptions: SaveDrawOptions = {},
): Promise<SyncLotteryResult> => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- upstream JSON, validated fields below
  const json = chosen.json as any;
  const sourceName = chosen.source.name;

  const rawDrawCode = String(json.draw_code).trim().toUpperCase();
  const parsedCode = rawDrawCode.match(/^([A-Z]{2,3})/)?.[1] ?? rawDrawCode.split("-")[0];
  const apiDrawName: string = json.draw_name ?? "Kerala Lottery";
  const matched = matchLotteryFromApi({ drawCode: rawDrawCode, drawName: apiDrawName, drawDate: String(json.draw_date) });

  if (!matched) {
    return {
      success: false,
      error: `${sourceName}: lottery code ${parsedCode} or name "${apiDrawName}" is not a recognized Kerala lottery in our list`,
      source: sourceName,
      attempts: attemptSummary,
    };
  }

  // A weekly draw whose code prefix is not its lottery's (typo like "KY-779" for Karunya) is saved
  // as "KR-779", or the save step would look up the wrong lottery. Bumper "BR-nnn" codes are kept.
  const drawNumber = rawDrawCode.match(/(\d+)\s*$/)?.[1];
  const drawCode = !matched.is_bumper && parsedCode !== matched.code && drawNumber ? `${matched.code}-${drawNumber}` : json.draw_code;
  if (drawCode !== json.draw_code) {
    console.warn(`[sync] ${sourceName}: draw code ${json.draw_code} does not match ${matched.name}; saving as ${drawCode}.`);
  }

  const payload: StructuredDrawResult = {
    draw_date: json.draw_date,
    draw_name: matched.name,
    draw_code: drawCode,
    lottery_code: matched.code,
    first: json.first ?? {},
    prizes: json.prizes ?? {},
  };

  // Save exclusively to Supabase DB. Never broadcast or report success for an unsaved result.
  const saved = await saveDrawResultToSupabase(payload, saveOptions);
  if (!saved) {
    return {
      success: false,
      error: `Failed to save ${matched.code} ${json.draw_date} to the database (check SUPABASE_SERVICE_ROLE_KEY).`,
      source: sourceName,
      attempts: attemptSummary,
    };
  }

  // Report what is actually stored (admin values may have been kept over empty/shorter API data,
  // and a manual sync keeps the admin's draw code / name).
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
    return await saveSourceResponse(chosen, attemptSummary);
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
    return await saveSourceResponse(attempt, attemptSummary, { keepAdminDetails: true, replaceTickets: true });
  } catch (err: unknown) {
    return { success: false, error: errorMessage(err, "Failed to sync this source") };
  }
};
