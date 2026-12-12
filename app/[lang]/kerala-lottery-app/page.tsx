"use client";

import React, { useState, useEffect, useRef, type ReactNode } from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Tooltip from "@mui/material/Tooltip";

// Icons
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import BoltIcon from "@mui/icons-material/Bolt";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import HistoryEduIcon from "@mui/icons-material/HistoryEdu";
import TranslateIcon from "@mui/icons-material/Translate";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import IosShareIcon from "@mui/icons-material/IosShare";
import AddBoxOutlinedIcon from "@mui/icons-material/AddBoxOutlined";
import DesktopWindowsIcon from "@mui/icons-material/DesktopWindows";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import ReplayIcon from "@mui/icons-material/Replay";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import DevicesIcon from "@mui/icons-material/Devices";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";

import Link from "@/components/i18n/LocaleLink";
import { renderRich } from "@/components/i18n/RichText";
import {
  GooglePlayIcon,
  AppleIcon,
  AndroidIcon,
  WindowsIcon,
  PLAY_STORE_URL,
  useDetectedOs,
  usePwaPromptReady,
  type DetectedOs,
} from "@/components/DownloadAppModal";
import { WEEKLY_LOTTERIES } from "@/lib/supabase";
import { fetchDrawsForDateFromApi, fetchLotteriesFromApi, fetchPostponedFromApi } from "@/lib/drawsApiClient";
import { useLocale, useT } from "@/lib/i18n/client";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import type { MessageKey } from "@/lib/i18n/messages";
import { APP_FAQS } from "./faqs";

type AppPageKey = MessageKey<"appPage">;
type Platform = "ios" | "windows" | "android";
type InstallNotice = "winInstalled" | "winLookForIcon";

const OS_DEFAULT_TAB: Record<DetectedOs, Platform> = {
  iOS: "ios",
  Windows: "windows",
  Android: "android",
  Desktop: "windows",
};

const DEFAULT_PRIZE = "₹1,00,00,000 (₹1 Crore)";

const LOTTERY_PRIZES: Record<string, string> = {
  BT: DEFAULT_PRIZE,
  SS: DEFAULT_PRIZE,
  DL: DEFAULT_PRIZE,
  KN: DEFAULT_PRIZE,
  SK: DEFAULT_PRIZE,
  KR: DEFAULT_PRIZE,
  SM: DEFAULT_PRIZE,
  BR: "₹30,00,00,000 (₹30 Crore)",
  XN: "₹25,00,00,000 (₹25 Crore)",
  SB: "₹10,00,00,000 (₹10 Crore)",
  VB: "₹12,00,00,000 (₹12 Crore)",
  MB: "₹10,00,00,000 (₹10 Crore)",
  PB: "₹12,00,00,000 (₹12 Crore)",
};

interface TodayDraw {
  /** Lottery name from the data (English) or the postponement reason. */
  name: string;
  /** Draw code shown in brackets ("KR-779" or "KR"). */
  code: string;
  /** Lottery code for the translated name ("KR"). */
  lotteryCode: string;
  /** First prize as written ("₹1,00,00,000 (₹1 Crore)"); null = jackpot not known. */
  amount: string | null;
  isPostponed: boolean;
  /** False only on the first render, before today's draw is loaded: English then shows the bare amount, as before. */
  loaded: boolean;
}

const getTodayISTInfo = () => {
  const istParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    weekday: "long",
  }).formatToParts(new Date());

  const part = (type: Intl.DateTimeFormatPartTypes) => istParts.find((p) => p.type === type)?.value ?? "";
  return { isoDate: `${part("year")}-${part("month")}-${part("day")}`, weekday: part("weekday") };
};

const weeklyDrawFor = (weekday: string, loaded = true): TodayDraw => {
  const { name, code } =
    WEEKLY_LOTTERIES.find((l) => l.day.toLowerCase() === weekday.toLowerCase()) ?? WEEKLY_LOTTERIES[0];
  return { name, code, lotteryCode: code, amount: LOTTERY_PRIZES[code] ?? DEFAULT_PRIZE, isPostponed: false, loaded };
};

const PLATFORM_TABS: ReadonlyArray<{ id: Platform; os: DetectedOs; icon: ReactNode; label: ReactNode }> = [
  {
    id: "ios",
    os: "iOS",
    icon: <AppleIcon size={15} />,
    label: (
      <>
        <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
          iPhone /{" "}
        </Box>
        iOS
      </>
    ),
  },
  {
    id: "windows",
    os: "Windows",
    icon: <WindowsIcon size={14} />,
    label: (
      <>
        Windows
        <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
          {" "}
          PC
        </Box>
      </>
    ),
  },
  { id: "android", os: "Android", icon: <AndroidIcon size={14} color="#34D399" />, label: "Android" },
];

