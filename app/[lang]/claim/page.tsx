import type { ReactNode } from "react";
import { DisplayAd, MultiplexAd } from "@/components/ads/Ads";
import { renderRich } from "@/components/i18n/RichText";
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
import { I18nProvider } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import type { MessageBundle, MessageKey } from "@/lib/i18n/messages";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";

type ClaimKey = MessageKey<"claim">;

/** Official sources, checked 11 Dec 2026. */
const SOURCES: readonly { href: string; labelKey: ClaimKey }[] = [
  { href: "https://statelottery.kerala.gov.in/images/pdf/kerala_lottaries_rule.pdf", labelKey: "source1" },
  { href: "https://statelottery.kerala.gov.in/index.php/act-rules", labelKey: "source2" },
  { href: "https://statelottery.kerala.gov.in/index.php/prize-claim", labelKey: "source3" },
  { href: "https://meghalaya.gov.in/sites/default/files/acts/Regulation_Act_1998.pdf", labelKey: "source4" },
];

const DOC_KEYS: readonly ClaimKey[] = ["doc1", "doc2", "doc3", "doc4", "doc5", "doc6"];
const TAX_KEYS: readonly ClaimKey[] = ["tax1", "tax2", "tax3"];
/** "deadline" is rule 9(3)(a) and 9(10) as amended by S.R.O. No. 1197/2024, stated once and reused. */
const REMINDER_KEYS: readonly ClaimKey[] = ["remind1", "remind2", "deadline"];

interface NetCell {
  amount: string;
  note: { key: "surcharge" | "cap"; rate: number };
}

/** Worked examples: 10% agent share, 30% TDS, then surcharge + 4% cess under each regime. */
const REGIME_ROWS: readonly {
  labelKey: ClaimKey;
  agent: string;
  taxable: string;
  tds: string;
  newRegime: NetCell;
  oldRegime: NetCell;
}[] = [
  {
    labelKey: "rowWeekly",
    agent: "₹10,00,000",
    taxable: "₹90,00,000",
    tds: "₹27,00,000",
    newRegime: { amount: "₹59,11,200", note: { key: "surcharge", rate: 10 } },
    oldRegime: { amount: "₹59,11,200", note: { key: "surcharge", rate: 10 } },
  },
  {
    labelKey: "rowVishu",
    agent: "₹1,20,00,000",
    taxable: "₹10,80,00,000",
    tds: "₹3,24,00,000",
    newRegime: { amount: "₹6,58,80,000", note: { key: "cap", rate: 25 } },
    oldRegime: { amount: "₹6,18,36,480", note: { key: "surcharge", rate: 37 } },
  },
  {
    labelKey: "rowXmas",
    agent: "₹2,50,00,000",
    taxable: "₹22,50,00,000",
    tds: "₹6,75,00,000",
    newRegime: { amount: "₹13,72,50,000", note: { key: "cap", rate: 25 } },
    oldRegime: { amount: "₹12,88,26,000", note: { key: "surcharge", rate: 37 } },
  },
  {
    labelKey: "rowOnam",
    agent: "₹3,00,00,000",
    taxable: "₹27,00,00,000",
    tds: "₹8,10,00,000",
    newRegime: { amount: "₹16,47,00,000", note: { key: "cap", rate: 25 } },
    oldRegime: { amount: "₹15,45,91,200", note: { key: "surcharge", rate: 37 } },
  },
];

const TABLE_HEAD_KEYS: readonly ClaimKey[] = ["thTier", "thAgent", "thTaxable", "thTds", "thNew", "thOld"];

const CELL_STYLE = { padding: "10px 12px", verticalAlign: "top" } as const;
const AMOUNT_STYLE = { ...CELL_STYLE, whiteSpace: "nowrap" } as const;

/** Renders the "**bold**" parts of a translated string as <strong>. */
/** Only the calculator's strings ("calc*") go to the client component. */
const getCalculatorMessages = (locale: Locale): MessageBundle => {
  const { claim = {} } = getMessages(locale, ["claim"]);
  return { claim: Object.fromEntries(Object.entries(claim).filter(([key]) => key.startsWith("calc"))) };
};

const sectionTitleSx = {
  fontWeight: 800,
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  overflowWrap: "break-word",
  "& > svg": { flexShrink: 0 },
} as const;

