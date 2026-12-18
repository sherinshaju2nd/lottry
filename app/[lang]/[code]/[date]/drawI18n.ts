/** Small helpers shared by the dated result page (server) and its client view. */
import { type Locale } from "@/lib/i18n/config";

/** "3:00 PM" (IST, as stored for the draw), kept as stored. */
export const localizeClockTime = (_locale: Locale, raw: string, _isoDate: string): string => raw;

/** Catalog day ("Saturday", "Bumper (May)") as stored. */
export const localizeDay = (_locale: Locale, day: string | null | undefined, _bumperWord: string): string => day ?? "";

/** The lottery's Malayalam name, shown next to the English one. */
export const altLotteryName = (
  locale: Locale,
  englishName: string,
  nameMl?: string | null,
): { text: string; lang: "ml" | "en" } =>
  ({ text: nameMl ?? "", lang: "ml" });
