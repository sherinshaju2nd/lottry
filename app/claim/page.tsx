"use client";

import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import InfoIcon from "@mui/icons-material/Info";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import WarningIcon from "@mui/icons-material/Warning";
import FeedIcon from "@mui/icons-material/Feed";
import StorefrontIcon from "@mui/icons-material/Storefront";
import GavelIcon from "@mui/icons-material/Gavel";
import SecurityIcon from "@mui/icons-material/Security";
import AiClaimCalculator from "@/components/AiClaimCalculator";

/** Official sources, checked 11 Dec 2026. */
const SOURCES = {
  rulesPdf: "https://statelottery.kerala.gov.in/images/pdf/kerala_lottaries_rule.pdf",
  actsAndRules: "https://statelottery.kerala.gov.in/index.php/act-rules",
  prizeClaim: "https://statelottery.kerala.gov.in/index.php/prize-claim",
  act1998: "https://meghalaya.gov.in/sites/default/files/acts/Regulation_Act_1998.pdf",
} as const;

/** The claim deadline, stated once and reused (rule 9(3)(a) and 9(10), as amended by S.R.O. No. 1197/2024). */
const CLAIM_DEADLINE_TEXT =
  "Surrender the original winning ticket within 90 days of the draw date. For a late claim of ₹1 lakh or more, made within 60 days after that period, the Government may still pay the prize at its discretion after examining the reason for the delay.";

