"use client";
import { DisplayAd, MultiplexAd } from "@/components/ads/Ads";

import React, { useEffect, useState, type ReactNode } from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import Link from "@/components/i18n/LocaleLink";
import { renderRich } from "@/components/i18n/RichText";
import { WEEKLY_LOTTERIES, BUMPER_LOTTERIES } from "@/lib/drawShared";
import { fetchLotteriesFromApi } from "@/lib/drawsApiClient";
import { PRIZE_TIERS, type PrizeTierKey } from "@/lib/drawTickets";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatWeekday } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import type { MessageKey } from "@/lib/i18n/messages";

/** Official sources, checked 11 Dec 2026. */
const SOURCES = {
  rulesPdf: "https://statelottery.kerala.gov.in/images/pdf/kerala_lottaries_rule.pdf",
  actsAndRules: "https://statelottery.kerala.gov.in/index.php/act-rules",
  prizeStructure: "https://statelottery.kerala.gov.in/index.php/prize-structure",
  act1998: "https://meghalaya.gov.in/sites/default/files/acts/Regulation_Act_1998.pdf",
} as const;

/** "1,00,00,000/-" → "₹1,00,00,000" */
const formatTierAmount = (raw: string): string => `₹${raw.replace(/\/-$/, "")}`;

const ExternalLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);


/**
 * 2nd and 3rd prizes differ by lottery in the Government notifications of Nov 2025
 * (G.O.(P) Nos. 186–192/2025/TAXES). Every other tier is the same for all seven weekly draws.
 */
const SECOND_PRIZE_GROUPS = [
  { amount: "₹30,00,000", codes: ["BT", "SS", "DL", "KN", "SK"] },
  { amount: "₹25,00,000", codes: ["SM", "KR"] },
] as const;

const PRIZE_LABEL_KEYS: Record<PrizeTierKey, MessageKey<"common">> = {
  "1st": "prize1st",
  "2nd": "prize2nd",
  "3rd": "prize3rd",
  "4th": "prize4th",
  "5th": "prize5th",
  "6th": "prize6th",
  "7th": "prize7th",
  "8th": "prize8th",
  "9th": "prize9th",
  consolation: "prizeConsolation",
};

const TIER_MATCH_KEYS: Record<PrizeTierKey, MessageKey<"guide">> = {
  "1st": "matchFull",
  "2nd": "matchFull",
  "3rd": "matchFull",
  "4th": "matchLast4",
  "5th": "matchLast4",
  "6th": "matchLast4",
  "7th": "matchLast4",
  "8th": "matchLast4",
  "9th": "matchLast4",
  consolation: "matchConsolation",
};

/** 1st to 9th in order, consolation last. */
const WEEKLY_TIERS = [
  ...PRIZE_TIERS.filter(({ key }) => key !== "consolation"),
  ...PRIZE_TIERS.filter(({ key }) => key === "consolation"),
];

const BUMPER_SEASON_KEYS: Record<string, MessageKey<"guide">> = {
  XN: "seasonXN",
  SB: "seasonSB",
  VB: "seasonVB",
  MB: "seasonMB",
  TH: "seasonTH",
  PB: "seasonPB",
};

const KEY_RULE_KEYS: readonly MessageKey<"guide">[] = [
  "keyRuleAge",
  "keyRulePhysical",
  "keyRuleOnline",
  "keyRuleTransfer",
  "keyRuleGazette",
];

const RULE_KEYS: readonly MessageKey<"guide">[] = ["rule90Days", "ruleNameAddress", "ruleGazette", "ruleSecurity"];

const cellSx = { padding: "10px 12px", borderBottom: "1px solid #F1F5F9", verticalAlign: "top" } as const;

/** Weekday (lower case) → a date that falls on it, so formatWeekday can name it in any language. */
const WEEKDAY_DATES: Record<string, string> = {
  monday: "2026-12-14",
  tuesday: "2026-12-15",
  wednesday: "2026-12-16",
  thursday: "2026-12-17",
  friday: "2026-12-18",
  saturday: "2026-12-19",
  sunday: "2026-12-20",
};

const DAY_ORDER: Record<string, number> = {
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
  sunday: 7,
};

