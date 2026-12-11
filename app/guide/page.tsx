"use client";

import React, { useEffect, useState } from "react";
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
import Link from "next/link";
import { WEEKLY_LOTTERIES, BUMPER_LOTTERIES } from "@/lib/supabase";
import { fetchLotteriesFromApi } from "@/lib/drawsApiClient";
import { PRIZE_TIERS, type PrizeTierKey } from "@/lib/drawTickets";

/** Official sources, checked 11 Dec 2026. */
const SOURCES = {
  rulesPdf: "https://statelottery.kerala.gov.in/images/pdf/kerala_lottaries_rule.pdf",
  actsAndRules: "https://statelottery.kerala.gov.in/index.php/act-rules",
  prizeStructure: "https://statelottery.kerala.gov.in/index.php/prize-structure",
  act1998: "https://meghalaya.gov.in/sites/default/files/acts/Regulation_Act_1998.pdf",
} as const;

/** "1,00,00,000/-" → "₹1,00,00,000" */
const formatTierAmount = (raw: string): string => `₹${raw.replace(/\/-$/, "")}`;

/**
 * 2nd and 3rd prizes differ by lottery in the Government notifications of Nov 2025
 * (G.O.(P) Nos. 186–192/2025/TAXES). Every other tier is the same for all seven weekly draws.
 */
const TIER_AMOUNT_OVERRIDES: Partial<Record<PrizeTierKey, string>> = {
  "2nd": "₹30,00,000 (Bhagyathara, Sthree Sakthi, Dhanalekshmi, Karunya Plus, Suvarna Keralam); ₹25,00,000 (Samrudhi, Karunya)",
  "3rd": "₹5,00,000 (six weekly draws); ₹10,00,000 (Karunya only)",
};

const TIER_MATCH_RULE: Record<PrizeTierKey, string> = {
  "1st": "Series letters and all six digits",
  "2nd": "Series letters and all six digits",
  "3rd": "Series letters and all six digits",
  "4th": "Last four digits",
  "5th": "Last four digits",
  "6th": "Last four digits",
  "7th": "Last four digits",
  "8th": "Last four digits",
  "9th": "Last four digits",
  consolation: "Same six digits as the 1st prize, in any other series",
};

/** 1st to 9th in order, consolation last. */
const WEEKLY_PRIZE_ROWS = [
  ...PRIZE_TIERS.filter(({ key }) => key !== "consolation"),
  ...PRIZE_TIERS.filter(({ key }) => key === "consolation"),
].map(({ key, label, defaultAmount }) => ({
  key,
  label,
  amount: TIER_AMOUNT_OVERRIDES[key] ?? formatTierAmount(defaultAmount),
  match: TIER_MATCH_RULE[key],
}));

