"use client";

import React, { useState, useEffect } from "react";
import QRCode from "qrcode";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import LocalCafeIcon from "@mui/icons-material/LocalCafe";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ShieldIcon from "@mui/icons-material/Shield";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ShareIcon from "@mui/icons-material/Share";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import DevicesIcon from "@mui/icons-material/Devices";
import SpeedIcon from "@mui/icons-material/Speed";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import { BUY_ME_A_COFFEE_URL, UPI_ID, getUpiPayUrl } from "@/lib/supportConfig";
import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";

export { BUY_ME_A_COFFEE_URL, UPI_ID };

type SupportKey = MessageKey<"support">;

const PRESET_AMOUNTS = ["20", "50", "100", "200", "500"];

/** MUI Chip labels are nowrap + ellipsis by default; let translated labels wrap. */
const wrapChipSx = { height: "auto", maxWidth: "100%", "& .MuiChip-label": { whiteSpace: "normal", py: 0.4 } } as const;

const WHY_ITEMS: { title: SupportKey; desc: SupportKey; icon: React.ReactNode; bg: string; fg: string }[] = [
  { title: "why1Title", desc: "why1Desc", icon: <SpeedIcon />, bg: "#FEF3C7", fg: "#D97706" },
  { title: "why2Title", desc: "why2Desc", icon: <CameraAltIcon />, bg: "#EBF5FF", fg: "#0284C7" },
  { title: "why3Title", desc: "why3Desc", icon: <ShieldIcon />, bg: "#F0FDF4", fg: "#16A34A" },
  { title: "why4Title", desc: "why4Desc", icon: <DevicesIcon />, bg: "#FAF5FF", fg: "#9333EA" },
];

/** status: a key of "support", or "upcoming" from "common". */
const ROADMAP_ITEMS: { title: SupportKey; desc: SupportKey; status: SupportKey | "upcoming"; statusColor: string; statusBg: string }[] = [
  { title: "roadmap1Title", desc: "roadmap1Desc", status: "statusLive", statusColor: "#16A34A", statusBg: "#DCFCE7" },
  { title: "roadmap2Title", desc: "roadmap2Desc", status: "statusOngoing", statusColor: "#D97706", statusBg: "#FEF3C7" },
  { title: "roadmap3Title", desc: "roadmap3Desc", status: "statusInDev", statusColor: "#2563EB", statusBg: "#EFF6FF" },
  { title: "roadmap4Title", desc: "roadmap4Desc", status: "upcoming", statusColor: "#9333EA", statusBg: "#FAF5FF" },
];

const FAQS: { q: SupportKey; a: SupportKey }[] = [
  { q: "faq1Q", a: "faq1A" },
  { q: "faq2Q", a: "faq2A" },
  { q: "faq3Q", a: "faq3A" },
  { q: "faq4Q", a: "faq4A" },
];

const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : String(err));

