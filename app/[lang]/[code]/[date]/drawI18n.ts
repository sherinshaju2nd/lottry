/**
 * Small locale helpers shared by the dated result page (server) and its client view.
 * Plain module (no "use client", no message registry), so both sides can import it.
 */
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { catalogWeekdayIndex, formatCatalogWeekday, formatIstTime } from "@/lib/i18n/format";

const isEnglish = (locale: Locale): boolean => locale === DEFAULT_LOCALE;

const CLOCK = /^\s*(\d{1,2}):(\d{2})\s*([ap])\.?m\.?\s*$/i;

/**
 * "3:00 PM" (IST, as stored for the draw) → localized time of day. English keeps the stored text;
 * anything that does not look like a clock time is returned as it is.
 */
export const localizeClockTime = (locale: Locale, raw: string, isoDate: string): string => {
  if (isEnglish(locale)) return raw;
  const match = CLOCK.exec(raw);
  if (!match) return raw;
  const [, hourText = "0", minutes = "00", meridiem = "a"] = match;
  const hour12 = Number(hourText) % 12;
  const hour = meridiem.toLowerCase() === "p" ? hour12 + 12 : hour12;
  const formatted = formatIstTime(locale, `${isoDate.slice(0, 10)}T${String(hour).padStart(2, "0")}:${minutes}:00+05:30`);
  return formatted || raw;
};

/** Catalog day ("Saturday", "Bumper (May)") in the page language; bumpers get the plain word. */
export const localizeDay = (locale: Locale, day: string | null | undefined, bumperWord: string): string => {
  const value = day ?? "";
  if (isEnglish(locale)) return value;
  if (catalogWeekdayIndex(value) >= 0) return formatCatalogWeekday(locale, value);
  return /^bumper/i.test(value) ? bumperWord : value;
};

/**
 * The lottery's name in the "other" script shown next to the main one: Malayalam on English
 * pages (as before), the English name on translated pages (people search both).
 */
export const altLotteryName = (
  locale: Locale,
  englishName: string,
  nameMl?: string | null,
): { text: string; lang: "ml" | "en" } =>
  isEnglish(locale) ? { text: nameMl ?? "", lang: "ml" } : { text: englishName, lang: "en" };
