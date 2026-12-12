/**
 * Google Analytics 4 (gtag.js) configuration + typed event helper.
 *
 * Stream: "we" — https://www.keralalotteryresultstoday.in (G-GFTHMG5RGQ).
 * Override with NEXT_PUBLIC_GA_MEASUREMENT_ID (comma-separate to send to several properties).
 */

const DEFAULT_GA_MEASUREMENT_ID = "G-GFTHMG5RGQ";

/** All GA4 properties that receive data (de-duplicated, invalid/blank values removed). */
export const GA_MEASUREMENT_IDS = [
  ...new Set(
    (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? DEFAULT_GA_MEASUREMENT_ID)
      .split(",")
      .map((id) => id.trim())
      .filter((id) => /^G-[A-Z0-9]+$/.test(id)),
  ),
];

/** Primary ID used to load gtag.js. */
export const GA_MEASUREMENT_ID = GA_MEASUREMENT_IDS[0] ?? DEFAULT_GA_MEASUREMENT_ID;

/** EEA + UK + Switzerland: regions where Google requires consent before ad/analytics cookies. */
const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT", "LV",
  "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH",
];

/**
 * Google Consent Mode v2 defaults. Must run before gtag.js, GTM and adsbygoogle.js: storage is
 * denied in CONSENT_REGIONS until Google's certified CMP (AdSense → Privacy & messaging) updates
 * it; everywhere else Google's normal defaults apply. Matches the privacy policy's EEA section.
 */
export const getConsentDefaultsScript = (): string => `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  region: ${JSON.stringify(CONSENT_REGIONS)},
  wait_for_update: 500
});
`;

/** Inline bootstrap for gtag.js — configures every measurement ID once. */
export const getGtagInitScript = (): string => `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${GA_MEASUREMENT_IDS.map((id) => `gtag('config', '${id}');`).join("\n")}
`;

/** Custom events (beyond GA4 enhanced measurement: page views, scrolls, outbound clicks, downloads). */
type AnalyticsEvent =
  | { name: "ticket_search"; params: { search_term: string; source: "home" | "search_page" | "barcode"; results: number } }
  | { name: "ticket_scan"; params: { method: "camera" | "barcode" } }
  | { name: "share"; params: { method: string; content_type: string; item_id?: string } }
  | { name: "article_view"; params: { slug: string; category: string } };

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

/** Sends a GA4 event. Safe on the server and when gtag is blocked (ad blockers). */
export const trackEvent = ({ name, params }: AnalyticsEvent): void => {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  try {
    gtag("event", name, params);
  } catch (err: unknown) {
    console.warn("[analytics] event failed:", name, err instanceof Error ? err.message : String(err));
  }
};
