"use client";
import { DisplayAd } from "@/components/ads/Ads";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useIsWideScreen, useUiMode } from "@/lib/uiMode";
import { renderRich } from "@/components/i18n/RichText";
import Link from "@/components/i18n/LocaleLink";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Alert from "@mui/material/Alert";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HelpIcon from "@mui/icons-material/Help";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CelebrationIcon from "@mui/icons-material/Celebration";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PlaceIcon from "@mui/icons-material/Place";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import MilitaryTechIcon from "@mui/icons-material/MilitaryTech";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SecurityIcon from "@mui/icons-material/Security";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import GavelIcon from "@mui/icons-material/Gavel";
import confetti from "canvas-confetti";
import {
  WEEKLY_LOTTERIES,
  BUMPER_LOTTERIES,
  StructuredDrawResult,
  PostponedDraw,
  getLotteryUrl,
  supabase,
  hasAnyDrawResult,
  calculateDrawCountdown,
  getIsAfterDrawTime,
  getIsBeforeSwitchTime,
  mergeDrawLists,
  createDrawFreshnessStore,
  resolveFreshDraw,
  resolveFreshDraws,
  drawFromRealtimePayload,
  withFreshParam,
  LIVE_CHANGE_REFETCH_DELAY_MS,
  type LotteryRecord,
} from "@/lib/supabase";
import { startGatedChannel } from "@/lib/liveRealtime";
import { applyDrawStatusChange, pickDrawStatus, type DrawStatusRecord } from "@/lib/drawStatus";
import { getPrizeTierMessageKey } from "@/lib/liveStatus";
import { fetchDrawStatusesFromApi } from "@/lib/drawsApiClient";
// Loaded only when the digest is opened (keeps it out of the first JS download).
const AiSocialDigestModal = dynamic(() => import("@/components/AiSocialDigestModal"), { ssr: false });
import HomeNormalView from "@/components/HomeNormalView";
import { localizeAmountUnits } from "@/lib/i18n/format";
import { HomeDesktopSkeleton } from "@/components/skeletons/PageSkeletons";
/**
 * Desktop dashboard (~3,000 lines): browser-only and loaded only where it is shown (>=900px or
 * "modern" mode). It used to be server-rendered and hydrated on every phone too, then thrown away
 * after mount: half the page's DOM, its CSS and its JS for nothing. It holds no SEO-only content
 * (the H1 and the summary are in the phone view and the server-rendered section below).
 */
const HomeDesktopModernView = dynamic(() => import("@/components/HomeDesktopModernView"), {
  ssr: false,
  loading: () => <HomeDesktopSkeleton />,
});
import HomeLatestArticles from "@/components/articles/HomeLatestArticles";
import { trackEvent } from "@/lib/analytics";
import WeeklyScheduleTable from "@/components/WeeklyScheduleTable";
import { HOME_DRAWS_PAGE_SIZE, deriveHomeDrawState, getISTToday, getWeeklyScheduleEntries } from "@/lib/homeInitialData";
import { MIN_TAP_SIZE } from "@/lib/responsiveSx";
import { useLocale, useT } from "@/lib/i18n/client";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { formatIsoDate, intlLocale } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { localizedUrl } from "@/lib/i18n/paths";

/** Bumper calendar: the in-feed ad row goes before this card (after the first desktop row of 3). */
const BUMPER_AD_BEFORE_INDEX = 3;

const errorText = (err: unknown): string => (err instanceof Error ? err.message : String(err));

/** Ticket search form schema; the messages come from the page language. */
const buildSearchSchema = ({ required, minDigits }: { required: string; minDigits: string }) =>
  yup.object({
    ticketNumber: yup
      .string()
      .required(required)
      .test("min-digits", minDigits, (val) => Boolean(val && val.replace(/\D/g, "").length >= 4)),
  });

type SearchFormData = yup.InferType<ReturnType<typeof buildSearchSchema>>;

interface SearchMatch {
  draw_date: string;
  draw_name: string;
  draw_code: string;
  lottery_code: string;
  prize_tier: string;
  prize_amount?: string;
  ticket_matched: string;
}

export interface LotteryItem {
  day: string;
  name: string;
  nameMl: string;
  code: string;
  is_bumper?: boolean;
  drawTime?: string;
  jackpot?: string;
  ticket_price?: string;
  draw_season?: string;
  draw_date?: string;
}

/** The catalog's bumper list (draw dates are filled in from the lotteries table). */
const CATALOG_BUMPERS: LotteryItem[] = BUMPER_LOTTERIES;

/** Presentation only (emoji/colours) per bumper code — schedule data comes from the DB. */
const BUMPER_CARD_STYLE: Record<string, { emoji: string; color: string; bg: string }> = {
  XN: { emoji: "🎄", color: "#DC2626", bg: "#FEF2F2" },
  SB: { emoji: "☀️", color: "#D97706", bg: "#FFFBEB" },
  VB: { emoji: "🌸", color: "#7C3AED", bg: "#F5F3FF" },
  MB: { emoji: "🌧️", color: "#0284C7", bg: "#F0F9FF" },
  TH: { emoji: "🌼", color: "#059669", bg: "#ECFDF5" },
  PB: { emoji: "🪔", color: "#EA580C", bg: "#FFF7ED" },
};
const DEFAULT_BUMPER_CARD_STYLE = { emoji: "🎟️", color: "#0B3C5D", bg: "#EFF6FF" };

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/** Fills the {name} placeholders of a message with React nodes (bold words, links). */

interface HomeLiveClientProps {
  /** Newest draws fetched on the server (app/[lang]/page.tsx) so the first HTML has real results. */
  initialDraws?: StructuredDrawResult[];
  /** Latest draw per lottery code among the server-loaded draws. */
  initialRecentMap?: Record<string, StructuredDrawResult>;
  /** Total draws in the database, so "Load more" knows whether another page exists. */
  initialTotal?: number;
  /** When the server read initialDraws (ISO) — later fetches only replace them if newer. */
  initialGeneratedAt?: string;
  /** Admin-set draw statuses (live / completed) for today, read on the server. */
  initialDrawStatuses?: DrawStatusRecord[];
}

/** Today's weekly lottery by IST weekday (the same match the mount effect makes). */
const getInitialWeeklyLottery = (): LotteryItem => {
  const istDayName = new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: "Asia/Kolkata" });
  return WEEKLY_LOTTERIES.find((l) => l.day.toLowerCase() === istDayName.toLowerCase()) || WEEKLY_LOTTERIES[0];
};

/** Today's lottery from the catalog: a bumper drawn today (catalog draw_date) or the weekday's weekly draw. */
const resolveInitialToday = (): { isBumper: boolean; bumperInfo: LotteryItem | null; lottery: LotteryItem } => {
  const bumper = CATALOG_BUMPERS.find((b) => b.draw_date === getISTToday());
  if (!bumper) return { isBumper: false, bumperInfo: null, lottery: getInitialWeeklyLottery() };
  return {
    isBumper: true,
    bumperInfo: bumper,
    lottery: {
      day: bumper.day || "Bumper Draw",
      name: bumper.name,
      nameMl: bumper.nameMl || bumper.name,
      code: bumper.code,
      drawTime: "2:00 PM",
      is_bumper: true,
      jackpot: bumper.jackpot || "₹25 Crore",
      ticket_price: "₹500",
      draw_season: bumper.draw_season || bumper.day,
    },
  };
};

const isBumperRecord = (d: LotteryRecord): boolean => d.is_bumper ?? d.day.toLowerCase().includes("bumper");

