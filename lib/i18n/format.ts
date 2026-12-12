/**
 * Message helpers shared by server and client code (no locale data here).
 * Messages are plain strings with {placeholders}, so they can be passed to client components.
 */
import type { Locale } from "./config";
import { LOCALE_META } from "./config";

export type MessageVars = Record<string, string | number | null | undefined>;

/** Fills {name} placeholders; unknown placeholders are left as they are. */
export const formatMessage = (template: string, vars?: MessageVars): string =>
  vars
    ? template.replace(/\{(\w+)\}/g, (match, key: string) => {
        const value = vars[key];
        return value === undefined || value === null ? match : String(value);
      })
    : template;

/** Intl locale tag with Western digits (result numbers and dates always use 0-9). */
export const intlLocale = (locale: Locale): string => `${LOCALE_META[locale].bcp47}-u-nu-latn`;

const IST = "Asia/Kolkata";

/** "2026-12-12" → localized date (default "12 December 2026"; weekday etc. via options). */
export const formatIsoDate = (
  locale: Locale,
  isoDate: string,
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" },
): string => {
  const date = new Date(`${isoDate.slice(0, 10)}T12:00:00+05:30`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(intlLocale(locale), { timeZone: IST, ...options }).format(date);
};

/** Localized weekday name for a YYYY-MM-DD date. */
export const formatWeekday = (locale: Locale, isoDate: string, style: "long" | "short" = "long"): string =>
  formatIsoDate(locale, isoDate, { weekday: style });

/** Localized time of day in IST ("3:04 pm"). */
export const formatIstTime = (locale: Locale, value: string | Date): string => {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(intlLocale(locale), { timeZone: IST, hour: "numeric", minute: "2-digit" }).format(date);
};

/** Localized number with Indian grouping and Western digits (1,00,000). */
export const formatNumber = (locale: Locale, value: number): string =>
  new Intl.NumberFormat(intlLocale(locale)).format(value);

/**
 * Prize amount with its unit words in the page language: "₹1 Crore" → "₹1 കോടി",
 * "₹30,00,000 (30 Lakhs)" → "₹30,00,000 (30 ലക്ഷം)". Digits and ₹ stay; English is unchanged.
 * `units` are the common "crore"/"lakh" messages (useT("common") or getT(locale, "common")).
 */
export const localizeAmountUnits = (
  locale: Locale,
  amount: string | null | undefined,
  units: { crore: string; lakh: string },
): string => {
  const value = amount ?? "";
  return locale === "en" ? value : value.replace(/\bcrores?\b/gi, units.crore).replace(/\blakhs?\b/gi, units.lakh);
};

/** Weekday names as the lottery catalog and database store them, Sunday first. */
const CATALOG_WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Index (0 = Sunday) of a catalog weekday name ("Monday", "monday"), or -1. */
export const catalogWeekdayIndex = (englishDay: string | null | undefined): number =>
  CATALOG_WEEKDAYS.findIndex((day) => day.toLowerCase() === englishDay?.trim().toLowerCase());

/**
 * Catalog weekday ("Monday") in the page language ("തിങ്കളാഴ്ച"). Anything that is not a weekday
 * name ("Bumper (March)") is returned unchanged, as is English.
 */
export const formatCatalogWeekday = (locale: Locale, englishDay: string | null | undefined): string => {
  const index = catalogWeekdayIndex(englishDay);
  if (index < 0 || locale === "en") return englishDay ?? "";
  // 6 December 2026 is a Sunday: weekday N is that date + N days.
  return formatWeekday(locale, `2026-12-${String(6 + index).padStart(2, "0")}`);
};