export default function SupportClient() {
  const t = useT("support");
  const tc = useT("common");
  const [selectedAmount, setSelectedAmount] = useState<string>("50");
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [qrFailed, setQrFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const generateQr = async () => {
      try {
        const url = await QRCode.toDataURL(getUpiPayUrl(selectedAmount), {
          width: 400,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#FFFFFF",
          },
          errorCorrectionLevel: "M",
        });
        if (!cancelled) {
          setQrCodeUrl(url);
          setQrFailed(false);
        }
      } catch (err: unknown) {
        console.error("[support] UPI QR code generation failed:", errorMessage(err));
        if (!cancelled) setQrFailed(true);
      }
    };
    void generateQr();
    return () => {
      cancelled = true;
    };
  }, [selectedAmount]);

  const showToast = (message: string) => {
    setToastMsg(message);
    setToastOpen(true);
  };

  const handleOpenBMC = () => {
    window.open(BUY_ME_A_COFFEE_URL, "_blank", "noopener,noreferrer");
  };

  const handleCopyUpi = async (e?: React.MouseEvent) => {
    e?.stopPropagation();
    try {
      await navigator.clipboard.writeText(UPI_ID);
      showToast(t("toastUpiCopied", { upi: UPI_ID }));
    } catch (err: unknown) {
      console.error("[support] Copying the UPI ID failed:", errorMessage(err));
      showToast(t("toastUpiFallback", { upi: UPI_ID }));
    }
  };

  const handleUpiClick = () => {
    if (typeof window === "undefined") return;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = getUpiPayUrl(selectedAmount);
    } else {
      void handleCopyUpi();
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(BUY_ME_A_COFFEE_URL);
      showToast(t("toastLinkCopied"));
    } catch (err: unknown) {
      console.error("[support] Copying the Buy Me a Coffee link failed:", errorMessage(err));
      showToast(t("toastLinkFallback", { url: BUY_ME_A_COFFEE_URL }));
    }
  };

  const handleShare = async () => {
    if (typeof navigator === "undefined" || !navigator.share) {
      await handleCopyLink();
      return;
    }
    try {
      await navigator.share({
        title: t("supportDevelopment"),
        text: t("shareText"),
        url: BUY_ME_A_COFFEE_URL,
      });
    } catch (err: unknown) {
      // Closing the share sheet rejects with AbortError: nothing to report.
      if (err instanceof Error && err.name === "AbortError") return;
      console.error("[support] Web Share failed:", errorMessage(err));
      await handleCopyLink();
    }
  };

  return (
    <Box sx={{ bgcolor: "#F8FAFC", minHeight: "100vh", pb: { xs: 8, md: 12 } }}>
      {/* Toast notification */}
      <Snackbar
        open={toastOpen}
        autoHideDuration={3000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setToastOpen(false)}
          severity="success"
          sx={{ width: "100%", fontWeight: 700, borderRadius: "12px", overflowWrap: "anywhere" }}
        >
          {toastMsg}
        </Alert>
      </Snackbar>

      {/* Hero Banner with Dark Gold Glow */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #090D16 0%, #171C2D 50%, #0F172A 100%)",
          color: "#FFFFFF",
          pt: { xs: 6, md: 9 },
          pb: { xs: 8, md: 12 },
          px: 2,
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Glow orb */}
        <Box
          sx={{
            position: "absolute",
            top: "-40%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "350px",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(245, 158, 11, 0.22) 0%, rgba(234, 88, 12, 0.08) 50%, transparent 80%)",
            pointerEvents: "none",
          }}
        />

        <Container
          maxWidth="md"
          sx={{ textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <Chip
            icon={
              <AutoAwesomeIcon
                sx={{ fontSize: "16px !important", color: "#F59E0B" }}
              />
            }
            label={t("heroChip")}
            sx={{
              bgcolor: "rgba(245, 158, 11, 0.15)",
              color: "#FCD34D",
              fontWeight: 800,
              fontSize: "0.78rem",
              letterSpacing: "0.06em",
              mb: 2.5,
              border: "1px solid rgba(245, 158, 11, 0.35)",
              px: 1,
              ...wrapChipSx,
            }}
          />

          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 900,
              fontSize: { xs: "2.2rem", sm: "3rem", md: "3.5rem" },
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              overflowWrap: "break-word",
              mb: 2,
              color: "#FFFFFF",
            }}
          >
            {t("heading")}
          </Typography>

          <Typography
            variant="h5"
            component="p"
            sx={{
              color: "#E2E8F0",
              fontWeight: 700,
              fontSize: { xs: "1.05rem", md: "1.25rem" },
              mb: 2,
            }}
          >
            {t("heroSubtitle")}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#94A3B8",
              maxWidth: 680,
              mx: "auto",
              fontSize: { xs: "0.95rem", md: "1.05rem" },
              lineHeight: 1.6,
              mb: 4,
            }}
          >
            {t("heroIntro")}
          </Typography>

          {/* Quick CTA Buttons */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <Button
              onClick={handleOpenBMC}
              variant="contained"
              size="large"
              startIcon={
                <LocalCafeIcon sx={{ color: "#000000", fontSize: 24 }} />
              }
              endIcon={
                <OpenInNewIcon sx={{ color: "#000000", fontSize: 18 }} />
              }
              sx={{
                bgcolor: "#FFDD00",
                color: "#000000",
                fontWeight: 900,
                fontSize: "1.05rem",
                px: { xs: 3.5, sm: 4.5 },
                py: 1.5,
                maxWidth: "100%",
                borderRadius: "14px",
                textTransform: "none",
                boxShadow: "0 8px 24px rgba(255, 221, 0, 0.4)",
                transition: "all 0.2s ease",
                "&:hover": {
                  bgcolor: "#FFE633",
                  transform: "translateY(-2px)",
                  boxShadow: "0 12px 30px rgba(255, 221, 0, 0.55)",
                },
              }}
            >
              {t("bmcCta")}
            </Button>

            <Button
              onClick={() => void handleShare()}
              variant="outlined"
              size="large"
              startIcon={<ShareIcon />}
              sx={{
                borderColor: "rgba(255, 255, 255, 0.25)",
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: "0.95rem",
                px: 3,
                py: 1.5,
                maxWidth: "100%",
                borderRadius: "14px",
                textTransform: "none",
                bgcolor: "rgba(255, 255, 255, 0.06)",
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.12)",
                  borderColor: "#38BDF8",
                },
              }}
            >
              {t("shareCta")}
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Main Content Container */}
      <Container
        maxWidth="lg"
        sx={{ mt: { xs: -4, md: -6 }, position: "relative", zIndex: 2 }}
      >
        {/* Two-Column Section: Why Support & QR Scan */}
        <Grid container spacing={4} sx={{ mb: 5 }}>
          {/* Why Support Matters */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: "24px",
                bgcolor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                height: "100%",
              }}
            >
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                    borderRadius: "12px",
                    bgcolor: "#FEF2F2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#DC2626",
                  }}
                >
                  <FavoriteIcon />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 900,
                      color: "#0F172A",
                      fontSize: "1.35rem",
                    }}
                  >
                    {t("whyTitle")}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "#64748B", fontSize: "0.85rem" }}
                  >
                    {t("whySubtitle")}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                {WHY_ITEMS.map(({ title, desc, icon, bg, fg }) => (
                  <Box key={title} sx={{ display: "flex", gap: 2 }}>
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: "12px",
                        bgcolor: bg,
                        color: fg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {icon}
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontWeight: 800,
                          color: "#0F172A",
                          fontSize: "0.975rem",
                        }}
                      >
                        {t(title)}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "#64748B", fontSize: "0.875rem", mt: 0.3 }}
                      >
                        {t(desc)}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Paper>
          </Grid>

          {/* Direct Scan / QR Card */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: "24px",
                background: "linear-gradient(135deg, #1E1B4B 0%, #0F172A 100%)",
                color: "#FFFFFF",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                height: "100%",
                justifyContent: "center",
              }}
            >
              <Chip
                icon={<QrCode2Icon sx={{ color: "#10B981 !important" }} />}
                label={t("upiChip")}
                size="small"
                sx={{
                  bgcolor: "rgba(16, 185, 129, 0.15)",
                  color: "#34D399",
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  mb: 2,
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  ...wrapChipSx,
                }}
              />

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 900,
                  color: "#FFFFFF",
                  mb: 0.5,
                  fontSize: "1.35rem",
                }}
              >
                {t("upiTitle")}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#94A3B8",
                  fontSize: "0.85rem",
                  mb: 2,
                  maxWidth: 320,
                }}
              >
                {t("upiDesc")}
              </Typography>

              {/* Amount Selection Chips */}
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  mb: 2,
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {PRESET_AMOUNTS.map((amt) => {
                  const isSelected = selectedAmount === amt;
                  return (
                    <Button
                      key={amt}
                      size="small"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedAmount(amt)}
                      sx={{
                        minWidth: 46,
                        px: 1.2,
                        py: 0.5,
                        borderRadius: "10px",
                        bgcolor: isSelected
                          ? "#10B981"
                          : "rgba(255, 255, 255, 0.08)",
                        color: isSelected ? "#FFFFFF" : "#E2E8F0",
                        fontWeight: 800,
                        fontSize: "0.82rem",
                        border: isSelected
                          ? "1px solid #10B981"
                          : "1px solid rgba(255, 255, 255, 0.15)",
                        "&:hover": {
                          bgcolor: isSelected
                            ? "#059669"
                            : "rgba(255, 255, 255, 0.16)",
                        },
                      }}
                    >
                      {`₹${amt}`}
                    </Button>
                  );
                })}
              </Box>

              {/* QR Code Container */}
              <Box
                role="button"
                tabIndex={0}
                aria-label={t("qrPayAria", { amount: selectedAmount })}
                onClick={handleUpiClick}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleUpiClick();
                  }
                }}
                sx={{
                  p: 2,
                  bgcolor: "#FFFFFF",
                  borderRadius: "20px",
                  boxShadow: "0 14px 36px rgba(0,0,0,0.4)",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  mb: 2,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid rgba(255, 255, 255, 0.2)",
                  "&:hover": {
                    transform: "translateY(-3px) scale(1.02)",
                    boxShadow: "0 18px 42px rgba(16, 185, 129, 0.3)",
                  },
                }}
              >
                {qrCodeUrl ? (
                  <Box
                    component="img"
                    src={qrCodeUrl}
                    alt={t("qrAlt")}
                    sx={{
                      width: { xs: 175, sm: 185 },
                      height: { xs: 175, sm: 185 },
                      display: "block",
                      borderRadius: "10px",
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: 185,
                      height: 185,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      p: 1,
                    }}
                  >
                    <Typography
                      variant="caption"
                      role={qrFailed ? "alert" : "status"}
                      sx={{ color: qrFailed ? "#B91C1C" : "#64748B", fontWeight: 700 }}
                    >
                      {qrFailed ? t("qrError") : t("qrGenerating")}
                    </Typography>
                  </Box>
                )}
              </Box>

              {/* UPI ID Pill Box with One-Click Copy */}
              <Box
                sx={{
                  mb: 1.5,
                  px: 2,
                  py: 1,
                  bgcolor: "rgba(255, 255, 255, 0.07)",
                  borderRadius: "14px",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1.5,
                  maxWidth: 320,
                  width: "100%",
                }}
              >
                <Box sx={{ textAlign: "left", minWidth: 0, flex: "1 1 160px" }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#94A3B8",
                      fontSize: "0.7rem",
                      display: "block",
                    }}
                  >
                    {t("upiIdLabel")}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#FFDD00",
                      fontFamily: "monospace",
                      fontWeight: 800,
                      fontSize: { xs: "0.82rem", sm: "0.92rem" },
                      overflowWrap: "anywhere",
                    }}
                  >
                    {UPI_ID}
                  </Typography>
                </Box>

                <Tooltip title={t("copyUpiTooltip")}>
                  <Button
                    onClick={(e) => void handleCopyUpi(e)}
                    size="small"
                    variant="contained"
                    aria-label={t("copyUpiTooltip")}
                    startIcon={
                      <ContentCopyIcon sx={{ fontSize: "14px !important" }} />
                    }
                    sx={{
                      minWidth: "auto",
                      flexShrink: 0,
                      bgcolor: "#FFDD00",
                      color: "#000000",
                      fontWeight: 800,
                      fontSize: "0.75rem",
                      px: 1.5,
                      py: 0.5,
                      borderRadius: "8px",
                      textTransform: "none",
                      boxShadow: "0 2px 8px rgba(255, 221, 0, 0.3)",
                      "&:hover": { bgcolor: "#FFE633" },
                    }}
                  >
                    {tc("copy")}
                  </Button>
                </Tooltip>
              </Box>

              <Typography
                variant="caption"
                sx={{ color: "#94A3B8", fontSize: "0.75rem" }}
              >
                {t("upiApps")}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Feature Development Roadmap Section */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4, md: 5 },
            borderRadius: "24px",
            bgcolor: "#FFFFFF",
            border: "1px solid #E2E8F0",
            mb: 5,
          }}
        >
          <Box sx={{ mb: 4, textAlign: { xs: "left", sm: "center" } }}>
            <Chip
              label={t("roadmapChip")}
              size="small"
              sx={{
                bgcolor: "#EFF6FF",
                color: "#2563EB",
                fontWeight: 800,
                fontSize: "0.75rem",
                mb: 1,
                ...wrapChipSx,
              }}
            />
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                color: "#0F172A",
                fontSize: { xs: "1.45rem", sm: "1.85rem" },
              }}
            >
              {t("roadmapTitle")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748B", mt: 0.5 }}>
              {t("roadmapDesc")}
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {ROADMAP_ITEMS.map(({ title, desc, status, statusColor, statusBg }) => (
              <Grid size={{ xs: 12, sm: 6 }} key={title}>
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: "16px",
                    bgcolor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    height: "100%",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#0F172A",
                        fontSize: "0.98rem",
                        flex: "1 1 180px",
                        minWidth: 0,
                      }}
                    >
                      {t(title)}
                    </Typography>
                    <Chip
                      label={status === "upcoming" ? tc("upcoming") : t(status)}
                      size="small"
                      sx={{
                        bgcolor: statusBg,
                        color: statusColor,
                        fontWeight: 800,
                        fontSize: "0.7rem",
                        minHeight: 22,
                        ...wrapChipSx,
                      }}
                    />
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#64748B",
                      fontSize: "0.85rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {t(desc)}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* FAQs */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4, md: 5 },
            borderRadius: "24px",
            bgcolor: "#FFFFFF",
            border: "1px solid #E2E8F0",
            mb: 5,
          }}
        >
          <Box sx={{ mb: 3, textAlign: "center" }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                color: "#0F172A",
                fontSize: { xs: "1.4rem", sm: "1.75rem" },
              }}
            >
              {t("faqTitle")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748B", mt: 0.5 }}>
              {t("faqDesc")}
            </Typography>
          </Box>

          <Box sx={{ maxWidth: 800, mx: "auto" }}>
            {FAQS.map(({ q, a }) => (
              <Accordion
                key={q}
                elevation={0}
                sx={{
                  border: "1px solid #E2E8F0",
                  borderRadius: "14px !important",
                  mb: 1.5,
                  "&:before": { display: "none" },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{ "& .MuiAccordionSummary-content": { minWidth: 0 } }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#0F172A",
                      fontSize: "0.95rem",
                      overflowWrap: "break-word",
                    }}
                  >
                    {t(q)}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ pt: 0 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#475569",
                      lineHeight: 1.6,
                      fontSize: "0.9rem",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {t(a, { upi: UPI_ID })}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Paper>

        {/* Heartfelt Note */}
        <Box
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: "20px",
            bgcolor: "#FEF2F2",
            border: "1px solid #FECACA",
            textAlign: "center",
            maxWidth: 700,
            mx: "auto",
          }}
        >
          <FavoriteIcon sx={{ color: "#DC2626", fontSize: 32, mb: 1 }} />
          <Typography
            variant="h6"
            sx={{ fontWeight: 900, color: "#991B1B", mb: 0.5 }}
          >
            {t("thanksTitle")}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#7F1D1D", lineHeight: 1.6, fontSize: "0.925rem" }}
          >
            {t("thanksText")}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
