/**
 * Small, dependency-free helpers shared by the lottery hub page (server) and
 * LotteryDetailsClient: catalogue values written in English ("Monday", "Bumper (March)",
 * "₹25 Crore") shown in the page's language. English is always returned unchanged.
 */
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { formatCatalogWeekday, formatIsoDate, formatMessage } from "@/lib/i18n/format";

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const pad2 = (value: number): string => String(value).padStart(2, "0");

/** Month index (0-11) from an English month name or its 3-letter abbreviation. */
const monthIndex = (name: string): number => {
  const lower = name.trim().toLowerCase();
  return MONTHS.findIndex((month) => month === lower || month.slice(0, 3) === lower.slice(0, 3));
};

/** "March" → month name, "1 Feb 2027" → localized short date; anything else unchanged. */
const localizeWhen = (locale: Locale, when: string): string => {
  const fullDate = when.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (fullDate) {
    const [, day = "", month = "", year = ""] = fullDate;
    const index = monthIndex(month);
    return index < 0
      ? when
      : formatIsoDate(locale, `${year}-${pad2(index + 1)}-${pad2(Number(day))}`, {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
  }
  const index = monthIndex(when);
  return index < 0 || when.trim().length < 3
    ? when
    : formatIsoDate(locale, `2026-${pad2(index + 1)}-15`, { month: "long" });
};

/**
 * Catalogue draw day in the locale: "Monday" → "തിങ്കളാഴ്‌ച", "Bumper (March)" → bumperTemplate
 * ("ബംപർ ({when})") with the month translated.
 */
export const localizeDrawDay = (locale: Locale, day: string, bumperTemplate: string): string => {
  if (locale === DEFAULT_LOCALE) return day;
  const bumper = day.match(/^Bumper\s*\((.+)\)$/i);
  return bumper ? formatMessage(bumperTemplate, { when: localizeWhen(locale, bumper[1] ?? "") }) : formatCatalogWeekday(locale, day);
};

/**
 * A localized editorial string, or undefined when it is still the English copy (the
 * translation is not written yet), so callers can fall back to a translated template.
 */
export const translatedOnly = <T>(locale: Locale, localized: T | undefined, english: T | undefined): T | undefined =>
  locale === DEFAULT_LOCALE || JSON.stringify(localized) !== JSON.stringify(english) ? localized : undefined;
