/**
 * Past first-prize winners of the six Kerala bumper lotteries, and the expected BR draw number of
 * an upcoming bumper. Feeds the bumper hub pages (title, H1, winners table, Event schema).
 *
 * Source: goodreturns.in bumper result charts (13 Dec 2026). Every 2025–26 row also in this
 * site's own draw_results table (BR-106 to BR-112) matched them exactly. Years missing from a
 * list (e.g. Christmas 2021, 2022) were missing from the source too; nothing was filled in.
 * Draws recorded in draw_results are merged in at render time, so new results need no edit here.
 */

export interface PastBumperDraw {
  /** Official draw number, "BR-107". */
  drawCode: string;
  /** ISO draw date, "2026-01-24". */
  date: string;
  /** First-prize ticket, "XC 138455". */
  ticket: string;
  /** District where the winning ticket was sold, when known. */
  district?: string;
  /** True when this site has a result page for the draw (it is in draw_results). */
  hasPage?: boolean;
}

/** Keyed by this site's internal bumper code (see BUMPER_LOTTERIES in lotteryCatalog.ts). */
const BUMPER_DRAW_HISTORY: Record<string, PastBumperDraw[]> = {
  // Christmas New Year Bumper
  XN: [
    { drawCode: "BR-107", date: "2026-01-24", ticket: "XC 138455", district: "Kottayam" },
    { drawCode: "BR-101", date: "2025-02-05", ticket: "XD 387132", district: "Kannur" },
    { drawCode: "BR-95", date: "2024-01-24", ticket: "XC 224091", district: "Palakkad" },
    { drawCode: "BR-89", date: "2023-01-19", ticket: "XD 236433", district: "Kozhikode" },
    { drawCode: "BR-71", date: "2020-02-10", ticket: "ST 269609", district: "Wayanad" },
    { drawCode: "BR-65", date: "2019-01-23", ticket: "EW 213957", district: "Kollam" },
    { drawCode: "BR-59", date: "2018-01-24", ticket: "LE 261550", district: "Thiruvananthapuram" },
    { drawCode: "BR-53", date: "2017-01-20", ticket: "XR 687009", district: "Thiruvananthapuram" },
  ],
  // Summer Bumper
  SB: [
    { drawCode: "BR-108", date: "2026-03-28", ticket: "SB 517026", district: "Palakkad" },
    { drawCode: "BR-102", date: "2025-04-02", ticket: "SG 513715", district: "Palakkad" },
    { drawCode: "BR-96", date: "2024-03-27", ticket: "SC 308797", district: "Kannur" },
    { drawCode: "BR-90", date: "2023-03-19", ticket: "SE 222282", district: "Ernakulam" },
    { drawCode: "BR-84", date: "2022-03-20", ticket: "SC 107463", district: "Ernakulam" },
    { drawCode: "BR-78", date: "2021-03-21", ticket: "SD 316142", district: "Ernakulam" },
    { drawCode: "BR-72", date: "2020-06-26", ticket: "SE 208304", district: "Palakkad" },
    { drawCode: "BR-66", date: "2019-03-21", ticket: "SB 131399" },
    { drawCode: "BR-60", date: "2018-03-21", ticket: "SC 348775", district: "Thrissur" },
  ],
  // Vishu Bumper
  VB: [
    { drawCode: "BR-109", date: "2026-05-23", ticket: "VB 135452", district: "Kollam" },
    { drawCode: "BR-103", date: "2025-05-28", ticket: "VD 204266", district: "Palakkad" },
    { drawCode: "BR-97", date: "2024-05-29", ticket: "VC 490987", district: "Alappuzha" },
    { drawCode: "BR-91", date: "2023-05-24", ticket: "VE 475588", district: "Malappuram" },
    { drawCode: "BR-85", date: "2022-05-22", ticket: "HB 727990", district: "Thiruvananthapuram" },
    { drawCode: "BR-67", date: "2019-05-23", ticket: "UB 532395", district: "Ernakulam" },
    { drawCode: "BR-61", date: "2018-05-23", ticket: "HB 378578", district: "Palakkad" },
    { drawCode: "BR-55", date: "2017-05-24", ticket: "SB 215845", district: "Thiruvananthapuram" },
  ],
  // Monsoon Bumper
  MB: [
    { drawCode: "BR-110", date: "2026-07-18", ticket: "MC 576896", district: "Ernakulam" },
    { drawCode: "BR-104", date: "2025-07-23", ticket: "MC 678572", district: "Kannur" },
    { drawCode: "BR-98", date: "2024-07-31", ticket: "MD 769524", district: "Ernakulam" },
    { drawCode: "BR-92", date: "2023-07-26", ticket: "MB 200261", district: "Palakkad" },
    { drawCode: "BR-86", date: "2022-07-17", ticket: "MA 235610", district: "Ernakulam" },
    { drawCode: "BR-74", date: "2020-07-30", ticket: "MD 240331", district: "Ernakulam" },
    { drawCode: "BR-68", date: "2019-07-18", ticket: "ME 174253", district: "Kannur" },
    { drawCode: "BR-62", date: "2018-07-18", ticket: "MA 285710", district: "Ernakulam" },
    { drawCode: "BR-56", date: "2017-07-19", ticket: "MA 309412", district: "Palakkad" },
  ],
  // Thiruvonam Bumper
  TH: [
    { drawCode: "BR-111", date: "2026-09-26", ticket: "TL 360615", district: "Kannur" },
    { drawCode: "BR-105", date: "2025-10-04", ticket: "TH 577825", district: "Palakkad" },
    { drawCode: "BR-99", date: "2024-10-09", ticket: "TG 434222", district: "Wayanad" },
    { drawCode: "BR-93", date: "2023-09-20", ticket: "TE 230662", district: "Kozhikode" },
    { drawCode: "BR-87", date: "2022-09-18", ticket: "TJ 750605", district: "Thiruvananthapuram" },
    { drawCode: "BR-81", date: "2021-09-19", ticket: "TE 645465", district: "Kollam" },
    { drawCode: "BR-75", date: "2020-09-20", ticket: "TB 173964", district: "Ernakulam" },
    { drawCode: "BR-69", date: "2019-09-19", ticket: "TM 160869", district: "Alappuzha" },
    { drawCode: "BR-63", date: "2018-09-19", ticket: "TB 128092", district: "Thrissur" },
  ],
  // Pooja Bumper
  PB: [
    { drawCode: "BR-112", date: "2026-11-28", ticket: "JC 234427", district: "Palakkad" },
    { drawCode: "BR-106", date: "2025-11-22", ticket: "JD 545542", district: "Palakkad" },
    { drawCode: "BR-100", date: "2024-12-04", ticket: "JC 325526", district: "Alappuzha" },
    { drawCode: "BR-94", date: "2023-11-22", ticket: "JC 253199", district: "Kasaragod" },
    { drawCode: "BR-88", date: "2022-11-20", ticket: "JC 110398", district: "Thrissur" },
    { drawCode: "BR-82", date: "2021-11-21", ticket: "RA 591801", district: "Thiruvananthapuram" },
    { drawCode: "BR-76", date: "2020-11-15", ticket: "NA 399409", district: "Thiruvananthapuram" },
    { drawCode: "BR-70", date: "2019-11-30", ticket: "RI 332952", district: "Kottayam" },
    { drawCode: "BR-64", date: "2018-11-30", ticket: "VA 489017", district: "Kottayam" },
    { drawCode: "BR-58", date: "2017-11-22", ticket: "RA 657205", district: "Thrissur" },
    { drawCode: "BR-52", date: "2016-11-23", ticket: "TH 211619", district: "Palakkad" },
  ],
};

