/** Small helpers shared by the lottery hub page (server) and LotteryDetailsClient. */
import { type Locale } from "@/lib/i18n/config";

/** Catalogue draw day as stored ("Monday", "Bumper (March)"). */
export const localizeDrawDay = (_locale: Locale, day: string, _bumperTemplate: string): string => day;

/** The editorial string (always present in English). */
export const translatedOnly = <T>(_locale: Locale, localized: T | undefined, _english: T | undefined): T | undefined => localized;
