/**
 * Kerala State lottery catalog: the 7 weekly draws and 6 bumpers (English + Malayalam names).
 * Data only (no Supabase client), so client components like the footer can import it cheaply.
 * Re-exported from lib/supabase for existing imports.
 */
export interface WeeklyLotteryItem {
  day: string;
  name: string;
  nameMl: string;
  code: string;
  is_bumper?: boolean;
  jackpot?: string;
  ticket_price?: string;
  drawTime?: string;
  draw_season?: string;
}

export const WEEKLY_LOTTERIES: WeeklyLotteryItem[] = [
  {
    day: "Monday",
    name: "Bhagyathara",
    nameMl: "ഭാഗ്യതാരാ",
    code: "BT",
    is_bumper: false,
    jackpot: "₹1 Crore",
    ticket_price: "₹50",
  },
  {
    day: "Tuesday",
    name: "Sthree Sakthi",
    nameMl: "സ്ത്രീശക്തി",
    code: "SS",
    is_bumper: false,
    jackpot: "₹1 Crore",
    ticket_price: "₹50",
  },
  {
    day: "Wednesday",
    name: "Dhanalekshmi",
    nameMl: "ധനലക്ഷ്മി",
    code: "DL",
    is_bumper: false,
    jackpot: "₹1 Crore",
    ticket_price: "₹50",
  },
  {
    day: "Thursday",
    name: "Karunya Plus",
    nameMl: "കാരുണ്യ പ്ലസ്",
    code: "KN",
    is_bumper: false,
    jackpot: "₹1 Crore",
    ticket_price: "₹50",
  },
  {
    day: "Friday",
    name: "Suvarna Keralam",
    nameMl: "സുവർണ്ണ കേരളം",
    code: "SK",
    is_bumper: false,
    jackpot: "₹1 Crore",
    ticket_price: "₹50",
  },
  {
    day: "Saturday",
    name: "Karunya",
    nameMl: "കാരുണ്യ",
    code: "KR",
    is_bumper: false,
    jackpot: "₹1 Crore",
    ticket_price: "₹50",
  },
  {
    day: "Sunday",
    name: "Samrudhi",
    nameMl: "സമൃദ്ധി",
    code: "SM",
    is_bumper: false,
    jackpot: "₹1 Crore",
    ticket_price: "₹50",
  },
];

export const BUMPER_LOTTERIES: WeeklyLotteryItem[] = [
  {
    // 2026-27 edition: draw 1 Feb 2027, ₹25 crore, ₹450 (The Hindu/PTI, 26 Nov 2026).
    // "XN" is this site's internal code; official bumper draw numbers are BR-nnn.
    day: "Bumper (1 Feb 2027)",
    name: "Christmas New Year Bumper",
    nameMl: "ക്രിസ്മസ് ന്യൂ ഇയർ ബംപർ",
    code: "XN",
    is_bumper: true,
    jackpot: "₹25 Crore",
    ticket_price: "₹450",
    draw_season: "February 2027",
  },
  {
    day: "Bumper (March)",
    name: "Summer Bumper",
    nameMl: "സമ്മർ ബംപർ",
    code: "SB",
    is_bumper: true,
    jackpot: "₹10 Crore",
    ticket_price: "₹250",
    draw_season: "March (Summer)",
  },
  {
    day: "Bumper (May)",
    name: "Vishu Bumper",
    nameMl: "വിഷു ബംപർ",
    code: "VB",
    is_bumper: true,
    jackpot: "₹12 Crore",
    ticket_price: "₹300",
    draw_season: "May (Vishu)",
  },
  {
    day: "Bumper (July)",
    name: "Monsoon Bumper",
    nameMl: "മൺസൂൺ ബംപർ",
    code: "MB",
    is_bumper: true,
    jackpot: "₹10 Crore",
    ticket_price: "₹250",
    draw_season: "July (Monsoon)",
  },
  {
    day: "Bumper (September)",
    name: "Thiruvonam Bumper",
    nameMl: "തിരുവോണം ബംപർ",
    code: "TH",
    is_bumper: true,
    jackpot: "₹30 Crore",
    ticket_price: "₹500",
    draw_season: "September (Onam)",
  },
  {
    day: "Bumper (November)",
    name: "Pooja Bumper",
    nameMl: "പൂജ ബംപർ",
    code: "PB",
    is_bumper: true,
    jackpot: "₹12 Crore",
    ticket_price: "₹300",
    draw_season: "November (Pooja/Diwali)",
  },
];

