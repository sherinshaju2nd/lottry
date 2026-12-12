"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { LoadingRegion } from "@/components/skeletons/SkeletonKit";
import { AnalyticsContentSkeleton } from "@/components/skeletons/PageSkeletons";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";

// MUI Icons
import InsightsIcon from "@mui/icons-material/Insights";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import BarChartIcon from "@mui/icons-material/BarChart";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import type { PrizeData, StructuredDrawResult } from "@/lib/supabase";
import { fetchRecentDrawsFromApi } from "@/lib/drawsApiClient";
import AnalyticsAiQuickAsk, { ANALYTICS_SECTION_IDS } from "@/components/AnalyticsAiQuickAsk";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatIsoDate, formatNumber } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { localizedUrl } from "@/lib/i18n/paths";
import type { MessageKey } from "@/lib/i18n/messages";

const ANALYTICS_PATH = "/analytics";

/** English district names, matched against the 1st prize selling place. Labels: chart namespace. */
const KERALA_DISTRICTS = [
  "Thiruvananthapuram",
  "Kollam",
  "Pathanamthitta",
  "Alappuzha",
  "Kottayam",
  "Idukki",
  "Ernakulam",
  "Thrissur",
  "Palakkad",
  "Malappuram",
  "Kozhikode",
  "Wayanad",
  "Kannur",
  "Kasaragod",
] as const;

type District = (typeof KERALA_DISTRICTS)[number];

const districtKey = (name: District) => `district${name}` as const;

/** First Kerala district named in a selling place ("… Palakkad"), or null. */
const matchDistrict = (location: string | undefined): District | null => {
  const loc = location?.toLowerCase() ?? "";
  if (!loc || loc === "n/a" || loc === "pending") return null;
  return KERALA_DISTRICTS.find((dist) => loc.includes(dist.toLowerCase())) ?? null;
};

const OTHER_TIERS = ["2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th"] as const satisfies readonly (keyof PrizeData)[];

type PrizeTier = "1st" | (typeof OTHER_TIERS)[number];

const TIER_KEYS: Record<PrizeTier, MessageKey<"common">> = {
  "1st": "prize1st",
  "2nd": "prize2nd",
  "3rd": "prize3rd",
  "4th": "prize4th",
  "5th": "prize5th",
  "6th": "prize6th",
  "7th": "prize7th",
  "8th": "prize8th",
  "9th": "prize9th",
};

const isPublishedTicket = (ticket: string | undefined): ticket is string =>
  Boolean(ticket) && ticket !== "N/A" && ticket !== "pending";

/** Every published prize number of a draw, 1st to 9th prize (consolation repeats the 1st prize digits). */
const drawTickets = (draw: StructuredDrawResult): Array<{ tier: PrizeTier; ticket: string }> => {
  const first = draw.first?.ticket;
  return [
    ...(isPublishedTicket(first) ? [{ tier: "1st" as const, ticket: first }] : []),
    ...OTHER_TIERS.flatMap((tier) => {
      const list = draw.prizes?.[tier];
      return Array.isArray(list) ? list.map((ticket) => ({ tier, ticket: String(ticket) })) : [];
    }),
  ];
};

const onlyDigits = (value: string): string => value.replace(/\D/g, "");

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

const HORIZONS = [
  { key: "30", label: "horizon30" },
  { key: "90", label: "horizon90" },
  { key: "all", label: "horizonAll" },
] as const satisfies ReadonlyArray<{ key: string; label: MessageKey<"analytics"> }>;

type Horizon = (typeof HORIZONS)[number]["key"];

const QUICK_PICKS = [
  { num: "5593", bg: "#EEF2FF", text: "#2563EB", border: "#C7D2FE" },
  { num: "5866", bg: "#FEE2E2", text: "#DC2626", border: "#FECACA" },
  { num: "2749", bg: "#DCFCE7", text: "#16A34A", border: "#BBF7D0" },
  { num: "9924", bg: "#F3E8FF", text: "#9333EA", border: "#E9D5FF" },
  { num: "8712", bg: "#FEF3C7", text: "#D97706", border: "#FDE68A" },
  { num: "8860", bg: "#CCFBF1", text: "#0D9488", border: "#99F6E4" },
  { num: "0096", bg: "#FDF2F8", text: "#DB2777", border: "#FBCFE8" },
  { num: "1234", bg: "#EFF6FF", text: "#0284C7", border: "#BAE6FD" },
];

/** Chips holding translated text: let the label wrap instead of being cut with an ellipsis. */
const WRAP_CHIP_SX = {
  height: "auto",
  minHeight: 24,
  maxWidth: "100%",
  "& .MuiChip-label": { whiteSpace: "normal", overflowWrap: "anywhere", lineHeight: 1.35, py: 0.4 },
} as const;

/** Tab and range buttons: allow two lines for long Indic labels. */
const WRAP_BUTTON_SX = { whiteSpace: "normal", lineHeight: 1.25, textAlign: "center" } as const;

type CopyState = "idle" | "copied" | "failed";

const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : String(err));

