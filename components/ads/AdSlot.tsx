"use client";

import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import { useLocale, usePathWithoutLocale } from "@/lib/i18n/client";
import { ADSENSE_CLIENT, AD_LABEL, isAdEligiblePath, resolveAdUnit, type AdUnitKey } from "@/lib/adsConfig";

declare global {
  interface Window {
    adsbygoogle?: Record<string, never>[];
  }
}

/** Request the ad this far before it scrolls into view: loaded by the time it is seen, never on first paint. */
const LAZY_ROOT_MARGIN = "400px 0px";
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
  sx?: SxProps<Theme>;
}

const FRAMED_SX = {
  p: { xs: 1.5, sm: 2 },
  borderRadius: "14px",
  border: "1px solid #E2E8F0",
  bgcolor: "#F8FAFC",
} as const;

/**
 * One manual AdSense unit. CLS-safe (height reserved from the server render), lazy (pushed only
 * near the viewport and only while visible), collapses when AdSense has no ad, and labelled as an
 * advertisement in the page language. Renders nothing on pages excluded in lib/adsConfig.ts.
 */
export default function AdSlot({ unit, display, framed = false, sx }: AdSlotProps) {
  const pathname = usePathWithoutLocale();
  const locale = useLocale();
  const wrapperRef = useRef<HTMLElement>(null);
  const insRef = useRef<HTMLModElement>(null);
  const [unfilled, setUnfilled] = useState(false);
  // `adsbygoogle.push({})` fills the first not-yet-filled `ins.adsbygoogle` in the document, so the
  // class is added only when this slot is requested: hidden or far-away slots can never be filled by mistake.
  const [active, setActive] = useState(false);
  const eligible = isAdEligiblePath(pathname);
  const { slot, format, layout, layoutKey, fullWidthResponsive, minHeight } = resolveAdUnit(unit);

  // 1. Activate once the slot is near the viewport and visible (non-zero width) at this breakpoint.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const ins = insRef.current;
    if (!eligible || active || !wrapper || !ins) return;

    let near = false;
    // Re-checked on resize too: a slot can be near the viewport before layout (width 0) or before
    // its breakpoint shows it (e.g. rotating a tablet).
    const activateIfReady = () => {
      if (near && ins.offsetWidth > 0) setActive(true);
    };
    const viewObserver = new IntersectionObserver(
      (entries) => {
        near = entries.some(({ isIntersecting }) => isIntersecting);
        activateIfReady();
      },
      { rootMargin: LAZY_ROOT_MARGIN },
    );
    const sizeObserver = new ResizeObserver(activateIfReady);
    viewObserver.observe(wrapper);
    sizeObserver.observe(wrapper);
    return () => {
      viewObserver.disconnect();
      sizeObserver.disconnect();
    };
  }, [eligible, active, pathname]);

  // 2. Request the ad (after the class is rendered) and collapse the slot if AdSense has none.
  useEffect(() => {
    const ins = insRef.current;
    if (!active || !ins) return;

    const statusObserver = new MutationObserver(() => {
      if (ins.getAttribute("data-ad-status") === "unfilled") setUnfilled(true);
    });
    statusObserver.observe(ins, { attributes: true, attributeFilter: ["data-ad-status"] });

    // Already requested: React strict mode runs effects twice in development.
    if (!ins.getAttribute("data-adsbygoogle-status")) {
      try {
        (window.adsbygoogle = window.adsbygoogle ?? []).push({});
      } catch (err: unknown) {
        console.warn(`[ads] ${unit} slot ${slot} push failed:`, err instanceof Error ? err.message : String(err));
      }
    }
    return () => statusObserver.disconnect();
  }, [active, unit, slot]);

  if (!eligible) return null;

  return (
    <Box
      component="aside"
      ref={wrapperRef}
      aria-label={AD_LABEL[locale]}
      data-ad-unit={unit}
      sx={[
        {
          display: unfilled ? "none" : (display ?? "block"),
          width: "100%",
          my: { xs: 3, md: 4 },
          textAlign: "center",
          clear: "both",
          overflow: "hidden",
          boxSizing: "border-box",
        },
        framed && FRAMED_SX,
        ...(Array.isArray(sx) ? sx : [sx]),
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
          className={active ? "adsbygoogle" : undefined}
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
