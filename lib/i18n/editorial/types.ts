/**
 * Shapes for the translated lottery hub editorial (lib/lotteryEditorialData.ts).
 * SERVER ONLY (imported through lib/i18n/editorial.ts).
 */
import type { LotteryEditorialContent, NextBumperInfo } from "@/lib/lotteryEditorialData";

/** Lottery codes with a hand-written entry in LOTTERY_EDITORIAL_DATA. */
export const EDITORIAL_CODES = ["BT", "SM", "SS", "DL", "KN", "SK", "KR", "XN"] as const;

export type EditorialCode = (typeof EDITORIAL_CODES)[number];

export type DeepPartial<T> = T extends readonly (infer U)[]
  ? DeepPartial<U>[]
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

/** Fields that never change with the language (ids, slugs, series letters, counts) or are set centrally (names). */
type FixedField =
  | "code"
  | "slug"
  | "name"
  | "nameMl"
  | "hindiName"
  | "teluguName"
  | "kannadaName"
  | "seriesList"
  | "ticketPriceDetails"
  | "nextBumper";

/**
 * Translated prose for one lottery. Merged over the English entry: anything left out (or a
 * shorter array of prizes / FAQ items) falls back to English. Prize labels ("1st Prize") and
 * "Crore"/"Lakh" in prize amounts are localized automatically, so `prizes` is only needed
 * where a label or amount has extra words.
 */
export type EditorialTranslation = DeepPartial<
  Omit<LotteryEditorialContent, FixedField> & {
    ticketPriceDetails: Omit<LotteryEditorialContent["ticketPriceDetails"], "seriesCount">;
    nextBumper: Omit<NextBumperInfo, "code">;
  }
>;

/** Values for the fallback template (bumpers and lotteries without a hand-written entry). */
export interface FallbackVars {
  /** Lottery name in the page language. */
  name: string;
  code: string;
  /** First prize, e.g. "₹1 കോടി" (already localized). */
  jackpot: string;
  /** Ticket price, e.g. "₹50". */
  ticketPrice: string;
  /** Weekday in the page language, or null when the draw day is not a weekday (bumpers). */
  drawDay: string | null;
}

export interface EditorialLanguagePack {
  /** Native search phrases added to every lottery's keywords. {name} = lottery name in this language, {code} = lottery code. */
  keywordTemplates: string[];
  lotteries: Record<EditorialCode, EditorialTranslation>;
  fallback: (vars: FallbackVars) => EditorialTranslation;
}
