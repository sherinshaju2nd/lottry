"use client";

import { Fragment, memo, useMemo, useSyncExternalStore } from "react";
import { DisplayAd } from "@/components/ads/Ads";
import { renderRich } from "@/components/i18n/RichText";
import Link from "@/components/i18n/LocaleLink";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HelpIcon from "@mui/icons-material/Help";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PlaceIcon from "@mui/icons-material/Place";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import MilitaryTechIcon from "@mui/icons-material/MilitaryTech";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SecurityIcon from "@mui/icons-material/Security";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import GavelIcon from "@mui/icons-material/Gavel";
import HomeLatestArticles from "@/components/articles/HomeLatestArticles";
import WeeklyScheduleTable from "@/components/WeeklyScheduleTable";
import type { LotteryItem } from "@/app/[lang]/HomeLiveClient";
import type { ValueStore } from "@/lib/valueStore";
import { getLotteryUrl } from "@/lib/drawShared";
import { getWeeklyScheduleEntries } from "@/lib/homeInitialData";
import { MIN_TAP_SIZE } from "@/lib/responsiveSx";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatIsoDate, localizeAmountUnits } from "@/lib/i18n/format";
import { localizedUrl } from "@/lib/i18n/paths";

/** Bumper calendar: the in-feed ad row goes before this card (after the first desktop row of 3). */
const BUMPER_AD_BEFORE_INDEX = 3;

/** Presentation only (emoji/colours) per bumper code — schedule data comes from the DB. */
/* Each colour is readable (4.5:1 or more) as small text on its background. */
const BUMPER_CARD_STYLE: Record<string, { emoji: string; color: string; bg: string }> = {
  XN: { emoji: "🎄", color: "#B91C1C", bg: "#FEF2F2" },
  SB: { emoji: "☀️", color: "#B45309", bg: "#FFFBEB" },
  VB: { emoji: "🌸", color: "#7C3AED", bg: "#F5F3FF" },
  MB: { emoji: "🌧️", color: "#0369A1", bg: "#F0F9FF" },
  TH: { emoji: "🌼", color: "#047857", bg: "#ECFDF5" },
  PB: { emoji: "🪔", color: "#C2410C", bg: "#FFF7ED" },
};
const DEFAULT_BUMPER_CARD_STYLE = { emoji: "🎟️", color: "#0B3C5D", bg: "#EFF6FF" };

interface HomeInfoSectionProps {
  /** Seasonal bumpers with their announced draw dates. */
  bumperStore: ValueStore<LotteryItem[]>;
  /** Today in IST (YYYY-MM-DD). */
  todayISTDate: string;
}

/**
 * Homepage information below the results: quick facts, schedule, prizes, bumpers, claims and FAQ.
 * Memoised: live results, status and countdown updates re-render HomeLiveClient many times, and
 * redrawing this long, unchanging part each time blocked taps on phones.
 */
