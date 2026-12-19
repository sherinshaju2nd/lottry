"use client";

import React, { Fragment, useEffect, useMemo, useState, useRef, type ReactNode } from "react";
import { DisplayAd } from "@/components/ads/Ads";
import { isPrizeTierAdIndex } from "@/lib/adsConfig";
import DrawStatusBadge from "@/components/DrawStatusBadge";
import { DRAW_STATUS_DISPLAY, getDrawStatusLabel, isDrawStatus, type DrawStatus, type DrawStatusRecord } from "@/lib/drawStatus";
import Link from "@/components/i18n/LocaleLink";
import { useLocale, useLocalizePath, useLocalizedRouter, useT } from "@/lib/i18n/client";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { formatIsoDate } from "@/lib/i18n/format";
import type { MessageKey } from "@/lib/i18n/messages";
import type { PrizeTierKey } from "@/lib/drawTickets";
import { PRIZE_TIER_MESSAGE_KEY, getPrizeTierMessageKey } from "@/lib/liveStatus";
import { altLotteryName, localizeClockTime, localizeDay } from "./drawI18n";
import { localizeAmountUnits as localizeAmount } from "@/lib/i18n/format";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CelebrationIcon from "@mui/icons-material/Celebration";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import IconButton from "@mui/material/IconButton";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CasinoIcon from "@mui/icons-material/Casino";
import confetti from "canvas-confetti";
import ShareButtons from "@/components/ShareButtons";
import InstagramIcon from "@mui/icons-material/Instagram";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import LotteryImagePostModal from "@/components/LotteryImagePostModal";
import LotteryVideoPostModal from "@/components/LotteryVideoPostModal";
import RelatedBlogGuides, { type RelatedGuidesText } from "@/components/blog/RelatedBlogGuides";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import SecurityIcon from "@mui/icons-material/Security";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DownloadIcon from "@mui/icons-material/Download";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import StarIcon from "@mui/icons-material/Star";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import {
  WEEKLY_LOTTERIES,
  BUMPER_LOTTERIES,
  StructuredDrawResult,
  PostponedDraw,
  supabase,
  validateTicketMatch,
  findTopPrizePartialHint,
  getLotteryUrl,
  getLotteryLogo,
  getLotteryLogoThumb,
  hasAnyDrawResult,
  getIsAfterDrawTime,
  resolveLotteryDisplayMeta,
  createDrawFreshnessStore,
  resolveFreshDraw,
  resolveFreshDraws,
  drawFromRealtimePayload,
  withFreshParam,
  LIVE_CHANGE_REFETCH_DELAY_MS,
} from "@/lib/supabase";
import { formatDrawDateDotted } from "@/lib/drawIndexing";
import { getISTToday, startGatedChannel } from "@/lib/liveRealtime";
import { fixAmountSeparators } from "@/lib/drawInsights";

/** Prize tier keys (`common` labels via PRIZE_TIER_MESSAGE_KEY). */
type PrizeTier = PrizeTierKey;

/** postponed_draws.status → label key. */
const POSTPONEMENT_STATUS_KEY: Partial<Record<string, MessageKey<"draw">>> = {
  postponed: "drawStatusPostponed",
  cancelled: "drawStatusCancelled",
  no_draw: "drawStatusNoDraw",
  holiday: "drawStatusHoliday",
};

