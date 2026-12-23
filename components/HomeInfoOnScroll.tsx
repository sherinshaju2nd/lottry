"use client";

import { Suspense, lazy, memo, useEffect, useRef } from "react";
import type { LotteryItem } from "@/app/[lang]/HomeLiveClient";
import type { ValueStore } from "@/lib/valueStore";

/** Once the visitor scrolls, start this far before the section comes into view. */
const SCROLLING_MARGIN = "800px 0px";

let markNear: () => void = () => undefined;
/** Settles when the visitor first comes near the section; stays settled for later visits. */
const visitorIsNear = new Promise<void>((resolve) => {
  markNear = resolve;
});

/** On the server it renders at once, so the full text is in the page's HTML for readers and search engines. */
const HomeInfoSection = lazy(async () => {
  if (typeof window !== "undefined") await visitorIsNear;
  return import("@/components/HomeInfoSection");
});

interface HomeInfoOnScrollProps {
  /** A store, not a list: see below. */
  bumperStore: ValueStore<LotteryItem[]>;
  todayISTDate: string;
}

/**
 * The homepage's long information section. The server's HTML shows from the start; its JavaScript is
 * downloaded and attached only when the visitor comes near, because doing that for the whole
 * section during startup kept phones too busy to answer taps.
 *
 * Its props must not change before that: React throws away server HTML that is updated before its
 * code has loaded. Hence memo(), and a store for the bumper list that arrives from the API.
 */
const HomeInfoOnScroll = memo(({ bumperStore, todayISTDate }: HomeInfoOnScrollProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    // Reached by a link inside the site: there is no server HTML to show, so load it now.
    if (!node?.firstElementChild || typeof IntersectionObserver === "undefined") {
      markNear();
      return;
    }
    let observer: IntersectionObserver | undefined;
    const watch = (rootMargin: string) => {
      observer?.disconnect();
      observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && markNear(), { rootMargin });
      observer.observe(node);
    };
    // Until the first scroll only a section already on screen counts: on phones it starts just
    // below the results, so a margin would load it during startup every time.
    watch("0px");
    const handleFirstScroll = () => watch(SCROLLING_MARGIN);
    window.addEventListener("scroll", handleFirstScroll, { passive: true, once: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", handleFirstScroll);
    };
  }, []);

  return (
    <div ref={ref}>
      <Suspense fallback={null}>
        <HomeInfoSection bumperStore={bumperStore} todayISTDate={todayISTDate} />
      </Suspense>
    </div>
  );
});

HomeInfoOnScroll.displayName = "HomeInfoOnScroll";

export default HomeInfoOnScroll;