export const BUMPER_CODES = Object.keys(BUMPER_DRAW_HISTORY);

/** "BR-112" → 112; anything else → null. */
export const parseBumperDrawNumber = (drawCode?: string | null): number | null => {
  const match = /^BR[-\s]?(\d+)$/i.exec(drawCode?.trim() ?? "");
  return match ? Number(match[1]) : null;
};

interface RecordedDraw {
  draw_code?: string | null;
  draw_date: string;
  first?: { ticket?: string | null; location?: string | null } | null;
}

const titleCase = (value: string): string =>
  value.toLowerCase().replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());

/**
 * Every known draw of one bumper, newest first: this site's recorded draws (which have result
 * pages) win over the static list for the same draw number.
 */
export const getBumperPastDraws = (lotteryCode: string, recorded: readonly RecordedDraw[] = []): PastBumperDraw[] => {
  const fromDb = recorded
    .filter(({ draw_code, first }) => parseBumperDrawNumber(draw_code) !== null && first?.ticket?.trim())
    .map<PastBumperDraw>(({ draw_code, draw_date, first }) => {
      const known = BUMPER_DRAW_HISTORY[lotteryCode]?.find((d) => d.drawCode === draw_code?.trim().toUpperCase());
      return {
        drawCode: `BR-${parseBumperDrawNumber(draw_code)}`,
        date: draw_date,
        ticket: first?.ticket?.trim() ?? "",
        district: known?.district ?? (first?.location ? titleCase(first.location) : undefined),
        hasPage: true,
      };
    });
  const recordedCodes = new Set(fromDb.map(({ drawCode }) => drawCode));
  const fromStatic = (BUMPER_DRAW_HISTORY[lotteryCode] ?? []).filter(({ drawCode }) => !recordedCodes.has(drawCode));
  return [...fromDb, ...fromStatic].sort((a, b) => b.date.localeCompare(a.date));
};

/**
 * Expected BR number of an upcoming bumper. Bumper draws share one BR series in draw order
 * (Christmas BR-107, Summer BR-108 … Pooja BR-112), so the next one is the highest number drawn
 * so far + 1, plus one more for every other bumper scheduled before it.
 *
 * @param drawnCodes draw codes of every bumper draw recorded so far (all bumpers)
 * @param bumpersDrawnBefore how many other upcoming bumpers have an earlier announced date
 */
export const getExpectedBumperDrawCode = (drawnCodes: readonly (string | null | undefined)[], bumpersDrawnBefore = 0): string => {
  const staticNumbers = Object.values(BUMPER_DRAW_HISTORY).flatMap((draws) => draws.map(({ drawCode }) => parseBumperDrawNumber(drawCode) ?? 0));
  const recordedNumbers = drawnCodes.map((code) => parseBumperDrawNumber(code) ?? 0);
  return `BR-${Math.max(...staticNumbers, ...recordedNumbers) + 1 + bumpersDrawnBefore}`;
};
