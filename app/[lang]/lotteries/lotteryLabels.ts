/**
 * Display helpers shared by the /lotteries server layout and its client page (and the
 * yesterday page): weekday, bumper season and prize amount labels in the page language.
 * Pure functions, safe on server and client; translators are passed in.
 */
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { formatIsoDate } from "@/lib/i18n/format";
import type { MessageKey } from "@/lib/i18n/messages";

/** Bumper seasons with a fixed month ("March (Summer)"); other seasons are dated ("February 2027"). */
const SEASON_KEYS: Partial<Record<string, MessageKey<"lotteries">>> = {
  SB: "seasonSB",
  VB: "seasonVB",
  MB: "seasonMB",
  TH: "seasonTH",
  PB: "seasonPB",
};

const ENGLISH_MONTHS = Array.from({ length: 12 }, (_, month) =>
  new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" }).format(Date.UTC(2000, month, 1)),
);

/** Bumper season in the page language; English keeps the stored value. */
export const seasonLabel = (
  locale: Locale,
  code: string,
  season: string | null | undefined,
  t: (key: MessageKey<"lotteries">) => string,
): string => {
  const raw = season?.trim() ?? "";
  if (locale === DEFAULT_LOCALE || !raw) return raw;
  const key = SEASON_KEYS[code];
  if (key) return t(key);
  const [, monthName = "", year = ""] = raw.match(/^([A-Za-z]+) (\d{4})$/) ?? [];
  const monthIndex = ENGLISH_MONTHS.indexOf(monthName);
  return monthIndex < 0
    ? raw
    : formatIsoDate(locale, `${year}-${String(monthIndex + 1).padStart(2, "0")}-01`, { month: "long", year: "numeric" });
};

