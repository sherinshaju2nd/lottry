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
import Chip from "@mui/material/Chip";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import InfoIcon from "@mui/icons-material/Info";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { WEEKLY_LOTTERIES, BUMPER_LOTTERIES } from "@/lib/supabase";
import { fetchLotteriesFromApi } from "@/lib/drawsApiClient";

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
            .filter((d: any) => !d.is_bumper && !d.day?.toLowerCase().startsWith("bumper"))
            .map((d: any) => ({
              day: d.day,
              name: d.name,
              nameMl: d.name_ml || d.name,
              code: d.code,
              is_bumper: d.is_bumper ?? false,
            }))
            .sort((a: any, b: any) => {
              const orderA = DAY_ORDER[a.day.toLowerCase()] || 99;
              const orderB = DAY_ORDER[b.day.toLowerCase()] || 99;
              return orderA - orderB;
            });
          setLotteriesList(mapped);
        }
      } catch (e) {
        console.warn("Guide page loading error:", e);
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
          Your comprehensive guide to rules, schedule, prizes, verification
          tips, and strategies for Kerala State Lotteries.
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
              Established in 1967 by the Finance Department of Kerala, it is
              India's first and most trusted government-run lottery system.
              Designed to generate non-tax revenue for state development
              projects and provide employment to thousands of lottery agents.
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
                "Result Gazette: The official government Gazette published by the State Lotteries Department is the final authority.",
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
                      {bumper.name} ({bumper.code})
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>
      </Grid>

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
          Kerala Paper Lotteries (Regulation) Rules, 2005: Series Matching &amp; Ticket Safety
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
              Damaged, Soiled, or Lost Tickets &amp; 30-Day Surrender Window
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 1.5 }}>
              Under the <strong>Kerala Paper Lotteries (Regulation) Rules, 2005</strong> and notification <strong>S.R.O. No. 34/2005</strong>, valid tickets exist strictly as physical paper tickets sold offline within Kerala. Photocopies, WhatsApp screenshots, or laminated/altered tickets are invalid. If a winning ticket is accidentally torn or soiled, the barcode and security imprint must remain intact; severely damaged tickets require formal forensic verification by the Directorate before any payout is approved.
            </Typography>
            <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75 }}>
              Always sign your full name and address on the reverse of a winning ticket immediately and surrender it within <strong>30 days</strong> of the draw date—after cross-checking your number against the official printed <strong>Kerala Government Gazette</strong>.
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
