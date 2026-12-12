import type { Metadata } from "next";
import React from "react";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Chip from "@mui/material/Chip";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import HelpIcon from "@mui/icons-material/Help";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import LanguageIcon from "@mui/icons-material/Language";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import Link from "@/components/i18n/LocaleLink";
import { CONTACT_EMAIL } from "@/lib/siteAuthor";
import { DEFAULT_LOCALE, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { getT, resolveLocale } from "@/lib/i18n/server";
import type { MessageKey } from "@/lib/i18n/messages";
import { renderRich } from "@/components/i18n/RichText";

const PATH = "/contact";

// Single source of truth for the public contact address (also used by /about and /privacy-policy).
const SUPPORT_EMAIL = CONTACT_EMAIL;
const PHONE_1 = "+91 97785 70477";
const PHONE_1_CLEAN = "919778570477";
const PHONE_2 = "+91 9496706727";
const PHONE_2_DIAL = "+918281807752";
const CONTACT_PERSON = "Ajo Mon John";

/** MUI Chip labels are nowrap + ellipsis by default; let translated labels wrap. */
const wrapChipSx = { height: "auto", maxWidth: "100%", "& .MuiChip-label": { whiteSpace: "normal", py: 0.4 } } as const;

const RESOURCES: { href: string; label: MessageKey<"contact">; icon: React.ReactNode }[] = [
  { href: "/claim", label: "claimGuide", icon: <MenuBookIcon /> },
  { href: "/faq", label: "faqLink", icon: <HelpIcon /> },
  { href: "/guide", label: "scheduleGuide", icon: <MenuBookIcon /> },
];

/** English metadata exactly as before the language work (only hreflang is added). */
const EN_METADATA: Metadata = {
  title: "Contact Us & Support",
  description:
    "Get in touch with the Kerala Lottery Result Today support team for helpdesk assistance, ticket queries, or app feedback via WhatsApp, Phone, or Email.",
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    title: "Contact Us & Support | Kerala Lottery",
    description: "Get in touch with the Kerala Lottery Result Today support team via WhatsApp, Phone, or Email.",
    url: `${SITE_URL}${PATH}`,
    siteName: "Kerala Lottery Result Today",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, PATH);
  const t = getT(locale, "contact");
  return buildPageMetadata({ locale, path: PATH, title: t("metaTitle"), description: t("metaDescription") });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "contact");
  const tAbout = getT(locale, "about");

  const phones = [
    { number: PHONE_1, dial: PHONE_1_CLEAN, caption: t("primaryHelpline", { name: CONTACT_PERSON }) },
    { number: PHONE_2, dial: PHONE_2_DIAL, caption: t("secondaryPhone") },
  ];

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4, md: 6 },
          borderRadius: { xs: "16px", md: "24px" },
          border: "1px solid #E5E7EB",
          bgcolor: "#FFFFFF",
        }}
      >
        {/* Header Badge & Title */}
        <Box sx={{ mb: 4, textAlign: "center" }}>
          <Chip
            label={t("badge")}
            size="small"
            sx={{
              bgcolor: "#EBF5FF",
              color: "#0B3C5D",
              fontWeight: 800,
              fontSize: "0.75rem",
              mb: 1.5,
              borderRadius: "6px",
              ...wrapChipSx,
            }}
          />
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 900,
              color: "#111827",
              fontSize: { xs: "2rem", md: "2.75rem" },
              letterSpacing: "-0.02em",
              overflowWrap: "break-word",
              mb: 1,
            }}
          >
            {t("heading")}
          </Typography>
          <Typography
            variant="h6"
            component="h2"
            sx={{
              color: "#0B3C5D",
              fontWeight: 700,
              fontSize: { xs: "1.1rem", md: "1.25rem" },
              mb: 1.5,
            }}
          >
            {t("subheading")}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: "#4B5563",
              maxWidth: 600,
              mx: "auto",
              lineHeight: 1.6,
            }}
          >
            {t("intro")}
          </Typography>
        </Box>

        {/* Action Cards Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* WhatsApp Card */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                height: "100%",
                borderRadius: "16px",
                border: "2px solid #86EFAC",
                bgcolor: "#F0FDF4",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 25px -5px rgba(22, 163, 74, 0.15)",
                },
              }}
            >
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      flexShrink: 0,
                      borderRadius: "12px",
                      bgcolor: "#DCFCE7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <WhatsAppIcon sx={{ color: "#16A34A", fontSize: 28 }} />
                  </Box>
                  <Chip
                    label={t("fastestResponse")}
                    size="small"
                    sx={{
                      bgcolor: "#16A34A",
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "0.7rem",
                      ...wrapChipSx,
                    }}
                  />
                </Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: "#1F2937", mb: 0.5 }}
                >
                  {t("whatsappTitle")}
                </Typography>
                <Typography variant="body2" sx={{ color: "#4B5563", mb: 1 }}>
                  {renderRich(t("contactPerson", { name: CONTACT_PERSON }))}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 900, color: "#16A34A", mb: 2 }}
                >
                  {PHONE_1}
                </Typography>
              </Box>
              <Button
                variant="contained"
                fullWidth
                component="a"
                href={`https://wa.me/${PHONE_1_CLEAN}?text=${encodeURIComponent(t("whatsappMessage"))}`}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<WhatsAppIcon />}
                sx={{
                  bgcolor: "#16A34A",
                  color: "#FFFFFF",
                  fontWeight: 800,
                  py: 1.2,
                  borderRadius: "10px",
                  textTransform: "none",
                  "&:hover": { bgcolor: "#15803D" },
                }}
              >
                {t("whatsappCta")}
              </Button>
            </Paper>
          </Grid>

          {/* Email Card */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                height: "100%",
                borderRadius: "16px",
                border: "2px solid #BFDBFE",
                bgcolor: "#EFF6FF",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 25px -5px rgba(11, 60, 93, 0.15)",
                },
              }}
            >
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      flexShrink: 0,
                      borderRadius: "12px",
                      bgcolor: "#DBEAFE",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <EmailIcon sx={{ color: "#0B3C5D", fontSize: 28 }} />
                  </Box>
                  <Chip
                    label={t("officialEmail")}
                    size="small"
                    sx={{
                      bgcolor: "#0B3C5D",
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "0.7rem",
                      ...wrapChipSx,
                    }}
                  />
                </Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: "#1F2937", mb: 0.5 }}
                >
                  {t("emailTitle")}
                </Typography>
                <Typography variant="body2" sx={{ color: "#4B5563", mb: 1 }}>
                  {t("emailDesc")}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 800,
                    color: "#0B3C5D",
                    mb: 2,
                    wordBreak: "break-all",
                  }}
                >
                  {SUPPORT_EMAIL}
                </Typography>
              </Box>
              <Button
                variant="contained"
                fullWidth
                component="a"
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(t("emailSubject"))}`}
                startIcon={<EmailIcon />}
                sx={{
                  bgcolor: "#0B3C5D",
                  color: "#FFFFFF",
                  fontWeight: 800,
                  py: 1.2,
                  borderRadius: "10px",
                  textTransform: "none",
                  "&:hover": { bgcolor: "#07263C" },
                }}
              >
                {t("emailCta")}
              </Button>
            </Paper>
          </Grid>
        </Grid>

        {/* Phone Helplines Card */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: "16px",
            border: "1px solid #E5E7EB",
            bgcolor: "#F9FAFB",
            mb: 4,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <PhoneIcon sx={{ color: "#D97706", flexShrink: 0 }} />
            <Typography variant="h6" sx={{ fontWeight: 800, color: "#111827" }}>
              {t("phoneTitle")}
            </Typography>
          </Box>

          <Grid container spacing={2}>
            {phones.map(({ number, dial, caption }) => (
              <Grid key={dial} size={{ xs: 12, sm: 6 }}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: "12px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid #E5E7EB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1.5,
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 900, color: "#111827" }}
                    >
                      {number}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "#6B7280", fontWeight: 600 }}
                    >
                      {caption}
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    size="small"
                    component="a"
                    href={`tel:${dial}`}
                    startIcon={<PhoneIcon />}
                    sx={{
                      flexShrink: 0,
                      fontWeight: 700,
                      textTransform: "none",
                      borderColor: "#0B3C5D",
                      color: "#0B3C5D",
                      "&:hover": { bgcolor: "#F0F9FF" },
                    }}
                  >
                    {t("call")}
                  </Button>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* Operating Hours & Website Info */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            p: 2.5,
            borderRadius: "14px",
            bgcolor: "#F8FAFC",
            border: "1px solid #E2E8F0",
            mb: 4,
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1.5, flex: 1, minWidth: 0 }}
          >
            <AccessTimeIcon sx={{ color: "#64748B", flexShrink: 0 }} />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="caption"
                sx={{ color: "#64748B", fontWeight: 700, display: "block" }}
              >
                {t("hoursLabel")}
              </Typography>
              <Typography
                variant="body2"
                sx={{ fontWeight: 800, color: "#1E293B" }}
              >
                {t("hoursValue")}
              </Typography>
            </Box>
          </Box>

          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: "none", sm: "block" } }}
          />

          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1.5, flex: 1, minWidth: 0 }}
          >
            <LanguageIcon sx={{ color: "#0B3C5D", flexShrink: 0 }} />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="caption"
                sx={{ color: "#64748B", fontWeight: 700, display: "block" }}
              >
                {t("websiteLabel")}
              </Typography>
              <Link
                href="https://www.keralalotteryresultstoday.in"
                style={{ textDecoration: "none" }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 800,
                    color: "#0B3C5D",
                    overflowWrap: "anywhere",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  keralalotteryresultstoday.in
                </Typography>
              </Link>
            </Box>
          </Box>
        </Box>

        {/* Helpful Resources Box */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 800, color: "#1F2937", mb: 1.5 }}
          >
            {t("resourcesTitle")}
          </Typography>
          <Grid container spacing={2}>
            {RESOURCES.map(({ href, label, icon }) => (
              <Grid key={href} size={{ xs: 12, sm: 4 }}>
                <Link href={href} style={{ textDecoration: "none" }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={icon}
                    sx={{
                      py: 1.5,
                      height: "100%",
                      borderRadius: "10px",
                      borderColor: "#E5E7EB",
                      color: "#374151",
                      fontWeight: 700,
                      textTransform: "none",
                      textAlign: "left",
                      justifyContent: "flex-start",
                      "&:hover": { borderColor: "#0B3C5D", bgcolor: "#F0F9FF" },
                    }}
                  >
                    {t(label)}
                  </Button>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Official Disclaimer */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: "12px",
            bgcolor: "#FEF3C7",
            border: "1px solid #FCD34D",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
            <WarningAmberIcon sx={{ color: "#B45309", mt: 0.2, flexShrink: 0 }} />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 800, color: "#92400E", mb: 0.5 }}
              >
                {t("disclaimerTitle")}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#78350F", fontSize: "0.825rem", lineHeight: 1.6 }}
              >
                {t("disclaimerText", { name: CONTACT_PERSON, location: tAbout("founderLocation") })}
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Paper>
    </Container>
  );
}
