import Link from "@/components/i18n/LocaleLink";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import SecurityIcon from "@mui/icons-material/Security";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ScheduleIcon from "@mui/icons-material/Schedule";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { CLAIM_PRIZE_COPY } from "./copy/ClaimPrize.copy";

const HOME_LINK_STYLE = { color: "#0B3C5D", fontWeight: 700, textDecoration: "underline" } as const;
const H2_SX = { fontWeight: 800, color: "#0B3C5D", mb: 2 } as const;
const LIST_SX = { m: 0, pl: 2.5, display: "flex", flexDirection: "column" } as const;

/** Icon and colour of each "where to claim" tier, in the order of the copy's `tiers`. */
const TIER_ICONS = [
  { Icon: LocationOnIcon, color: "#16A34A" },
  { Icon: LocationOnIcon, color: "#2563EB" },
  { Icon: AccountBalanceIcon, color: "#9333EA" },
];

const RICH_TAGS = {
  home: (children: ReactNode) => (
    <Link href="/" style={HOME_LINK_STYLE}>
      {children}
    </Link>
  ),
};

const rich = (text: string) => renderRich(text, { tags: RICH_TAGS });

const ClaimPrizeGuideContent = ({ locale }: { locale: Locale }) => {
  const c = CLAIM_PRIZE_COPY[locale];
  return (
    <>
      {/* Introduction */}
      <Typography
        variant="body1"
        sx={{
          fontSize: { xs: "1.05rem", sm: "1.12rem" },
          color: "#1E293B",
          mb: 3,
          lineHeight: 1.8,
        }}
      >
        {c.lead}
      </Typography>

      <Typography
        variant="body1"
        sx={{
          fontSize: { xs: "1rem", sm: "1.05rem" },
          color: "#334155",
          mb: 4,
          lineHeight: 1.8,
        }}
      >
        {rich(c.intro)}
      </Typography>

      {/* Section 1: What to Do After Winning */}
      <Box id="what-to-do-after-winning" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.afterWinning.title}
        </Typography>
        <Typography variant="body1" sx={{ color: "#334155", mb: 2.5 }}>
          {c.afterWinning.body}
        </Typography>

        <Paper
          variant="outlined"
          sx={{
            p: 3,
            borderRadius: "14px",
            bgcolor: "#F8FAFC",
            border: "1.5px solid #E2E8F0",
            mb: 3,
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#0F172A", mb: 1.5 }}>
            {c.afterWinning.checkTitle}
          </Typography>
          <Box component="ul" sx={{ ...LIST_SX, gap: 1 }}>
            {c.afterWinning.checks.map((item) => (
              <li key={item}>{rich(item)}</li>
            ))}
          </Box>
        </Paper>

        <Typography variant="body1" sx={{ color: "#334155" }}>
          {c.afterWinning.verify}
        </Typography>
      </Box>

      {/* Section 2: How to Claim Kerala Lottery (General process) */}
      <Box id="how-to-claim-general" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.general.title}
        </Typography>
        <Typography variant="body1" sx={{ color: "#334155", mb: 3 }}>
          {c.general.body}
        </Typography>

        {/* Step-by-Step Visual Cards */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 3 }}>
          {c.general.steps.map((item, index) => (
            <Box
              key={item.title}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 2,
                p: 2,
                borderRadius: "12px",
                bgcolor: "#F8FAFC",
                border: "1px solid #E2E8F0",
              }}
            >
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  bgcolor: "#0B3C5D",
                  color: "#FFFFFF",
                  fontWeight: 800,
                  fontSize: "0.85rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {index + 1}
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: "0.95rem", color: "#0F172A" }}>{item.title}</Typography>
                <Typography sx={{ fontSize: "0.85rem", color: "#64748B" }}>{item.desc}</Typography>
              </Box>
            </Box>
          ))}
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: "12px",
            bgcolor: "#EFF6FF",
            border: "1px solid #BFDBFE",
          }}
        >
          <Typography variant="body2" sx={{ color: "#1E40AF", fontWeight: 600 }}>
            {c.general.tip}
          </Typography>
        </Paper>
      </Box>

      {/* Section 3: Prize Claim Process */}
      <Box id="prize-claim-process" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.process.title}
        </Typography>
        {c.process.paragraphs.map((text, index, all) => (
          <Typography key={text} variant="body1" sx={{ color: "#334155", ...(index < all.length - 1 ? { mb: 2 } : {}) }}>
            {text}
          </Typography>
        ))}
      </Box>

      {/* Section 4: Claim Documents */}
      <Box id="claim-documents" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.documents.title}
        </Typography>
        <Typography variant="body1" sx={{ color: "#334155", mb: 2.5 }}>
          {c.documents.body}
        </Typography>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          {c.documents.items.map((doc) => (
            <Grid key={doc.label} size={{ xs: 12, sm: 6 }}>
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: "12px",
                  bgcolor: "#FFFFFF",
                  border: "1.5px solid #E2E8F0",
                  height: "100%",
                  display: "flex",
                  gap: 1.5,
                }}
              >
                <CheckCircleIcon sx={{ color: "#16A34A", fontSize: 22, mt: 0.3 }} />
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: "0.95rem", color: "#0F172A" }}>{doc.label}</Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: "#64748B" }}>{doc.desc}</Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Typography variant="body1" sx={{ color: "#334155" }}>
          {c.documents.note}
        </Typography>
      </Box>

      {/* Section 5: How to Claim Prize Money */}
      <Box id="claim-prize-money" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.prizeMoney.title}
        </Typography>
        {c.prizeMoney.paragraphs.map((text) => (
          <Typography key={text} variant="body1" sx={{ color: "#334155", mb: 2 }}>
            {text}
          </Typography>
        ))}

        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            borderRadius: "14px",
            bgcolor: "#FEF2F2",
            border: "1.5px solid #FECACA",
            mb: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <WarningAmberIcon sx={{ color: "#DC2626" }} />
            <Typography sx={{ fontWeight: 800, color: "#991B1B" }}>{c.prizeMoney.warningTitle}</Typography>
          </Box>
          <Typography variant="body2" sx={{ color: "#7F1D1D" }}>
            {c.prizeMoney.warning}
          </Typography>
        </Paper>
      </Box>

      {/* Section 6: Where to Claim */}
      <Box id="where-to-claim" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.where.title}
        </Typography>
        <Typography variant="body1" sx={{ color: "#334155", mb: 2.5 }}>
          {c.where.body}
        </Typography>

        {/* Location Matrix */}
        <Paper variant="outlined" sx={{ borderRadius: "14px", overflow: "hidden", mb: 3 }}>
          <Box sx={{ bgcolor: "#0B3C5D", color: "#FFFFFF", p: 2 }}>
            <Typography sx={{ fontWeight: 800, fontSize: "0.95rem" }}>{c.where.tableTitle}</Typography>
          </Box>
          <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", gap: 2 }}>
            {c.where.tiers.map(({ amount, desc }, index) => {
              const { Icon, color } = TIER_ICONS[index] ?? TIER_ICONS[0];
              return (
                <Box key={amount} sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                  <Icon sx={{ color, mt: 0.3 }} />
                  <Box>
                    <Typography sx={{ fontWeight: 800, color: "#0F172A" }}>{amount}</Typography>
                    <Typography variant="body2" sx={{ color: "#64748B" }}>
                      {desc}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Paper>

        <Typography variant="body1" sx={{ color: "#334155" }}>
          {c.where.note}
        </Typography>
      </Box>

      {/* Section 7: Claim Deadline */}
      <Box id="claim-deadline" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.deadline.title}
        </Typography>
        <Typography variant="body1" sx={{ color: "#334155", mb: 2 }}>
          {c.deadline.body}
        </Typography>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: "14px",
            bgcolor: "#FFFBEB",
            border: "1.5px solid #FDE68A",
            mb: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
            <ScheduleIcon sx={{ color: "#D97706", fontSize: 24 }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#92400E" }}>
              {c.deadline.limitTitle}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: "#78350F", lineHeight: 1.7 }}>
            {rich(c.deadline.limitText)}
          </Typography>
        </Paper>

        <Typography variant="body1" sx={{ color: "#334155" }}>
          {c.deadline.note}
        </Typography>
      </Box>

      {/* Section 8: How to Claim Safely */}
      <Box id="claim-safely" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.safely.title}
        </Typography>
        <Typography variant="body1" sx={{ color: "#334155", mb: 2.5 }}>
          {c.safely.body}
        </Typography>

        <Paper
          variant="outlined"
          sx={{
            p: 3,
            borderRadius: "14px",
            bgcolor: "#F8FAFC",
            border: "1.5px solid #E2E8F0",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <SecurityIcon sx={{ color: "#0B3C5D" }} />
            <Typography sx={{ fontWeight: 800, color: "#0B3C5D" }}>{c.safely.rulesTitle}</Typography>
          </Box>
          <Box component="ul" sx={{ ...LIST_SX, gap: 1.2 }}>
            {c.safely.rules.map((item) => (
              <li key={item}>{rich(item)}</li>
            ))}
          </Box>
        </Paper>
      </Box>

      {/* Section 9: Ticket Verification */}
      <Box id="ticket-verification" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.verification.title}
        </Typography>
        {c.verification.paragraphs.map((text, index, all) => (
          <Typography key={text} variant="body1" sx={{ color: "#334155", ...(index < all.length - 1 ? { mb: 2 } : {}) }}>
            {text}
          </Typography>
        ))}
      </Box>

      {/* Section 10: Procedure by Prize Categories */}
      <Box id="prize-categories" sx={{ scrollMarginTop: 100, mb: 5 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.categories.title}
        </Typography>
        {c.categories.paragraphs.map((text, index, all) => (
          <Typography key={text} variant="body1" sx={{ color: "#334155", ...(index < all.length - 1 ? { mb: 2 } : {}) }}>
            {text}
          </Typography>
        ))}
      </Box>

      {/* Section 11: Final Checklist */}
      <Box id="final-checklist" sx={{ scrollMarginTop: 100, mb: 6 }}>
        <Typography variant="h4" component="h2" sx={H2_SX}>
          {c.checklist.title}
        </Typography>
        <Typography variant="body1" sx={{ color: "#334155", mb: 2.5 }}>
          {c.checklist.body}
        </Typography>

        <Paper
          variant="outlined"
          sx={{
            p: 3,
            borderRadius: "14px",
            bgcolor: "#F0FDF4",
            border: "1.5px solid #BBF7D0",
            mb: 3,
          }}
        >
          <Box component="ul" sx={{ ...LIST_SX, gap: 1 }}>
            {c.checklist.items.map((item) => (
              <li key={item}>{rich(item)}</li>
            ))}
          </Box>
        </Paper>

        <Typography variant="body1" sx={{ color: "#334155", mb: 2 }}>
          {c.checklist.closing}
        </Typography>
        <Typography variant="body1" sx={{ color: "#334155" }}>
          {rich(c.checklist.finalNote)}
        </Typography>
      </Box>
    </>
  );
};

export default ClaimPrizeGuideContent;
