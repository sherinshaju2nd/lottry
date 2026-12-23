"use client";

import React, { useEffect, useState, useMemo, type ReactNode } from "react";
import Link from "@/components/i18n/LocaleLink";
import { DisplayAd } from "@/components/ads/Ads";
import RelatedBlogGuides, { type RelatedGuidesText } from "@/components/blog/RelatedBlogGuides";
import { useLocale, useLocalizedRouter, useT } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { formatIsoDate } from "@/lib/i18n/format";
import { localizeDrawDay } from "./lotteryLocale";
import { localizeAmountUnits } from "@/lib/i18n/format";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TablePagination from "@mui/material/TablePagination";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActionArea from "@mui/material/CardActionArea";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ViewListIcon from "@mui/icons-material/ViewList";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import HelpIcon from "@mui/icons-material/Help";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import {
  WEEKLY_LOTTERIES,
  BUMPER_LOTTERIES,
  StructuredDrawResult,
  type LotteryRecord,
  getLotteryUrl,
  getLotteryLogoThumb,
  resolveLotteryDisplayMeta,
  createDrawFreshnessStore,
  resolveFreshDraws,
  resolveFreshDraw,
  drawFromRealtimePayload,
  mergeDrawLists,
} from "@/lib/drawShared";
import { getISTToday, startGatedChannel } from "@/lib/liveRealtime";
import type { SupabaseClient } from "@supabase/supabase-js";
import { formatPrizeAmount } from "@/lib/drawInsights";
import type { LotteryEditorialContent } from "@/lib/lotteryEditorialData";
import type { PastBumperDraw } from "@/lib/bumperHistory";

/** Chips whose label is translated: let long text wrap instead of being cut with "…". */
const WRAP_CHIP_SX = {
  height: "auto",
  minHeight: 20,
  maxWidth: "100%",
  "& .MuiChip-label": {
    whiteSpace: "normal",
    overflow: "visible",
    textOverflow: "clip",
    py: 0.25,
    lineHeight: 1.35,
  },
} as const;

/** Pagination toolbar that wraps on 360 px phones when its labels are translated. */
const PAGINATION_WRAP_SX = {
  "& .MuiTablePagination-toolbar": { flexWrap: "wrap", rowGap: 0.5, px: { xs: 1, sm: 2 } },
  "& .MuiTablePagination-spacer": { display: { xs: "none", sm: "block" } },
} as const;

/** Draw names come from the database in English; English pages keep them exactly as stored. */
const localDrawName = (locale: Locale, draw: StructuredDrawResult): string =>
  draw.draw_name;

/** Puts a React node where a message has "{token}" ("Showing {count} results"). */
const fillNode = (template: string, token: string, node: ReactNode): ReactNode => {
  const parts = template.split(`{${token}}`);
  // A translation without the placeholder still shows the node, after the text.
  const [before = "", after = ""] = parts.length > 1 ? parts : [`${template} `, ""];
  return (
    <>
      {before}
      {node}
      {after}
    </>
  );
};

interface LotteryInfoType {
  day: string;
  name: string;
  nameMl: string;
  code: string;
  is_bumper?: boolean;
  jackpot?: string;
  ticket_price?: string;
  draw_season?: string;
}

interface LotteryDetailsClientProps {
  lotteryInfo: LotteryInfoType;
  lotteryCode: string;
  lotterySlug: string;
  initialDraws: StructuredDrawResult[];
  /** When the server read initialDraws (ISO) — later fetches only replace them if newer. */
  initialGeneratedAt?: string;
  initialLotteryMeta: LotteryRecord | null;
  /** Editorial copy, built on the server (lib/i18n/editorial.ts). */
  editorial: LotteryEditorialContent;
  /** editorial.h1Pattern once translated; otherwise the "h1Fallback" message is used. */
  h1Pattern?: string;
  latestFormattedDate?: string;
  /** Related guides box, built on the server (lib/i18n/blog getRelatedGuidesProps). */
  relatedGuides?: RelatedGuidesText;
  /** Expected BR number of an announced, not-yet-drawn bumper ("BR-113"). */
  upcomingDrawCode?: string;
  /** Bumpers only: first-prize winners of every known edition, newest first (lib/bumperHistory). */
  pastBumperDraws?: PastBumperDraw[];
  /** Weekly lotteries: the next draw without a result (server-computed), linked before draw day. */
  nextWeeklyDraw?: { date: string; dottedDate: string; drawCode?: string };
}