/** Lower tiers in draw order (1st prize is matched separately). */
const LOWER_TIERS = ["consolation", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th"] as const;

/** "{name} ({code})" templates with React nodes (links, <strong>, lang spans) in the slots. */
const renderTemplate = (template: string, nodes: Record<string, ReactNode>): ReactNode[] =>
  template.split(/(\{\w+\})/).map((part, idx) => {
    const slot = /^\{(\w+)\}$/.exec(part)?.[1];
    return <Fragment key={idx}>{slot !== undefined && slot in nodes ? nodes[slot] : part}</Fragment>;
  });

/** Wrap translated chip labels instead of cutting them off (MUI chips are nowrap + ellipsis). */
const WRAP_CHIP_SX = {
  height: "auto",
  minHeight: 24,
  maxWidth: "100%",
  "& .MuiChip-label": { whiteSpace: "normal", overflowWrap: "anywhere", py: 0.25 },
} as const;

/** Locale-bound text helpers used by every block of the page. */
const useDrawText = () => {
  const locale = useLocale();
  const t = useT("draw");
  const tc = useT("common");
  return useMemo(() => {
    const words = { crore: tc("crore"), lakh: tc("lakh") };
    return {
      locale,
      t,
      tc,
      amount: (text?: string | null) => localizeAmount(locale, text, words),
      time: (raw: string, isoDate: string) => localizeClockTime(locale, raw, isoDate),
      tierLabel: (tier: PrizeTier) => tc(PRIZE_TIER_MESSAGE_KEY[tier]),
      /** The catalog / database name. */
      lotteryName: (code: string | null | undefined, fallback: string) =>
        fallback,
      day: (day?: string | null) => localizeDay(locale, day, tc("bumper")),
      logoAlt: (name: string, day?: string | null) =>
        t("logoAlt", { name, day: localizeDay(locale, day, tc("bumper")) }),
      longDate: (isoDate: string) =>
        formatIsoDate(locale, isoDate, { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
    };
  }, [locale, t, tc]);
};

type DrawText = ReturnType<typeof useDrawText>;

/** Ticket checker message when nothing matched (localized copy of lib/supabase getSearchFeedbackMessage). */
const buildNoMatchMessage = (
  text: DrawText,
  query: string,
  date: string,
  hint: ReturnType<typeof findTopPrizePartialHint>,
): string => {
  if (hint) {
    const tierKey = getPrizeTierMessageKey(hint.tier);
    return text.t("feedbackTopHint", {
      query,
      tier: tierKey ? text.tc(tierKey) : hint.tier,
      ticket: hint.ticket,
      amount: hint.amount ? ` • ${hint.amount}` : "",
    });
  }
  const digits = query.replace(/\D/g, "").length;
  return text.t(digits >= 4 && digits < 6 ? "feedbackPartial" : "feedbackNoWin", { query, date });
};

interface SingleCheckerMatch {
  tier: PrizeTier;
  amount?: string;
  matchedNumber: string;
  seriesNote?: string;
}

/** Every prize of the draw that the query matches (1st prize first, then draw order). */
const findTicketMatches = (query: string, draw: StructuredDrawResult): SingleCheckerMatch[] => {
  const firstTicket = draw.first?.ticket;
  const firstMatch = firstTicket ? validateTicketMatch(query, firstTicket) : null;
  const first: SingleCheckerMatch[] =
    firstTicket && firstMatch?.isMatch
      ? [
          {
            tier: "1st",
            amount: fixAmountSeparators(draw.prizes?.amounts?.["1st"]) || "1,00,00,000/-",
            matchedNumber: firstTicket,
            seriesNote: firstMatch.seriesNote,
          },
        ]
      : [];
  const lower = LOWER_TIERS.flatMap((tier) => {
    const amount = fixAmountSeparators(draw.prizes?.amounts?.[tier]);
    return (draw.prizes?.[tier] ?? []).flatMap((num) => {
      const match = validateTicketMatch(query, num);
      return match.isMatch ? [{ tier, amount, matchedNumber: num, seriesNote: match.seriesNote }] : [];
    });
  });
  return [...first, ...lower];
};

interface CheckerWinResult {
  isWinner: boolean;
  matches?: SingleCheckerMatch[];
  message?: string;
}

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

/** Admin-managed `lotteries` row fields this page reads. */
interface LotteryDbMeta {
  jackpot?: string | null;
  ticket_price?: string | null;
  draw_time?: string | null;
}

interface DedicatedLotteryDateClientProps {
  lotteryInfo: LotteryInfoType;
  lotteryCode: string;
  lotterySlug: string;
  dateParam: string;
  initialDrawResult: StructuredDrawResult | null;
  /** When the server read initialDrawResult (ISO) — later fetches only replace it if newer. */
  initialGeneratedAt?: string;
  initialAvailableDates: string[];
  initialPostponement: PostponedDraw | null;
  /** Admin-set status of this draw (live / completed); only set when the draw is today. */
  initialDrawStatus?: DrawStatus | null;
  recentOtherDraws: StructuredDrawResult[];
  serverTodayDate?: string;
  initialLotteryMeta?: LotteryDbMeta | null;
  /** Upcoming weekly draw: expected draw number (previous code + 1, e.g. "KR-779"). */
  expectedDrawCode?: string;
  /** Related guides box, built on the server (lib/i18n/blog getRelatedGuidesProps). */
  relatedGuides?: RelatedGuidesText;
}

function UpcomingBumperCountdownSection({
  lotteryInfo,
  lotteryCode,
  lotterySlug,
  selectedDate,
  lotteryDbMeta,
  expectedDrawCode,
  previousDrawDate,
}: {
  lotteryInfo: LotteryInfoType;
  lotteryCode: string;
  lotterySlug: string;
  selectedDate: string;
  lotteryDbMeta?: LotteryDbMeta | null;
  expectedDrawCode?: string;
  /** Newest earlier draw of this lottery with a result, linked as "last draw result". */
  previousDrawDate?: string;
}) {
  const text = useDrawText();
  const { t } = text;
  const lp = useLocalizePath();
  const isBumper = resolveLotteryDisplayMeta(lotteryCode).isBumper;
  const name = text.lotteryName(lotteryCode, lotteryInfo.name);
  const alt = altLotteryName(text.locale, lotteryInfo.name, lotteryInfo.nameMl);

  const rawJackpot = text.amount(
    lotteryDbMeta?.jackpot?.trim() ||
    resolveLotteryDisplayMeta(lotteryCode).jackpot,
  );

  const rawTicketPrice =
    lotteryDbMeta?.ticket_price?.trim() ||
    resolveLotteryDisplayMeta(lotteryCode).ticketPrice;

  const rawDrawTime = text.time(
    lotteryDbMeta?.draw_time || (isBumper ? "2:00 PM" : "3:00 PM"),
    selectedDate,
  );
  const firstPrizeTime = text.time(isBumper ? "2:30 PM" : "3:10 PM", selectedDate);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
    isToday: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      try {
        const timePart = isBumper ? "T14:00:00+05:30" : "T15:00:00+05:30";
        const target = new Date(`${selectedDate}${timePart}`).getTime();
        const now = new Date().getTime();
        const diff = target - now;

        const todayStr = new Intl.DateTimeFormat("en-CA", {
          timeZone: "Asia/Kolkata",
        }).format(new Date());
        const isToday = selectedDate === todayStr;

        if (diff <= 0) {
          setTimeLeft({
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
            isPast: true,
            isToday,
          });
        } else {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
          const minutes = Math.floor((diff / 1000 / 60) % 60);
          const seconds = Math.floor((diff / 1000) % 60);
          setTimeLeft({
            days,
            hours,
            minutes,
            seconds,
            isPast: false,
            isToday,
          });
        }
      } catch (err: unknown) {
        console.warn("[draw] countdown failed:", err instanceof Error ? err.message : String(err));
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isPast: false,
          isToday: false,
        });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [selectedDate, isBumper]);

  const logoSrc =
    getLotteryLogo(lotteryCode) ||
    `/lottry-logos/${lotterySlug}.jpg` ||
    "/logo-round-512.png";

  const formattedDate = text.longDate(selectedDate);

  const calendarUrl = (() => {
    const startTime = isBumper ? "083000Z" : "093000Z";
    const endTime = isBumper ? "103000Z" : "110000Z";
    const cleanDate = selectedDate.replace(/-/g, "");
    const pageUrl = `https://www.keralalotteryresultstoday.in${lp(`/${lotterySlug}/${selectedDate}`)}`;
    const title = encodeURIComponent(t("calendarTitle", { name, jackpot: rawJackpot }));
    const details = encodeURIComponent(t("calendarDetails", { name, date: selectedDate, url: pageUrl }));
    const location = encodeURIComponent(
      "Gorky Bhavan, Thiruvananthapuram, Kerala",
    );
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${cleanDate}T${startTime}/${cleanDate}T${endTime}&details=${details}&location=${location}`;
  })();

  const prizeStructure: { tier: PrizeTier; amount: string; winners: string; note: string }[] = isBumper
    ? [
        { tier: "1st", amount: rawJackpot, winners: t("winnersOne"), note: t("noteGrandJackpot") },
        { tier: "consolation", amount: "₹1,00,000", winners: t("winnersMultipleSeries"), note: t("noteBumperConsolation") },
        { tier: "2nd", amount: text.amount("₹1,00,00,000 (₹1 Crore)"), winners: t("winnersOneOrMore"), note: t("noteBumper2nd") },
        { tier: "3rd", amount: text.amount("₹10,00,000 (₹10 Lakhs)"), winners: t("winnersMultiple"), note: t("noteAllSeries") },
        { tier: "4th", amount: "₹5,000 / ₹1,00,000", winners: t("winnersMultiple"), note: t("noteLastDigits") },
        { tier: "5th", amount: "₹2,000 / ₹5,000", winners: t("winnersMultiple"), note: t("noteLast4Match") },
        { tier: "6th", amount: "₹1,000", winners: t("winnersMultiple"), note: t("noteLast4Match") },
        { tier: "7th", amount: "₹500", winners: t("winnersThousands"), note: t("noteLast4Match") },
        { tier: "8th", amount: "₹300", winners: t("winnersTensOfThousands"), note: t("noteCostRecovery") },
      ]
    : [
        { tier: "1st", amount: rawJackpot, winners: t("winnersOne"), note: t("noteWeeklyFirst") },
        { tier: "consolation", amount: "₹8,000", winners: t("winnersElevenSeries"), note: t("noteWeeklyConsolation") },
        { tier: "2nd", amount: "₹10,00,000 / ₹5,00,000", winners: t("winnersOne"), note: t("noteWeekly2nd") },
        { tier: "3rd", amount: "₹1,00,000", winners: t("winnersTwelve"), note: t("noteOnePerSeries") },
        { tier: "4th", amount: "₹5,000", winners: t("winnersMultiple"), note: t("noteLast4") },
        { tier: "5th", amount: "₹1,000", winners: t("winnersMultiple"), note: t("noteLast4") },
        { tier: "6th", amount: "₹500", winners: t("winnersMultiple"), note: t("noteLast4") },
        { tier: "7th", amount: "₹100", winners: t("winnersMultiple"), note: t("noteLast4") },
      ];

  const faqVars = {
    name,
    date: selectedDate,
    longDate: formattedDate,
    time: rawDrawTime,
    firstTime: firstPrizeTime,
    jackpot: rawJackpot,
    price: rawTicketPrice,
  };
  const faqs = (
    [
      ["faqWhenQ", "faqWhenA"],
      ["faqJackpotQ", "faqJackpotA"],
      ["faqPriceQ", "faqPriceA"],
      ["faqCheckQ", "faqCheckA"],
      ["faqClaimQ", "faqClaimA"],
    ] as const
  ).map(([question, answer]) => ({ q: t(question, faqVars), a: t(answer, faqVars) }));

  /** Countdown to the draw; rendered under the logo on phones and in the right column on desktop. */
  const countdownClock = (
    <Box sx={{ mb: 2 }}>
      <Typography
        variant="subtitle2"
        sx={{
          color: "#64748B",
          fontWeight: 800,
          mb: 1,
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        ⏳ {t("countdownCaption")}
      </Typography>
      {timeLeft.isPast && timeLeft.isToday ? (
        <Box
          sx={{
            p: 2,
            borderRadius: "12px",
            bgcolor: "#FEF2F2",
            border: "1.5px solid #EF4444",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h6"
            sx={{ color: "#991B1B", fontWeight: 900 }}
          >
            🔴 {t("drawInProgressBanner")}
          </Typography>
        </Box>
      ) : (
        // Four equal columns that can shrink below their content, so the seconds box never
        // runs past the card edge on narrow phones.
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: { xs: 0.75, sm: 1.5 },
          }}
        >
          {[
            { label: t("unitDays"), value: timeLeft.days },
            { label: t("unitHours"), value: timeLeft.hours },
            { label: t("unitMinutes"), value: timeLeft.minutes },
            { label: t("unitSeconds"), value: timeLeft.seconds },
          ].map((unit) => (
              <Box
                key={unit.label}
                sx={{
                  minWidth: 0,
                  bgcolor: "#F8FAFC",
                  border: "1.5px solid #E2E8F0",
                  borderRadius: "12px",
                  px: { xs: 0.5, sm: 1.75 },
                  py: { xs: 1, sm: 1.75 },
                  textAlign: "center",
                  boxShadow: "0 2px 6px rgba(0, 0, 0, 0.02)",
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 900,
                    color: "#0B3C5D",
                    fontSize: { xs: "1.3rem", sm: "2rem" },
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {String(unit.value).padStart(2, "0")}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#64748B",
                    fontWeight: 800,
                    fontSize: { xs: "0.58rem", sm: "0.75rem" },
                    letterSpacing: { xs: 0, sm: "0.02em" },
                    display: "block",
                    mt: 0.5,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {unit.label}
                </Typography>
              </Box>
          ))}
        </Box>
      )}
    </Box>
  );

  return (
    <Box sx={{ mt: 3, mb: 6 }}>
      {/* 1. Hero Showcase Card with Brand Navy & Gold Theme */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: { xs: "16px", md: "20px" },
          overflow: "hidden",
          border: "1.5px solid #E2E8F0",
          borderTop: isBumper ? "4px solid #F59E0B" : "4px solid #0B3C5D",
          bgcolor: "#FFFFFF",
          p: { xs: 3, sm: 4.5 },
          boxShadow: "0 8px 30px rgba(11, 60, 93, 0.06)",
          position: "relative",
        }}
      >
        <Grid container spacing={4} sx={{ alignItems: "center" }}>
          {/* Left Column: Image & Badges */}
          <Grid size={{ xs: 12, md: 4 }} sx={{ textAlign: "center" }}>
            <Box
              sx={{
                position: "relative",
                display: "inline-block",
                p: 1.25,
                borderRadius: "16px",
                bgcolor: "#FFFFFF",
                border: "1.5px solid #E2E8F0",
                boxShadow: "0 4px 16px rgba(11, 60, 93, 0.08)",
              }}
            >
              <Box
                component="img"
                src={logoSrc}
                alt={text.logoAlt(name, lotteryInfo.day)}
                sx={{
                  width: { xs: 160, sm: 200, md: 220 },
                  height: { xs: 160, sm: 200, md: 220 },
                  borderRadius: "12px",
                  objectFit: "cover",
                  display: "block",
                  mx: "auto",
                }}
              />
              <Chip
                icon={
                  <StarIcon
                    sx={{ color: "#D97706 !important", fontSize: 16 }}
                  />
                }
                label={isBumper ? t("badgeGovernmentBumper") : t("badgeOfficialDraw")}
                size="small"
                sx={{
                  position: "absolute",
                  bottom: -10,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "max-content",
                  maxWidth: "92%",
                  bgcolor: "#FEF3C7",
                  color: "#92400E",
                  fontWeight: 900,
                  fontSize: "0.75rem",
                  border: "1px solid #F59E0B",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                }}
              />
            </Box>
            {/* Phones: the countdown comes straight after the logo, before the title and prize. */}
            <Box sx={{ display: { xs: "block", md: "none" }, mt: 3.5, textAlign: "left" }}>{countdownClock}</Box>
          </Grid>

          {/* Right Column: Title, Jackpot & Countdown */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
              <Chip
                label={expectedDrawCode ? t("drawNoChip", { code: expectedDrawCode }) : t("codeChip", { code: lotteryCode })}
                size="small"
                sx={{ ...WRAP_CHIP_SX, bgcolor: "#EFF6FF", color: "#1D4ED8", fontWeight: 800 }}
              />
              <Chip
                label={`🗓️ ${formattedDate}`}
                size="small"
                sx={{
                  ...WRAP_CHIP_SX,
                  bgcolor: "#FEF3C7",
                  color: "#92400E",
                  fontWeight: 900,
                  border: "1px solid #FCD34D",
                }}
              />
              <Chip
                label={`⏰ ${t("liveDrawChip", { time: rawDrawTime })}`}
                size="small"
                sx={{ ...WRAP_CHIP_SX, bgcolor: "#F1F5F9", color: "#475569", fontWeight: 800 }}
              />
            </Box>

            <Typography
              variant="h3"
              sx={{
                fontWeight: 900,
                fontSize: { xs: "1.75rem", sm: "2.3rem", md: "2.6rem" },
                color: "#0B3C5D",
                letterSpacing: "-0.5px",
                lineHeight: 1.2,
                mb: 0.5,
                overflowWrap: "anywhere",
              }}
            >
              {t("keralaName", { name })}
            </Typography>
            <Typography
              variant="h6"
              sx={{ color: "#D97706", fontWeight: 700, mb: 2.5 }}
            >
              {alt.text && <span lang={alt.lang}>{alt.text}</span>}
              {alt.text ? " • " : ""}
              {t("scheduledFor", { date: selectedDate })}
            </Typography>

            {/* Jackpot Highlight Banner */}
            <Box
              sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: "14px",
                bgcolor: "#FFFDF0",
                border: "1.5px solid #FCD34D",
                boxShadow: "0 2px 10px rgba(245, 158, 11, 0.08)",
                mb: 3,
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <EmojiEventsIcon
                sx={{ fontSize: { xs: 38, sm: 46 }, color: "#D97706" }}
              />
              <Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#92400E",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  {t("jackpotCaption")}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    color: "#B45309",
                    fontWeight: 900,
                    fontSize: { xs: "1.6rem", sm: "2.1rem" },
                  }}
                >
                  {rawJackpot}
                </Typography>
              </Box>
            </Box>

            {/* Live countdown (desktop: here beside the logo column; phones: under the logo) */}
            <Box sx={{ display: { xs: "none", md: "block" } }}>{countdownClock}</Box>

            {/* Interactive Quick CTAs */}
            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 3 }}>
              <Button
                component="a"
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                startIcon={<NotificationsActiveIcon />}
                sx={{
                  bgcolor: "#0B3C5D",
                  color: "#FFFFFF",
                  fontWeight: 800,
                  borderRadius: "8px",
                  px: 2.5,
                  py: 1,
                  "&:hover": { bgcolor: "#07273D" },
                }}
              >
                {t("setReminder")}
              </Button>
              <Button
                component={Link}
                href="/kerala-lottery-app"
                variant="outlined"
                startIcon={<DownloadIcon />}
                sx={{
                  borderColor: "#0B3C5D",
                  color: "#0B3C5D",
                  fontWeight: 800,
                  borderRadius: "8px",
                  px: 2.5,
                  py: 1,
                  "&:hover": { borderColor: "#0B3C5D", bgcolor: "#EFF6FF" },
                }}
              >
                {t("getApp")}
              </Button>
              <Button
                component={Link}
                href={getLotteryUrl(lotterySlug)}
                variant="text"
                sx={{ color: "#0B3C5D", fontWeight: 800, px: 2 }}
              >
                {t("viewPreviousResults")}
              </Button>
            </Box>
            {previousDrawDate && (
              <Typography variant="body2" sx={{ mt: 2, color: "#475569", fontWeight: 600 }}>
                {t("lastDrawLabel")}{" "}
                <Link
                  href={getLotteryUrl(lotterySlug, previousDrawDate)}
                  style={{ color: "#0B3C5D", fontWeight: 800 }}
                >
                  {t("lastDrawLink", { name, date: formatDrawDateDotted(previousDrawDate) })}
                </Link>
              </Typography>
            )}
          </Grid>
        </Grid>
      </Paper>

      {/* Small banner under the countdown card: below the reminder / app buttons, never between
          them and the timer, so a tap meant for a button cannot land on the ad. */}
      <DisplayAd variant="topBanner" framed sx={{ mt: 3, mb: 0 }} />

      {/* 2. Key Specifications Grid */}
      <Grid container spacing={2} sx={{ mt: 2 }}>
        {[
          {
            label: t("specTicketPrice"),
            value: rawTicketPrice,
            icon: "🎫",
            desc: t("paperTicket"),
          },
          {
            label: t("specDrawDate"),
            value: selectedDate,
            icon: "📅",
            desc: formattedDate,
          },
          {
            label: t("specVenue"),
            value: t("venueName"),
            icon: "📍",
            desc: t("venueAddress"),
          },
          {
            label: t("specAuthority"),
            value: t("authorityName"),
            icon: "🏛️",
            desc: t("authorityDept"),
          },
        ].map((item, idx) => (
          <Grid size={{ xs: 6, md: 3 }} key={idx}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                bgcolor: "#FFFFFF",
                height: "100%",
                overflowWrap: "anywhere",
              }}
            >
              <Typography variant="h5" sx={{ mb: 0.5 }}>
                {item.icon}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#64748B",
                  fontWeight: 800,
                  textTransform: "uppercase",
                }}
              >
                {item.label}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 900,
                  color: "#0F172A",
                  my: 0.2,
                  fontSize: "1.05rem",
                }}
              >
                {item.value}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "#94A3B8", fontWeight: 600, display: "block" }}
              >
                {item.desc}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* 3. Official Prize Structure Matrix (SEO Table) */}
      <Paper
        elevation={0}
        sx={{
          mt: 4,
          p: { xs: 2.5, sm: 4 },
          borderRadius: "16px",
          border: "1px solid #E2E8F0",
          bgcolor: "#FFFFFF",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
          <EmojiEventsIcon sx={{ color: "#F59E0B", fontSize: 32 }} />
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 900, color: "#0F172A" }}>
              {t("prizeStructureTitle", { name })}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#64748B", fontWeight: 600 }}
            >
              {t("prizeStructureSubtitle", { date: selectedDate })}
            </Typography>
          </Box>
        </Box>

        {/* Scrolls inside the card on narrow phones instead of squeezing four text columns. */}
        <TableContainer
          sx={{ borderRadius: "12px", border: "1px solid #E2E8F0", overflowX: "auto", maxWidth: "100%" }}
        >
          <Table sx={{ minWidth: 560, "& th, & td": { overflowWrap: "break-word" } }}>
            <TableHead sx={{ bgcolor: "#F8FAFC" }}>
              <TableRow>
                <TableCell
                  sx={{
                    fontWeight: 900,
                    color: "#334155",
                    fontSize: "0.85rem",
                  }}
                >
                  {t("colPrizeTier")}
                </TableCell>
                <TableCell
                  sx={{
                    fontWeight: 900,
                    color: "#334155",
                    fontSize: "0.85rem",
                  }}
                >
                  {t("colPrizeAmount")}
                </TableCell>
                <TableCell
                  sx={{
                    fontWeight: 900,
                    color: "#334155",
                    fontSize: "0.85rem",
                  }}
                >
                  {t("colWinners")}
                </TableCell>
                <TableCell
                  sx={{
                    fontWeight: 900,
                    color: "#334155",
                    fontSize: "0.85rem",
                  }}
                >
                  {t("colNote")}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {prizeStructure.map((row, idx) => (
                <TableRow
                  key={idx}
                  sx={{
                    "&:hover": { bgcolor: "#F1F5F9" },
                    bgcolor: idx === 0 ? "#FEF9C3" : "inherit",
                  }}
                >
                  <TableCell
                    sx={{
                      fontWeight: 800,
                      color: idx === 0 ? "#854D0E" : "#1E293B",
                    }}
                  >
                    {idx === 0
                      ? "🥇 "
                      : idx === 2
                        ? "🥈 "
                        : idx === 3
                          ? "🥉 "
                          : ""}
                    {text.tierLabel(row.tier)}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 900,
                      color: idx === 0 ? "#854D0E" : "#0F172A",
                      fontSize: idx === 0 ? "1.05rem" : "0.95rem",
                    }}
                  >
                    {row.amount}
                  </TableCell>
                  <TableCell sx={{ color: "#475569", fontWeight: 700 }}>
                    {row.winners}
                  </TableCell>
                  <TableCell sx={{ color: "#64748B", fontSize: "0.85rem" }}>
                    {row.note}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* 4. Draw Day Timeline & Guidelines */}
      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: "16px",
              border: "1px solid #E2E8F0",
              bgcolor: "#FFFFFF",
              height: "100%",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <AccessTimeIcon sx={{ color: "#3B82F6" }} />
              <Typography
                variant="h6"
                sx={{ fontWeight: 900, color: "#0F172A" }}
              >
                {t("scheduleTitle")}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {[
                {
                  time: rawDrawTime,
                  title: t("stepDrawTitle"),
                  desc: t("stepDrawDesc"),
                },
                {
                  time: firstPrizeTime,
                  title: t("stepFirstTitle"),
                  desc: t("stepFirstDesc"),
                },
                {
                  time: text.time(isBumper ? "3:30 PM" : "3:45 PM", selectedDate),
                  title: t("stepChartTitle"),
                  desc: t("stepChartDesc"),
                },
                {
                  time: text.time(isBumper ? "4:30 PM" : "4:00 PM", selectedDate),
                  title: t("stepPdfTitle"),
                  desc: t("stepPdfDesc"),
                },
              ].map((step, idx) => (
                <Box
                  key={idx}
                  sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}
                >
                  <Chip
                    label={step.time}
                    size="small"
                    sx={{
                      bgcolor: "#EFF6FF",
                      color: "#1D4ED8",
                      fontWeight: 900,
                      minWidth: 72,
                      flexShrink: 0,
                    }}
                  />
                  <Box>
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 800, color: "#0F172A" }}
                    >
                      {step.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "#64748B", display: "block" }}
                    >
                      {step.desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: "16px",
              border: "1px solid #E2E8F0",
              bgcolor: "#FFFFFF",
              height: "100%",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <SecurityIcon sx={{ color: "#10B981" }} />
              <Typography
                variant="h6"
                sx={{ fontWeight: 900, color: "#0F172A" }}
              >
                {t("claimTitle")}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {[
                t("claimRule1"),
                t("claimRule2"),
                t("claimRule3"),
                t("claimRule4"),
                t("claimRule5"),
              ].map((text, idx) => (
                <Box
                  key={idx}
                  sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}
                >
                  <CheckCircleIcon
                    sx={{ color: "#10B981", fontSize: 20, mt: 0.2 }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ color: "#334155", fontWeight: 600 }}
                  >
                    {text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* 5. Frequently Asked Questions (FAQ Accordion) */}
      <Paper
        elevation={0}
        sx={{
          mt: 4,
          p: { xs: 2.5, sm: 4 },
          borderRadius: "16px",
          border: "1px solid #E2E8F0",
          bgcolor: "#FFFFFF",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
          <InfoOutlinedIcon sx={{ color: "#6366F1", fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 900, color: "#0F172A" }}>
            {t("faqTitle", { name, date: selectedDate })}
          </Typography>
        </Box>

        {faqs.map((faq, idx) => (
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
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 800, color: "#0F172A" }}
              >
                {faq.q}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Typography
                variant="body2"
                sx={{ color: "#475569", lineHeight: 1.7, fontWeight: 500 }}
              >
                {faq.a}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Paper>
    </Box>
  );
}

export default function DedicatedLotteryDateClient({
  lotteryInfo,
  lotteryCode,
  lotterySlug,
  dateParam,
  initialDrawResult,
  initialGeneratedAt,
  initialAvailableDates,
  initialPostponement,
  initialDrawStatus = null,
  recentOtherDraws,
  serverTodayDate,
  initialLotteryMeta,
  expectedDrawCode,
  relatedGuides,
}: DedicatedLotteryDateClientProps) {
  const router = useLocalizedRouter();
  const text = useDrawText();
  const { t, tc } = text;

  const todayISTDate =
    serverTodayDate ||
    new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

  const [availableDates] = useState<string[]>(initialAvailableDates);
  const [selectedDate, setSelectedDate] = useState<string>(dateParam);
  const [drawResult, setDrawResult] = useState<StructuredDrawResult | null>(
    initialDrawResult,
  );
  // Newest known version of this draw, so a cached refetch can't roll back socket updates.
  const [drawFreshness] = useState(() => {
    const store = createDrawFreshnessStore();
    if (initialDrawResult) resolveFreshDraws(store, [initialDrawResult], initialGeneratedAt);
    return store;
  });
  const [postponement, setPostponement] = useState<PostponedDraw | null>(
    initialPostponement,
  );
  const [drawStatus, setDrawStatus] = useState<DrawStatus | null>(initialDrawStatus);
  const [isAfter3PM, setIsAfter3PM] = useState(false);
  // Re-checked on the device clock: this page can be served from cache after midnight.
  const [isDrawDayNow, setIsDrawDayNow] = useState(dateParam === todayISTDate);
  // Shown on the day of the draw only, and never on a postponed day.
  const activeDrawStatus: DrawStatus | null = isDrawDayNow && !postponement ? drawStatus : null;
  const [postImageModalOpen, setPostImageModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Ticket Checker State
  const [checkerTicketInput, setCheckerTicketInput] = useState<string>("");
  const [checkerResult, setCheckerResult] = useState<CheckerWinResult | null>(
    null,
  );
  const checkerSectionRef = useRef<HTMLDivElement>(null);

  // Compute Previous and Next Draw Dates for chronological linking
  const sortedDates = [...availableDates].sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime(),
  );
  // The draw being viewed has no result yet on its own day, so it isn't in availableDates:
  // keep it in the picker so the select's value is always one of its options.
  const dateOptions = sortedDates.includes(selectedDate) ? sortedDates : [selectedDate, ...sortedDates];

  useEffect(() => {
    const checkTime = () => {
      try {
        setIsAfter3PM(getIsAfterDrawTime(Boolean(lotteryInfo.is_bumper)));
        setIsDrawDayNow(dateParam === getISTToday().date);
      } catch (err: unknown) {
        console.warn("[draw] draw-time check failed:", err instanceof Error ? err.message : String(err));
        setIsAfter3PM(false);
      }
    };
    checkTime();
    const timeInterval = setInterval(checkTime, 30000);

    const liveRefetchTimers: ReturnType<typeof setTimeout>[] = [];
    const fetchLatestDetails = async (fresh = false) => {
      try {
        const url = `/api/draws?code=${lotteryCode}&date=${dateParam}`;
        const res = await fetch(fresh ? withFreshParam(url) : url);
        const json = await res.json();
        if (json.result) setDrawResult(resolveFreshDraw(drawFreshness, json.result, json.generatedAt));
        // Also clears a postponement the admin removed (it used to stay until a reload).
        if (json.success) setPostponement(json.postponement ?? null);
        if (json.success) setDrawStatus(isDrawStatus(json.drawStatus) ? json.drawStatus : null);
      } catch (err: unknown) {
        console.warn("Failed to refresh draw details:", err instanceof Error ? err.message : String(err));
      }
    };

    // Realtime listener: only for today's draw page, during the live window, while visible.
    const buildChannel = () => supabase
      .channel(`realtime-details-${lotteryCode}-${dateParam}-${Date.now()}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "draw_results",
        },
        async (payload) => {
          const live = drawFromRealtimePayload(payload);
          if (
            live &&
            live.draw.draw_date === dateParam &&
            live.draw.lottery_code.toUpperCase() === lotteryCode.toUpperCase()
          ) {
            // Immediately hydrate UI from the socket row, stamped with its commit time.
            const liveDraw = resolveFreshDraw(drawFreshness, live.draw, live.at);
            if (hasAnyDrawResult(liveDraw)) {
              setDrawResult(liveDraw);
            }
          }
        },
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "postponed_draws",
        },
        () => {
          // Wait for the server to clear its cache, then bypass the CDN (see LIVE_CHANGE_REFETCH_DELAY_MS).
          liveRefetchTimers.push(setTimeout(() => fetchLatestDetails(true), LIVE_CHANGE_REFETCH_DELAY_MS));
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "draw_status" },
        (payload) => {
          // Admin switched Live / Completed: the full row is in the message, no API call needed.
          const row = (payload.eventType === "DELETE" ? payload.old : payload.new) as Partial<DrawStatusRecord>;
          if (row?.draw_date !== dateParam || row.lottery_code?.toUpperCase() !== lotteryCode.toUpperCase()) return;
          setDrawStatus(payload.eventType !== "DELETE" && isDrawStatus(row.status) ? row.status : null);
        },
      );

    const disposeChannel = startGatedChannel({
      build: buildChannel,
      // CDN copy (≤15 s old): this also runs as the poll when the realtime quota is full, so it
      // must not bypass the cache for every visitor. Socket rows still arrive instantly.
      onResync: () => fetchLatestDetails(),
      isRelevant: () => dateParam === getISTToday().date,
    });

    // Browser visibility / Window focus listeners: re-sync only once if user was away for >60s
    let lastFocusTime = 0;
    const handleActiveRevisit = () => {
      checkTime();
      const now = Date.now();
      if (now - lastFocusTime > 60000) {
        lastFocusTime = now;
        fetchLatestDetails();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        handleActiveRevisit();
      }
    };
    const handleFocus = () => {
      handleActiveRevisit();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("focus", handleFocus);

    return () => {
      disposeChannel();
      clearInterval(timeInterval);
      liveRefetchTimers.forEach(clearTimeout);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("focus", handleFocus);
    };
  }, [lotteryCode, dateParam, drawFreshness, lotteryInfo.is_bumper]);

  const triggerCelebration = () => {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#0B3C5D", "#FFC107", "#E67E22", "#3B82F6", "#EC4899"],
    });
  };

  /** Checks a ticket against the loaded draw: winner list (with confetti) or a localized hint. */
  const runTicketCheck = (query: string, draw: StructuredDrawResult, date: string) => {
    const matches = findTicketMatches(query, draw);
    if (matches.length > 0) {
      setCheckerResult({ isWinner: true, matches });
      triggerCelebration();
      return;
    }
    setCheckerResult({
      isWinner: false,
      message: buildNoMatchMessage(text, query, date, findTopPrizePartialHint(query, draw)),
    });
  };

  // Auto-highlight ticket from search page navigation
  useEffect(() => {
    // Read from the URL in the effect, not useSearchParams(): that hook made Next bail out of
    // server rendering, so the result table, H1 and JSON-LD were missing from the HTML.
    const highlight = new URLSearchParams(window.location.search).get("highlight");
    if (!highlight || !drawResult) return;

    const query = highlight.trim();
    const queryDigits = query.replace(/\D/g, "");
    if (queryDigits.length < 4) return;

    // Deferred so the effect only schedules work (no synchronous setState in the effect body).
    const checkTimer = setTimeout(() => {
      setCheckerTicketInput(query);
      runTicketCheck(query, drawResult, dateParam);
    }, 0);
    const scrollTimer = setTimeout(() => {
      checkerSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 400);
    return () => {
      clearTimeout(checkTimer);
      clearTimeout(scrollTimer);
    };
    // Re-run only when the draw (live update) or date changes, not on every render of the helpers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawResult, dateParam]);

  const handleDateChange = (event: SelectChangeEvent<string>) => {
    const newDate = event.target.value;
    setSelectedDate(newDate);
    setCheckerResult(null);
    router.push(getLotteryUrl(lotterySlug, newDate));
  };

  const handleCheckTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkerTicketInput.trim() || !drawResult) return;

    const queryInput = checkerTicketInput.trim();
    const queryDigits = queryInput.replace(/\D/g, "");
    if (queryDigits.length < 4) {
      setCheckerResult({
        isWinner: false,
        message: t("enterMin4"),
      });
      return;
    }

    runTicketCheck(queryInput, drawResult, selectedDate);
  };

  const prizeTiers: { key: Exclude<PrizeTier, "1st"> | "mc"; label: string; dotBg: string }[] = [
    { key: "consolation", label: text.tierLabel("consolation"), dotBg: "#64748B" },
    { key: "2nd", label: text.tierLabel("2nd"), dotBg: "#D97706" },
    { key: "3rd", label: text.tierLabel("3rd"), dotBg: "#0B3C5D" },
    { key: "4th", label: text.tierLabel("4th"), dotBg: "#2563EB" },
    { key: "5th", label: text.tierLabel("5th"), dotBg: "#475569" },
    { key: "6th", label: text.tierLabel("6th"), dotBg: "#0284C7" },
    { key: "7th", label: text.tierLabel("7th"), dotBg: "#0B3C5D" },
    { key: "8th", label: text.tierLabel("8th"), dotBg: "#475569" },
    { key: "9th", label: text.tierLabel("9th"), dotBg: "#64748B" },
    { key: "mc", label: t("mcNumbers"), dotBg: "#EC4899" },
  ];
  // Only tiers with numbers are shown; in-list ads are placed by position among these.
  const visiblePrizeTiers = prizeTiers.filter(({ key }) => (drawResult?.prizes?.[key]?.length ?? 0) > 0);

  // Names (English keeps the database draw name as before).
  const name = text.lotteryName(lotteryCode, lotteryInfo.name);
  const drawName = text.lotteryName(drawResult?.lottery_code ?? lotteryCode, drawResult?.draw_name || lotteryInfo.name);
  const alt = altLotteryName(text.locale, lotteryInfo.name, lotteryInfo.nameMl);
  const firstPrizeAmount = text.amount(fixAmountSeparators(drawResult?.prizes?.amounts?.["1st"]) || "₹1 Crore");
  const drawCodeOrCode = drawResult?.draw_code || lotteryInfo.code;
  const postponementLabel = (status: string): string => {
    const key = POSTPONEMENT_STATUS_KEY[status];
    return key ? t(key) : `DRAW ${status.toUpperCase()}`;
  };

  return (
    <Box
      sx={{
        bgcolor: "#F8FAFC",
        color: "#111827",
        minHeight: "100vh",
        pt: { xs: 1.5, sm: 3, md: 4 },
        pb: { xs: 12, sm: 10, md: 6 },
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 1.5, sm: 3, md: 4, lg: 5 } }}>
        {/* Desktop-only Breadcrumbs & Date Selector */}
        <Box
          sx={{
            mb: 2.5,
            display: { xs: "none", md: "flex" },
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Breadcrumbs
            separator={
              <NavigateNextIcon fontSize="small" sx={{ color: "#9CA3AF" }} />
            }
            aria-label={t("breadcrumbLabel")}
            sx={{ minWidth: 0, "& .MuiBreadcrumbs-ol": { flexWrap: "wrap" } }}
          >
            <Link
              href="/"
              style={{
                color: "#6B7280",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.875rem",
              }}
            >
              {tc("home")}
            </Link>
            <Link
              href={getLotteryUrl(lotterySlug)}
              style={{
                color: "#6B7280",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.875rem",
              }}
            >
              {renderTemplate(t("breadcrumbResults"), {
                name,
                alt: alt.text ? <span lang={alt.lang}>{` (${alt.text})`}</span> : "",
              })}
            </Link>
            <Typography
              sx={{
                color: "#0B3C5D",
                fontWeight: 700,
                fontSize: "0.875rem",
              }}
            >
              {t("breadcrumbDateResult", { date: dateParam })}
            </Typography>
          </Breadcrumbs>

          {availableDates.length > 0 && (
            <FormControl
              size="small"
              sx={{
                minWidth: 190,
                bgcolor: "#FFFFFF",
                borderRadius: "6px",
              }}
            >
              <InputLabel id="draw-date-select-label" sx={{ color: "#6B7280", fontSize: "0.85rem" }}>
                {t("selectDrawDate")}
              </InputLabel>
              <Select
                labelId="draw-date-select-label"
                value={selectedDate}
                onChange={handleDateChange}
                label={t("selectDrawDate")}
                sx={{
                  color: "#111827",
                  borderRadius: "6px",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                }}
              >
                {dateOptions.map((d) => (
                  <MenuItem key={d} value={d}>
                    {d}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </Box>

        {/* Mobile & Tablet App-Style Top Header Banner */}
        <Paper
          elevation={0}
          sx={{
            display: { xs: "block", md: "none" },
            p: 2,
            mb: 2,
            borderRadius: "16px",
            background: "linear-gradient(135deg, #0B3C5D 0%, #0F2C59 100%)",
            color: "#FFFFFF",
            boxShadow: "0 4px 16px rgba(11, 60, 93, 0.15)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 1.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
              <IconButton
                component={Link}
                href={getLotteryUrl(lotterySlug)}
                size="small"
                aria-label={t("backToLottery", { name })}
                sx={{
                  color: "#FFFFFF",
                  bgcolor: "rgba(255, 255, 255, 0.15)",
                  "&:hover": { bgcolor: "rgba(255, 255, 255, 0.25)" },
                }}
              >
                <ArrowBackIcon fontSize="small" />
              </IconButton>
              {getLotteryLogoThumb(lotteryCode) && (
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: "10px",
                    overflow: "hidden",
                    border: "1.5px solid rgba(255,255,255,0.3)",
                    flexShrink: 0,
                    bgcolor: "#FFFFFF",
                  }}
                >
                  <img
                    src={getLotteryLogoThumb(lotteryCode)!}
                    alt={text.logoAlt(name, lotteryInfo.day)}
                    width={38}
                    height={38}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              )}
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 900, color: "#FFFFFF", lineHeight: 1.2, overflowWrap: "anywhere" }}
                >
                  {drawName}
                </Typography>
                {alt.text && (
                  <Typography
                    variant="caption"
                    lang={alt.lang}
                    sx={{ color: "rgba(255, 255, 255, 0.8)", fontWeight: 600 }}
                  >
                    {alt.text}
                  </Typography>
                )}
              </Box>
            </Box>

            {/* Mobile Top Action Buttons (Official PDF only; Video & Image post generator kept for Desktop view) */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              {drawResult && (
                <IconButton
                  component="a"
                  href={`/api/pdf/${lotteryCode}/${selectedDate}`}
                  download={`kerala-lottery-${lotteryCode}-${selectedDate}.pdf`}
                  size="small"
                  title={t("downloadResultPdf")}
                  aria-label={t("downloadResultPdf")}
                  sx={{
                    color: "#FFFFFF",
                    bgcolor: "rgba(255, 255, 255, 0.15)",
                    "&:hover": { bgcolor: "rgba(255, 255, 255, 0.25)" },
                  }}
                >
                  <FileDownloadIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          </Box>

          {/* Badges Row */}
          <Box
            sx={{
              display: "flex",
              gap: 1,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <Chip
              label={drawResult?.draw_code || lotteryInfo.code}
              size="small"
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.2)",
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: "0.75rem",
                borderRadius: "6px",
              }}
            />
            <Chip
              label={`📅 ${selectedDate}`}
              size="small"
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.2)",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "0.75rem",
                borderRadius: "6px",
              }}
            />
            {/* Admin's manual status for today's draw wins over the guess below. */}
            {activeDrawStatus ? (
              <Chip
                label={`${activeDrawStatus === "live" ? "🔴" : "✅"} ${getDrawStatusLabel(text.locale, activeDrawStatus)}`}
                size="small"
                sx={{
                  ...WRAP_CHIP_SX,
                  bgcolor: DRAW_STATUS_DISPLAY[activeDrawStatus].background,
                  color: DRAW_STATUS_DISPLAY[activeDrawStatus].color,
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  borderRadius: "6px",
                }}
              />
            ) : (
            <Chip
              label={
                drawResult
                  ? `🟢 ${t("statusOfficialResult")}`
                  : selectedDate === todayISTDate && isAfter3PM
                    ? `🔴 ${t("statusLiveDrawing")}`
                    : selectedDate >= todayISTDate
                      ? `🕒 ${t("statusScheduled")}`
                      : `⚪ ${t("statusPastDraw")}`
              }
              size="small"
              sx={{
                ...WRAP_CHIP_SX,
                bgcolor: drawResult
                  ? "#DCFCE7"
                  : selectedDate === todayISTDate && isAfter3PM
                    ? "#FEE2E2"
                    : "#FEF3C7",
                color: drawResult
                  ? "#166534"
                  : selectedDate === todayISTDate && isAfter3PM
                    ? "#991B1B"
                    : "#92400E",
                fontWeight: 800,
                fontSize: "0.75rem",
                borderRadius: "6px",
              }}
            />
            )}
          </Box>
        </Paper>

        {/* Desktop Page Title */}
        <Box
          sx={{
            mb: 3,
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 2.5,
          }}
        >
          {getLotteryLogoThumb(lotteryCode) && (
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: "16px",
                overflow: "hidden",
                border: "2px solid #E2E8F0",
                boxShadow: "0 4px 12px rgba(11, 60, 93, 0.1)",
                flexShrink: 0,
                bgcolor: "#FFFFFF",
              }}
            >
              <img
                src={getLotteryLogoThumb(lotteryCode)!}
                alt={text.logoAlt(name, lotteryInfo.day)}
                width={72}
                height={72}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>
          )}
          <Box>
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 900,
                color: "#111827",
                fontSize: { xs: "1.5rem", sm: "2.2rem" },
                lineHeight: 1.2,
              }}
            >
              {/* Other languages put the date (DD-MM-YYYY, Latin digits) in the H1, as people search it; English text is unchanged. */}
              {t("h1Result", { name: drawName, code: drawCodeOrCode, date: selectedDate.split("-").reverse().join("-") })}
              {" "}
              {alt.text && (
                <Box
                  component="span"
                  lang={alt.lang}
                  sx={{ color: "#0B3C5D", fontWeight: 800, fontSize: "0.72em", ml: 1 }}
                >
                  {alt.text}
                </Box>
              )}
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#6B7280", mt: 0.5, fontSize: "0.95rem" }}
            >
              {renderTemplate(t("winningNumbersFor"), { date: <strong>{selectedDate}</strong> })}
            </Typography>
            {activeDrawStatus && (
              <Box sx={{ mt: 1 }}>
                <DrawStatusBadge status={activeDrawStatus} size="md" showMalayalam />
              </Box>
            )}
          </Box>
        </Box>

        {!drawResult ? (
          postponement ? (
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 5 },
                textAlign: "center",
                borderRadius: "16px",
                border: "1.5px solid #FCA5A5",
                bgcolor: "#FFF1F2",
                mt: 3,
                maxWidth: 720,
                mx: "auto",
              }}
            >
              <Chip
                label={postponementLabel(postponement.status)}
                sx={{
                  ...WRAP_CHIP_SX,
                  bgcolor: "#FEE2E2",
                  color: "#991B1B",
                  fontWeight: 900,
                  fontSize: "0.8rem",
                  mb: 2,
                }}
              />
              <Typography
                variant="h5"
                sx={{ color: "#991B1B", fontWeight: 900, mb: 1 }}
              >
                {postponement.status === "holiday"
                  ? t("holidayTitle")
                  : t("postponedTitle", { date: selectedDate })}
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#881337", fontWeight: 600, mb: 2 }}
              >
                📢 {t("reason", { reason: postponement.reason })}
              </Typography>
              {postponement.rescheduled_date && (
                <Box
                  sx={{
                    bgcolor: "#FFFFFF",
                    p: 2,
                    borderRadius: "10px",
                    border: "1px solid #FECDD3",
                    display: "inline-block",
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: "#9F1239", fontWeight: 800 }}
                  >
                    🗓️ {renderTemplate(t("rescheduledDate"), {
                      date: <strong>{postponement.rescheduled_date}</strong>,
                    })}
                  </Typography>
                </Box>
              )}
            </Paper>
          ) : selectedDate > todayISTDate ||
            (!drawResult && selectedDate === todayISTDate && !isAfter3PM) ? (
            <UpcomingBumperCountdownSection
              lotteryInfo={lotteryInfo}
              lotteryCode={lotteryCode}
              lotterySlug={lotterySlug}
              selectedDate={selectedDate}
              lotteryDbMeta={initialLotteryMeta}
              expectedDrawCode={expectedDrawCode}
              previousDrawDate={availableDates.find((d) => d < selectedDate)}
            />
          ) : (
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 6 },
                textAlign: "center",
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                bgcolor: "#FFFFFF",
                mt: 3,
              }}
            >
              <Typography
                variant="h6"
                sx={{ color: "#374151", mb: 1, fontWeight: 800 }}
              >
                {selectedDate === todayISTDate
                  ? isAfter3PM
                    ? t("publishingTitle")
                    : t("comingSoonTitle", { time: text.time("3:10 PM", selectedDate) })
                  : t("notRecordedTitle")}
              </Typography>
              <Typography variant="body2" sx={{ color: "#6B7280", mb: 3 }}>
                {selectedDate === todayISTDate
                  ? isAfter3PM
                    ? t("publishingText")
                    : t("comingSoonText", {
                        start: text.time("3:00 PM", selectedDate),
                        first: text.time("3:10 PM", selectedDate),
                      })
                  : t("notRecordedText")}
              </Typography>
              <Button
                component={Link}
                href={getLotteryUrl(lotterySlug)}
                variant="contained"
                sx={{
                  bgcolor: "#0B3C5D",
                  borderRadius: "8px",
                  fontWeight: 700,
                }}
              >
                {t("viewAvailableDates", { name })}
              </Button>
            </Paper>
          )
        ) : (
          <>
            {/* Draw Overview Header Card: desktop only (phones already show the name and code in
                the sticky header, and the share buttons crowded the small screen). */}
            <Paper
              elevation={0}
              sx={{
                display: { xs: "none", md: "block" },
                p: { xs: 2, md: 3.5 },
                mb: { xs: 2, md: 4 },
                borderRadius: "12px",
                border: "1px solid #E5E7EB",
                bgcolor: "#FFFFFF",
              }}
            >
              <Grid container spacing={2} sx={{ alignItems: "center" }}>
                <Grid size={{ xs: 12, md: 7 }}>
                  {/* Code/date chips repeat the sticky mobile header above, so phones skip them. */}
                  <Box
                    sx={{ display: { xs: "none", md: "flex" }, gap: 1, mb: 1.5, flexWrap: "wrap" }}
                  >
                    <Chip
                      label={drawResult.draw_code}
                      sx={{
                        bgcolor: "#EFF6FF",
                        color: "#1D4ED8",
                        fontWeight: 800,
                        fontSize: "0.85rem",
                        borderRadius: "6px",
                      }}
                    />
                    <Chip
                      label={t("drawDateChip", { date: drawResult.draw_date })}
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#F3F4F6",
                        color: "#374151",
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        borderRadius: "6px",
                      }}
                    />
                    <Chip
                      label={t("stateDrawReference")}
                      sx={{
                        ...WRAP_CHIP_SX,
                        bgcolor: "#DCFCE7",
                        color: "#166534",
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        borderRadius: "6px",
                      }}
                    />
                  </Box>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 800, color: "#111827", mb: 0.5, fontSize: { xs: "1.2rem", md: "1.5rem" } }}
                  >
                    {drawName} ({drawResult.draw_code})
                    {" "}
                    {alt.text && (
                      <Box
                        component="span"
                        lang={alt.lang}
                        sx={{ color: "#0B3C5D", fontWeight: 800, fontSize: "0.8em", ml: 1 }}
                      >
                        {`· ${alt.text}`}
                      </Box>
                    )}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#6B7280", display: { xs: "none", sm: "block" } }}>
                    {t("verifiedNote")}
                  </Typography>
                </Grid>

                <Grid
                  size={{ xs: 12, md: 5 }}
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    mt: { xs: 0.5, md: 0 },
                    gap: 1.25,
                    flexWrap: "wrap",
                  }}
                >
                  <Button
                    onClick={() => setPostImageModalOpen(true)}
                    variant="contained"
                    size="small"
                    startIcon={<InstagramIcon />}
                    sx={{
                      display: { xs: "none", md: "inline-flex" },
                      background: "linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)",
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "0.825rem",
                      textTransform: "none",
                      borderRadius: "8px",
                      py: 0.65,
                      px: 1.6,
                      boxShadow: "0 2px 8px rgba(221,42,123,0.35)",
                      "&:hover": {
                        background: "linear-gradient(45deg, #E0731E, #C8206C, #6E2A96)",
                        transform: "translateY(-1px)",
                      },
                    }}
                  >
                    {t("instaPost")}
                  </Button>
                  <Button
                    onClick={() => setVideoModalOpen(true)}
                    variant="contained"
                    size="small"
                    startIcon={<VideoLibraryIcon />}
                    sx={{
                      display: { xs: "none", md: "inline-flex" },
                      background: "linear-gradient(45deg, #EF4444, #F59E0B)",
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "0.825rem",
                      textTransform: "none",
                      borderRadius: "8px",
                      py: 0.65,
                      px: 1.6,
                      boxShadow: "0 2px 8px rgba(239, 68, 68, 0.35)",
                      "&:hover": {
                        background: "linear-gradient(45deg, #DC2626, #D97706)",
                        transform: "translateY(-1px)",
                      },
                    }}
                  >
                    {t("reelsVideo")}
                  </Button>
                  <ShareButtons
                    pdfUrl={`/api/pdf/${lotteryCode}/${drawResult.draw_date || selectedDate}`}
                    drawResult={drawResult}
                    lotteryInfo={lotteryInfo}
                    variant="compact"
                  />
                </Grid>
              </Grid>
            </Paper>

            {/* 1st Prize Winner Hero Card */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3.5, md: 4 },
                mb: { xs: 2.5, sm: 3.5 },
                borderRadius: { xs: "16px", sm: "16px" },
                background: "linear-gradient(135deg, #0B3C5D 0%, #0F2C59 100%)",
                color: "#FFFFFF",
                boxShadow: "0 8px 24px rgba(11, 60, 93, 0.2)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box>
                  <Chip
                    icon={
                      <EmojiEventsIcon
                        sx={{
                          color: "#FFC107 !important",
                          fontSize: "16px !important",
                        }}
                      />
                    }
                    label={t("firstPrizeWinnerBadge")}
                    sx={{
                      ...WRAP_CHIP_SX,
                      bgcolor: "rgba(255, 193, 7, 0.2)",
                      color: "#FFD54F",
                      fontWeight: 900,
                      fontSize: "0.8rem",
                      mb: 1.5,
                      border: "1px solid rgba(255, 193, 7, 0.4)",
                    }}
                  />
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 900,
                      fontSize: { xs: "1.6rem", sm: "2.2rem", md: "2.6rem" },
                      color: "#FFFFFF",
                      mb: 0.5,
                    }}
                  >
                    {firstPrizeAmount}
                  </Typography>
                </Box>

              </Box>

              <Box
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.08)",
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: "12px",
                  mt: 2,
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "rgba(255, 255, 255, 0.7)",
                      display: "block",
                      fontSize: "0.75rem",
                    }}
                  >
                    {t("winningTicketSerial")}
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{
                      fontFamily: "monospace",
                      fontWeight: 900,
                      color: "#FFD54F",
                      fontSize: { xs: "1.4rem", sm: "1.9rem", md: "2.2rem" },
                      letterSpacing: "0.08em",
                    }}
                  >
                    {drawResult.first?.ticket || t("pendingUpper")}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    gap: { xs: 1.5, sm: 3 },
                    flexWrap: "wrap",
                  }}
                >
                  {drawResult.first?.location && (
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "rgba(255, 255, 255, 0.7)",
                          display: "block",
                          fontSize: "0.75rem",
                        }}
                      >
                        {t("locationDistrict")}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 800, color: "#FFFFFF" }}
                      >
                        📍 {drawResult.first.location}
                      </Typography>
                    </Box>
                  )}
                  {drawResult.first?.agent && (
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "rgba(255, 255, 255, 0.7)",
                          display: "block",
                          fontSize: "0.75rem",
                        }}
                      >
                        {t("sellingAgent")}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 800, color: "#FFFFFF" }}
                      >
                        👤 {drawResult.first.agent}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            </Paper>

            {/* Small banner after the 1st prize: above the checker's heading and help text, so
                about 100 px of non-tappable content separates it from the ticket input */}
            {drawResult && <DisplayAd variant="topBanner" framed sx={{ mt: { xs: 1, sm: 0 }, mb: { xs: 3, sm: 3.5 } }} />}

            {/* Instant Draw Ticket Checker Form */}
            <Paper
              elevation={0}
              ref={checkerSectionRef}
              sx={{
                p: { xs: 2, sm: 3, md: 3.5 },
                mb: { xs: 2.5, sm: 3.5 },
                borderRadius: { xs: "14px", sm: "12px" },
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              }}
            >
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
              >
                <ConfirmationNumberIcon
                  sx={{ color: "#0B3C5D", fontSize: 22 }}
                />
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 800, color: "#111827" }}
                >
                  {t("checkYourTicket", { name: drawName })}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{ color: "#6B7280", mb: 2, fontSize: "0.85rem" }}
              >
                {t("checkerHelp")}
              </Typography>

              <Box
                component="form"
                onSubmit={handleCheckTicketSubmit}
                sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}
              >
                <TextField
                  size="small"
                  placeholder={t("checkerPlaceholder")}
                  slotProps={{ htmlInput: { "aria-label": tc("ticketNumber") } }}
                  value={checkerTicketInput}
                  onChange={(e) => setCheckerTicketInput(e.target.value)}
                  sx={{
                    flex: { xs: "100%", sm: 1 },
                    bgcolor: "#F8FAFC",
                    borderRadius: "8px",
                    "& .MuiOutlinedInput-root": { borderRadius: "8px" },
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    bgcolor: "#0B3C5D",
                    fontWeight: 800,
                    borderRadius: "8px",
                    px: 3,
                    py: { xs: 1.2, sm: 1 },
                    width: { xs: "100%", sm: "auto" },
                    "&:hover": { bgcolor: "#0F2C59" },
                  }}
                >
                  {t("verifyTicket")}
                </Button>
              </Box>

              {checkerResult && (
                <Box sx={{ mt: 2 }}>
                  {checkerResult.isWinner ? (
                    <Alert
                      icon={<CelebrationIcon fontSize="inherit" />}
                      severity="success"
                      sx={{ borderRadius: "10px", fontWeight: 700 }}
                    >
                      🎉 {t("congrats")}
                      <Box sx={{ mt: 1 }}>
                        {checkerResult.matches?.map((m, idx) => (
                          <Typography
                            key={idx}
                            variant="body2"
                            sx={{ fontWeight: 800, color: "#166534" }}
                          >
                            • {t("matchLine", {
                              tier: m.tier === "1st" ? t("firstPrizeWinner") : text.tierLabel(m.tier),
                              amount: m.amount ? ` (${m.amount})` : "",
                              number: m.matchedNumber,
                            })}
                          </Typography>
                        ))}
                      </Box>
                    </Alert>
                  ) : (
                    <Alert severity="info" sx={{ borderRadius: "10px" }}>
                      {checkerResult.message || t("noMatch")}
                    </Alert>
                  )}
                </Box>
              )}
            </Paper>

            {/* Prize Tier Breakdown Tables & Mobile Cards */}
            <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }} sx={{ mb: 4 }}>
              {visiblePrizeTiers.map((tier, tierIndex) => {
                const numbers = drawResult.prizes?.[tier.key] ?? [];
                const amount = fixAmountSeparators(drawResult.prizes?.amounts?.[tier.key]);
                // 4-digit tiers fit 5 per row on a 360px+ phone (4 on 320px): a much shorter page.
                const isShortNumbers = numbers.every((num) => String(num).length <= 4);

                return (
                  <Fragment key={tier.key}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 2, sm: 2.5 },
                        borderRadius: { xs: "14px", sm: "12px" },
                        border: "1px solid #E2E8F0",
                        bgcolor: "#FFFFFF",
                        height: "100%",
                        boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: 1,
                          mb: 1.5,
                        }}
                      >
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Box
                            sx={{
                              width: 10,
                              height: 10,
                              borderRadius: "50%",
                              bgcolor: tier.dotBg,
                            }}
                          />
                          <Typography
                            variant="subtitle2"
                            sx={{
                              fontWeight: 800,
                              color: "#111827",
                              fontSize: { xs: "0.9rem", sm: "1rem" },
                            }}
                          >
                            {tier.label}
                          </Typography>
                        </Box>
                        {amount && (
                          <Chip
                            label={amount}
                            size="small"
                            sx={{
                              fontWeight: 800,
                              bgcolor: "#EFF6FF",
                              color: "#1D4ED8",
                              borderRadius: "6px",
                              fontSize: "0.75rem",
                            }}
                          />
                        )}
                      </Box>

                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: {
                            xs: `repeat(auto-fill, minmax(${isShortNumbers ? 54 : 72}px, 1fr))`,
                            sm: "repeat(auto-fill, minmax(80px, 1fr))",
                            md: "repeat(auto-fill, minmax(86px, 1fr))",
                          },
                          gap: 1,
                        }}
                      >
                        {numbers.map((num: string, idx: number) => (
                          <Box
                            key={idx}
                            sx={{
                              fontFamily: "monospace",
                              fontWeight: 800,
                              fontSize: { xs: "0.85rem", sm: "0.9rem" },
                              bgcolor: "#F8FAFC",
                              color: "#1E293B",
                              border: "1px solid #E2E8F0",
                              borderRadius: "8px",
                              py: 0.8,
                              px: 0.5,
                              textAlign: "center",
                            }}
                          >
                            {num}
                          </Box>
                        ))}
                      </Box>
                    </Paper>
                  </Grid>
                  {/* In-list ad between prize tiers, at a row boundary of the two-column grid */}
                  {isPrizeTierAdIndex(tierIndex, visiblePrizeTiers.length) && (
                    <Grid size={12}>
                      <DisplayAd variant="tierList" framed sx={{ my: 0.5 }} />
                    </Grid>
                  )}
                  </Fragment>
                );
              })}
            </Grid>

          </>
        )}

        {/* All Available Draw Dates for this Lottery */}
        {sortedDates.length > 0 && (
          <Paper
            elevation={0}
            component="nav"
            aria-label={t("historyAria", { name })}
            sx={{
              mt: 5,
              p: { xs: 2.5, sm: 3.5 },
              borderRadius: "12px",
              border: "1px solid #E5E7EB",
              bgcolor: "#FFFFFF",
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}
            >
              <CalendarMonthIcon sx={{ color: "#0B3C5D" }} />
              <Typography
                variant="h6"
                sx={{ fontWeight: 800, color: "#111827" }}
              >
                {t("historyTitle", { name })}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: "#6B7280", mb: 2 }}>
              {t("historyText", { name })}
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              {sortedDates.map((d) => (
                <Button
                  key={d}
                  component={Link}
                  href={getLotteryUrl(lotterySlug, d)}
                  variant={d === selectedDate ? "contained" : "outlined"}
                  size="small"
                  sx={{
                    borderRadius: "6px",
                    fontWeight: 700,
                    textTransform: "none",
                    bgcolor: d === selectedDate ? "#0B3C5D" : "transparent",
                    color: d === selectedDate ? "#FFFFFF" : "#374151",
                    borderColor: d === selectedDate ? "#0B3C5D" : "#E5E7EB",
                    "&:hover": {
                      borderColor: "#0B3C5D",
                      bgcolor: d === selectedDate ? "#0F2C59" : "#EFF6FF",
                    },
                  }}
                >
                  📅 {d}
                </Button>
              ))}
            </Box>
          </Paper>
        )}

        {/* Recent Draws across Other Kerala Lotteries (Mesh Internal Links) */}
        {recentOtherDraws.length > 0 && (
          <Paper
            elevation={0}
            component="nav"
            aria-label={t("recentAria")}
            sx={{
              mt: 4,
              p: { xs: 2.5, sm: 3.5 },
              borderRadius: "12px",
              border: "1px solid #E5E7EB",
              bgcolor: "#FFFFFF",
            }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}
            >
              <CasinoIcon sx={{ color: "#0B3C5D" }} />
              <Typography
                variant="h6"
                sx={{ fontWeight: 800, color: "#111827" }}
              >
                {t("recentTitle")}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: "#6B7280", mb: 2 }}>
              {t("recentText")}
            </Typography>

            <Grid container spacing={1.5}>
              {recentOtherDraws
                .filter(
                  (d) =>
                    !(
                      d.lottery_code === lotteryCode &&
                      d.draw_date === dateParam
                    ),
                )
                .slice(0, 8)
                .map((d) => (
                  <Grid
                    size={{ xs: 12, sm: 6, md: 3 }}
                    key={`${d.lottery_code}-${d.draw_date}`}
                  >
                    <Box
                      component={Link}
                      href={getLotteryUrl(d.lottery_code, d.draw_date)}
                      sx={{
                        display: "block",
                        p: 1.5,
                        borderRadius: "8px",
                        bgcolor: "#F9FAFB",
                        border: "1px solid #E5E7EB",
                        textDecoration: "none",
                        color: "inherit",
                        transition: "all 0.15s ease-in-out",
                        "&:hover": {
                          bgcolor: "#EFF6FF",
                          borderColor: "#3B82F6",
                          transform: "translateX(2px)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: 0.5,
                        }}
                      >
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 700, color: "#0B3C5D", minWidth: 0, overflowWrap: "anywhere" }}
                        >
                          {text.lotteryName(d.lottery_code, d.draw_name)}
                        </Typography>
                        <Chip
                          label={d.draw_code}
                          size="small"
                          sx={{
                            height: 18,
                            fontSize: "0.65rem",
                            fontWeight: 700,
                          }}
                        />
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{ color: "#6B7280", display: "block", mt: 0.5 }}
                      >
                        📅 {d.draw_date} • {t("recentFirst", { ticket: d.first?.ticket || t("notAvailable") })}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
            </Grid>
          </Paper>
        )}

        {/* Cross-Link All Categories */}
        <Paper
          elevation={0}
          component="nav"
          aria-label={t("categoriesAria")}
          sx={{
            mt: 4,
            p: { xs: 2.5, sm: 3.5 },
            borderRadius: "12px",
            border: "1px solid #E5E7EB",
            bgcolor: "#FFFFFF",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 800, color: "#111827", mb: 1 }}
          >
            {t("categoriesTitle")}
          </Typography>
          <Typography variant="body2" sx={{ color: "#6B7280", mb: 2 }}>
            {t("categoriesText")}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mb: 2 }}>
            {WEEKLY_LOTTERIES.map((item) => {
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
                          width: 22,
                          height: 22,
                          borderRadius: "5px",
                          overflow: "hidden",
                          display: "inline-flex",
                          flexShrink: 0,
                        }}
                      >
                        <img
                          src={logo}
                          alt={text.logoAlt(text.lotteryName(item.code, item.name), item.day)}
                          loading="lazy"
                          width={22}
                          height={22}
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
                    color: "#374151",
                    borderColor: "#E5E7EB",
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
                  {text.lotteryName(item.code, item.name)} ({text.day(item.day)})
                </Button>
              );
            })}
          </Box>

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
                🏆 {text.lotteryName(item.code, item.name)} ({text.amount(item.jackpot)})
              </Button>
            ))}
          </Box>
        </Paper>

        <RelatedBlogGuides lotteryCode={lotteryCode} lotteryName={lotteryInfo.name} {...relatedGuides} />

        <LotteryImagePostModal
          open={postImageModalOpen}
          onClose={() => setPostImageModalOpen(false)}
          drawResult={drawResult}
          lotteryInfo={lotteryInfo}
        />

        <LotteryVideoPostModal
          open={videoModalOpen}
          onClose={() => setVideoModalOpen(false)}
          drawResult={drawResult}
          lotteryInfo={lotteryInfo}
        />
      </Container>
    </Box>
  );
}
