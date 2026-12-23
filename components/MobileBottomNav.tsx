"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import Link from "@/components/i18n/LocaleLink";
import Box from "@mui/material/Box";
import { usePathWithoutLocale, useT } from "@/lib/i18n/client";
import { ALL_LOTTERIES, getLotteryUrl } from "@/lib/drawShared";
import { warmWidget } from "@/lib/globalWidgets";

/**
 * Phone / tablet tab bar, the web version of the mobile app's GlassTabBar
 * (mobile/src/components/GlassTabBar.tsx): a floating glass capsule with a "liquid" lens behind
 * the selected tab, which can also be dragged across the tabs, and a separate round Scan button.
 * Like the app on Android, the glass is drawn without live blur, which is slow on budget phones.
 */
const ACTIVE = "#0B3C5D";
const IDLE = "#475569";
const PADDING = 5;
const TAB_COUNT = 4;
/** Horizontal movement that turns a tap into a drag. */
const DRAG_START_PX = 8;
const SPRING = "cubic-bezier(0.34, 1.4, 0.64, 1)";
const BAR_HEIGHT = "var(--tab-bar-height)";
/** As in the app: 12px from the edge, or just above the iPhone home indicator. */
const BAR_BOTTOM = "max(12px, calc(env(safe-area-inset-bottom, 0px) - 8px))";
const SHADOW = "0 8px 18px rgba(11, 60, 93, 0.18), 0 2px 6px rgba(15, 23, 42, 0.08)";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const HOME = <><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>;
const SEARCH = <><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></>;
const TICKET = <><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /><path d="M13 5v2" /><path d="M13 17v2" /><path d="M13 11v2" /></>;
const CHART = <><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></>;
const CAMERA = <><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /><circle cx="12" cy="13" r="3" /></>;

