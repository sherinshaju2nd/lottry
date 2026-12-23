"use client";

import { memo, useEffect, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import type { LotteryItem } from "@/app/[lang]/HomeLiveClient";
import { getLotteryUrl, hasAnyDrawResult, type StructuredDrawResult } from "@/lib/drawShared";
import { useLocale, useLocalizedRouter, useT } from "@/lib/i18n/client";
import { formatIsoDate, formatWeekday } from "@/lib/i18n/format";

/** A known Sunday (4 Jan 2026): + 0…6 days gives the calendar's weekday headers. */
const WEEK_START_ISO_DAY = 4;

interface DrawCalendarProps {
  allDraws: StructuredDrawResult[];
  recentDrawsMap: Record<string, StructuredDrawResult>;
  todayDrawResult: StructuredDrawResult | null;
  todayISTDate: string;
  yesterdayISTDate: string;
  lotteriesList: LotteryItem[];
  setHeroSlideIndex: (index: number) => void;
}

/**
 * The dashboard's month calendar. It keeps its own month, selection and month data, so browsing it
 * (and its request at startup) redraws only the calendar, not the whole dashboard.
 */
const DrawCalendar = memo(({
  allDraws,
  recentDrawsMap,
  todayDrawResult,
  todayISTDate,
  yesterdayISTDate,
  lotteriesList,
  setHeroSlideIndex,
}: DrawCalendarProps) => {
  const router = useLocalizedRouter();
  const locale = useLocale();
  const t = useT("homeViews");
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

  const weekdayHeaders = useMemo(() => {
    const style = "short";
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
                      : "#64748B",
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
  );
});

DrawCalendar.displayName = "DrawCalendar";

export default DrawCalendar;
