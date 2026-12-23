"use client";

import React, { useEffect, useState, useMemo, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import AddIcon from "@mui/icons-material/Add";
import MicIcon from "@mui/icons-material/Mic";
import CloseIcon from "@mui/icons-material/Close";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import LayersIcon from "@mui/icons-material/Layers";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import DescriptionIcon from "@mui/icons-material/Description";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Link from "@/components/i18n/LocaleLink";
import confetti from "canvas-confetti";
import {
  StructuredDrawResult,
  getLotteryUrl,
  formatTicketSearchInput,
  hasAnyDrawResult,
  mergeDrawLists,
  createDrawFreshnessStore,
  resolveFreshDraws,
} from "@/lib/drawShared";
import { startGatedChannel } from "@/lib/liveRealtime";
import ModernDatePicker from "@/components/ModernDatePicker";
import SavedWatchlistDrawer from "@/components/SavedWatchlistDrawer";
import AiTicketScanner from "@/components/AiTicketScanner";
import JustMissModal from "@/components/JustMissModal";
import {
  addRecentSearch,
  getSavedWatchlist,
  addToWatchlist,
  SavedTicket,
} from "@/lib/ticket-storage";
import { trackEvent } from "@/lib/analytics";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatIsoDate } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";

type SearchT = ReturnType<typeof useT<"search">>;
type CommonT = ReturnType<typeof useT<"common">>;

const MAX_RANGE = 50;
const SHORT_DATE: Intl.DateTimeFormatOptions = { day: "2-digit", month: "2-digit", year: "numeric" };

const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : String(err));

/** Today's date in IST as YYYY-MM-DD (draw dates are IST calendar days). */
const todayInIst = (): string => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const fireConfetti = (particleCount: number, spread: number) => {
  try {
    confetti({ particleCount, spread, origin: { y: 0.6 } });
  } catch (err: unknown) {
    console.warn("[search] confetti failed:", errorMessage(err));
  }
};

const COMMON_TIER_KEYS = {
  "1": "prize1st",
  "2": "prize2nd",
  "3": "prize3rd",
  "4": "prize4th",
  "5": "prize5th",
  "6": "prize6th",
  "7": "prize7th",
  "8": "prize8th",
  "9": "prize9th",
} as const;

/** "1st Prize Winner" / "2nd Prize" / "Consolation Prize" (from /api/search) → localized tier name. */
const prizeTierLabel = (tier: string, tc: CommonT): string => {
  if (/consolation/i.test(tier)) return tc("prizeConsolation");
  const digit = tier.match(/^(\d)/)?.[1] as keyof typeof COMMON_TIER_KEYS | undefined;
  return digit && digit in COMMON_TIER_KEYS ? tc(COMMON_TIER_KEYS[digit]) : tier;
};

const createSearchSchema = (t: SearchT) =>
  yup.object({
    ticketNumber: yup
      .string()
      .required(t("errRequired"))
      .test("has-digits", t("errMinDigits"), (val) => (val ?? "").replace(/\D/g, "").length >= 4),
    drawDate: yup.string().optional(),
  });

type SearchInput = yup.InferType<ReturnType<typeof createSearchSchema>>;

interface SearchMatch {
  draw_date: string;
  draw_name: string;
  draw_code: string;
  lottery_code: string;
  prize_tier: string;
  prize_amount?: string;
  ticket_matched: string;
}

interface BatchTicketResult {
  ticketNumber: string;
  matches: SearchMatch[];
}

const fetchMatches = async (query: string, dateFilter: string | null): Promise<SearchMatch[]> => {
  const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { results = [] } = ((await res.json()) ?? {}) as { results?: SearchMatch[] };
  const date = dateFilter?.trim();
  return date ? results.filter((m) => m.draw_date === date) : results;
};

const highlightUrl = (lotteryCode: string, drawDate: string, ticket: string): string =>
  `${getLotteryUrl(lotteryCode, drawDate)}?highlight=${encodeURIComponent(ticket)}`;

const labelHintSx = { color: "#64748B", fontWeight: 600 } as const;

const scrollButtonSx = {
  width: 28,
  height: 28,
  bgcolor: "#FFFFFF",
  border: "1.5px solid #CBD5E1",
  color: "#0B3C5D",
  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  "&:hover": { bgcolor: "#EBF5FF", borderColor: "#0B3C5D" },
} as const;

/** "Draw Date Filter" heading + date picker (single and batch mode). */
const DrawDateFilter = ({
  value,
  onChange,
  publishedDates,
}: {
  value: string | null;
  onChange: (value: string | null) => void;
  publishedDates: string[];
}) => {
  const t = useT("search");
  const hint = t("drawDateFilterHint");
  return (
    <Box>
      <Typography
        variant="subtitle2"
        sx={{
          fontWeight: 800,
          color: "#0F172A",
          fontSize: "0.9rem",
          // Extra gap so a wrapped line clears the date picker's floating label
          mb: 2,
        }}
      >
        {t("drawDateFilter")} {hint && <span style={labelHintSx}>{hint}</span>}
      </Typography>
      <ModernDatePicker
        value={value ?? ""}
        onChange={(val) => onChange(val)}
        label={t("datePickerLabel")}
        publishedDates={publishedDates}
      />
    </Box>
  );
};

