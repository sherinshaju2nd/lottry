import type { RealtimeChannel } from "@supabase/supabase-js";
import { supabase } from "./supabase";

/**
 * Results only change during the live draw: bumper 14:00–16:30 IST, weekly 15:00–16:30 IST
 * (the sync window set in the admin panel). Outside it a realtime socket only costs Supabase
 * connections (500 concurrent max) and change-polling load, so pages connect only inside this
 * window (with a small margin) and only while the tab is visible.
 */
export const LIVE_WINDOW_START_MINUTES = 13 * 60 + 55; // 13:55 IST
export const LIVE_WINDOW_END_MINUTES = 16 * 60 + 40; // 16:40 IST
const RECHECK_INTERVAL_MS = 60_000;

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

export const isLiveWindowNow = (now: Date = new Date()): boolean => {
  const minutes = getISTMinutes(now);
  return minutes >= LIVE_WINDOW_START_MINUTES && minutes <= LIVE_WINDOW_END_MINUTES;
};

interface GatedChannelOptions {
  /** Builds the channel with its .on(...) handlers. Do not call .subscribe(); it is done here. */
  build: () => RealtimeChannel;
  /** Called after a (re)connect, so changes missed while disconnected are fetched once. */
  onResync?: () => void;
  onStatus?: (status: "connected" | "connecting" | "idle") => void;
  /** Extra condition (e.g. "this page shows today's draw"). Default: always. */
  isRelevant?: () => boolean;
}

/**
 * Opens the realtime channel only while (live window && tab visible && isRelevant), and closes it
 * otherwise. Re-evaluated every minute and on visibility changes. Returns a dispose function.
 */
export const startGatedChannel = ({ build, onResync, onStatus, isRelevant = () => true }: GatedChannelOptions): (() => void) => {
  let channel: RealtimeChannel | null = null;
  let disposed = false;
  let hasConnectedBefore = false;

  const close = () => {
    if (!channel) return;
    const closing = channel;
    channel = null;
    supabase.removeChannel(closing).catch((err: unknown) => {
      console.warn("[liveRealtime] removeChannel failed:", err instanceof Error ? err.message : String(err));
    });
    onStatus?.("idle");
  };

  const open = () => {
    onStatus?.("connecting");
    channel = build().subscribe((status) => {
      if (disposed) return;
      if (status === "SUBSCRIBED") {
        onStatus?.("connected");
        // First connect of the page already has fresh data from its initial load.
        if (hasConnectedBefore) onResync?.();
        hasConnectedBefore = true;
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        onStatus?.("connecting");
      }
    });
  };

  const evaluate = () => {
    if (disposed) return;
    const shouldConnect =
      typeof document !== "undefined" && document.visibilityState === "visible" && isLiveWindowNow() && isRelevant();
    if (shouldConnect && !channel) {
      // Reopening after the tab was hidden or the window restarted: resync once it is subscribed.
      open();
    } else if (!shouldConnect && channel) {
      close();
      hasConnectedBefore = true;
    }
  };

  evaluate();
  if (!channel) onStatus?.("idle");
  const timer = setInterval(evaluate, RECHECK_INTERVAL_MS);
  document.addEventListener("visibilitychange", evaluate);

  return () => {
    disposed = true;
    clearInterval(timer);
    document.removeEventListener("visibilitychange", evaluate);
    close();
  };
};