const cellSx = { padding: "10px 12px", borderBottom: "1px solid #F1F5F9", verticalAlign: "top" } as const;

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
  const [lotteriesList, setLotteriesList] = useState(WEEKLY_LOTTERIES);

  useEffect(() => {
    async function loadGuideLotteries() {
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
    }
    loadGuideLotteries();
  }, []);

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
          Complete Kerala Lottery Guide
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
          The weekly prize structure from 1st to 9th prize, the draw schedule,
          the main rules and where to read them in full.
        </Typography>
      </Box>

      {/* Grid Content */}
      <Grid container spacing={4}>
        {/* Basic Rules & Info Card */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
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
              <MenuBookIcon /> Understanding Kerala Lotteries
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: "#4B5563", mb: 3, lineHeight: 1.7 }}
            >
              Kerala State Lotteries began in 1967 and is one of the oldest
              state-run lotteries in India. It raises revenue for the state and
              provides work for thousands of lottery agents and sellers.
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 800, color: "#1F2937", mb: 1 }}
            >
              Key Rules & Information:
            </Typography>
            <List>
              {[
                "Age Requirement: Participants must be 18 years of age or older.",
                "Physical Tickets: Sales are strictly physical within the state of Kerala.",
                "No Online Sales: Any online sale or digital representation is illegal and unauthorized.",
                "Non-transferable: Tickets cannot be transferred, and the original physical ticket must be produced to claim a prize.",
                "Result Gazette: The result published in the Kerala Gazette is the final authority, not this website.",
              ].map((item, index) => (
                <ListItem
                  key={index}
                  disableGutters
                  sx={{ alignItems: "flex-start", py: 0.75 }}
                >
                  <ListItemIcon sx={{ minWidth: 32, mt: 0.25 }}>
                    <CheckCircleIcon sx={{ color: "#0B3C5D", fontSize: 18 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={item}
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
              p: 4,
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
              <CalendarMonthIcon sx={{ color: "#0B3C5D" }} /> Weekly Lottery
              Schedule
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: "#4B5563", mb: 3, lineHeight: 1.7 }}
            >
              A unique lottery draw takes place every day of the week. Draws are
              conducted live at Gorky Bhavan in Thiruvananthapuram starting
              around 3:00 PM.
            </Typography>

            <Grid container spacing={2}>
              {lotteriesList.map((item, idx) => (
                <Grid size={{ xs: 12, sm: 6 }} key={idx}>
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
                    <Typography
                      variant="caption"
                      sx={{ color: "#6B7280", fontWeight: 800 }}
                    >
                      {item.day}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 800, color: "#111827" }}
                    >
                      {item.name} ({item.code})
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
              <AutoAwesomeIcon sx={{ color: "#0B3C5D", fontSize: 20 }} /> Kerala
              Bumper Lotteries
            </Typography>

            <Grid container spacing={2}>
              {BUMPER_LOTTERIES.map((bumper, idx) => (
                <Grid size={{ xs: 12, sm: 6 }} key={idx}>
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
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ color: "#6B7280", fontWeight: 800 }}
                      >
                        {bumper.draw_season}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: "#0B3C5D", fontWeight: 900 }}
                      >
                        {bumper.jackpot}
                      </Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 800, color: "#111827" }}
                    >
                      {bumper.name}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>
      </Grid>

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
          Kerala Lottery Prize Structure (1st to 9th Prize)
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 2 }}>
          All seven weekly lotteries cost <strong>₹50</strong> (₹35.714 plus 40% GST) and pay a{" "}
          <strong>₹1 crore</strong> first prize. Tickets are issued in 12 series. The 2nd and 3rd prizes
          differ between lotteries, as shown below. Bumper lotteries have their own, larger prize lists.
        </Typography>
        <Box sx={{ overflowX: "auto", mb: 2 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem", textAlign: "left" }}>
            <caption style={{ captionSide: "bottom", textAlign: "left", paddingTop: 8, color: "#6B7280", fontSize: "0.8rem" }}>
              Weekly prize structure as notified by the Government of Kerala in November 2025 (G.O.(P) Nos.
              186–192/2025/TAXES). Source:{" "}
              <a href={SOURCES.prizeStructure} target="_blank" rel="noopener noreferrer">
                Directorate of Kerala State Lotteries, prize structure
              </a>
              . Always check the result sheet for your draw.
            </caption>
            <thead>
              <tr style={{ borderBottom: "2px solid #E5E7EB", color: "#0B3C5D" }}>
                <th scope="col" style={{ padding: "10px 12px" }}>Prize</th>
                <th scope="col" style={{ padding: "10px 12px" }}>Amount</th>
                <th scope="col" style={{ padding: "10px 12px" }}>What must match</th>
              </tr>
            </thead>
            <tbody>
              {WEEKLY_PRIZE_ROWS.map(({ key, label, amount, match }) => (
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
          Prizes above ₹10,000 have 30% TDS and the agent&apos;s 10% commission taken off before payment.
          See the <Link href="/claim">claim guide</Link> for where to claim and a worked tax example.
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
          Rules
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 1.5 }}>
          Kerala&apos;s paper lotteries are run under the{" "}
          <a href={SOURCES.act1998} target="_blank" rel="noopener noreferrer">
            Lotteries (Regulation) Act, 1998
          </a>{" "}
          (Central Act 17 of 1998) and the{" "}
          <a href={SOURCES.rulesPdf} target="_blank" rel="noopener noreferrer">
            Kerala Paper Lotteries (Regulation) Rules, 2005
          </a>{" "}
          (S.R.O. No. 372/2005), last amended by S.R.O. No. 1197/2024. The main points for ticket holders:
        </Typography>
        <List dense>
          {[
            "Prize-winning tickets must be surrendered, in original, within 90 days of the draw date (rule 9).",
            "Write your name and address on the back of a winning ticket. Joint claims need a notarised affidavit.",
            "Results are published in the Kerala Gazette and on the Directorate's website. The Gazette is final.",
            "Prize money is paid after the ticket's security features are checked. Doubtful tickets may be sent for a lab report.",
          ].map((item) => (
            <ListItem key={item} disableGutters sx={{ alignItems: "flex-start", py: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 28, mt: 0.25 }}>
                <CheckCircleIcon sx={{ color: "#0B3C5D", fontSize: 16 }} />
              </ListItemIcon>
              <ListItemText
                primary={item}
                slotProps={{ primary: { sx: { fontWeight: 500, color: "#374151", fontSize: "0.9rem" } } }}
              />
            </ListItem>
          ))}
        </List>
        <Typography variant="body2" sx={{ color: "#6B7280", lineHeight: 1.7, mt: 1 }}>
          Full text: the Directorate&apos;s{" "}
          <a href={SOURCES.actsAndRules} target="_blank" rel="noopener noreferrer">
            Acts and Rules page
          </a>{" "}
          (statelottery.kerala.gov.in).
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
          Series Matching &amp; Ticket Safety
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#111827", mb: 1 }}>
              How Series Prefixes &amp; Four-Digit Endings Work
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 1.5 }}>
              Every Kerala State Lottery paper ticket carries a two-letter series prefix followed by a six-digit number (for example, <strong>PG 989670</strong>). To win the <strong>1st, 2nd, or 3rd Prize</strong>, both your two-letter series and all six digits must match the published result exactly. If your six digits match the 1st Prize number but your ticket belongs to a different series of the same draw, you qualify for the <strong>Consolation Prize (₹5,000)</strong>.
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75 }}>
              For lower prize tiers (<strong>4th through 9th Prizes</strong>, ranging from ₹5,000 down to ₹100), only the <strong>last four digits</strong> of your ticket number are matched. Every ticket across all series ending in those four digits wins that tier&apos;s prize amount.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#111827", mb: 1 }}>
              Damaged, Soiled, or Lost Tickets
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 1.5 }}>
              Kerala lottery tickets are paper tickets sold within Kerala. Photocopies, WhatsApp screenshots, and laminated or altered tickets are not accepted. If a winning ticket is torn or soiled, its security features must still be readable. Under rule 9 of the Kerala Paper Lotteries (Regulation) Rules, 2005, a doubtful ticket may be sent for a security lab report, and the winner pays any fee for that check.
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75 }}>
              Write your full name and address on the back of a winning ticket straight away. Surrender it within <strong>90 days</strong> of the draw date, after checking your number against the result in the <strong>Kerala Gazette</strong>.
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
        <Typography
          variant="subtitle2"
          sx={{ fontWeight: 800, color: "#4B5563", mb: 1 }}
        >
          Disclaimer:
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: "#6B7280", lineHeight: 1.6, fontStyle: "italic" }}
        >
          Kerala Lottery results today does not represent any government entity.
          We are not affiliated with any government organization and do not
          facilitate government services through this app. Our source of
          information is publicly available data, including official government
          websites. Users are advised to cross-check all information, including
          potential winnings, with the official government gazette for
          confirmation. Please note, this app does not sell lottery tickets and
          only displays lottery-related data.
        </Typography>
      </Paper>
    </Container>
  );
}
