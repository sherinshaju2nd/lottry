/**
 * Display helpers shared by the /lotteries server layout and its client page (and the
 * yesterday page). Pure functions, safe on server and client.
 */
import type { Locale } from "@/lib/i18n/config";
import type { MessageKey } from "@/lib/i18n/messages";

/** Bumper season label (the stored value). */
export const seasonLabel = (
  _locale: Locale,
  _code: string,
  season: string | null | undefined,
  _t: (key: MessageKey<"lotteries">) => string,
): string => season?.trim() ?? "";
