/**
 * Lottery hub editorial content (lib/lotteryEditorialData.ts) in the page's language.
 * SERVER ONLY: it holds every language. Pass the result to client components as props.
 *
 * Each language pack (lib/i18n/editorial/<locale>.ts) holds only prose. It is merged over the
 * English entry, so codes, slugs, series and counts always come from English and a missing
 * field falls back to English.
 */
import {
  getLotteryEditorialContent,
  LOTTERY_EDITORIAL_DATA,
  type LotteryEditorialContent,
  type PrizeCategoryItem,
} from "@/lib/lotteryEditorialData";
import { DEFAULT_LOCALE, type Locale } from "./config";
import { catalogWeekdayIndex, formatCatalogWeekday } from "./format";
import { getLotteryName, LOTTERY_NAMES } from "./lotteryNames";
import { getT, localizeAmount } from "./server";
import { bnEditorial } from "./editorial/bn";
import { hiEditorial } from "./editorial/hi";
import { knEditorial } from "./editorial/kn";
import { mlEditorial } from "./editorial/ml";
import { taEditorial } from "./editorial/ta";
import { teEditorial } from "./editorial/te";
import type { EditorialCode, EditorialLanguagePack, EditorialTranslation } from "./editorial/types";

const PACKS: Record<Exclude<Locale, "en">, EditorialLanguagePack> = {
  ml: mlEditorial,
  ta: taEditorial,
  hi: hiEditorial,
  te: teEditorial,
  kn: knEditorial,
  bn: bnEditorial,
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Translation over English. Objects merge key by key; arrays of objects (prizes, FAQ items,
 * facts) merge item by item over the English items; arrays of strings are replaced when given.
 */
const mergeOver = (base: unknown, over: unknown): unknown => {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base) && Array.isArray(over)) {
    if (base.some(isRecord)) return base.map((item, index) => mergeOver(item, over[index]));
    return over.length > 0 ? over : base;
  }
  if (isRecord(base) && isRecord(over)) {
    const keys = [...new Set([...Object.keys(base), ...Object.keys(over)])];
    return Object.fromEntries(keys.map((key) => [key, mergeOver(base[key], over[key])]));
  }
  return over;
};

const PRIZE_LABEL_KEYS = {
  "1st Prize": "prize1st",
  "2nd Prize": "prize2nd",
  "3rd Prize": "prize3rd",
  "4th Prize": "prize4th",
  "5th Prize": "prize5th",
  "6th Prize": "prize6th",
  "7th Prize": "prize7th",
  "8th Prize": "prize8th",
  "9th Prize": "prize9th",
  "Consolation Prize": "prizeConsolation",
} as const;

const isPrizeLabel = (label: string): label is keyof typeof PRIZE_LABEL_KEYS => label in PRIZE_LABEL_KEYS;

const localizePrizes = (locale: Locale, prizes: PrizeCategoryItem[]): PrizeCategoryItem[] => {
  const t = getT(locale, "common");
  return prizes.map(({ category, amount, ...rest }) => ({
    ...rest,
    category: isPrizeLabel(category) ? t(PRIZE_LABEL_KEYS[category]) : category,
    amount: localizeAmount(locale, amount),
  }));
};

/** "Monday" → weekday in the page language; null for anything else (bumper days). */
const localizeWeekday = (locale: Locale, drawDay: string | undefined): string | null =>
  catalogWeekdayIndex(drawDay) < 0 ? null : formatCatalogWeekday(locale, drawDay);

const LOTTERY_WORD: Record<"hi" | "te" | "kn", string> = { hi: "लॉटरी", te: "లాటరీ", kn: "ಲಾಟರಿ" };

const unique = (items: string[]): string[] => [...new Set(items.map((item) => item.trim()).filter(Boolean))];

export const getLocalizedLotteryEditorial = (
  locale: Locale,
  ...args: Parameters<typeof getLotteryEditorialContent>
): LotteryEditorialContent => {
  const english = getLotteryEditorialContent(...args);
  if (locale === DEFAULT_LOCALE) return english;

  const pack = PACKS[locale];
  const [lotteryCode, lotteryName, , drawDay, jackpot, ticketPrice] = args;
  const key = (lotteryCode ?? "").toUpperCase().trim();
  const hasEntry = key in LOTTERY_EDITORIAL_DATA;
  const name = getLotteryName(locale, key, lotteryName);

  const translation: EditorialTranslation | undefined = hasEntry
    ? pack.lotteries[key as EditorialCode]
    : pack.fallback({
        name,
        code: english.code,
        jackpot: localizeAmount(locale, jackpot || "₹1 Crore"),
        ticketPrice: ticketPrice || "₹50",
        drawDay: localizeWeekday(locale, drawDay),
      });

  const knownName = key in LOTTERY_NAMES;
  const base: LotteryEditorialContent = {
    ...english,
    prizes: localizePrizes(locale, english.prizes),
    ...(knownName && {
      nameMl: getLotteryName("ml", key, english.nameMl),
      hindiName: `${getLotteryName("hi", key)} ${LOTTERY_WORD.hi}`,
      teluguName: `${getLotteryName("te", key)} ${LOTTERY_WORD.te}`,
      kannadaName: `${getLotteryName("kn", key)} ${LOTTERY_WORD.kn}`,
    }),
  };

  const merged = mergeOver(base, translation) as LotteryEditorialContent;

  const englishKeywords = english.seo?.keywords ?? [
    `${english.name} Lottery Result Today`,
    `${english.name} Kerala Lottery Result`,
    `${english.name} ${english.code} result`,
    `${english.code} lottery result`,
    "Kerala lottery result today",
  ];
  const keywords = unique([
    ...pack.keywordTemplates.map((template) => template.replaceAll("{name}", name).replaceAll("{code}", english.code)),
    ...(translation?.seo?.keywords ?? []).filter((keyword): keyword is string => typeof keyword === "string"),
    ...englishKeywords,
  ]);

  return { ...merged, seo: { ...merged.seo, keywords } };
};
