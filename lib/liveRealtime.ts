import type { RealtimeChannel, SupabaseClient } from "@supabase/supabase-js";

/**
 * Results only change during the live draw: bumper 14:00–16:30 IST, weekly 15:00–16:30 IST
 * (the sync window set in the admin panel). Outside it a realtime socket only costs Supabase
 * connections (plan quota of concurrent clients) and change-polling load, so pages connect only
 * inside this window (with a small margin) and only while the tab is visible.
 */
export const LIVE_WINDOW_START_MINUTES = 13 * 60 + 55; // 13:55 IST
export const LIVE_WINDOW_END_MINUTES = 16 * 60 + 40; // 16:40 IST
const RECHECK_INTERVAL_MS = 60_000;

/**
 * When Supabase refuses the socket (ConnectionRateLimitReached / too_many_connections at the
 * draw-time peak), supabase-js keeps retrying, and every retry is refused again. After this many
 * failed joins the channel is dropped and the page polls instead, which frees the slot for others.
 */
const MAX_FAILED_JOINS = 2;
/** How long to stay on polling before trying the socket again. */
const REALTIME_BACKOFF_MS = 5 * 60_000;
/** A client download slower than this may have missed a change since the page loaded its data. */
const SLOW_CLIENT_LOAD_MS = 3000;
/** Polling interval while the socket is unavailable (plus jitter so clients don't sync up). */
const FALLBACK_POLL_MS = 45_000;
const FALLBACK_POLL_JITTER_MS = 15_000;

/** Minutes since midnight in IST, independent of the device's timezone. */
export const getISTMinutes = (now: Date = new Date()): number => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find(({ type }) => type === "hour")?.value ?? 0);
  const minute = Number(parts.find(({ type }) => type === "minute")?.value ?? 0);
  return hour * 60 + minute;
};

/** Today's date (YYYY-MM-DD) and weekday name ("Monday") in IST. */
export const getISTToday = (now: Date = new Date()): { date: string; weekday: string } => ({
  date: now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }),
  weekday: now.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", weekday: "long" }),
});

export const isLiveWindowNow =(now: Date = new Date()): boolean => {
  const minutes = getISTMinutes(now);
  return minutes >= LIVE_WINDOW_START_MINUTES && minutes <= LIVE_WINDOW_END_MINUTES;
};

export type GatedChannelStatus = "connected" | "connecting" | "idle" | "polling";

interface GatedChannelOptions {
  /**
   * Builds the channel with its .on(...) handlers, on the Supabase client it is given (downloaded
   * only when a socket is really opened). Do not call .subscribe(); it is done here.
   * Omit it for pages that don't need instant updates: they then only poll `onResync` during the
   * live window and never use one of the project's limited realtime connections.
   */
  build?: (client: SupabaseClient) => RealtimeChannel;
  /**
   * Called after a (re)connect, so changes missed while disconnected are fetched once.
   * Also used as the poll while the realtime quota is full.
   */
  onResync?: () => void;
  onStatus?: (status: GatedChannelStatus) => void;
  /** Extra condition (e.g. "this page shows today's draw"). Default: always. */
  isRelevant?: () => boolean;
}

/**
 * Opens the realtime channel only while (live window && tab visible && isRelevant), and closes it
 * otherwise. Re-evaluated every minute and on visibility changes. If Supabase refuses the
 * connection (quota full), falls back to polling `onResync` and retries the socket later.
 * Returns a dispose function.
 */
