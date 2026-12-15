"use client";

import React, { useState, useMemo, useEffect } from "react";
import { renderRich } from "@/components/i18n/RichText";
import { preload } from "react-dom";
import { HERO_BANNER, HERO_OVERLAY } from "@/lib/heroBanner";
import HeroBannerImage from "@/components/HeroBannerImage";
import { DisplayAd, MobileOnlyAd, SidebarAds } from "@/components/ads/Ads";
import { PRIZE_TIER_AD_AFTER } from "@/lib/adsConfig";
import Link from "@/components/i18n/LocaleLink";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Skeleton from "@mui/material/Skeleton";
import Alert from "@mui/material/Alert";
import type { FieldErrors, UseFormHandleSubmit, UseFormRegister, UseFormSetValue } from "react-hook-form";

// Icons
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HistoryIcon from "@mui/icons-material/History";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ArticleIcon from "@mui/icons-material/Article";
import LinkIcon from "@mui/icons-material/Link";
import BadgeIcon from "@mui/icons-material/Badge";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";

import HourglassTopIcon from "@mui/icons-material/HourglassTop";
import BoltIcon from "@mui/icons-material/Bolt";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PersonIcon from "@mui/icons-material/Person";

import {
  StructuredDrawResult,
  getLotteryUrl,
  getLotteryJackpot,
  hasAnyDrawResult,
  PostponedDraw,
} from "@/lib/supabase";
import { LotteryItem } from "@/app/[lang]/HomeLiveClient";
import DrawStatusBadge from "@/components/DrawStatusBadge";
import type { DrawStatus } from "@/lib/drawStatus";
import { formatDrawDateDotted } from "@/lib/drawIndexing";
import { useLocale, useLocalizedRouter, useT } from "@/lib/i18n/client";
import { formatIsoDate, formatIstTime, formatWeekday } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/config";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { localizeAmountUnits } from "@/lib/i18n/format";

type TicketSearchForm = { ticketNumber: string };

interface HomeDesktopModernViewProps {
  todayLottery: LotteryItem;
  /** Admin-set status of today's draw (live / completed), or null when not set. */
  todayDrawStatus?: DrawStatus | null;
  lotteriesList: LotteryItem[];
  bumperLotteriesList: LotteryItem[];
  todayDayName: string;
  isTodayBumper: boolean;
  todayBumperInfo: unknown;
  todayDrawResult: StructuredDrawResult | null;
  todayPostponement: PostponedDraw | null;
  allDraws: StructuredDrawResult[];
  recentDrawsMap: Record<string, StructuredDrawResult>;
  latestPreviousDraw: StructuredDrawResult | null;
  isLoading: boolean;
  isAfter3PM: boolean;
  socketStatus: "connecting" | "connected" | "live_updating";
  countdown: {
    hours: number;
    minutes: number;
    seconds: number;
    isDrawPassed: boolean;
  };
  todayISTDate: string;
  yesterdayISTDate: string;
  onSearchSubmit: (data: { ticketNumber: string }) => void;
  isSearching: boolean;
  register: UseFormRegister<TicketSearchForm>;
  handleSubmit: UseFormHandleSubmit<TicketSearchForm>;
  setValue: UseFormSetValue<TicketSearchForm>;
  errors: FieldErrors<TicketSearchForm>;
  heroSlideIndex: number;
  setHeroSlideIndex: (index: number) => void;
}

/** "Wednesday, 23 September 2026" in the page language. */
const FULL_DATE: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
const SHORT_DATE: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" };

/** A known Sunday (4 Jan 2026): + 0…6 days gives the calendar's weekday headers. */
const WEEK_START_ISO_DAY = 4;

/** "3:00 PM" from the schedule data → the page language's clock ("பிற்பகல் 3:00"); English is kept as is. */
const localizeClock = (locale: Locale, clock: string): string => {
  const match = clock.trim().match(/^(\d{1,2}):(\d{2})\s*([AP])\.?M\.?$/i);
  if (locale === "en" || !match) return clock;
  const [, hourText = "0", minute = "00", meridiem = "A"] = match;
  const hour = (Number(hourText) % 12) + (meridiem.toUpperCase() === "P" ? 12 : 0);
  return formatIstTime(locale, new Date(`2026-01-01T${String(hour).padStart(2, "0")}:${minute}:00+05:30`)) || clock;
};

/** Lets MUI chips wrap long translated labels instead of cutting them with an ellipsis. */
const WRAP_CHIP_SX = {
  height: "auto",
  maxWidth: "100%",
  "& .MuiChip-label": { whiteSpace: "normal", overflowWrap: "anywhere", py: 0.4 },
} as const;

/** Renders a translated sentence with its {placeholders} filled in bold. */
/** Fills {placeholders} with bold values (the draw facts inside a translated sentence). */
const renderBoldValues = (template: string, values: Record<string, string>): React.ReactNode[] =>
  renderRich(template, { values: Object.fromEntries(Object.entries(values).map(([key, value]) => [key, <strong key={key}>{value}</strong>])) });

/** One label / value line of the sidebar's draw details; wraps instead of overflowing. */
const SpecRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      columnGap: 1.5,
      rowGap: 0.25,
    }}
  >
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
      {icon}
      <Typography sx={{ color: "#64748B", fontSize: "0.9rem", fontWeight: 600 }}>{label}</Typography>
    </Box>
    <Typography
      sx={{
        fontWeight: 800,
        fontSize: "0.95rem",
        color: "#0F172A",
        ml: "auto",
        textAlign: "right",
        minWidth: 0,
        overflowWrap: "anywhere",
      }}
    >
      {value}
    </Typography>
  </Box>
);