const IOS_STEPS: ReadonlyArray<{ rgb: string; color: string; title: AppPageKey; text: AppPageKey; icon: ReactNode }> = [
  {
    rgb: "56, 189, 248",
    color: "#38BDF8",
    title: "iosStep1Title",
    text: "iosStep1Text",
    icon: <IosShareIcon sx={{ fontSize: 16, color: "#38BDF8", flexShrink: 0 }} />,
  },
  {
    rgb: "129, 140, 248",
    color: "#818CF8",
    title: "iosStep2Title",
    text: "iosStep2Text",
    icon: <AddBoxOutlinedIcon sx={{ fontSize: 16, color: "#818CF8", flexShrink: 0 }} />,
  },
  {
    rgb: "52, 211, 153",
    color: "#34D399",
    title: "iosStep3Title",
    text: "iosStep3Text",
    icon: <CheckCircleIcon sx={{ fontSize: 16, color: "#34D399", flexShrink: 0 }} />,
  },
];

const IOS_PERKS: readonly AppPageKey[] = ["iosPerkSync", "iosPerkStorage", "iosPerkFullScreen"];

const WINDOWS_PERKS: readonly AppPageKey[] = ["winPerkWindow", "winPerkPin", "winPerkSync", "winPerkDisk"];

const WINDOWS_STEPS: ReadonlyArray<{ color: string; title: AppPageKey; text: AppPageKey }> = [
  { color: "#38BDF8", title: "winStep1Title", text: "winStep1Text" },
  { color: "#38BDF8", title: "winStep2Title", text: "winStep2Text" },
  { color: "#34D399", title: "winStep3Title", text: "winStep3Text" },
];

const APP_FEATURES: ReadonlyArray<{
  icon: ReactNode;
  title: AppPageKey;
  sub: AppPageKey;
  desc: AppPageKey;
  badge: AppPageKey;
}> = [
  {
    icon: <BoltIcon sx={{ fontSize: 26, color: "#38BDF8" }} />,
    title: "featLiveTitle",
    sub: "featLiveSub",
    desc: "featLiveDesc",
    badge: "featLiveBadge",
  },
  {
    icon: <QrCodeScannerIcon sx={{ fontSize: 26, color: "#818CF8" }} />,
    title: "featCheckerTitle",
    sub: "featCheckerSub",
    desc: "featCheckerDesc",
    badge: "featCheckerBadge",
  },
  {
    icon: <PictureAsPdfIcon sx={{ fontSize: 26, color: "#F472B6" }} />,
    title: "featPdfTitle",
    sub: "featPdfSub",
    desc: "featPdfDesc",
    badge: "featPdfBadge",
  },
  {
    icon: <NotificationsActiveIcon sx={{ fontSize: 26, color: "#34D399" }} />,
    title: "featAlertsTitle",
    sub: "featAlertsSub",
    desc: "featAlertsDesc",
    badge: "featAlertsBadge",
  },
  {
    icon: <HistoryEduIcon sx={{ fontSize: 26, color: "#A78BFA" }} />,
    title: "featHistoryTitle",
    sub: "featHistorySub",
    desc: "featHistoryDesc",
    badge: "featHistoryBadge",
  },
  {
    icon: <TranslateIcon sx={{ fontSize: 26, color: "#38BDF8" }} />,
    title: "featLanguageTitle",
    sub: "featLanguageSub",
    desc: "featLanguageDesc",
    badge: "featLanguageBadge",
  },
];

const platformTabSx = (active: boolean) => ({
  width: "100%",
  borderRadius: "100px",
  px: { xs: 0.5, sm: 1.5 },
  py: { xs: 0.7, sm: 0.95 },
  fontSize: { xs: "0.72rem", sm: "0.825rem", md: "0.9rem" },
  fontWeight: 800,
  textTransform: "none",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: { xs: 0.4, sm: 0.6 },
  // Labels are brand names (iPhone, iOS, Windows, Android), identical in every language.
  whiteSpace: "nowrap",
  transition: "all 0.25s ease",
  bgcolor: active ? "rgba(255, 255, 255, 0.16)" : "transparent",
  color: active ? "#FFFFFF" : "#94A3B8",
  border: active ? "1px solid rgba(255, 255, 255, 0.25)" : "1px solid transparent",
  boxShadow: active ? "0 4px 16px rgba(0, 0, 0, 0.3)" : "none",
  "&:hover": {
    bgcolor: active ? "rgba(255, 255, 255, 0.2)" : "rgba(255, 255, 255, 0.06)",
    color: "#FFFFFF",
  },
});

const glassPanelSx = {
  borderRadius: "28px",
  bgcolor: "rgba(255, 255, 255, 0.03)",
  backdropFilter: "blur(24px)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  boxShadow: "0 24px 60px rgba(0, 0, 0, 0.4)",
  transition: "all 0.3s ease",
} as const;

const softChipSx = {
  bgcolor: "rgba(255, 255, 255, 0.06)",
  color: "#E2E8F0",
  fontWeight: 700,
  fontSize: "0.75rem",
} as const;

const videoButtonSx = { color: "#FFFFFF", p: 0.6, "&:hover": { bgcolor: "rgba(255, 255, 255, 0.2)" } } as const;

const detectedDot = (
  <Box
    sx={{
      width: 5,
      height: 5,
      borderRadius: "50%",
      bgcolor: "#38BDF8",
      boxShadow: "0 0 6px #38BDF8",
      flexShrink: 0,
    }}
  />
);