export const startGatedChannel = ({ build, onResync, onStatus, isRelevant = () => true }: GatedChannelOptions): (() => void) => {
  let channel: RealtimeChannel | null = null;
  let client: SupabaseClient | null = null;
  /** True while the Supabase library is downloading, so a channel is never opened twice. */
  let opening = false;
  let disposed = false;
  let hasConnectedBefore = false;
  let failedJoins = 0;
  let realtimeBlockedUntil = 0;
  let pollTimer: ReturnType<typeof setTimeout> | null = null;

  const runResync = () => {
    try {
      onResync?.();
    } catch (err: unknown) {
      console.warn("[liveRealtime] resync failed:", err instanceof Error ? err.message : String(err));
    }
  };

  const stopPolling = () => {
    if (!pollTimer) return;
    clearTimeout(pollTimer);
    pollTimer = null;
  };

  const schedulePoll = () => {
    stopPolling();
    pollTimer = setTimeout(() => {
      pollTimer = null;
      if (disposed) return;
      runResync();
      schedulePoll();
    }, FALLBACK_POLL_MS + Math.random() * FALLBACK_POLL_JITTER_MS);
  };

  const close = () => {
    if (!channel || !client) return;
    const closing = channel;
    channel = null;
    client.removeChannel(closing).catch((err: unknown) => {
      console.warn("[liveRealtime] removeChannel failed:", err instanceof Error ? err.message : String(err));
    });
  };

  const fallBackToPolling = () => {
    console.warn(
      `[liveRealtime] realtime unavailable after ${failedJoins} failed joins (likely connection quota); polling for ${REALTIME_BACKOFF_MS / 60_000} min`,
    );
    close();
    realtimeBlockedUntil = Date.now() + REALTIME_BACKOFF_MS;
    failedJoins = 0;
    hasConnectedBefore = true;
    onStatus?.("polling");
    runResync();
    schedulePoll();
  };

  const shouldBeLive = () =>
    typeof document !== "undefined" && document.visibilityState === "visible" && isLiveWindowNow() && isRelevant();

  const open = async (buildChannel: (client: SupabaseClient) => RealtimeChannel) => {
    if (opening) return;
    onStatus?.("connecting");
    if (!client) {
      opening = true;
      const startedAt = Date.now();
      try {
        client = (await import("./supabaseClient")).supabase;
        // Makes the first connect refetch once, as a reconnect does.
        if (Date.now() - startedAt > SLOW_CLIENT_LOAD_MS) hasConnectedBefore = true;
      } catch (err: unknown) {
        console.warn("[liveRealtime] Supabase failed to load:", err instanceof Error ? err.message : String(err));
        // Same path as a refused socket: poll now, try the socket again later.
        if (!disposed && shouldBeLive()) fallBackToPolling();
        return;
      } finally {
        opening = false;
      }
      // The page may have been closed or hidden during the download; evaluate() reopens it later.
      if (disposed || !shouldBeLive()) return;
    }
    channel = buildChannel(client).subscribe((status, err) => {
      if (disposed) return;
      if (status === "SUBSCRIBED") {
        failedJoins = 0;
        stopPolling();
        onStatus?.("connected");
        // First connect of the page already has fresh data from its initial load.
        if (hasConnectedBefore) runResync();
        hasConnectedBefore = true;
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        failedJoins += 1;
        console.warn(`[liveRealtime] channel ${status}:`, err?.message ?? "no details");
        if (failedJoins >= MAX_FAILED_JOINS) {
          fallBackToPolling();
        } else {
          onStatus?.("connecting");
        }
      }
    });
  };

  const evaluate = () => {
    if (disposed) return;
    if (!shouldBeLive()) {
      stopPolling();
      if (channel) {
        close();
        hasConnectedBefore = true;
      }
      onStatus?.("idle");
      return;
    }

    if (!build || Date.now() < realtimeBlockedUntil) {
      // Poll-only page, or still backing off: keep polling (restart it if the tab was hidden).
      if (!pollTimer) {
        onStatus?.("polling");
        runResync();
        schedulePoll();
      }
      return;
    }

    // Reopening after the tab was hidden, the window restarted or the backoff ended.
    stopPolling();
    if (!channel) void open(build);
  };

  evaluate();
  const timer = setInterval(evaluate, RECHECK_INTERVAL_MS);
  document.addEventListener("visibilitychange", evaluate);

  return () => {
    disposed = true;
    clearInterval(timer);
    stopPolling();
    document.removeEventListener("visibilitychange", evaluate);
    close();
  };
};