const HomeInfoSection = memo(({ bumperStore, todayISTDate }: HomeInfoSectionProps) => {
  const bumperLotteries = useSyncExternalStore(bumperStore.subscribe, bumperStore.get, bumperStore.getInitial);
  const locale = useLocale();
  const t = useT("home");
  const tc = useT("common");

  /** First word of the bumper season ("February 2027"). */
  const seasonMonth = (season: string): string => {
    const word = season.split(/[\s(]/)[0] ?? "";
    if (!word) return t("bumperAnnual");
    return word;
  };

  // Seasonal bumper calendar — names, jackpots and announced draw dates come from
  // the lotteries table (bumperLotteries); only presentation is keyed by code.
  const bumperCalendar = bumperLotteries.map((b) => {
    const style = BUMPER_CARD_STYLE[b.code] ?? DEFAULT_BUMPER_CARD_STYLE;
    const announcedDate =
      b.draw_date && b.draw_date >= todayISTDate ? b.draw_date : null;
    return {
      ...style,
      code: b.code,
      name: b.name ?? b.code,
      jackpot: localizeAmountUnits(locale, b.jackpot, { crore: tc("crore"), lakh: tc("lakh") }),
      month: seasonMonth(b.draw_season ?? b.day ?? ""),
      announcedDate,
      announcedLabel: announcedDate ? formatIsoDate(locale, announcedDate, { day: "numeric", month: "short" }) : "",
      href: announcedDate
        ? getLotteryUrl(b.code, announcedDate)
        : getLotteryUrl(b.code),
    };
  });
  const homeUrl = `${localizedUrl(locale, "/")}${"/"}`;
  const weeklySchedule = useMemo(() => getWeeklyScheduleEntries(locale), [locale]);
  const rosterList = useMemo(
    () =>
      // English keeps the serial comma the original page used.
      new Intl.ListFormat("en-US", { type: "conjunction" }).format(
        weeklySchedule.map(({ weekday, name }) => `${weekday}: ${name}`),
      ),
    [weeklySchedule],
  );
  const istTime = (time: string): string => `${t("timePm", { time })} IST`;

  const quickFacts = [
    { icon: <AccessTimeIcon sx={{ color: "#0284C7", fontSize: 22 }} />, iconBg: "#E0F2FE", label: t("factDrawLabel"), value: t("factDrawValue"), desc: t("factDrawDesc") },
    { icon: <PictureAsPdfIcon sx={{ color: "#DC2626", fontSize: 22 }} />, iconBg: "#FEE2E2", label: t("summaryPdfTerm"), value: t("factPdfValue"), desc: t("factPdfDesc") },
    { icon: <PlaceIcon sx={{ color: "#059669", fontSize: 22 }} />, iconBg: "#D1FAE5", label: t("factVenueLabel"), value: t("factVenueValue"), desc: t("factVenueDesc") },
    { icon: <AccountBalanceIcon sx={{ color: "#2563EB", fontSize: 22 }} />, iconBg: "#DBEAFE", label: t("factAuthorityLabel"), value: t("factAuthorityValue"), desc: t("factAuthorityDesc") },
    { icon: <EmojiEventsIcon sx={{ color: "#D97706", fontSize: 22 }} />, iconBg: "#FEF3C7", label: t("factSchemesLabel"), value: t("factSchemesValue"), desc: t("factSchemesDesc") },
    { icon: <ConfirmationNumberIcon sx={{ color: "#7C3AED", fontSize: 22 }} />, iconBg: "#EDE9FE", label: t("factPriceLabel"), value: t("factPriceValue"), desc: t("factPriceDesc") },
  ];

  const prizeCards = [
    {
      key: "first",
      icon: <MilitaryTechIcon sx={{ fontSize: 24 }} />,
      iconBg: "#F59E0B",
      background: "linear-gradient(135deg, #FFFDF5 0%, #FEF9C3 100%)",
      border: "#FDE68A",
      shadow: "rgba(217, 119, 6, 0.08)",
      titleColor: "#92400E",
      subColor: "#B45309",
      textColor: "#78350F",
      exampleBorder: "#FCD34D",
      chipBg: "#FEF3C7",
      title: t("firstTitle"),
      sub: t("firstSub"),
      desc: t("firstDesc"),
      example: t("example", { ticket: "BT 123456" }),
      chip: "₹1,00,00,000",
    },
    {
      key: "consolation",
      icon: <EmojiEventsIcon sx={{ fontSize: 24 }} />,
      iconBg: "#2563EB",
      background: "linear-gradient(135deg, #F8FAFF 0%, #EFF6FF 100%)",
      border: "#BFDBFE",
      shadow: "rgba(37, 99, 235, 0.08)",
      titleColor: "#1E40AF",
      subColor: "#1D4ED8",
      textColor: "#1E3A8A",
      exampleBorder: "#BFDBFE",
      chipBg: "#DBEAFE",
      title: t("consTitle"),
      sub: t("consSub"),
      desc: t("consDesc"),
      example: t("example", { ticket: `${t("consOtherSeries")} 123456` }),
      chip: t("consPayout"),
    },
  ];

  const fraudCards = [
    { emoji: "🚫", color: "#DC2626", title: t("fraudOnlineTitle"), text: t("fraudOnlineText") },
    { emoji: "⚠️", color: "#B45309", title: t("fraudAppsTitle"), text: t("fraudAppsText") },
    { emoji: "🛒", color: "#047857", title: t("fraudAgentsTitle"), text: t("fraudAgentsText") },
  ];

  const claimTiers = [
    { tier: t("claimTier1"), desc: t("claimTier1Desc"), badge: t("claimTier1Badge"), icon: <StorefrontIcon sx={{ color: "#059669" }} /> },
    { tier: t("claimTier2"), desc: t("claimTier2Desc"), badge: t("claimTier2Badge"), icon: <AccountBalanceWalletIcon sx={{ color: "#2563EB" }} /> },
    { tier: t("claimTier3"), desc: t("claimTier3Desc"), badge: t("claimTier3Badge"), icon: <AccountBalanceIcon sx={{ color: "#7C3AED" }} /> },
  ];

  const claimDocs = [t("doc1"), t("doc2"), t("doc3"), t("doc4")];

  const faqs = [
    { q: t("faq1Q"), a: t("faq1A") },
    { q: t("faq2Q"), a: t("faq2A") },
    { q: t("faq3Q"), a: t("faq3A") },
    { q: t("faq4Q"), a: t("faq4A", { url: homeUrl }) },
    { q: t("faq5Q"), a: t("faq5A") },
  ];

  const sectionTitleSx = { fontWeight: 900, color: "#0A2540", letterSpacing: "-0.02em" } as const;
  const sectionSx = { mb: 5, pt: 3, borderTop: "1px solid #F1F5F9" } as const;

  return (
    <Box className="skip-offscreen-blocks" sx={{ mt: "50px", mb: 4 }}>
      {/* Section Header: Title & Badges */}
      <Box sx={{ mb: { xs: 3.5, md: 4.5 }, textAlign: { xs: "left", md: "center" } }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            maxWidth: "100%",
            bgcolor: "rgba(11, 60, 93, 0.06)",
            border: "1px solid rgba(11, 60, 93, 0.15)",
            px: 2,
            py: 0.7,
            borderRadius: "30px",
            mb: 2,
          }}
        >
          <AutoAwesomeIcon sx={{ fontSize: 16, color: "#0B3C5D", flexShrink: 0 }} />
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: "0.78rem",
              color: "#0B3C5D",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {t("infoBadge")}
          </Typography>
        </Box>

        <Typography
          variant="h3"
          component="h2"
          sx={{
            fontWeight: 900,
            color: "#0A2540",
            fontSize: { xs: "1.6rem", sm: "2.1rem", md: "2.55rem" },
            letterSpacing: "-0.03em",
            lineHeight: 1.25,
            mb: 1.5,
          }}
        >
          {t("infoTitle")}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#475569",
            fontSize: { xs: "0.95rem", sm: "1.05rem" },
            maxWidth: 820,
            mx: { xs: 0, md: "auto" },
            lineHeight: 1.65,
          }}
        >
          {t("infoIntro")}
        </Typography>
      </Box>

      {/* 1. Quick Facts Bento Grid (6 Interactive Cards) */}
      <Box
        sx={{
          p: { xs: 2, sm: 3 },
          bgcolor: "#F8FAFC",
          borderRadius: "22px",
          border: "1px solid #E2E8F0",
          mb: 5,
          boxShadow: "0 6px 20px rgba(11, 60, 93, 0.03)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5, mb: 2.5, px: 0.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, minWidth: 0 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                flexShrink: 0,
                borderRadius: "10px",
                bgcolor: "#0B3C5D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
              }}
            >
              <InfoOutlinedIcon sx={{ fontSize: 20 }} />
            </Box>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 800,
                color: "#0A2540",
                fontSize: { xs: "1.02rem", sm: "1.15rem" },
                letterSpacing: "-0.01em",
              }}
            >
              {t("factsTitle")}
            </Typography>
          </Box>

          <Chip
            label={t("factsUpdated")}
            size="small"
            sx={{
              bgcolor: "#DCFCE7",
              color: "#15803D",
              fontWeight: 800,
              fontSize: "0.72rem",
              borderRadius: "20px",
              border: "1px solid #86EFAC",
            }}
          />
        </Box>

        <Grid container spacing={2}>
          {quickFacts.map((fact) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={fact.label}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.2,
                  borderRadius: "16px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.8,
                  transition: "all 0.22s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0 10px 25px rgba(11, 60, 93, 0.08)",
                    borderColor: "#93C5FD",
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      flexShrink: 0,
                      borderRadius: "10px",
                      bgcolor: fact.iconBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {fact.icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 800,
                        color: "#64748B",
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        fontSize: "0.7rem",
                        display: "block",
                      }}
                    >
                      {fact.label}
                    </Typography>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 800,
                        color: "#0F172A",
                        fontSize: "0.92rem",
                        lineHeight: 1.2,
                      }}
                    >
                      {fact.value}
                    </Typography>
                  </Box>
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#475569",
                    fontSize: "0.82rem",
                    lineHeight: 1.45,
                    mt: 0.3,
                  }}
                >
                  {fact.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 2. Weekly Schedule & Results Infographic Chart, with ads in the empty space beside it on
          laptops / desktops (≥1200 px; phones and tablets get only the poster) */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(250px, 1fr) minmax(0, 860px) minmax(250px, 1fr)" },
          columnGap: 3,
          alignItems: "center",
          mb: 5,
        }}
      >
      <DisplayAd variant="square" framed desktopOnly sx={{ my: 0 }} />
      <Box
        sx={{
          width: "100%",
          maxWidth: 860,
          mx: "auto",
          borderRadius: "20px",
          overflow: "hidden",
          border: "1px solid #E2E8F0",
          bgcolor: "#F8FAFC",
          p: { xs: 1.5, sm: 2.5 },
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.04)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1, mb: 1.5, px: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
            <CalendarMonthIcon sx={{ color: "#0B3C5D", fontSize: 20, flexShrink: 0 }} />
            <Typography sx={{ fontWeight: 800, color: "#0B3C5D", fontSize: "0.88rem" }}>
              {t("posterTitle")}
            </Typography>
          </Box>
          <Chip
            label={t("posterChip")}
            size="small"
            sx={{ bgcolor: "#EFF6FF", color: "#1D4ED8", fontWeight: 700, fontSize: "0.7rem" }}
          />
        </Box>

        <picture>
          <source
            type="image/webp"
            srcSet="/kerala-lottery-weekly-draw-schedule-640.webp 640w, /kerala-lottery-weekly-draw-schedule-768.webp 768w, /kerala-lottery-weekly-draw-schedule-1024.webp 1024w"
            sizes="(max-width: 599px) calc(100vw - 58px), (max-width: 899px) calc(100vw - 90px), (max-width: 1199px) 820px, min(820px, calc(100vw - 678px))"
          />
        <Box
          component="img"
          src="/kerala-lottery-weekly-draw-schedule.jpg"
          width={1024}
          height={682}
          alt={t("posterAlt", { names: weeklySchedule.map(({ name }) => name).join(", ") })}
          loading="lazy"
          sx={{
            width: "100%",
            height: "auto",
            maxHeight: 560,
            objectFit: "contain",
            borderRadius: "14px",
            bgcolor: "#FFFFFF",
          }}
        />
        </picture>
      </Box>
      <DisplayAd variant="square" framed desktopOnly sx={{ my: 0 }} />
      </Box>

      {/* 3. Welcome & Streaming Details + Verified Bookmark Callout */}
      <Box sx={{ mb: 5 }}>
        <Typography
          variant="body1"
          sx={{
            color: "#334155",
            mb: 2,
            lineHeight: 1.8,
            fontSize: { xs: "0.98rem", sm: "1.05rem" },
          }}
        >
          {renderRich(t("welcome"), { values: { brand: <strong>{tc("siteName")}</strong> } })}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: "#334155",
            mb: 3,
            lineHeight: 1.8,
            fontSize: { xs: "0.98rem", sm: "1.05rem" },
          }}
        >
          {renderRich(t("streaming"), { values: {
            liveTime: <strong>{istTime("2:55")}</strong>,
            pdfTime: <strong>{istTime("4:00")}</strong>,
          } })}
        </Typography>

        {/* Bookmark & Verified Domain Callout Card */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.2, sm: 2.8 },
            borderRadius: "18px",
            background: "linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%)",
            border: "1.5px solid #A7F3D0",
            boxShadow: "0 6px 22px rgba(16, 185, 129, 0.08)",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              bgcolor: "#059669",
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              flexShrink: 0,
            }}
          >
            <BookmarkBorderIcon sx={{ fontSize: 24 }} />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" sx={{ color: "#065F46", fontWeight: 800, fontSize: "0.95rem", mb: 0.3 }}>
              {t("bookmarkTitle")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#166534", lineHeight: 1.6, fontWeight: 500, fontSize: "0.88rem", overflowWrap: "anywhere" }}>
              {renderRich(t("bookmarkText"), { values: {
                url: (
                  <Link href={homeUrl} style={{ color: "#047857", fontWeight: 800, textDecoration: "underline" }}>
                    {homeUrl}
                  </Link>
                ),
              } })}
            </Typography>
          </Box>
        </Paper>
      </Box>

      {/* 4. Official Weekly Draw Schedule & Prizes (Modern Glass Table) */}
      <Box sx={sectionSx}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5, mb: 2 }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h5" component="h3" sx={sectionTitleSx}>
              {t("weeklyTitle")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748B", mt: 0.5 }}>
              {t("weeklySubtitle")}
            </Typography>
          </Box>
          <Chip
            icon={<MilitaryTechIcon sx={{ color: "#D97706 !important" }} />}
            label={t("weeklyChip")}
            sx={{ bgcolor: "#FEF3C7", color: "#92400E", fontWeight: 800, border: "1px solid #FDE68A", maxWidth: "100%" }}
          />
        </Box>

        <WeeklyScheduleTable />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
            p: 1.8,
            borderRadius: "12px",
            bgcolor: "#F8FAFC",
            border: "1px solid #E2E8F0",
          }}
        >
          <InfoOutlinedIcon sx={{ color: "#64748B", fontSize: 20, flexShrink: 0 }} />
          <Typography variant="caption" sx={{ color: "#475569", lineHeight: 1.5, fontSize: "0.8rem" }}>
            <strong>{t("rosterLabel")}</strong> {t("rosterText", { list: rosterList })}
          </Typography>
        </Box>
      </Box>

      {/* 5. Understanding Ticket Prize & Consolation Structure */}
      <Box sx={sectionSx}>
        <Typography variant="h5" component="h3" sx={{ ...sectionTitleSx, mb: 1 }}>
          {t("prizeTitle")}
        </Typography>
        <Typography variant="body1" sx={{ color: "#475569", mb: 3, lineHeight: 1.7 }}>
          {renderRich(t("prizeIntro"), { values: {
            series: <strong>{t("prizeSeries")}</strong>,
            digits: <strong>{t("prizeDigits")}</strong>,
            example: <code>BT 123456</code>,
          } })}
        </Typography>

        <Grid container spacing={2.5}>
          {prizeCards.map((card) => (
            <Grid size={{ xs: 12, md: 6 }} key={card.key}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: "20px",
                  background: card.background,
                  border: `1.5px solid ${card.border}`,
                  boxShadow: `0 6px 20px ${card.shadow}`,
                  height: "100%",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.5 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      flexShrink: 0,
                      borderRadius: "10px",
                      bgcolor: card.iconBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFFFFF",
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: card.titleColor, fontSize: "1.05rem" }}>
                      {card.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: card.subColor, fontWeight: 700 }}>
                      {card.sub}
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="body2" sx={{ color: card.textColor, lineHeight: 1.65, mb: 2 }}>
                  {card.desc}
                </Typography>

                <Box
                  sx={{
                    display: "inline-flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: 1,
                    maxWidth: "100%",
                    bgcolor: "#FFFFFF",
                    px: 2,
                    py: 0.8,
                    borderRadius: "10px",
                    border: `1px solid ${card.exampleBorder}`,
                  }}
                >
                  <Typography sx={{ fontFamily: "monospace", fontWeight: 900, color: card.titleColor, fontSize: "0.95rem" }}>
                    {card.example}
                  </Typography>
                  <Chip label={card.chip} size="small" sx={{ bgcolor: card.chipBg, color: card.titleColor, fontWeight: 800 }} />
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 6. Kerala State Bumper Lotteries (6 Seasonal Editions) */}
      <Box sx={sectionSx}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="h5" component="h3" sx={sectionTitleSx}>
            {t("bumperTitle")}
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748B", mt: 0.5 }}>
            {t("bumperSubtitle")}
          </Typography>
        </Box>

        <Grid container spacing={2}>
          {bumperCalendar.map((b, index) => (
            <Fragment key={b.code}>
            {/* In-feed ad as its own row after the first row of 3 bumper cards (desktop) */}
            {index === BUMPER_AD_BEFORE_INDEX && (
              <Grid size={12}>
                <DisplayAd variant="inFeed" framed sx={{ my: 0.5 }} />
              </Grid>
            )}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: "18px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.22s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0 10px 25px rgba(11, 60, 93, 0.08)",
                    borderColor: b.color,
                  },
                }}
              >
                <Box>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1, mb: 1 }}>
                    <Chip
                      label={
                        b.announcedDate
                          ? `🗓️ ${t("bumperDrawOn", { date: b.announcedLabel })}`
                          : `${b.emoji} ${t("bumperMonthDraw", { month: b.month })}`
                      }
                      size="small"
                      sx={{
                        fontWeight: 800,
                        bgcolor: b.bg,
                        color: b.color,
                        fontSize: "0.72rem",
                        borderRadius: "8px",
                        maxWidth: "100%",
                      }}
                    />
                    <Typography sx={{ fontWeight: 900, color: "#15803D", fontSize: "0.95rem" }}>
                      {b.jackpot}
                    </Typography>
                  </Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#0A2540", mt: 0.5, lineHeight: 1.3 }}>
                    <Link href={b.href} style={{ color: "#0A2540", textDecoration: "none" }}>
                      {b.name}
                    </Link>
                  </Typography>
                </Box>

                <Button
                  component={Link}
                  href={b.href}
                  size="small"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
                  sx={{
                    mt: 1,
                    textTransform: "none",
                    fontWeight: 700,
                    color: "#0B3C5D",
                    p: 0,
                    minHeight: MIN_TAP_SIZE,
                    justifyContent: "flex-start",
                    textAlign: "left",
                    "&:hover": { bgcolor: "transparent", color: "#2563EB" },
                  }}
                >
                  {b.announcedDate ? t("bumperViewDraw", { date: b.announcedLabel }) : t("bumperViewDetails")}
                </Button>
              </Paper>
            </Grid>
            </Fragment>
          ))}
        </Grid>
      </Box>

      {/* 7. Safety & Anti-Fraud Advisory */}
      <Box
        sx={{
          mb: 5,
          p: { xs: 2.5, sm: 3.5 },
          borderRadius: "22px",
          bgcolor: "#FFFBEB",
          border: "1.5px solid #FCD34D",
          boxShadow: "0 8px 25px rgba(217, 119, 6, 0.06)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 2 }}>
          <SecurityIcon sx={{ color: "#D97706", fontSize: 28, flexShrink: 0 }} />
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 900,
              color: "#92400E",
              fontSize: { xs: "1.1rem", sm: "1.25rem" },
              letterSpacing: "-0.01em",
            }}
          >
            {t("fraudTitle")}
          </Typography>
        </Box>

        <Grid container spacing={2}>
          {fraudCards.map((card) => (
            <Grid size={{ xs: 12, md: 4 }} key={card.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.2,
                  borderRadius: "14px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #FDE68A",
                  height: "100%",
                }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: card.color, mb: 0.6, display: "flex", alignItems: "center", gap: 0.8 }}>
                  <span aria-hidden="true">{card.emoji}</span> {card.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "#78350F", lineHeight: 1.6, fontSize: "0.86rem" }}>
                  {card.text}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 8. How to Claim Your Prize Money (Tiered Roadmap) */}
      <Box sx={sectionSx}>
        <Typography variant="h5" component="h3" sx={{ ...sectionTitleSx, mb: 1 }}>
          {t("claimTitle")}
        </Typography>
        <Typography variant="body1" sx={{ color: "#475569", mb: 3, lineHeight: 1.7 }}>
          {renderRich(t("claimIntro"), { values: { days: <strong>{t("claimDays")}</strong> } })}
        </Typography>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          {claimTiers.map((c) => (
            <Grid size={{ xs: 12, md: 4 }} key={c.tier}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: "16px",
                  bgcolor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.2 }}>
                    {c.icon}
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0A2540", fontSize: "0.95rem" }}>
                      {c.tier}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.5, fontSize: "0.85rem", mb: 1.5 }}>
                    {c.desc}
                  </Typography>
                </Box>
                <Chip label={c.badge} size="small" sx={{ bgcolor: "#FFFFFF", color: "#0F172A", fontWeight: 700, border: "1px solid #CBD5E1", alignSelf: "flex-start", maxWidth: "100%" }} />
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Tax TDS Regulation */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: "16px",
            bgcolor: "#FEF2F2",
            border: "1px solid #FECACA",
            mb: 3,
            display: "flex",
            alignItems: "flex-start",
            gap: 1.5,
          }}
        >
          <GavelIcon sx={{ color: "#DC2626", mt: 0.2, flexShrink: 0 }} />
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#991B1B", mb: 0.3 }}>
              {t("tdsTitle")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#7F1D1D", lineHeight: 1.6, fontSize: "0.88rem" }}>
              {renderRich(t("tdsText"), { values: { tds: <strong>{t("tdsRate")}</strong> } })}
            </Typography>
          </Box>
        </Paper>

        {/* Required Documents Checklist */}
        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#0A2540", mb: 1.5 }}>
          {t("docsTitle")}
        </Typography>
        <Grid container spacing={1.5}>
          {claimDocs.map((doc) => (
            <Grid size={{ xs: 12, sm: 6 }} key={doc}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  bgcolor: "#F8FAFC",
                  p: 1.8,
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  height: "100%",
                }}
              >
                <CheckCircleIcon sx={{ color: "#059669", fontSize: 20, flexShrink: 0 }} />
                <Typography variant="body2" sx={{ color: "#334155", fontWeight: 600, fontSize: "0.86rem" }}>
                  {doc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 9. About Kerala State Lottery (History & Welfare Impact) */}
      <Box sx={sectionSx}>
        <Typography variant="h5" component="h3" sx={{ ...sectionTitleSx, mb: 1 }}>
          {t("aboutTitle")}
        </Typography>
        <Typography variant="body1" sx={{ color: "#475569", lineHeight: 1.8, fontSize: "0.95rem" }}>
          {renderRich(t("aboutText"), { values: { person: <strong>{t("aboutPerson")}</strong> } })}
        </Typography>
      </Box>

      {/* 9b. Latest News & Guides */}
      <HomeLatestArticles />

      {/* 10. Frequently Asked Questions (Collapsible Modern Accordions) */}
      <Box sx={{ pt: 3, borderTop: "1px solid #F1F5F9" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 2.5 }}>
          <HelpIcon sx={{ color: "#0B3C5D", fontSize: 26, flexShrink: 0 }} />
          <Typography variant="h5" component="h3" sx={sectionTitleSx}>
            {t("faqTitle")}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {faqs.map((faq, idx) => (
            <Accordion
              key={faq.q}
              elevation={0}
              sx={{
                border: "1px solid #E2E8F0",
                borderRadius: "16px !important",
                overflow: "hidden",
                transition: "all 0.2s ease",
                boxShadow: "0 2px 8px rgba(11, 60, 93, 0.02)",
                "&:before": { display: "none" },
                "&.Mui-expanded": {
                  borderColor: "#93C5FD",
                  boxShadow: "0 6px 20px rgba(11, 60, 93, 0.06)",
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "#0B3C5D" }} />}
                sx={{
                  bgcolor: "#F8FAFC",
                  px: { xs: 2, sm: 3 },
                  py: 1,
                  "&.Mui-expanded": { bgcolor: "#EFF6FF" },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.8, minWidth: 0 }}>
                  <Chip
                    label={String(idx + 1).padStart(2, "0")}
                    size="small"
                    sx={{
                      fontWeight: 900,
                      bgcolor: "#FFFFFF",
                      color: "#0B3C5D",
                      border: "1px solid #CBD5E1",
                      fontSize: "0.72rem",
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#0F172A",
                      fontSize: { xs: "0.92rem", sm: "1.02rem" },
                    }}
                  >
                    {faq.q}
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails sx={{ px: { xs: 2.5, sm: 3.5 }, py: 2.5, bgcolor: "#FFFFFF" }}>
                <Typography
                  sx={{
                    color: "#475569",
                    lineHeight: 1.75,
                    fontSize: { xs: "0.9rem", sm: "0.96rem" },
                    overflowWrap: "anywhere",
                  }}
                >
                  {faq.a}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>
    </Box>
  );
});

HomeInfoSection.displayName = "HomeInfoSection";

export default HomeInfoSection;