export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Code of the weekly lottery drawn on a YYYY-MM-DD date (e.g. a Saturday → "KR"). */
export const weeklyCodeForDate = (date: string): string => {
  const weekday = WEEKDAYS[new Date(`${date}T00:00:00Z`).getUTCDay()];
  return WEEKLY_LOTTERIES.find(({ day }) => day === weekday)?.code ?? WEEKLY_LOTTERIES[0].code;
};

const cleanLotteryName = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]/g, "");

// Draw-name keywords → bumper lottery code. Order matters only for overlapping keywords.
const BUMPER_NAME_ALIASES: ReadonlyArray<{ keywords: string[]; code: string }> = [
  { keywords: ["thiruvonam", "onam"], code: "TH" },
  { keywords: ["christmas", "xmas", "new year"], code: "XN" },
  { keywords: ["vishu"], code: "VB" },
  { keywords: ["pooja", "puja"], code: "PB" },
  { keywords: ["monsoon"], code: "MB" },
  { keywords: ["summer"], code: "SB" },
];

/** Maps a bumper draw name (e.g. "Thiruvonam Bumper BR-105", "Onam Bumper") to its lottery code. */
export const getBumperCodeFromDrawName = (drawName: string | null | undefined): string | null => {
  const name = drawName?.toLowerCase() ?? "";
  return BUMPER_NAME_ALIASES.find(({ keywords }) => keywords.some((k) => name.includes(k)))?.code ?? null;
};

/**
 * Maps an API draw (code like "KR-779", name, date) to a lottery in the catalog.
 * Order: known code prefix → exact name → bumper keyword ("Onam Bumper BR-105" → Thiruvonam)
 * → partial name. A partial name can fit several lotteries
 * ("Karunya" is inside "Karunya Plus"), so among those the weekly lottery drawn on that date wins,
 * then the closest name. This keeps a mistyped code ("KY-779" / "Karunya") on the right draw.
 */
export const matchLotteryFromApi = ({
  drawCode,
  drawName,
  drawDate,
}: {
  drawCode: string;
  drawName: string;
  drawDate?: string;
}): WeeklyLotteryItem | undefined => {
  const all = [...WEEKLY_LOTTERIES, ...BUMPER_LOTTERIES];
  const prefix = drawCode.trim().toUpperCase().match(/^([A-Z]{2,3})/)?.[1] ?? "";
  const byCode = all.find(({ code }) => code === prefix);
  if (byCode) return byCode;

  const apiName = cleanLotteryName(drawName);
  if (!apiName) return undefined;
  const exact = all.find(({ name }) => cleanLotteryName(name) === apiName);
  if (exact) return exact;

  const bumperCode = getBumperCodeFromDrawName(drawName);
  const bumper = bumperCode ? BUMPER_LOTTERIES.find(({ code }) => code === bumperCode) : undefined;
  if (bumper) return bumper;

  const partial = all.filter(({ name }) => {
    const clean = cleanLotteryName(name);
    return clean.includes(apiName) || apiName.includes(clean);
  });
  const scheduledCode = drawDate ? weeklyCodeForDate(drawDate) : "";
  return (
    partial.find(({ code, is_bumper }) => !is_bumper && code === scheduledCode) ??
    [...partial].sort(
      (a, b) => Math.abs(cleanLotteryName(a.name).length - apiName.length) - Math.abs(cleanLotteryName(b.name).length - apiName.length),
    )[0]
  );
};
