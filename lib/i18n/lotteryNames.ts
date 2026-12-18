/**
 * Kerala lottery names. Small and dependency-free, so client and
 * server code can import it directly. Draw codes (KR-779) and ticket numbers are never
 * translated.
 */
import { DEFAULT_LOCALE, type Locale } from "./config";

type NameRow = Record<Locale, string>;

export const LOTTERY_NAMES: Record<string, NameRow> = {
  BT: { en: "Bhagyathara" },
  SS: { en: "Sthree Sakthi" },
  DL: { en: "Dhanalekshmi" },
  KN: { en: "Karunya Plus" },
  SK: { en: "Suvarna Keralam" },
  KR: { en: "Karunya" },
  SM: { en: "Samrudhi" },
  XN: { en: "Christmas New Year Bumper" },
  SB: { en: "Summer Bumper" },
  VB: { en: "Vishu Bumper" },
  MB: { en: "Monsoon Bumper" },
  TH: { en: "Thiruvonam Bumper" },
  PB: { en: "Pooja Bumper" },
};

/** "KR", "kr" or "KR-779" → "KR". */
const toCode = (codeOrDrawCode: string): string => codeOrDrawCode.trim().toUpperCase().match(/^[A-Z]+/)?.[0] ?? "";

/**
 * Lottery name. Falls back to the given English name (e.g. a draw_name from the
 * database) and then to the code, so an unknown lottery never renders empty.
 */
export const getLotteryName = (locale: Locale, codeOrDrawCode: string | null | undefined, fallback?: string | null): string => {
  const row = LOTTERY_NAMES[toCode(codeOrDrawCode ?? "")];
  return row?.[locale] ?? row?.[DEFAULT_LOCALE] ?? fallback ?? codeOrDrawCode ?? "";
};
