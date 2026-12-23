import type { Locale } from "@/lib/i18n/config";

/**
 * Google AdSense manual ad units. One source of truth for the publisher ID, slot IDs, reserved
 * heights and the pages that must never show ads. Placement rules: ADS_PLACEMENT_PLAN.md.
 */
export const ADSENSE_CLIENT = "ca-pub-9534243975459248";
export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

/** Responsive height (px) per MUI breakpoint, reserved before the ad loads so nothing jumps (CLS). */
export type ReservedHeight = { xs: number; sm?: number; md?: number; lg?: number };

export interface AdUnitConfig {
  /** Empty = not created in AdSense yet: the slot falls back to `fallback`. */
  slot: string;
  /** `auto` = responsive display unit, `autorelaxed` = Multiplex, `fluid` = native In-article / In-feed. */
  format: "auto" | "horizontal" | "autorelaxed" | "fluid";
  /** `data-ad-layout` (In-article only). */
  layout?: "in-article";
  /** `data-ad-layout-key` (In-feed only): AdSense generates it with the unit's style. */
  layoutKey?: string;
  fullWidthResponsive: boolean;
  minHeight: ReservedHeight;
  fallback?: "square" | "horizontal" | "banner" | "vertical";
}

export const AD_UNITS = {
  horizontal: { slot: "9189692247", format: "auto", fullWidthResponsive: true, minHeight: { xs: 250, sm: 100 } },
  /** Same horizontal unit limited to short banner shapes (320×50/100 on phones, 728×90 on desktop): for tight spots. */
  banner: { slot: "9189692247", format: "horizontal", fullWidthResponsive: true, minHeight: { xs: 100, sm: 90 } },
  vertical: { slot: "7072764982", format: "auto", fullWidthResponsive: true, minHeight: { xs: 600 } },
  square: { slot: "2302131522", format: "auto", fullWidthResponsive: true, minHeight: { xs: 280 } },
  multiplexHorizontal: { slot: "8860810171", format: "autorelaxed", fullWidthResponsive: false, minHeight: { xs: 300 } },
  multiplexVertical: { slot: "7227843502", format: "autorelaxed", fullWidthResponsive: false, minHeight: { xs: 400 } },
  /**
   * Native "In-article ads" unit (matches the article's fonts and colours). Create it in AdSense →
   * Ads → By ad unit → In-article ads, then paste its data-ad-slot here. Until then the square unit is used.
   */
  inArticle: { slot: "", format: "fluid", layout: "in-article", fullWidthResponsive: false, minHeight: { xs: 280 }, fallback: "square" },
  /**
   * Native "In-feed ads" unit for card listings (blog/news feed, bumper calendar). Create it in
   * AdSense → Ads → By ad unit → In-feed ads (style it like the cards), then paste BOTH its
   * data-ad-slot and data-ad-layout-key here. Until then the horizontal display unit is used.
   */
  inFeed: { slot: "", layoutKey: "", format: "fluid", fullWidthResponsive: false, minHeight: { xs: 250, sm: 120 }, fallback: "horizontal" },

  /*
   * Per-position Display units, so AdSense reports show earnings for each spot separately.
   * Create each as a Display ad (Responsive) in AdSense → Ads → By ad unit, using the name in
   * quotes, then paste its data-ad-slot into `slot`. Until then each uses the shared unit in `fallback`.
   */
  /** "Prize tier list": between prize tiers on the home and draw pages. */
  tierList: { slot: "", format: "auto", fullWidthResponsive: true, minHeight: { xs: 250, sm: 100 }, fallback: "horizontal" },
  /** "Sidebar sticky": the two sticky tall ads in the desktop home sidebar. */
  sidebarSticky: { slot: "", format: "auto", fullWidthResponsive: true, minHeight: { xs: 600 }, fallback: "vertical" },
  /** "Lottery page banner": the short banner between the latest result and the search on /{lottery}. */
  lotteryBanner: { slot: "", format: "horizontal", fullWidthResponsive: true, minHeight: { xs: 100, sm: 90 }, fallback: "banner" },
  /**
   * "Top banner": the small banner under the countdown card on draw pages whose result is not out
   * yet. Short banner shapes only.
   */
  topBanner: { slot: "", format: "horizontal", fullWidthResponsive: true, minHeight: { xs: 100, sm: 90 }, fallback: "banner" },
  /** "After results": the first ad after the home results grid and after a draw's full prize list. */
  afterResults: { slot: "", format: "auto", fullWidthResponsive: true, minHeight: { xs: 250, sm: 100 }, fallback: "horizontal" },
} as const satisfies Record<string, AdUnitConfig>;

