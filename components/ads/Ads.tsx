"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import AdSlot, { type AdSlotProps } from "@/components/ads/AdSlot";
import { DESKTOP_ONLY_UNITS, isInArticleAdPosition, type AdUnitKey } from "@/lib/adsConfig";

type PlacementProps = Pick<AdSlotProps, "sx" | "framed">;
/** Every unit except Multiplex (placed with MultiplexAd). */
type DisplayVariant = Exclude<AdUnitKey, "multiplexHorizontal" | "multiplexVertical">;

/** Shown from 1200 px (laptop / desktop) only; never requested on smaller screens. */
const DESKTOP_ONLY = { xs: "none", lg: "block" } as const;

/**
 * In-content display ad. `horizontal` after a main block (result, list, table), `square` mid-way
 * through long content, `vertical` / `sidebarSticky` only in desktop sidebars, `inArticle` /
 * `inFeed` native units, and the per-position units (`tierList`, `lotteryBanner`, `afterResults`).
 * `desktopOnly` uses free side space.
 */
export const DisplayAd = ({
  variant,
  desktopOnly = false,
  ...props
}: PlacementProps & { variant: DisplayVariant; desktopOnly?: boolean }) => (
  <AdSlot unit={variant} display={desktopOnly || DESKTOP_ONLY_UNITS.has(variant) ? DESKTOP_ONLY : undefined} {...props} />
);

/**
 * End-of-page Multiplex (recommended-content grid): one column on phones, a grid from 600 px.
 * Both variants are rendered and switched with CSS until one is requested. That one then stays,
 * also after a rotation: hiding a loaded ad makes AdSense log a zero-width error.
 */
export const MultiplexAd = ({ sx }: Pick<AdSlotProps, "sx">) => {
  const [loaded, setLoaded] = useState<"vertical" | "horizontal" | null>(null);
  const keepVertical = useCallback(() => setLoaded("vertical"), []);
  const keepHorizontal = useCallback(() => setLoaded("horizontal"), []);
  return (
    <>
      {loaded !== "horizontal" && (
        <AdSlot unit="multiplexVertical" sx={sx} display={loaded ? undefined : { xs: "block", sm: "none" }} onRequest={keepVertical} />
      )}
      {loaded !== "vertical" && (
        <AdSlot unit="multiplexHorizontal" sx={sx} display={loaded ? undefined : { xs: "none", sm: "block" }} onRequest={keepHorizontal} />
      )}
    </>
  );
};

/** Phones and tablets only (below 1200 px), e.g. where a desktop sidebar stacks under the content. */
export const MobileOnlyAd = (props: PlacementProps & { variant: "horizontal" | "square" }) => (
  <AdSlot unit={props.variant} display={{ xs: "block", lg: "none" }} framed={props.framed} sx={props.sx} />
);

/** One half of the desktop sidebar ad zone: its tall ad stays in view (sticky) while this half scrolls by. */
const StickySegment = ({ stickyTop }: { stickyTop: number }) => (
  <Box sx={{ flex: 1, minHeight: 0 }}>
    <Box sx={{ position: "sticky", top: stickyTop }}>
      <DisplayAd variant="sidebarSticky" framed sx={{ mt: 3, mb: 0 }} />
    </Box>
  </Box>
);

/**
 * Desktop sidebar stack under the side widgets: a framed rectangle, then the rest of the column
 * (empty white space beside the long prize list) split into two halves, each with a sticky tall
 * ad, so one ad is in view at the top of the list and a second one further down. The parent must
 * be a full-height flex column (see HomeDesktopModernView). Hidden below 1200 px.
 */
export const SidebarAds = ({ stickyTop = 90 }: { stickyTop?: number }) => (
  <Box sx={{ display: { xs: "none", lg: "flex" }, flexDirection: "column", flex: 1 }}>
    <DisplayAd variant="square" framed sx={{ mt: 3, mb: 0 }} />
    <StickySegment stickyTop={stickyTop} />
    <StickySegment stickyTop={stickyTop} />
  </Box>
);

/** Width-limited wrapper so page-level ads line up with centred content on wide screens. */
export const AdContainer = ({ children }: { children: ReactNode }) => (
  <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>{children}</div>
);

/**
 * Placed after every guide section (components/blog/GuideBlocks Section). Shows an In-article ad
 * only after the sections picked in lib/adsConfig (3rd and 6th), counted in the rendered article,
 * so the server-rendered guide content needs no per-article changes.
 */
export const InArticleAdMarker = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const section = ref.current?.closest("section");
    const sections = section?.parentElement ? [...section.parentElement.querySelectorAll(":scope > section")] : [];
    const index = section ? sections.indexOf(section) : -1;
    if (index >= 0 && isInArticleAdPosition(index, sections.length)) setShow(true);
  }, []);

  return <div ref={ref}>{show && <DisplayAd variant="inArticle" />}</div>;
};