export default function AnalyticsPage() {
  const locale = useLocale();
  const t = useT("analytics");
  const tc = useT("common");
  const tChart = useT("chart");
  const isEn = locale === "en";
  const fmt = useCallback((value: number) => formatNumber(locale, value), [locale]);

  const [draws, setDraws] = useState<StructuredDrawResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [horizon, setHorizon] = useState<Horizon>("90");
  // Historical statistics only — the AI "number prediction" tab was removed (misleading-claims / AdSense risk).
  const [activeTab, setActiveTab] = useState<"hot-picks" | "lucky-locations">("hot-picks");
  const [districtQuery, setDistrictQuery] = useState("");
  const [copyState, setCopyState] = useState<CopyState>("idle");

  // 4-Digit Wheel State
  const [digits, setDigits] = useState<[number, number, number, number]>([0, 0, 9, 6]);
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);

  // Bumped by the refresh / retry buttons to fetch again.
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const results = await fetchRecentDrawsFromApi(100);
        if (!active) return;
        setDraws(results ?? []);
        setLoadFailed(false);
      } catch (err: unknown) {
        console.warn("[analytics] could not load draws:", errorMessage(err));
        if (active) setLoadFailed(true);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const loadData = () => {
    setLoading(true);
    setReloadKey((key) => key + 1);
  };

  // Handle individual digit increment / decrement / direct change
  const handleDigitChange = (colIndex: number, newVal: number) => {
    const clamped = Math.max(0, Math.min(9, newVal));
    setDigits((prev) => {
      const next = [...prev] as [number, number, number, number];
      next[colIndex] = clamped;
      return next;
    });
  };

  const handleSelectQuickPick = (numStr: string) => {
    const clean = onlyDigits(numStr.trim());
    const padded = clean.padStart(4, "0").slice(-4);
    setDigits(padded.split("").map(Number) as [number, number, number, number]);
    setSubmittedQuery(clean);
  };

  const handleCheckHistory = () => {
    setSubmittedQuery(digits.join(""));
  };

  // Filter draws by selected time horizon
  const filteredDraws = useMemo(
    () => (horizon === "all" ? draws : draws.slice(0, Number(horizon))),
    [draws, horizon],
  );

  // Compute number frequency statistics
  const numberStats = useMemo(() => {
    const ending4Map: Record<string, number> = {};
    const ending2Map: Record<string, number> = {};
    const singleDigitMap: Record<number, number> = Object.fromEntries(DIGITS.map((digit) => [digit, 0]));
    const tickets = filteredDraws.flatMap(drawTickets);

    for (const { ticket } of tickets) {
      const d = onlyDigits(ticket);
      if (d.length >= 4) {
        const e4 = d.slice(-4);
        ending4Map[e4] = (ending4Map[e4] ?? 0) + 1;
      }
      if (d.length >= 2) {
        const e2 = d.slice(-2);
        ending2Map[e2] = (ending2Map[e2] ?? 0) + 1;
      }
      const lastD = Number.parseInt(d.slice(-1), 10);
      if (!Number.isNaN(lastD)) singleDigitMap[lastD] += 1;
    }

    const byCountDesc = (a: [string, number], b: [string, number]) => b[1] - a[1];
    return {
      // Top Hot 4-digit numbers
      hot4: Object.entries(ending4Map).sort(byCountDesc).slice(0, 8),
      // Top Hot 2-digit numbers
      hot2: Object.entries(ending2Map).sort(byCountDesc).slice(0, 8),
      // Cold / Least frequent 2-digit numbers
      cold2: Object.entries(ending2Map)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 6),
      singleDigitMap,
      totalPrizesCounted: tickets.length,
    };
  }, [filteredDraws]);

  // Compute District Heatmap & Leaderboard
  const districtStats = useMemo(() => {
    const placed = filteredDraws.map((draw) => matchDistrict(draw.first?.location));
    const totalJackpotDraws = filteredDraws.filter((draw) => {
      const loc = draw.first?.location?.toLowerCase() ?? "";
      return Boolean(loc) && loc !== "n/a" && loc !== "pending";
    }).length;

    const ranked = KERALA_DISTRICTS.map((name) => ({ name, count: placed.filter((dist) => dist === name).length })).sort(
      (a, b) => b.count - a.count,
    );

    const maxCount = Math.max(...ranked.map((r) => r.count), 1);
    const topDistrict = (ranked[0]?.count ?? 0) > 0 ? ranked[0] : null;

    return { ranked, maxCount, totalJackpotDraws, topDistrict };
  }, [filteredDraws]);

  // Interactive custom number lookup
  const searchResult = useMemo(() => {
    const query = onlyDigits(submittedQuery?.trim() ?? "");
    if (query.length < 2) return null;

    const matches = filteredDraws.flatMap((draw) =>
      drawTickets(draw)
        .filter(({ ticket }) => onlyDigits(ticket).endsWith(query))
        .map(({ tier, ticket }) => ({
          date: draw.draw_date,
          name: getLotteryName(locale, draw.lottery_code, draw.draw_name),
          tier,
          fullTicket: ticket,
        })),
    );

    const tierBreakdown = matches.reduce<Partial<Record<PrizeTier, number>>>(
      (acc, { tier }) => ({ ...acc, [tier]: (acc[tier] ?? 0) + 1 }),
      {},
    );

    const hitRatePct =
      filteredDraws.length > 0 ? Math.min(100, Math.round((matches.length / filteredDraws.length) * 100)) : 0;

    return {
      query,
      totalMatches: matches.length,
      tierBreakdown,
      hitRatePct,
      matchedDraws: matches.slice(0, 8),
    };
  }, [submittedQuery, filteredDraws, locale]);

  // Live Odd/Even & High/Low Pattern Balance Indicator
  const digitBalance = useMemo(() => {
    const odd = digits.filter((d) => d % 2 !== 0).length;
    const even = digits.length - odd;
    const high = digits.filter((d) => d >= 5).length; // 5-9
    const low = digits.length - high; // 0-4
    const sum = digits.reduce((total, d) => total + d, 0);

    const spreadScore = (count: number) => (count === 2 ? 24 : count === 3 || count === 1 ? 14 : 4);
    const baseScore = 50 + spreadScore(odd) + spreadScore(high);
    const balanceScore = sum >= 12 && sum <= 24 ? Math.min(99, baseScore + 2) : baseScore;

    const status =
      balanceScore < 70
        ? { statusKey: "balanceSkewed", statusColor: "#D97706", bgTint: "#FFFBEB", borderTint: "#FDE68A" } as const
        : balanceScore < 85
          ? { statusKey: "balanceModerate", statusColor: "#2563EB", bgTint: "#EFF6FF", borderTint: "#BFDBFE" } as const
          : { statusKey: "balanceHigh", statusColor: "#16A34A", bgTint: "#F0FDF4", borderTint: "#BBF7D0" } as const;

    return { odd, even, low, high, sum, balanceScore, ...status };
  }, [digits]);

  // Filtered districts for search (English or page-language name)
  const displayedDistricts = useMemo(() => {
    const q = districtQuery.toLowerCase().trim();
    if (!q) return districtStats.ranked;
    return districtStats.ranked.filter(
      (d) => d.name.toLowerCase().includes(q) || tChart(districtKey(d.name)).toLowerCase().includes(q),
    );
  }, [districtStats.ranked, districtQuery, tChart]);

  const winsLabel = (count: number) => t(count === 1 ? "winOne" : "winMany", { count: fmt(count) });

  // WhatsApp Share Builder
  const handleWhatsAppShare = () => {
    const hot4List = numberStats.hot4
      .slice(0, 5)
      .map(([num, count], i) => `#${i + 1} 🎯 ${num} (${count}x)`)
      .join("\n");

    const top = districtStats.topDistrict;
    const shareText = [
      `📊 *${t("shareTitle")}*`,
      "",
      `🔥 *${t("shareHot4")}*`,
      hot4List,
      "",
      ...(top ? [`🏆 *${t("shareTopDistrict")}* ${tChart(districtKey(top.name))} (${winsLabel(top.count)})`, ""] : []),
      t("shareCta"),
      localizedUrl(locale, ANALYTICS_PATH),
    ].join("\n");

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, "_blank");
  };

  const handleCopyLink = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(window.location.href);
      setCopyState("copied");
    } catch (err: unknown) {
      console.warn("[analytics] copy link failed:", errorMessage(err));
      setCopyState("failed");
    } finally {
      setTimeout(() => setCopyState("idle"), 2500);
    }
  };

  const copyTooltip = copyState === "copied" ? t("linkCopied") : copyState === "failed" ? t("copyFailed") : t("copyLink");
  const formatMatchDate = (iso: string) => formatIsoDate(locale, iso, { day: "numeric", month: "short", year: "numeric" });
  const drawsCountText = fmt(filteredDraws.length);
  const showEmptyState = !loading && (loadFailed || draws.length === 0);

  return (
    <Box sx={{ bgcolor: "#F8FAFC", minHeight: "100vh", pb: { xs: 12, md: 8 }, width: "100%", maxWidth: "100vw", overflowX: "hidden", boxSizing: "border-box" }}>
      {/* Top Banner & Header */}
      <Box
        sx={{
          bgcolor: "#0B3C5D",
          color: "#FFFFFF",
          pt: { xs: 4, md: 5 },
          pb: { xs: 4, md: 4.5 },
          position: "relative",
          borderBottom: "1px solid #1E293B",
          width: "100%",
          maxWidth: "100%",
          overflowX: "hidden",
          boxSizing: "border-box",
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, maxWidth: "100%", overflowX: "hidden" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "flex-start", md: "center" },
              justifyContent: "space-between",
              gap: 3,
            }}
          >
            {/* Title & Subtitle */}
            <Box sx={{ flex: 1, minWidth: 0, maxWidth: "100%" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5, flexWrap: "wrap" }}>
                <Chip
                  icon={<InsightsIcon sx={{ color: "#10B981 !important", fontSize: 16 }} />}
                  label={t("badgeInsights")}
                  size="small"
                  sx={{
                    ...WRAP_CHIP_SX,
                    bgcolor: "rgba(16, 185, 129, 0.15)",
                    color: "#34D399",
                    fontWeight: 800,
                    fontSize: isEn ? "0.7rem" : "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: isEn ? "0.05em" : 0,
                    border: "1px solid rgba(52, 211, 153, 0.3)",
                  }}
                />
                <Chip
                  label={t("badgeGazette")}
                  size="small"
                  sx={{
                    ...WRAP_CHIP_SX,
                    bgcolor: "rgba(255, 255, 255, 0.1)",
                    color: "#E2E8F0",
                    fontWeight: 600,
                    fontSize: "0.72rem",
                  }}
                />
              </Box>

              <Typography
                variant="h1"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: isEn ? "1.85rem" : "1.65rem", sm: "2.3rem", md: "2.6rem" },
                  lineHeight: isEn ? 1.15 : 1.3,
                  letterSpacing: isEn ? "-0.02em" : "0em",
                  color: "#FFFFFF",
                  mb: 1,
                  wordBreak: "break-word",
                }}
              >
                {t("heading")}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "#94A3B8",
                  fontSize: { xs: isEn ? "0.925rem" : "0.85rem", md: "1rem" },
                  maxWidth: 720,
                  lineHeight: isEn ? 1.5 : 1.6,
                }}
              >
                {t("intro", { count: drawsCountText })}
              </Typography>
            </Box>

            {/* Quick Actions */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1.5,
                flexWrap: "wrap",
                maxWidth: "100%",
              }}
            >
              {/* WhatsApp Share Button */}
              <Button
                variant="contained"
                onClick={handleWhatsAppShare}
                startIcon={<WhatsAppIcon sx={{ color: "#25D366" }} />}
                sx={{
                  bgcolor: "rgba(255,255,255,0.12)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255,255,255,0.2)",
                  fontWeight: 700,
                  fontSize: "0.825rem",
                  borderRadius: "10px",
                  textTransform: "none",
                  px: 2,
                  py: 0.9,
                  ...WRAP_BUTTON_SX,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                }}
              >
                {t("shareTrends")}
              </Button>

              {/* Copy Link Button */}
              <Tooltip title={copyTooltip}>
                <IconButton
                  onClick={handleCopyLink}
                  aria-label={copyTooltip}
                  sx={{
                    bgcolor: "rgba(255,255,255,0.1)",
                    color: copyState === "copied" ? "#10B981" : "#FFFFFF",
                    border: "1px solid rgba(255,255,255,0.15)",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                  }}
                >
                  {copyState === "copied" ? <CheckCircleIcon sx={{ fontSize: 20 }} /> : <ContentCopyIcon sx={{ fontSize: 18 }} />}
                </IconButton>
              </Tooltip>

              {/* Refresh Button */}
              <Tooltip title={t("refreshData")}>
                <span>
                  <IconButton
                    onClick={loadData}
                    disabled={loading}
                    aria-label={t("refreshData")}
                    sx={{
                      bgcolor: "rgba(255,255,255,0.1)",
                      color: "#FFFFFF",
                      border: "1px solid rgba(255,255,255,0.15)",
                      "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                    }}
                  >
                    <RefreshIcon sx={{ fontSize: 20 }} />
                  </IconButton>
                </span>
              </Tooltip>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Main Container */}
      <Container maxWidth="lg" sx={{ mt: 3, px: { xs: 1.5, sm: 3 }, maxWidth: "100%", overflowX: "hidden", boxSizing: "border-box" }}>
        {/* Horizon Selector Bar & Tab Switcher */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "stretch", md: "center" },
            justifyContent: "space-between",
            gap: 2,
            mb: 3,
            maxWidth: "100%",
          }}
        >
          {/* Main Tab Switcher */}
          <Box
            role="group"
            aria-label={t("tabsLabel")}
            sx={{
              display: "flex",
              bgcolor: "#E2E8F0",
              p: 0.5,
              borderRadius: "14px",
              gap: { xs: 0.5, sm: 1 },
              width: { xs: "100%", md: "auto" },
              maxWidth: "100%",
            }}
          >
            {(
              [
                { key: "hot-picks", label: t("tabTrends"), Icon: WhatshotIcon, color: "#EA580C" },
                { key: "lucky-locations", label: t("tabDistricts"), Icon: LocationOnIcon, color: "#DC2626" },
              ] as const
            ).map(({ key, label, Icon, color }) => {
              const active = activeTab === key;
              return (
                <Button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  aria-pressed={active}
                  startIcon={<Icon sx={{ color: active ? color : "#64748B" }} />}
                  sx={{
                    flex: { xs: 1, sm: "initial" },
                    minWidth: 0,
                    bgcolor: active ? "#FFFFFF" : "transparent",
                    color: active ? "#0F172A" : "#64748B",
                    fontWeight: 800,
                    fontSize: { xs: "0.78rem", sm: "0.85rem" },
                    borderRadius: "10px",
                    px: { xs: 1.2, sm: 2.2 },
                    py: 0.9,
                    textTransform: "none",
                    ...WRAP_BUTTON_SX,
                    boxShadow: active ? "0 2px 6px rgba(0,0,0,0.06)" : "none",
                    "&:hover": { bgcolor: active ? "#FFFFFF" : "rgba(255,255,255,0.5)" },
                  }}
                >
                  {label}
                </Button>
              );
            })}
          </Box>

          {/* Horizon Selector (30 / 90 / All) */}
          <Box
            role="group"
            aria-label={t("horizonLabel")}
            sx={{
              display: "flex",
              bgcolor: "#FFFFFF",
              p: 0.5,
              borderRadius: "12px",
              border: "1px solid #E2E8F0",
              gap: 0.5,
              width: { xs: "100%", md: "auto" },
              maxWidth: "100%",
            }}
          >
            {HORIZONS.map((tab) => {
              const active = horizon === tab.key;
              return (
                <Button
                  key={tab.key}
                  size="small"
                  onClick={() => setHorizon(tab.key)}
                  aria-pressed={active}
                  sx={{
                    flex: { xs: 1, md: "initial" },
                    minWidth: 0,
                    bgcolor: active ? "#0B3C5D" : "transparent",
                    color: active ? "#FFFFFF" : "#64748B",
                    fontWeight: 800,
                    fontSize: { xs: "0.72rem", sm: "0.78rem" },
                    borderRadius: "8px",
                    px: { xs: 0.8, sm: 1.8 },
                    py: 0.6,
                    textTransform: "none",
                    ...WRAP_BUTTON_SX,
                    "&:hover": { bgcolor: active ? "#0B3C5D" : "#F1F5F9" },
                  }}
                >
                  {t(tab.label)}
                </Button>
              );
            })}
          </Box>
        </Box>

        {/* AI quick questions + page feature list (statistics only, no number picks) */}
        {!loading && filteredDraws.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <AnalyticsAiQuickAsk
              key={`${horizon}-${filteredDraws.length}`}
              // English context for the AI only (never shown); answers follow the page language.
              horizonLabel={horizon === "all" ? "all loaded draws" : `last ${horizon} draws`}
              drawsCount={filteredDraws.length}
              numberStats={numberStats}
              districtStats={districtStats}
              onShowTab={setActiveTab}
            />
          </Box>
        )}

        {loading ? (
          // Mirrors the explorer panel + two statistics cards that load here.
          <LoadingRegion label={t("loadingStats")}>
            <AnalyticsContentSkeleton />
          </LoadingRegion>
        ) : showEmptyState ? (
          <Paper
            elevation={0}
            role="alert"
            sx={{
              p: { xs: 2.5, md: 3.5 },
              bgcolor: "#FFFFFF",
              borderRadius: "20px",
              border: "1.5px solid #E2E8F0",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 2,
            }}
          >
            <WarningAmberIcon sx={{ color: "#D97706", fontSize: 28 }} />
            <Typography sx={{ flex: 1, minWidth: 0, color: "#334155", fontWeight: 600 }}>{t("loadError")}</Typography>
            <Button
              variant="contained"
              onClick={loadData}
              startIcon={<RefreshIcon />}
              sx={{ bgcolor: "#0B3C5D", fontWeight: 800, borderRadius: "10px", textTransform: "none", ...WRAP_BUTTON_SX }}
            >
              {tc("retry")}
            </Button>
          </Paper>
        ) : activeTab === "hot-picks" ? (
          /* Tab 2: Hot Picks & Number Trends View */
          <Grid container spacing={3}>
            {/* 1. Full-Width Interactive 4-Digit Combination Explorer */}
            <Grid size={{ xs: 12 }}>
              <Paper
                id={ANALYTICS_SECTION_IDS.explorer}
                elevation={0}
                sx={{
                  p: { xs: 2.5, md: 3.5 },
                  bgcolor: "#FFFFFF",
                  borderRadius: "20px",
                  border: "1.5px solid #E2E8F0",
                  boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
                }}
              >
                {/* Header Row */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      flexShrink: 0,
                      borderRadius: "12px",
                      bgcolor: "#EFF6FF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#2563EB",
                    }}
                  >
                    <SearchIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="h6" sx={{ fontWeight: 900, color: "#0F172A", fontSize: "1.1rem" }}>
                      {t("explorerTitle")}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#64748B", fontSize: "0.85rem" }}>
                      {t("explorerSubtitle")}
                    </Typography>
                  </Box>
                </Box>

                <Grid container spacing={3} sx={{ alignItems: "center" }}>
                  {/* Left Column: 4 Digit Stepper / Wheels */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        gap: { xs: 1.5, sm: 2 },
                        p: 2,
                        bgcolor: "#F8FAFC",
                        borderRadius: "16px",
                        border: "1px solid #E2E8F0",
                      }}
                    >
                      {digits.map((digitVal, colIdx) => (
                        <Box
                          key={colIdx}
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          <IconButton
                            size="small"
                            aria-label={t("digitUp", { position: colIdx + 1 })}
                            onClick={() => handleDigitChange(colIdx, (digitVal + 1) % 10)}
                            sx={{
                              bgcolor: "#FFFFFF",
                              border: "1px solid #E2E8F0",
                              p: 0.5,
                              "&:hover": { bgcolor: "#EFF6FF", borderColor: "#3B82F6" },
                            }}
                          >
                            <KeyboardArrowUpIcon sx={{ fontSize: 18, color: "#2563EB" }} />
                          </IconButton>

                          <Box
                            sx={{
                              width: { xs: 52, sm: 64 },
                              height: { xs: 60, sm: 72 },
                              bgcolor: "#FFFFFF",
                              borderRadius: "14px",
                              border: "2px solid #0B3C5D",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              boxShadow: "0 4px 10px rgba(11, 60, 93, 0.12)",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: { xs: "1.8rem", sm: "2.2rem" },
                                fontWeight: 900,
                                color: "#0B3C5D",
                                fontFamily: "monospace",
                              }}
                            >
                              {digitVal}
                            </Typography>
                          </Box>

                          <IconButton
                            size="small"
                            aria-label={t("digitDown", { position: colIdx + 1 })}
                            onClick={() => handleDigitChange(colIdx, (digitVal + 9) % 10)}
                            sx={{
                              bgcolor: "#FFFFFF",
                              border: "1px solid #E2E8F0",
                              p: 0.5,
                              "&:hover": { bgcolor: "#EFF6FF", borderColor: "#3B82F6" },
                            }}
                          >
                            <KeyboardArrowDownIcon sx={{ fontSize: 18, color: "#2563EB" }} />
                          </IconButton>
                        </Box>
                      ))}
                    </Box>

                    {/* Quick Stepper Hint */}
                    <Typography
                      variant="caption"
                      sx={{ display: "block", textAlign: "center", color: "#94A3B8", mt: 1, fontWeight: 600 }}
                    >
                      {t("stepperHint")}
                    </Typography>
                  </Grid>

                  {/* Right Column: Live Pattern Balance & Check Action */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    {/* Live Pattern Balance Card */}
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: "14px",
                        bgcolor: digitBalance.bgTint,
                        border: `1px solid ${digitBalance.borderTint}`,
                        mb: 2,
                      }}
                    >
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1, mb: 1 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
                          <ShowChartIcon sx={{ fontSize: 18, color: digitBalance.statusColor, flexShrink: 0 }} />
                          <Typography sx={{ fontWeight: 800, fontSize: "0.85rem", color: digitBalance.statusColor }}>
                            {digitBalance.balanceScore}% {t(digitBalance.statusKey)}
                          </Typography>
                        </Box>
                        <Chip
                          label={t("sumLabel", { sum: digitBalance.sum })}
                          size="small"
                          sx={{
                            ...WRAP_CHIP_SX,
                            bgcolor: "#FFFFFF",
                            color: "#0F172A",
                            fontWeight: 800,
                            fontSize: "0.72rem",
                            border: `1px solid ${digitBalance.borderTint}`,
                          }}
                        />
                      </Box>

                      {/* Progress Bar */}
                      <Box sx={{ width: "100%", height: 6, bgcolor: "rgba(0,0,0,0.06)", borderRadius: 3, mb: 1.5, overflow: "hidden" }}>
                        <Box
                          sx={{
                            width: `${digitBalance.balanceScore}%`,
                            height: "100%",
                            bgcolor: digitBalance.statusColor,
                            borderRadius: 3,
                            transition: "width 0.3s ease",
                          }}
                        />
                      </Box>

                      {/* Metric Tags */}
                      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                        <Chip
                          label={t("oddEven", { odd: digitBalance.odd, even: digitBalance.even })}
                          size="small"
                          sx={{ ...WRAP_CHIP_SX, bgcolor: "#FFFFFF", fontWeight: 700, fontSize: "0.72rem" }}
                        />
                        <Chip
                          label={t("highLow", { high: digitBalance.high, low: digitBalance.low })}
                          size="small"
                          sx={{ ...WRAP_CHIP_SX, bgcolor: "#FFFFFF", fontWeight: 700, fontSize: "0.72rem" }}
                        />
                      </Box>
                    </Box>

                    {/* Check History CTA Button */}
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handleCheckHistory}
                      endIcon={<ArrowForwardIosIcon sx={{ fontSize: "14px !important" }} />}
                      sx={{
                        bgcolor: "#0B3C5D",
                        color: "#FFFFFF",
                        fontWeight: 900,
                        fontSize: "0.95rem",
                        py: 1.4,
                        borderRadius: "12px",
                        textTransform: "none",
                        ...WRAP_BUTTON_SX,
                        boxShadow: "0 4px 14px rgba(11, 60, 93, 0.25)",
                        "&:hover": { bgcolor: "#0F2C59" },
                      }}
                    >
                      {t("checkHistory", { number: digits.join("") })}
                    </Button>
                  </Grid>
                </Grid>

                {/* Quick Picks Row */}
                <Box sx={{ mt: 3, pt: 2, borderTop: "1px solid #F1F5F9" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                    <FlashOnIcon sx={{ fontSize: 16, color: "#F59E0B", flexShrink: 0 }} />
                    <Typography variant="caption" sx={{ fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: isEn ? "0.04em" : 0 }}>
                      {t("quickPicks")}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                    {QUICK_PICKS.map((item) => {
                      const isSelected = submittedQuery === item.num;
                      return (
                        <Chip
                          key={item.num}
                          label={item.num}
                          onClick={() => handleSelectQuickPick(item.num)}
                          clickable
                          sx={{
                            bgcolor: item.bg,
                            color: item.text,
                            border: `1.5px solid ${item.border}`,
                            fontWeight: 900,
                            fontSize: "0.85rem",
                            fontFamily: "monospace",
                            px: 1,
                            transform: isSelected ? "scale(1.05)" : "none",
                            boxShadow: isSelected ? "0 2px 8px rgba(0,0,0,0.12)" : "none",
                          }}
                        />
                      );
                    })}
                  </Box>
                </Box>

                {/* Search Results Display Box */}
                {searchResult ? (
                  <Box sx={{ mt: 3, p: 2.5, bgcolor: "#F8FAFC", borderRadius: "16px", border: "1.5px solid #E2E8F0" }}>
                    {/* Hero Stat Box */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", sm: "center" },
                        gap: 2,
                        mb: 2,
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          variant="caption"
                          sx={{ color: "#2563EB", fontWeight: 800, textTransform: "uppercase", letterSpacing: isEn ? "0.05em" : 0 }}
                        >
                          {t("comboResult", { digits: searchResult.query.length })}
                        </Typography>
                        <Typography variant="h4" sx={{ fontWeight: 900, color: "#0F172A", fontFamily: "monospace" }}>
                          {searchResult.query}
                        </Typography>
                      </Box>

                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
                        <Chip
                          label={t("timesDrawn", { count: fmt(searchResult.totalMatches) })}
                          sx={{
                            ...WRAP_CHIP_SX,
                            minHeight: 32,
                            bgcolor: searchResult.totalMatches > 0 ? "#DCFCE7" : "#F1F5F9",
                            color: searchResult.totalMatches > 0 ? "#16A34A" : "#64748B",
                            fontWeight: 900,
                            fontSize: "0.85rem",
                            border: `1px solid ${searchResult.totalMatches > 0 ? "#86EFAC" : "#CBD5E1"}`,
                          }}
                        />
                        {searchResult.totalMatches > 0 && (
                          <Chip
                            label={t("hitRate", { pct: searchResult.hitRatePct })}
                            sx={{
                              ...WRAP_CHIP_SX,
                              minHeight: 32,
                              bgcolor: "#EFF6FF",
                              color: "#2563EB",
                              fontWeight: 800,
                              fontSize: "0.85rem",
                              border: "1px solid #BFDBFE",
                            }}
                          />
                        )}
                      </Box>
                    </Box>

                    {/* Tier Breakdown Badges */}
                    {searchResult.totalMatches > 0 && Object.keys(searchResult.tierBreakdown).length > 0 && (
                      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                        {(Object.entries(searchResult.tierBreakdown) as Array<[PrizeTier, number]>).map(([tier, count]) => (
                          <Chip
                            key={tier}
                            label={t("tierCount", { tier: tc(TIER_KEYS[tier]), count: fmt(count) })}
                            size="small"
                            sx={{
                              ...WRAP_CHIP_SX,
                              bgcolor: "#FFFFFF",
                              color: "#0B3C5D",
                              fontWeight: 800,
                              fontSize: "0.75rem",
                              border: "1px solid #CBD5E1",
                            }}
                          />
                        ))}
                      </Box>
                    )}

                    {/* Matching Draws List */}
                    {searchResult.matchedDraws.length > 0 ? (
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: "#64748B", textTransform: "uppercase" }}>
                          {t("recentMatches")}
                        </Typography>
                        <Grid container spacing={1.5}>
                          {searchResult.matchedDraws.map((m, idx) => (
                            <Grid size={{ xs: 12, sm: 6 }} key={idx}>
                              <Box
                                sx={{
                                  p: 1.5,
                                  bgcolor: "#FFFFFF",
                                  borderRadius: "10px",
                                  border: "1px solid #E2E8F0",
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                <Box sx={{ minWidth: 0 }}>
                                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0F172A", overflowWrap: "anywhere" }}>
                                    {m.name}
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: "#64748B" }}>
                                    {formatMatchDate(m.date)} • {tc(TIER_KEYS[m.tier])}
                                  </Typography>
                                </Box>
                                <Chip
                                  label={m.fullTicket}
                                  size="small"
                                  sx={{
                                    flexShrink: 0,
                                    bgcolor: "#EBF5FF",
                                    color: "#0B3C5D",
                                    fontWeight: 900,
                                    fontFamily: "monospace",
                                    fontSize: "0.8rem",
                                  }}
                                />
                              </Box>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    ) : (
                      <Box sx={{ p: 2, textAlign: "center", bgcolor: "#FFFFFF", borderRadius: "10px" }}>
                        <Typography variant="body2" sx={{ color: "#64748B", fontWeight: 600 }}>
                          {t("noMatch", { count: drawsCountText })}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                ) : null}
              </Paper>
            </Grid>

            {/* Hot 4-Digit Endings */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                id={ANALYTICS_SECTION_IDS.hot4}
                elevation={0}
                sx={{
                  p: 3,
                  bgcolor: "#FFFFFF",
                  borderRadius: "20px",
                  border: "1.5px solid #E2E8F0",
                  height: "100%",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      flexShrink: 0,
                      borderRadius: "10px",
                      bgcolor: "#FFEDD5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#EA580C",
                    }}
                  >
                    <WhatshotIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h6" sx={{ fontWeight: 900, color: "#0F172A", fontSize: "1.05rem" }}>
                      {t("hot4Title")}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600 }}>
                      {t("hot4Subtitle")}
                    </Typography>
                  </Box>
                </Box>

                <Grid container spacing={1.5}>
                  {numberStats.hot4.map(([num, count], i) => {
                    const maxHot4 = numberStats.hot4[0]?.[1] ?? 1;
                    const barPct = Math.round((count / maxHot4) * 100);
                    return (
                      <Grid size={{ xs: 6 }} key={num}>
                        <Box
                          sx={{
                            p: 1.5,
                            bgcolor: "#FFF7ED",
                            borderRadius: "12px",
                            border: "1px solid #FFEDD5",
                          }}
                        >
                          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.8 }}>
                            <Chip
                              label={`#${i + 1}`}
                              size="small"
                              sx={{
                                height: 20,
                                bgcolor: "#EA580C",
                                color: "#FFFFFF",
                                fontWeight: 900,
                                fontSize: "0.68rem",
                              }}
                            />
                            <Typography sx={{ fontWeight: 900, fontSize: "1.1rem", color: "#0F172A", fontFamily: "monospace" }}>
                              {num}
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: 800, color: "#EA580C" }}>
                              {fmt(count)}x
                            </Typography>
                          </Box>
                          <Box sx={{ width: "100%", height: 5, bgcolor: "#FED7AA", borderRadius: 2.5, overflow: "hidden" }}>
                            <Box sx={{ width: `${barPct}%`, height: "100%", bgcolor: "#EA580C", borderRadius: 2.5 }} />
                          </Box>
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              </Paper>
            </Grid>

            {/* Hot & Cold 2-Digit Pairs */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                id={ANALYTICS_SECTION_IDS.pairs}
                elevation={0}
                sx={{
                  p: 3,
                  bgcolor: "#FFFFFF",
                  borderRadius: "20px",
                  border: "1.5px solid #E2E8F0",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                }}
              >
                {(
                  [
                    {
                      key: "hot",
                      title: t("hot2Title"),
                      subtitle: t("hot2Subtitle"),
                      entries: numberStats.hot2,
                      Icon: TrendingUpIcon,
                      iconBg: "#D1FAE5",
                      iconColor: "#059669",
                      itemBg: "#ECFDF5",
                      itemBorder: "#A7F3D0",
                      numColor: "#065F46",
                      countColor: "#059669",
                    },
                    {
                      key: "cold",
                      title: t("cold2Title"),
                      subtitle: t("cold2Subtitle"),
                      entries: numberStats.cold2,
                      Icon: AcUnitIcon,
                      iconBg: "#DBEAFE",
                      iconColor: "#2563EB",
                      itemBg: "#EFF6FF",
                      itemBorder: "#BFDBFE",
                      numColor: "#1E40AF",
                      countColor: "#2563EB",
                    },
                  ] as const
                ).map((section, sectionIdx) => (
                  <React.Fragment key={section.key}>
                    {sectionIdx > 0 && <Divider />}
                    <Box>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            flexShrink: 0,
                            borderRadius: "10px",
                            bgcolor: section.iconBg,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: section.iconColor,
                          }}
                        >
                          <section.Icon sx={{ fontSize: 20 }} />
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 900, color: "#0F172A" }}>
                            {section.title}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600 }}>
                            {section.subtitle}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                        {section.entries.map(([num, count]) => (
                          <Box
                            key={num}
                            sx={{
                              p: 1,
                              px: 1.5,
                              bgcolor: section.itemBg,
                              borderRadius: "10px",
                              border: `1px solid ${section.itemBorder}`,
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            <Typography sx={{ fontWeight: 900, fontSize: "1rem", color: section.numColor, fontFamily: "monospace" }}>
                              {num}
                            </Typography>
                            <Typography variant="caption" sx={{ color: section.countColor, fontWeight: 700 }}>
                              {t("drawsCount", { count: fmt(count) })}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </React.Fragment>
                ))}
              </Paper>
            </Grid>

            {/* Single Last-Digit (0-9) Frequency Distribution */}
            <Grid size={{ xs: 12 }}>
              <Paper
                id={ANALYTICS_SECTION_IDS.lastDigit}
                elevation={0}
                sx={{
                  p: 3,
                  bgcolor: "#FFFFFF",
                  borderRadius: "20px",
                  border: "1.5px solid #E2E8F0",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      flexShrink: 0,
                      borderRadius: "10px",
                      bgcolor: "#F1F5F9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#0B3C5D",
                    }}
                  >
                    <BarChartIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h6" sx={{ fontWeight: 900, color: "#0F172A", fontSize: "1.05rem" }}>
                      {t("lastDigitTitle")}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600 }}>
                      {t("lastDigitSubtitle")}
                    </Typography>
                  </Box>
                </Box>

                {/* 10-Column Bar Chart */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    height: 180,
                    pt: 2,
                    pb: 1,
                    px: { xs: 0.5, sm: 2 },
                  }}
                >
                  {Object.entries(numberStats.singleDigitMap).map(([digit, count]) => {
                    const maxD = Math.max(...Object.values(numberStats.singleDigitMap), 1);
                    const heightPct = Math.max(15, Math.round((count / maxD) * 100));
                    return (
                      <Box
                        key={digit}
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 1,
                          flex: 1,
                          height: "100%",
                          justifyContent: "flex-end",
                        }}
                      >
                        <Typography variant="caption" sx={{ fontWeight: 900, color: "#0B3C5D", fontSize: "0.75rem" }}>
                          {fmt(count)}
                        </Typography>
                        <Box sx={{ width: { xs: 20, sm: 32 }, height: 110, bgcolor: "#F1F5F9", borderRadius: "8px", overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
                          <Box
                            sx={{
                              width: "100%",
                              height: `${heightPct}%`,
                              bgcolor: "#0B3C5D",
                              borderRadius: "8px",
                              transition: "height 0.4s ease",
                            }}
                          />
                        </Box>
                        <Typography sx={{ fontWeight: 900, color: "#0F172A", fontSize: "0.95rem", fontFamily: "monospace" }}>
                          {digit}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        ) : (
          /* District Heatmap & Leaderboard Tab */
          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <Paper
                id={ANALYTICS_SECTION_IDS.districts}
                elevation={0}
                sx={{
                  p: { xs: 2.5, md: 3.5 },
                  bgcolor: "#FFFFFF",
                  borderRadius: "20px",
                  border: "1.5px solid #E2E8F0",
                }}
              >
                {/* Header & Search */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "space-between",
                    alignItems: { xs: "stretch", sm: "center" },
                    gap: 2,
                    mb: 3,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        flexShrink: 0,
                        borderRadius: "12px",
                        bgcolor: "#FEE2E2",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#DC2626",
                      }}
                    >
                      <EmojiEventsIcon sx={{ fontSize: 24 }} />
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="h6" sx={{ fontWeight: 900, color: "#0F172A", fontSize: "1.1rem" }}>
                        {t("districtTitle")}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#64748B", fontSize: "0.85rem" }}>
                        {t("districtSubtitle", { count: drawsCountText })}
                      </Typography>
                    </Box>
                  </Box>

                  <TextField
                    size="small"
                    placeholder={t("districtFilter")}
                    value={districtQuery}
                    onChange={(e) => setDistrictQuery(e.target.value)}
                    slotProps={{
                      htmlInput: { "aria-label": t("districtFilter") },
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: "#94A3B8", fontSize: 18 }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                    sx={{
                      width: { xs: "100%", sm: 220 },
                      flexShrink: 0,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "10px",
                        bgcolor: "#F8FAFC",
                      },
                    }}
                  />
                </Box>

                {/* District List */}
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                  {displayedDistricts.length === 0 && (
                    <Typography variant="body2" sx={{ p: 2, textAlign: "center", color: "#64748B", fontWeight: 600 }}>
                      {t("districtNoMatch", { query: districtQuery.trim() })}
                    </Typography>
                  )}
                  {displayedDistricts.map((dist, idx) => {
                    const pct = Math.round((dist.count / districtStats.maxCount) * 100);
                    const isTop3 = idx < 3 && dist.count > 0;
                    return (
                      <Box
                        key={dist.name}
                        sx={{
                          p: 2,
                          bgcolor: isTop3 ? "#FFFDF5" : "#FFFFFF",
                          borderRadius: "14px",
                          border: `1.5px solid ${isTop3 ? "#FDE68A" : "#E2E8F0"}`,
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                        }}
                      >
                        {/* Rank Badge */}
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "10px",
                            bgcolor: isTop3 ? "#F59E0B" : "#F1F5F9",
                            color: isTop3 ? "#FFFFFF" : "#64748B",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 900,
                            fontSize: "0.9rem",
                            flexShrink: 0,
                          }}
                        >
                          #{idx + 1}
                        </Box>

                        {/* District Info & Progress Bar */}
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", mb: 0.8, gap: 1 }}>
                            <Typography sx={{ fontWeight: 900, color: "#0F172A", fontSize: "0.95rem", minWidth: 0, overflowWrap: "anywhere" }}>
                              {tChart(districtKey(dist.name))}
                            </Typography>
                            <Chip
                              label={winsLabel(dist.count)}
                              size="small"
                              sx={{
                                ...WRAP_CHIP_SX,
                                bgcolor: isTop3 ? "#FEF3C7" : "#F1F5F9",
                                color: isTop3 ? "#92400E" : "#475569",
                                fontWeight: 900,
                                fontSize: "0.75rem",
                                flexShrink: 0,
                              }}
                            />
                          </Box>

                          <Box sx={{ width: "100%", height: 7, bgcolor: "#F1F5F9", borderRadius: 3.5, overflow: "hidden" }}>
                            <Box
                              sx={{
                                width: `${pct}%`,
                                height: "100%",
                                bgcolor: isTop3 ? "#F59E0B" : "#0B3C5D",
                                borderRadius: 3.5,
                                transition: "width 0.3s ease",
                              }}
                            />
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}

        {/* Disclaimer Card */}
        <Box
          sx={{
            mt: 4,
            p: 2.5,
            bgcolor: "#FFFFFF",
            borderRadius: "14px",
            border: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "flex-start",
            gap: 1.5,
          }}
        >
          <InfoOutlinedIcon sx={{ color: "#64748B", fontSize: 20, mt: 0.2, flexShrink: 0 }} />
          <Typography variant="caption" sx={{ color: "#64748B", lineHeight: 1.6, fontWeight: 500 }}>
            {t("disclaimer")}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