/** Units only shown on desktop sidebars (≥1200 px). */
export const DESKTOP_ONLY_UNITS: ReadonlySet<AdUnitKey> = new Set(["vertical", "sidebarSticky"]);

export type AdUnitKey = keyof typeof AD_UNITS;

/** The unit actually requested: a unit without a slot ID yet uses its fallback. */
export const resolveAdUnit = (unit: AdUnitKey): AdUnitConfig => {
  const config: AdUnitConfig = AD_UNITS[unit];
  // In-feed also needs its layout key; without it AdSense rejects the slot, so the fallback is used.
  const ready = Boolean(config.slot) && (config.layoutKey === undefined || Boolean(config.layoutKey));
  return ready || !config.fallback ? config : AD_UNITS[config.fallback];
};

/**
 * In-list ads between prize tiers (home + draw pages): after these tiers, so on two-column layouts
 * the 2nd+3rd, 4th+5th… pairs stay together. Never right under the ticket checker (the 2nd prize is first).
 */
export const PRIZE_TIER_AD_AFTER: ReadonlySet<string> = new Set(["3rd", "7th"]);

/**
 * Same idea for equal two-column tier grids (draw page): after every 4th shown tier (a row
 * boundary on desktop, every ~2 screens on phones), never after the last one.
 */
export const isPrizeTierAdIndex = (index: number, total: number): boolean => (index + 1) % 4 === 0 && index < total - 1;

/** In-article ads go after these article sections / before these H2s (0-based), only if more follows. */
const IN_ARTICLE_AD_POSITIONS: ReadonlySet<number> = new Set([2, 5]);
export const isInArticleAdPosition = (index: number, total: number): boolean =>
  IN_ARTICLE_AD_POSITIONS.has(index) && index < total - 1;

/**
 * Pages (path without the internal /en prefix) that never show manual ad units: donation and admin
 * pages (AdSense policy), the noindex analytics page, and trust / legal pages.
 */
const NO_AD_PREFIXES = [
  "/support",
  "/buy-me-a-coffee",
  "/admin",
  "/analytics",
  "/contact",
  "/about",
  "/privacy-policy",
  "/terms-conditions",
  "/disclaimer",
  "/kerala-lottery-app",
] as const;

export const isAdEligiblePath = (pathname: string): boolean =>
  !NO_AD_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

/**
 * Spread on a wrapper that Google's Auto ads must leave alone (manual AdSlot units still work).
 * On phones Auto ads put a 412 px tall ad inside the homepage's "Recent draws" title row and often
 * removed it again, pushing the results down and back (PageSpeed CLS 0.34). `google-anno-skip` is
 * AdSense's documented class for ad intents; `data-no-auto-ads` is read by its in-page Auto ads.
 */
export const NO_AUTO_ADS = { className: "google-anno-skip", "data-no-auto-ads": "all" } as const;

/** Ad label (ads must be clearly marked as ads). */
export const AD_LABEL: Record<Locale, string> = {
  en: "Advertisement",
};

/** Listing feeds (blog / news cards): an ad row after every 6 cards, never after the last one. */
export const isFeedAdIndex = (index: number, total: number): boolean => (index + 1) % 6 === 0 && index < total - 1;
