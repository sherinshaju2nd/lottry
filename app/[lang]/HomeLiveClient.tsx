"use client";
import { DisplayAd } from "@/components/ads/Ads";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { isDashboardShown, useIsWideScreen, useUiMode } from "@/lib/uiMode";
import { NO_AUTO_ADS } from "@/lib/adsConfig";
import Link from "@/components/i18n/LocaleLink";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Alert from "@mui/material/Alert";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import CelebrationIcon from "@mui/icons-material/Celebration";
import {
  WEEKLY_LOTTERIES,
  BUMPER_LOTTERIES,
  StructuredDrawResult,
  PostponedDraw,
  getLotteryUrl,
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
} from "@/lib/drawShared";
import { startGatedChannel } from "@/lib/liveRealtime";
import type { SupabaseClient } from "@supabase/supabase-js";
import { applyDrawStatusChange, pickDrawStatus, type DrawStatusRecord } from "@/lib/drawStatus";
import { fetchDrawStatusesFromApi } from "@/lib/drawsApiClient";
// Loaded only when the digest is opened (keeps it out of the first JS download).
const AiSocialDigestModal = dynamic(() => import("@/components/AiSocialDigestModal"), { ssr: false });
import HomeNormalView from "@/components/HomeNormalView";
import HomeInfoSection from "@/components/HomeInfoSection";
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
import { trackEvent } from "@/lib/analytics";
import { HOME_DRAWS_PAGE_SIZE, deriveHomeDrawState, getISTToday } from "@/lib/homeInitialData";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatIsoDate } from "@/lib/i18n/format";

const errorText = (err: unknown): string => (err instanceof Error ? err.message : String(err));

/** Ticket search form schema. */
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

  /** Lottery name from the database (code as fallback). */
  const lotteryName = (code: string | null | undefined, name: string | null | undefined): string =>
    (name ?? code ?? "");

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
        // Only the dashboard shows the countdown. On phones, setting it every second redrew the whole
        // page once a second and made taps wait.
        if (isDashboardShown()) setCountdown(calculateDrawCountdown(bumper));
      } catch (err: unknown) {
        console.warn("[home] countdown failed:", errorText(err));
        setIsAfter3PM(false);
        setCountdown({ hours: 0, minutes: 0, seconds: 0, isDrawPassed: true });
      }
    };
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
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
    const buildChannel = (client: SupabaseClient) => client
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
      liveRefetchTimers.forEach(clearTimeout);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleWindowFocus);
    };
  }, [drawFreshness]);

  const triggerCelebration = async () => {
    const { default: confetti } = await import("canvas-confetti");
    void confetti({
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
          triggerCelebration().catch((err: unknown) => console.warn("[home] confetti failed:", errorText(err)));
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
  // Text for the search dialog (the info section below the results is components/HomeInfoSection)
  // ---------------------------------------------------------------------------------------------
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
  /** Search API tier ("2nd Prize", "1st Prize Winner"). */
  const prizeTierLabel = (tier: string): string => {
    const key = null;
    return key ? tc(key) : tier;
  };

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
      <Box data-no-auto-ads={NO_AUTO_ADS["data-no-auto-ads"]} className={`home-normal-view ${NO_AUTO_ADS.className}`} sx={{ px: { xs: 2, sm: 3 }, py: { xs: 2, sm: 4 }, bgcolor: "#FFFFFF" }}>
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
        {/* Own Suspense boundary: React hydrates it separately, so the results above respond first */}
        <Suspense>
          <HomeInfoSection bumperLotteries={bumperLotteriesList} todayISTDate={todayISTDate} />
        </Suspense>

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
                      date: match.draw_date,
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
      {digestModalOpen && (
        <AiSocialDigestModal
          open={digestModalOpen}
          onClose={() => setDigestModalOpen(false)}
          drawCode={todayDrawResult?.draw_code}
          drawDate={todayDrawResult?.draw_date}
        />
      )}
      </Box>
    </Box>
  );
}
