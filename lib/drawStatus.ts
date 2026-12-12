/**
 * Manual draw status set by the admin for today's draw (table public.draw_status).
 * "live": results are being published right now. "completed": every prize is out.
 * Shared by the admin control, the API routes and every page that shows the badge.
 * Dependency-free (only a type import), so client and server code can use it.
 */
import type { Locale } from "@/lib/i18n/config";

export const DRAW_STATUSES = ["live", "completed"] as const;
export type DrawStatus = (typeof DRAW_STATUSES)[number];

export interface DrawStatusRecord {
  draw_date: string;
  lottery_code: string;
  status: DrawStatus;
  updated_at?: string;
}

export const isDrawStatus = (value: unknown): value is DrawStatus =>
  typeof value === "string" && (DRAW_STATUSES as readonly string[]).includes(value);

export interface DrawStatusDisplay {
  label: string;
  labelMl: string;
  /** Tailwind classes for the pill and its dot. */
  tone: string;
  dot: string;
  /** MUI-friendly colours for components styled with sx. */
  color: string;
  background: string;
}

export const DRAW_STATUS_DISPLAY: Record<DrawStatus, DrawStatusDisplay> = {
  live: {
    label: "Live: result in progress",
    labelMl: "തത്സമയം",
    tone: "bg-red-50 text-red-700 ring-1 ring-red-200",
    dot: "bg-red-500 animate-pulse motion-reduce:animate-none",
    color: "#B91C1C",
    background: "#FEF2F2",
  },
  completed: {
    label: "Result completed",
    labelMl: "ഫലം പൂർത്തിയായി",
    tone: "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200",
    dot: "bg-emerald-500",
    color: "#047857",
    background: "#ECFDF5",
  },
};

/** Badge text in every site language: `full` for the pill, `short` for tight chips. */
export const DRAW_STATUS_LABELS: Record<DrawStatus, Record<Locale, { full: string; short: string }>> = {
  live: {
    en: { full: "Live: result in progress", short: "Live" },
    ml: { full: "തത്സമയം: ഫലം വന്നുകൊണ്ടിരിക്കുന്നു", short: "തത്സമയം" },
    ta: { full: "நேரலை: ரிசல்ட் வெளியாகிறது", short: "நேரலை" },
    hi: { full: "लाइव: रिजल्ट जारी हो रहा है", short: "लाइव" },
    te: { full: "లైవ్: ఫలితం వెలువడుతోంది", short: "లైవ్" },
    kn: { full: "ಲೈವ್: ಫಲಿತಾಂಶ ಪ್ರಕಟವಾಗುತ್ತಿದೆ", short: "ಲೈವ್" },
    bn: { full: "লাইভ: রেজাল্ট প্রকাশ হচ্ছে", short: "লাইভ" },
  },
  completed: {
    en: { full: "Result completed", short: "Completed" },
    ml: { full: "ഫലം പൂർത്തിയായി", short: "പൂർത്തിയായി" },
    ta: { full: "ரிசல்ட் முழுமையாக வெளியானது", short: "முடிந்தது" },
    hi: { full: "पूरा रिजल्ट जारी", short: "पूरा हुआ" },
    te: { full: "ఫలితం పూర్తయింది", short: "పూర్తయింది" },
    kn: { full: "ಫಲಿತಾಂಶ ಪೂರ್ಣಗೊಂಡಿದೆ", short: "ಮುಗಿದಿದೆ" },
    bn: { full: "রেজাল্ট সম্পূর্ণ", short: "সম্পূর্ণ" },
  },
};

/**
 * Status label in a language ("Live: result in progress" / "തത്സമയം: …"). Works in server
 * components, JSON-LD and client code. `DRAW_STATUS_DISPLAY[status].label` stays English.
 */
export const getDrawStatusLabel = (locale: Locale, status: DrawStatus, variant: "full" | "short" = "full"): string =>
  (DRAW_STATUS_LABELS[status][locale] ?? DRAW_STATUS_LABELS[status].en)[variant];

/** Today's date (YYYY-MM-DD) in IST. */
const istToday = (): string => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/**
 * The admin-set status for one lottery on `date`, or null. Only returned when `date` is today
 * (IST): the badge is a same-day signal, so old pages never show a stale "Live".
 */
export const pickDrawStatus = (
  records: DrawStatusRecord[] | null | undefined,
  date: string | null | undefined,
  lotteryCode: string | null | undefined,
  today: string = istToday(),
): DrawStatus | null => {
  if (!date || !lotteryCode || date !== today) return null;
  const code = lotteryCode.toUpperCase();
  const match = (records ?? []).find((r) => r.draw_date === date && r.lottery_code?.toUpperCase() === code);
  return isDrawStatus(match?.status) ? match.status : null;
};

/** Applies a realtime draw_status change (INSERT/UPDATE/DELETE) to a list of records. */
export const applyDrawStatusChange = (
  records: DrawStatusRecord[],
  change: { eventType?: string; new?: Partial<DrawStatusRecord> | null; old?: Partial<DrawStatusRecord> | null },
): DrawStatusRecord[] => {
  const row = change.eventType === "DELETE" ? change.old : change.new;
  if (!row?.draw_date || !row.lottery_code) return records;
  const code = row.lottery_code.toUpperCase();
  const rest = records.filter((r) => !(r.draw_date === row.draw_date && r.lottery_code.toUpperCase() === code));
  if (change.eventType === "DELETE" || !isDrawStatus(row.status)) return rest;
  return [...rest, { draw_date: row.draw_date, lottery_code: code, status: row.status, updated_at: row.updated_at }];
};