export default function GuidePage() {
  const locale = useLocale();
  const t = useT("guide");
  const tc = useT("common");
  const [lotteriesList, setLotteriesList] = useState(WEEKLY_LOTTERIES);

  useEffect(() => {
    const loadGuideLotteries = async () => {
      try {
        const data = await fetchLotteriesFromApi();
        if (data.length > 0) {
          const mapped = data
            .filter((d) => !d.is_bumper && !d.day?.toLowerCase().startsWith("bumper"))
            .map((d) => ({
              day: d.day,
              name: d.name,
              nameMl: d.name_ml ?? d.name,
              code: d.code,
              is_bumper: d.is_bumper ?? false,
            }))
            .sort((a, b) => {
              const orderA = DAY_ORDER[a.day.toLowerCase()] ?? 99;
              const orderB = DAY_ORDER[b.day.toLowerCase()] ?? 99;
              return orderA - orderB;
            });
          setLotteriesList(mapped);
        }
      } catch (err: unknown) {
        console.warn("Guide page loading error:", err instanceof Error ? err.message : String(err));
      }
    };
    loadGuideLotteries();
  }, []);

  const lotteryName = (code: string, fallback?: string) => getLotteryName(locale, code, fallback);
  const dayName = (day: string) => {
    const iso = WEEKDAY_DATES[day.toLowerCase()];
    return iso ? formatWeekday(locale, iso) : day;
  };
  /** "₹25 Crore" → "₹25 കോടി" (the number stays as written). */
  const localizeCrore = (amount: string) => amount.replace(/\bCrore\b/g, tc("crore"));

  const tierAmount = (key: PrizeTierKey, defaultAmount: string): string => {
    if (key === "2nd") {
      return SECOND_PRIZE_GROUPS.map(
        ({ amount, codes }) => `${amount} (${codes.map((code) => lotteryName(code)).join(", ")})`,
      ).join("; ");
    }
    if (key === "3rd") return t("amount3rd", { karunya: lotteryName("KR") });
    return formatTierAmount(defaultAmount);
  };

  const prizeRows = WEEKLY_TIERS.map(({ key, defaultAmount }) => ({
    key,
    label: tc(PRIZE_LABEL_KEYS[key]),
    amount: tierAmount(key, defaultAmount),
    match: t(TIER_MATCH_KEYS[key]),
  }));

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Title Header */}
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontWeight: 800,
            color: "#0B3C5D",
            mb: 2,
            fontSize: { xs: "2rem", md: "2.75rem" },
          }}
        >
          {t("title")}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "#4B5563",
            maxWidth: 700,
            mx: "auto",
            fontWeight: 500,
            lineHeight: 1.6,
          }}
        >
          {t("subtitle")}
        </Typography>
      </Box>

      {/* Grid Content */}
      <Grid container spacing={4}>
        {/* Basic Rules & Info Card */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: "16px",
              border: "1px solid #E5E7EB",
              height: "100%",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                color: "#0B3C5D",
                mb: 2.5,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <MenuBookIcon sx={{ flexShrink: 0 }} /> {t("aboutTitle")}
            </Typography>

            <Typography variant="body1" sx={{ color: "#4B5563", mb: 3, lineHeight: 1.7 }}>
              {t("aboutText")}
            </Typography>

            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#1F2937", mb: 1 }}>
              {t("keyRulesTitle")}
            </Typography>
            <List>
              {KEY_RULE_KEYS.map((key) => (
                <ListItem key={key} disableGutters sx={{ alignItems: "flex-start", py: 0.75 }}>
                  <ListItemIcon sx={{ minWidth: 32, mt: 0.25 }}>
                    <CheckCircleIcon sx={{ color: "#0B3C5D", fontSize: 18 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={t(key)}
                    slotProps={{
                      primary: { sx: { fontWeight: 600, color: "#374151" } },
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Weekly Schedule Overview */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: "16px",
              border: "1px solid #E5E7EB",
              height: "100%",
              bgcolor: "#F9FAFB",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                color: "#1F2937",
                mb: 2.5,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <CalendarMonthIcon sx={{ color: "#0B3C5D", flexShrink: 0 }} /> {t("scheduleTitle")}
            </Typography>

            <Typography variant="body1" sx={{ color: "#4B5563", mb: 3, lineHeight: 1.7 }}>
              {t("scheduleText")}
            </Typography>

            <Grid container spacing={2}>
              {lotteriesList.map((item) => (
                <Grid size={{ xs: 12, sm: 6 }} key={item.code}>
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: "8px",
                      bgcolor: "#FFFFFF",
                      border: "1px solid #E5E7EB",
                      display: "flex",
                      flexDirection: "column",
                      gap: 0.5,
                    }}
                  >
                    <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 800 }}>
                      {dayName(item.day)}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 800, color: "#111827" }}>
                      {lotteryName(item.code, item.name)} ({item.code})
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            {/* Bumper Lotteries */}
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                color: "#1F2937",
                mt: 4,
                mb: 1.5,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <AutoAwesomeIcon sx={{ color: "#0B3C5D", fontSize: 20, flexShrink: 0 }} /> {t("bumperTitle")}
            </Typography>

            <Grid container spacing={2}>
              {BUMPER_LOTTERIES.map((bumper) => {
                const seasonKey = BUMPER_SEASON_KEYS[bumper.code];
                return (
                  <Grid size={{ xs: 12, sm: 6 }} key={bumper.code}>
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: "8px",
                        bgcolor: "#FFFFFF",
                        border: "1px solid #E5E7EB",
                        display: "flex",
                        flexDirection: "column",
                        gap: 0.5,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          flexWrap: "wrap",
                          columnGap: 1,
                        }}
                      >
                        <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 800 }}>
                          {seasonKey ? t(seasonKey) : bumper.draw_season}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#0B3C5D", fontWeight: 900 }}>
                          {localizeCrore(bumper.jackpot ?? "")}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 800, color: "#111827" }}>
                        {lotteryName(bumper.code, bumper.name)}
                      </Typography>
                    </Box>
                  </Grid>
                );
              })}
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      <DisplayAd variant="horizontal" />

      {/* Weekly prize structure (1st to 9th + consolation) */}
      <Paper
        component="section"
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          mt: 4,
          borderRadius: "16px",
          border: "1px solid #E5E7EB",
          bgcolor: "#FFFFFF",
        }}
      >
        <Typography variant="h5" component="h2" sx={{ fontWeight: 800, color: "#0B3C5D", mb: 1.5 }}>
          {t("prizeTitle")}
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 2 }}>
          {renderRich(t("prizeIntro"))}
        </Typography>
        <Box sx={{ overflowX: "auto", mb: 2 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem", textAlign: "left" }}>
            <caption style={{ captionSide: "bottom", textAlign: "left", paddingTop: 8, color: "#6B7280", fontSize: "0.8rem" }}>
              {renderRich(t("tableCaption"), { tags: { src: (chunk) => <ExternalLink href={SOURCES.prizeStructure}>{chunk}</ExternalLink> } })}
            </caption>
            <thead>
              <tr style={{ borderBottom: "2px solid #E5E7EB", color: "#0B3C5D" }}>
                <th scope="col" style={{ padding: "10px 12px" }}>{tc("prize")}</th>
                <th scope="col" style={{ padding: "10px 12px" }}>{tc("amount")}</th>
                <th scope="col" style={{ padding: "10px 12px" }}>{t("colMatch")}</th>
              </tr>
            </thead>
            <tbody>
              {prizeRows.map(({ key, label, amount, match }) => (
                <tr key={key}>
                  <th scope="row" style={{ ...cellSx, fontWeight: 700, color: "#111827" }}>{label}</th>
                  <td style={{ ...cellSx, fontWeight: 600, color: "#0B3C5D" }}>{amount}</td>
                  <td style={{ ...cellSx, color: "#374151" }}>{match}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
        <Typography variant="body2" sx={{ color: "#4B5563", lineHeight: 1.75 }}>
          {renderRich(t("taxNote"), { tags: { claim: (chunk) => <Link href="/claim">{chunk}</Link> } })}
        </Typography>
      </Paper>

      {/* Rules */}
      <Paper
        component="section"
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          mt: 4,
          borderRadius: "16px",
          border: "1px solid #E5E7EB",
          bgcolor: "#F9FAFB",
        }}
      >
        <Typography variant="h5" component="h2" sx={{ fontWeight: 800, color: "#0B3C5D", mb: 1.5 }}>
          {t("rulesTitle")}
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 1.5 }}>
          {renderRich(t("rulesIntro"), {
            tags: {
              act: (chunk) => <ExternalLink href={SOURCES.act1998}>{chunk}</ExternalLink>,
              rules: (chunk) => <ExternalLink href={SOURCES.rulesPdf}>{chunk}</ExternalLink>,
            },
          })}
        </Typography>
        <List dense>
          {RULE_KEYS.map((key) => (
            <ListItem key={key} disableGutters sx={{ alignItems: "flex-start", py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 28, mt: 0.25 }}>
                <CheckCircleIcon sx={{ color: "#0B3C5D", fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary={t(key)}
                slotProps={{ primary: { sx: { fontWeight: 500, color: "#374151", fontSize: "0.9rem" } } }}
              />
            </ListItem>
          ))}
        </List>
        <Typography variant="body2" sx={{ color: "#6B7280", lineHeight: 1.7, mt: 1 }}>
          {renderRich(t("rulesFullText"), { tags: { src: (chunk) => <ExternalLink href={SOURCES.actsAndRules}>{chunk}</ExternalLink> } })}
        </Typography>
      </Paper>

      {/* Statutory Rules, Series Matching & Damaged Ticket Rules */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          mt: 4,
          borderRadius: "16px",
          border: "1px solid #E5E7EB",
          bgcolor: "#FFFFFF",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 800, color: "#0B3C5D", mb: 2 }}>
          {t("safetyTitle")}
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#111827", mb: 1 }}>
              {t("seriesTitle")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 1.5 }}>
              {renderRich(t("seriesText1"))}
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75 }}>
              {renderRich(t("seriesText2"))}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#111827", mb: 1 }}>
              {t("damagedTitle")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 1.5 }}>
              {t("damagedText1")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75 }}>
              {renderRich(t("damagedText2"))}
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      {/* Disclaimer Box */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mt: 4,
          borderRadius: "12px",
          border: "1px solid #E5E7EB",
          bgcolor: "#F9FAFB",
        }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#4B5563", mb: 1 }}>
          {t("disclaimerTitle")}
        </Typography>
        <Typography variant="body2" sx={{ color: "#6B7280", lineHeight: 1.6, fontStyle: "italic" }}>
          {t("disclaimerText")}
        </Typography>
      </Paper>

      <MultiplexAd />
    </Container>
  );
}