/** Same Lucide shapes as the app's tab icons. */
const Icon = ({ children, size = "var(--tab-icon)", strokeWidth = 2, fill = "none" }: { children: ReactNode; size?: string; strokeWidth?: number; fill?: string }) => (
  <svg aria-hidden style={{ width: size, height: size }} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/** Short tick where the phone supports it (Android), like the app's light haptic. */
const tick = (): void => {
  navigator.vibrate?.(8);
};

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

const openScanner = () => {
  tick();
  window.dispatchEvent(new CustomEvent("open-ai-ticket-scanner"));
};

const getActiveIndex = (pathname: string): number => {
  if (pathname === "/") return 0;
  if (pathname === "/search") return 1;
  if (pathname === "/analytics") return 3;
  const isLotteries =
    pathname === "/lotteries" ||
    pathname === "/lottery" ||
    pathname.startsWith("/lottery/") ||
    ALL_LOTTERIES.some(({ code }) => pathname.startsWith(getLotteryUrl(code)));
  return isLotteries ? 2 : -1;
};

/** Frosted glass on iPhone / iPad, as in the app; other phones keep the cheaper painted glass. */
const IOS_GLASS = {
  "@supports (-webkit-touch-callout: none)": {
    background: "rgba(255, 255, 255, 0.72)",
    WebkitBackdropFilter: "blur(20px) saturate(180%)",
    backdropFilter: "blur(20px) saturate(180%)",
  },
} as const;

export default function MobileBottomNav() {
  const pathname = usePathWithoutLocale();
  const t = useT("nav");
  const tc = useT("common");

  const tabs = [
    { href: "/", label: tc("home"), icon: HOME },
    { href: "/search", label: t("bottomSearch"), icon: SEARCH },
    { href: "/lotteries", label: t("bottomLotteries"), icon: TICKET },
    { href: "/analytics", label: t("bottomStatistics"), icon: CHART },
  ];

  const routeIndex = getActiveIndex(pathname);
  /** Tab just chosen: highlighted at once, before its page has loaded. Only valid on the page it was tapped on. */
  const [chosen, setChosen] = useState<{ index: number; from: string } | null>(null);
  const [drag, setDrag] = useState<{ x: number; index: number } | null>(null);
  const selectedIndex = chosen?.from === pathname ? chosen.index : routeIndex;
  const highlighted = drag?.index ?? selectedIndex;

  const rowRef = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  /** The click the browser fires after a drag must not open the tab under the finger a second time. */
  const ignoreClick = useRef(false);

  // A page that never loads (offline) must not leave the wrong tab highlighted.
  useEffect(() => {
    if (!chosen) return;
    const timer = setTimeout(() => setChosen(null), 8000);
    return () => clearTimeout(timer);
  }, [chosen]);

  const lensAt = (clientX: number): { x: number; index: number } | null => {
    const rect = rowRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const tabWidth = (rect.width - PADDING * 2) / TAB_COUNT;
    const x = clientX - rect.left - PADDING;
    return { x: clamp(x - tabWidth / 2, 0, tabWidth * (TAB_COUNT - 1)), index: clamp(Math.floor(x / tabWidth), 0, TAB_COUNT - 1) };
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    ignoreClick.current = false;
    start.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const dx = Math.abs(event.clientX - start.current.x);
    const dy = Math.abs(event.clientY - start.current.y);
    if (!drag) {
      if (dx <= DRAG_START_PX || dx <= dy * 1.5) return;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const next = lensAt(event.clientX);
    if (!next) return;
    if (drag && drag.index !== next.index) tick();
    setDrag(next);
  };

  const endDrag = (open: boolean) => {
    start.current = null;
    if (!drag) return;
    setDrag(null);
    ignoreClick.current = true;
    if (open) rowRef.current?.querySelectorAll<HTMLAnchorElement>("a")[drag.index]?.click();
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!ignoreClick.current || !event.nativeEvent.isTrusted) return;
    ignoreClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const handleTabClick = (event: MouseEvent, index: number, href: string) => {
    if (pathname === href) {
      // iOS habit: tapping the tab you are on goes back to the top.
      event.preventDefault();
      tick();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
      return;
    }
    setChosen({ index, from: pathname });
  };

  return (
    <Box
      component="nav"
      className="app-tab-bar"
      aria-label={t("bottomNavLabel")}
      sx={{
        // No name here may end in "label": Emotion strips `label: …;` from its CSS
        "--tab-bar-height": "64px",
        "--tab-icon": "22px",
        "--tab-text": "11.5px",
        "--scan-icon": "25px",
        // Common phones, then very small ones: everything a step smaller
        "@media (max-width: 429px)": { "--tab-bar-height": "56px", "--tab-icon": "19px", "--tab-text": "10px", "--scan-icon": "21px" },
        "@media (max-width: 349px)": { "--tab-bar-height": "50px", "--tab-icon": "17px", "--tab-text": "9px", "--scan-icon": "19px" },
        "@media (max-height: 499px)": { "--tab-bar-height": "50px" },
        display: { xs: "block", md: "none" },
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        // Above sticky header (1100), below MUI Drawer (1200) so the side menu covers it
        zIndex: 1150,
        // Only the capsule and the Scan button take taps; the page stays usable around them.
        pointerEvents: "none",
        // Content softly fades out under the floating bar
        height: `calc(${BAR_HEIGHT} + ${BAR_BOTTOM} + 10px)`,
        background: "linear-gradient(to bottom, rgba(241, 245, 249, 0) 0%, rgba(241, 245, 249, 0.7) 55%, rgba(241, 245, 249, 0.95) 100%)",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: BAR_BOTTOM,
          mx: "auto",
          // Side margins: 14px, tighter on very small phones, clear of a notch in landscape
          "--tab-bar-side": "14px",
          "@media (max-width: 349px)": { "--tab-bar-side": "8px", gap: "6px" },
          pl: "max(var(--tab-bar-side), env(safe-area-inset-left, 0px))",
          pr: "max(var(--tab-bar-side), env(safe-area-inset-right, 0px))",
          boxSizing: "border-box",
          maxWidth: 588,
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        {/* Tab capsule */}
        <Box
          ref={rowRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => endDrag(true)}
          onPointerCancel={() => endDrag(false)}
          onClickCapture={handleClickCapture}
          sx={{
            flex: 1,
            minWidth: 0,
            height: BAR_HEIGHT,
            p: `${PADDING}px`,
            display: "flex",
            position: "relative",
            boxSizing: "border-box",
            borderRadius: "999px",
            pointerEvents: "auto",
            touchAction: "pan-y",
            userSelect: "none",
            WebkitUserSelect: "none",
            WebkitTouchCallout: "none",
            background: "linear-gradient(to bottom, #FFFFFF 0%, rgba(255, 255, 255, 0.96) 45%, rgba(248, 250, 252, 0.95) 100%)",
            boxShadow: `${SHADOW}, inset 0 0 0 1px rgba(255, 255, 255, 0.85)`,
            ...IOS_GLASS,
          }}
        >
          {/* Lens: the outer box travels, the inner one stretches like liquid on every move */}
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              top: PADDING,
              bottom: PADDING,
              left: PADDING,
              width: `calc((100% - ${PADDING * 2}px) / ${TAB_COUNT})`,
              opacity: highlighted < 0 ? 0 : 1,
              transition: drag ? "none" : `transform 0.42s ${SPRING}, opacity 0.2s ease`,
              [REDUCED_MOTION]: { transition: "none" },
            }}
            style={{ transform: drag ? `translateX(${drag.x}px)` : `translateX(${Math.max(highlighted, 0) * 100}%)` }}
          >
            <Box
              key={drag ? "drag" : selectedIndex}
              sx={{
                height: "100%",
                boxSizing: "border-box",
                borderRadius: "999px",
                bgcolor: "rgba(11, 60, 93, 0.11)",
                border: "1px solid rgba(255, 255, 255, 0.9)",
                ...(drag
                  ? { transform: "scale(1.12, 1.08)" }
                  : {
                      animation: `tabLensStretch 0.45s ${SPRING}`,
                      "@keyframes tabLensStretch": {
                        "0%": { transform: "scale(1, 1)" },
                        "28%": { transform: "scale(1.28, 0.9)" },
                        "100%": { transform: "scale(1, 1)" },
                      },
                    }),
                [REDUCED_MOTION]: { animation: "none", transform: "none" },
              }}
            />
          </Box>

          {tabs.map(({ href, label, icon }, index) => {
            const focused = highlighted === index;
            return (
              <Box
                key={href}
                component={Link}
                href={href}
                prefetch={false}
                draggable={false}
                aria-current={routeIndex === index ? "page" : undefined}
                onClick={(event: MouseEvent) => handleTabClick(event, index, href)}
                sx={{
                  flex: 1,
                  minWidth: 0,
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                  // Wide tabs (tablets): icon and label side by side
                  "@media (min-width: 560px)": { flexDirection: "row", gap: "7px" },
                  borderRadius: "999px",
                  textDecoration: "none",
                  color: focused ? ACTIVE : IDLE,
                  transition: "color 0.15s ease",
                  WebkitTapHighlightColor: "transparent",
                  "&:focus-visible": { outline: `2px solid ${ACTIVE}`, outlineOffset: "-3px" },
                }}
              >
                <Box
                  component="span"
                  sx={{
                    display: "flex",
                    ...(focused && {
                      animation: `tabIconPop 0.38s ${SPRING}`,
                      "@keyframes tabIconPop": { "0%": { transform: "scale(0.82)" }, "60%": { transform: "scale(1.1)" }, "100%": { transform: "scale(1)" } },
                    }),
                    [REDUCED_MOTION]: { animation: "none" },
                  }}
                >
                  <Icon strokeWidth={focused ? 2.6 : 2} fill={focused ? "rgba(11, 60, 93, 0.12)" : "none"}>{icon}</Icon>
                </Box>
                <Box
                  component="span"
                  sx={{ maxWidth: "100%", fontSize: "var(--tab-text)", lineHeight: 1.2, fontWeight: focused ? 900 : 700, whiteSpace: "nowrap" }}
                >
                  {label}
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Separate round Scan action */}
        <Box
          component="button"
          type="button"
          onPointerDown={() => warmWidget("scanner")}
          onClick={openScanner}
          aria-label={t("openScanner")}
          sx={{
            flexShrink: 0,
            width: BAR_HEIGHT,
            height: BAR_HEIGHT,
            p: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(255, 255, 255, 0.85)",
            borderRadius: "50%",
            color: "#FFFFFF",
            background: "linear-gradient(to bottom, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.06) 45%, rgba(255, 255, 255, 0) 100%), #0B3C5D",
            boxShadow: SHADOW,
            cursor: "pointer",
            pointerEvents: "auto",
            transition: `transform 0.3s ${SPRING}`,
            WebkitTapHighlightColor: "transparent",
            "&:active": { transform: "scale(0.86)" },
            "&:focus-visible": { outline: `2px solid ${ACTIVE}`, outlineOffset: "3px" },
          }}
        >
          <Icon size="var(--scan-icon)" strokeWidth={2.2}>{CAMERA}</Icon>
        </Box>
      </Box>
    </Box>
  );
}
