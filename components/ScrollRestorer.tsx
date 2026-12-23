"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** The tab bar's pages: siblings, so they cross-fade instead of sliding (as in the mobile app). */
const TAB_PATHS: ReadonlySet<string> = new Set(["/", "/search", "/lotteries", "/analytics"]);
/** How long to wait for a page to grow tall enough to go back to its old position. */
const RESTORE_TIMEOUT_MS = 1500;
/** iOS navigation curve. */
const EASING = "cubic-bezier(0.32, 0.72, 0, 1)";

type Direction = "push" | "pop" | "tab";

const START_FRAME: Record<Direction, Keyframe> = {
  push: { opacity: 0.3, transform: "translateX(32px)" },
  pop: { opacity: 0.3, transform: "translateX(-24px)" },
  tab: { opacity: 0.3, transform: "none" },
};

const animatePage = (direction: Direction): void => {
  const isPhone = window.matchMedia("(max-width: 899px)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!isPhone || reduceMotion) return;
  document.querySelector("main")?.animate?.([START_FRAME[direction], { opacity: 1, transform: "none" }], {
    duration: direction === "tab" ? 180 : 280,
    easing: EASING,
  });
};

/** Scrolls to `top`, again whenever the page grows, until it fits. Returns a stop function. */
const restoreScroll = (top: number): (() => void) => {
  const jump = () => window.scrollTo({ top, left: 0, behavior: "instant" });
  jump();
  const stop = () => {
    observer.disconnect();
    clearTimeout(timer);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("wheel", stop);
  };
  const observer = new ResizeObserver(() => {
    jump();
    if (Math.abs(window.scrollY - top) < 2) stop();
  });
  const timer = setTimeout(stop, RESTORE_TIMEOUT_MS);
  // Never pull the page away from a visitor who is already scrolling.
  window.addEventListener("touchstart", stop, { passive: true, once: true });
  window.addEventListener("wheel", stop, { passive: true, once: true });
  if (Math.abs(window.scrollY - top) < 2) stop();
  else observer.observe(document.body);
  return stop;
};

/**
 * App-like page changes: a new page starts at the top and slides in, Back returns to where the
 * visitor was in the list, and reloads always start at the top.
 */
export default function ScrollRestorer() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const currentPath = useRef("");
  const positions = useRef(new Map<string, number>());
  /** Set by Back / Forward until the page it leads to is shown. */
  const pop = useRef<{ path: string; animatedByBrowser: boolean } | null>(null);

  useEffect(() => {
    // Manual, so a reload never jumps down the page; Back is restored below.
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";

    const rememberPosition = () => positions.current.set(currentPath.current, window.scrollY);
    const handlePopState = ({ hasUAVisualTransition = false }: PopStateEvent) => {
      const path = window.location.pathname;
      // iPhone edge swipe: Safari already animated the page.
      if (path !== currentPath.current) pop.current = { path, animatedByBrowser: hasUAVisualTransition };
    };
    window.addEventListener("scroll", rememberPosition, { passive: true });
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("scroll", rememberPosition);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Layout effect: runs before the browser reports the new page's own scroll position.
  useLayoutEffect(() => {
    const path = window.location.pathname;
    const previousPath = currentPath.current;
    currentPath.current = path;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    if (path === previousPath) return;

    const back = pop.current?.path === path ? pop.current : null;
    pop.current = null;
    if (!back?.animatedByBrowser) {
      animatePage(back ? "pop" : TAB_PATHS.has(path) && TAB_PATHS.has(previousPath) ? "tab" : "push");
    }
    if (back) return restoreScroll(positions.current.get(path) ?? 0);
    // Forget the position of an earlier visit: no scroll event fires when the window is already at the top.
    positions.current.set(path, 0);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