export default function LotteryDetailsClient({
  lotteryInfo,
  lotteryCode,
  lotterySlug,
  initialDraws,
  initialGeneratedAt,
  initialLotteryMeta,
  editorial,
  h1Pattern,
  latestFormattedDate: propFormattedDate,
  relatedGuides,
  upcomingDrawCode,
  pastBumperDraws = [],
  nextWeeklyDraw,
}: LotteryDetailsClientProps) {
  const router = useLocalizedRouter();
  const locale = useLocale();
  const t = useT("lottery");
  const tc = useT("common");
  const amountWords = { crore: tc("crore"), lakh: tc("lakh") };
  const amount = (text: string | null | undefined) => localizeAmountUnits(locale, text, amountWords);
  const lotteryName = (code: string, englishName: string) =>
    englishName;
  const drawName = (draw: StructuredDrawResult) => localDrawName(locale, draw);
  const drawDay = (day: string) => localizeDrawDay(locale, day, t("bumperDay"));
  const logoAlt = (code: string, englishName: string, day: string) =>
    t("logoAlt", { name: lotteryName(code, englishName), day: drawDay(day) });
  const name = lotteryName(lotteryCode, lotteryInfo.name);
  const localDay = drawDay(lotteryInfo.day);
  const formatDate = (isoDate?: string | null) => (isoDate ? formatIsoDate(locale, isoDate) : "");
  const paginationLabels = {
    labelRowsPerPage: t("rowsPerPage"),
    labelDisplayedRows: ({ from, to, count }: { from: number; to: number; count: number }) =>
      t("displayedRows", { from, to, count }),
    getItemAriaLabel: (type: "first" | "last" | "next" | "previous") =>
      ({ first: t("pageFirst"), last: t("pageLast"), next: t("pageNext"), previous: t("pagePrevious") })[type],
  };

  const [drawHistory, setDrawHistory] =
    useState<StructuredDrawResult[]>(initialDraws);
  // Newest known version of each draw, so a cached history refetch can't roll back socket data.
  const [drawFreshness] = useState(() => {
    const store = createDrawFreshnessStore();
    resolveFreshDraws(store, initialDraws, initialGeneratedAt);
    return store;
  });
  const [lotteryDbMeta] = useState<LotteryRecord | null>(initialLotteryMeta);

  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(25);

  const filteredDraws = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    if (!q) return drawHistory;
    return drawHistory.filter((draw) => {
      const dateMatch = draw.draw_date.toLowerCase().includes(q);
      const nameMatch = draw.draw_name.toLowerCase().includes(q);
      const codeMatch = draw.draw_code.toLowerCase().includes(q);
      const ticketMatch = (draw.first?.ticket || "")
        .toLowerCase()
        .includes(q);
      // Also match the name as shown in this language ("കാരുണ്യ").
      const localNameMatch = localDrawName(locale, draw).toLowerCase().includes(q);
      return dateMatch || nameMatch || codeMatch || ticketMatch || localNameMatch;
    });
  }, [searchFilter, drawHistory, locale]);

  // Back to the first page whenever the search or the history changes (state adjusted
  // during render instead of in an effect).
  const [pageResetKey, setPageResetKey] = useState({ searchFilter, drawHistory });
  if (pageResetKey.searchFilter !== searchFilter || pageResetKey.drawHistory !== drawHistory) {
    setPageResetKey({ searchFilter, drawHistory });
    setPage(0);
  }

  const jackpotAmount = amount(
    lotteryDbMeta?.jackpot?.trim() ||
      (drawHistory?.[0]?.prizes?.amounts?.["1st"]
        ? `₹${drawHistory[0].prizes.amounts["1st"]}`
        : undefined) ||
      resolveLotteryDisplayMeta(lotteryCode).jackpot,
  );

  const ticketPrice = amount(
    lotteryDbMeta?.ticket_price?.trim() ||
      resolveLotteryDisplayMeta(lotteryCode).ticketPrice,
  );

  const isBumper = resolveLotteryDisplayMeta(lotteryCode).isBumper;

  const todayISTDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    } catch (err: unknown) {
      console.error("[lottery] IST date unavailable, using UTC", err instanceof Error ? err.message : String(err));
      return new Date().toISOString().split("T")[0];
    }
  }, []);

  const isUpcomingConfirmedDraw = Boolean(
    lotteryDbMeta?.draw_date && lotteryDbMeta.draw_date >= todayISTDate,
  );

  const confirmedFormattedDate = formatDate(lotteryDbMeta?.draw_date);

  const confirmedDrawDate = lotteryDbMeta?.draw_date;
  const daysRemaining = useMemo(() => {
    if (!confirmedDrawDate || !todayISTDate) return null;
    const diffMs =
      new Date(`${confirmedDrawDate}T00:00:00+05:30`).getTime() -
      new Date(`${todayISTDate}T00:00:00+05:30`).getTime();
    if (Number.isNaN(diffMs)) return null;
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  }, [confirmedDrawDate, todayISTDate]);

  const latestDraw = drawHistory?.[0] || null;

  const displayDate =
    propFormattedDate ||
    formatDate(
      isUpcomingConfirmedDraw
        ? lotteryDbMeta?.draw_date
        : latestDraw?.draw_date || lotteryDbMeta?.draw_date,
    );

  // H1: the editorial pattern (translated on the server) or the localized fallback.
  const h1Title = h1Pattern
    ? h1Pattern.replace("{date}", displayDate).trim()
    : t("h1Fallback", { name, date: displayDate, nameMl: editorial.nameMl, code: editorial.code })
        .replace(/\s+/g, " ")
        .trim();

  const refreshHistory = async () => {
    try {
      const res = await fetch(
        `/api/draws?type=history&code=${lotteryCode}`,
      );
      const json = await res.json();
      if (json.success && Array.isArray(json.results)) {
        const fresh = resolveFreshDraws(drawFreshness, json.results, json.generatedAt);
        // Merge (not replace) so a live draw missing from an older cached copy stays visible.
        setDrawHistory((prev) => mergeDrawLists(fresh, prev));
      }
    } catch (err: unknown) {
      // Background refresh: the server-rendered history stays on screen.
      console.error("[lottery] history refresh failed", err instanceof Error ? err.message : String(err));
    }
  };

  useEffect(() => {
    // Live window + visible tab only (lib/liveRealtime.ts).
    const buildChannel = (client: SupabaseClient) => client
      .channel(`realtime-lottery-history-${lotteryCode}-${Date.now()}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "draw_results",
        },
        (payload) => {
          const live = drawFromRealtimePayload(payload);
          if (
            live &&
            live.draw.lottery_code.toUpperCase() === lotteryCode.toUpperCase()
          ) {
            try {
              // Stamped with the commit time so an older cached refetch can't replace it.
              const item = resolveFreshDraw(drawFreshness, live.draw, live.at);

              setDrawHistory((prev) => {
                const filtered = prev.filter(
                  (d) => d.id !== item.id && d.draw_date !== item.draw_date,
                );
                const updated = [item, ...filtered];
                return updated.sort(
                  (a, b) =>
                    new Date(b.draw_date).getTime() -
                    new Date(a.draw_date).getTime(),
                );
              });
            } catch {
              refreshHistory();
            }
          }
        },
      );
    // Only on this lottery's draw day (weekly weekday or confirmed bumper date): on other days
    // its results can't change live, so the page holds no realtime connection.
    const isDrawDayToday = () => {
      const { date, weekday } = getISTToday();
      return lotteryInfo.day === weekday || lotteryDbMeta?.draw_date === date;
    };
    const disposeChannel = startGatedChannel({
      build: buildChannel,
      onResync: refreshHistory,
      isRelevant: isDrawDayToday,
    });

    let lastVisTime = 0;
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        const now = Date.now();
        if (now - lastVisTime > 60000) {
          lastVisTime = now;
          refreshHistory();
        }
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      disposeChannel();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [lotteryCode, drawFreshness, lotteryInfo.day, lotteryDbMeta?.draw_date]);


  const handleViewModeChange = (
    _event: React.MouseEvent<HTMLElement>,
    newMode: "table" | "grid" | null,
  ) => {
    if (newMode !== null) {
      setViewMode(newMode);
    }
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedDraws = filteredDraws.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const otherWeekly = WEEKLY_LOTTERIES.filter((l) => l.code !== lotteryCode);

  return (
    <Box
      sx={{
        bgcolor: "#F8FAFC",
        color: "#0F172A",
        minHeight: "100vh",
        py: { xs: 2.5, sm: 4, md: 5 },
      }}
    >
      {/* Fluid full-width container with generous padding (no max-width restriction) */}
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4, lg: 5 } }}>
        {/* Breadcrumb Navigation */}
        <Box sx={{ mb: 2.5 }}>
          <Breadcrumbs
            separator={
              <NavigateNextIcon fontSize="small" sx={{ color: "#94A3B8" }} />
            }
            aria-label={t("breadcrumbLabel")}
          >
            <Link
              href="/"
              style={{
                color: "#64748B",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.875rem",
              }}
            >
              {tc("home")}
            </Link>
            <Typography
              sx={{
                color: "#0B3C5D",
                fontWeight: 700,
                fontSize: "0.875rem",
              }}
            >
              {name}
              {/* The Malayalam name only adds something next to a name in another language. */}
              {lotteryInfo.nameMl && <span lang="ml">{` (${lotteryInfo.nameMl})`}</span>}{" "}
              {t("resultTodaySuffix")}
            </Typography>
          </Breadcrumbs>
        </Box>

        {/* ============================================================== */}
        {/* TOP SECTION: H1 Title Header + Quick Specs & Table Toggle     */}
        {/* ============================================================== */}
        <Box sx={{ mb: 3 }}>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
              mb: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 2, sm: 2.5 },
                maxWidth: { xs: "100%", md: "75%" },
              }}
            >
              {getLotteryLogoThumb(lotteryCode) && (
                <Box
                  sx={{
                    width: { xs: 64, sm: 76, md: 84 },
                    height: { xs: 64, sm: 76, md: 84 },
                    borderRadius: "16px",
                    overflow: "hidden",
                    border: "2px solid #E2E8F0",
                    boxShadow: "0 6px 16px rgba(11, 60, 93, 0.1)",
                    flexShrink: 0,
                    bgcolor: "#FFFFFF",
                  }}
                >
                  <img
                    src={getLotteryLogoThumb(lotteryCode)!}
                    alt={logoAlt(lotteryCode, lotteryInfo.name, lotteryInfo.day)}
                    width={84}
                    height={84}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              )}

              <Box sx={{ minWidth: 0 }}>
                <Box
                  sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 0.75 }}
                >
                  <Chip
                    // Bumpers share the "BR" series, so show the draw number (BR-113) instead.
                    label={t("codeChip", { code: upcomingDrawCode ?? (isBumper ? latestDraw?.draw_code : undefined) ?? editorial.code })}
                    size="small"
                    sx={{
                      ...WRAP_CHIP_SX,
                      bgcolor: "#EFF6FF",
                      color: "#1E40AF",
                      fontWeight: 800,
                      fontSize: "0.725rem",
                    }}
                  />
                  <Chip
                    label={t("drawDayChip", { day: localDay })}
                    size="small"
                    sx={{
                      ...WRAP_CHIP_SX,
                      bgcolor: "#F8FAFC",
                      color: "#334155",
                      fontWeight: 700,
                      fontSize: "0.725rem",
                      border: "1px solid #E2E8F0",
                    }}
                  />
                  {isUpcomingConfirmedDraw && (
                    <Chip
                      label={t("confirmedDrawChip", { date: confirmedFormattedDate || confirmedDrawDate })}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#FEF3C7",
                        color: "#92400E",
                        fontWeight: 800,
                        fontSize: "0.725rem",
                        border: "1px solid #FCD34D",
                      }}
                    />
                  )}
                </Box>

                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    fontWeight: 900,
                    color: "#0F172A",
                    fontSize: { xs: "1.35rem", sm: "1.75rem", md: "2.15rem" },
                    lineHeight: 1.25,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {h1Title}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "#64748B",
                    mt: 0.5,
                    fontSize: { xs: "0.825rem", sm: "0.925rem" },
                  }}
                >
                  {`${t("drawDay")}: `}<strong>{localDay}</strong>{` | ${t("drawTimeLabel")}: `}
                  <strong>
                    {lotteryInfo.is_bumper
                      ? "2:00 PM"
                      : "3:00 PM"}
                  </strong>
                  {` | ${tc("prize1st")}: `}
                  <strong style={{ color: "#0B3C5D" }}>{jackpotAmount}</strong>
                  {` | ${tc("ticket")}: `}<strong>{ticketPrice}</strong>{` | ${t("venue")}: `}
                  <strong>{t("venueShort")}</strong>
                </Typography>
              </Box>
            </Box>

            {/* Table / Grid Toggle */}
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={handleViewModeChange}
              size="small"
              aria-label={t("viewToggleLabel")}
              sx={{
                bgcolor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "8px",
                width: { xs: "100%", sm: "auto" },
              }}
            >
              <ToggleButton
                value="table"
                sx={{
                  px: 2.25,
                  py: 1,
                  flex: { xs: 1, sm: "initial" },
                  fontWeight: 700,
                  fontSize: "0.825rem",
                  "&.Mui-selected": { bgcolor: "#EFF6FF", color: "#0B3C5D" },
                }}
              >
                <ViewListIcon fontSize="small" sx={{ mr: 1 }} /> {t("tableView")}
              </ToggleButton>
              <ToggleButton
                value="grid"
                sx={{
                  px: 2.25,
                  py: 1,
                  flex: { xs: 1, sm: "initial" },
                  fontWeight: 700,
                  fontSize: "0.825rem",
                  "&.Mui-selected": { bgcolor: "#EFF6FF", color: "#0B3C5D" },
                }}
              >
                <ViewModuleIcon fontSize="small" sx={{ mr: 1 }} /> {t("gridView")}
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>

        {/* ============================================================== */}
        {/* UPCOMING ANNOUNCED DRAW BANNER (Confirmed Bumper / Next Draw)  */}
        {/* ============================================================== */}
        {isUpcomingConfirmedDraw && lotteryDbMeta?.draw_date && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3 },
              mb: 3,
              borderRadius: "16px",
              border: "2px solid #F59E0B",
              bgcolor: "#FFFDF0",
              boxShadow: "0 4px 20px rgba(245, 158, 11, 0.12)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box sx={{ maxWidth: { xs: "100%", md: "75%" } }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  flexWrap: "wrap",
                  mb: 1,
                }}
              >
                <Chip
                  label={
                    lotteryDbMeta.draw_date === todayISTDate
                      ? `👑 ${t("drawsToday")}`
                      : `👑 ${t("drawAnnounced", { date: confirmedFormattedDate || lotteryDbMeta.draw_date })}`
                  }
                  size="small"
                  sx={{
                    ...WRAP_CHIP_SX,
                    bgcolor: "#FEF3C7",
                    color: "#92400E",
                    fontWeight: 900,
                    fontSize: "0.75rem",
                    border: "1px solid #F59E0B",
                  }}
                />
                {isBumper && (
                  <Chip
                    label={t("governmentBumper")}
                    size="small"
                    sx={{
                      ...WRAP_CHIP_SX,
                      bgcolor: "#EFF6FF",
                      color: "#1D4ED8",
                      fontWeight: 800,
                      fontSize: "0.72rem",
                    }}
                  />
                )}
                {upcomingDrawCode && (
                  <Chip
                    label={t("drawNumberChip", { code: upcomingDrawCode })}
                    size="small"
                    sx={{
                      ...WRAP_CHIP_SX,
                      bgcolor: "#0B3C5D",
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "0.72rem",
                    }}
                  />
                )}
                {daysRemaining !== null && daysRemaining > 0 && (
                  <Chip
                    label={`⏳ ${daysRemaining === 1 ? t("daysToDrawOne") : t("daysToDrawMany", { count: daysRemaining })}`}
                    size="small"
                    sx={{
                      ...WRAP_CHIP_SX,
                      bgcolor: "#FFFFFF",
                      color: "#B45309",
                      fontWeight: 800,
                      fontSize: "0.72rem",
                      border: "1px solid #FCD34D",
                    }}
                  />
                )}
              </Box>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 900,
                  color: "#78350F",
                  fontSize: { xs: "1.25rem", sm: "1.5rem" },
                  letterSpacing: "-0.01em",
                }}
              >
                {t("nextScheduledDraw", { date: confirmedFormattedDate || lotteryDbMeta.draw_date })}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#92400E",
                  fontWeight: 600,
                  mt: 0.5,
                  fontSize: { xs: "0.85rem", sm: "0.925rem" },
                }}
              >
                {`${t("drawTimeLabel")}: `}
                <strong>
                  {lotteryDbMeta.draw_time ||
                    (isBumper ? "2:00 PM" : "3:00 PM")}
                </strong>
                {` | ${tc("prize1st")}: `}
                <strong style={{ color: "#92400E" }}>{jackpotAmount}</strong>
                {` | ${t("ticketPriceLabel")}: `}<strong>{ticketPrice}</strong>{` | ${t("venue")}: `}
                <strong>{t("venueShort")}</strong>
              </Typography>
            </Box>

            <Button
              component={Link}
              href={`/${lotterySlug}/${lotteryDbMeta.draw_date}`}
              variant="contained"
              sx={{
                bgcolor: "#D97706",
                color: "#FFFFFF",
                fontWeight: 800,
                borderRadius: "8px",
                px: 3,
                py: 1.25,
                textTransform: "none",
                fontSize: "0.925rem",
                boxShadow: "0 2px 8px rgba(217, 119, 6, 0.3)",
                "&:hover": {
                  bgcolor: "#B45309",
                },
              }}
            >
              {t("viewDrawDetails")}
            </Button>
          </Paper>
        )}

        {/* NEXT WEEKLY DRAW: plain link to the upcoming draw page (countdown, prize structure). */}
        {nextWeeklyDraw && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 2.25 },
              mb: 2,
              borderRadius: "14px",
              border: "1.5px solid #FCD34D",
              bgcolor: "#FFFDF0",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1.5,
            }}
          >
            <Box>
              <Typography
                variant="caption"
                sx={{ color: "#92400E", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.5px" }}
              >
                ⏳ {t("nextDrawCaption")}
              </Typography>
              <Typography sx={{ color: "#0B3C5D", fontWeight: 900, fontSize: { xs: "1rem", sm: "1.15rem" } }}>
                {t("nextDrawTitle", {
                  name,
                  code: nextWeeklyDraw.drawCode ?? lotteryCode,
                  date: nextWeeklyDraw.dottedDate,
                })}
              </Typography>
            </Box>
            <Button
              component={Link}
              href={getLotteryUrl(lotterySlug, nextWeeklyDraw.date)}
              variant="contained"
              sx={{
                bgcolor: "#0B3C5D",
                color: "#FFFFFF",
                fontWeight: 800,
                borderRadius: "8px",
                "&:hover": { bgcolor: "#07273D" },
              }}
            >
              {t("nextDrawLink", { date: nextWeeklyDraw.dottedDate })}
            </Button>
          </Paper>
        )}

        {/* ============================================================== */}
        {/* LATEST DRAW: Sleek Compact Banner                              */}
        {/* ============================================================== */}
        {latestDraw && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 2.25, md: 2.5 },
              mb: 3,
              borderRadius: "14px",
              background:
                "linear-gradient(135deg, #071E33 0%, #0B3C5D 60%, #082D4A 100%)",
              color: "#FFFFFF",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow: "0 8px 24px rgba(11, 60, 93, 0.16)",
            }}
          >
            <Grid
              container
              spacing={2}
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              {/* Left Column: Draw Info */}
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 0.5,
                  }}
                >
                  <Chip
                    // Before an announced bumper, the newest recorded draw is last year's edition.
                    label={isBumper && isUpcomingConfirmedDraw ? t("lastEdition") : t("latestDraw")}
                    size="small"
                    sx={{
                      ...WRAP_CHIP_SX,
                      fontSize: "0.65rem",
                      fontWeight: 900,
                      bgcolor: "rgba(16, 185, 129, 0.2)",
                      color: "#34D399",
                      border: "1px solid rgba(16, 185, 129, 0.4)",
                    }}
                  />
                  <Chip
                    label={latestDraw.draw_code}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: "0.65rem",
                      fontWeight: 800,
                      bgcolor: "rgba(255, 255, 255, 0.1)",
                      color: "#BAE6FD",
                    }}
                  />
                </Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 900,
                    color: "#FFFFFF",
                    fontSize: { xs: "1.15rem", sm: "1.35rem" },
                    lineHeight: 1.2,
                  }}
                >
                  {drawName(latestDraw)}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "rgba(255, 255, 255, 0.75)",
                    display: "block",
                    mt: 0.25,
                  }}
                >
                  📅 <strong>{latestDraw.draw_date}</strong>{` • ${t("venueShort")}`}
                </Typography>
              </Grid>

              {/* Center Column: 1st Prize Ticket */}
              <Grid size={{ xs: 12, sm: 6, md: 5 }}>
                <Box
                  sx={{
                    p: { xs: 1.25, sm: 1.5 },
                    borderRadius: "10px",
                    bgcolor: "rgba(0, 0, 0, 0.25)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1.5,
                  }}
                >
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#FBBF24",
                        fontWeight: 800,
                        fontSize: "0.7rem",
                        textTransform: "uppercase",
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <EmojiEventsIcon
                        sx={{ fontSize: 15, color: "#FBBF24" }}
                      />
                      {(() => {
                        // English weekly pages keep their original label: the lottery's jackpot.
                        if (!lotteryInfo.is_bumper) return `${tc("prize1st")} (${jackpotAmount})`;
                        // The draw's own amount: an old bumper draw (e.g. BR-107, ₹20 crore) must not
                        // show this year's jackpot. Weekly draws all share one jackpot, so fall back there.
                        const firstPrize =
                          formatPrizeAmount(latestDraw.prizes?.amounts?.["1st"]) ??
                          (lotteryInfo.is_bumper ? undefined : jackpotAmount);
                        return firstPrize ? `${tc("prize1st")} (${amount(firstPrize)})` : tc("prize1st");
                      })()}
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{
                        fontFamily: "monospace",
                        fontWeight: 900,
                        color: "#FFFFFF",
                        fontSize: { xs: "1.35rem", sm: "1.65rem" },
                        letterSpacing: "0.08em",
                        lineHeight: 1.2,
                        mt: 0.25,
                      }}
                    >
                      {latestDraw.first?.ticket || t("pendingUpper")}
                    </Typography>
                  </Box>

                  <Box sx={{ textAlign: "right" }}>
                    <Chip
                      label={t("official")}
                      size="small"
                      sx={{
                        ...WRAP_CHIP_SX,
                        minHeight: 18,
                        fontSize: "0.6rem",
                        fontWeight: 800,
                        bgcolor: "rgba(16, 185, 129, 0.2)",
                        color: "#6EE7B7",
                        mb: 0.5,
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        color: "rgba(255, 255, 255, 0.7)",
                        display: "block",
                        fontSize: "0.725rem",
                      }}
                    >
                      📍 {latestDraw.first?.location || t("kerala")}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              {/* Right Column: Compact Action Button */}
              <Grid
                size={{ xs: 12, md: 3 }}
                sx={{ textAlign: { xs: "left", md: "right" } }}
              >
                <Button
                  component={Link}
                  href={getLotteryUrl(lotterySlug, latestDraw.draw_date)}
                  variant="contained"
                  fullWidth
                  endIcon={<VisibilityIcon />}
                  sx={{
                    bgcolor: "#0284C7",
                    color: "#FFFFFF",
                    fontWeight: 800,
                    borderRadius: "10px",
                    py: 1.3,
                    px: 2,
                    fontSize: "0.875rem",
                    textTransform: "none",
                    boxShadow: "0 4px 14px rgba(2, 132, 199, 0.35)",
                    "&:hover": {
                      bgcolor: "#0369A1",
                    },
                  }}
                >
                  {t("viewFullResult")}
                </Button>
              </Grid>
            </Grid>
          </Paper>
        )}

        {/* Compact banner between the latest result and the draw search: short shapes only, with a
            clear gap from the "View Full Result" button above and the search box below */}
        {latestDraw && <DisplayAd variant="lotteryBanner" framed sx={{ mt: { xs: 3.5, md: 4 }, mb: { xs: 3.5, md: 4 } }} />}

        {/* ============================================================== */}
        {/* Results Table & Live Filter                                    */}
        {/* ============================================================== */}
        <Box sx={{ mb: 4 }}>
          {/* Filter Bar */}
          <Paper
            elevation={0}
            sx={{
              p: 2,
              mb: 2,
              borderRadius: "12px",
              border: "1px solid #E2E8F0",
              bgcolor: "#FFFFFF",
            }}
          >
            <Grid container spacing={2} sx={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, sm: 8, md: 7 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder={t("searchPlaceholder")}
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  slotProps={{
                    htmlInput: { "aria-label": t("searchLabel") },
                    input: {
                      startAdornment: (
                        <SearchIcon
                          fontSize="small"
                          sx={{ color: "#94A3B8", mr: 1 }}
                        />
                      ),
                    },
                  }}
                />
              </Grid>

              <Grid
                size={{ xs: 12, sm: 4, md: 5 }}
                sx={{
                  textAlign: { xs: "left", sm: "right" },
                  color: "#64748B",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                }}
              >
                {fillNode(t("showingResults"), "count", <strong>{filteredDraws.length}</strong>)}
              </Grid>
            </Grid>
          </Paper>

          {/* Results Table / Grid */}
          {filteredDraws.length === 0 ? (
            <Paper
              elevation={0}
              sx={{
                p: 5,
                textAlign: "center",
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
              }}
            >
              <Typography variant="h6" sx={{ color: "#334155", mb: 1 }}>
                {t("noResultsTitle")}
              </Typography>
              <Typography variant="body2" sx={{ color: "#64748B" }}>
                {searchFilter
                  ? t("noResultsQuery", { query: searchFilter })
                  : t("noResultsIndexed")}
              </Typography>
            </Paper>
          ) : viewMode === "table" ? (
            <Paper
              elevation={0}
              sx={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                overflow: "hidden",
                bgcolor: "#FFFFFF",
              }}
            >
              <TableContainer>
                <Table sx={{ minWidth: 650 }}>
                  <TableHead sx={{ bgcolor: "#F8FAFC" }}>
                    <TableRow>
                      <TableCell
                        sx={{
                          fontWeight: 800,
                          color: "#334155",
                          fontSize: "0.825rem",
                          textTransform: "uppercase",
                        }}
                      >
                        {t("drawDateHeader")}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 800,
                          color: "#334155",
                          fontSize: "0.825rem",
                          textTransform: "uppercase",
                        }}
                      >
                        {t("drawCodeAndName")}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 800,
                          color: "#334155",
                          fontSize: "0.825rem",
                          textTransform: "uppercase",
                        }}
                      >
                        {t("firstPrizeTicket")}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 800,
                          color: "#334155",
                          fontSize: "0.825rem",
                          textTransform: "uppercase",
                        }}
                      >
                        {tc("location")}
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{
                          fontWeight: 800,
                          color: "#334155",
                          fontSize: "0.825rem",
                          textTransform: "uppercase",
                        }}
                      >
                        {t("action")}
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {paginatedDraws.map((draw) => (
                      <TableRow
                        key={draw.draw_date}
                        hover
                        onClick={() =>
                          router.push(
                            getLotteryUrl(lotterySlug, draw.draw_date),
                          )
                        }
                        sx={{
                          cursor: "pointer",
                          transition: "background-color 0.15s",
                        }}
                      >
                        <TableCell sx={{ fontWeight: 700, color: "#0F172A", whiteSpace: "nowrap" }}>
                          📅 {draw.draw_date}
                        </TableCell>
                        <TableCell>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              flexWrap: "wrap",
                              gap: 1,
                            }}
                          >
                            <Chip
                              label={draw.draw_code}
                              size="small"
                              sx={{
                                height: 22,
                                fontSize: "0.725rem",
                                fontWeight: 800,
                                bgcolor: "#EFF6FF",
                                color: "#1D4ED8",
                              }}
                            />
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, color: "#334155" }}
                            >
                              {drawName(draw)}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          {draw.first?.ticket ? (
                            <Typography
                              variant="body2"
                              sx={{
                                fontFamily: "monospace",
                                fontWeight: 800,
                                color: "#0B3C5D",
                                fontSize: "0.95rem",
                                letterSpacing: "0.05em",
                              }}
                            >
                              {draw.first.ticket}
                            </Typography>
                          ) : (
                            <Typography
                              variant="body2"
                              sx={{ color: "#94A3B8" }}
                            >
                              {t("pending")}
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell sx={{ color: "#475569" }}>
                          {draw.first?.location || t("notAvailable")}
                        </TableCell>
                        <TableCell align="right">
                          <Button
                            component={Link}
                            prefetch={false}
                            href={getLotteryUrl(lotterySlug, draw.draw_date)}
                            size="small"
                            variant="outlined"
                            endIcon={<VisibilityIcon fontSize="small" />}
                            onClick={(e) => e.stopPropagation()}
                            sx={{
                              borderRadius: "6px",
                              borderColor: "#E2E8F0",
                              color: "#334155",
                              textTransform: "none",
                              fontWeight: 700,
                              "&:hover": {
                                borderColor: "#0B3C5D",
                                bgcolor: "#EFF6FF",
                                color: "#0B3C5D",
                              },
                            }}
                          >
                            {t("viewResults")}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              <TablePagination
                rowsPerPageOptions={[10, 25, 50, 100]}
                component="div"
                count={filteredDraws.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                {...paginationLabels}
                sx={{ ...PAGINATION_WRAP_SX, borderTop: "1px solid #E2E8F0" }}
              />
            </Paper>
          ) : (
            /* Grid View */
            <>
              <Grid container spacing={2}>
                {paginatedDraws.map((draw) => (
                  <Grid
                    size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                    key={draw.draw_date}
                  >
                    <Card
                      elevation={0}
                      sx={{
                        borderRadius: "12px",
                        border: "1px solid #E2E8F0",
                        height: "100%",
                        transition: "all 0.2s ease-in-out",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.06)",
                          borderColor: "#0B3C5D",
                        },
                      }}
                    >
                      <CardActionArea
                        component={Link}
                        prefetch={false}
                        href={getLotteryUrl(lotterySlug, draw.draw_date)}
                        sx={{ p: 2.5, height: "100%" }}
                      >
                        <CardContent sx={{ p: 0 }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "flex-start",
                              mb: 1.5,
                            }}
                          >
                            <Typography
                              variant="caption"
                              sx={{
                                color: "#64748B",
                                fontWeight: 800,
                                textTransform: "uppercase",
                              }}
                            >
                              📅 {draw.draw_date}
                            </Typography>
                            <Chip
                              label={draw.draw_code}
                              size="small"
                              sx={{
                                bgcolor: "#EFF6FF",
                                color: "#1D4ED8",
                                fontWeight: 800,
                                borderRadius: "4px",
                                fontSize: "0.75rem",
                              }}
                            />
                          </Box>

                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 800,
                              color: "#0F172A",
                              mb: 2,
                              fontSize: "1.05rem",
                            }}
                          >
                            {drawName(draw)}
                          </Typography>

                          <Box
                            sx={{
                              bgcolor: "#F8FAFC",
                              p: 1.5,
                              borderRadius: "8px",
                              border: "1px solid #E2E8F0",
                              mb: 2,
                            }}
                          >
                            <Typography
                              variant="caption"
                              sx={{
                                color: "#64748B",
                                fontWeight: 700,
                                display: "block",
                              }}
                            >
                              {t("firstPrizeWinningTicket")}
                            </Typography>
                            <Typography
                              variant="body1"
                              sx={{
                                fontFamily: "monospace",
                                fontWeight: 900,
                                color: "#0B3C5D",
                                fontSize: "1.15rem",
                                letterSpacing: "0.05em",
                                mt: 0.5,
                              }}
                            >
                              {draw.first?.ticket || t("pending")}
                            </Typography>
                          </Box>

                          <Typography
                            variant="caption"
                            sx={{ color: "#64748B", display: "block" }}
                          >
                            {`${tc("location")}: `}
                            <strong style={{ color: "#0F172A" }}>
                              {draw.first?.location || t("kerala")}
                            </strong>
                          </Typography>

                          <Button
                            fullWidth
                            size="small"
                            variant="text"
                            endIcon={<VisibilityIcon fontSize="small" />}
                            sx={{
                              mt: 2,
                              textTransform: "none",
                              color: "#0B3C5D",
                              fontWeight: 800,
                            }}
                          >
                            {t("viewFullBreakdown")}
                          </Button>
                        </CardContent>
                      </CardActionArea>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
                <TablePagination
                  rowsPerPageOptions={[10, 25, 50, 100]}
                  component="div"
                  count={filteredDraws.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  {...paginationLabels}
                  sx={PAGINATION_WRAP_SX}
                />
              </Box>
            </>
          )}
        </Box>

        {/* ============================================================== */}
        {/* EDITORIAL CONTENT & FAQS: Single Unified Comprehensive Card   */}
        {/* ============================================================== */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 4, md: 5 },
            mb: 4,
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            bgcolor: "#FFFFFF",
          }}
        >
          {/* Section 1: Kerala Lottery Result Intro */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontWeight: 800,
                color: "#0F172A",
                fontSize: { xs: "1.3rem", sm: "1.65rem" },
                mb: 2,
              }}
            >
              {editorial.keralaResultHeading}
            </Typography>

            <Box
              sx={{
                color: "#334155",
                fontSize: "0.95rem",
                lineHeight: 1.8,
                mb: 2,
              }}
            >
              {editorial.keralaResultParagraphs.map((para, idx) => (
                <Typography
                  key={idx}
                  variant="body1"
                  sx={{
                    mb:
                      idx === editorial.keralaResultParagraphs.length - 1
                        ? 0
                        : 1.5,
                    color: "#334155",
                    fontSize: { xs: "0.925rem", sm: "1rem" },
                    lineHeight: 1.8,
                  }}
                >
                  {para}
                </Typography>
              ))}
            </Box>

            <Box
              sx={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.8 }}
            >
              {editorial.introParagraphs.map((para, idx) => (
                <Typography
                  key={idx}
                  variant="body1"
                  sx={{
                    mb: idx === editorial.introParagraphs.length - 1 ? 0 : 1.5,
                    color: "#475569",
                    fontSize: { xs: "0.925rem", sm: "1rem" },
                    lineHeight: 1.8,
                  }}
                >
                  {para}
                </Typography>
              ))}
            </Box>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#E2E8F0" }} />

          {/* Section 2: [Name] Lottery */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontWeight: 800,
                color: "#0F172A",
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
                mb: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <ConfirmationNumberIcon sx={{ color: "#0B3C5D" }} />
              {editorial.lotterySectionHeading}
            </Typography>

            {editorial.lotterySectionParagraphs.map((para, idx) => (
              <Typography
                key={idx}
                variant="body1"
                sx={{
                  mb:
                    idx === editorial.lotterySectionParagraphs.length - 1
                      ? 0
                      : 1.5,
                  color: "#334155",
                  fontSize: { xs: "0.925rem", sm: "1rem" },
                  lineHeight: 1.8,
                }}
              >
                {para}
              </Typography>
            ))}
          </Box>

          <Divider sx={{ my: 4, borderColor: "#E2E8F0" }} />

          {/* Section 3: About [Name] Lottery & Venue */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontWeight: 800,
                color: "#0F172A",
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
                mb: 2,
              }}
            >
              {editorial.aboutHeading}
            </Typography>

            {editorial.aboutParagraphs.map((para, idx) => (
              <Typography
                key={idx}
                variant="body1"
                sx={{
                  mb: idx === editorial.aboutParagraphs.length - 1 ? 0 : 1.5,
                  color: "#334155",
                  fontSize: { xs: "0.925rem", sm: "1rem" },
                  lineHeight: 1.8,
                }}
              >
                {para}
              </Typography>
            ))}

            {/* Venue Callout Sub-block */}
            <Box sx={{ mt: 3 }}>
              <Typography
                variant="h3"
                component="h3"
                sx={{
                  fontWeight: 800,
                  color: "#0F172A",
                  fontSize: "1.15rem",
                  mb: 1.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <LocationOnIcon sx={{ color: "#E11D48" }} />
                {editorial.drawVenueHeading}
              </Typography>

              <Box
                sx={{
                  p: 2.25,
                  borderRadius: "12px",
                  bgcolor: "#FFF1F2",
                  border: "1px solid #FFE4E6",
                  mb: 2,
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 800, color: "#9F1239" }}
                >
                  📍 {editorial.venueDetails.name},{" "}
                  {editorial.venueDetails.location}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#BE123C", mt: 0.5, fontWeight: 600 }}
                >
                  {`${editorial.venueDetails.city}, ${editorial.venueDetails.state} • ${t("drawTimeLabel")}: `}
                  <strong>{editorial.venueDetails.drawTime}</strong>
                  {` (${editorial.venueDetails.drawDay})`}
                </Typography>
              </Box>

              {editorial.drawVenueParagraphs.map((para, idx) => (
                <Typography
                  key={idx}
                  variant="body2"
                  sx={{
                    mb:
                      idx === editorial.drawVenueParagraphs.length - 1 ? 0 : 1,
                    color: "#475569",
                    fontSize: "0.925rem",
                    lineHeight: 1.7,
                  }}
                >
                  {para}
                </Typography>
              ))}
            </Box>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#E2E8F0" }} />

          {/* Section 4: Kerala State Lotteries Results (with Internal Link) */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontWeight: 800,
                color: "#0F172A",
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
                mb: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <MonetizationOnIcon sx={{ color: "#0B3C5D" }} />
              {editorial.keralaStateLotteriesResultsHeading}
            </Typography>

            {editorial.keralaStateLotteriesResultsParagraphs.map(
              (para, idx) => (
                <Typography
                  key={idx}
                  variant="body1"
                  sx={{
                    mb:
                      idx ===
                      editorial.keralaStateLotteriesResultsParagraphs.length - 1
                        ? 0
                        : 1.5,
                    color: "#334155",
                    fontSize: { xs: "0.925rem", sm: "1rem" },
                    lineHeight: 1.8,
                  }}
                >
                  {idx === 0 ? (
                    fillNode(
                      t("stateResultsParagraph"),
                      "link",
                      <Link
                        href="/"
                        style={{
                          color: "#0B3C5D",
                          fontWeight: 700,
                          textDecoration: "underline",
                        }}
                      >
                        {t("stateResultsLink")}
                      </Link>,
                    )
                  ) : (
                    para
                  )}
                </Typography>
              ),
            )}
          </Box>

          <Divider sx={{ my: 4, borderColor: "#E2E8F0" }} />

          {/* Section 5: Weekly Lottery Scheme Details */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontWeight: 800,
                color: "#0F172A",
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
                mb: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <AccessTimeIcon sx={{ color: "#0B3C5D" }} />
              {editorial.weeklyLotteryHeading}
            </Typography>

            {editorial.weeklyLotteryParagraphs.map((para, idx) => (
              <Typography
                key={idx}
                variant="body1"
                sx={{
                  mb:
                    idx === editorial.weeklyLotteryParagraphs.length - 1
                      ? 0
                      : 1.5,
                  color: "#334155",
                  fontSize: { xs: "0.925rem", sm: "1rem" },
                  lineHeight: 1.8,
                }}
              >
                {para}
              </Typography>
            ))}
          </Box>

          <Divider sx={{ my: 4, borderColor: "#E2E8F0" }} />

          {/* Section 6: Ticket Price & Prize Structure Table */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h3"
              component="h3"
              sx={{
                fontWeight: 800,
                color: "#0F172A",
                fontSize: { xs: "1.2rem", sm: "1.4rem" },
                mb: 2,
              }}
            >
              {editorial.ticketPriceHeading}
            </Typography>

            <Box sx={{ mb: 2.5 }}>
              {editorial.ticketPriceParagraphs.map((para, idx) => (
                <Typography
                  key={idx}
                  variant="body2"
                  sx={{
                    mb:
                      idx === editorial.ticketPriceParagraphs.length - 1
                        ? 0
                        : 1.5,
                    color: "#475569",
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                  }}
                >
                  {para}
                </Typography>
              ))}
            </Box>

            {/* Full-width Prize Categories Table */}
            <TableContainer
              sx={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                overflowX: "auto",
                mb: 3,
              }}
            >
              <Table>
                <TableHead sx={{ bgcolor: "#F8FAFC" }}>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontWeight: 800,
                        color: "#334155",
                        fontSize: "0.825rem",
                        textTransform: "uppercase",
                      }}
                    >
                      {t("prizeCategory")}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        fontWeight: 800,
                        color: "#334155",
                        fontSize: "0.825rem",
                        textTransform: "uppercase",
                      }}
                    >
                      {t("prizeAmount")}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {editorial.prizes.map((p, idx) => (
                    <TableRow
                      key={idx}
                      sx={{
                        bgcolor:
                          idx === 0
                            ? "#FEF3C7"
                            : idx % 2 === 1
                              ? "#F8FAFC"
                              : "transparent",
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell
                        sx={{
                          fontWeight: idx === 0 ? 800 : 600,
                          color: idx === 0 ? "#78350F" : "#334155",
                          fontSize: "0.9rem",
                        }}
                      >
                        {idx === 0 ? `🏆 ${p.category}` : p.category}
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{
                          fontWeight: 800,
                          color: idx === 0 ? "#92400E" : "#0B3C5D",
                          fontSize: "0.95rem",
                        }}
                      >
                        {p.amount}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <Divider sx={{ my: 4, borderColor: "#E2E8F0" }} />

          {/* Section 7: Codes and Series */}
          <Box sx={{ mb: editorial.faqItems?.length ? 4 : 0 }}>
            <Typography
              variant="h3"
              component="h3"
              sx={{
                fontWeight: 800,
                color: "#0F172A",
                fontSize: { xs: "1.2rem", sm: "1.4rem" },
                mb: 2,
              }}
            >
              {editorial.codesAndSeriesHeading}
            </Typography>

            {editorial.codesAndSeriesParagraphs.map((para, idx) => (
              <Typography
                key={idx}
                variant="body2"
                sx={{
                  mb: 1.5,
                  color: "#475569",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                }}
              >
                {para}
              </Typography>
            ))}

            {/* Series Chips Grid */}
            {editorial.seriesList && editorial.seriesList.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 800,
                    color: "#64748B",
                    display: "block",
                    mb: 1.5,
                    textTransform: "uppercase",
                    fontSize: "0.75rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {t("activeSeries")}
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {editorial.seriesList.map((s) => (
                    <Chip
                      key={s}
                      label={s}
                      size="small"
                      sx={{
                        fontWeight: 800,
                        bgcolor: "#F1F5F9",
                        color: "#0B3C5D",
                        border: "1px solid #CBD5E1",
                        fontFamily: "monospace",
                        fontSize: "0.85rem",
                        py: 0.5,
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Box>

          {/* Section 7b: Next bumper in the season (bumpers with editorial.nextBumper only) */}
          {editorial.nextBumper && (
            <>
              <Divider sx={{ my: 4, borderColor: "#E2E8F0" }} />
              <Box component="section" aria-labelledby="next-bumper-heading" sx={{ mb: 4 }}>
                <Typography
                  id="next-bumper-heading"
                  variant="h2"
                  component="h2"
                  sx={{
                    fontWeight: 800,
                    color: "#0F172A",
                    fontSize: { xs: "1.25rem", sm: "1.5rem" },
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <CalendarMonthIcon sx={{ color: "#0B3C5D" }} />
                  {editorial.nextBumper.heading}
                </Typography>

                {editorial.nextBumper.paragraphs.map((para, idx) => (
                  <Typography
                    key={idx}
                    variant="body1"
                    sx={{
                      mb: 1.5,
                      color: "#334155",
                      fontSize: { xs: "0.925rem", sm: "1rem" },
                      lineHeight: 1.8,
                    }}
                  >
                    {para}
                  </Typography>
                ))}

                <Box
                  component="dl"
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                    gap: 1.5,
                    m: 0,
                    mt: 2,
                  }}
                >
                  {editorial.nextBumper.facts.map(({ label, value }) => (
                    <Box
                      key={label}
                      sx={{
                        border: "1px solid #E2E8F0",
                        borderRadius: "10px",
                        bgcolor: "#F8FAFC",
                        px: 2,
                        py: 1.5,
                      }}
                    >
                      <Typography
                        component="dt"
                        sx={{
                          fontSize: "0.75rem",
                          fontWeight: 800,
                          color: "#64748B",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {label}
                      </Typography>
                      <Typography
                        component="dd"
                        sx={{ m: 0, fontWeight: 700, color: "#0F172A", fontSize: "0.95rem" }}
                      >
                        {value}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 2.5 }}>
                  <Button
                    component={Link}
                    href={getLotteryUrl(editorial.nextBumper.code)}
                    variant="contained"
                    endIcon={<NavigateNextIcon />}
                    sx={{ bgcolor: "#0B3C5D", fontWeight: 700, textTransform: "none" }}
                  >
                    {(() => {
                      const nextCode = editorial.nextBumper?.code ?? "";
                      const nextName = BUMPER_LOTTERIES.find(({ code }) => code === nextCode)?.name;
                      return nextName
                        ? t("nextBumperResults", { name: lotteryName(nextCode, nextName) })
                        : t("nextBumperResults", { name: t("nextBumperFallback") });
                    })()}
                  </Button>
                  <Button
                    component={Link}
                    href="/lotteries"
                    variant="outlined"
                    sx={{ color: "#0B3C5D", borderColor: "#0B3C5D", fontWeight: 700, textTransform: "none" }}
                  >
                    {t("bumperCalendar")}
                  </Button>
                </Box>
              </Box>
            </>
          )}

          {/* Section 8: Frequently Asked Questions */}
          {editorial.faqItems && editorial.faqItems.length > 0 && (
            <>
              <Divider sx={{ my: 4, borderColor: "#E2E8F0" }} />

              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 2,
                  }}
                >
                  <HelpIcon sx={{ color: "#0B3C5D" }} />
                  <Typography
                    variant="h2"
                    component="h2"
                    sx={{
                      fontWeight: 800,
                      color: "#0F172A",
                      fontSize: { xs: "1.25rem", sm: "1.5rem" },
                    }}
                  >
                    {t("faqHeading", { name })}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: "#64748B", mb: 2.5 }}>
                  {t("faqIntro", { name, code: lotteryInfo.code })}
                </Typography>

                {editorial.faqItems.map((item, idx) => (
                  <Accordion
                    key={idx}
                    elevation={0}
                    defaultExpanded={idx === 0}
                    sx={{
                      border: "1px solid #E2E8F0",
                      borderRadius: "10px !important",
                      mb: 1.5,
                      "&:before": { display: "none" },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: "#0B3C5D" }} />}
                      sx={{ fontWeight: 800, color: "#0F172A" }}
                    >
                      <Typography sx={{ fontWeight: 700, fontSize: "0.95rem" }}>
                        {item.question}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ pt: 0, color: "#334155" }}>
                      <Typography
                        variant="body2"
                        sx={{ lineHeight: 1.7, fontSize: "0.9rem" }}
                      >
                        {item.answer}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            </>
          )}
        </Paper>

        {/* ============================================================== */}
        {/* BUMPER WINNERS BY YEAR (server-rendered table, every edition)  */}
        {/* ============================================================== */}
        {pastBumperDraws.length > 0 && (
          <Paper
            elevation={0}
            component="section"
            aria-labelledby="bumper-winners-heading"
            sx={{
              mt: 4,
              p: { xs: 2.5, sm: 3.5 },
              borderRadius: "16px",
              border: "1px solid #E2E8F0",
              bgcolor: "#FFFFFF",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <EmojiEventsIcon sx={{ color: "#D97706" }} />
              <Typography
                id="bumper-winners-heading"
                variant="h2"
                sx={{ fontWeight: 800, color: "#0F172A", fontSize: { xs: "1.15rem", sm: "1.3rem" } }}
              >
                {t("pastWinnersHeading", { name })}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: "#64748B", mb: 2 }}>
              {t("pastWinnersIntro", { name, year: pastBumperDraws.at(-1)?.date.slice(0, 4) ?? "" })}
            </Typography>
            <TableContainer sx={{ border: "1px solid #E2E8F0", borderRadius: "10px" }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                    {[t("colDrawNo"), t("colDrawDate"), t("colFirstTicket"), t("colDistrict")].map((label) => (
                      <TableCell key={label} sx={{ fontWeight: 800, color: "#0F172A" }}>
                        {label}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pastBumperDraws.map(({ drawCode, date, ticket, district, hasPage }) => (
                    <TableRow key={drawCode}>
                      <TableCell sx={{ fontWeight: 700, color: "#0B3C5D", whiteSpace: "nowrap" }}>{drawCode}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}>
                        {hasPage ? (
                          <Link href={getLotteryUrl(lotterySlug, date)} style={{ color: "#0B3C5D", fontWeight: 600 }}>
                            {formatDate(date)}
                          </Link>
                        ) : (
                          formatDate(date)
                        )}
                      </TableCell>
                      <TableCell sx={{ fontFamily: "monospace", fontWeight: 700, whiteSpace: "nowrap" }}>{ticket}</TableCell>
                      <TableCell>{district ?? "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}

        {/* ============================================================== */}
        {/* CRAWLABLE HISTORICAL RESULTS INDEX & OTHER LOTTERIES           */}
        {/* ============================================================== */}
        {drawHistory.length > 0 && (
          <Paper
            elevation={0}
            component="nav"
            aria-label={t("indexLabel", { name })}
            sx={{
              mt: 4,
              p: { xs: 2.5, sm: 3.5 },
              borderRadius: "16px",
              border: "1px solid #E2E8F0",
              bgcolor: "#FFFFFF",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <CalendarMonthIcon sx={{ color: "#0B3C5D" }} />
              <Typography
                variant="h6"
                sx={{ fontWeight: 800, color: "#0F172A" }}
              >
                {t("indexHeading", { name })}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: "#64748B", mb: 2.5 }}>
              {t("indexIntro", { name, code: isBumper ? "BR" : lotteryInfo.code })}
            </Typography>

            <Grid container spacing={1.5}>
              {drawHistory.map((d) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={d.draw_date}>
                  <Box
                    component={Link}
                    href={getLotteryUrl(lotterySlug, d.draw_date)}
                    sx={{
                      display: "block",
                      p: 1.5,
                      borderRadius: "8px",
                      bgcolor: "#F8FAFC",
                      border: "1px solid #E2E8F0",
                      textDecoration: "none",
                      color: "inherit",
                      transition: "all 0.15s ease-in-out",
                      "&:hover": {
                        bgcolor: "#EFF6FF",
                        borderColor: "#3B82F6",
                        transform: "translateX(3px)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700, color: "#0B3C5D" }}
                      >
                        📅 {d.draw_date}
                      </Typography>
                      <Chip
                        label={d.draw_code}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          bgcolor: "#E2E8F0",
                        }}
                      />
                    </Box>
                    <Typography
                      variant="caption"
                      sx={{ color: "#64748B", display: "block", mt: 0.5 }}
                    >
                      {t("indexFirst", { ticket: d.first?.ticket || t("pending") })}{" "}
                      {d.first?.location ? `• ${d.first.location}` : ""}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
        )}

        {/* Cross-Link Other Kerala State Lotteries */}
        <Paper
          elevation={0}
          component="nav"
          aria-label={t("otherLabel")}
          sx={{
            mt: 4,
            p: { xs: 2.5, sm: 3.5 },
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            bgcolor: "#FFFFFF",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 800, color: "#0F172A", mb: 1 }}
          >
            {t("otherHeading")}
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748B", mb: 2 }}>
            {t("otherIntro")}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mb: 2 }}>
            {otherWeekly.map((item) => {
              const logo = getLotteryLogoThumb(item.code);
              return (
                <Button
                  key={item.code}
                  component={Link}
                  href={getLotteryUrl(item.code)}
                  variant="outlined"
                  size="small"
                  startIcon={
                    logo ? (
                      <Box
                        sx={{
                          width: 24,
                          height: 24,
                          borderRadius: "6px",
                          overflow: "hidden",
                          display: "inline-flex",
                          flexShrink: 0,
                        }}
                      >
                        <img
                          src={logo}
                          alt={logoAlt(item.code, item.name, item.day)}
                          loading="lazy"
                          width={24}
                          height={24}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </Box>
                    ) : null
                  }
                  sx={{
                    color: "#334155",
                    borderColor: "#E2E8F0",
                    textTransform: "none",
                    fontWeight: 700,
                    px: 1.5,
                    py: 0.8,
                    "&:hover": {
                      borderColor: "#0B3C5D",
                      bgcolor: "#F0F7FF",
                      color: "#0B3C5D",
                    },
                  }}
                >
                  {`${lotteryName(item.code, item.name)} (${drawDay(item.day)})`}
                </Button>
              );
            })}
          </Box>

          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: "#64748B",
              display: "block",
              mb: 1,
            }}
          >
            {t("bumperLotteries")}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
            {BUMPER_LOTTERIES.map((item) => (
              <Button
                key={item.code}
                component={Link}
                href={getLotteryUrl(item.code)}
                variant="outlined"
                size="small"
                sx={{
                  color: "#D97706",
                  borderColor: "#FDE68A",
                  bgcolor: "#FFFBEB",
                  textTransform: "none",
                  fontWeight: 700,
                  "&:hover": {
                    borderColor: "#D97706",
                    bgcolor: "#FEF3C7",
                  },
                }}
              >
                {`🏆 ${lotteryName(item.code, item.name)} (${amount(item.jackpot)})`}
              </Button>
            ))}
          </Box>
        </Paper>
        <RelatedBlogGuides lotteryCode={lotteryCode} lotteryName={lotteryInfo.name} {...relatedGuides} />
      </Container>
    </Box>
  );
}