export default function KeralaLotteryAppPage() {
  const locale = useLocale();
  const t = useT("appPage");
  const tc = useT("common");
  const isEnglish = locale === DEFAULT_LOCALE;
  /** Tight display letter-spacing only for Latin text; it squeezes joined Indic glyphs. */
  const tight = (value: string) => (isEnglish ? value : "normal");

  const detectedOs = useDetectedOs();
  const isDirectInstallReady = usePwaPromptReady();
  const [chosenTab, setChosenTab] = useState<Platform | null>(null);
  const platformTab = chosenTab ?? OS_DEFAULT_TAB[detectedOs];
  const [installNotice, setInstallNotice] = useState<InstallNotice | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<string | false>("faq_ios");

  // Video Player state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  const [todayDraw, setTodayDraw] = useState<TodayDraw>(() => weeklyDrawFor(getTodayISTInfo().weekday, false));

  // Fetch today's lottery draw for preview badge
  useEffect(() => {
    const loadTodayDraw = async () => {
      const { isoDate, weekday } = getTodayISTInfo();

      try {
        // Cached server data via /api/draws (no direct Supabase queries from the browser).
        const [postponedList, lotteries, todaysDraws] = await Promise.all([
          fetchPostponedFromApi(isoDate),
          fetchLotteriesFromApi(),
          fetchDrawsForDateFromApi(isoDate),
        ]);

        const [postponed] = postponedList;
        if (postponed) {
          setTodayDraw({
            name: postponed.reason ?? "",
            code: "",
            lotteryCode: "",
            amount: null,
            isPostponed: true,
            loaded: true,
          });
          return;
        }

        const bumperDraw = lotteries.find(({ is_bumper, draw_date }) => is_bumper && draw_date === isoDate);
        if (bumperDraw) {
          setTodayDraw({
            name: bumperDraw.name,
            code: bumperDraw.code,
            lotteryCode: bumperDraw.code,
            amount: bumperDraw.jackpot || LOTTERY_PRIZES[bumperDraw.code] || null,
            isPostponed: false,
            loaded: true,
          });
          return;
        }

        const drawResult = todaysDraws.find(({ draw_name }) => Boolean(draw_name));
        if (drawResult) {
          const lotteryCode = drawResult.lottery_code || drawResult.draw_code?.split("-")[0] || "BT";
          setTodayDraw({
            name: drawResult.draw_name,
            code: drawResult.draw_code || lotteryCode,
            lotteryCode,
            amount: LOTTERY_PRIZES[lotteryCode] ?? DEFAULT_PRIZE,
            isPostponed: false,
            loaded: true,
          });
          return;
        }

        const regular = lotteries.find(({ day }) => day?.toLowerCase() === weekday.toLowerCase());
        if (regular) {
          setTodayDraw({
            name: regular.name,
            code: regular.code,
            lotteryCode: regular.code,
            amount: regular.jackpot || LOTTERY_PRIZES[regular.code] || DEFAULT_PRIZE,
            isPostponed: false,
            loaded: true,
          });
          return;
        }

        setTodayDraw(weeklyDrawFor(weekday));
      } catch (err: unknown) {
        console.error("Error loading today's draw preview:", err instanceof Error ? err.message : String(err));
      }
    };

    loadTodayDraw();
  }, []);

  // Direct Windows/Desktop PWA Install Trigger
  const handleDirectWindowsInstall = async () => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      deferredPwaPrompt?: {
        prompt: () => Promise<void>;
        userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
      };
    };

    if (win.deferredPwaPrompt) {
      try {
        await win.deferredPwaPrompt.prompt();
        const choice = await win.deferredPwaPrompt.userChoice;
        if (choice.outcome === "accepted") {
          // Clear the used prompt first: the re-render below then reads "not ready".
          win.deferredPwaPrompt = undefined;
          setInstallNotice("winInstalled");
        }
      } catch (err: unknown) {
        console.warn("PWA prompt error:", err instanceof Error ? err.message : String(err));
        setInstallNotice("winLookForIcon");
      }
    } else {
      // If browser hasn't fired prompt, point the user to the browser's own install control
      setInstallNotice("winLookForIcon");
      setTimeout(() => setInstallNotice(null), 6000);
    }
  };

  const handleOpenPlayStore = () => {
    window.open(PLAY_STORE_URL, "_blank", "noopener,noreferrer");
  };

  const playVideo = async (video: HTMLVideoElement) => {
    try {
      await video.play();
      setIsPlaying(true);
    } catch (err: unknown) {
      console.warn("Install video could not play:", err instanceof Error ? err.message : String(err));
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      playVideo(video);
    }
  };

  const restartVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    playVideo(video);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  /** "₹1 Crore" → "₹1 കോടി" (numbers stay as written). */
  const localizeCrore = (amount: string) => amount.replace(/\bCrore\b/g, tc("crore"));

  const drawName = todayDraw.isPostponed
    ? todayDraw.name || tc("noDrawToday")
    : isEnglish
      ? todayDraw.name
      : getLotteryName(locale, todayDraw.lotteryCode, todayDraw.name);
  const drawCode = todayDraw.isPostponed ? t("postponedCode") : todayDraw.code;
  const prizeAmount = localizeCrore(todayDraw.amount ?? tc("jackpot"));
  const drawPrize = todayDraw.isPostponed
    ? t("drawPostponedCancelled")
    : isEnglish && !todayDraw.loaded
      ? prizeAmount
      : t("firstPrizeAmount", { amount: prizeAmount });
  const detectedLabel = detectedOs === "Desktop" ? t("osDesktop") : detectedOs;

  return (
    <Box
      sx={{
        bgcolor: "#090D16",
        color: "#F1F5F9",
        minHeight: "100vh",
        pb: 10,
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Background Ambient Glows */}
      <Box
        sx={{
          position: "fixed",
          top: "-15%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "900px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(14, 116, 144, 0.18) 0%, rgba(99, 102, 241, 0.1) 40%, rgba(9, 13, 22, 0) 75%)",
          filter: "blur(70px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "fixed",
          bottom: "10%",
          right: "-10%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, rgba(9, 13, 22, 0) 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Top Breadcrumb Navigation */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
          bgcolor: "rgba(15, 23, 42, 0.4)",
          backdropFilter: "blur(12px)",
          py: 1.5,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}>
            <Button
              component={Link}
              href="/"
              startIcon={<ArrowBackIcon sx={{ fontSize: 18 }} />}
              size="small"
              sx={{
                color: "#94A3B8",
                fontWeight: 700,
                textTransform: "none",
                fontSize: "0.85rem",
                "&:hover": { color: "#FFFFFF", bgcolor: "rgba(255, 255, 255, 0.06)" },
              }}
            >
              {t("backToResults")}
            </Button>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip
                icon={<DevicesIcon sx={{ "&&": { color: "#38BDF8", fontSize: 15 } }} />}
                label={t("detectedOs", { os: detectedLabel })}
                size="small"
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.06)",
                  color: "#E2E8F0",
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Header */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, pt: { xs: 4, sm: 6 }, pb: 4 }}>
        <Box sx={{ textAlign: "center", maxWidth: 780, mx: "auto", mb: 4 }}>
          {/* Top Pill Badges */}
          <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
            <Chip
              label={t("chipUnofficial")}
              size="small"
              sx={{
                bgcolor: "rgba(251, 191, 36, 0.1)",
                color: "#FDE68A",
                fontWeight: 800,
                fontSize: "0.75rem",
                border: "1px solid rgba(251, 191, 36, 0.25)",
              }}
            />
            <Chip
              label={t("chipFreeNoLogin")}
              size="small"
              sx={{ ...softChipSx, border: "1px solid rgba(255, 255, 255, 0.1)" }}
            />
            <Chip
              icon={<ShieldOutlinedIcon sx={{ "&&": { color: "#34D399", fontSize: 14 } }} />}
              label={t("chipStorage")}
              size="small"
              sx={{
                bgcolor: "rgba(52, 211, 153, 0.1)",
                color: "#A7F3D0",
                fontWeight: 700,
                fontSize: "0.75rem",
                border: "1px solid rgba(52, 211, 153, 0.2)",
              }}
            />
          </Box>

          {/* Main Title */}
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 900,
              fontSize: isEnglish
                ? { xs: "2rem", sm: "2.8rem", md: "3.4rem" }
                : { xs: "1.65rem", sm: "2.3rem", md: "2.8rem" },
              lineHeight: 1.15,
              letterSpacing: tight("-0.03em"),
              color: "#FFFFFF",
              mb: 1.5,
            }}
          >
            {t("heroTitleLead")} <br />
            <Box
              component="span"
              sx={{
                background: "linear-gradient(135deg, #38BDF8 0%, #818CF8 50%, #C084FC 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t("heroTitleHighlight")}
            </Box>
            {t("heroTitleTail")}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#94A3B8",
              fontSize: { xs: "0.95rem", sm: "1.1rem" },
              lineHeight: 1.6,
              maxWidth: 620,
              mx: "auto",
              mb: 2,
            }}
          >
            {t("heroSubtitle")}
          </Typography>

          {/* Today's Draw Status Glass Strip */}
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              columnGap: 1.5,
              rowGap: 0.25,
              maxWidth: "100%",
              px: 2.5,
              py: 1,
              borderRadius: { xs: "20px", sm: "100px" },
              bgcolor: "rgba(255, 255, 255, 0.04)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.25)",
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                flexShrink: 0,
                borderRadius: "50%",
                bgcolor: todayDraw.isPostponed ? "#FBBF24" : "#34D399",
                boxShadow: todayDraw.isPostponed ? "0 0 10px #FBBF24" : "0 0 10px #34D399",
              }}
            />
            <Typography variant="body2" sx={{ fontSize: "0.85rem", color: "#E2E8F0", fontWeight: 700 }}>
              {t("todaysDraw")} <strong style={{ color: "#38BDF8" }}>{drawName}</strong> {drawCode ? `(${drawCode})` : ""}
            </Typography>
            <Typography variant="caption" sx={{ color: "#94A3B8", fontSize: "0.8rem", display: { xs: "none", sm: "inline" } }}>
              • {drawPrize}
            </Typography>
          </Box>
        </Box>

        {/* Platform Selector Tabs (iOS Glass Pill Style) */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 4, px: { xs: 1, sm: 2 } }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              width: "100%",
              maxWidth: { xs: 380, sm: 480, md: 520 },
              p: { xs: "3px", sm: "5px" },
              borderRadius: "100px",
              bgcolor: "rgba(15, 23, 42, 0.75)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
              gap: { xs: "2px", sm: "6px" },
            }}
          >
            {PLATFORM_TABS.map(({ id, os, icon, label }) => (
              <Button
                key={id}
                onClick={() => setChosenTab(id)}
                aria-pressed={platformTab === id}
                sx={platformTabSx(platformTab === id)}
              >
                {icon}
                <span>{label}</span>
                {detectedOs === os && detectedDot}
              </Button>
            ))}
          </Box>
        </Box>

        {/* ============================================================ */}
        {/* PLATFORM 1: iOS TAB (With Video & Short Step-by-Step Guide)   */}
        {/* ============================================================ */}
        {platformTab === "ios" && (
          <Box sx={{ ...glassPanelSx, p: { xs: 2.5, sm: 4, md: 5 } }}>
            <Grid container spacing={4} sx={{ alignItems: "center" }}>
              {/* Left Column: Short Step Guide & Benefits */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1, mb: 1 }}>
                    <Chip
                      icon={<AppleIcon size={14} />}
                      label={t("iosChipSetup")}
                      size="small"
                      sx={{
                        bgcolor: "rgba(56, 189, 248, 0.12)",
                        color: "#38BDF8",
                        fontWeight: 800,
                        fontSize: "0.75rem",
                        border: "1px solid rgba(56, 189, 248, 0.25)",
                      }}
                    />
                    <Chip label={t("iosChipTime")} size="small" sx={softChipSx} />
                  </Box>

                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 900,
                      color: "#FFFFFF",
                      fontSize: { xs: "1.5rem", sm: "2rem" },
                      letterSpacing: tight("-0.02em"),
                      mb: 1,
                    }}
                  >
                    {t("iosTitle")}
                  </Typography>

                  <Typography variant="body2" sx={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.6 }}>
                    {renderRich(t("iosIntro"))}
                  </Typography>
                </Box>

                {/* 3 Step Cards (iOS Glass Style) */}
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 3.5 }}>
                  {IOS_STEPS.map(({ rgb, color, title, text, icon }, index) => (
                    <Box
                      key={title}
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 2,
                        p: 2,
                        borderRadius: "18px",
                        bgcolor: "rgba(255, 255, 255, 0.04)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          bgcolor: "rgba(255, 255, 255, 0.07)",
                          borderColor: `rgba(${rgb}, 0.4)`,
                          transform: "translateX(3px)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: "12px",
                          bgcolor: `rgba(${rgb}, 0.15)`,
                          border: `1px solid rgba(${rgb}, 0.3)`,
                          color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 900,
                          fontSize: "1rem",
                          flexShrink: 0,
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.25 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#FFFFFF", fontSize: "0.95rem" }}>
                            {t(title)}
                          </Typography>
                          {icon}
                        </Box>
                        <Typography variant="body2" sx={{ color: "#94A3B8", fontSize: "0.85rem", lineHeight: 1.5 }}>
                          {renderRich(t(text))}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>

                {/* Key iOS Highlights Chips */}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2 }}>
                  {IOS_PERKS.map((perk) => (
                    <Chip
                      key={perk}
                      icon={<CheckCircleIcon sx={{ "&&": { color: "#38BDF8", fontSize: 15 } }} />}
                      label={t(perk)}
                      size="small"
                      sx={{ bgcolor: "rgba(255, 255, 255, 0.05)", color: "#E2E8F0", fontWeight: 700 }}
                    />
                  ))}
                </Box>
              </Grid>

              {/* Right Column: Sleek iPhone Frame Video Player */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
                  {/* iPhone Bezel Mockup Frame */}
                  <Box
                    sx={{
                      width: { xs: 260, sm: 290 },
                      maxWidth: "100%",
                      borderRadius: "44px",
                      p: "10px",
                      bgcolor: "#1E293B",
                      border: "3px solid rgba(255, 255, 255, 0.18)",
                      boxShadow: "0 25px 60px -10px rgba(0, 0, 0, 0.7), 0 0 40px rgba(56, 189, 248, 0.15)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {/* Top Notch / Dynamic Island */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: 18,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 80,
                        height: 18,
                        borderRadius: "14px",
                        bgcolor: "#000000",
                        zIndex: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 1,
                      }}
                    >
                      <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#1E293B" }} />
                    </Box>

                    {/* Video Player Box */}
                    <Box
                      sx={{
                        borderRadius: "36px",
                        overflow: "hidden",
                        position: "relative",
                        bgcolor: "#000000",
                        aspectRatio: "9/19.5",
                        width: "100%",
                      }}
                    >
                      <video
                        ref={videoRef}
                        src="/ios-install-steps.mp4"
                        aria-label={t("videoLabel")}
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />

                      {/* Video Quick Controls Overlay */}
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: 12,
                          left: "50%",
                          transform: "translateX(-50%)",
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          p: 0.6,
                          borderRadius: "100px",
                          bgcolor: "rgba(15, 23, 42, 0.75)",
                          backdropFilter: "blur(12px)",
                          border: "1px solid rgba(255, 255, 255, 0.2)",
                          zIndex: 5,
                        }}
                      >
                        <Tooltip title={isPlaying ? t("videoPause") : t("videoPlay")}>
                          <IconButton size="small" onClick={togglePlay} sx={videoButtonSx}>
                            {isPlaying ? <PauseIcon sx={{ fontSize: 16 }} /> : <PlayArrowIcon sx={{ fontSize: 16 }} />}
                          </IconButton>
                        </Tooltip>

                        <Tooltip title={t("videoReplay")}>
                          <IconButton size="small" onClick={restartVideo} sx={videoButtonSx}>
                            <ReplayIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title={isMuted ? t("videoUnmute") : t("videoMute")}>
                          <IconButton size="small" onClick={toggleMute} sx={videoButtonSx}>
                            {isMuted ? <VolumeOffIcon sx={{ fontSize: 16 }} /> : <VolumeUpIcon sx={{ fontSize: 16 }} />}
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>
                  </Box>

                  <Typography
                    variant="caption"
                    sx={{
                      color: "#64748B",
                      mt: 1.5,
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      fontSize: "0.72rem",
                      textAlign: "center",
                    }}
                  >
                    {t("videoCaption")}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* ============================================================ */}
        {/* PLATFORM 2: WINDOWS PC TAB (Direct 1-Click Install Button)   */}
        {/* ============================================================ */}
        {platformTab === "windows" && (
          <Box sx={{ ...glassPanelSx, p: { xs: 3, sm: 5 } }}>
            <Grid container spacing={4} sx={{ alignItems: "center" }}>
              {/* Left Column: Direct Install Actions */}
              <Grid size={{ xs: 12, md: 7 }}>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1, mb: 1.5 }}>
                    <Chip
                      icon={<WindowsIcon size={14} />}
                      label={t("winChip")}
                      size="small"
                      sx={{
                        bgcolor: "rgba(0, 164, 239, 0.12)",
                        color: "#38BDF8",
                        fontWeight: 800,
                        fontSize: "0.75rem",
                        border: "1px solid rgba(0, 164, 239, 0.25)",
                      }}
                    />
                    <Chip
                      label={isDirectInstallReady ? t("winReady") : "Chrome / Edge PWA"}
                      size="small"
                      sx={{
                        bgcolor: isDirectInstallReady ? "rgba(52, 211, 153, 0.15)" : "rgba(255, 255, 255, 0.06)",
                        color: isDirectInstallReady ? "#A7F3D0" : "#CBD5E1",
                        fontWeight: 700,
                        fontSize: "0.75rem",
                        border: isDirectInstallReady ? "1px solid rgba(52, 211, 153, 0.3)" : "none",
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 900,
                      color: "#FFFFFF",
                      fontSize: { xs: "1.6rem", sm: "2.2rem" },
                      letterSpacing: tight("-0.02em"),
                      mb: 1,
                    }}
                  >
                    {t("winTitle")}
                  </Typography>

                  <Typography variant="body1" sx={{ color: "#94A3B8", fontSize: "0.98rem", lineHeight: 1.65, mb: 3 }}>
                    {t("winIntro")}
                  </Typography>

                  {/* Primary 1-Click Install Button */}
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", mb: 3 }}>
                    <Button
                      onClick={handleDirectWindowsInstall}
                      variant="contained"
                      sx={{
                        py: 1.6,
                        px: 3.5,
                        maxWidth: "100%",
                        borderRadius: "16px",
                        fontWeight: 900,
                        fontSize: "1.05rem",
                        textTransform: "none",
                        textAlign: "left",
                        background: "linear-gradient(135deg, #0078D7 0%, #005A9E 100%)",
                        color: "#FFFFFF",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1.5,
                        boxShadow: "0 12px 28px rgba(0, 120, 215, 0.35)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        transition: "all 0.25s ease",
                        "&:hover": {
                          background: "linear-gradient(135deg, #0086F0 0%, #0066B3 100%)",
                          transform: "translateY(-2px)",
                          boxShadow: "0 16px 36px rgba(0, 120, 215, 0.45)",
                        },
                      }}
                    >
                      <Box component="span" sx={{ display: "inline-flex", flexShrink: 0 }}>
                        <WindowsIcon size={22} />
                      </Box>
                      <span>{t("winInstallButton")}</span>
                    </Button>
                  </Box>

                  {/* Success or Helper Feedback */}
                  {installNotice && (
                    <Box
                      role="status"
                      sx={{
                        p: 1.5,
                        borderRadius: "12px",
                        bgcolor: "rgba(56, 189, 248, 0.12)",
                        border: "1px solid rgba(56, 189, 248, 0.3)",
                        color: "#E0F2FE",
                        fontSize: "0.875rem",
                        fontWeight: 700,
                        mb: 3,
                      }}
                    >
                      💡 {t(installNotice)}
                    </Box>
                  )}

                  {/* Quick Feature Checklist */}
                  <Grid container spacing={1.5}>
                    {WINDOWS_PERKS.map((perk) => (
                      <Grid key={perk} size={{ xs: 12, sm: 6 }}>
                        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                          <CheckCircleIcon sx={{ color: "#38BDF8", fontSize: 18, flexShrink: 0, mt: "1px" }} />
                          <Typography variant="body2" sx={{ color: "#E2E8F0", fontSize: "0.85rem", fontWeight: 700 }}>
                            {t(perk)}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Grid>

              {/* Right Column: 3-Step Visual Card for Manual Browser Install */}
              <Grid size={{ xs: 12, md: 5 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: "22px",
                    bgcolor: "rgba(15, 23, 42, 0.6)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    boxShadow: "0 16px 36px rgba(0, 0, 0, 0.3)",
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 900,
                      color: "#FFFFFF",
                      mb: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <DesktopWindowsIcon sx={{ color: "#38BDF8", fontSize: 20, flexShrink: 0 }} />
                    {t("winStepsTitle")}
                  </Typography>

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {WINDOWS_STEPS.map(({ color, title, text }, index) => (
                      <Box key={title} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                        <Box
                          sx={{
                            width: 28,
                            height: 28,
                            borderRadius: "8px",
                            bgcolor: "rgba(255, 255, 255, 0.08)",
                            color,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 900,
                            fontSize: "0.8rem",
                            flexShrink: 0,
                          }}
                        >
                          {index + 1}
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="body2" sx={{ fontWeight: 800, color: "#FFFFFF", fontSize: "0.875rem" }}>
                            {t(title)}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "#94A3B8", display: "block", lineHeight: 1.4 }}>
                            {renderRich(t(text))}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* ============================================================ */}
        {/* PLATFORM 3: ANDROID TAB (Google Play Store Direct Link)      */}
        {/* ============================================================ */}
        {platformTab === "android" && (
          <Box sx={{ ...glassPanelSx, p: { xs: 3, sm: 5 } }}>
            <Grid container spacing={4} sx={{ alignItems: "center" }}>
              {/* Left Column: Play Store Action */}
              <Grid size={{ xs: 12, md: 7 }}>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1, mb: 1.5 }}>
                    <Chip
                      icon={<AndroidIcon size={14} color="#34D399" />}
                      label={t("androidChip")}
                      size="small"
                      sx={{
                        bgcolor: "rgba(52, 211, 153, 0.12)",
                        color: "#A7F3D0",
                        fontWeight: 800,
                        fontSize: "0.75rem",
                        border: "1px solid rgba(52, 211, 153, 0.25)",
                      }}
                    />
                    <Chip label={t("androidVerified")} size="small" sx={softChipSx} />
                  </Box>

                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 900,
                      color: "#FFFFFF",
                      fontSize: { xs: "1.6rem", sm: "2.2rem" },
                      letterSpacing: tight("-0.02em"),
                      mb: 1,
                    }}
                  >
                    {t("androidTitle")}
                  </Typography>

                  <Typography variant="body1" sx={{ color: "#94A3B8", fontSize: "0.98rem", lineHeight: 1.65, mb: 3 }}>
                    {t("androidIntro")}
                  </Typography>

                  {/* Google Play Store Direct Button */}
                  <Button
                    onClick={handleOpenPlayStore}
                    variant="contained"
                    sx={{
                      bgcolor: "#000000",
                      color: "#FFFFFF",
                      py: 1.6,
                      px: 3.5,
                      borderRadius: "16px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 2,
                      textTransform: "none",
                      boxShadow: "0 12px 30px rgba(0, 0, 0, 0.5)",
                      border: "1px solid rgba(255, 255, 255, 0.25)",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        bgcolor: "#111827",
                        transform: "translateY(-2px)",
                        borderColor: "#38BDF8",
                        boxShadow: "0 16px 36px rgba(56, 189, 248, 0.3)",
                      },
                    }}
                  >
                    <GooglePlayIcon size={32} />
                    <Box sx={{ textAlign: "left" }}>
                      <Typography
                        variant="caption"
                        sx={{
                          display: "block",
                          color: "#94A3B8",
                          fontSize: "0.68rem",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          fontWeight: 700,
                          lineHeight: 1,
                        }}
                      >
                        {t("getItOn")}
                      </Typography>
                      <Typography
                        variant="h6"
                        sx={{
                          color: "#FFFFFF",
                          fontWeight: 900,
                          fontSize: "1.15rem",
                          lineHeight: 1.2,
                          mt: 0.25,
                        }}
                      >
                        Google Play Store
                      </Typography>
                    </Box>
                  </Button>
                </Box>
              </Grid>

              {/* Right Column: App Card Preview */}
              <Grid size={{ xs: 12, md: 5 }}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: "22px",
                    bgcolor: "rgba(15, 23, 42, 0.6)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    boxShadow: "0 16px 36px rgba(0, 0, 0, 0.3)",
                    textAlign: "center",
                  }}
                >
                  <Box
                    component="img"
                    src="/logo-round-192.png"
                    alt={t("appIconAlt")}
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: "20px",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
                      border: "2px solid rgba(255, 255, 255, 0.2)",
                      mb: 1.5,
                    }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: 900, color: "#FFFFFF", mb: 0.25 }}>
                    Kerala Lottery Results Today
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#94A3B8", display: "block", mb: 2 }}>
                    {t("appVersionLine")}
                  </Typography>

                  <Button
                    onClick={handleOpenPlayStore}
                    fullWidth
                    variant="contained"
                    sx={{
                      bgcolor: "rgba(255, 255, 255, 0.12)",
                      color: "#FFFFFF",
                      fontWeight: 800,
                      py: 1,
                      borderRadius: "12px",
                      textTransform: "none",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      "&:hover": { bgcolor: "rgba(255, 255, 255, 0.2)" },
                    }}
                  >
                    {t("openInPlayStore")}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </Container>

      {/* App Key Features Showcase (Frosted Glass Grid) */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, mt: 6 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Chip
            label={t("featuresChip")}
            size="small"
            sx={{
              bgcolor: "rgba(56, 189, 248, 0.1)",
              color: "#38BDF8",
              fontWeight: 800,
              fontSize: "0.75rem",
              letterSpacing: "0.06em",
              border: "1px solid rgba(56, 189, 248, 0.25)",
              mb: 1.5,
            }}
          />
          <Typography
            variant="h3"
            component="h2"
            sx={{
              fontWeight: 900,
              color: "#FFFFFF",
              fontSize: { xs: "1.6rem", sm: "2.2rem" },
              letterSpacing: tight("-0.02em"),
            }}
          >
            {t("featuresTitle")}
          </Typography>
        </Box>

        <Grid container spacing={2.5}>
          {APP_FEATURES.map(({ icon, title, sub, desc, badge }) => {
            const subtitle = t(sub);
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={title}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: "22px",
                    bgcolor: "rgba(255, 255, 255, 0.03)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.25s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      bgcolor: "rgba(255, 255, 255, 0.06)",
                      borderColor: "rgba(56, 189, 248, 0.35)",
                      boxShadow: "0 16px 36px rgba(0, 0, 0, 0.35)",
                    },
                  }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, mb: 2 }}>
                    <Box
                      sx={{
                        p: 1.25,
                        borderRadius: "14px",
                        bgcolor: "rgba(255, 255, 255, 0.06)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        display: "inline-flex",
                        flexShrink: 0,
                      }}
                    >
                      {icon}
                    </Box>
                    <Chip
                      label={t(badge)}
                      size="small"
                      sx={{ bgcolor: "rgba(255, 255, 255, 0.06)", color: "#94A3B8", fontWeight: 700, fontSize: "0.7rem" }}
                    />
                  </Box>

                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{ fontWeight: 800, color: "#FFFFFF", fontSize: "1.05rem", mb: subtitle ? 0.5 : 1 }}
                  >
                    {t(title)}
                  </Typography>

                  {subtitle && (
                    <Typography variant="caption" sx={{ color: "#38BDF8", fontWeight: 700, fontSize: "0.8rem", mb: 1, display: "block" }}>
                      {subtitle}
                    </Typography>
                  )}

                  <Typography variant="body2" sx={{ color: "#94A3B8", lineHeight: 1.6, fontSize: "0.875rem", flex: 1 }}>
                    {t(desc)}
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>

      {/* Frequently Asked Questions (Frosted Glass Accordions) */}
      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1, mt: 8 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Chip
            label={t("faqChip")}
            size="small"
            sx={{
              bgcolor: "rgba(255, 255, 255, 0.06)",
              color: "#94A3B8",
              fontWeight: 800,
              fontSize: "0.75rem",
              mb: 1.5,
            }}
          />
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 900,
              color: "#FFFFFF",
              fontSize: { xs: "1.4rem", sm: "1.8rem" },
              letterSpacing: tight("-0.02em"),
            }}
          >
            {t("faqTitle")}
          </Typography>
        </Box>

        {APP_FAQS.map(({ id, question, sub, answer }) => {
          const subtitle = t(sub);
          return (
            <Accordion
              key={id}
              expanded={expandedFaq === id}
              onChange={(_e, isExpanded) => setExpandedFaq(isExpanded ? id : false)}
              sx={{
                mb: 1.5,
                borderRadius: "18px !important",
                bgcolor: "rgba(255, 255, 255, 0.03)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: "none",
                color: "#F1F5F9",
                "&:before": { display: "none" },
                "&.Mui-expanded": {
                  bgcolor: "rgba(255, 255, 255, 0.05)",
                  borderColor: "rgba(56, 189, 248, 0.35)",
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "#94A3B8" }} />}
                sx={{
                  py: 1,
                  px: 2.5,
                  "& .MuiAccordionSummary-content": { my: 1, minWidth: 0 },
                }}
              >
                <Box>
                  <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 800, color: "#FFFFFF", fontSize: "0.95rem" }}>
                    {t(question)}
                  </Typography>
                  {subtitle && (
                    <Typography variant="caption" sx={{ color: "#38BDF8", fontWeight: 700, fontSize: "0.8rem", display: "block", mt: 0.25 }}>
                      {subtitle}
                    </Typography>
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 2.5, pb: 2.5, pt: 0 }}>
                <Typography variant="body2" sx={{ color: "#94A3B8", lineHeight: 1.65, fontSize: "0.9rem" }}>
                  {t(answer, { button: t("winInstallButton") })}
                </Typography>
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Container>
    </Box>
  );
}
