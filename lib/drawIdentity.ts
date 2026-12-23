/**
 * Decides which lottery an API result belongs to (pure: no I/O, so it can be tested offline).
 *
 * Kerala holds ONE draw a day, so the DATE identifies it: the bumper scheduled for that date in
 * the admin panel, otherwise the weekday's lottery. The API's code and name never choose the
 * lottery; they are only a safety check. Anything unclear is blocked rather than guessed.
 */
import {
  BUMPER_LOTTERIES,
  WEEKLY_LOTTERIES,
  getBumperCodeFromDrawName,
  weeklyCodeForDate,
  type WeeklyLotteryItem,
} from "./lotteryCatalog";
import { nextBumperDrawCode, nextDrawCode } from "./drawTickets";

const ALL = [...WEEKLY_LOTTERIES, ...BUMPER_LOTTERIES];
const findLottery = (code: string): WeeklyLotteryItem | undefined => ALL.find((l) => l.code === code.trim().toUpperCase());
const cleanName = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]/g, "");

interface ApiSignals {
  /** Weekly / bumper lottery named by the code prefix ("KR-780" → KR). */
  byCode?: WeeklyLotteryItem;
  /** Lottery named by the draw name ("KARUNYA" → KR, "Onam Bumper" → TH). */
  byName?: WeeklyLotteryItem;
  /** Code or name says bumper, even if not which one ("BR-113"). */
  saysBumper: boolean;
  saysWeekly: boolean;
}

const readApiSignals = (drawCode: string, drawName: string): ApiSignals => {
  const prefix = drawCode.trim().toUpperCase().match(/^[A-Z]+/)?.[0] ?? "";
  const byCode = findLottery(prefix);
  const weeklyByName = WEEKLY_LOTTERIES.find(({ name }) => cleanName(name) === cleanName(drawName));
  const byName = weeklyByName ?? findLottery(getBumperCodeFromDrawName(drawName) ?? "");
  const found = [byCode, byName].filter((l): l is WeeklyLotteryItem => Boolean(l));
  return {
    byCode,
    byName,
    saysBumper: prefix === "BR" || /bumper/i.test(drawName) || found.some((l) => l.is_bumper),
    saysWeekly: found.some((l) => !l.is_bumper),
  };
};

/** True when the API result may be saved as `lottery`. */
const isCompatible = (lottery: WeeklyLotteryItem, { byCode, byName, saysBumper, saysWeekly }: ApiSignals): boolean => {
  const named = [byCode, byName].filter((l): l is WeeklyLotteryItem => Boolean(l));
  if (lottery.is_bumper) return saysBumper && !saysWeekly && named.every(({ code }) => code === lottery.code);
  if (saysBumper || !saysWeekly) return false;
  // One wrong signal is a typo ("KY-778" / "Karunya Plus" on a Saturday): the date wins.
  // Code AND name both naming other lotteries is a real contradiction.
  return named.length < 2 || named.some(({ code }) => code === lottery.code);
};

export type DrawIdentity = { ok: true; lottery: WeeklyLotteryItem } | { ok: false; reason: string };

export const resolveDrawIdentity = ({
  date,
  scheduledBumperCodes,
  storedLotteryCodes,
  apiDrawCode,
  apiDrawName,
}: {
  date: string;
  /** Codes of the bumpers whose draw date is `date` in the lotteries table. */
  scheduledBumperCodes: string[];
  /** Lottery codes of the results already saved for `date`. */
  storedLotteryCodes: string[];
  apiDrawCode: string;
  apiDrawName: string;
}): DrawIdentity => {
  const apiLabel = `"${apiDrawName}" (${apiDrawCode})`;
  if (scheduledBumperCodes.length > 1) {
    return { ok: false, reason: `More than one bumper is scheduled for ${date} (${scheduledBumperCodes.join(", ")}). Correct the dates in Bumper Lotteries Hub.` };
  }

  const expectedCode = scheduledBumperCodes[0] ?? weeklyCodeForDate(date);
  const expected = findLottery(expectedCode);
  if (!expected) return { ok: false, reason: `Lottery ${expectedCode} scheduled for ${date} is not in the lottery list.` };

  const signals = readApiSignals(apiDrawCode, apiDrawName);
  const stored = storedLotteryCodes.map((code) => code.trim().toUpperCase());

  // The admin saved a different lottery for today: use that entry only when the API names it too.
  if (stored.length > 0 && !stored.includes(expected.code)) {
    const saved = stored.length === 1 ? findLottery(stored[0]) : undefined;
    const confirmed =
      saved && isCompatible(saved, signals) && (saved.is_bumper || signals.byCode?.code === saved.code || signals.byName?.code === saved.code);
    return confirmed
      ? { ok: true, lottery: saved }
      : { ok: false, reason: `The entry saved for ${date} is ${stored.join(", ")}, but the schedule says ${expected.name} and the API says ${apiLabel}.` };
  }

  if (isCompatible(expected, signals)) return { ok: true, lottery: expected };

  const hint =
    signals.saysBumper && !expected.is_bumper
      ? " If today is a bumper draw, set its date in Bumper Lotteries Hub."
      : "";
  return { ok: false, reason: `The schedule for ${date} says ${expected.name}, but the API says ${apiLabel}.${hint}` };
};

/**
 * Draw code for a new entry: the last saved code + 1 (bumpers share one BR series).
 * `previousCodes` is newest first. Falls back to the API's code only when nothing is saved yet;
 * null when there is no usable code at all.
 */
export const nextCodeForLottery = (lottery: WeeklyLotteryItem, previousCodes: string[], apiDrawCode: string): string | null => {
  const pattern = new RegExp(`^${lottery.is_bumper ? "BR" : lottery.code}-\\d+$`, "i");
  const usable = previousCodes.map((code) => code.trim().toUpperCase()).filter((code) => pattern.test(code));
  if (usable.length > 0) return lottery.is_bumper ? nextBumperDrawCode(usable) : nextDrawCode(usable[0]);
  const apiCode = apiDrawCode.trim().toUpperCase();
  return pattern.test(apiCode) ? apiCode : null;
};
