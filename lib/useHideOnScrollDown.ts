"use client";

import { useEffect, useState } from "react";

/**
 * True while the user is scrolling down the page (past `threshold` px), false when they scroll
 * up or are near the top. Used to tuck floating buttons out of the way so they don't cover
 * result numbers on phones. One passive listener, throttled to one read per animation frame.
 */
export const useHideOnScrollDown = (threshold = 120, minDelta = 8): boolean => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) < minDelta) return;
      setHidden(delta > 0 && y > threshold);
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [threshold, minDelta]);

  return hidden;
};