/** "Or select recent draw" divider + horizontally scrolling recent-draw cards. */
const RecentDrawsPicker = ({
  draws,
  selectedDate,
  onSelect,
}: {
  draws: StructuredDrawResult[];
  selectedDate: string | null;
  onSelect: (date: string | null) => void;
}) => {
  const t = useT("search");
  const locale = useLocale();
  const scrollRef = useRef<HTMLDivElement>(null);
  const hint = t("recentDrawsHint");

  const scrollDraws = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: direction === "left" ? -220 : 220, behavior: "smooth" });
  };

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", my: 1.5 }}>
        <Box sx={{ flex: 1, height: 1, bgcolor: "#E2E8F0" }} />
        <Typography
          variant="caption"
          sx={{ mx: 2, fontWeight: 800, color: "#94A3B8", letterSpacing: "0.08em", textAlign: "center" }}
        >
          {t("orSelectRecent")}
        </Typography>
        <Box sx={{ flex: 1, height: 1, bgcolor: "#E2E8F0" }} />
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, mb: 1 }}>
        <Typography variant="caption" sx={{ display: "block", fontWeight: 800, color: "#334155", fontSize: "0.8rem" }}>
          {t("recentDraws")}
          {hint && <span style={{ color: "#64748B" }}> {hint}</span>}:
        </Typography>

        {/* Left & Right Scroll Buttons */}
        <Box sx={{ display: "flex", gap: 0.75, alignItems: "center", flexShrink: 0 }}>
          <IconButton size="small" onClick={() => scrollDraws("left")} sx={scrollButtonSx} aria-label={t("scrollLeft")}>
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => scrollDraws("right")} sx={scrollButtonSx} aria-label={t("scrollRight")}>
            <ChevronRightIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          gap: 1.25,
          overflowX: "auto",
          pb: 1,
          scrollBehavior: "smooth",
          "&::-webkit-scrollbar": { height: 5 },
          "&::-webkit-scrollbar-thumb": { bgcolor: "#CBD5E1", borderRadius: 4 },
        }}
      >
        {draws.slice(0, 10).map((draw, idx) => {
          const isSelected = selectedDate === draw.draw_date;
          return (
            <Box
              key={`${draw.draw_date}${draw.lottery_code || idx}`}
              onClick={() => onSelect(isSelected ? null : draw.draw_date)}
              sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: isSelected ? "#0B3C5D" : "#E0F2FE",
                color: isSelected ? "#FFFFFF" : "#0F172A",
                borderRadius: "12px",
                py: 1,
                px: 1.5,
                border: "1.5px solid",
                borderColor: isSelected ? "#0F2C59" : "#BAE6FD",
                cursor: "pointer",
                flexShrink: 0,
                transition: "all 0.2s ease",
                boxShadow: isSelected ? "0 4px 12px rgba(11,60,93,0.3)" : "none",
                "&:hover": {
                  bgcolor: isSelected ? "#0B3C5D" : "#BAE6FD",
                  transform: "translateY(-1px)",
                },
              }}
            >
              <Box sx={{ mr: 1.5 }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 800,
                    fontSize: "0.85rem",
                    color: isSelected ? "#FFFFFF" : "#0F172A",
                    lineHeight: 1.2,
                    mb: 0.25,
                  }}
                >
                  {getLotteryName(locale, draw.lottery_code || draw.draw_code, draw.draw_name)}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: isSelected ? "#93C5FD" : "#475569", fontSize: "0.75rem", fontWeight: 600 }}
                >
                  {draw.draw_date ? formatIsoDate(locale, draw.draw_date, SHORT_DATE) : ""}
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 1,
                  height: 26,
                  borderLeft: "1px dashed",
                  borderColor: isSelected ? "rgba(255,255,255,0.4)" : "#93C5FD",
                  mr: 1.5,
                }}
              />

              <Box
                sx={{
                  bgcolor: isSelected ? "#10B981" : "#0B3C5D",
                  color: "#FFFFFF",
                  px: 1,
                  py: 0.4,
                  borderRadius: "6px",
                  fontWeight: 900,
                  fontSize: "0.7rem",
                  letterSpacing: "0.04em",
                }}
              >
                {draw.lottery_code || t("drawBadge")}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

const modeButtonSx = (active: boolean) =>
  ({
    borderRadius: "10px",
    py: 1,
    lineHeight: 1.25,
    "& .MuiButton-startIcon": { mr: { xs: 0.5, sm: 1 } },
    fontWeight: 800,
    fontSize: { xs: "0.8rem", sm: "0.875rem" },
    textTransform: "none",
    bgcolor: active ? "#0B3C5D" : "transparent",
    color: active ? "#FFFFFF" : "#64748B",
    boxShadow: active ? "0 4px 12px rgba(11,60,93,0.25)" : "none",
    transition: "all 0.2s ease",
    "&:hover": { bgcolor: active ? "#0B3C5D" : "#E2E8F0" },
  }) as const;

const outlinedResultButtonSx = {
  bgcolor: "#EBF5FF",
  border: "1.5px solid #0B3C5D",
  color: "#0B3C5D",
  fontWeight: 800,
  textTransform: "none",
  boxShadow: "none",
  "&:hover": { bgcolor: "#DBEAFE", borderColor: "#0F2C59", boxShadow: "none" },
} as const;

const solidJustMissButtonSx = {
  bgcolor: "#0B3C5D",
  border: "1.5px solid #0B3C5D",
  color: "#FFFFFF",
  fontWeight: 800,
  textTransform: "none",
  "&:hover": { bgcolor: "#0F2C59", borderColor: "#0F2C59" },
} as const;

