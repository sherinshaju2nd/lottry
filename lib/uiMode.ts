"use client";

import { useSyncExternalStore } from "react";

/**
 * The visitor's homepage layout ("normal" 2-column mobile view or "modern" view) and the
 * screen-width breakpoint that decides between them. One store, shared by the Navbar switch and
 * the homepage (they used to read localStorage separately in effects).
 *
 * The <html data-ui-mode> attribute is the source of truth: the inline script in the root layout
 * sets it from localStorage before hydration, and selectUiMode() updates it and fires
 * UI_MODE_EVENT.
 */
export type UiMode = "normal" | "modern";

export const UI_MODE_KEY = "kerala_lottery_ui_mode";
export const UI_MODE_EVENT = "kerala_ui_mode_changed";

const subscribeUiMode = (onChange: () => void) => {
  window.addEventListener(UI_MODE_EVENT, onChange);
  return () => window.removeEventListener(UI_MODE_EVENT, onChange);
};
const readUiMode = (): UiMode => (document.documentElement.getAttribute("data-ui-mode") === "modern" ? "modern" : "normal");
const readServerUiMode = (): UiMode => "normal";

export const useUiMode = (): UiMode => useSyncExternalStore(subscribeUiMode, readUiMode, readServerUiMode);

export const selectUiMode = (mode: UiMode): void => {
  document.documentElement.setAttribute("data-ui-mode", mode);
  window.dispatchEvent(new CustomEvent(UI_MODE_EVENT, { detail: { mode } }));
  try {
    localStorage.setItem(UI_MODE_KEY, mode);
  } catch (err: unknown) {
    // Private mode / storage full: the choice still applies to this visit.
    console.warn("[uiMode] could not save the UI mode:", err instanceof Error ? err.message : String(err));
  }
};

/** MUI's md breakpoint: at 900px and wider the homepage always uses the modern layout. */
const WIDE_QUERY = "(min-width: 900px)";

const subscribeWide = (onChange: () => void) => {
  const query = window.matchMedia(WIDE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const readWide = (): boolean => window.matchMedia(WIDE_QUERY).matches;
const readServerWide = (): boolean | null => null;

/** True when the homepage dashboard is the visible layout (for timers; components use the hooks). */
export const isDashboardShown = (): boolean => readUiMode() === "modern" || readWide();

/** null on the server and during hydration (both layouts render), then the live breakpoint. */
export const useIsWideScreen = (): boolean | null => useSyncExternalStore(subscribeWide, readWide, readServerWide);
