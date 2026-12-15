"use client";
import { DisplayAd } from "@/components/ads/Ads";

import React, { useState, useEffect, useMemo, type ReactNode } from "react";
import { renderRich } from "@/components/i18n/RichText";
import Link from "@/components/i18n/LocaleLink";
import { LoadingRegion } from "@/components/skeletons/SkeletonKit";
import { LotteryListRowsSkeleton } from "@/components/skeletons/PageSkeletons";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import {
  WEEKLY_LOTTERIES,
  BUMPER_LOTTERIES,
  getLotteryUrl,
  getLotteryLogoThumb,
  getLotteryLogoAlt,
  type LotteryRecord,
} from "@/lib/supabase";
import { fetchLotteriesFromApi } from "@/lib/drawsApiClient";
import { useLocale, useT } from "@/lib/i18n/client";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { formatIsoDate, formatCatalogWeekday } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { seasonLabel } from "./lotteryLabels";
import { localizeAmountUnits } from "@/lib/i18n/format";

const LOTTERY_PRIZE_DEFAULTS: Record<string, { prize: string; price: string }> = {
  BT: { prize: "₹1 Crore", price: "₹50" },
  SS: { prize: "₹1 Crore", price: "₹50" },
  DL: { prize: "₹1 Crore", price: "₹50" },
  KN: { prize: "₹1 Crore", price: "₹50" },
  SK: { prize: "₹1 Crore", price: "₹50" },
  KR: { prize: "₹1 Crore", price: "₹50" },
  SM: { prize: "₹1 Crore", price: "₹50" },
  XN: { prize: "₹25 Crore", price: "₹450" },
  SB: { prize: "₹10 Crore", price: "₹250" },
  VB: { prize: "₹12 Crore", price: "₹300" },
  MB: { prize: "₹10 Crore", price: "₹250" },
  TH: { prize: "₹30 Crore", price: "₹500" },
  PB: { prize: "₹12 Crore", price: "₹300" },
};

interface LotteryItem {
  code: string;
  name: string;
  nameMl: string;
  day: string;
  is_bumper: boolean;
  jackpot?: string;
  ticket_price?: string;
  draw_time?: string;
  draw_season?: string;
  draw_date?: string;
}

type TabKey = "weekly" | "bumper";

/** API lottery row → card item (defaults: 3 PM weekly, 2 PM bumper draws). */
const toLotteryItem = (record: LotteryRecord, isBumper: boolean): LotteryItem => ({
  code: record.code,
  name: record.name,
  nameMl: record.name_ml || record.name,
  day: record.day,
  is_bumper: isBumper,
  jackpot: record.jackpot,
  ticket_price: record.ticket_price,
  draw_time: record.draw_time || (isBumper ? "2:00 PM" : "3:00 PM"),
  draw_season: record.draw_season,
  draw_date: record.draw_date,
});

/** "**bold**" segments of a translated paragraph rendered as <strong>. */
const TabButton = ({
  active,
  onSelect,
  icon,
  label,
}: {
  active: boolean;
  onSelect: () => void;
  icon: ReactNode;
  label: string;
}) => (
  <Box
    onClick={onSelect}
    onKeyDown={(event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onSelect();
      }
    }}
    role="tab"
    aria-selected={active}
    tabIndex={0}
    sx={{
      flex: 1,
      minWidth: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 1,
      py: 1.1,
      px: 1,
      borderRadius: "10px",
      cursor: "pointer",
      userSelect: "none",
      textAlign: "center",
      lineHeight: 1.3,
      bgcolor: active ? "#0B3C5D" : "transparent",
      color: active ? "#FFFFFF" : "#475569",
      fontWeight: 800,
      fontSize: { xs: "0.825rem", sm: "0.9rem" },
      boxShadow: active ? "0 2px 8px rgba(11, 60, 93, 0.25)" : "none",
      transition: "all 0.15s ease",
      "&:hover": {
        bgcolor: active ? "#0B3C5D" : "rgba(255,255,255,0.4)",
      },
    }}
  >
    {icon}
    <span>{label}</span>
  </Box>
);