export default function AdvancedSearchPage() {
  const t = useT("search");
  const tc = useT("common");
  const locale = useLocale();

  const [results, setResults] = useState<SearchMatch[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchedTicket, setSearchedTicket] = useState("");
  const [searchError, setSearchError] = useState<string | null>(null);
  // Recent draws (lightweight, no prize lists) for the carousel + default date.
  const [availableDraws, setAvailableDraws] = useState<StructuredDrawResult[]>([]);
  // Every date that has a draw, for the date-picker dots (date column only).
  const [publishedDates, setPublishedDates] = useState<string[]>([]);
  // Full draw rows (with prizes) for just the date being looked at.
  const [detailDraws, setDetailDraws] = useState<{ date: string; results: StructuredDrawResult[] } | null>(null);
  const [drawsRefreshKey, setDrawsRefreshKey] = useState(0);
  // Newest known version of each draw (socket commit time / API read time): a cached API
  // response can never roll back a newer live update.
  const [drawFreshness] = useState(createDrawFreshnessStore);

  // Mobile Pro Feature States
  const [searchMode, setSearchMode] = useState<"single" | "batch">("single");
  const [watchlist, setWatchlist] = useState<SavedTicket[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [clipboardTicket, setClipboardTicket] = useState<string | null>(null);
  const [selectedDateFilter, setSelectedDateFilter] = useState<string | null>(null);

  // Batch Mode & Range Generator Validation States
  const [batchInput, setBatchInput] = useState("");
  const [batchResults, setBatchResults] = useState<BatchTicketResult[] | null>(null);
  const [batchError, setBatchError] = useState<string | null>(null);

  const [rangeSeries, setRangeSeries] = useState("BT");
  const [rangeStart, setRangeStart] = useState("");
  const [rangeEnd, setRangeEnd] = useState("");
  const [rangeError, setRangeError] = useState<string | null>(null);
  const [isJustMissOpen, setIsJustMissOpen] = useState(false);
  const [selectedJustMissTicket, setSelectedJustMissTicket] = useState("");

  const searchSchema = useMemo(() => createSearchSchema(t), [t]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SearchInput>({
    resolver: yupResolver(searchSchema),
    defaultValues: {
      ticketNumber: "",
      drawDate: "",
    },
  });

  const currentTicketInput = watch("ticketNumber");

  const publishedDraws = useMemo(
    () => availableDraws.filter((d) => Boolean(d.first?.ticket) || (d.prizes && Object.keys(d.prizes).length > 0)),
    [availableDraws],
  );

  const publishedDateList = useMemo(
    () => Array.from(new Set([...publishedDates, ...availableDraws.map((d) => d.draw_date)])),
    [publishedDates, availableDraws],
  );

  // The date whose full prize lists are needed: the selected date, else the latest published draw.
  const detailDate = selectedDateFilter || publishedDraws[0]?.draw_date || availableDraws[0]?.draw_date || null;
  const loadedDetailDraw = useMemo(() => {
    if (!detailDate) return null;
    const fullFromRecent = availableDraws.find(
      (d) => d.draw_date === detailDate && Object.keys(d.prizes ?? {}).length > 0,
    );
    if (fullFromRecent) return fullFromRecent;
    return detailDraws?.date === detailDate ? (detailDraws.results[0] ?? null) : null;
  }, [availableDraws, detailDraws, detailDate]);
  const needsDetailFetch = Boolean(detailDate) && !availableDraws.some(
    (d) => d.draw_date === detailDate && Object.keys(d.prizes ?? {}).length > 0,
  );

  useEffect(() => {
    if (!detailDate || !needsDetailFetch) return;
    const controller = new AbortController();
    const loadDetail = async () => {
      try {
        const res = await fetch(`/api/draws?type=date&date=${encodeURIComponent(detailDate)}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const { results = [], generatedAt } = (await res.json()) ?? {};
        setDetailDraws({
          date: detailDate,
          results: Array.isArray(results) ? resolveFreshDraws(drawFreshness, results, generatedAt) : [],
        });
      } catch (err: unknown) {
        if (controller.signal.aborted) return;
        console.error("[search] draw detail fetch failed:", errorMessage(err));
      }
    };
    loadDetail();
    return () => controller.abort();
  }, [detailDate, needsDetailFetch, drawsRefreshKey, drawFreshness]);

  const selectedDraw = useMemo(() => {
    if (!selectedDateFilter) return null;
    if (loadedDetailDraw?.draw_date === selectedDateFilter) return loadedDetailDraw;
    return availableDraws.find((d) => d.draw_date === selectedDateFilter) || null;
  }, [availableDraws, loadedDetailDraw, selectedDateFilter]);

  const isSelectedDrawPublished = useMemo(() => {
    if (!selectedDateFilter) return true;
    if (selectedDraw) return hasAnyDrawResult(selectedDraw);
    // Older date whose draw is still loading: trust the published-dates list meanwhile, so
    // "not published yet" never flashes for a date that has results.
    const detailLoaded = detailDraws?.date === selectedDateFilter;
    return !detailLoaded && publishedDates.includes(selectedDateFilter);
  }, [selectedDraw, selectedDateFilter, detailDraws, publishedDates]);

  const targetDrawForJustMiss = selectedDraw || loadedDetailDraw || publishedDraws[0] || availableDraws[0] || null;

  useEffect(() => {
    // Recent draws: latest 2 dates with full prizes + 20 lightweight rows (same cached
    // payload as the homepage), and the date list for the picker — not the whole table.
    const loadDraws = async () => {
      try {
        const [res, datesRes] = await Promise.all([
          fetch(`/api/draws?type=home`),
          fetch(`/api/draws?type=published-dates`),
        ]);
        const datesJson = await datesRes.json().catch((err: unknown) => {
          console.warn("[search] published dates parse failed:", errorMessage(err));
          return null;
        });
        if (Array.isArray(datesJson?.dates)) setPublishedDates(datesJson.dates);
        const json = await res.json();
        if (json.success && Array.isArray(json.results)) {
          // Newer socket rows win over this (possibly CDN-cached) copy; merge keeps live rows
          // that the cached copy doesn't have yet.
          const fresh = resolveFreshDraws(drawFreshness, json.results, json.generatedAt);
          setAvailableDraws((prev) => mergeDrawLists(fresh, prev));
          const withData = fresh.filter(
            (d: StructuredDrawResult) => Boolean(d.first?.ticket) || (d.prizes && Object.keys(d.prizes).length > 0),
          );
          const defaultDate = withData[0]?.draw_date ?? fresh[0]?.draw_date;
          if (defaultDate) setSelectedDateFilter((prev) => prev || defaultDate);
        }
      } catch (err: unknown) {
        console.error("[search] recent draws fetch failed:", errorMessage(err));
        setAvailableDraws([]);
      }
    };
    loadDraws();
    setWatchlist(getSavedWatchlist());

    // Try reading clipboard on load / focus
    const checkClipboard = async () => {
      try {
        if (typeof navigator === "undefined" || !navigator.clipboard?.readText) return;
        const text = (await navigator.clipboard.readText())?.trim() ?? "";
        if (text.length >= 4 && text.length <= 15 && text.replace(/\D/g, "").length >= 4) {
          setClipboardTicket(text.toUpperCase());
        }
      } catch (err: unknown) {
        // Usually a denied clipboard permission or an unfocused document: the banner just stays hidden.
        console.debug("[search] clipboard not readable:", errorMessage(err));
      }
    };
    checkClipboard();

    // No realtime socket here (the connection quota is kept for live-result pages): during the
    // live window, while visible, the draw list is re-read from the CDN-cached API every ~45-60 s.
    const disposeChannel = startGatedChannel({ onResync: () => loadDraws() });

    let lastSearchVisTime = 0;
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        checkClipboard();
        const now = Date.now();
        if (now - lastSearchVisTime > 60000) {
          lastSearchVisTime = now;
          loadDraws();
          setDrawsRefreshKey((k) => k + 1);
        }
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      disposeChannel();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [drawFreshness]);

  // --- Single Search Submission ---
  const onSubmit = async (data: SearchInput) => {
    setIsSearching(true);
    setSearchError(null);
    const fullQuery = data.ticketNumber.trim();
    setSearchedTicket(fullQuery);

    // Save to recent searches
    addRecentSearch(fullQuery);

    try {
      const matches = await fetchMatches(fullQuery, selectedDateFilter);
      setResults(matches);
      trackEvent({
        name: "ticket_search",
        params: { search_term: fullQuery, source: "search_page", results: matches.length },
      });

      // Trigger Confetti on Winning Match!
      if (matches.length > 0) fireConfetti(90, 75);
    } catch (err: unknown) {
      console.error("[search] ticket search failed:", errorMessage(err));
      setResults(null);
      setSearchError(t("errSearchFailed"));
    } finally {
      setIsSearching(false);
    }
  };

  // --- Batch Search Execution with Validation ---
  const handleBatchSubmit = async () => {
    setBatchError(null);
    setSearchError(null);
    const validTickets = batchInput
      .split(/[\n,;]+/)
      .map((ticket) => ticket.trim())
      .filter((ticket) => ticket.length >= 2 && ticket.replace(/\D/g, "").length >= 2);

    if (validTickets.length === 0) {
      setBatchError(t("errBatchEmpty"));
      return;
    }

    setIsSearching(true);
    setBatchResults([]);

    try {
      const compiledResults: BatchTicketResult[] = [];
      for (const ticketNumber of validTickets) {
        addRecentSearch(ticketNumber);
        compiledResults.push({ ticketNumber, matches: await fetchMatches(ticketNumber, selectedDateFilter) });
      }

      setBatchResults(compiledResults);

      if (compiledResults.some(({ matches }) => matches.length > 0)) fireConfetti(100, 80);
    } catch (err: unknown) {
      console.error("[search] batch search failed:", errorMessage(err));
      setBatchResults(null);
      setSearchError(t("errSearchFailed"));
    } finally {
      setIsSearching(false);
    }
  };

  // --- Range Generator ---
  const handleGenerateRange = () => {
    setRangeError(null);
    const cleanStart = rangeStart.trim().replace(/\D/g, "");
    const cleanEnd = rangeEnd.trim().replace(/\D/g, "");

    if (cleanStart.length < 2) {
      setRangeError(t("errRangeStart"));
      return;
    }

    if (cleanEnd.length < 2) {
      setRangeError(t("errRangeEnd"));
      return;
    }

    const startNum = parseInt(cleanStart, 10);
    const endNum = parseInt(cleanEnd, 10);

    if (Number.isNaN(startNum) || Number.isNaN(endNum)) {
      setRangeError(t("errRangeNumeric"));
      return;
    }

    if (startNum > endNum) {
      setRangeError(t("errRangeOrder"));
      return;
    }

    if (endNum - startNum > MAX_RANGE) {
      setRangeError(t("errRangeMax", { max: MAX_RANGE }));
      return;
    }

    const seriesPrefix = rangeSeries.trim().toUpperCase();
    const digitLen = Math.max(cleanStart.length, cleanEnd.length, 6);
    const generated = Array.from({ length: endNum - startNum + 1 }, (_, offset) => {
      const numStr = String(startNum + offset).padStart(digitLen, "0");
      return seriesPrefix ? `${seriesPrefix} ${numStr}` : numStr;
    });

    const existingText = batchInput.trim();
    setBatchInput(existingText ? `${existingText}\n${generated.join("\n")}` : generated.join("\n"));
    setBatchError(null);
    setRangeError(null);
  };

  // --- Helper: Save to Watchlist ---
  const handleSaveToWatchlist = () => {
    const ticket = currentTicketInput?.trim() ?? "";
    if (!ticket) return;
    if (ticket.replace(/\D/g, "").length < 2) {
      alert(t("errWatchlistDigits"));
      return;
    }
    setWatchlist(addToWatchlist(ticket, "ALL"));
    setDrawerOpen(true);
  };

  const switchMode = (mode: "single" | "batch") => {
    setSearchMode(mode);
    setResults(null);
    setBatchResults(null);
    setSearchError(null);
  };

  const isCurrentSaved = watchlist.some(
    (w) => w.ticketNumber.toLowerCase() === (currentTicketInput ?? "").trim().toLowerCase(),
  );

  const todayIst = todayInIst();
  const searchedDigits = searchedTicket.replace(/\D/g, "").length;
  const ticketHint = t("ticketNumberHint");

  const renderNoMatchMessage = () => {
    if (!isSelectedDrawPublished && selectedDateFilter === todayIst) {
      return (
        <span>
          <strong>{t("todayInProgressTitle", { date: formatIsoDate(locale, selectedDateFilter) })}</strong>{" "}
          {t("todayInProgressText")}
        </span>
      );
    }
    if (!isSelectedDrawPublished && selectedDateFilter && selectedDateFilter > todayIst) {
      return (
        <span>
          <strong>{t("upcomingTitle")}</strong> {t("upcomingText", { date: formatIsoDate(locale, selectedDateFilter) })}
        </span>
      );
    }
    if (searchedDigits >= 4 && searchedDigits < 6) {
      return (
        <span>
          {t("fourDigitNoMatch", { ticket: searchedTicket })} <strong>{t("noteLabel")}</strong> {t("fourDigitNote")}
        </span>
      );
    }
    return <span>{t("noMatchText", { ticket: searchedTicket })}</span>;
  };

  return (
    <Container
      maxWidth="md"
      sx={{ py: { xs: 2.5, sm: 4, md: 5 }, px: { xs: 2, sm: 3, md: 4 } }}
    >
      {/* Header & Watchlist Top Bar (Desktop & Tablet only, hidden on mobile) */}
      <Box sx={{ mb: { xs: 2.5, sm: 3.5 }, textAlign: "center", display: { xs: "none", sm: "block" } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 1,
            mb: 1.5,
            flexWrap: "wrap",
          }}
        >
          <Chip
            icon={<ConfirmationNumberIcon sx={{ fontSize: "15px !important", color: "#0B3C5D" }} />}
            label={t("checkerChip")}
            sx={{
              bgcolor: "#EBF5FF",
              color: "#0B3C5D",
              fontWeight: 800,
              px: 1,
              borderRadius: "20px",
              fontSize: { xs: "0.725rem", sm: "0.8rem" },
              maxWidth: "100%",
              height: "auto",
              minHeight: 32,
              "& .MuiChip-label": { whiteSpace: "normal" },
            }}
          />
          <Chip
            icon={<StarIcon sx={{ fontSize: "15px !important", color: "#F59E0B" }} />}
            label={t("watchlistCount", { count: watchlist.length })}
            onClick={() => setDrawerOpen(true)}
            sx={{
              bgcolor: "#FEF3C7",
              color: "#92400E",
              fontWeight: 800,
              cursor: "pointer",
              borderRadius: "20px",
              fontSize: { xs: "0.725rem", sm: "0.8rem" },
            }}
          />
        </Box>

        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontWeight: 900,
            color: "#0F172A",
            mb: 0.75,
            fontSize: { xs: "1.45rem", sm: "1.9rem", md: "2.3rem" },
            letterSpacing: "-0.02em",
          }}
        >
          {t("pageTitle")}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#64748B",
            maxWidth: 600,
            mx: "auto",
            fontSize: { xs: "0.825rem", sm: "0.95rem" },
          }}
        >
          {t("pageSubtitle")}
        </Typography>
      </Box>

      {/* Main Search Container - Mobile App Exact Card Style */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3, md: 3.5 },
          borderRadius: { xs: "18px", sm: "22px" },
          bgcolor: "#FFFFFF",
          border: "1px solid #E2E8F0",
          mb: 4,
          boxShadow: "0 10px 30px -5px rgba(11, 60, 93, 0.08)",
        }}
      >
        {/* Mobile App Style Segmented Pill Tab Bar */}
        <Box sx={{ mb: 2.5, display: "flex", justifyContent: "center" }}>
          <Box
            sx={{
              bgcolor: "#F1F5F9",
              p: 0.6,
              borderRadius: "14px",
              display: "inline-flex",
              width: "100%",
              maxWidth: 480,
            }}
          >
            <Button
              onClick={() => switchMode("single")}
              fullWidth
              startIcon={<ConfirmationNumberIcon sx={{ fontSize: 18 }} />}
              sx={modeButtonSx(searchMode === "single")}
            >
              {t("singleSearch")}
            </Button>
            <Button
              onClick={() => switchMode("batch")}
              fullWidth
              startIcon={<LayersIcon sx={{ fontSize: 18 }} />}
              sx={modeButtonSx(searchMode === "batch")}
            >
              {t("batchSearch")}
            </Button>
          </Box>
        </Box>

        {searchError && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: "12px", fontWeight: 700 }}>
            {searchError}
          </Alert>
        )}

        {/* --- SINGLE TICKET MODE --- */}
        {searchMode === "single" && (
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            {/* Ticket Number Label */}
            <Box>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 800,
                  color: "#0F172A",
                  fontSize: "0.9rem",
                  mb: 0.75,
                }}
              >
                {t("ticketNumberLabel")} {ticketHint && <span style={labelHintSx}>{ticketHint}</span>}
              </Typography>

              {/* Input Row with Mobile Action Buttons */}
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <Box sx={{ flex: 1, position: "relative" }}>
                  <TextField
                    {...register("ticketNumber", {
                      onChange: (e) => {
                        const formatted = formatTicketSearchInput(e.target.value);
                        setValue("ticketNumber", formatted, { shouldValidate: true });
                        if (!formatted.trim()) {
                          setResults(null);
                          setSearchedTicket("");
                        }
                      },
                    })}
                    placeholder={t("ticketPlaceholder")}
                    fullWidth
                    error={!!errors.ticketNumber}
                    helperText={errors.ticketNumber?.message}
                    variant="outlined"
                    slotProps={{
                      htmlInput: { "aria-label": tc("ticketNumber") },
                      input: {
                        sx: {
                          height: 47,
                          borderRadius: "12px",
                          bgcolor: "#F8FAFC",
                          fontSize: "0.95rem",
                          "&.Mui-focused": { bgcolor: "#FFFFFF" },
                        },
                        endAdornment: (
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                            {/* Clear Button (X) */}
                            {currentTicketInput && currentTicketInput.length > 0 && (
                              <IconButton
                                size="small"
                                aria-label={t("clearInput")}
                                onClick={() => {
                                  setValue("ticketNumber", "");
                                  setResults(null);
                                  setSearchedTicket("");
                                }}
                                sx={{
                                  p: 0.4,
                                  bgcolor: "#E2E8F0",
                                  color: "#64748B",
                                  "&:hover": { bgcolor: "#CBD5E1", color: "#0F172A" },
                                }}
                              >
                                <CloseIcon sx={{ fontSize: 14 }} />
                              </IconButton>
                            )}

                            {/* Voice Mic Icon */}
                            <Tooltip title={t("voiceSearch")}>
                              <IconButton
                                size="small"
                                aria-label={t("voiceSearch")}
                                onClick={() => {
                                  window.dispatchEvent(
                                    new CustomEvent("open-ai-voice-assistant", { detail: { startListening: true } })
                                  );
                                }}
                                sx={{
                                  color: "#DC2626",
                                  bgcolor: "#FEF2F2",
                                  "&:hover": { bgcolor: "#FEE2E2" },
                                }}
                              >
                                <MicIcon sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>

                            {/* Save to Watchlist Star */}
                            <Tooltip title={isCurrentSaved ? t("watchlistSaved") : t("watchlistSave")}>
                              <IconButton
                                size="small"
                                aria-label={isCurrentSaved ? t("watchlistSaved") : t("watchlistSave")}
                                onClick={handleSaveToWatchlist}
                                sx={{
                                  color: isCurrentSaved ? "#F59E0B" : "#94A3B8",
                                  "&:hover": { color: "#F59E0B" },
                                }}
                              >
                                {isCurrentSaved ? (
                                  <StarIcon sx={{ fontSize: 18 }} />
                                ) : (
                                  <StarBorderIcon sx={{ fontSize: 18 }} />
                                )}
                              </IconButton>
                            </Tooltip>
                          </Box>
                        ),
                      },
                    }}
                  />
                </Box>

                {/* Direct Camera Scanner Button (Mobile App Style) */}
                <Tooltip title={t("scanWithCamera")}>
                  <IconButton
                    aria-label={t("scanWithCamera")}
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent("open-ai-ticket-scanner"));
                    }}
                    sx={{
                      width: 47,
                      height: 47,
                      minWidth: 47,
                      borderRadius: "12px",
                      color: "#0B3C5D",
                      bgcolor: "#EFF6FF",
                      border: "1.5px solid #BFDBFE",
                      flexShrink: 0,
                      "&:hover": { bgcolor: "#DBEAFE" },
                    }}
                  >
                    <CameraAltIcon sx={{ fontSize: 22 }} />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            {/* Instant Clipboard Paste Banner (Mobile App Style) */}
            {clipboardTicket && clipboardTicket !== currentTicketInput && (
              <Box
                onClick={() => {
                  setValue("ticketNumber", clipboardTicket, { shouldValidate: true });
                  setClipboardTicket(null);
                }}
                sx={{
                  bgcolor: "#EFF6FF",
                  border: "1.5px solid #93C5FD",
                  borderRadius: "12px",
                  p: 1.25,
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 1.25,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: "#DBEAFE",
                    transform: "translateY(-1px)",
                  },
                }}
              >
                <Chip
                  label="WhatsApp / SMS"
                  size="small"
                  sx={{
                    bgcolor: "#0B3C5D",
                    color: "#FFFFFF",
                    fontWeight: 900,
                    fontSize: "0.65rem",
                    height: 20,
                  }}
                />
                <Typography variant="body2" sx={{ color: "#1E293B", fontSize: "0.825rem", flex: 1, minWidth: 0 }}>
                  {t("pasteFromClipboard")} <strong style={{ color: "#0B3C5D" }}>{clipboardTicket}</strong>
                </Typography>
                <Button
                  size="small"
                  variant="contained"
                  sx={{
                    bgcolor: "#0B3C5D",
                    color: "#FFFFFF",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    py: 0.4,
                    px: 1.5,
                    borderRadius: "8px",
                    textTransform: "none",
                  }}
                >
                  {t("paste")}
                </Button>
              </Box>
            )}

            {/* Draw Date Filter Selection */}
            <Box sx={{ mt: 1 }}>
              <DrawDateFilter
                value={selectedDateFilter}
                onChange={setSelectedDateFilter}
                publishedDates={publishedDateList}
              />
            </Box>

            {/* OR Divider & Published Previous Draws Cards (Mobile App Exact Feature!) */}
            {publishedDraws.length > 0 && (
              <Box sx={{ mt: 1 }}>
                <RecentDrawsPicker
                  draws={publishedDraws}
                  selectedDate={selectedDateFilter}
                  onSelect={setSelectedDateFilter}
                />
              </Box>
            )}

            {/* Action Buttons Row */}
            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", pt: 1.5 }}>
              <Button
                type="submit"
                disabled={!currentTicketInput?.trim() || isSearching}
                variant="contained"
                size="large"
                startIcon={
                  isSearching ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <SearchIcon />
                  )
                }
                sx={{
                  bgcolor: "#0B3C5D",
                  color: "#FFFFFF",
                  flex: { xs: "1 1 100%", sm: "2" },
                  py: 1.5,
                  fontWeight: 900,
                  fontSize: "1rem",
                  lineHeight: 1.3,
                  borderRadius: "14px",
                  textTransform: "none",
                  boxShadow: "0 4px 14px rgba(11,60,93,0.25)",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: "#0F2C59",
                    transform: "translateY(-1px)",
                    boxShadow: "0 6px 18px rgba(11,60,93,0.35)",
                  },
                  "&.Mui-disabled": {
                    bgcolor: "#94A3B8",
                    color: "#FFFFFF",
                  },
                }}
              >
                {isSearching ? t("searching") : t("checkStatus")}
              </Button>

              <AiTicketScanner
                variant="full"
                onTicketDetected={(ticketNum, _lotteryCode, dDate) => {
                  setValue("ticketNumber", ticketNum, { shouldValidate: true });
                  if (dDate) setSelectedDateFilter(dDate);
                  onSubmit({
                    ticketNumber: ticketNum,
                    drawDate: dDate || selectedDateFilter || undefined,
                  });
                }}
              />
            </Box>

            {/* --- SINGLE RESULTS RENDERING (INSIDE CARD) --- */}
            {isSearching && (
              <Box sx={{ mt: 3, pt: 3, borderTop: "1.5px dashed #E2E8F0", display: "flex", flexDirection: "column", gap: 2 }}>
                <Skeleton variant="text" width={240} height={32} />
                <Skeleton variant="rounded" height={130} sx={{ borderRadius: "14px" }} />
                <Skeleton variant="rounded" height={130} sx={{ borderRadius: "14px" }} />
              </Box>
            )}

            {!isSearching && results !== null && searchedTicket.trim() !== "" && (
              <Box sx={{ mt: 3, pt: 3, borderTop: "1.5px dashed #E2E8F0", display: "flex", flexDirection: "column", gap: 2.5 }}>
                {/* Winner Celebration Banner on match */}
                {results.length > 0 && (
                  <Box
                    sx={{
                      bgcolor: "#FEF3C7",
                      border: "1.5px solid #F59E0B",
                      borderRadius: "16px",
                      p: 2.5,
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      boxShadow: "0 8px 24px rgba(245, 158, 11, 0.2)",
                    }}
                  >
                    <EmojiEventsIcon sx={{ color: "#D97706", fontSize: 36 }} />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="h6" sx={{ fontWeight: 900, color: "#92400E", lineHeight: 1.3 }}>
                        {t("wonTitle")}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#78350F", fontSize: "0.85rem", mt: 0.5 }}>
                        {t("wonText", { ticket: searchedTicket })}
                      </Typography>
                    </Box>
                  </Box>
                )}

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 900, color: "#0F172A", fontSize: "1.15rem", minWidth: 0, overflowWrap: "anywhere" }}
                  >
                    {t("resultsFor", { ticket: searchedTicket })}
                  </Typography>
                  <Chip
                    label={t(results.length === 1 ? "matchCountOne" : "matchCountOther", { count: results.length })}
                    color={results.length > 0 ? "success" : "default"}
                    sx={{ fontWeight: 900 }}
                  />
                </Box>

                {results.length > 0 ? (
                  results.map((match) => (
                    <Paper
                      key={`${match.draw_code}-${match.prize_tier}-${match.ticket_matched}`}
                      elevation={0}
                      sx={{
                        p: { xs: 2.5, sm: 3 },
                        borderRadius: "16px",
                        bgcolor: "#FFFFFF",
                        border: "1.5px solid #E2E8F0",
                        boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          borderColor: "#0B3C5D",
                          boxShadow: "0 10px 25px rgba(11,60,93,0.12)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 1.5,
                          flexWrap: "wrap",
                          gap: 1,
                        }}
                      >
                        <Chip
                          icon={<EmojiEventsIcon sx={{ fontSize: "16px !important", color: "#0B3C5D" }} />}
                          label={prizeTierLabel(match.prize_tier, tc)}
                          sx={{
                            bgcolor: "#EBF5FF",
                            color: "#0B3C5D",
                            fontWeight: 900,
                            borderRadius: "8px",
                            fontSize: "0.85rem",
                          }}
                        />
                        {match.prize_amount && (
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 900, color: "#166534", fontSize: "1.1rem" }}
                          >
                            {t("prizeAmount", { amount: match.prize_amount })}
                          </Typography>
                        )}
                      </Box>

                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 900, color: "#0F172A", mt: 0.5, fontSize: "1.05rem" }}
                      >
                        {getLotteryName(locale, match.lottery_code || match.draw_code, match.draw_name)} ({match.draw_code})
                      </Typography>

                      <Box sx={{ display: "flex", columnGap: 3, rowGap: 1, mt: 1, flexWrap: "wrap" }}>
                        <Typography variant="body2" sx={{ color: "#64748B" }}>
                          <strong>{t("drawDateLabel")}</strong>{" "}
                          <CalendarMonthIcon
                            sx={{
                              fontSize: 14,
                              verticalAlign: "middle",
                              mr: 0.5,
                              color: "#0B3C5D",
                            }}
                          />
                          {formatIsoDate(locale, match.draw_date)}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#334155" }}>
                          <strong>{t("winningTicketLabel")}</strong>{" "}
                          <Chip
                            label={match.ticket_matched}
                            size="small"
                            sx={{
                              fontFamily: "monospace",
                              fontWeight: 900,
                              bgcolor: "#FEF3C7",
                              color: "#92400E",
                              borderRadius: "6px",
                              fontSize: "0.85rem",
                            }}
                          />
                        </Typography>
                      </Box>

                      <Box sx={{ mt: 2, display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                        <Link
                          href={highlightUrl(match.lottery_code, match.draw_date, match.ticket_matched)}
                          style={{ textDecoration: "none" }}
                        >
                          <Button
                            variant="contained"
                            size="small"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                              bgcolor: "#0B3C5D",
                              color: "#FFFFFF",
                              fontWeight: 900,
                              textTransform: "none",
                              borderRadius: "10px",
                              px: 2,
                              py: 0.75,
                              "&:hover": { bgcolor: "#0F2C59" },
                            }}
                          >
                            {t("viewDetailsChart")}
                          </Button>
                        </Link>
                      </Box>
                    </Paper>
                  ))
                ) : (
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <Alert
                      severity={
                        !isSelectedDrawPublished && selectedDateFilter && selectedDateFilter >= todayIst
                          ? "warning"
                          : "info"
                      }
                      sx={{ borderRadius: "14px", border: "1px solid", fontWeight: 600 }}
                    >
                      {renderNoMatchMessage()}
                    </Alert>

                    {/* Action Buttons: View Details & Just Miss */}
                    <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", alignItems: "center" }}>
                      {targetDrawForJustMiss && (
                        <Link
                          href={highlightUrl(targetDrawForJustMiss.lottery_code, targetDrawForJustMiss.draw_date, searchedTicket)}
                          style={{ textDecoration: "none" }}
                        >
                          <Button
                            variant="contained"
                            startIcon={<DescriptionIcon sx={{ color: "#0B3C5D", fontSize: 18 }} />}
                            sx={{ ...outlinedResultButtonSx, borderRadius: "10px", py: 1, px: 2 }}
                          >
                            {t("viewResultFor", {
                              name: getLotteryName(
                                locale,
                                targetDrawForJustMiss.lottery_code || targetDrawForJustMiss.draw_code,
                                targetDrawForJustMiss.draw_name,
                              ),
                            })}
                          </Button>
                        </Link>
                      )}

                      <Button
                        variant="contained"
                        startIcon={<TrackChangesIcon sx={{ color: "#FFFFFF", fontSize: 18 }} />}
                        onClick={() => {
                          setSelectedJustMissTicket(searchedTicket || currentTicketInput || "");
                          setIsJustMissOpen(true);
                        }}
                        sx={{
                          ...solidJustMissButtonSx,
                          borderRadius: "10px",
                          py: 1,
                          px: 2.2,
                          boxShadow: "0 4px 12px rgba(11, 60, 93, 0.25)",
                        }}
                      >
                        {t("justMiss")}
                      </Button>
                    </Box>
                  </Box>
                )}
              </Box>
            )}
          </Box>
        )}

        {/* --- BATCH TICKET BUNDLE MODE --- */}
        {searchMode === "batch" && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            {/* Range Generator Box */}
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                bgcolor: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "14px",
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 800,
                  color: "#0B3C5D",
                  mb: 1.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 0.75,
                }}
              >
                <AddIcon fontSize="small" sx={{ flexShrink: 0 }} /> {t("rangeTitle")}
              </Typography>
              <Grid container spacing={1.5} sx={{ alignItems: "flex-end" }}>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <TextField
                    size="small"
                    label={t("seriesCode")}
                    value={rangeSeries}
                    onChange={(e) => setRangeSeries(e.target.value.toUpperCase())}
                    placeholder={t("seriesPlaceholder")}
                    fullWidth
                    slotProps={{ input: { sx: { borderRadius: "10px", bgcolor: "#FFFFFF" } } }}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 3.5 }}>
                  <TextField
                    size="small"
                    label={t("startTicket")}
                    value={rangeStart}
                    onChange={(e) => setRangeStart(e.target.value)}
                    placeholder={t("startPlaceholder")}
                    fullWidth
                    slotProps={{ input: { sx: { borderRadius: "10px", bgcolor: "#FFFFFF" } } }}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 3.5 }}>
                  <TextField
                    size="small"
                    label={t("endTicket")}
                    value={rangeEnd}
                    onChange={(e) => setRangeEnd(e.target.value)}
                    placeholder={t("endPlaceholder")}
                    fullWidth
                    slotProps={{ input: { sx: { borderRadius: "10px", bgcolor: "#FFFFFF" } } }}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 2 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={handleGenerateRange}
                    sx={{
                      bgcolor: "#0B3C5D",
                      fontWeight: 800,
                      minHeight: 40,
                      lineHeight: 1.25,
                      borderRadius: "10px",
                      textTransform: "none",
                      "&:hover": { bgcolor: "#0F2C59" },
                    }}
                  >
                    {t("generate")}
                  </Button>
                </Grid>
              </Grid>

              {rangeError && (
                <Alert severity="error" sx={{ mt: 1.5, borderRadius: "8px", fontWeight: 700 }}>
                  {rangeError}
                </Alert>
              )}
            </Paper>

            {/* Multiple Tickets Textarea */}
            <Box>
              <TextField
                multiline
                rows={4}
                label={t("batchLabel")}
                placeholder={t("batchPlaceholder")}
                value={batchInput}
                onChange={(e) => {
                  setBatchInput(e.target.value);
                  if (batchError) setBatchError(null);
                }}
                fullWidth
                error={!!batchError}
                slotProps={{ input: { sx: { borderRadius: "12px", bgcolor: "#F8FAFC" } } }}
              />
              {batchError && (
                <Alert severity="error" sx={{ mt: 1, borderRadius: "8px", fontWeight: 700 }}>
                  {batchError}
                </Alert>
              )}
            </Box>

            {/* Draw Date Filter */}
            <DrawDateFilter
              value={selectedDateFilter}
              onChange={setSelectedDateFilter}
              publishedDates={publishedDateList}
            />

            {/* OR Divider & Published Previous Draws Cards in Batch Mode */}
            {publishedDraws.length > 0 && (
              <Box sx={{ mt: 0.5 }}>
                <RecentDrawsPicker
                  draws={publishedDraws}
                  selectedDate={selectedDateFilter}
                  onSelect={setSelectedDateFilter}
                />
              </Box>
            )}

            {/* Batch Execution Buttons */}
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="contained"
                size="large"
                disabled={!batchInput.trim() || isSearching}
                onClick={handleBatchSubmit}
                startIcon={
                  isSearching ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <SearchIcon />
                  )
                }
                sx={{
                  bgcolor: "#0B3C5D",
                  flex: 1,
                  py: 1.5,
                  fontWeight: 900,
                  fontSize: "1rem",
                  lineHeight: 1.3,
                  borderRadius: "14px",
                  textTransform: "none",
                  "&:hover": { bgcolor: "#0F2C59" },
                  "&.Mui-disabled": {
                    bgcolor: "#94A3B8",
                    color: "#FFFFFF",
                  },
                }}
              >
                {isSearching ? t("checkingBundle") : t("checkBundle")}
              </Button>
            </Box>

            {/* --- BATCH RESULTS RENDERING (INSIDE CARD) --- */}
            {isSearching && (
              <Box sx={{ mt: 3, pt: 3, borderTop: "1.5px dashed #E2E8F0", display: "flex", flexDirection: "column", gap: 2 }}>
                <Skeleton variant="text" width={280} height={32} />
                <Skeleton variant="rounded" height={100} sx={{ borderRadius: "14px" }} />
                <Skeleton variant="rounded" height={100} sx={{ borderRadius: "14px" }} />
              </Box>
            )}

            {!isSearching && batchResults !== null && (
              <Box sx={{ mt: 3, pt: 3, borderTop: "1.5px dashed #E2E8F0", display: "flex", flexDirection: "column", gap: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 900, color: "#0F172A", fontSize: "1.15rem" }}>
                  {t("bundleResults", { count: batchResults.length })}
                </Typography>

                {batchResults.map((item, index) => {
                  const hasMatch = item.matches.length > 0;
                  return (
                    <Paper
                      key={`${item.ticketNumber}-${index}`}
                      elevation={0}
                      sx={{
                        p: 2.5,
                        borderRadius: "14px",
                        bgcolor: hasMatch ? "#ECFDF5" : "#FFFFFF",
                        border: hasMatch ? "2px solid #10B981" : "1px solid #E2E8F0",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        <Typography variant="subtitle1" sx={{ fontWeight: 900, color: "#0F172A" }}>
                          {t("ticketLabel")} <span style={{ color: "#0B3C5D" }}>{item.ticketNumber}</span>
                        </Typography>

                        <Chip
                          label={hasMatch ? t("winningMatch", { count: item.matches.length }) : t("noMatch")}
                          color={hasMatch ? "success" : "default"}
                          sx={{ fontWeight: 900 }}
                        />
                      </Box>

                      {hasMatch ? (
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 1 }}>
                          {item.matches.map((m) => (
                            <Link
                              key={`${m.draw_code}-${m.prize_tier}-${m.ticket_matched}`}
                              href={highlightUrl(m.lottery_code, m.draw_date, m.ticket_matched)}
                              style={{ textDecoration: "none", display: "block" }}
                            >
                              <Alert
                                severity="success"
                                sx={{
                                  borderRadius: "10px",
                                  cursor: "pointer",
                                  transition: "all 0.18s",
                                  "&:hover": {
                                    bgcolor: "#D1FAE5",
                                    transform: "translateX(4px)",
                                    boxShadow: "0 2px 8px rgba(16,185,129,0.2)",
                                  },
                                }}
                              >
                                <strong>{prizeTierLabel(m.prize_tier, tc)}</strong> —{" "}
                                {t("batchMatchDetail", {
                                  name: getLotteryName(locale, m.lottery_code || m.draw_code, m.draw_name),
                                  code: m.draw_code,
                                  date: formatIsoDate(locale, m.draw_date),
                                })}{" "}
                                {t("matchedLabel")} <strong>{m.ticket_matched}</strong>.
                                {m.prize_amount && (
                                  <span>
                                    {" "}
                                    {tc("prize")}:{" "}
                                    <strong>{m.prize_amount}</strong>
                                  </span>
                                )}
                                <span style={{ marginLeft: 8, color: "#065F46", fontWeight: 800, fontSize: 13 }}>
                                  {t("viewDetailsArrow")}
                                </span>
                              </Alert>
                            </Link>
                          ))}
                        </Box>
                      ) : (
                        <Box sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 1.5 }}>
                          <Typography variant="body2" sx={{ color: "#64748B" }}>
                            {t("batchNoMatch")}
                          </Typography>
                          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", alignItems: "center" }}>
                            {targetDrawForJustMiss && (
                              <Link
                                href={highlightUrl(targetDrawForJustMiss.lottery_code, targetDrawForJustMiss.draw_date, item.ticketNumber)}
                                style={{ textDecoration: "none" }}
                              >
                                <Button
                                  variant="contained"
                                  size="small"
                                  startIcon={<DescriptionIcon sx={{ color: "#0B3C5D", fontSize: 16 }} />}
                                  sx={{ ...outlinedResultButtonSx, borderRadius: "8px", py: 0.6, px: 1.5, fontSize: "0.8rem" }}
                                >
                                  {t("viewResult")}
                                </Button>
                              </Link>
                            )}

                            <Button
                              variant="contained"
                              size="small"
                              startIcon={<TrackChangesIcon sx={{ color: "#FFFFFF", fontSize: 16 }} />}
                              onClick={() => {
                                setSelectedJustMissTicket(item.ticketNumber);
                                setIsJustMissOpen(true);
                              }}
                              sx={{
                                ...solidJustMissButtonSx,
                                borderRadius: "8px",
                                py: 0.6,
                                px: 1.5,
                                fontSize: "0.8rem",
                                boxShadow: "0 2px 8px rgba(11, 60, 93, 0.2)",
                              }}
                            >
                              {t("justMiss")}
                            </Button>
                          </Box>
                        </Box>
                      )}
                    </Paper>
                  );
                })}
              </Box>
            )}
          </Box>
        )}
      </Paper>

      {/* Just Miss Analysis Modal */}
      <JustMissModal
        open={isJustMissOpen}
        onClose={() => setIsJustMissOpen(false)}
        searchedTicket={selectedJustMissTicket || searchedTicket || currentTicketInput || ""}
        draw={targetDrawForJustMiss}
      />

      {/* Saved Watchlist Drawer */}
      <SavedWatchlistDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onCheckBatch={(tickets) => {
          setSearchMode("batch");
          setBatchInput(tickets.join("\n"));
        }}
      />
    </Container>
  );
}