export default function ClaimPage() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, sm: 6 } }}>
      {/* Title Header */}
      <Box sx={{ textAlign: "center", mb: 5 }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontWeight: 800,
            color: "#0B3C5D",
            mb: 2,
            fontSize: { xs: "1.85rem", sm: "2.5rem", md: "2.75rem" },
          }}
        >
          How to Claim Kerala Lottery Prize
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "#4B5563",
            maxWidth: 750,
            mx: "auto",
            fontWeight: 500,
            lineHeight: 1.6,
            fontSize: { xs: "0.95rem", sm: "1.1rem" },
          }}
        >
          A step-by-step guide to checking your ticket, working out TDS, and claiming weekly and bumper prizes from the Directorate of Kerala State Lotteries. This is an independent website; the rules linked below are the authority.
        </Typography>
      </Box>

      {/* Kerala Lottery Ticket Purchasing Guidelines & Anti-Fraud Notice */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3.5 },
          mb: 5,
          borderRadius: "16px",
          bgcolor: "#FEF2F2",
          border: "1px solid #FECACA",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
          <SecurityIcon sx={{ color: "#DC2626", fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 800, color: "#991B1B" }}>
            Kerala Lottery Ticket Purchasing Guidelines
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: "#7F1D1D", mb: 2, fontWeight: 500 }}>
          Important safety rules regarding purchasing authentic paper lottery tickets:
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: "10px", bgcolor: "#FFFFFF", border: "1px solid #FCA5A5", height: "100%" }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#991B1B", mb: 0.5 }}>
                🚫 No Online Sales
              </Typography>
              <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.6 }}>
                The Government of Kerala strictly does <strong>NOT</strong> sell lottery tickets online.
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: "10px", bgcolor: "#FFFFFF", border: "1px solid #FCA5A5", height: "100%" }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#991B1B", mb: 0.5 }}>
                ⚠️ Beware of Frauds
              </Typography>
              <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.6 }}>
                Websites or mobile apps offering digital sales of Kerala lotteries or &quot;Dear Lottery&quot; charts are unauthorized financial scams.
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: "10px", bgcolor: "#FFFFFF", border: "1px solid #FCA5A5", height: "100%" }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#991B1B", mb: 0.5 }}>
                🎟️ Buy Offline Only
              </Typography>
              <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.6 }}>
                Buy paper tickets only from authorised lottery agents and sellers. A weekly draw ticket costs ₹50.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Paper>

      {/* Interactive AI Tax & Prize Claim Calculator */}
      <AiClaimCalculator />

      {/* Main Grid Content */}
      <Grid container spacing={4}>
        {/* Left Side: Claim Process by Prize Amount */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: "16px",
              border: "1px solid #E5E7EB",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 3.5,
            }}
          >
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: "#0B3C5D",
                  mb: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                }}
              >
                <GavelIcon sx={{ color: "#0B3C5D" }} /> How to Claim Your Prize Money
              </Typography>
              <Typography variant="body2" sx={{ color: "#4B5563", lineHeight: 1.65 }}>
                {CLAIM_DEADLINE_TEXT} Write your name and address on the back of the winning ticket as soon as you have checked the result.
              </Typography>
            </Box>

            {/* Prizes Up to 5000 */}
            <Box sx={{ borderTop: "1px solid #E5E7EB", pt: 2.5 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: "#059669",
                  mb: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                }}
              >
                <AccountBalanceWalletIcon sx={{ fontSize: 22 }} /> Up to ₹5,000
              </Typography>
              <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.65 }}>
                Can be claimed directly in cash from any local authorized lottery shop or retail agent across Kerala by surrendering the winning ticket.
              </Typography>
            </Box>

            {/* Prizes Between 5001 and 1 Lakh */}
            <Box sx={{ borderTop: "1px solid #E5E7EB", pt: 2.5 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: "#0B3C5D",
                  mb: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                }}
              >
                <ReceiptLongIcon sx={{ fontSize: 22 }} /> ₹5,001 to ₹1,00,000
              </Typography>
              <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.65 }}>
                Must be submitted and processed at any <strong>District Lottery Office (DLO)</strong> along with standard identity verification documents.
              </Typography>
            </Box>

            {/* Prizes Above 1 Lakh */}
            <Box sx={{ borderTop: "1px solid #E5E7EB", pt: 2.5 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: "#D97706",
                  mb: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                }}
              >
                <StorefrontIcon sx={{ color: "#D97706", fontSize: 22 }} /> Above ₹1,00,000
              </Typography>
              <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.65 }}>
                Must be submitted directly to the <strong>Directorate of Kerala State Lotteries</strong> office (Vikas Bhavan P.O., Thiruvananthapuram) or through Nationalised / Scheduled banks.
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Right Side: Documents Required & Tax/Reminders */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
            {/* Documents Required for Prize Verification */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: "#1F2937",
                  mb: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                }}
              >
                <FeedIcon sx={{ color: "#0B3C5D" }} /> Documents Required for Prize Verification
              </Typography>
              <List>
                {[
                  "Original Winning Ticket (signed on the back).",
                  "Prize claim form (FORM V under the Rules; not needed for prizes below ₹10,000).",
                  "Valid Photo Identity Proof (Aadhaar Card, PAN Card, Voter ID, or Passport).",
                  "Bank Account Passbook Copy with IFSC / cancelled cheque for direct electronic fund transfer.",
                  "Two passport size photos of the winner attested by a Gazetted Officer or Notary.",
                  "Receipt for the prize money with a revenue stamp affixed.",
                ].map((item, index) => (
                  <ListItem key={index} disableGutters sx={{ alignItems: "flex-start", py: 0.6 }}>
                    <ListItemIcon sx={{ minWidth: 30, mt: 0.25 }}>
                      <CheckCircleIcon sx={{ color: "#0B3C5D", fontSize: 18 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={item}
                      slotProps={{ primary: { sx: { fontWeight: 600, color: "#374151", fontSize: "0.9rem" } } }}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>

            {/* Tax Deductions (TDS) */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                bgcolor: "#F9FAFB",
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: "#1F2937",
                  mb: 1.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                }}
              >
                <InfoIcon sx={{ color: "#4B5563" }} /> Taxation (TDS) & Deductions
              </Typography>
              <List>
                {[
                  "For prizes above ₹10,000, the selling agent's 10% commission is deducted first. A PAN card is required.",
                  "A flat 30% Tax Deduction at Source (TDS, Section 194B) is then taken from the amount left after the commission. Example: ₹30 Crore → ₹27 Crore after commission → ₹18.9 Crore after TDS. Surcharge and 4% cess may still apply when filing your return.",
                  "The net prize amount is disbursed directly via electronic bank transfer to the winner's account.",
                ].map((item, index) => (
                  <ListItem key={index} disableGutters sx={{ alignItems: "flex-start", py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 28, mt: 0.25 }}>
                      <CheckCircleIcon sx={{ color: "#4B5563", fontSize: 16 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={item}
                      slotProps={{ primary: { sx: { fontWeight: 500, color: "#4B5563", fontSize: "0.875rem" } } }}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>

            {/* Important Reminders */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: "16px",
                border: "1px solid #FEE2E2",
                bgcolor: "#FEF2F2",
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: "#DC2626",
                  mb: 1.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                }}
              >
                <WarningIcon sx={{ fontSize: 20 }} /> Important Verification Reminders
              </Typography>
              <List>
                {[
                  "Check your numbers against the result published in the Kerala Gazette before presenting your claim.",
                  "Keep your original winning ticket safe, dry, and undamaged. Torn or altered tickets are disqualified.",
                  CLAIM_DEADLINE_TEXT,
                ].map((item, index) => (
                  <ListItem key={index} disableGutters sx={{ alignItems: "flex-start", py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 28, mt: 0.25 }}>
                      <CheckCircleIcon sx={{ color: "#DC2626", fontSize: 16 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={item}
                      slotProps={{ primary: { sx: { fontWeight: 500, color: "#991B1B", fontSize: "0.875rem" } } }}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Box>
        </Grid>
      </Grid>

      {/* New vs. Old Tax Regime Surcharge Comparison & Statutory Breakdown */}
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
        <Typography variant="h5" sx={{ fontWeight: 800, color: "#0B3C5D", mb: 1.5 }}>
          Section 194B &amp; Section 115BB: New vs. Old Tax Regime Surcharge Comparison
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 2 }}>
          Under the Income Tax Act, 1961, lottery winnings above ₹10,000 are taxed at a flat <strong>30% rate under Section 115BB</strong> (with mandatory <strong>30% TDS under Section 194B</strong> deducted before bank payout). Basic exemption limits, 80C deductions, and standard deductions cannot be offset against lottery winnings. However, when filing your annual Income Tax Return, the applicable <strong>surcharge</strong> on your tax depends on whether you file under the default <strong>New Tax Regime (u/s 115BAC)</strong>—which caps the highest surcharge at <strong>25%</strong>—or the <strong>Old Tax Regime</strong> (up to <strong>37%</strong> above ₹5 Crore), plus a mandatory <strong>4% Health and Education Cess</strong> on tax plus surcharge.
        </Typography>
        <Box sx={{ overflowX: "auto", mb: 2.5 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #E5E7EB", color: "#0B3C5D" }}>
                <th style={{ padding: "10px 12px" }}>Prize Tier (Gross)</th>
                <th style={{ padding: "10px 12px" }}>10% Agent Share</th>
                <th style={{ padding: "10px 12px" }}>Taxable Winnings</th>
                <th style={{ padding: "10px 12px" }}>30% Base TDS</th>
                <th style={{ padding: "10px 12px" }}>New Regime Net Take-Home</th>
                <th style={{ padding: "10px 12px" }}>Old Regime Net Take-Home</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid #F1F5F9" }}>
                <td style={{ padding: "10px 12px", fontWeight: 700 }}>₹1 Crore (All Weekly 1st)</td>
                <td style={{ padding: "10px 12px" }}>₹10,00,000</td>
                <td style={{ padding: "10px 12px" }}>₹90,00,000</td>
                <td style={{ padding: "10px 12px" }}>₹27,00,000</td>
                <td style={{ padding: "10px 12px", fontWeight: 700, color: "#047857" }}>₹59,11,200 (10% Surcharge)</td>
                <td style={{ padding: "10px 12px" }}>₹59,11,200 (10% Surcharge)</td>
              </tr>
              <tr style={{ borderBottom: "1px solid #F1F5F9" }}>
                <td style={{ padding: "10px 12px", fontWeight: 700 }}>₹12 Crore (Vishu / Pooja)</td>
                <td style={{ padding: "10px 12px" }}>₹1,20,00,000</td>
                <td style={{ padding: "10px 12px" }}>₹10,80,00,000</td>
                <td style={{ padding: "10px 12px" }}>₹3,24,00,000</td>
                <td style={{ padding: "10px 12px", fontWeight: 700, color: "#047857" }}>₹6,58,80,000 (25% Cap)</td>
                <td style={{ padding: "10px 12px" }}>₹6,18,36,480 (37% Surcharge)</td>
              </tr>
              <tr style={{ borderBottom: "1px solid #F1F5F9" }}>
                <td style={{ padding: "10px 12px", fontWeight: 700 }}>₹25 Crore (Xmas-NY 2026-27)</td>
                <td style={{ padding: "10px 12px" }}>₹2,50,00,000</td>
                <td style={{ padding: "10px 12px" }}>₹22,50,00,000</td>
                <td style={{ padding: "10px 12px" }}>₹6,75,00,000</td>
                <td style={{ padding: "10px 12px", fontWeight: 700, color: "#047857" }}>₹13,72,50,000 (25% Cap)</td>
                <td style={{ padding: "10px 12px" }}>₹12,88,26,000 (37% Surcharge)</td>
              </tr>
              <tr>
                <td style={{ padding: "10px 12px", fontWeight: 700 }}>₹30 Crore (Thiruvonam)</td>
                <td style={{ padding: "10px 12px" }}>₹3,00,00,000</td>
                <td style={{ padding: "10px 12px" }}>₹27,00,00,000</td>
                <td style={{ padding: "10px 12px" }}>₹8,10,00,000</td>
                <td style={{ padding: "10px 12px", fontWeight: 700, color: "#047857" }}>₹16,47,00,000 (25% Cap)</td>
                <td style={{ padding: "10px 12px" }}>₹15,45,91,200 (37% Surcharge)</td>
              </tr>
            </tbody>
          </table>
        </Box>
        <Typography variant="body2" sx={{ color: "#4B5563", lineHeight: 1.75 }}>
          <strong>Bank Routing &amp; Joint Claims:</strong> Winners of prizes above ₹1,00,000 may surrender their signed original ticket at the Directorate of State Lotteries (Vikas Bhavan, Thiruvananthapuram) or through a nationalised bank, scheduled commercial bank, Kerala Bank or urban co-operative bank, with the winner&apos;s authorisation. For a ticket bought jointly, each winner is paid into their own bank account after a joint affidavit (FORM VI) attested by a notary is submitted. Winners from outside Kerala also need a notarised affidavit in FORM VII.
        </Typography>
      </Paper>

      {/* Sources */}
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
          Sources
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 1 }}>
          The claim rules on this page come from rule 9 of the Kerala Paper Lotteries (Regulation) Rules, 2005,
          as amended by the Kerala Paper Lotteries (Regulation) Amendment Rules, 2024 (S.R.O. No. 1197/2024,
          Kerala Gazette, 30 December 2024). That amendment replaced the old 30-day limit with 90 days.
        </Typography>
        <List dense>
          {[
            { href: SOURCES.rulesPdf, label: "Kerala Paper Lotteries (Regulation) Rules, 2005, with amendments (PDF, Directorate of Kerala State Lotteries)" },
            { href: SOURCES.actsAndRules, label: "Acts and Rules page, Directorate of Kerala State Lotteries" },
            { href: SOURCES.prizeClaim, label: "Prize claim page, Directorate of Kerala State Lotteries" },
            { href: SOURCES.act1998, label: "Lotteries (Regulation) Act, 1998 (Central Act 17 of 1998), full text (PDF)" },
          ].map(({ href, label }) => (
            <ListItem key={href} disableGutters sx={{ py: 0.25 }}>
              <ListItemText
                primary={
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                }
                slotProps={{ primary: { sx: { fontSize: "0.875rem" } } }}
              />
            </ListItem>
          ))}
        </List>
        <Typography variant="body2" sx={{ color: "#6B7280", lineHeight: 1.7, mt: 1 }}>
          Tax figures use the 30% rate on lottery winnings plus surcharge and 4% cess. Check the current
          income-tax provisions or ask a tax adviser before filing.
        </Typography>
      </Paper>
    </Container>
  );
}
