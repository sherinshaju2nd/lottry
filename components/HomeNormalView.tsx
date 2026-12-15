"use client";

import React, { useState, useMemo } from "react";
import { renderRich } from "@/components/i18n/RichText";
import Link from "@/components/i18n/LocaleLink";
import { DisplayAd } from "@/components/ads/Ads";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Skeleton from "@mui/material/Skeleton";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

import BoltIcon from "@mui/icons-material/Bolt";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  StructuredDrawResult,
  getLotteryUrl,
  hasAnyDrawResult,
  getLotteryJackpot,
} from "@/lib/supabase";
import { LotteryItem } from "@/app/[lang]/HomeLiveClient";
import DrawStatusBadge from "@/components/DrawStatusBadge";
import type { DrawStatus } from "@/lib/drawStatus";
import HeroBannerImage from "@/components/HeroBannerImage";
import { HERO_CARD_OVERLAY } from "@/lib/heroBanner";
import { formatDrawDateDotted } from "@/lib/drawIndexing";
import { useLocale, useT } from "@/lib/i18n/client";
import { localizeAmountUnits } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";

interface HomeNormalViewProps {
  todayLottery: LotteryItem;
  todayISTDate: string;
  todayDrawResult: StructuredDrawResult | null;
  allDraws: StructuredDrawResult[];
  /** Total draws on the server (allDraws holds only the pages loaded so far). */
  totalDraws?: number;
  /** True while the server has rows not yet in allDraws. */
  hasMoreDraws?: boolean;
  /** Fetches the next page of older draws into allDraws. */
  onLoadMoreDraws?: () => Promise<void>;
  isLoading: boolean;
  isTodayBumper: boolean;
  isAfter3PM: boolean;
  /** Admin-set status of today's draw (live / completed), or null when not set. */
  todayDrawStatus?: DrawStatus | null;
}

const PAGE_SIZE = 10;

// Format YYYY-MM-DD -> DD/MM/YYYY
function formatDDMMYYYY(dateStr?: string): string {
  if (!dateStr) return "";
  const clean = dateStr.split("T")[0];
  const parts = clean.split("-");
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return dateStr;
}

// Format Draw Code e.g. "BT-71"
function formatDrawCodeBadge(draw: { lottery_code?: string; draw_code?: string }): string {
  const code = (draw.lottery_code || "").toUpperCase();
  const num = (draw.draw_code || "").toUpperCase();
  if (!num) return code;
  if (num.startsWith(code)) return num;
  return `${code}-${num}`;
}

// Check if draw has reached 9th prize or full final completion
function isDrawCompletedWith9th(draw: StructuredDrawResult | null | undefined): boolean {
  if (!draw || !draw.prizes) return false;
  const has9th = Array.isArray(draw.prizes["9th"]) && draw.prizes["9th"].length > 0;
  if (has9th) return true;

  const has8th = Array.isArray(draw.prizes["8th"]) && draw.prizes["8th"].length > 0;
  const has1st = !!(
    draw.first?.ticket &&
    draw.first.ticket.trim().length > 3 &&
    draw.first.ticket.toLowerCase() !== "pending" &&
    draw.first.ticket.toLowerCase() !== "n/a"
  );

  if (has8th && has1st) {
    const has9thAmount = !!draw.prizes.amounts?.["9th"];
    if (!has9thAmount) return true;
    const has7th = Array.isArray(draw.prizes["7th"]) && draw.prizes["7th"].length > 0;
    const has6th = Array.isArray(draw.prizes["6th"]) && draw.prizes["6th"].length > 0;
    if (has7th && has6th) return true;
  }
  return false;
}

