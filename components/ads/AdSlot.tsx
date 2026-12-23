"use client";

import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import { useLocale, usePathWithoutLocale } from "@/lib/i18n/client";
import { adsReady } from "@/lib/adsReady";
import { ADSENSE_CLIENT, AD_LABEL, isAdEligiblePath, resolveAdUnit, type AdUnitKey } from "@/lib/adsConfig";

declare global {
  interface Window {
    adsbygoogle?: Record<string, never>[];
  }
}

/** Request the ad this far before it scrolls into view: loaded by the time it is seen, never on first paint. */
const LAZY_ROOT_MARGIN = "400px 0px";
/** Narrowest width AdSense serves a responsive ad in; also skips hidden slots (width 0). */
const MIN_AD_WIDTH = 120;
const IS_PRODUCTION = process.env.NODE_ENV === "production";

export interface AdSlotProps {
  unit: AdUnitKey;
  /** CSS `display` per breakpoint, e.g. `{ xs: "none", lg: "block" }`. A hidden slot is never requested. */
  display?: Record<string, "none" | "block">;
  /**
   * Card look matching the site's result / article cards (border, radius, padding). The label
   * always stays visible: AdSense forbids ads made to look like the page's own content.
   */
  framed?: boolean;
  /** Called once, when the ad is requested. Must be stable (e.g. from useCallback). */
  onRequest?: () => void;
  sx?: SxProps<Theme>;
}

const FRAMED_SX = {
  p: { xs: 1.5, sm: 2 },
  borderRadius: "14px",
  border: "1px solid #E2E8F0",
  bgcolor: "#F8FAFC",
} as const;

/**
 * A slot AdSense had no ad for: out of the layout but still as wide as its container. With
 * `display: none` AdSense, which measures its slots again when the screen size changes (rotating a
 * phone), logs "No slot size for availableWidth=0".
 */
const COLLAPSED_SX = {
  position: "absolute",
  left: 0,
  height: 0,
  m: 0,
  p: 0,
  border: 0,
  visibility: "hidden",
  pointerEvents: "none",
} as const;

/**
 * One manual AdSense unit. CLS-safe (height reserved from the server render), lazy (pushed only
 * near the viewport and only while visible), collapses when AdSense has no ad, and labelled as an
 * advertisement. Renders nothing on pages excluded in lib/adsConfig.ts.
 */
export default function AdSlot({ unit, display, framed = false, onRequest, sx }: AdSlotProps) {
  const pathname = usePathWithoutLocale();
  const locale = useLocale();
  const wrapperRef = useRef<HTMLElement>(null);
  const insRef = useRef<HTMLModElement>(null);
  const [unfilled, setUnfilled] = useState(false);
  /** Each slot is requested once; AdSense refuses a second request for the same element. */
  const requested = useRef(false);
  const eligible = isAdEligiblePath(pathname);
  const { slot, format, layout, layoutKey, fullWidthResponsive, minHeight } = resolveAdUnit(unit);

  // Request the ad once the slot is near the viewport, AdSense is ready, and the slot has a real
  // width at that very moment; collapse the slot if AdSense has no ad for it.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const ins = insRef.current;
    if (!eligible || !wrapper || !ins) return;

    const statusObserver = new MutationObserver(() => {
      // Both ways: AdSense may fill the slot later, e.g. after a rotation.
      setUnfilled(ins.getAttribute("data-ad-status") === "unfilled");
    });
    statusObserver.observe(ins, { attributes: true, attributeFilter: ["data-ad-status"] });

    let near = false;
    let ready = false;
    // Re-checked on resize too: a slot can be near the viewport before layout (width 0) or before
    // its breakpoint shows it (e.g. rotating a tablet).
    const requestIfPossible = () => {
      if (requested.current || !near || !ready || ins.offsetWidth < MIN_AD_WIDTH) return;
      requested.current = true;
      onRequest?.();
      // push() fills the first `ins.adsbygoogle` without an ad, so the class is added only now:
      // hidden or far-away slots can never be filled by mistake.
      ins.classList.add("adsbygoogle");
      try {
        (window.adsbygoogle = window.adsbygoogle ?? []).push({});
      } catch (err: unknown) {
        console.warn(`[ads] ${unit} slot ${slot} push failed:`, err instanceof Error ? err.message : String(err));
      }
    };
    const viewObserver = new IntersectionObserver(
      (entries) => {
        near = entries[entries.length - 1]?.isIntersecting ?? false;
        requestIfPossible();
      },
      { rootMargin: LAZY_ROOT_MARGIN },
    );
    const sizeObserver = new ResizeObserver(requestIfPossible);
    viewObserver.observe(wrapper);
    sizeObserver.observe(wrapper);

    let mounted = true;
    const waitUntilReady = async () => {
      await adsReady;
      if (!mounted) return;
      ready = true;
      requestIfPossible();
    };
    void waitUntilReady();

    return () => {
      mounted = false;
      statusObserver.disconnect();
      viewObserver.disconnect();
      sizeObserver.disconnect();
    };
  }, [eligible, pathname, unit, slot, onRequest]);

  if (!eligible) return null;

  return (
    <Box
      component="aside"
      ref={wrapperRef}
      aria-label={AD_LABEL[locale]}
      data-ad-unit={unit}
      sx={[
        {
          display: display ?? "block",
          width: "100%",
          my: { xs: 3, md: 4 },
          textAlign: "center",
          clear: "both",
          overflow: "hidden",
          boxSizing: "border-box",
        },
        framed && FRAMED_SX,
        ...(Array.isArray(sx) ? sx : [sx]),
        unfilled && COLLAPSED_SX,
      ]}
    >
      <Box
        component="span"
        sx={{ display: "block", mb: 0.75, fontSize: "0.68rem", letterSpacing: "0.06em", color: "#64748B", textTransform: "uppercase" }}
      >
        {AD_LABEL[locale]}
      </Box>
      <Box sx={{ minHeight }}>
        <ins
          ref={insRef}
          style={{ display: "block", width: "100%" }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slot}
          data-ad-format={format}
          {...(layout ? { "data-ad-layout": layout } : {})}
          {...(layoutKey ? { "data-ad-layout-key": layoutKey } : {})}
          {...(fullWidthResponsive ? { "data-full-width-responsive": "true" } : {})}
          {...(IS_PRODUCTION ? {} : { "data-adtest": "on" })}
        />
      </Box>
    </Box>
  );
}