export default async function ClaimPage({ params }: PageProps<"/[lang]/claim">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "claim");
  const netCell = ({ amount, note }: NetCell) => `${amount} ${t(note.key, { rate: note.rate })}`;

  const buyCards: readonly { titleKey: ClaimKey; textKey: ClaimKey }[] = [
    { titleKey: "buyNoOnlineTitle", textKey: "buyNoOnlineText" },
    { titleKey: "buyFraudTitle", textKey: "buyFraudText" },
    { titleKey: "buyOfflineTitle", textKey: "buyOfflineText" },
  ];

  const tiers = [
    { titleKey: "tier1Title", textKey: "tier1Text", color: "#059669", icon: <AccountBalanceWalletIcon sx={{ fontSize: 22 }} /> },
    { titleKey: "tier2Title", textKey: "tier2Text", color: "#0B3C5D", icon: <ReceiptLongIcon sx={{ fontSize: 22 }} /> },
    { titleKey: "tier3Title", textKey: "tier3Text", color: "#D97706", icon: <StorefrontIcon sx={{ color: "#D97706", fontSize: 22 }} /> },
  ] as const satisfies readonly { titleKey: ClaimKey; textKey: ClaimKey; color: string; icon: ReactNode }[];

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
            fontSize: { xs: "1.75rem", sm: "2.5rem", md: "2.75rem" },
            overflowWrap: "break-word",
          }}
        >
          {t("heading")}
        </Typography>
        <Typography
          variant="h6"
          component="p"
          sx={{
            color: "#4B5563",
            maxWidth: 750,
            mx: "auto",
            fontWeight: 500,
            lineHeight: 1.6,
            fontSize: { xs: "0.95rem", sm: "1.1rem" },
          }}
        >
          {t("intro")}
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
          <SecurityIcon sx={{ color: "#DC2626", fontSize: 28, flexShrink: 0 }} />
          <Typography variant="h5" component="h2" sx={{ fontWeight: 800, color: "#991B1B", overflowWrap: "break-word" }}>
            {t("buyTitle")}
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: "#7F1D1D", mb: 2, fontWeight: 500 }}>
          {t("buyLead")}
        </Typography>
        <Grid container spacing={2}>
          {buyCards.map(({ titleKey, textKey }) => (
            <Grid key={titleKey} size={{ xs: 12, md: 4 }}>
              <Paper
                variant="outlined"
                sx={{ p: 2, borderRadius: "10px", bgcolor: "#FFFFFF", border: "1px solid #FCA5A5", height: "100%" }}
              >
                <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 800, color: "#991B1B", mb: 0.5 }}>
                  {t(titleKey)}
                </Typography>
                <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.6 }}>
                  {renderRich(t(textKey))}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Interactive Tax & Prize Claim Calculator (gets only its own strings) */}
      <I18nProvider messages={getCalculatorMessages(locale)}>
        <AiClaimCalculator />
      </I18nProvider>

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
              <Typography variant="h5" component="h2" sx={{ ...sectionTitleSx, color: "#0B3C5D", mb: 1 }}>
                <GavelIcon sx={{ color: "#0B3C5D" }} /> {t("processTitle")}
              </Typography>
              <Typography variant="body2" sx={{ color: "#4B5563", lineHeight: 1.65 }}>
                {t("deadline")} {t("signTicket")}
              </Typography>
            </Box>

            {tiers.map(({ titleKey, textKey, color, icon }) => (
              <Box key={titleKey} sx={{ borderTop: "1px solid #E5E7EB", pt: 2.5 }}>
                <Typography variant="h6" component="h3" sx={{ ...sectionTitleSx, gap: 1.2, color, mb: 1 }}>
                  {icon} {t(titleKey)}
                </Typography>
                <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.65 }}>
                  {renderRich(t(textKey))}
                </Typography>
              </Box>
            ))}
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
              <Typography variant="h5" component="h2" sx={{ ...sectionTitleSx, color: "#1F2937", mb: 2 }}>
                <FeedIcon sx={{ color: "#0B3C5D" }} /> {t("docsTitle")}
              </Typography>
              <List>
                {DOC_KEYS.map((key) => (
                  <ListItem key={key} disableGutters sx={{ alignItems: "flex-start", py: 0.6 }}>
                    <ListItemIcon sx={{ minWidth: 30, mt: 0.25 }}>
                      <CheckCircleIcon sx={{ color: "#0B3C5D", fontSize: 18 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={t(key)}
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
              <Typography variant="h6" component="h2" sx={{ ...sectionTitleSx, gap: 1.2, color: "#1F2937", mb: 1.5 }}>
                <InfoIcon sx={{ color: "#4B5563" }} /> {t("taxTitle")}
              </Typography>
              <List>
                {TAX_KEYS.map((key) => (
                  <ListItem key={key} disableGutters sx={{ alignItems: "flex-start", py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 28, mt: 0.25 }}>
                      <CheckCircleIcon sx={{ color: "#4B5563", fontSize: 16 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={t(key)}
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
              <Typography variant="h6" component="h2" sx={{ ...sectionTitleSx, gap: 1.2, color: "#DC2626", mb: 1.5 }}>
                <WarningIcon sx={{ fontSize: 20 }} /> {t("remindTitle")}
              </Typography>
              <List>
                {REMINDER_KEYS.map((key) => (
                  <ListItem key={key} disableGutters sx={{ alignItems: "flex-start", py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 28, mt: 0.25 }}>
                      <CheckCircleIcon sx={{ color: "#DC2626", fontSize: 16 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={t(key)}
                      slotProps={{ primary: { sx: { fontWeight: 500, color: "#991B1B", fontSize: "0.875rem" } } }}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Box>
        </Grid>
      </Grid>

      {/* After the claim steps, away from the claim calculator inputs above them */}
      <DisplayAd variant="horizontal" />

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
        <Typography variant="h5" component="h2" sx={{ fontWeight: 800, color: "#0B3C5D", mb: 1.5, overflowWrap: "break-word" }}>
          {t("regimeTitle")}
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 2 }}>
          {renderRich(t("regimeText"))}
        </Typography>
        {/* The table scrolls inside its own box on narrow screens instead of squeezing the columns. */}
        <Box sx={{ overflowX: "auto", mb: 2.5, WebkitOverflowScrolling: "touch" }}>
          <table
            style={{ width: "100%", minWidth: 760, borderCollapse: "collapse", fontSize: "0.875rem", textAlign: "left" }}
          >
            <thead>
              <tr style={{ borderBottom: "2px solid #E5E7EB", color: "#0B3C5D" }}>
                {TABLE_HEAD_KEYS.map((key) => (
                  <th key={key} scope="col" style={{ ...CELL_STYLE, verticalAlign: "bottom" }}>
                    {t(key)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {REGIME_ROWS.map(({ labelKey, agent, taxable, tds, newRegime, oldRegime }, index) => (
                <tr
                  key={labelKey}
                  style={index < REGIME_ROWS.length - 1 ? { borderBottom: "1px solid #F1F5F9" } : undefined}
                >
                  <th scope="row" style={{ ...CELL_STYLE, fontWeight: 700 }}>
                    {t(labelKey)}
                  </th>
                  <td style={AMOUNT_STYLE}>{agent}</td>
                  <td style={AMOUNT_STYLE}>{taxable}</td>
                  <td style={AMOUNT_STYLE}>{tds}</td>
                  <td style={{ ...CELL_STYLE, fontWeight: 700, color: "#047857" }}>{netCell(newRegime)}</td>
                  <td style={CELL_STYLE}>{netCell(oldRegime)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
        <Typography variant="body2" sx={{ color: "#4B5563", lineHeight: 1.75 }}>
          <strong>{t("bankLabel")}</strong> {t("bankText")}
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
          {t("sourcesTitle")}
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.75, mb: 1 }}>
          {t("sourcesText")}
        </Typography>
        <List dense>
          {SOURCES.map(({ href, labelKey }) => (
            <ListItem key={href} disableGutters sx={{ py: 0.25 }}>
              <ListItemText
                primary={
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {t(labelKey)}
                  </a>
                }
                slotProps={{ primary: { sx: { fontSize: "0.875rem", overflowWrap: "anywhere" } } }}
              />
            </ListItem>
          ))}
        </List>
        <Typography variant="body2" sx={{ color: "#6B7280", lineHeight: 1.7, mt: 1 }}>
          {t("sourcesNote")}
        </Typography>
      </Paper>

      <MultiplexAd />
    </Container>
  );
}