export default function HomePage({
  initialDraws = [],
  initialRecentMap = {},
  initialTotal = 0,
  initialGeneratedAt,
  initialDrawStatuses = [],
}: HomeLiveClientProps) {
  const locale = useLocale();
  const t = useT("home");
  const tc = useT("common");
  const isEnglish = locale === DEFAULT_LOCALE;
  // First-render state from server data; every effect below still refreshes it exactly as before.
  const initialDrawState = deriveHomeDrawState(initialDraws, getISTToday());

  // Computed once on first render (client clock on hydration), so no effect has to correct it.
  const [initialToday] = useState(resolveInitialToday);
  const [todayLottery, setTodayLottery] = useState<LotteryItem>(initialToday.lottery);
  const [lotteriesList, setLotteriesList] =
    useState<LotteryItem[]>(WEEKLY_LOTTERIES);
  const [bumperLotteriesList, setBumperLotteriesList] = useState<LotteryItem[]>(CATALOG_BUMPERS);
  const [todayDayName] = useState(() =>
    new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: "Asia/Kolkata" }),
  );
  const [isTodayBumper, setIsTodayBumper] = useState(initialToday.isBumper);
  const isTodayBumperRef = useRef(initialToday.isBumper);
  const todayCodeRef = useRef<string>(initialToday.lottery.code);
  const todayDrawResultRef = useRef<StructuredDrawResult | null>(initialDrawState.todayDrawResult);
  const [todayBumperInfo, setTodayBumperInfo] = useState<LotteryItem | LotteryRecord | null>(initialToday.bumperInfo);
  const [todayDrawResult, setTodayDrawResult] =
    useState<StructuredDrawResult | null>(initialDrawState.todayDrawResult);
  const [todayPostponement, setTodayPostponement] =
    useState<PostponedDraw | null>(null);
  // Admin-set "live" / "completed" statuses for today (public.draw_status).
  const [drawStatuses, setDrawStatuses] = useState<DrawStatusRecord[]>(initialDrawStatuses);

  const [searchResults, setSearchResults] = useState<SearchMatch[] | null>(
    null,
  );
  const [searchedQuery, setSearchedQuery] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [digestModalOpen, setDigestModalOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  // Skeletons only when the server had no data (e.g. database unreachable) — then it loads as before.
  const [isLoading, setIsLoading] = useState(initialDraws.length === 0);

  const [recentDrawsMap, setRecentDrawsMap] = useState<
    Record<string, StructuredDrawResult>
  >(initialRecentMap);
  // Same rule as the mount effect: "Previous result" tab until 15 min before the draw.
  const [heroSlideIndex, setHeroSlideIndex] = useState<number>(() => {
    try {
      const isInitialBumper = CATALOG_BUMPERS.some((b) => b.draw_date === getISTToday());
      return getIsBeforeSwitchTime(isInitialBumper) ? 1 : 0;
    } catch (err: unknown) {
      console.warn("[home] hero tab time check failed:", errorText(err));
      return 0;
    }
  });
  const [latestPreviousDraw, setLatestPreviousDraw] =
    useState<StructuredDrawResult | null>(initialDrawState.latestPreviousDraw);
  const [isAfter3PM, setIsAfter3PM] = useState(false);
  const [socketStatus, setSocketStatus] = useState<
    "connecting" | "connected" | "live_updating"
  >("connecting");
  const [countdown, setCountdown] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
    isDrawPassed: boolean;
  }>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    isDrawPassed: false,
  });

  const [allDraws, setAllDraws] = useState<StructuredDrawResult[]>(initialDraws);
  // Newest known version of every draw (socket commit time / API read time). Every incoming
  // row goes through it, so a cached API response can never roll back newer live data.
  const [drawFreshness] = useState(() => {
    const store = createDrawFreshnessStore();
    resolveFreshDraws(store, initialDraws, initialGeneratedAt);
    return store;
  });
  // Older draws are paged in from /api/draws?type=page instead of loading the whole table.
  const [drawsTotal, setDrawsTotal] = useState<number>(Math.max(initialTotal, initialDraws.length));
  const hasMoreDraws = allDraws.length < drawsTotal;

  const loadMoreDraws = async (): Promise<void> => {
    const loadedCount = allDraws.length;
    try {
      const res = await fetch(
        // One row of overlap: if a live draw was added since the cached page was made, the
        // offset shifts by one — overlapping avoids skipping a row (duplicates are merged).
        `/api/draws?type=page&offset=${Math.max(loadedCount - 1, 0)}&limit=${HOME_DRAWS_PAGE_SIZE}`,
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const { results = [], total, generatedAt } = json ?? {};
      const page: StructuredDrawResult[] = Array.isArray(results) ? results : [];
      const loadedKeys = new Set(allDraws.map((d) => `${d.draw_date}|${(d.lottery_code ?? "").toUpperCase()}`));
      const newRowCount = page.filter(
        (d) => !loadedKeys.has(`${d.draw_date}|${(d.lottery_code ?? "").toUpperCase()}`),
      ).length;
      if (page.length > 0) {
        const fresh = resolveFreshDraws(drawFreshness, page, generatedAt);
        setAllDraws((prev) => mergeDrawLists(prev, fresh));
      }
      // No new rows (only the overlap row, or nothing) means the list is exhausted, even if
      // the cached total was stale — so "Load more" can never get stuck.
      setDrawsTotal(
        newRowCount === 0
          ? loadedCount
          : typeof total === "number"
            ? Math.max(total, loadedCount + newRowCount)
            : loadedCount + newRowCount,
      );
    } catch (err: unknown) {
      console.error("[home] load more draws failed:", errorText(err));
    }
  };
  // Layout choice (Navbar switch) and breakpoint, read from shared stores (lib/uiMode).
  const uiMode = useUiMode();
  /** null until mounted (server/hydration render both layouts); then true at >= 900px (MUI md). */
  const isWideScreen = useIsWideScreen();

  const todayISTDate = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata",
  });

  // Today's admin status; none on a postponed day.
  const todayDrawStatus = todayPostponement
    ? null
    : pickDrawStatus(
        drawStatuses,
        todayISTDate,
        todayDrawResult?.draw_date === todayISTDate
          ? todayDrawResult.lottery_code
          : (isTodayBumper ? todayBumperInfo?.code : todayLottery.code),
        todayISTDate,
      );

  /** Lottery name in the page language; English keeps the name from the database. */
  const lotteryName = (code: string | null | undefined, name: string | null | undefined): string =>
    isEnglish ? (name ?? code ?? "") : getLotteryName(locale, code, name);

  /** First word of the bumper season ("February 2027") as a month in the page language. */
  const seasonMonth = (season: string): string => {
    const word = season.split(/[\s(]/)[0] ?? "";
    const monthIndex = MONTHS.indexOf(word.toLowerCase());
    if (!word) return t("bumperAnnual");
    if (isEnglish || monthIndex === -1) return word;
    return formatIsoDate(locale, `2026-${String(monthIndex + 1).padStart(2, "0")}-01`, { month: "long" });
  };

  // Seasonal bumper calendar — names, jackpots and announced draw dates come from
  // the lotteries table (bumperLotteriesList); only presentation is keyed by code.
  const bumperCalendar = bumperLotteriesList.map((b) => {
    const style = BUMPER_CARD_STYLE[b.code] ?? DEFAULT_BUMPER_CARD_STYLE;
    const announcedDate =
      b.draw_date && b.draw_date >= todayISTDate ? b.draw_date : null;
    return {
      ...style,
      code: b.code,
      name: lotteryName(b.code, b.name),
      jackpot: localizeAmountUnits(locale, b.jackpot, { crore: tc("crore"), lakh: tc("lakh") }),
      month: seasonMonth(b.draw_season ?? b.day ?? ""),
      announcedDate,
      announcedLabel: announcedDate ? formatIsoDate(locale, announcedDate, { day: "numeric", month: "short" }) : "",
      href: announcedDate
        ? getLotteryUrl(b.code, announcedDate)
        : getLotteryUrl(b.code),
    };
  });
  const yesterdayISTDate = (() => {
    try {
      const now = new Date();
      const istDate = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
      );
      istDate.setDate(istDate.getDate() - 1);
      const year = istDate.getFullYear();
      const month = String(istDate.getMonth() + 1).padStart(2, "0");
      const day = String(istDate.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    } catch (err: unknown) {
      console.warn("[home] yesterday date failed:", errorText(err));
      return "";
    }
  })();

  const searchSchema = useMemo(
    () => buildSearchSchema({ required: t("searchRequired"), minDigits: t("searchMinDigits") }),
    [t],
  );
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SearchFormData>({
    resolver: yupResolver(searchSchema),
  });

  useEffect(() => {
    const updateCountdown = () => {
      try {
        const bumper = isTodayBumperRef.current;
        setIsAfter3PM(getIsAfterDrawTime(bumper));
        const cd = calculateDrawCountdown(bumper);
        setCountdown(cd);
      } catch (err: unknown) {
        console.warn("[home] countdown failed:", errorText(err));
        setIsAfter3PM(false);
        setCountdown({ hours: 0, minutes: 0, seconds: 0, isDrawPassed: true });
      }
    };
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
    const timeInterval = setInterval(updateCountdown, 15000);
    const liveRefetchTimers: ReturnType<typeof setTimeout>[] = [];

    async function loadLotteriesFromDb(fresh = false) {
      try {
        // Server-cached lottery list (re-read from the database only after an admin change).
        const url = "/api/draws?type=lotteries";
        const res = await fetch(fresh ? withFreshParam(url) : url);
        const json = res.ok ? await res.json() : null;
        const data: LotteryRecord[] | null = Array.isArray(json?.lotteries) ? json.lotteries : null;
        const error = data ? null : `lotteries unavailable (HTTP ${res.status})`;
        if (!error && data && data.length > 0) {
          const weeklyMapped: LotteryItem[] = data
            .map((d) => ({
              day: d.day,
              name: d.name,
              nameMl: d.name_ml || d.name,
              code: d.code,
              drawTime: d.draw_time || "3:00 PM",
              is_bumper: isBumperRecord(d),
              jackpot:
                d.jackpot ||
                WEEKLY_LOTTERIES.find((w) => w.code === d.code)?.jackpot ||
                "₹1 Crore",
              ticket_price:
                d.ticket_price ||
                WEEKLY_LOTTERIES.find((w) => w.code === d.code)?.ticket_price ||
                "₹50",
            }))
            .filter(
              (l) =>
                !l.is_bumper && !l.day.toLowerCase().includes("bumper"),
            );

          // Check if today is a scheduled Bumper Lottery draw day
          const todayBumper = data.find(
            (d) =>
              (d.is_bumper ||
                (d.day && d.day.toLowerCase().includes("bumper"))) &&
              d.draw_date === todayISTDate,
          );

          if (todayBumper) {
            todayCodeRef.current = todayBumper.code;
            isTodayBumperRef.current = true;
            setIsTodayBumper(true);
            setTodayBumperInfo(todayBumper);
            setTodayLottery({
              day: todayBumper.day || "Bumper Draw",
              name: todayBumper.name,
              nameMl: todayBumper.name_ml || todayBumper.name,
              code: todayBumper.code,
              drawTime: todayBumper.draw_time || "2:00 PM",
              is_bumper: true,
              jackpot: todayBumper.jackpot || "₹25 Crore",
              ticket_price: todayBumper.ticket_price || "₹500",
              draw_season: todayBumper.draw_season || todayBumper.day,
            });
            checkTodayData(todayBumper.code);
            // Auto-switch hero tab: 15 mins before 2:00 PM (1:45 PM IST) or later -> Today's Draw (0)
            const isBeforeSwitch = getIsBeforeSwitchTime(true);
            setHeroSlideIndex(isBeforeSwitch ? 1 : 0);
          } else if (weeklyMapped.length > 0) {
            isTodayBumperRef.current = false;
            setIsTodayBumper(false);
            setTodayBumperInfo(null);
            setLotteriesList(weeklyMapped);
            const matchedDb =
              weeklyMapped.find(
                (l) => l.day.toLowerCase() === todayDayName.toLowerCase(),
              ) ||
              weeklyMapped[0] ||
              WEEKLY_LOTTERIES[0];
            todayCodeRef.current = matchedDb.code;
            setTodayLottery(matchedDb);
            checkTodayData(matchedDb.code);
            // Auto-switch hero tab: 15 mins before 3:00 PM (2:45 PM IST) or later -> Today's Draw (0)
            const isBeforeSwitch = getIsBeforeSwitchTime(false);
            setHeroSlideIndex(isBeforeSwitch ? 1 : 0);
          }

          const bumperMapped: LotteryItem[] = data
            .map((d) => ({
              day: d.day,
              name: d.name,
              nameMl: d.name_ml || d.name,
              code: d.code,
              drawTime: d.draw_time || "2:00 PM",
              is_bumper: isBumperRecord(d),
              jackpot:
                d.jackpot ||
                BUMPER_LOTTERIES.find((b) => b.code === d.code)?.jackpot ||
                "₹10 Crore",
              draw_season:
                d.draw_season ||
                BUMPER_LOTTERIES.find((b) => b.code === d.code)?.draw_season ||
                d.day,
              draw_date: d.draw_date || undefined,
              ticket_price: d.ticket_price || undefined,
            }))
            .filter(
              (l) => l.is_bumper || l.day.toLowerCase().includes("bumper"),
            );

          if (bumperMapped.length > 0) {
            const monthOrder = ["XN", "SB", "VB", "MB", "TH", "PB"];
            bumperMapped.sort((a, b) => {
              const ai = monthOrder.indexOf(a.code);
              const bi = monthOrder.indexOf(b.code);
              return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
            });
            setBumperLotteriesList(bumperMapped);
          }
        }
      } catch (err: unknown) {
        console.warn("[home] fetching lotteries failed:", errorText(err));
      }
    }
    loadLotteriesFromDb();

    // The default banner tab is set by the heroSlideIndex initializer (same time rule).

    async function loadDrawStatuses(fresh = false) {
      const list = await fetchDrawStatusesFromApi(todayISTDate, fresh ? withFreshParam : undefined);
      setDrawStatuses(list);
    }

    async function checkTodayPostponement(fresh = false) {
      try {
        const url = `/api/draws?type=postponed&date=${todayISTDate}`;
        const res = await fetch(fresh ? withFreshParam(url) : url);
        const json = await res.json();
        if (json.success && json.list && json.list.length > 0) {
          // If today is a Bumper day, only apply postponement if it targets this bumper or ALL
          const validPostpone = json.list.find(
            (p: PostponedDraw) =>
              p.lottery_code === "ALL" ||
              (todayBumperInfo
                ? p.lottery_code === todayBumperInfo.code
                : true),
          );
          setTodayPostponement(validPostpone || null);
        } else {
          setTodayPostponement(null);
        }
      } catch (err: unknown) {
        console.warn("[home] postponement check failed:", errorText(err));
        setTodayPostponement(null);
      }
    }

    async function checkTodayData(codeToFetch?: string) {
      try {
        const targetCode = codeToFetch || todayCodeRef.current;
        if (!targetCode) return;
        const res = await fetch(
          `/api/draws?code=${targetCode}&date=${todayISTDate}`,
        );
        const json = await res.json();
        // Keep whichever is newer: this (possibly CDN-cached) row or a socket update.
        const result: StructuredDrawResult | null = json.result
          ? resolveFreshDraw(drawFreshness, json.result, json.generatedAt)
          : null;
        if (
          json.success &&
          result &&
          result.draw_date === todayISTDate &&
          hasAnyDrawResult(result)
        ) {
          setTodayDrawResult(result);
          todayDrawResultRef.current = result;
        } else if (!result || !hasAnyDrawResult(result)) {
          // Never overwrite existing valid confirmed result for today with null
          if (!todayDrawResultRef.current || !hasAnyDrawResult(todayDrawResultRef.current)) {
            setTodayDrawResult(null);
            todayDrawResultRef.current = null;
          }
        }
      } catch (err: unknown) {
        // Keep existing data on transient fetch failure
        console.warn("[home] today's draw fetch failed:", errorText(err));
      }
    }

    async function loadRecentDrawsMap() {
      try {
        // Latest 2 draw dates with full prizes + first list page without prizes (not the whole table).
        const res = await fetch(`/api/draws?type=home`);
        const json = await res.json();
        if (
          json.success &&
          Array.isArray(json.results) &&
          json.results.length > 0
        ) {
          // Rows newer from the socket replace their (possibly CDN-cached) copies here.
          const results: StructuredDrawResult[] = resolveFreshDraws(
            drawFreshness,
            json.results,
            json.generatedAt,
          );
          // Merge so pages already loaded via "Load more" are kept; fresh rows win.
          setAllDraws((prev) => mergeDrawLists(results, prev));
          if (typeof json.total === "number") {
            setDrawsTotal(json.total);
          }
          const todayDate = new Date().toLocaleDateString("en-CA", {
            timeZone: "Asia/Kolkata",
          });

          // Check if today's result is in allDraws
          // Already resolved against newer socket/API data above, so this is the newest known.
          const todayResultFromAll = results.find(
            (d) => d.draw_date === todayDate && hasAnyDrawResult(d)
          );
          if (todayResultFromAll) {
            setTodayDrawResult(todayResultFromAll);
            todayDrawResultRef.current = todayResultFromAll;
          }

          // Previous draw is the most recent draw published prior to todayDate (or results[0] if today is not published)
          const prevDraw =
            results.find((d) => d.draw_date !== todayDate) ||
            results[1] ||
            results[0];
          setLatestPreviousDraw(prevDraw);

          const map: Record<string, StructuredDrawResult> = {};
          results.forEach((draw: StructuredDrawResult) => {
            const code = (draw.lottery_code || "").toUpperCase();
            if (code && !map[code]) {
              map[code] = draw;
            }
          });
          setRecentDrawsMap(map);
        }
      } catch (err: unknown) {
        console.warn("[home] recent draws fetch failed:", errorText(err));
        setRecentDrawsMap({});
      }
    }

    Promise.all([
      checkTodayData(),
      loadRecentDrawsMap(),
      checkTodayPostponement(),
      loadDrawStatuses(),
    ]).finally(() => {
      setIsLoading(false);
    });

    // Helper to refresh all today data
    const refreshAllLiveData = () => {
      checkTodayData();
      loadRecentDrawsMap();
      checkTodayPostponement();
      loadDrawStatuses();
    };

    // Live Supabase WebSocket: only during the live draw window and while the tab is visible
    // (lib/liveRealtime.ts). Outside it, results never change, so no socket is held open.
    const buildChannel = () => supabase
      .channel(`realtime-web-home-${Date.now()}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "draw_results" },
        (payload) => {
          // Parsed straight from the socket message (REPLICA IDENTITY FULL = complete row),
          // stamped with its commit time so older API copies can't replace it later.
          const live = drawFromRealtimePayload(payload);
          if (!live) return;
          const liveStructuredDraw = resolveFreshDraw(drawFreshness, live.draw, live.at);

          if (liveStructuredDraw.draw_date !== todayISTDate) {
            // Correction to an earlier draw: update it in place if it's on screen.
            setAllDraws((prev) =>
              prev.some((d) => d.draw_date === liveStructuredDraw.draw_date && d.lottery_code === liveStructuredDraw.lottery_code)
                ? mergeDrawLists([liveStructuredDraw], prev)
                : prev,
            );
            setLatestPreviousDraw((prev) =>
              prev?.draw_date === liveStructuredDraw.draw_date && prev?.lottery_code === liveStructuredDraw.lottery_code
                ? liveStructuredDraw
                : prev,
            );
            return;
          }

          setSocketStatus("live_updating");
          setTimeout(() => setSocketStatus("connected"), 4000);

          // Immediately hydrate state from socket payload (zero network API calls)
          if (hasAnyDrawResult(liveStructuredDraw)) {
            setTodayDrawResult(liveStructuredDraw);
            todayDrawResultRef.current = liveStructuredDraw;

            setAllDraws((prev) => {
              const withoutToday = prev.filter(
                (d) => d.draw_date !== liveStructuredDraw.draw_date,
              );
              return [liveStructuredDraw, ...withoutToday];
            });
            setRecentDrawsMap((prev) => ({
              ...prev,
              [(liveStructuredDraw.lottery_code || "").toUpperCase()]:
                liveStructuredDraw,
            }));
          }
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "postponed_draws" },
        () => {
          // Wait for the server to clear its cache, then bypass the CDN (see LIVE_CHANGE_REFETCH_DELAY_MS).
          liveRefetchTimers.push(
            setTimeout(() => checkTodayPostponement(true), LIVE_CHANGE_REFETCH_DELAY_MS),
          );
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "draw_status" },
        (payload) => {
          // Full row in the message (REPLICA IDENTITY FULL): apply it without an API call.
          setDrawStatuses((prev) =>
            applyDrawStatusChange(prev, {
              eventType: payload.eventType,
              new: payload.new as Partial<DrawStatusRecord>,
              old: payload.old as Partial<DrawStatusRecord>,
            }),
          );
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "lotteries" },
        () => {
          liveRefetchTimers.push(
            setTimeout(() => loadLotteriesFromDb(true), LIVE_CHANGE_REFETCH_DELAY_MS),
          );
        },
      );

    const disposeChannel = startGatedChannel({
      build: buildChannel,
      onResync: refreshAllLiveData,
      onStatus: (status) => setSocketStatus(status === "connecting" ? "connecting" : "connected"),
    });

    // Browser Visibility / Window Focus listener: Re-sync once if user was away for >60s
    let lastFocusRefreshTime = 0;
    const handleActiveRevisit = () => {
      updateCountdown();
      const now = Date.now();
      // Only re-sync if at least 60s passed since last fetch/revisit
      if (now - lastFocusRefreshTime > 60000) {
        lastFocusRefreshTime = now;
        refreshAllLiveData();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        handleActiveRevisit();
      }
    };
    const handleWindowFocus = () => {
      handleActiveRevisit();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleWindowFocus);

    return () => {
      disposeChannel();
      clearInterval(countdownInterval);
      clearInterval(timeInterval);
      liveRefetchTimers.forEach(clearTimeout);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleWindowFocus);
    };
  }, [drawFreshness]);

  const triggerCelebration = () => {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#0B3C5D", "#FFC107", "#E67E22", "#3B82F6", "#EC4899"],
    });
  };

  const hasTodayResult =
    !!todayDrawResult &&
    todayDrawResult.draw_date === todayISTDate &&
    hasAnyDrawResult(todayDrawResult);

  const onSearchSubmit = async (data: SearchFormData) => {
    if (heroSlideIndex === 0 && !hasTodayResult) return;
    setIsSearching(true);
    setSearchedQuery(data.ticketNumber);

    const targetLotteryCode =
      heroSlideIndex === 0
        ? todayLottery.code
        : latestPreviousDraw?.lottery_code || "";
    const targetDrawDate =
      heroSlideIndex === 0 ? todayISTDate : latestPreviousDraw?.draw_date;

    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(data.ticketNumber.trim())}`,
      );
      const json = await res.json();
      if (json.success && Array.isArray(json.results)) {
        const filteredMatches = json.results.filter((m: SearchMatch) => {
          const matchesCode =
            !targetLotteryCode ||
            m.lottery_code.toLowerCase() === targetLotteryCode.toLowerCase();
          const matchesDate = !targetDrawDate || m.draw_date === targetDrawDate;
          return matchesCode && matchesDate;
        });

        setSearchResults(filteredMatches);
        trackEvent({
          name: "ticket_search",
          params: { search_term: data.ticketNumber.trim(), source: "home", results: filteredMatches.length },
        });
        if (filteredMatches.length > 0) {
          triggerCelebration();
        }
      } else {
        setSearchResults([]);
      }
      setOpenModal(true);
    } catch (err: unknown) {
      console.warn("[home] ticket search failed:", errorText(err));
      setSearchResults([]);
      setOpenModal(true);
    } finally {
      setIsSearching(false);
    }
  };

  // ---------------------------------------------------------------------------------------------
  // Page-language text for the info section and the search dialog
  // ---------------------------------------------------------------------------------------------
  const homeUrl = `${localizedUrl(locale, "/")}${isEnglish ? "/" : ""}`;
  const weeklySchedule = useMemo(() => getWeeklyScheduleEntries(locale), [locale]);
  const rosterList = useMemo(
    () =>
      // English keeps the serial comma the original page used.
      new Intl.ListFormat(isEnglish ? "en-US" : intlLocale(locale), { type: "conjunction" }).format(
        weeklySchedule.map(({ weekday, name }) => `${weekday}: ${name}`),
      ),
    [isEnglish, locale, weeklySchedule],
  );
  const istTime = (time: string): string => `${t("timePm", { time })} IST`;
  const searchedDrawLabel =
    heroSlideIndex === 0
      ? `${lotteryName(todayLottery.code, todayLottery.name)} (${todayLottery.code})`
      : `${latestPreviousDraw ? lotteryName(latestPreviousDraw.lottery_code, latestPreviousDraw.draw_name) : t("previousDraw")} (${latestPreviousDraw?.draw_code || ""})`;
  const noMatchDrawLabel =
    heroSlideIndex === 0 || !latestPreviousDraw
      ? searchedDrawLabel
      : t("drawFrom", {
          name: lotteryName(latestPreviousDraw.lottery_code, latestPreviousDraw.draw_name),
          code: latestPreviousDraw.draw_code,
          date: formatIsoDate(locale, latestPreviousDraw.draw_date),
        });
  const foundDrawName =
    heroSlideIndex === 0
      ? lotteryName(todayLottery.code, todayLottery.name)
      : latestPreviousDraw
        ? lotteryName(latestPreviousDraw.lottery_code, latestPreviousDraw.draw_name)
        : tc("lottery");
  /** Search API tier ("2nd Prize", "1st Prize Winner") in the page language. */
  const prizeTierLabel = (tier: string): string => {
    const key = isEnglish ? null : getPrizeTierMessageKey(tier);
    return key ? tc(key) : tier;
  };

  const quickFacts = [
    { icon: <AccessTimeIcon sx={{ color: "#0284C7", fontSize: 22 }} />, iconBg: "#E0F2FE", label: t("factDrawLabel"), value: t("factDrawValue"), desc: t("factDrawDesc") },
    { icon: <PictureAsPdfIcon sx={{ color: "#DC2626", fontSize: 22 }} />, iconBg: "#FEE2E2", label: t("summaryPdfTerm"), value: t("factPdfValue"), desc: t("factPdfDesc") },
    { icon: <PlaceIcon sx={{ color: "#059669", fontSize: 22 }} />, iconBg: "#D1FAE5", label: t("factVenueLabel"), value: t("factVenueValue"), desc: t("factVenueDesc") },
    { icon: <AccountBalanceIcon sx={{ color: "#2563EB", fontSize: 22 }} />, iconBg: "#DBEAFE", label: t("factAuthorityLabel"), value: t("factAuthorityValue"), desc: t("factAuthorityDesc") },
    { icon: <EmojiEventsIcon sx={{ color: "#D97706", fontSize: 22 }} />, iconBg: "#FEF3C7", label: t("factSchemesLabel"), value: t("factSchemesValue"), desc: t("factSchemesDesc") },
    { icon: <ConfirmationNumberIcon sx={{ color: "#7C3AED", fontSize: 22 }} />, iconBg: "#EDE9FE", label: t("factPriceLabel"), value: t("factPriceValue"), desc: t("factPriceDesc") },
  ];

  const prizeCards = [
    {
      key: "first",
      icon: <MilitaryTechIcon sx={{ fontSize: 24 }} />,
      iconBg: "#F59E0B",
      background: "linear-gradient(135deg, #FFFDF5 0%, #FEF9C3 100%)",
      border: "#FDE68A",
      shadow: "rgba(217, 119, 6, 0.08)",
      titleColor: "#92400E",
      subColor: "#B45309",
      textColor: "#78350F",
      exampleBorder: "#FCD34D",
      chipBg: "#FEF3C7",
      title: t("firstTitle"),
      sub: t("firstSub"),
      desc: t("firstDesc"),
      example: t("example", { ticket: "BT 123456" }),
      chip: "₹1,00,00,000",
    },
    {
      key: "consolation",
      icon: <EmojiEventsIcon sx={{ fontSize: 24 }} />,
      iconBg: "#2563EB",
      background: "linear-gradient(135deg, #F8FAFF 0%, #EFF6FF 100%)",
      border: "#BFDBFE",
      shadow: "rgba(37, 99, 235, 0.08)",
      titleColor: "#1E40AF",
      subColor: "#1D4ED8",
      textColor: "#1E3A8A",
      exampleBorder: "#BFDBFE",
      chipBg: "#DBEAFE",
      title: t("consTitle"),
      sub: t("consSub"),
      desc: t("consDesc"),
      example: t("example", { ticket: `${t("consOtherSeries")} 123456` }),
      chip: t("consPayout"),
    },
  ];

  const fraudCards = [
    { emoji: "🚫", color: "#DC2626", title: t("fraudOnlineTitle"), text: t("fraudOnlineText") },
    { emoji: "⚠️", color: "#D97706", title: t("fraudAppsTitle"), text: t("fraudAppsText") },
    { emoji: "🛒", color: "#059669", title: t("fraudAgentsTitle"), text: t("fraudAgentsText") },
  ];

  const claimTiers = [
    { tier: t("claimTier1"), desc: t("claimTier1Desc"), badge: t("claimTier1Badge"), icon: <StorefrontIcon sx={{ color: "#059669" }} /> },
    { tier: t("claimTier2"), desc: t("claimTier2Desc"), badge: t("claimTier2Badge"), icon: <AccountBalanceWalletIcon sx={{ color: "#2563EB" }} /> },
    { tier: t("claimTier3"), desc: t("claimTier3Desc"), badge: t("claimTier3Badge"), icon: <AccountBalanceIcon sx={{ color: "#7C3AED" }} /> },
  ];

  const claimDocs = [t("doc1"), t("doc2"), t("doc3"), t("doc4")];

  const faqs = [
    { q: t("faq1Q"), a: t("faq1A") },
    { q: t("faq2Q"), a: t("faq2A") },
    { q: t("faq3Q"), a: t("faq3A") },
    { q: t("faq4Q"), a: t("faq4A", { url: homeUrl }) },
    { q: t("faq5Q"), a: t("faq5A") },
  ];

  const sectionTitleSx = { fontWeight: 900, color: "#0A2540", letterSpacing: "-0.02em" } as const;
  const sectionSx = { mb: 5, pt: 3, borderTop: "1px solid #F1F5F9" } as const;

  // Server render + hydration show the phone view and a light dashboard skeleton (CSS in
  // globals.css picks one, no flash). After mount, only the visible layout stays mounted, and the
  // dashboard's code is fetched only if it is the visible one. Same rules as the CSS: "modern"
  // mode always shows the dashboard; otherwise <900px shows the normal view and >=900px the dashboard.
  const showNormalView = isWideScreen === null || (uiMode !== "modern" && !isWideScreen);
  const showModernView = isWideScreen === null || uiMode === "modern" || isWideScreen;
  const loadModernView = isWideScreen !== null && showModernView;

  return (
    <Box sx={{ width: "100%", overflowX: "hidden", minHeight: "100vh", bgcolor: "#FFFFFF" }}>
      {/* 1. Mobile Normal UI (2-column quick grid) */}
      {showNormalView && (
      <Box className="home-normal-view" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 2, sm: 4 }, bgcolor: "#FFFFFF" }}>
        <HomeNormalView
          todayLottery={todayLottery}
          todayISTDate={todayISTDate}
          todayDrawResult={todayDrawResult}
          allDraws={allDraws}
          totalDraws={drawsTotal}
          hasMoreDraws={hasMoreDraws}
          onLoadMoreDraws={loadMoreDraws}
          isLoading={isLoading}
          isTodayBumper={isTodayBumper}
          isAfter3PM={isAfter3PM}
          todayDrawStatus={todayDrawStatus}
        />
      </Box>
      )}

      {/* 2. Modern Dashboard View (Updated New Desktop Design) */}
      {showModernView && (
      <Box className="home-modern-view">
        {!loadModernView ? (
          <HomeDesktopSkeleton />
        ) : (
        <HomeDesktopModernView
          todayLottery={todayLottery}
          lotteriesList={lotteriesList}
          bumperLotteriesList={bumperLotteriesList}
          todayDayName={todayDayName}
          isTodayBumper={isTodayBumper}
          todayBumperInfo={todayBumperInfo}
          todayDrawResult={todayDrawResult}
          todayPostponement={todayPostponement}
          todayDrawStatus={todayDrawStatus}
          allDraws={allDraws}
          recentDrawsMap={recentDrawsMap}
          latestPreviousDraw={latestPreviousDraw}
          isLoading={isLoading}
          isAfter3PM={isAfter3PM}
          socketStatus={socketStatus}
          countdown={countdown}
          todayISTDate={todayISTDate}
          yesterdayISTDate={yesterdayISTDate}
          onSearchSubmit={onSearchSubmit}
          isSearching={isSearching}
          register={register}
          handleSubmit={handleSubmit}
          setValue={setValue}
          errors={errors}
          heroSlideIndex={heroSlideIndex}
          setHeroSlideIndex={setHeroSlideIndex}
        />
        )}
      </Box>
      )}

      {/* First home ad: after the results & recent draws (on phones the page is very long, so
          the ads below the info section alone were rarely seen); extra gap from "Load more". */}
      <Box sx={{ px: { xs: 2, sm: 3, md: 4, lg: 5, xl: 6 }, maxWidth: 1200, mx: "auto" }}>
        <DisplayAd variant="afterResults" sx={{ mt: { xs: 6, md: 7 }, mb: 0 }} />
      </Box>

      {/* ========================================================================= */}
      {/* SEO & Comprehensive Information Section (Modern Clean Layout)               */}
      {/* ========================================================================= */}
      <Box sx={{ width: "100%", px: { xs: 2, sm: 3, md: 4, lg: 5, xl: 6 }, pt: 0, pb: 8, bgcolor: "#FFFFFF" }}>
        <Box sx={{ mt: "50px", mb: 4 }}>
          {/* Section Header: Title & Badges */}
          <Box sx={{ mb: { xs: 3.5, md: 4.5 }, textAlign: { xs: "left", md: "center" } }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                maxWidth: "100%",
                bgcolor: "rgba(11, 60, 93, 0.06)",
                border: "1px solid rgba(11, 60, 93, 0.15)",
                px: 2,
                py: 0.7,
                borderRadius: "30px",
                mb: 2,
              }}
            >
              <AutoAwesomeIcon sx={{ fontSize: 16, color: "#0B3C5D", flexShrink: 0 }} />
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: "0.78rem",
                  color: "#0B3C5D",
                  // Uppercase and tracking only for Latin script (they break Indic glyphs).
                  letterSpacing: isEnglish ? "0.06em" : 0,
                  textTransform: isEnglish ? "uppercase" : "none",
                }}
              >
                {t("infoBadge")}
              </Typography>
            </Box>

            <Typography
              variant="h3"
              component="h2"
              sx={{
                fontWeight: 900,
                color: "#0A2540",
                fontSize: { xs: "1.6rem", sm: "2.1rem", md: "2.55rem" },
                letterSpacing: isEnglish ? "-0.03em" : 0,
                lineHeight: 1.25,
                mb: 1.5,
              }}
            >
              {t("infoTitle")}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#475569",
                fontSize: { xs: "0.95rem", sm: "1.05rem" },
                maxWidth: 820,
                mx: { xs: 0, md: "auto" },
                lineHeight: 1.65,
              }}
            >
              {t("infoIntro")}
            </Typography>
          </Box>

          {/* 1. Quick Facts Bento Grid (6 Interactive Cards) */}
          <Box
            sx={{
              p: { xs: 2, sm: 3 },
              bgcolor: "#F8FAFC",
              borderRadius: "22px",
              border: "1px solid #E2E8F0",
              mb: 5,
              boxShadow: "0 6px 20px rgba(11, 60, 93, 0.03)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5, mb: 2.5, px: 0.5 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, minWidth: 0 }}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    borderRadius: "10px",
                    bgcolor: "#0B3C5D",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFFFF",
                  }}
                >
                  <InfoOutlinedIcon sx={{ fontSize: 20 }} />
                </Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    color: "#0A2540",
                    fontSize: { xs: "1.02rem", sm: "1.15rem" },
                    letterSpacing: isEnglish ? "-0.01em" : 0,
                  }}
                >
                  {t("factsTitle")}
                </Typography>
              </Box>

              <Chip
                label={t("factsUpdated")}
                size="small"
                sx={{
                  bgcolor: "#DCFCE7",
                  color: "#15803D",
                  fontWeight: 800,
                  fontSize: "0.72rem",
                  borderRadius: "20px",
                  border: "1px solid #86EFAC",
                }}
              />
            </Box>

            <Grid container spacing={2}>
              {quickFacts.map((fact) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={fact.label}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.2,
                      borderRadius: "16px",
                      bgcolor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      gap: 0.8,
                      transition: "all 0.22s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 10px 25px rgba(11, 60, 93, 0.08)",
                        borderColor: "#93C5FD",
                      },
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          flexShrink: 0,
                          borderRadius: "10px",
                          bgcolor: fact.iconBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {fact.icon}
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 800,
                            color: "#64748B",
                            textTransform: "uppercase",
                            letterSpacing: "0.04em",
                            fontSize: "0.7rem",
                            display: "block",
                          }}
                        >
                          {fact.label}
                        </Typography>
                        <Typography
                          variant="subtitle2"
                          sx={{
                            fontWeight: 800,
                            color: "#0F172A",
                            fontSize: "0.92rem",
                            lineHeight: isEnglish ? 1.2 : 1.45,
                          }}
                        >
                          {fact.value}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#475569",
                        fontSize: "0.82rem",
                        lineHeight: 1.45,
                        mt: 0.3,
                      }}
                    >
                      {fact.desc}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* 2. Weekly Schedule & Results Infographic Chart, with ads in the empty space beside it on
              laptops / desktops (≥1200 px; phones and tablets get only the poster) */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(250px, 1fr) minmax(0, 860px) minmax(250px, 1fr)" },
              columnGap: 3,
              alignItems: "center",
              mb: 5,
            }}
          >
          <DisplayAd variant="square" framed desktopOnly sx={{ my: 0 }} />
          <Box
            sx={{
              width: "100%",
              maxWidth: 860,
              mx: "auto",
              borderRadius: "20px",
              overflow: "hidden",
              border: "1px solid #E2E8F0",
              bgcolor: "#F8FAFC",
              p: { xs: 1.5, sm: 2.5 },
              boxShadow: "0 8px 30px rgba(0, 0, 0, 0.04)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1, mb: 1.5, px: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
                <CalendarMonthIcon sx={{ color: "#0B3C5D", fontSize: 20, flexShrink: 0 }} />
                <Typography sx={{ fontWeight: 800, color: "#0B3C5D", fontSize: "0.88rem" }}>
                  {t("posterTitle")}
                </Typography>
              </Box>
              <Chip
                label={t("posterChip")}
                size="small"
                sx={{ bgcolor: "#EFF6FF", color: "#1D4ED8", fontWeight: 700, fontSize: "0.7rem" }}
              />
            </Box>

            <Box
              component="img"
              src="/kerala-lottery-weekly-draw-schedule.jpg"
              alt={t("posterAlt", { names: weeklySchedule.map(({ name }) => name).join(", ") })}
              loading="lazy"
              sx={{
                width: "100%",
                height: "auto",
                maxHeight: 560,
                objectFit: "contain",
                borderRadius: "14px",
                bgcolor: "#FFFFFF",
              }}
            />
          </Box>
          <DisplayAd variant="square" framed desktopOnly sx={{ my: 0 }} />
          </Box>

          {/* 3. Welcome & Streaming Details + Verified Bookmark Callout */}
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="body1"
              sx={{
                color: "#334155",
                mb: 2,
                lineHeight: 1.8,
                fontSize: { xs: "0.98rem", sm: "1.05rem" },
              }}
            >
              {renderRich(t("welcome"), { values: { brand: <strong>{tc("siteName")}</strong> } })}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#334155",
                mb: 3,
                lineHeight: 1.8,
                fontSize: { xs: "0.98rem", sm: "1.05rem" },
              }}
            >
              {renderRich(t("streaming"), { values: {
                liveTime: <strong>{istTime("2:55")}</strong>,
                pdfTime: <strong>{istTime("4:00")}</strong>,
              } })}
            </Typography>

            {/* Bookmark & Verified Domain Callout Card */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.2, sm: 2.8 },
                borderRadius: "18px",
                background: "linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%)",
                border: "1.5px solid #A7F3D0",
                boxShadow: "0 6px 22px rgba(16, 185, 129, 0.08)",
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: "12px",
                  bgcolor: "#059669",
                  display: { xs: "none", sm: "flex" },
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  flexShrink: 0,
                }}
              >
                <BookmarkBorderIcon sx={{ fontSize: 24 }} />
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle2" sx={{ color: "#065F46", fontWeight: 800, fontSize: "0.95rem", mb: 0.3 }}>
                  {t("bookmarkTitle")}
                </Typography>
                <Typography variant="body2" sx={{ color: "#166534", lineHeight: 1.6, fontWeight: 500, fontSize: "0.88rem", overflowWrap: "anywhere" }}>
                  {renderRich(t("bookmarkText"), { values: {
                    url: (
                      <Link href={homeUrl} style={{ color: "#047857", fontWeight: 800, textDecoration: "underline" }}>
                        {homeUrl}
                      </Link>
                    ),
                  } })}
                </Typography>
              </Box>
            </Paper>
          </Box>

          {/* 4. Official Weekly Draw Schedule & Prizes (Modern Glass Table) */}
          <Box sx={sectionSx}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5, mb: 2 }}>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="h5" component="h3" sx={sectionTitleSx}>
                  {t("weeklyTitle")}
                </Typography>
                <Typography variant="body2" sx={{ color: "#64748B", mt: 0.5 }}>
                  {t("weeklySubtitle")}
                </Typography>
              </Box>
              <Chip
                icon={<MilitaryTechIcon sx={{ color: "#D97706 !important" }} />}
                label={t("weeklyChip")}
                sx={{ bgcolor: "#FEF3C7", color: "#92400E", fontWeight: 800, border: "1px solid #FDE68A", maxWidth: "100%" }}
              />
            </Box>

            <WeeklyScheduleTable />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.2,
                p: 1.8,
                borderRadius: "12px",
                bgcolor: "#F8FAFC",
                border: "1px solid #E2E8F0",
              }}
            >
              <InfoOutlinedIcon sx={{ color: "#64748B", fontSize: 20, flexShrink: 0 }} />
              <Typography variant="caption" sx={{ color: "#475569", lineHeight: 1.5, fontSize: "0.8rem" }}>
                <strong>{t("rosterLabel")}</strong> {t("rosterText", { list: rosterList })}
              </Typography>
            </Box>
          </Box>

          {/* 5. Understanding Ticket Prize & Consolation Structure */}
          <Box sx={sectionSx}>
            <Typography variant="h5" component="h3" sx={{ ...sectionTitleSx, mb: 1 }}>
              {t("prizeTitle")}
            </Typography>
            <Typography variant="body1" sx={{ color: "#475569", mb: 3, lineHeight: 1.7 }}>
              {renderRich(t("prizeIntro"), { values: {
                series: <strong>{t("prizeSeries")}</strong>,
                digits: <strong>{t("prizeDigits")}</strong>,
                example: <code>BT 123456</code>,
              } })}
            </Typography>

            <Grid container spacing={2.5}>
              {prizeCards.map((card) => (
                <Grid size={{ xs: 12, md: 6 }} key={card.key}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: "20px",
                      background: card.background,
                      border: `1.5px solid ${card.border}`,
                      boxShadow: `0 6px 20px ${card.shadow}`,
                      height: "100%",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.5 }}>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                          borderRadius: "10px",
                          bgcolor: card.iconBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#FFFFFF",
                        }}
                      >
                        {card.icon}
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: card.titleColor, fontSize: "1.05rem" }}>
                          {card.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: card.subColor, fontWeight: 700 }}>
                          {card.sub}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography variant="body2" sx={{ color: card.textColor, lineHeight: 1.65, mb: 2 }}>
                      {card.desc}
                    </Typography>

                    <Box
                      sx={{
                        display: "inline-flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: 1,
                        maxWidth: "100%",
                        bgcolor: "#FFFFFF",
                        px: 2,
                        py: 0.8,
                        borderRadius: "10px",
                        border: `1px solid ${card.exampleBorder}`,
                      }}
                    >
                      <Typography sx={{ fontFamily: isEnglish ? "monospace" : undefined, fontWeight: 900, color: card.titleColor, fontSize: "0.95rem" }}>
                        {card.example}
                      </Typography>
                      <Chip label={card.chip} size="small" sx={{ bgcolor: card.chipBg, color: card.titleColor, fontWeight: 800 }} />
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* 6. Kerala State Bumper Lotteries (6 Seasonal Editions) */}
          <Box sx={sectionSx}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h5" component="h3" sx={sectionTitleSx}>
                {t("bumperTitle")}
              </Typography>
              <Typography variant="body2" sx={{ color: "#64748B", mt: 0.5 }}>
                {t("bumperSubtitle")}
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {bumperCalendar.map((b, index) => (
                <Fragment key={b.code}>
                {/* In-feed ad as its own row after the first row of 3 bumper cards (desktop) */}
                {index === BUMPER_AD_BEFORE_INDEX && (
                  <Grid size={12}>
                    <DisplayAd variant="inFeed" framed sx={{ my: 0.5 }} />
                  </Grid>
                )}
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: "18px",
                      bgcolor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "all 0.22s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 10px 25px rgba(11, 60, 93, 0.08)",
                        borderColor: b.color,
                      },
                    }}
                  >
                    <Box>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1, mb: 1 }}>
                        <Chip
                          label={
                            b.announcedDate
                              ? `🗓️ ${t("bumperDrawOn", { date: b.announcedLabel })}`
                              : `${b.emoji} ${t("bumperMonthDraw", { month: b.month })}`
                          }
                          size="small"
                          sx={{
                            fontWeight: 800,
                            bgcolor: b.bg,
                            color: b.color,
                            fontSize: "0.72rem",
                            borderRadius: "8px",
                            maxWidth: "100%",
                          }}
                        />
                        <Typography sx={{ fontWeight: 900, color: "#15803D", fontSize: "0.95rem" }}>
                          {b.jackpot}
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#0A2540", mt: 0.5, lineHeight: 1.3 }}>
                        <Link href={b.href} style={{ color: "#0A2540", textDecoration: "none" }}>
                          {b.name}
                        </Link>
                      </Typography>
                    </Box>

                    <Button
                      component={Link}
                      href={b.href}
                      size="small"
                      endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
                      sx={{
                        mt: 1,
                        textTransform: "none",
                        fontWeight: 700,
                        color: "#0B3C5D",
                        p: 0,
                        minHeight: MIN_TAP_SIZE,
                        justifyContent: "flex-start",
                        textAlign: "left",
                        "&:hover": { bgcolor: "transparent", color: "#2563EB" },
                      }}
                    >
                      {b.announcedDate ? t("bumperViewDraw", { date: b.announcedLabel }) : t("bumperViewDetails")}
                    </Button>
                  </Paper>
                </Grid>
                </Fragment>
              ))}
            </Grid>
          </Box>

          {/* 7. Safety & Anti-Fraud Advisory */}
          <Box
            sx={{
              mb: 5,
              p: { xs: 2.5, sm: 3.5 },
              borderRadius: "22px",
              bgcolor: "#FFFBEB",
              border: "1.5px solid #FCD34D",
              boxShadow: "0 8px 25px rgba(217, 119, 6, 0.06)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 2 }}>
              <SecurityIcon sx={{ color: "#D97706", fontSize: 28, flexShrink: 0 }} />
              <Typography
                variant="h6"
                component="h3"
                sx={{
                  fontWeight: 900,
                  color: "#92400E",
                  fontSize: { xs: "1.1rem", sm: "1.25rem" },
                  letterSpacing: isEnglish ? "-0.01em" : 0,
                }}
              >
                {t("fraudTitle")}
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {fraudCards.map((card) => (
                <Grid size={{ xs: 12, md: 4 }} key={card.title}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.2,
                      borderRadius: "14px",
                      bgcolor: "#FFFFFF",
                      border: "1px solid #FDE68A",
                      height: "100%",
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: card.color, mb: 0.6, display: "flex", alignItems: "center", gap: 0.8 }}>
                      <span aria-hidden="true">{card.emoji}</span> {card.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#78350F", lineHeight: 1.6, fontSize: "0.86rem" }}>
                      {card.text}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* 8. How to Claim Your Prize Money (Tiered Roadmap) */}
          <Box sx={sectionSx}>
            <Typography variant="h5" component="h3" sx={{ ...sectionTitleSx, mb: 1 }}>
              {t("claimTitle")}
            </Typography>
            <Typography variant="body1" sx={{ color: "#475569", mb: 3, lineHeight: 1.7 }}>
              {renderRich(t("claimIntro"), { values: { days: <strong>{t("claimDays")}</strong> } })}
            </Typography>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              {claimTiers.map((c) => (
                <Grid size={{ xs: 12, md: 4 }} key={c.tier}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: "16px",
                      bgcolor: "#F8FAFC",
                      border: "1px solid #E2E8F0",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.2 }}>
                        {c.icon}
                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0A2540", fontSize: "0.95rem" }}>
                          {c.tier}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.5, fontSize: "0.85rem", mb: 1.5 }}>
                        {c.desc}
                      </Typography>
                    </Box>
                    <Chip label={c.badge} size="small" sx={{ bgcolor: "#FFFFFF", color: "#0F172A", fontWeight: 700, border: "1px solid #CBD5E1", alignSelf: "flex-start", maxWidth: "100%" }} />
                  </Paper>
                </Grid>
              ))}
            </Grid>

            {/* Tax TDS Regulation */}
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: "16px",
                bgcolor: "#FEF2F2",
                border: "1px solid #FECACA",
                mb: 3,
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
              }}
            >
              <GavelIcon sx={{ color: "#DC2626", mt: 0.2, flexShrink: 0 }} />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#991B1B", mb: 0.3 }}>
                  {t("tdsTitle")}
                </Typography>
                <Typography variant="body2" sx={{ color: "#7F1D1D", lineHeight: 1.6, fontSize: "0.88rem" }}>
                  {renderRich(t("tdsText"), { values: { tds: <strong>{t("tdsRate")}</strong> } })}
                </Typography>
              </Box>
            </Paper>

            {/* Required Documents Checklist */}
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#0A2540", mb: 1.5 }}>
              {t("docsTitle")}
            </Typography>
            <Grid container spacing={1.5}>
              {claimDocs.map((doc) => (
                <Grid size={{ xs: 12, sm: 6 }} key={doc}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.2,
                      bgcolor: "#F8FAFC",
                      p: 1.8,
                      borderRadius: "12px",
                      border: "1px solid #E2E8F0",
                      height: "100%",
                    }}
                  >
                    <CheckCircleIcon sx={{ color: "#059669", fontSize: 20, flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ color: "#334155", fontWeight: 600, fontSize: "0.86rem" }}>
                      {doc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* 9. About Kerala State Lottery (History & Welfare Impact) */}
          <Box sx={sectionSx}>
            <Typography variant="h5" component="h3" sx={{ ...sectionTitleSx, mb: 1 }}>
              {t("aboutTitle")}
            </Typography>
            <Typography variant="body1" sx={{ color: "#475569", lineHeight: 1.8, fontSize: "0.95rem" }}>
              {renderRich(t("aboutText"), { values: { person: <strong>{t("aboutPerson")}</strong> } })}
            </Typography>
          </Box>

          {/* 9b. Latest News & Guides */}
          <HomeLatestArticles />

          {/* 10. Frequently Asked Questions (Collapsible Modern Accordions) */}
          <Box sx={{ pt: 3, borderTop: "1px solid #F1F5F9" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 2.5 }}>
              <HelpIcon sx={{ color: "#0B3C5D", fontSize: 26, flexShrink: 0 }} />
              <Typography variant="h5" component="h3" sx={sectionTitleSx}>
                {t("faqTitle")}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {faqs.map((faq, idx) => (
                <Accordion
                  key={faq.q}
                  elevation={0}
                  sx={{
                    border: "1px solid #E2E8F0",
                    borderRadius: "16px !important",
                    overflow: "hidden",
                    transition: "all 0.2s ease",
                    boxShadow: "0 2px 8px rgba(11, 60, 93, 0.02)",
                    "&:before": { display: "none" },
                    "&.Mui-expanded": {
                      borderColor: "#93C5FD",
                      boxShadow: "0 6px 20px rgba(11, 60, 93, 0.06)",
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: "#0B3C5D" }} />}
                    sx={{
                      bgcolor: "#F8FAFC",
                      px: { xs: 2, sm: 3 },
                      py: 1,
                      "&.Mui-expanded": { bgcolor: "#EFF6FF" },
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.8, minWidth: 0 }}>
                      <Chip
                        label={String(idx + 1).padStart(2, "0")}
                        size="small"
                        sx={{
                          fontWeight: 900,
                          bgcolor: "#FFFFFF",
                          color: "#0B3C5D",
                          border: "1px solid #CBD5E1",
                          fontSize: "0.72rem",
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        sx={{
                          fontWeight: 800,
                          color: "#0F172A",
                          fontSize: { xs: "0.92rem", sm: "1.02rem" },
                        }}
                      >
                        {faq.q}
                      </Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: { xs: 2.5, sm: 3.5 }, py: 2.5, bgcolor: "#FFFFFF" }}>
                    <Typography
                      sx={{
                        color: "#475569",
                        lineHeight: 1.75,
                        fontSize: { xs: "0.9rem", sm: "0.96rem" },
                        overflowWrap: "anywhere",
                      }}
                    >
                      {faq.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Box>
        </Box>

      {/* Ticket Search Result Dialog */}
      <Dialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: { sx: { borderRadius: "16px", m: { xs: 2, sm: 3 } } },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 800,
            color: "#0B3C5D",
            display: "flex",
            alignItems: "center",
            gap: 1,
            fontSize: { xs: "1.1rem", sm: "1.25rem" },
          }}
        >
          <CelebrationIcon sx={{ color: "#FFC107", flexShrink: 0 }} />
          <Box component="span" sx={{ minWidth: 0, overflowWrap: "anywhere" }}>
            {t("dialogTitle", { draw: searchedDrawLabel, query: searchedQuery })}
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {searchResults && searchResults.length > 0 ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Alert
                severity="success"
                sx={{ fontWeight: 700, borderRadius: "12px" }}
              >
                {t("dialogFound", { draw: foundDrawName })}
              </Alert>

              {searchResults.map((match) => (
                <Paper
                  key={`${match.draw_date}-${match.lottery_code}-${match.prize_tier}-${match.ticket_matched}`}
                  variant="outlined"
                  sx={{
                    p: 2.5,
                    borderRadius: "12px",
                    bgcolor: "#F9FAFB",
                    border: "1px solid #BFDBFE",
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 800, color: "#0B3C5D" }}
                  >
                    {prizeTierLabel(match.prize_tier)}{" "}
                    {match.prize_amount ? `(${match.prize_amount})` : ""}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#374151", mt: 0.5 }}
                  >
                    <strong>{tc("draw")}:</strong>{" "}
                    {t("matchDrawLine", {
                      name: lotteryName(match.lottery_code, match.draw_name),
                      code: match.draw_code,
                      date: isEnglish ? match.draw_date : formatIsoDate(locale, match.draw_date),
                    })}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#374151", mt: 0.5 }}
                  >
                    <strong>{t("matchTicketLabel")}</strong>{" "}
                    <Chip
                      label={match.ticket_matched}
                      size="small"
                      color="primary"
                      sx={{
                        fontWeight: 700,
                        fontFamily: "monospace",
                        borderRadius: "8px",
                      }}
                    />
                  </Typography>

                  <Button
                    component={Link}
                    href={getLotteryUrl(match.lottery_code, match.draw_date)}
                    size="small"
                    sx={{ mt: 1.5, fontWeight: 700, color: "#0B3C5D", textAlign: "left" }}
                  >
                    {t("viewBreakdown")}
                  </Button>
                </Paper>
              ))}
            </Box>
          ) : (
            <Box sx={{ py: 3, textAlign: "center" }}>
              <Typography variant="h6" sx={{ color: "#4B5563", mb: 1 }}>
                {t("noMatchTitle", { draw: searchedDrawLabel })}
              </Typography>
              <Typography variant="body2" sx={{ color: "#6B7280" }}>
                {t("noMatchText", { query: searchedQuery, draw: noMatchDrawLabel })}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setOpenModal(false)}
            variant="contained"
            sx={{ bgcolor: "#0B3C5D", borderRadius: "8px" }}
          >
            {tc("close")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* AI Daily WhatsApp Status & Telegram Digest Modal */}
      <AiSocialDigestModal
        open={digestModalOpen}
        onClose={() => setDigestModalOpen(false)}
        drawCode={todayDrawResult?.draw_code}
        drawDate={todayDrawResult?.draw_date}
      />
      </Box>
    </Box>
  );
}