export default function HomeDesktopModernView({
  todayLottery,
  lotteriesList,
  isTodayBumper,
  todayDrawResult,
  todayPostponement,
  todayDrawStatus = null,
  allDraws,
  recentDrawsMap,
  latestPreviousDraw,
  isLoading,
  isAfter3PM,
  countdown,
  todayISTDate,
  yesterdayISTDate,
  onSearchSubmit,
  isSearching,
  register,
  handleSubmit,
  errors,
  heroSlideIndex,
  setHeroSlideIndex,
}: HomeDesktopModernViewProps) {
  // Preload the responsive hero in <head> (same srcset/sizes as the <img>, so the browser fetches the
  // one file it will use) — on desktop widths only, since phones show the normal view without it.
  preload(HERO_BANNER.src, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: HERO_BANNER.srcSet,
    imageSizes: HERO_BANNER.sizes,
    media: HERO_BANNER.media,
  });
  const router = useLocalizedRouter();
  const locale = useLocale();
  const t = useT("homeViews");
  const tc = useT("common");
  const amountUnits = useMemo(() => ({ crore: tc("crore"), lakh: tc("lakh") }), [tc]);
  const formatFullDate = (dateStr?: string): string => (dateStr ? formatIsoDate(locale, dateStr, FULL_DATE) : "");
  const [selectedCalendarDate, setSelectedCalendarDate] =
    useState<string>(todayISTDate);

  // Calendar View Month State (Full Month Navigation)
  const [calendarViewDate, setCalendarViewDate] = useState<Date>(() => {
    const [year = 0, month = 0] = todayISTDate.split("-").map(Number);
    return year && month ? new Date(year, month - 1, 1) : new Date();
  });

  // The homepage only loads recent draws, so the calendar fetches the viewed month's draws
  // (lightweight, no prize lists) to keep result dots and draw links for older months.
  const calendarMonthKey = `${calendarViewDate.getFullYear()}-${String(calendarViewDate.getMonth() + 1).padStart(2, "0")}`;
  const [monthDrawsCache, setMonthDrawsCache] = useState<Record<string, StructuredDrawResult[]>>({});

  useEffect(() => {
    if (monthDrawsCache[calendarMonthKey]) return;
    const controller = new AbortController();
    const loadMonthDraws = async () => {
      try {
        const res = await fetch(`/api/draws?type=month&month=${calendarMonthKey}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const { results = [] } = (await res.json()) ?? {};
        setMonthDrawsCache((prev) => ({
          ...prev,
          [calendarMonthKey]: Array.isArray(results) ? results : [],
        }));
      } catch (err: unknown) {
        if (controller.signal.aborted) return;
        // Calendar still works from the loaded draws; only older-month dots are missing.
        console.error("[home] calendar month fetch failed:", err instanceof Error ? err.message : String(err));
      }
    };
    loadMonthDraws();
    return () => controller.abort();
  }, [calendarMonthKey, monthDrawsCache]);

  const calendarDraws = useMemo(
    () => [...allDraws, ...(monthDrawsCache[calendarMonthKey] ?? [])],
    [allDraws, monthDrawsCache, calendarMonthKey],
  );

  const isToday = heroSlideIndex === 0;

  // Real today result check (Only true when today's result actually exists in DB)
  const hasTodayResult = useMemo(() => {
    if (!isToday) return true;
    return (
      !!todayDrawResult &&
      todayDrawResult.draw_date === todayISTDate &&
      hasAnyDrawResult(todayDrawResult)
    );
  }, [isToday, todayDrawResult, todayISTDate]);

  const isPostponed = useMemo(() => {
    return isToday && !!todayPostponement;
  }, [isToday, todayPostponement]);

  const isPreDraw = useMemo(() => {
    return (
      isToday &&
      !hasTodayResult &&
      !isAfter3PM &&
      !countdown.isDrawPassed &&
      !isPostponed
    );
  }, [
    isToday,
    hasTodayResult,
    isAfter3PM,
    countdown.isDrawPassed,
    isPostponed,
  ]);

  const isLiveInProgress = useMemo(() => {
    return (
      isToday &&
      !hasTodayResult &&
      (isAfter3PM || countdown.isDrawPassed) &&
      !isPostponed
    );
  }, [
    isToday,
    hasTodayResult,
    isAfter3PM,
    countdown.isDrawPassed,
    isPostponed,
  ]);

  // Active draw data: for Today only use real todayDrawResult, for Previous use latestPreviousDraw / allDraws[0]
  const activeDraw = useMemo<StructuredDrawResult | null>(() => {
    if (isToday) {
      if (hasTodayResult && todayDrawResult) return todayDrawResult;
      return null;
    } else {
      if (latestPreviousDraw) return latestPreviousDraw;
      return allDraws[0] || null;
    }
  }, [isToday, hasTodayResult, todayDrawResult, latestPreviousDraw, allDraws]);

  const currentLotteryName = useMemo(() => {
    if (isToday) return todayLottery.name;
    return (
      activeDraw?.draw_name ||
      latestPreviousDraw?.draw_name ||
      todayLottery.name
    );
  }, [isToday, todayLottery, activeDraw, latestPreviousDraw]);

  const currentLotteryCode = useMemo(() => {
    if (isToday) return todayLottery.code;
    return (
      activeDraw?.lottery_code ||
      activeDraw?.draw_code?.split("-")[0] ||
      todayLottery.code
    );
  }, [isToday, todayLottery, activeDraw]);

  const displayLotteryName = getLotteryName(locale, currentLotteryCode, currentLotteryName);

  const currentDrawNumber = useMemo(() => {
    if (activeDraw?.draw_code) {
      return activeDraw.draw_code;
    }
    if (isToday && todayDrawResult?.draw_code) {
      return todayDrawResult.draw_code;
    }
    return `${currentLotteryCode}`;
  }, [activeDraw, isToday, todayDrawResult, currentLotteryCode]);

  const currentDrawDate = useMemo(() => {
    if (isToday) return todayISTDate;
    return activeDraw?.draw_date || yesterdayISTDate;
  }, [isToday, todayISTDate, activeDraw, yesterdayISTDate]);

  const currentDrawTime = useMemo(() => {
    const fallback = isTodayBumper && isToday ? "2:00 PM" : "3:00 PM";
    return localizeClock(locale, todayLottery.drawTime || fallback);
  }, [isTodayBumper, isToday, todayLottery, locale]);

  const currentJackpotAmount = useMemo(() => {
    if (isToday) {
      return todayLottery.jackpot || "₹1 Crore";
    }
    return (
      getLotteryJackpot(currentLotteryCode) ||
      todayLottery.jackpot ||
      "₹1 Crore"
    );
  }, [isToday, todayLottery, currentLotteryCode]);

  const jackpotLabel = localizeAmountUnits(locale, currentJackpotAmount, amountUnits);

  const currentJackpotInWords = useMemo(() => {
    if (currentJackpotAmount.includes("25")) return t("jackpotWords25Cr");
    if (currentJackpotAmount.includes("20")) return t("jackpotWords20Cr");
    if (currentJackpotAmount.includes("12")) return t("jackpotWords12Cr");
    if (currentJackpotAmount.includes("10")) return t("jackpotWords10Cr");
    if (currentJackpotAmount.includes("80")) return t("jackpotWords80L");
    if (currentJackpotAmount.includes("75")) return t("jackpotWords75L");
    if (currentJackpotAmount.includes("70")) return t("jackpotWords70L");
    return t("jackpotWords1Cr");
  }, [currentJackpotAmount, t]);

  // Bumper results come out at 2:10 PM, weekly ones at 3:10 PM.
  const resultTime = localizeClock(locale, isTodayBumper ? "2:10 PM" : "3:10 PM");

  const firstPrizeTicket = useMemo(() => {
    if (
      activeDraw?.first?.ticket &&
      activeDraw.first.ticket.trim().length > 3
    ) {
      return activeDraw.first.ticket.trim();
    }
    return "";
  }, [activeDraw]);

  const hasFirstPrize = useMemo(() => {
    return !!(
      firstPrizeTicket &&
      firstPrizeTicket.toLowerCase() !== "pending" &&
      firstPrizeTicket.toLowerCase() !== "n/a"
    );
  }, [firstPrizeTicket]);

  const firstPrizeLocation = activeDraw?.first?.location;
  const firstPrizeAgent = activeDraw?.first?.agent;

  // Real consolation prizes from activeDraw ONLY
  const consolationPrizesList = useMemo(() => {
    if (
      activeDraw?.prizes?.consolation &&
      Array.isArray(activeDraw.prizes.consolation) &&
      activeDraw.prizes.consolation.length > 0
    ) {
      return activeDraw.prizes.consolation;
    }
    return [];
  }, [activeDraw]);

  // Dynamic Consolation Prize amount directly from active draw prizes amounts API
  const consolationAmount = useMemo(() => {
    const raw = activeDraw?.prizes?.amounts?.["consolation"];
    if (raw && typeof raw === "string" && raw.trim().length > 0) {
      let formatted = raw.trim();
      if (!formatted.startsWith("₹")) {
        formatted = `₹${formatted}`;
      }
      if (
        !formatted.endsWith("/-") &&
        !formatted.includes("Lakh") &&
        !formatted.includes("Crore")
      ) {
        formatted = `${formatted}/-`;
      }
      return formatted;
    }
    return isTodayBumper ? "₹5,00,000/-" : "₹8,000/-";
  }, [activeDraw, isTodayBumper]);

  // Real prize tiers from activeDraw ONLY (NO hardcoded fake numbers)
  const allPrizeTiersList = useMemo(() => {
    if (!activeDraw || !activeDraw.prizes) return [];

    const defaultAmounts: Record<string, string> = {
      "2nd": "₹10,00,000/-",
      "3rd": "₹1,00,000/-",
      "4th": "₹5,000/-",
      "5th": "₹1,00,00/-",
      "6th": "₹500/-",
      "7th": "₹200/-",
      "8th": "₹100/-",
      "9th": "₹50/-",
    };

    const tierConfigs = [
      {
        key: "2nd",
        label: tc("prize2nd"),
        dotBg: "#D97706",
        badgeBg: "#FEF3C7",
        badgeColor: "#B45309",
      },
      {
        key: "3rd",
        label: tc("prize3rd"),
        dotBg: "#0B3C5D",
        badgeBg: "#EFF6FF",
        badgeColor: "#1D4ED8",
      },
      {
        key: "4th",
        label: tc("prize4th"),
        dotBg: "#2563EB",
        badgeBg: "#EFF6FF",
        badgeColor: "#1D4ED8",
      },
      {
        key: "5th",
        label: tc("prize5th"),
        dotBg: "#059669",
        badgeBg: "#ECFDF5",
        badgeColor: "#047857",
      },
      {
        key: "6th",
        label: tc("prize6th"),
        dotBg: "#0284C7",
        badgeBg: "#E0F2FE",
        badgeColor: "#0369A1",
      },
      {
        key: "7th",
        label: tc("prize7th"),
        dotBg: "#7C3AED",
        badgeBg: "#F5F3FF",
        badgeColor: "#6D28D9",
      },
      {
        key: "8th",
        label: tc("prize8th"),
        dotBg: "#475569",
        badgeBg: "#F1F5F9",
        badgeColor: "#334155",
      },
      {
        key: "9th",
        label: tc("prize9th"),
        dotBg: "#64748B",
        badgeBg: "#F1F5F9",
        badgeColor: "#334155",
      },
    ];

    return tierConfigs
      .map((tier) => {
        const numbers: unknown = (activeDraw.prizes as Record<string, unknown> | undefined)?.[tier.key];
        if (!numbers || !Array.isArray(numbers) || numbers.length === 0) {
          return null;
        }
        const amount = localizeAmountUnits(
          locale, activeDraw.prizes?.amounts?.[tier.key] || defaultAmounts[tier.key] || "",
          amountUnits,
        );
        return {
          ...tier,
          numbers,
          amount,
        };
      })
      .filter(Boolean) as Array<{
      key: string;
      label: string;
      dotBg: string;
      badgeBg: string;
      badgeColor: string;
      numbers: string[];
      amount: string;
    }>;
  }, [activeDraw, tc, amountUnits, locale]);

  // Set of dates that have an actual lottery result
  const availableResultDatesSet = useMemo(() => {
    const set = new Set<string>();
    calendarDraws.forEach((d) => {
      if (d.draw_date && hasAnyDrawResult(d)) {
        set.add(d.draw_date);
      }
    });
    Object.entries(recentDrawsMap).forEach(([dateKey, draw]) => {
      if (dateKey && hasAnyDrawResult(draw)) {
        set.add(dateKey);
      }
    });
    if (todayDrawResult && hasAnyDrawResult(todayDrawResult)) {
      set.add(todayISTDate);
    }
    if (yesterdayISTDate) {
      set.add(yesterdayISTDate);
    }
    return set;
  }, [
    calendarDraws,
    recentDrawsMap,
    todayDrawResult,
    todayISTDate,
    yesterdayISTDate,
  ]);

  // Full Month Calendar Generation
  const currentMonthYearHeader = formatIsoDate(locale, `${calendarMonthKey}-01`, {
    month: "long",
    year: "numeric",
  });

  // Malayalam and Tamil short weekdays are wide; their one-letter forms fit the 7-column grid.
  const weekdayHeaders = useMemo(() => {
    const style = locale === "ml" || locale === "ta" ? "narrow" : "short";
    return Array.from({ length: 7 }, (_, idx) =>
      formatIsoDate(locale, `2026-01-${String(WEEK_START_ISO_DAY + idx).padStart(2, "0")}`, { weekday: style }),
    );
  }, [locale]);

  const fullMonthGridDays = useMemo(() => {
    const year = calendarViewDate.getFullYear();
    const month = calendarViewDate.getMonth();

    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const days: Array<{
      dateStr: string;
      dayNum: number;
      isCurrentMonth: boolean;
      isToday: boolean;
      isYesterday: boolean;
      isSelected: boolean;
      hasResult: boolean;
    }> = [];

    // Previous month padding
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const prevDayNum = prevMonthDays - i;
      const prevDate = new Date(year, month - 1, prevDayNum);
      const yyyy = prevDate.getFullYear();
      const mm = String(prevDate.getMonth() + 1).padStart(2, "0");
      const dd = String(prevDayNum).padStart(2, "0");
      const dateStr = `${yyyy}-${mm}-${dd}`;

      days.push({
        dateStr,
        dayNum: prevDayNum,
        isCurrentMonth: false,
        isToday: dateStr === todayISTDate,
        isYesterday: dateStr === yesterdayISTDate,
        isSelected: dateStr === selectedCalendarDate,
        hasResult: false,
      });
    }

    // Current month days
    for (let d = 1; d <= totalDaysInMonth; d++) {
      const yyyy = year;
      const mm = String(month + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      const dateStr = `${yyyy}-${mm}-${dd}`;
      const hasResult = availableResultDatesSet.has(dateStr);

      days.push({
        dateStr,
        dayNum: d,
        isCurrentMonth: true,
        isToday: dateStr === todayISTDate,
        isYesterday: dateStr === yesterdayISTDate,
        isSelected: dateStr === selectedCalendarDate,
        hasResult,
      });
    }

    // Next month padding
    const remaining = (7 - (days.length % 7)) % 7;
    for (let nextDay = 1; nextDay <= remaining; nextDay++) {
      const nextDate = new Date(year, month + 1, nextDay);
      const yyyy = nextDate.getFullYear();
      const mm = String(nextDate.getMonth() + 1).padStart(2, "0");
      const dd = String(nextDay).padStart(2, "0");
      const dateStr = `${yyyy}-${mm}-${dd}`;

      days.push({
        dateStr,
        dayNum: nextDay,
        isCurrentMonth: false,
        isToday: dateStr === todayISTDate,
        isYesterday: dateStr === yesterdayISTDate,
        isSelected: dateStr === selectedCalendarDate,
        hasResult: false,
      });
    }

    return days;
  }, [
    calendarViewDate,
    todayISTDate,
    yesterdayISTDate,
    selectedCalendarDate,
    availableResultDatesSet,
  ]);

  const handleCalendarDateClick = (dateStr: string) => {
    setSelectedCalendarDate(dateStr);
    if (dateStr === todayISTDate) {
      setHeroSlideIndex(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (dateStr === yesterdayISTDate) {
      setHeroSlideIndex(1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const existingDraw =
        calendarDraws.find((d) => d.draw_date === dateStr) ||
        recentDrawsMap[dateStr];
      if (existingDraw?.lottery_code) {
        router.push(getLotteryUrl(existingDraw.lottery_code, dateStr));
      } else {
        // Schedule days in the data are English weekday names.
        const dayName = formatWeekday("en", dateStr).toLowerCase();
        const matchingLottery = lotteriesList.find((l) => l.day?.toLowerCase() === dayName);
        router.push(matchingLottery?.code ? getLotteryUrl(matchingLottery.code, dateStr) : `/search?date=${dateStr}`);
      }
    }
  };

  return (
    <Box sx={{ width: "100%", bgcolor: "#FFFFFF", minHeight: "100vh" }}>
      {/* ========================================================================= */}
      {/* 1. FULL-WIDTH HERO BANNER (Edge-to-edge scenic Kerala backwaters)         */}
      {/* ========================================================================= */}
      <Box
        sx={{
          width: "100%",
          height: { xs: "auto", md: "390px" },
          minHeight: "450px",
          position: "relative",
          bgcolor: "#EAF4F1",
          pt: { xs: 3, md: 0 },
          pb: 0,
          overflow: "visible",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            background: HERO_OVERLAY,
            zIndex: 1,
          },
        }}
      >
        {/* Responsive artwork: the browser picks the right width for the screen (see lib/heroBanner). */}
        <HeroBannerImage variant="modern" priority />
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            px: { xs: 2, sm: 3, md: 5, lg: 6, xl: 8 },
          }}
        >
          {/* Right Kerala God's Own Land Vector (Top Right Below Navbar) */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              position: "absolute",
              top: { md: 20, lg: 24 },
              right: { md: 24, lg: 40, xl: 56 },
              flexDirection: "column",
              alignItems: "flex-end",
              zIndex: 5,
              userSelect: "none",
              bgcolor: "rgba(255, 255, 255, 0.88)",
              backdropFilter: "blur(12px)",
              px: 2,
              py: 1,
              borderRadius: "16px",
              border: "1px solid rgba(255, 255, 255, 0.95)",
              boxShadow: "0 4px 20px rgba(11, 60, 93, 0.10)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <svg
                width="40"
                height="40"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 33C16.8 24 20 18 24 13"
                  stroke="#047857"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M19 18C15 16 9 16 6 21"
                  stroke="#059669"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M21 15C18 12 13 10 9 13"
                  stroke="#10B981"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M23 13C21 9 18 6 13 7"
                  stroke="#059669"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M24 13C26 9 29 7 34 8"
                  stroke="#10B981"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M24 15C27 12 32 11 35 15"
                  stroke="#059669"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M22 18C25 17 30 18 32 22"
                  stroke="#047857"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: { md: "1.45rem", lg: "1.7rem" },
                  color: "#0B3C5D",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                {t("keralaBadge")}
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: "0.82rem",
                fontWeight: 700,
                color: "#334155",
                letterSpacing: "0.03em",
                mt: 0.3,
              }}
            >
              {t("godsOwnLand")}
            </Typography>
            <Box
              sx={{
                width: "100%",
                height: "2px",
                bgcolor: "#10B981",
                mt: 0.4,
                borderRadius: "2px",
              }}
            />
          </Box>

          {/* Center Banner Content */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              width: "100%",
              mb: { xs: 1.5, md: 1 },
            }}
          >
            {/* Draw Pill Toggle Switcher */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                bgcolor: "rgba(255, 255, 255, 0.92)",
                backdropFilter: "blur(14px)",
                p: "5px",
                borderRadius: "32px",
                boxShadow: "0 4px 18px rgba(11, 60, 93, 0.12)",
                border: "1px solid rgba(255, 255, 255, 0.98)",
                mb: 1.8,
                gap: 0.5,
              }}
            >
              <Button
                size="small"
                onClick={() => setHeroSlideIndex(0)}
                startIcon={
                  <CalendarMonthIcon
                    sx={{
                      fontSize: "18px !important",
                      color: heroSlideIndex === 0 ? "#FFFFFF" : "#1E3A5F",
                    }}
                  />
                }
                sx={{
                  borderRadius: "26px",
                  px: { xs: 2, sm: 2.8 },
                  py: 0.8,
                  fontSize: "0.88rem",
                  fontWeight: heroSlideIndex === 0 ? 800 : 600,
                  textTransform: "none",
                  background:
                    heroSlideIndex === 0
                      ? "linear-gradient(180deg, #0A3C64 0%, #03213A 100%)"
                      : "transparent",
                  color: heroSlideIndex === 0 ? "#FFFFFF" : "#1E3A5F",
                  boxShadow:
                    heroSlideIndex === 0
                      ? "0 3px 10px rgba(3, 33, 58, 0.35)"
                      : "none",
                  "&:hover": {
                    background:
                      heroSlideIndex === 0
                        ? "linear-gradient(180deg, #083355 0%, #021729 100%)"
                        : "rgba(255, 255, 255, 0.6)",
                  },
                }}
              >
                {t("tabToday")}
              </Button>

              <Button
                size="small"
                onClick={() => setHeroSlideIndex(1)}
                startIcon={
                  <HistoryIcon
                    sx={{
                      fontSize: "19px !important",
                      color: heroSlideIndex === 1 ? "#FFFFFF" : "#1E3A5F",
                    }}
                  />
                }
                sx={{
                  borderRadius: "26px",
                  px: { xs: 2, sm: 2.8 },
                  py: 0.8,
                  fontSize: "0.88rem",
                  fontWeight: heroSlideIndex === 1 ? 800 : 600,
                  textTransform: "none",
                  background:
                    heroSlideIndex === 1
                      ? "linear-gradient(180deg, #0A3C64 0%, #03213A 100%)"
                      : "transparent",
                  color: heroSlideIndex === 1 ? "#FFFFFF" : "#1E3A5F",
                  boxShadow:
                    heroSlideIndex === 1
                      ? "0 3px 10px rgba(3, 33, 58, 0.35)"
                      : "none",
                  "&:hover": {
                    background:
                      heroSlideIndex === 1
                        ? "linear-gradient(180deg, #083355 0%, #021729 100%)"
                        : "rgba(255, 255, 255, 0.6)",
                  },
                }}
              >
                {t("tabYesterday")}
              </Button>
            </Box>

            {/* Main Heading. An <h2> on purpose: both homepage views are in the HTML (CSS shows one),
                and the mobile view (what Google indexes) carries the page's single <h1>. */}
            <Typography
              variant="h2"
              component="h2"
              suppressHydrationWarning
              sx={{
                fontWeight: 900,
                color: "#062238",
                fontSize: {
                  xs: "1.85rem",
                  sm: "2.5rem",
                  md: "2.9rem",
                  lg: "3.2rem",
                },
                letterSpacing: "-0.025em",
                textShadow:
                  "0 2px 14px rgba(255, 255, 255, 0.95), 0 0 24px rgba(255, 255, 255, 0.85)",
                mb: 1,
              }}
            >
              {t(isToday ? "heroTitleToday" : "heroTitleYesterday", {
                date: formatDrawDateDotted(
                  (isToday ? todayISTDate : activeDraw?.draw_date) || todayISTDate,
                ).replace(/\./g, "-"),
              })}
            </Typography>

            {/* Subtitle with dynamic name, code, date & draw time in Frosted Pill */}
            {isLoading ? (
              <Skeleton
                variant="rounded"
                width={360}
                height={28}
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.6)",
                  borderRadius: "20px",
                  mb: 1.2,
                }}
              />
            ) : (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "rgba(255, 255, 255, 0.90)",
                  backdropFilter: "blur(12px)",
                  px: { xs: 2, sm: 2.8 },
                  py: { xs: 0.6, sm: 0.75 },
                  borderRadius: "24px",
                  border: "1px solid rgba(255, 255, 255, 0.95)",
                  boxShadow: "0 3px 14px rgba(11, 60, 93, 0.08)",
                  mb: 1.2,
                  maxWidth: "95%",
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    color: "#0B3C5D",
                    fontSize: { xs: "0.88rem", sm: "1.02rem", md: "1.1rem" },
                    lineHeight: 1.3,
                    textAlign: "center",
                  }}
                >
                  {displayLotteryName}{" "}
                  {currentDrawNumber ? `(${currentDrawNumber})` : ""} •{" "}
                  {formatFullDate(currentDrawDate)} • {currentDrawTime}
                </Typography>
              </Box>
            )}

            {/* Status Pill Badge */}
            {isLoading ? (
              <Skeleton
                variant="rounded"
                width={170}
                height={28}
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.45)",
                  borderRadius: "20px",
                }}
              />
            ) : isPostponed ? (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.8,
                  bgcolor: "#FEF3C7",
                  color: "#92400E",
                  px: 1.8,
                  py: 0.5,
                  borderRadius: "20px",
                  border: "1px solid #FCD34D",
                  boxShadow: "0 2px 6px rgba(217, 119, 6, 0.15)",
                }}
              >
                <WarningAmberIcon sx={{ fontSize: 16, color: "#D97706" }} />
                <Typography sx={{ fontWeight: 800, fontSize: "0.78rem" }}>
                  {t(
                    todayPostponement?.status === "cancelled"
                      ? "drawCancelledOn"
                      : todayPostponement?.status === "no_draw" || todayPostponement?.status === "holiday"
                        ? "noDrawOn"
                        : "drawPostponedOn",
                    { date: formatIsoDate(locale, todayISTDate, SHORT_DATE) },
                  )}
                </Typography>
              </Box>
            ) : isToday && todayDrawStatus ? (
              // Manual status from the admin panel wins over the time-based guess.
              <DrawStatusBadge status={todayDrawStatus} size="md" showMalayalam className="shadow-sm" />
            ) : isPreDraw ? (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.8,
                  bgcolor: "#EFF6FF",
                  color: "#1E40AF",
                  px: 1.8,
                  py: 0.5,
                  borderRadius: "20px",
                  border: "1px solid #BFDBFE",
                  boxShadow: "0 2px 6px rgba(37, 99, 235, 0.12)",
                }}
              >
                <AccessTimeIcon sx={{ fontSize: 16, color: "#2563EB" }} />
                <Typography sx={{ fontWeight: 800, fontSize: "0.78rem" }}>
                  {t("liveDrawTodayAt", { time: currentDrawTime, resultTime })}
                </Typography>
              </Box>
            ) : isLiveInProgress ? (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.8,
                  bgcolor: "#FEF2F2",
                  color: "#991B1B",
                  px: 1.8,
                  py: 0.5,
                  borderRadius: "20px",
                  border: "1px solid #FECACA",
                  boxShadow: "0 2px 6px rgba(220, 38, 38, 0.18)",
                }}
              >
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    bgcolor: "#DC2626",
                    animation: "pulseLive 1.4s infinite",
                    "@keyframes pulseLive": {
                      "0%": { opacity: 1, transform: "scale(1)" },
                      "50%": { opacity: 0.4, transform: "scale(1.25)" },
                      "100%": { opacity: 1, transform: "scale(1)" },
                    },
                  }}
                />
                <Typography sx={{ fontWeight: 800, fontSize: "0.78rem" }}>
                  {t("liveDrawNow")}
                </Typography>
              </Box>
            ) : (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.8,
                  bgcolor: "#D1FAE5",
                  color: "#065F46",
                  px: 1.8,
                  py: 0.5,
                  borderRadius: "20px",
                  border: "1px solid #A7F3D0",
                  boxShadow: "0 2px 6px rgba(16, 185, 129, 0.15)",
                }}
              >
                <CheckCircleIcon sx={{ fontSize: 16, color: "#059669" }} />
                <Typography sx={{ fontWeight: 800, fontSize: "0.78rem" }}>
                  {t(isToday ? "resultUpdated" : "resultConfirmed")}
                </Typography>
              </Box>
            )}
          </Box>

          {/* Floating Ticket Search Bar (Overlaps bottom boundary) */}
          <Paper
            elevation={0}
            component="form"
            onSubmit={handleSubmit(onSearchSubmit)}
            sx={{
              width: "100%",
              maxWidth: { xs: "100%", md: "960px", lg: "1040px" },
              mx: "auto",
              bgcolor: "#FFFFFF",
              borderRadius: "16px",
              p: { xs: 1.5, sm: 2 },
              border: "1px solid rgba(226, 232, 240, 0.95)",
              boxShadow: "0 14px 35px rgba(11, 60, 93, 0.12)",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: "center",
              gap: { xs: 1.5, sm: 2 },
              transform: { xs: "none", sm: "translateY(50%)" },
              mb: { xs: 2, sm: 0 },
              position: "relative",
              zIndex: 10,
            }}
          >
            {/* Left Ticket Icon & Text */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.8,
                minWidth: { xs: "100%", sm: 260 },
                flex: { sm: "0 1 320px" },
                pl: 0.5,
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: "10px",
                  bgcolor: hasTodayResult ? "#0A3C64" : "#94A3B8",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 4px 12px rgba(10, 60, 100, 0.25)",
                }}
              >
                <ConfirmationNumberIcon
                  sx={{ fontSize: 26, transform: "rotate(-10deg)" }}
                />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontWeight: 900,
                    fontSize: "0.96rem",
                    color: "#0F172A",
                    lineHeight: 1.2,
                  }}
                >
                  {t("checkTicketTitle")}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    color: "#64748B",
                    lineHeight: 1.2,
                    mt: 0.3,
                  }}
                >
                  {hasTodayResult
                    ? t("checkTicketHint")
                    : t("checkerActivatesAt", { time: resultTime })}
                </Typography>
              </Box>
            </Box>

            {/* Search Input Box */}
            <Box sx={{ flex: 1, minWidth: 0, width: { xs: "100%", sm: "auto" } }}>
              <TextField
                fullWidth
                disabled={!hasTodayResult || isSearching}
                placeholder={
                  hasTodayResult
                    ? t("ticketPlaceholder", { example: firstPrizeTicket || `${currentLotteryCode} 123456` })
                    : t("ticketPlaceholderDisabled", { time: resultTime })
                }
                {...register("ticketNumber")}
                error={!!errors.ticketNumber}
                helperText={errors.ticketNumber?.message as string}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: "50px",
                    borderRadius: "8px",
                    bgcolor: hasTodayResult ? "#FFFFFF" : "#F8FAFC",
                    fontSize: "0.95rem",
                    color: "#0F172A",
                    fontWeight: 600,
                    "& fieldset": {
                      borderColor: "#E2E8F0",
                      borderWidth: "1.5px",
                    },
                    "&:hover fieldset": {
                      borderColor: hasTodayResult ? "#94A3B8" : "#E2E8F0",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#0A3C64",
                      borderWidth: "2px",
                    },
                  },
                  "& .MuiOutlinedInput-input": {
                    px: 2,
                    "&::placeholder": {
                      color: "#64748B",
                      opacity: 1,
                    },
                  },
                }}
              />
            </Box>

            {/* Check Result Button */}
            <Button
              type="submit"
              variant="contained"
              disabled={!hasTodayResult || isSearching}
              endIcon={
                <ArrowForwardIcon sx={{ fontSize: "20px !important" }} />
              }
              sx={{
                minHeight: "50px",
                width: { xs: "100%", sm: "auto" },
                maxWidth: { sm: 240 },
                flexShrink: 0,
                lineHeight: 1.25,
                bgcolor: hasTodayResult ? "#0A3C64" : "#94A3B8",
                color: "#FFFFFF",
                fontWeight: 800,
                px: { xs: 3, sm: 4 },
                borderRadius: "8px",
                textTransform: "none",
                fontSize: "0.95rem",
                boxShadow: hasTodayResult
                  ? "0 4px 14px rgba(10, 60, 100, 0.25)"
                  : "none",
                "&:hover": {
                  bgcolor: hasTodayResult ? "#062947" : "#94A3B8",
                  boxShadow: hasTodayResult
                    ? "0 6px 18px rgba(10, 60, 100, 0.35)"
                    : "none",
                },
              }}
            >
              {isSearching
                ? t("checking")
                : hasTodayResult
                  ? t("checkResult")
                  : isLiveInProgress
                    ? t("drawingInProgressShort")
                    : t("resultComingSoonShort")}
            </Button>
          </Paper>
        </Box>
      </Box>

      {/* ========================================================================= */}
      {/* 2. MAIN 2-COLUMN GRID SECTION (Left: Winning & Cards, Right: Sidebar)    */}
      {/* ========================================================================= */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "100%",
          bgcolor: "#FFFFFF",
          px: { xs: 2, sm: 3, md: 4, lg: 5, xl: 6 },
          pt: { xs: 3, sm: "52px", md: "56px" },
          pb: 0,
        }}
      >
        <Grid container spacing={3.5} sx={{ mb: 0 }}>
          {/* --------------------------------------------------------------------- */}
          {/* LEFT COLUMN: Winning Numbers Card & Live Draw / Countdown States      */}
          {/* --------------------------------------------------------------------- */}
          <Grid size={{ xs: 12, lg: 8, xl: 8.2 }}>
            {isLoading ? (
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, sm: 3.5, xl: 4 },
                  borderRadius: "20px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
                  mb: 0,
                }}
              >
                {/* Header Skeleton */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1.5,
                    mb: 3,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Skeleton variant="circular" width={42} height={42} />
                    <Box>
                      <Skeleton variant="text" width={190} height={32} />
                      <Skeleton variant="text" width={260} height={20} />
                    </Box>
                  </Box>
                  <Skeleton
                    variant="rounded"
                    width={160}
                    height={32}
                    sx={{ borderRadius: "14px" }}
                  />
                </Box>

                <Skeleton
                  variant="rounded"
                  height={130}
                  sx={{
                    borderRadius: "16px",
                    mb: 3,
                    bgcolor: "#F1F5F9",
                  }}
                />
              </Paper>
            ) : (
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, sm: 3.5, xl: 4 },
                  borderRadius: "20px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
                  mb: 0,
                }}
              >
                {/* Header */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1.5,
                    mb: 2.5,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
                    <EmojiEventsIcon sx={{ color: "#EAB308", fontSize: 36 }} />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 900,
                          color: "#0F172A",
                          fontSize: { xs: "1.3rem", sm: "1.55rem" },
                          lineHeight: 1.2,
                        }}
                      >
                        {hasTodayResult
                          ? tc("winningNumbers")
                          : t("todaysDrawStatus")}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "#64748B", fontWeight: 600, mt: 0.2 }}
                      >
                        {displayLotteryName}{" "}
                        {currentDrawNumber ? `(${currentDrawNumber})` : ""} |{" "}
                        {formatFullDate(currentDrawDate)}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Top-Right Status Badge */}
                  {isPostponed ? (
                    <Chip
                      icon={
                        <WarningAmberIcon
                          sx={{ fontSize: "14px !important", color: "#D97706" }}
                        />
                      }
                      label={t("drawPostponed")}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#FEF3C7",
                        color: "#92400E",
                        border: "1px solid #FCD34D",
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        borderRadius: "14px",
                      }}
                    />
                  ) : isPreDraw ? (
                    <Chip
                      icon={
                        <AccessTimeIcon
                          sx={{ fontSize: "14px !important", color: "#2563EB" }}
                        />
                      }
                      label={t("drawScheduledAt", { time: currentDrawTime })}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#EFF6FF",
                        color: "#1D4ED8",
                        border: "1px solid #BFDBFE",
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        borderRadius: "14px",
                      }}
                    />
                  ) : isLiveInProgress ? (
                    <Chip
                      icon={
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: "#DC2626",
                            animation: "pulseDot 1.2s infinite",
                            "@keyframes pulseDot": {
                              "0%": { opacity: 1 },
                              "50%": { opacity: 0.3 },
                              "100%": { opacity: 1 },
                            },
                          }}
                        />
                      }
                      label={t("liveDrawInProgress")}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#FEF2F2",
                        color: "#991B1B",
                        border: "1px solid #FECACA",
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        borderRadius: "14px",
                      }}
                    />
                  ) : (
                    <Chip
                      icon={
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: "#10B981",
                          }}
                        />
                      }
                      label={t("resultPublishedAt", { time: currentDrawTime })}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#ECFDF5",
                        color: "#065F46",
                        border: "1px solid #A7F3D0",
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        borderRadius: "14px",
                      }}
                    />
                  )}
                </Box>

                {/* ============================================================= */}
                {/* CASE A: POSTPONED STATE                                       */}
                {/* ============================================================= */}
                {isPostponed && todayPostponement && (
                  <Alert
                    severity="warning"
                    sx={{
                      mb: 3,
                      p: 2.5,
                      borderRadius: "16px",
                      bgcolor: "#FFFBEB",
                      border: "1.5px solid #FCD34D",
                      color: "#92400E",
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 800, mb: 0.5 }}
                    >
                      📢 {t("officialNotice", { reason: todayPostponement.reason })}
                    </Typography>
                    {todayPostponement.rescheduled_date && (
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, mt: 0.5 }}
                      >
                        🗓️{" "}
                        {t("rescheduledDate", {
                          date: formatIsoDate(locale, todayPostponement.rescheduled_date),
                        })}
                      </Typography>
                    )}
                  </Alert>
                )}

                {/* ============================================================= */}
                {/* CASE B: PRE-DRAW (BEFORE 3:00 PM) COUNTDOWN & SCHEDULE STATE  */}
                {/* ============================================================= */}
                {isPreDraw && (
                  <Box sx={{ mb: 3 }}>
                    {/* Modern Digital Countdown Timer Card */}
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 2.5, sm: 3.5 },
                        borderRadius: "16px",
                        background:
                          "linear-gradient(135deg, #0B3C5D 0%, #06283D 100%)",
                        color: "#FFFFFF",
                        mb: 3,
                        boxShadow: "0 10px 28px rgba(11, 60, 93, 0.28)",
                        display: "flex",
                        flexDirection: "column",
                        gap: 2.5,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          flexWrap: "wrap",
                          gap: 1,
                        }}
                      >
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}
                        >
                          <HourglassTopIcon
                            sx={{ color: "#FBBF24", fontSize: 22 }}
                          />
                          <Typography
                            sx={{
                              fontWeight: 900,
                              fontSize: "1.05rem",
                              color: "#FBBF24",
                              letterSpacing: "0.04em",
                              textTransform: "uppercase",
                            }}
                          >
                            {t("liveCountdown", { time: currentDrawTime })}
                          </Typography>
                        </Box>
                        <Chip
                          label={t("officialIstTime")}
                          size="small"
                          sx={{
                            ...WRAP_CHIP_SX,
                            bgcolor: "rgba(255, 255, 255, 0.15)",
                            color: "#FFFFFF",
                            fontWeight: 700,
                            fontSize: "0.72rem",
                            borderRadius: "6px",
                          }}
                        />
                      </Box>

                      {/* 3 Digital Countdown Clocks (Hours : Mins : Secs) */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: { xs: 1.5, sm: 2.5 },
                        }}
                      >
                        {/* Hours */}
                        <Box
                          sx={{
                            flex: 1,
                            maxWidth: 140,
                            textAlign: "center",
                            bgcolor: "rgba(255, 255, 255, 0.1)",
                            backdropFilter: "blur(8px)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            py: { xs: 1.5, sm: 2 },
                            borderRadius: "14px",
                          }}
                        >
                          <Typography
                            sx={{
                              fontFamily: "'Geist Mono', monospace, sans-serif",
                              fontWeight: 900,
                              fontSize: { xs: "2rem", sm: "2.8rem" },
                              color: "#FFFFFF",
                              lineHeight: 1,
                            }}
                          >
                            {String(countdown.hours).padStart(2, "0")}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.72rem",
                              fontWeight: 800,
                              color: "rgba(255, 255, 255, 0.75)",
                              textTransform: "uppercase",
                              mt: 0.5,
                              letterSpacing: "0.08em",
                            }}
                          >
                            {t("hours")}
                          </Typography>
                        </Box>

                        <Typography
                          sx={{
                            fontWeight: 900,
                            fontSize: "2rem",
                            color: "rgba(255, 255, 255, 0.4)",
                          }}
                        >
                          :
                        </Typography>

                        {/* Minutes */}
                        <Box
                          sx={{
                            flex: 1,
                            maxWidth: 140,
                            textAlign: "center",
                            bgcolor: "rgba(255, 255, 255, 0.1)",
                            backdropFilter: "blur(8px)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            py: { xs: 1.5, sm: 2 },
                            borderRadius: "14px",
                          }}
                        >
                          <Typography
                            sx={{
                              fontFamily: "'Geist Mono', monospace, sans-serif",
                              fontWeight: 900,
                              fontSize: { xs: "2rem", sm: "2.8rem" },
                              color: "#FFFFFF",
                              lineHeight: 1,
                            }}
                          >
                            {String(countdown.minutes).padStart(2, "0")}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.72rem",
                              fontWeight: 800,
                              color: "rgba(255, 255, 255, 0.75)",
                              textTransform: "uppercase",
                              mt: 0.5,
                              letterSpacing: "0.08em",
                            }}
                          >
                            {t("minutes")}
                          </Typography>
                        </Box>

                        <Typography
                          sx={{
                            fontWeight: 900,
                            fontSize: "2rem",
                            color: "rgba(255, 255, 255, 0.4)",
                          }}
                        >
                          :
                        </Typography>

                        {/* Seconds */}
                        <Box
                          sx={{
                            flex: 1,
                            maxWidth: 140,
                            textAlign: "center",
                            bgcolor: "rgba(251, 191, 36, 0.18)",
                            backdropFilter: "blur(8px)",
                            border: "1px solid rgba(251, 191, 36, 0.4)",
                            py: { xs: 1.5, sm: 2 },
                            borderRadius: "14px",
                          }}
                        >
                          <Typography
                            sx={{
                              fontFamily: "'Geist Mono', monospace, sans-serif",
                              fontWeight: 900,
                              fontSize: { xs: "2rem", sm: "2.8rem" },
                              color: "#FBBF24",
                              lineHeight: 1,
                            }}
                          >
                            {String(countdown.seconds).padStart(2, "0")}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.72rem",
                              fontWeight: 800,
                              color: "#FDE68A",
                              textTransform: "uppercase",
                              mt: 0.5,
                              letterSpacing: "0.08em",
                            }}
                          >
                            {t("seconds")}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>

                    {/* Pre-Draw Jackpot Announcement & Live Publishing Information */}
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 2.5, sm: 3 },
                        borderRadius: "16px",
                        bgcolor: "#F8FAFC",
                        border: "1.5px solid #E2E8F0",
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        alignItems: { xs: "flex-start", sm: "center" },
                        justifyContent: "space-between",
                        gap: 2.5,
                      }}
                    >
                      <Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 0.8,
                          }}
                        >
                          <EmojiEventsIcon
                            sx={{ color: "#D97706", fontSize: 24 }}
                          />
                          <Typography
                            sx={{
                              fontWeight: 900,
                              fontSize: "1.1rem",
                              color: "#0F172A",
                            }}
                          >
                            {`${tc("prize1st")}: ${jackpotLabel}`}
                          </Typography>
                        </Box>
                        <Typography
                          sx={{
                            color: "#475569",
                            fontSize: "0.88rem",
                            lineHeight: 1.6,
                            maxWidth: 520,
                          }}
                        >
                          {renderBoldValues(t("preDrawInfo"), {
                            lottery: `${getLotteryName(locale, todayLottery.code, todayLottery.name)} (${todayLottery.code})`,
                            time: currentDrawTime,
                            resultTime,
                          })}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                          width: { xs: "100%", sm: "auto" },
                        }}
                      >
                        <Button
                          onClick={() => setHeroSlideIndex(1)}
                          variant="outlined"
                          size="small"
                          startIcon={<HistoryIcon />}
                          sx={{
                            fontWeight: 800,
                            borderRadius: "10px",
                            color: "#0B3C5D",
                            borderColor: "#93C5FD",
                            bgcolor: "#EFF6FF",
                            textTransform: "none",
                            py: 1,
                            px: 2,
                            lineHeight: 1.3,
                            "&:hover": {
                              bgcolor: "#DBEAFE",
                              borderColor: "#60A5FA",
                            },
                          }}
                        >
                          {t("viewYesterdayResults")}
                        </Button>
                      </Box>
                    </Paper>
                  </Box>
                )}

                {/* ============================================================= */}
                {/* CASE C: LIVE DRAW IN PROGRESS (AFTER 3:00 PM, DRAWING LIVE)   */}
                {/* ============================================================= */}
                {isLiveInProgress && (
                  <Box sx={{ mb: 3 }}>
                    <Alert
                      severity="info"
                      icon={
                        <BoltIcon sx={{ color: "#E11D48", fontSize: 24 }} />
                      }
                      sx={{
                        mb: 3,
                        p: 2,
                        borderRadius: "14px",
                        bgcolor: "#FEF2F2",
                        border: "1.5px solid #FECACA",
                        color: "#991B1B",
                        fontWeight: 700,
                      }}
                    >
                      <Typography sx={{ fontWeight: 800, fontSize: "0.95rem" }}>
                        {t("liveAtGorky")}
                      </Typography>
                      <Typography
                        sx={{ fontSize: "0.84rem", mt: 0.3, color: "#7F1D1D" }}
                      >
                        {t("liveAutoUpdate")}
                      </Typography>
                    </Alert>

                    {/* Live Hero Card */}
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 2.5, sm: 3.5 },
                        borderRadius: "16px",
                        background:
                          "linear-gradient(135deg, #0B3C5D 0%, #06283D 100%)",
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: { xs: "wrap", sm: "nowrap" },
                        gap: 3,
                        boxShadow: "0 10px 28px rgba(11, 60, 93, 0.28)",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2.5,
                          flex: 1,
                          minWidth: 0,
                        }}
                      >
                        <Box
                          sx={{
                            width: 68,
                            height: 68,
                            borderRadius: "16px",
                            bgcolor: "rgba(251, 191, 36, 0.15)",
                            border: "1.5px solid rgba(251, 191, 36, 0.4)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <EmojiEventsIcon
                            sx={{ color: "#FBBF24", fontSize: 38 }}
                          />
                        </Box>
                        <Box>
                          <Typography
                            sx={{
                              color: "#FBBF24",
                              fontWeight: 900,
                              fontSize: "0.98rem",
                              letterSpacing: "0.05em",
                              textTransform: "uppercase",
                            }}
                          >
                            {`${tc("prize1st")} (${jackpotLabel})`}
                          </Typography>
                          <Typography
                            sx={{
                              fontFamily: "'Geist Mono', monospace, sans-serif",
                              fontWeight: 900,
                              fontSize: { xs: "1.8rem", sm: "2.4rem" },
                              color: "#FFFFFF",
                              letterSpacing: "0.04em",
                              lineHeight: 1.2,
                              mt: 0.5,
                            }}
                          >
                            {hasFirstPrize
                              ? firstPrizeTicket
                              : t("drawingInProgressBig")}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Box>
                )}

                {/* ============================================================= */}
                {/* CASE D: PUBLISHED RESULTS (TODAY PUBLISHED OR PREVIOUS DRAW)  */}
                {/* ============================================================= */}
                {hasTodayResult && activeDraw && (
                  <Box>
                    {/* 1st Prize Hero Box (Deep Navy Gradient Box) */}
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 2.5, sm: 3.5, xl: 4 },
                        borderRadius: "16px",
                        background:
                          "linear-gradient(135deg, #0B3C5D 0%, #06283D 100%)",
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: { xs: "wrap", sm: "nowrap" },
                        gap: 3,
                        mb: 3,
                        boxShadow: "0 10px 28px rgba(11, 60, 93, 0.28)",
                      }}
                    >
                      {/* Left: 1st Prize & Big Ticket Number */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2.5,
                          flex: 1,
                          minWidth: 0,
                        }}
                      >
                        <Box
                          sx={{
                            width: 68,
                            height: 68,
                            borderRadius: "16px",
                            bgcolor: "rgba(251, 191, 36, 0.15)",
                            border: "1.5px solid rgba(251, 191, 36, 0.4)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <EmojiEventsIcon
                            sx={{ color: "#FBBF24", fontSize: 38 }}
                          />
                        </Box>
                        <Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                color: "#FBBF24",
                                fontWeight: 900,
                                fontSize: "0.98rem",
                                letterSpacing: "0.05em",
                                textTransform: "uppercase",
                              }}
                            >
                              {tc("prize1st")}
                            </Typography>
                          </Box>

                          <Typography
                            sx={{
                              fontFamily: "'Geist Mono', monospace, sans-serif",
                              fontWeight: 900,
                              fontSize: {
                                xs: "2.2rem",
                                sm: "2.8rem",
                                md: "3.2rem",
                                xl: "3.6rem",
                              },
                              color: "#FFFFFF",
                              letterSpacing: "0.04em",
                              lineHeight: 1.1,
                              textShadow: "0 2px 10px rgba(0,0,0,0.35)",
                              userSelect: "text",
                            }}
                          >
                            {hasFirstPrize ? firstPrizeTicket : t("pending")}
                          </Typography>

                          {/* Winner Location & Agent info if available */}
                          {(firstPrizeLocation || firstPrizeAgent) && (
                            <Box
                              sx={{
                                display: "flex",
                                gap: 2,
                                mt: 1,
                                flexWrap: "wrap",
                              }}
                            >
                              {firstPrizeLocation && (
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.5,
                                  }}
                                >
                                  <LocationOnIcon
                                    sx={{ color: "#FDE68A", fontSize: 16 }}
                                  />
                                  <Typography
                                    sx={{
                                      color: "rgba(255, 255, 255, 0.9)",
                                      fontSize: "0.82rem",
                                      fontWeight: 700,
                                    }}
                                  >
                                    {firstPrizeLocation}
                                  </Typography>
                                </Box>
                              )}
                              {firstPrizeAgent && (
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.5,
                                  }}
                                >
                                  <PersonIcon
                                    sx={{ color: "#FDE68A", fontSize: 16 }}
                                  />
                                  <Typography
                                    sx={{
                                      color: "rgba(255, 255, 255, 0.9)",
                                      fontSize: "0.82rem",
                                      fontWeight: 700,
                                    }}
                                  >
                                    {t("agent", { name: firstPrizeAgent })}
                                  </Typography>
                                </Box>
                              )}
                            </Box>
                          )}
                        </Box>
                      </Box>

                      {/* Vertical Divider */}
                      <Box
                        sx={{
                          display: { xs: "none", sm: "block" },
                          width: "1px",
                          height: 76,
                          bgcolor: "rgba(255, 255, 255, 0.18)",
                        }}
                      />

                      {/* Right: Prize Amount & In Words */}
                      <Box
                        sx={{
                          textAlign: { xs: "left", sm: "right" },
                          minWidth: { sm: 260 },
                        }}
                      >
                        <Typography
                          sx={{
                            color: "rgba(255, 255, 255, 0.75)",
                            fontWeight: 700,
                            fontSize: "0.92rem",
                          }}
                        >
                          {t("prizeAmount")}
                        </Typography>
                        <Typography
                          sx={{
                            fontWeight: 900,
                            fontSize: {
                              xs: "1.8rem",
                              sm: "2.2rem",
                              md: "2.6rem",
                              xl: "2.85rem",
                            },
                            color: "#FBBF24",
                            letterSpacing: "-0.01em",
                            lineHeight: 1.15,
                          }}
                        >
                          {jackpotLabel}
                        </Typography>
                        <Typography
                          sx={{
                            color: "#FDE68A",
                            fontWeight: 700,
                            fontSize: "0.85rem",
                            mt: 0.3,
                          }}
                        >
                          {currentJackpotInWords}
                        </Typography>
                      </Box>
                    </Paper>

                    {/* Consolation Prizes Section (Render only if present in DB) */}
                    {consolationPrizesList.length > 0 && (
                      <Box sx={{ mb: allPrizeTiersList.length > 0 ? 3 : 0 }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 1,
                            mb: 1.8,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              minWidth: 0,
                            }}
                          >
                            <CardGiftcardIcon
                              sx={{ color: "#0B3C5D", fontSize: 22 }}
                            />
                            <Typography
                              sx={{
                                fontWeight: 800,
                                fontSize: "1rem",
                                color: "#0F172A",
                              }}
                            >
                              {t("consolationPrizes")}{" "}
                              {consolationAmount && (
                                <Box
                                  component="span"
                                  sx={{
                                    color: "#64748B",
                                    fontWeight: 600,
                                    fontSize: "0.9rem",
                                  }}
                                >
                                  {t("eachAmount", { amount: localizeAmountUnits(locale, consolationAmount, amountUnits) })}
                                </Box>
                              )}
                            </Typography>
                          </Box>
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.85rem",
                              color: "#64748B",
                            }}
                          >
                            {t("prizeCountMany", { count: consolationPrizesList.length })}
                          </Typography>
                        </Box>

                        {/* Grid of Consolation Numbers */}
                        <Grid container spacing={1.5}>
                          {consolationPrizesList.map((ticket, idx) => (
                            <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={idx}>
                              <Paper
                                elevation={0}
                                sx={{
                                  py: 1.4,
                                  px: 1,
                                  textAlign: "center",
                                  borderRadius: "10px",
                                  bgcolor: "#F8FAFC",
                                  border: "1px solid #E2E8F0",
                                  userSelect: "text",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontFamily:
                                      "'Geist Mono', monospace, sans-serif",
                                    fontWeight: 800,
                                    fontSize: "0.95rem",
                                    color: "#1E293B",
                                    letterSpacing: "0.02em",
                                  }}
                                >
                                  {ticket}
                                </Typography>
                              </Paper>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    )}

                    {/* All Remaining Prize Tiers List (2nd, 3rd, 4th, 5th, 6th, 7th, 8th, 9th) */}
                    {allPrizeTiersList.length > 0 && (
                      <Box
                        sx={{ mt: 3, pt: 3, borderTop: "1px dashed #CBD5E1" }}
                      >
                        <Grid container spacing={2.5}>
                          {allPrizeTiersList.map((tier) => {
                            const isHighTier =
                              tier.key === "2nd" || tier.key === "3rd";
                            const isLargeGrid = tier.numbers.length > 15;
                            return (
                              <React.Fragment key={tier.key}>
                              <Grid
                                size={{
                                  xs: 12,
                                  md: isHighTier ? 6 : isLargeGrid ? 12 : 6,
                                }}
                              >
                                <Paper
                                  elevation={0}
                                  sx={{
                                    p: { xs: 2, sm: 2.5 },
                                    borderRadius: "14px",
                                    bgcolor: "#FFFFFF",
                                    border: "1px solid #E2E8F0",
                                    boxShadow:
                                      "0 2px 8px rgba(15, 23, 42, 0.03)",
                                    height: "100%",
                                    transition:
                                      "border-color 0.2s ease, box-shadow 0.2s ease",
                                    "&:hover": {
                                      borderColor: "#CBD5E1",
                                      boxShadow:
                                        "0 4px 14px rgba(15, 23, 42, 0.06)",
                                    },
                                  }}
                                >
                                  {/* Tier Header */}
                                  <Box
                                    sx={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      alignItems: "center",
                                      mb: 1.8,
                                      flexWrap: "wrap",
                                      gap: 1,
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1.2,
                                      }}
                                    >
                                      <Box
                                        sx={{
                                          width: 10,
                                          height: 10,
                                          borderRadius: "50%",
                                          bgcolor: tier.dotBg,
                                          boxShadow: `0 0 0 3px ${tier.badgeBg}`,
                                        }}
                                      />
                                      <Typography
                                        sx={{
                                          fontWeight: 900,
                                          fontSize: {
                                            xs: "0.95rem",
                                            sm: "1.02rem",
                                          },
                                          color: "#0F172A",
                                        }}
                                      >
                                        {tier.label}
                                      </Typography>
                                      {tier.amount && (
                                        <Chip
                                          label={tier.amount}
                                          size="small"
                                          sx={{
                                            bgcolor: tier.badgeBg,
                                            color: tier.badgeColor,
                                            fontWeight: 800,
                                            fontSize: "0.78rem",
                                            height: 24,
                                            borderRadius: "6px",
                                          }}
                                        />
                                      )}
                                    </Box>
                                    <Typography
                                      sx={{
                                        fontSize: "0.8rem",
                                        fontWeight: 700,
                                        color: "#64748B",
                                      }}
                                    >
                                      {t(tier.numbers.length === 1 ? "prizeCountOne" : "prizeCountMany", {
                                        count: tier.numbers.length,
                                      })}
                                    </Typography>
                                  </Box>

                                  {/* Numbers Grid */}
                                  <Box
                                    sx={{
                                      display: "grid",
                                      gridTemplateColumns: {
                                        xs: isHighTier
                                          ? "repeat(auto-fill, minmax(110px, 1fr))"
                                          : "repeat(auto-fill, minmax(68px, 1fr))",
                                        sm: isHighTier
                                          ? "repeat(auto-fill, minmax(130px, 1fr))"
                                          : "repeat(auto-fill, minmax(78px, 1fr))",
                                        md: isHighTier
                                          ? "repeat(auto-fill, minmax(140px, 1fr))"
                                          : "repeat(auto-fill, minmax(82px, 1fr))",
                                      },
                                      gap: 1,
                                    }}
                                  >
                                    {tier.numbers.map((num, idx) => (
                                      <Box
                                        key={idx}
                                        sx={{
                                          py: isHighTier ? 1.2 : 0.85,
                                          px: 1,
                                          textAlign: "center",
                                          borderRadius: "8px",
                                          bgcolor: "#F8FAFC",
                                          border: "1px solid #E2E8F0",
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center",
                                          userSelect: "text",
                                        }}
                                      >
                                        <Typography
                                          sx={{
                                            fontFamily:
                                              "'Geist Mono', monospace, sans-serif",
                                            fontWeight: 800,
                                            fontSize: isHighTier
                                              ? "0.95rem"
                                              : "0.9rem",
                                            color: isHighTier
                                              ? "#0F172A"
                                              : "#1E293B",
                                            letterSpacing: "0.03em",
                                          }}
                                        >
                                          {num}
                                        </Typography>
                                      </Box>
                                    ))}
                                  </Box>
                                </Paper>
                              </Grid>
                              {/* In-list ad between prize tiers (readers pause here to compare numbers) */}
                              {PRIZE_TIER_AD_AFTER.has(tier.key) && (
                                <Grid size={12}>
                                  <DisplayAd variant="tierList" framed sx={{ my: 0.5 }} />
                                </Grid>
                              )}
                              </React.Fragment>
                            );
                          })}
                        </Grid>
                      </Box>
                    )}
                  </Box>
                )}
              </Paper>
            )}
          </Grid>

          {/* --------------------------------------------------------------------- */}
          {/* RIGHT COLUMN: Sidebar (Today's Lottery Info, Quick Links & Calendar)   */}
          {/* --------------------------------------------------------------------- */}
          {/* Flex column on desktop so SidebarAds can fill the empty height beside the prize list */}
          <Grid size={{ xs: 12, lg: 4, xl: 3.8 }} sx={{ display: { lg: "flex" }, flexDirection: "column" }}>
            {/* Phones / tablets: the sidebar stacks under the prize list, so one ad goes between them */}
            {!isLoading && <MobileOnlyAd variant="square" framed sx={{ mt: 0, mb: 3 }} />}
            {isLoading ? (
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, sm: 3, xl: 3.8 },
                  borderRadius: "20px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
                }}
              >
                {/* Header Skeleton */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <Skeleton variant="text" width={150} height={30} />
                  <Skeleton
                    variant="rounded"
                    width={90}
                    height={24}
                    sx={{ borderRadius: "12px" }}
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mb: 3,
                  }}
                >
                  {[1, 2, 3, 4, 5].map((idx) => (
                    <Box
                      key={idx}
                      sx={{ display: "flex", justifyContent: "space-between" }}
                    >
                      <Skeleton variant="text" width={100} height={22} />
                      <Skeleton variant="text" width={120} height={22} />
                    </Box>
                  ))}
                </Box>
                <Skeleton
                  variant="rounded"
                  height={42}
                  sx={{ borderRadius: "8px", mb: 3 }}
                />
                <Skeleton
                  variant="rounded"
                  height={260}
                  sx={{ borderRadius: "16px" }}
                />
              </Paper>
            ) : (
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, sm: 3, xl: 3.8 },
                  borderRadius: "20px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
                }}
              >
                {/* Header */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                    mb: 2.5,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, minWidth: 0 }}>
                    <CalendarMonthIcon
                      sx={{ color: "#0B3C5D", fontSize: 26 }}
                    />
                    <Typography
                      sx={{
                        fontWeight: 900,
                        fontSize: "1.25rem",
                        color: "#0F172A",
                      }}
                    >
                      {t(isToday ? "todaysLottery" : "drawDetails")}
                    </Typography>
                  </Box>

                  {isPostponed ? (
                    <Chip
                      icon={
                        <WarningAmberIcon
                          sx={{ fontSize: "14px !important", color: "#D97706" }}
                        />
                      }
                      label={tc("postponed")}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#FEF3C7",
                        color: "#92400E",
                        border: "1px solid #FCD34D",
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        borderRadius: "12px",
                      }}
                    />
                  ) : isPreDraw ? (
                    <Chip
                      icon={
                        <AccessTimeIcon
                          sx={{ fontSize: "14px !important", color: "#2563EB" }}
                        />
                      }
                      label={t("upcomingDrawShort")}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#EFF6FF",
                        color: "#1D4ED8",
                        border: "1px solid #BFDBFE",
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        borderRadius: "12px",
                      }}
                    />
                  ) : isLiveInProgress ? (
                    <Chip
                      icon={
                        <Box
                          sx={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            bgcolor: "#DC2626",
                            animation: "pulseDot 1.2s infinite",
                          }}
                        />
                      }
                      label={t("liveDrawShort")}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#FEF2F2",
                        color: "#991B1B",
                        border: "1px solid #FECACA",
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        borderRadius: "12px",
                      }}
                    />
                  ) : (
                    <Chip
                      icon={
                        <Box
                          sx={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            bgcolor: "#10B981",
                          }}
                        />
                      }
                      label={t(isToday ? "resultUpdated" : "officialResultShort")}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#ECFDF5",
                        color: "#065F46",
                        border: "1px solid #A7F3D0",
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        borderRadius: "12px",
                      }}
                    />
                  )}
                </Box>

                {/* Lottery Key-Value Specs */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mb: 3,
                  }}
                >
                  <SpecRow
                    icon={<BadgeIcon sx={{ color: "#64748B", fontSize: 19 }} />}
                    label={t("lotteryName")}
                    value={`${displayLotteryName} (${currentLotteryCode})`}
                  />
                  <SpecRow
                    icon={<TrackChangesIcon sx={{ color: "#64748B", fontSize: 19 }} />}
                    label={t("drawNo")}
                    value={currentDrawNumber || currentLotteryCode}
                  />
                  <SpecRow
                    icon={<CalendarMonthIcon sx={{ color: "#64748B", fontSize: 19 }} />}
                    label={tc("drawDate")}
                    value={formatFullDate(currentDrawDate)}
                  />
                  <SpecRow
                    icon={<AccessTimeIcon sx={{ color: "#64748B", fontSize: 19 }} />}
                    label={tc("drawTime")}
                    value={currentDrawTime}
                  />
                </Box>

                {/* Divider */}
                <Box sx={{ height: "1px", bgcolor: "#E2E8F0", my: 2.5 }} />

                {/* Quick Links */}
                <Box sx={{ mb: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 1.5,
                    }}
                  >
                    <LinkIcon sx={{ color: "#0B3C5D", fontSize: 18 }} />
                    <Typography
                      sx={{
                        fontWeight: 800,
                        fontSize: "0.95rem",
                        color: "#0F172A",
                      }}
                    >
                      {t("quickLinks")}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                    <Button
                      component={Link}
                      href={getLotteryUrl(currentLotteryCode)}
                      size="small"
                      startIcon={<ArticleIcon fontSize="small" />}
                      sx={{
                        flex: 1,
                        minWidth: 95,
                        bgcolor: "#F8FAFC",
                        color: "#334155",
                        border: "1px solid #E2E8F0",
                        fontWeight: 700,
                        borderRadius: "8px",
                        textTransform: "none",
                        fontSize: "0.82rem",
                        py: 0.85,
                        "&:hover": {
                          bgcolor: "#F1F5F9",
                          borderColor: "#CBD5E1",
                        },
                      }}
                    >
                      {t("allResultsShort")}
                    </Button>

                    <Button
                      component={Link}
                      href="/kerala-lottery-app"
                      size="small"
                      startIcon={<MonetizationOnIcon fontSize="small" />}
                      sx={{
                        flex: 1,
                        minWidth: 110,
                        bgcolor: "#F8FAFC",
                        color: "#334155",
                        border: "1px solid #E2E8F0",
                        fontWeight: 700,
                        borderRadius: "8px",
                        textTransform: "none",
                        fontSize: "0.82rem",
                        py: 0.85,
                        "&:hover": {
                          bgcolor: "#F1F5F9",
                          borderColor: "#CBD5E1",
                        },
                      }}
                    >
                      {t("downloadAppShort")}
                    </Button>

                    <Button
                      component="a"
                      href={`/api/pdf/${currentLotteryCode}/${currentDrawDate}`}
                      download={`kerala-lottery-${currentLotteryCode}-${currentDrawDate}.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                      startIcon={<PictureAsPdfIcon fontSize="small" />}
                      sx={{
                        flex: 1,
                        minWidth: 100,
                        bgcolor: "#F8FAFC",
                        color: "#334155",
                        border: "1px solid #E2E8F0",
                        fontWeight: 700,
                        borderRadius: "8px",
                        textTransform: "none",
                        fontSize: "0.82rem",
                        py: 0.85,
                        "&:hover": {
                          bgcolor: "#F1F5F9",
                          borderColor: "#CBD5E1",
                        },
                      }}
                    >
                      {t("todaysPdfShort")}
                    </Button>
                  </Box>
                </Box>

                {/* Interactive Full Month Calendar Widget */}
                <Box>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CalendarMonthIcon
                        sx={{ color: "#0B3C5D", fontSize: 20 }}
                      />
                      <Typography
                        sx={{
                          fontWeight: 800,
                          fontSize: "0.98rem",
                          color: "#0F172A",
                        }}
                      >
                        {currentMonthYearHeader}
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", gap: 0.5 }}>
                      <IconButton
                        aria-label={t("prevMonth")}
                        size="small"
                        onClick={() =>
                          setCalendarViewDate(
                            (prev) =>
                              new Date(
                                prev.getFullYear(),
                                prev.getMonth() - 1,
                                1,
                              ),
                          )
                        }
                        sx={{
                          width: 30,
                          height: 30,
                          border: "1px solid #E2E8F0",
                          borderRadius: "6px",
                        }}
                      >
                        <ChevronLeftIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        aria-label={t("nextMonth")}
                        size="small"
                        onClick={() =>
                          setCalendarViewDate(
                            (prev) =>
                              new Date(
                                prev.getFullYear(),
                                prev.getMonth() + 1,
                                1,
                              ),
                          )
                        }
                        sx={{
                          width: 30,
                          height: 30,
                          border: "1px solid #E2E8F0",
                          borderRadius: "6px",
                        }}
                      >
                        <ChevronRightIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>

                  {/* Day Headers Row */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(7, 1fr)",
                      textAlign: "center",
                      gap: 0.5,
                      mb: 1.2,
                    }}
                  >
                    {weekdayHeaders.map((day, idx) => (
                      <Typography
                        key={idx}
                        sx={{
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          color: "#64748B",
                          minWidth: 0,
                          overflowWrap: "anywhere",
                        }}
                      >
                        {day}
                      </Typography>
                    ))}
                  </Box>

                  {/* Full Month Grid Days */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(7, 1fr)",
                      textAlign: "center",
                      gap: 0.5,
                    }}
                  >
                    {fullMonthGridDays.map((item, idx) => {
                      const isItemToday = item.dateStr === todayISTDate;
                      const isSelected = item.dateStr === selectedCalendarDate;
                      const isClickable = item.hasResult;

                      return (
                        <Box
                          key={idx}
                          onClick={() => {
                            if (isClickable) {
                              handleCalendarDateClick(item.dateStr);
                            }
                          }}
                          sx={{
                            py: 0.8,
                            cursor: isClickable ? "pointer" : "not-allowed",
                            pointerEvents: isClickable ? "auto" : "none",
                            borderRadius: "50%",
                            width: 34,
                            height: 34,
                            mx: "auto",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight:
                              isItemToday || isSelected
                                ? 800
                                : isClickable
                                  ? 700
                                  : 500,
                            fontSize: "0.85rem",
                            transition: "all 0.15s ease",
                            opacity: isClickable ? 1 : 0.3,
                            bgcolor: isItemToday
                              ? "#0B3C5D"
                              : isSelected && isClickable
                                ? "#1E293B"
                                : "transparent",
                            color:
                              isItemToday || (isSelected && isClickable)
                                ? "#FFFFFF"
                                : isClickable
                                  ? "#0F172A"
                                  : "#94A3B8",
                            "&:hover": isClickable
                              ? {
                                  bgcolor:
                                    isItemToday || isSelected
                                      ? "#072840"
                                      : "#F1F5F9",
                                  transform: "scale(1.08)",
                                }
                              : {},
                          }}
                        >
                          {item.dayNum}
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              </Paper>
            )}

            {/* Desktop side ads in place of the old Download App card: a rectangle, then two sticky
                tall ads sharing the empty height beside the prize list (one per half). */}
            <SidebarAds />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