export default function LotteriesPage() {
  const locale = useLocale();
  const t = useT("lotteries");
  const tc = useT("common");
  const [activeTab, setActiveTab] = useState<TabKey>("weekly");
  const [weeklyData, setWeeklyData] = useState<LotteryItem[]>(() =>
    WEEKLY_LOTTERIES.map((lottery) => ({ ...lottery, is_bumper: false })),
  );
  const [bumperData, setBumperData] = useState<LotteryItem[]>(() =>
    BUMPER_LOTTERIES.map((lottery) => ({ ...lottery, is_bumper: true })),
  );
  const [isLoading, setIsLoading] = useState(true);

  // IST Date & Day
  const todayIST = useMemo(() => {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    const dayStr = now.toLocaleDateString("en-US", { weekday: "long", timeZone: "Asia/Kolkata" });
    return { dateStr, dayStr };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const records = await fetchLotteriesFromApi();
        if (!isMounted || records.length === 0) return;
        const weekly = records.filter((record) => !record.is_bumper);
        const bumper = records.filter((record) => record.is_bumper);
        if (weekly.length > 0) setWeeklyData(weekly.map((record) => toLotteryItem(record, false)));
        if (bumper.length > 0) setBumperData(bumper.map((record) => toLotteryItem(record, true)));
      } catch (err: unknown) {
        // The built-in catalog stays on screen, so the list still works offline.
        console.warn("[lotteries] failed loading lotteries from the API:", err instanceof Error ? err.message : String(err));
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    void load();
    return () => {
      isMounted = false;
    };
  }, []);

  const currentList = activeTab === "weekly" ? weeklyData : bumperData;
  const isEnglish = locale === DEFAULT_LOCALE;

  return (
    <Container maxWidth="md" sx={{ py: { xs: 1.5, sm: 2.5 }, px: { xs: 1.5, sm: 3 } }}>
      {/* Tab Switcher: Weekly Draws vs Bumper Lotteries (Mobile App Exact Style) */}
      <Box
        role="tablist"
        aria-label={t("tabsLabel")}
        sx={{
          display: "flex",
          bgcolor: "#E2E8F0",
          borderRadius: "14px",
          p: "4px",
          mb: 2.5,
          gap: "4px",
        }}
      >
        <TabButton
          active={activeTab === "weekly"}
          onSelect={() => setActiveTab("weekly")}
          icon={<CalendarMonthIcon sx={{ fontSize: 18, flexShrink: 0 }} />}
          label={t("tabWeekly", { count: weeklyData.length })}
        />
        <TabButton
          active={activeTab === "bumper"}
          onSelect={() => setActiveTab("bumper")}
          icon={<AutoAwesomeIcon sx={{ fontSize: 18, flexShrink: 0 }} />}
          label={t("tabBumper", { count: bumperData.length })}
        />
      </Box>

      {/* Content List */}
      {isLoading ? (
        <LoadingRegion label={t("loadingLotteries")}>
          <LotteryListRowsSkeleton />
        </LoadingRegion>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {currentList.map((item) => {
            const isBumper = Boolean(item.is_bumper || activeTab === "bumper");
            const isWeeklyToday = !isBumper && item.day ? item.day.toLowerCase() === todayIST.dayStr.toLowerCase() : false;
            const isBumperToday = isBumper && item.draw_date ? item.draw_date === todayIST.dateStr : false;
            const isDrawToday = isWeeklyToday || isBumperToday;
            const isAnnouncedUpcomingBumper = isBumper && Boolean(item.draw_date) && !isBumperToday;

            const defaultMeta = LOTTERY_PRIZE_DEFAULTS[item.code] ?? { prize: "₹1 Crore", price: "₹50" };
            const jackpotPrize = localizeAmountUnits(locale, item.jackpot || defaultMeta.prize, { crore: tc("crore"), lakh: tc("lakh") });
            const ticketPrice = item.ticket_price || defaultMeta.price;
            const targetUrl = getLotteryUrl(item.code);
            const drawTime = item.draw_time || (isBumper ? "2:00 PM" : "3:00 PM");
            const drawDate = item.draw_date ? (isEnglish ? item.draw_date : formatIsoDate(locale, item.draw_date)) : "";
            const name = isEnglish ? item.name : getLotteryName(locale, item.code, item.name);
            const secondaryName = locale === "ml" ? "" : item.nameMl;

            const logo = getLotteryLogoThumb(item.code);

            return (
              <Paper
                key={item.code}
                elevation={0}
                component={Link}
                href={targetUrl}
                sx={{
                  display: "block",
                  textDecoration: "none",
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: "16px",
                  bgcolor: isDrawToday ? "#F0FDF4" : "#FFFFFF",
                  border: isDrawToday ? "1.5px solid #10B981" : "1.5px solid #E2E8F0",
                  boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: isDrawToday ? "#059669" : "#0B3C5D",
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 20px rgba(11, 60, 93, 0.1)",
                  },
                }}
              >
                {/* Top Badges Row */}
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1.5,
                    gap: 1,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", minWidth: 0 }}>
                    {/* Code Badge */}
                    <Box
                      sx={{
                        bgcolor: "#0B3C5D",
                        color: "#FFFFFF",
                        px: 1.25,
                        py: 0.4,
                        borderRadius: "8px",
                        fontWeight: 900,
                        fontSize: "0.8rem",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {item.code}
                    </Box>

                    {/* Schedule Day / Season Tag */}
                    {isBumper ? (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          bgcolor: "#EBF5FF",
                          color: "#0B3C5D",
                          px: 1.2,
                          py: 0.4,
                          borderRadius: "8px",
                          fontWeight: 800,
                          fontSize: "0.75rem",
                        }}
                      >
                        <AutoAwesomeIcon sx={{ fontSize: 14, flexShrink: 0 }} />
                        <span>
                          {(item.draw_season ? seasonLabel(locale, item.code, item.draw_season, t) : "") ||
                            (item.day ? formatCatalogWeekday(locale, item.day) : "") ||
                            t("annualBumper")}
                        </span>
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          bgcolor: isDrawToday ? "#D1FAE5" : "#EBF5FF",
                          color: isDrawToday ? "#065F46" : "#0B3C5D",
                          px: 1.2,
                          py: 0.4,
                          borderRadius: "8px",
                          fontWeight: 800,
                          fontSize: "0.75rem",
                        }}
                      >
                        <CalendarMonthIcon sx={{ fontSize: 14, flexShrink: 0 }} />
                        <span>{formatCatalogWeekday(locale, item.day)}</span>
                      </Box>
                    )}
                  </Box>

                  {/* Right Status Pill */}
                  {isDrawToday ? (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.75,
                        bgcolor: "#DCFCE7",
                        border: "1px solid #86EFAC",
                        color: "#15803D",
                        px: 1.25,
                        py: 0.4,
                        borderRadius: "12px",
                        fontWeight: 900,
                        fontSize: "0.72rem",
                        letterSpacing: isEnglish ? "0.02em" : "normal",
                      }}
                    >
                      <Box
                        sx={{
                          width: 7,
                          height: 7,
                          flexShrink: 0,
                          borderRadius: "50%",
                          bgcolor: "#16A34A",
                          animation: "pulseDot 1.5s infinite ease-in-out",
                          "@keyframes pulseDot": {
                            "0%": { transform: "scale(0.9)", opacity: 0.7 },
                            "50%": { transform: "scale(1.3)", opacity: 1 },
                            "100%": { transform: "scale(0.9)", opacity: 0.7 },
                          },
                        }}
                      />
                      <span>{t("drawsToday")}</span>
                    </Box>
                  ) : isAnnouncedUpcomingBumper ? (
                    <Box
                      sx={{
                        bgcolor: "#F1F5F9",
                        color: "#475569",
                        px: 1.1,
                        py: 0.4,
                        borderRadius: "6px",
                        fontWeight: 800,
                        fontSize: "0.75rem",
                      }}
                    >
                      {drawDate}
                    </Box>
                  ) : (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        bgcolor: "#F1F5F9",
                        color: "#64748B",
                        px: 1,
                        py: 0.35,
                        borderRadius: "6px",
                        fontWeight: 700,
                        fontSize: "0.75rem",
                      }}
                    >
                      <AccessTimeIcon sx={{ fontSize: 14 }} />
                      <span>{drawTime}</span>
                    </Box>
                  )}
                </Box>

                {/* Main Title Section with Logo */}
                <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1.5, sm: 2 }, mb: 1.5 }}>
                  {logo && (
                    <Box
                      component="img"
                      src={logo}
                      alt={isEnglish ? getLotteryLogoAlt(item.name, item.day) : t("logoAlt", { name })}
                      sx={{
                        width: { xs: 52, sm: 60 },
                        height: { xs: 52, sm: 60 },
                        borderRadius: "12px",
                        objectFit: "cover",
                        border: "1.5px solid #E2E8F0",
                        bgcolor: "#F8FAFC",
                        flexShrink: 0,
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      }}
                    />
                  )}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 900,
                        fontSize: { xs: "1.15rem", sm: "1.25rem" },
                        color: "#0F172A",
                        lineHeight: 1.25,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {name}
                    </Typography>
                    {secondaryName && secondaryName !== name && (
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          color: "#64748B",
                          fontSize: "0.85rem",
                          mt: 0.25,
                        }}
                      >
                        {secondaryName}
                      </Typography>
                    )}
                  </Box>
                </Box>

                {/* Prize & Price Stats Chips */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
                  {/* 1st Prize Chip */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.6,
                      bgcolor: "#EBF5FF",
                      border: "1px solid #BFDBFE",
                      px: 1.2,
                      py: 0.6,
                      borderRadius: "8px",
                    }}
                  >
                    <EmojiEventsIcon sx={{ fontSize: 16, color: "#0B3C5D", flexShrink: 0 }} />
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#0B3C5D" }}>
                      {tc("prize1st")}: <strong style={{ fontWeight: 900 }}>{jackpotPrize}</strong>
                    </Typography>
                  </Box>

                  {/* Ticket Price Chip */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      bgcolor: "#F1F5F9",
                      px: 1.1,
                      py: 0.6,
                      borderRadius: "8px",
                    }}
                  >
                    <LocalOfferIcon sx={{ fontSize: 14, color: "#475569" }} />
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 800, color: "#334155" }}>
                      {ticketPrice}
                    </Typography>
                  </Box>
                </Box>

                {/* Announced Date Card (if upcoming bumper) */}
                {isAnnouncedUpcomingBumper && (
                  <Box
                    sx={{
                      bgcolor: "#F8FAFC",
                      borderRadius: "8px",
                      p: 1.2,
                      border: "1px solid #E2E8F0",
                      mb: 1.5,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: "0.7rem",
                        fontWeight: 800,
                        color: "#64748B",
                        textTransform: isEnglish ? "uppercase" : "none",
                        display: "block",
                      }}
                    >
                      {t("announcedDrawDate")}
                    </Typography>
                    <Typography sx={{ fontSize: "0.85rem", fontWeight: 900, color: "#0F172A" }}>
                      {drawDate} • {drawTime}
                    </Typography>
                  </Box>
                )}

                {/* Bottom Footer Action */}
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 1,
                    pt: 1.25,
                    borderTop: "1px solid #F1F5F9",
                  }}
                >
                  <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, color: "#94A3B8" }}>
                    {isBumper ? t("annualBumperAt", { time: drawTime }) : t("weeklyDrawAt", { time: drawTime })}
                  </Typography>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.6, ml: "auto" }}>
                    <Typography sx={{ fontSize: "0.825rem", fontWeight: 800, color: "#0B3C5D" }}>
                      {t("viewResults")}
                    </Typography>
                    <Box
                      sx={{
                        width: 22,
                        height: 22,
                        flexShrink: 0,
                        borderRadius: "50%",
                        bgcolor: "#EBF5FF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <ChevronRightIcon sx={{ fontSize: 16, color: "#0B3C5D" }} />
                    </Box>
                  </Box>
                </Box>
              </Paper>
            );
          })}
        </Box>
      )}

      {/* Not while the list is loading (empty page), and below the last lottery card */}
      {!isLoading && currentList.length > 0 && <DisplayAd variant="horizontal" />}

      {/* Evergreen Editorial Comparison: Weekly vs. Bumper Schedules & Statutory Rules */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          mt: 5,
          borderRadius: "16px",
          border: "1px solid #E5E7EB",
          bgcolor: "#FFFFFF",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 800, color: "#0B3C5D", mb: 1.5, overflowWrap: "break-word" }}>
          {t("guideHeading")}
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 2 }}>
          {renderRich(t("guideIntro"))}
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#111827", mb: 1 }}>
              {t("weeklyGuideHeading")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75 }}>
              {renderRich(t("weeklyGuideText"))}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#111827", mb: 1 }}>
              {t("bumperGuideHeading")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75 }}>
              {renderRich(t("bumperGuideText"))}
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