export default function HomeNormalView({
  todayLottery,
  todayISTDate,
  todayDrawResult,
  allDraws,
  totalDraws = 0,
  hasMoreDraws = false,
  onLoadMoreDraws,
  isLoading,
  isAfter3PM,
  todayDrawStatus = null,
}: HomeNormalViewProps) {
  const locale = useLocale();
  const t = useT("homeViews");
  const tc = useT("common");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);

  // Top featured draw is always Today's draw
  const topFeaturedDraw = useMemo<StructuredDrawResult>(() => {
    if (todayDrawResult) return todayDrawResult;
    return {
      draw_date: todayISTDate,
      draw_name: todayLottery.name,
      draw_code: todayLottery.code,
      lottery_code: todayLottery.code,
      first: {},
      prizes: {},
    };
  }, [todayDrawResult, todayISTDate, todayLottery]);

  // The admin's manual status (set in the admin panel) wins over the guess from the prizes.
  const isTopCompleted = useMemo(() => {
    if (todayDrawStatus) return todayDrawStatus === "completed";
    return isDrawCompletedWith9th(topFeaturedDraw);
  }, [topFeaturedDraw, todayDrawStatus]);

  const hasTopFirstPrize = useMemo(() => {
    return !!(
      topFeaturedDraw?.first?.ticket &&
      topFeaturedDraw.first.ticket.trim().length > 3 &&
      topFeaturedDraw.first.ticket.toLowerCase() !== "pending" &&
      topFeaturedDraw.first.ticket.toLowerCase() !== "n/a"
    );
  }, [topFeaturedDraw]);

  const isTopLive = useMemo(() => {
    if (topFeaturedDraw?.draw_date !== todayISTDate || isTopCompleted) return false;
    if (todayDrawStatus === "live") return true;
    return isAfter3PM || hasAnyDrawResult(topFeaturedDraw);
  }, [topFeaturedDraw, todayISTDate, isTopCompleted, isAfter3PM, todayDrawStatus]);

  const isTopPreDraw = useMemo(() => {
    return topFeaturedDraw.draw_date === todayISTDate && !isTopLive && !isTopCompleted;
  }, [topFeaturedDraw.draw_date, todayISTDate, isTopLive, isTopCompleted]);

  const topJackpot = useMemo(() => {
    const raw =
      todayLottery.jackpot ||
      getLotteryJackpot(topFeaturedDraw.lottery_code || topFeaturedDraw.draw_code || todayLottery.code) ||
      "₹1 Crore";
    return localizeAmountUnits(locale, raw, { crore: tc("crore"), lakh: tc("lakh") });
  }, [todayLottery.jackpot, todayLottery.code, topFeaturedDraw, tc, locale]);

  // Remaining past draws excluding top featured draw
  const remainingDraws = useMemo(() => {
    if (allDraws.length === 0) return [];
    if (topFeaturedDraw?.draw_date) {
      return allDraws.filter((d) => d.draw_date !== topFeaturedDraw.draw_date);
    }
    return allDraws.slice(1);
  }, [allDraws, topFeaturedDraw]);

  const paginatedDraws = useMemo(() => {
    return remainingDraws.slice(0, visibleCount);
  }, [remainingDraws, visibleCount]);

  // Rows still to show: loaded-but-hidden ones plus those not fetched from the server yet.
  const remainingCount = useMemo(() => {
    const excludedCount = allDraws.length - remainingDraws.length;
    const serverRemaining = Math.max(remainingDraws.length, totalDraws - excludedCount);
    return Math.max(serverRemaining - visibleCount, 0);
  }, [allDraws.length, remainingDraws.length, totalDraws, visibleCount]);

  const canLoadMore = visibleCount < remainingDraws.length || hasMoreDraws;

  const handleLoadMore = async () => {
    setLoadingMore(true);
    try {
      // Fetch the next server page only when the already-loaded rows run out.
      if (visibleCount + PAGE_SIZE > remainingDraws.length && hasMoreDraws && onLoadMoreDraws) {
        await onLoadMoreDraws();
      }
      setVisibleCount((prev) => prev + PAGE_SIZE);
    } catch (err: unknown) {
      console.error("[home] load more failed:", err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingMore(false);
    }
  };

  const topBadgeCode = formatDrawCodeBadge(topFeaturedDraw);
  const topDateFormatted = formatDDMMYYYY(topFeaturedDraw.draw_date);
  const topLotteryName = getLotteryName(
    locale,
    topFeaturedDraw.lottery_code || todayLottery.code,
    topFeaturedDraw.draw_name || todayLottery.name,
  );

  return (
    <Box sx={{ width: "100%", maxWidth: 1100, mx: "auto", pb: 6 }}>
      {/* Top Full-Width Featured Card */}
      <Box sx={{ mb: 3 }}>
        {isLoading ? (
          <Skeleton
            variant="rounded"
            height={150}
            sx={{ borderRadius: "14px" }}
          />
        ) : (
          <Paper
            component={Link}
            href={getLotteryUrl(topFeaturedDraw.lottery_code || "BT", topFeaturedDraw.draw_date)}
            elevation={0}
            sx={{
              display: "block",
              textDecoration: "none",
              borderRadius: "14px",
              bgcolor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              boxShadow: "0 4px 14px rgba(15, 23, 42, 0.08)",
              overflow: "hidden",
              cursor: "pointer",
              transition: "transform 0.15s ease, box-shadow 0.15s ease",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 8px 22px rgba(11, 60, 93, 0.18)",
              },
            }}
          >
            {/* Top Blue Header (50% split) */}
            <Box
              sx={{
                bgcolor: "rgb(11, 60, 93)",
                px: { xs: 2, sm: 3 },
                py: { xs: 2.2, sm: 2.8 },
                minHeight: { xs: 92, sm: 104 },
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                // Own stacking context: the artwork (z-index -1) paints above the navy fill but
                // below the title, pill and badges.
                isolation: "isolate",
                color: "#FFFFFF",
                textShadow: "0 1px 3px rgba(4, 20, 36, 0.45)",
              }}
            >
              {/* Backwaters artwork (phone / tablet composition) under a navy tint */}
              <HeroBannerImage variant="compact" priority zIndex={-1} />
              <Box aria-hidden="true" sx={{ position: "absolute", inset: 0, zIndex: -1, background: HERO_CARD_OVERLAY }} />
              {/* 1. Live Pulsing Badge */}
              {isTopLive && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    bgcolor: "#DC2626",
                    color: "#FFFFFF",
                    px: 1.2,
                    py: 0.4,
                    borderRadius: "6px",
                    display: "flex",
                    alignItems: "center",
                    gap: 0.7,
                    boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
                    zIndex: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      bgcolor: "#FFFFFF",
                      animation: "pulse 1.4s infinite",
                      "@keyframes pulse": {
                        "0%": { opacity: 1 },
                        "50%": { opacity: 0.3 },
                        "100%": { opacity: 1 },
                      },
                    }}
                  />
                  <Typography sx={{ fontSize: "0.72rem", fontWeight: 900, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    {tc("live")}
                  </Typography>
                </Box>
              )}

              {/* 2. Diagonal Red NEW Ribbon if draw completed */}
              {isTopCompleted && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: 54,
                    height: 54,
                    overflow: "hidden",
                    zIndex: 2,
                    borderTopLeftRadius: "14px",
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      top: 9,
                      left: -22,
                      width: 76,
                      height: 20,
                      bgcolor: "#DC2626",
                      transform: "rotate(-45deg)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 2px 4px rgba(0,0,0,0.25)",
                    }}
                  >
                    <Typography sx={{ color: "#FFFFFF", fontSize: "0.62rem", fontWeight: 900, letterSpacing: "0.08em", lineHeight: 1 }}>
                      {t("newBadgeShort")}
                    </Typography>
                  </Box>
                </Box>
              )}

              {/* Top-Right Code Badge */}
              <Box
                sx={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  bgcolor: "#2563EB",
                  color: "#FFFFFF",
                  px: 1.1,
                  py: 0.35,
                  borderRadius: "6px",
                  zIndex: 2,
                }}
              >
                <Typography sx={{ fontSize: { xs: "0.72rem", sm: "0.8rem" }, fontWeight: 800, letterSpacing: "0.04em" }}>
                  {topBadgeCode}
                </Typography>
              </Box>

              {/* Centered Large Lottery Name as Primary H1 */}
              <Typography
                component="h1"
                suppressHydrationWarning
                sx={{
                  fontSize: { xs: "1.15rem", sm: "1.35rem" },
                  fontWeight: 900,
                  color: "#FFFFFF",
                  textAlign: "center",
                  letterSpacing: "0.03em",
                  textTransform: "uppercase",
                  // Start below the top-corner code badge / NEW ribbon so they never touch the title
                  mt: { xs: 2.5, sm: 2 },
                  px: 4,
                }}
              >
                {/* Keyword + date first: matches "kerala lottery result 11-12-2026" searches */}
                {/* The date and the ticket never break inside (12-12-2026 split at a hyphen on phones). */}
                {renderRich(t("normalH1"), {
                  values: {
                    date: <span className="whitespace-nowrap">{formatDrawDateDotted(todayISTDate).replace(/\./g, "-")}</span>,
                    name: topLotteryName,
                  },
                })}
              </Typography>

              {todayDrawStatus && (
                <Box sx={{ mt: 1, display: "flex", justifyContent: "center", textShadow: "none" }}>
                  <DrawStatusBadge status={todayDrawStatus} showMalayalam />
                </Box>
              )}

              {/* Status info pill under name */}
              {hasTopFirstPrize ? (
                <Box
                  sx={{
                    mt: 1,
                    bgcolor: "rgba(0, 0, 0, 0.28)",
                    border: "1px solid rgba(253, 224, 71, 0.5)",
                    borderRadius: "20px",
                    px: 1.8,
                    py: 0.45,
                    display: "flex",
                    alignItems: "center",
                    gap: 0.8,
                  }}
                >
                  <EmojiEventsIcon sx={{ fontSize: 15, color: "#FDE047" }} />
                  <Typography sx={{ color: "#FFFFFF", fontSize: "0.82rem", fontWeight: 800, minWidth: 0 }}>
                    {renderRich(t("firstPrizeWithTicket", { amount: topJackpot }), {
                      values: { ticket: <span className="whitespace-nowrap">{topFeaturedDraw.first?.ticket}</span> },
                    })}
                  </Typography>
                </Box>
              ) : isTopLive && todayDrawStatus !== "live" ? (
                // Skipped when the admin set Live: the status badge above already says it.
                <Box
                  sx={{
                    mt: 1,
                    bgcolor: "rgba(255, 255, 255, 0.18)",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    borderRadius: "20px",
                    px: 1.6,
                    py: 0.4,
                    display: "flex",
                    alignItems: "center",
                    gap: 0.8,
                  }}
                >
                  <BoltIcon sx={{ fontSize: 15, color: "#FDE047" }} />
                  <Typography sx={{ color: "#FFFFFF", fontSize: "0.8rem", fontWeight: 700, minWidth: 0 }}>
                    {t("liveInProgressFirst", { amount: topJackpot })}
                  </Typography>
                </Box>
              ) : isTopPreDraw ? (
                <Box
                  sx={{
                    mt: 1,
                    bgcolor: "rgba(255, 255, 255, 0.15)",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    borderRadius: "20px",
                    px: 1.6,
                    py: 0.4,
                    display: "flex",
                    alignItems: "center",
                    gap: 0.8,
                  }}
                >
                  <EmojiEventsIcon sx={{ fontSize: 14, color: "#FDE047" }} />
                  <Typography sx={{ color: "#FFFFFF", fontSize: "0.78rem", fontWeight: 800, minWidth: 0 }}>
                    {`${tc("prize1st")}: ${topJackpot}`}
                  </Typography>
                </Box>
              ) : null}
            </Box>

            {/* Bottom White Date Section */}
            <Box
              sx={{
                bgcolor: "#FFFFFF",
                py: 1.4,
                px: 2,
                textAlign: "center",
                borderTop: "1px solid #E2E8F0",
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "1.05rem", sm: "1.15rem" },
                  fontWeight: 800,
                  color: "#0F172A",
                  letterSpacing: "0.03em",
                }}
              >
                {topDateFormatted}
              </Typography>
            </Box>
          </Paper>
        )}
      </Box>

      {/* Small banner between the featured result card and the recent draws grid */}
      <DisplayAd variant="topBanner" framed sx={{ mt: 3, mb: 3 }} />

      {/* Section Header Row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
          mt: 3,
          mb: 1.5,
          px: 0.5,
        }}
      >
        <Typography
          sx={{
            fontSize: "0.82rem",
            fontWeight: 800,
            color: "#64748B",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {t("recentDraws")}
        </Typography>

        <Chip
          label={isLoading ? tc("loading") : t("drawsCountShort", { count: remainingDraws.length || 0 })}
          size="small"
          sx={{
            bgcolor: "#E2E8F0",
            color: "#334155",
            fontWeight: 800,
            fontSize: "0.75rem",
            height: 22,
          }}
        />
      </Box>

      {/* 2-Column Grid (on mobile: 2 cards per row `xs: 6`, tablet: 3 cards `sm: 4`, desktop: 4 cards `md: 3`) */}
      <Grid container spacing={{ xs: 1.5, sm: 2 }}>
        {isLoading && paginatedDraws.length === 0 ? (
          Array.from({ length: 10 }).map((_, i) => (
            <Grid key={i} size={{ xs: 6, sm: 4, md: 3, lg: 3 }}>
              <Skeleton
                variant="rounded"
                height={125}
                sx={{ borderRadius: "12px" }}
              />
            </Grid>
          ))
        ) : (
          paginatedDraws.map((item, index) => {
            const formattedDate = formatDDMMYYYY(item.draw_date);
            const badgeCode = formatDrawCodeBadge(item);
            const isLatestGridDraw = index === 0 && !isTopLive && !isTopCompleted;

            return (
              <Grid key={`${item.draw_date}-${item.lottery_code}-${index}`} size={{ xs: 6, sm: 4, md: 3, lg: 3 }}>
                <Paper
                  component={Link}
                  href={getLotteryUrl(item.lottery_code || "BT", item.draw_date)}
                  elevation={0}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    textDecoration: "none",
                    height: "100%",
                    borderRadius: "12px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "transform 0.15s ease, box-shadow 0.15s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 16px rgba(11, 60, 93, 0.15)",
                    },
                  }}
                >
                  {/* Top Blue Header (50% height) */}
                  <Box
                    sx={{
                      bgcolor: "rgb(11, 60, 93)",
                      py: { xs: 2, sm: 2.2 },
                      px: 1.2,
                      minHeight: { xs: 80, sm: 86 },
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      flex: 1,
                    }}
                  >
                    {/* Diagonal NEW Ribbon on 1st past draw when today is pre-draw */}
                    {isLatestGridDraw && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: 44,
                          height: 44,
                          overflow: "hidden",
                          zIndex: 2,
                          borderTopLeftRadius: "12px",
                        }}
                      >
                        <Box
                          sx={{
                            position: "absolute",
                            top: 7,
                            left: -19,
                            width: 66,
                            height: 17,
                            bgcolor: "#DC2626",
                            transform: "rotate(-45deg)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                          }}
                        >
                          <Typography sx={{ color: "#FFFFFF", fontSize: "0.55rem", fontWeight: 900, letterSpacing: "0.06em", lineHeight: 1 }}>
                            {t("newBadgeShort")}
                          </Typography>
                        </Box>
                      </Box>
                    )}

                    {/* Code Badge top-right */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: 6,
                        right: 6,
                        bgcolor: "#2563EB",
                        color: "#FFFFFF",
                        px: 0.8,
                        py: 0.25,
                        borderRadius: "5px",
                        zIndex: 2,
                      }}
                    >
                      <Typography sx={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "0.02em" }}>
                        {badgeCode}
                      </Typography>
                    </Box>

                    {/* Lottery Name */}
                    <Typography
                      sx={{
                        fontSize: { xs: "0.85rem", sm: "0.925rem" },
                        fontWeight: 900,
                        color: "#FFFFFF",
                        textAlign: "center",
                        letterSpacing: "0.02em",
                        textTransform: "uppercase",
                        lineHeight: 1.3,
                        mt: 1.5,
                        px: 0.5,
                        maxWidth: "100%",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {getLotteryName(locale, item.lottery_code || item.draw_code, item.draw_name)}
                    </Typography>
                  </Box>

                  {/* Bottom White Date Section (50% height) */}
                  <Box
                    sx={{
                      bgcolor: "#FFFFFF",
                      py: 1.2,
                      px: 1,
                      textAlign: "center",
                      borderTop: "1px solid #E2E8F0",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: { xs: "0.875rem", sm: "0.95rem" },
                        fontWeight: 800,
                        color: "#0F172A",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {formattedDate}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            );
          })
        )}
      </Grid>

      {/* Pagination / Load More Button */}
      {canLoadMore && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Button
            onClick={handleLoadMore}
            disabled={loadingMore}
            variant="outlined"
            startIcon={<ExpandMoreIcon />}
            sx={{
              borderColor: "#CBD5E1",
              color: "#0B3C5D",
              bgcolor: "#FFFFFF",
              fontWeight: 800,
              fontSize: "0.875rem",
              borderRadius: "10px",
              px: 3.5,
              py: 1.1,
              textTransform: "none",
              boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
              "&:hover": {
                bgcolor: "#F8FAFC",
                borderColor: "#0B3C5D",
              },
            }}
          >
            {loadingMore ? tc("loading") : t("loadMoreDraws", { count: remainingCount })}
          </Button>
        </Box>
      )}
    </Box>
  );
}
