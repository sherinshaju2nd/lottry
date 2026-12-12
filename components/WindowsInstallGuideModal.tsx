"use client";

import React, { useState, useEffect } from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import GetAppIcon from "@mui/icons-material/GetApp";
import DesktopWindowsIcon from "@mui/icons-material/DesktopWindows";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";
import { renderInlineBold } from "./AiFormattedText";
import { WindowsIcon } from "./DownloadAppModal";

interface WindowsInstallGuideModalProps {
  open?: boolean;
  onClose?: () => void;
}

interface DeferredPwaPrompt {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type PwaWindow = Window & { deferredPwaPrompt?: DeferredPwaPrompt };

interface GuideStep {
  title: MessageKey<"ai">;
  text: MessageKey<"ai">;
  badge: string;
  hover: string;
  icon?: React.ReactElement;
}

const STEPS: GuideStep[] = [
  {
    title: "winStep1Title",
    text: "winStep1Text",
    badge: "#0284C7",
    hover: "#38BDF8",
    icon: (
      <Box sx={{ bgcolor: "rgba(56, 189, 248, 0.2)", color: "#38BDF8", p: 0.4, borderRadius: "6px", display: "inline-flex" }}>
        <DesktopWindowsIcon sx={{ fontSize: 18 }} />
      </Box>
    ),
  },
  {
    title: "winStep2Title",
    text: "winStep2Text",
    badge: "#10B981",
    hover: "#10B981",
    icon: (
      <Box sx={{ bgcolor: "rgba(16, 185, 129, 0.2)", color: "#34D399", p: 0.4, borderRadius: "6px", display: "inline-flex" }}>
        <MoreVertIcon sx={{ fontSize: 18 }} />
      </Box>
    ),
  },
  { title: "winStep3Title", text: "winStep3Text", badge: "#D97706", hover: "#F59E0B" },
];

const BENEFITS: MessageKey<"ai">[] = ["installLiveSync", "winStandalone", "installNoStorage", "winPin"];

export default function WindowsInstallGuideModal({
  open: controlledOpen,
  onClose: controlledOnClose,
}: WindowsInstallGuideModalProps) {
  const t = useT("ai");
  const tc = useT("common");
  const [internalOpen, setInternalOpen] = useState(false);
  const [canPromptDirectly, setCanPromptDirectly] = useState(false);
  const [installSuccess, setInstallSuccess] = useState(false);

  // Allow both controlled prop and global event bus
  const isOpen = controlledOpen ?? internalOpen;

  const handleClose = () => {
    if (controlledOnClose) {
      controlledOnClose();
    } else {
      setInternalOpen(false);
    }
  };

  useEffect(() => {
    const hasPrompt = () => Boolean((window as PwaWindow).deferredPwaPrompt);

    const handleOpenEvent = () => {
      setInternalOpen(true);
      setCanPromptDirectly(hasPrompt());
    };
    const handlePwaReady = () => setCanPromptDirectly(true);

    // The prompt may already have been captured before this lazily loaded widget mounted.
    const initialCheck = window.setTimeout(() => setCanPromptDirectly(hasPrompt()), 0);
    window.addEventListener("open-windows-install-guide", handleOpenEvent);
    window.addEventListener("pwa-install-ready", handlePwaReady);
    return () => {
      window.clearTimeout(initialCheck);
      window.removeEventListener("open-windows-install-guide", handleOpenEvent);
      window.removeEventListener("pwa-install-ready", handlePwaReady);
    };
  }, []);

  const handleDirectInstall = async () => {
    const win = window as PwaWindow;
    if (!win.deferredPwaPrompt) return;
    try {
      await win.deferredPwaPrompt.prompt();
      const choice = await win.deferredPwaPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setInstallSuccess(true);
        win.deferredPwaPrompt = undefined;
        setTimeout(handleClose, 1500);
      }
    } catch (err: unknown) {
      console.warn("[WindowsInstallGuideModal] PWA prompt error:", err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: { xs: "20px", sm: "24px" },
            p: { xs: 2, sm: 3 },
            m: { xs: 1.5, sm: 4 },
            width: { xs: "calc(100% - 24px)", sm: "calc(100% - 64px)" },
            background: "linear-gradient(160deg, #0A2540 0%, #0F172A 100%)",
            color: "#FFFFFF",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            boxShadow: "0 25px 60px -12px rgba(0, 0, 0, 0.6)",
            position: "relative",
            overflow: "hidden",
            maxHeight: "92vh",
          },
        },
      }}
    >
      {/* Decorative Glow */}
      <Box
        sx={{
          position: "absolute",
          top: -60,
          right: -60,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 164, 239, 0.25) 0%, rgba(0,0,0,0) 70%)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -60,
          left: -60,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, rgba(0,0,0,0) 70%)",
          pointerEvents: "none",
        }}
      />

      <IconButton
        onClick={handleClose}
        size="small"
        aria-label={tc("close")}
        sx={{
          position: "absolute",
          right: 14,
          top: 14,
          color: "#94A3B8",
          bgcolor: "rgba(255, 255, 255, 0.08)",
          "&:hover": { bgcolor: "rgba(255, 255, 255, 0.18)", color: "#FFFFFF" },
          zIndex: 3,
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>

      <DialogContent sx={{ p: { xs: 0.5, sm: 1 }, zIndex: 1 }}>
        {/* Header with App Icon */}
        <Box sx={{ textAlign: "center", mt: 1, mb: 2.5 }}>
          <Box
            sx={{
              display: "inline-flex",
              p: 0.75,
              borderRadius: "22px",
              bgcolor: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
              mb: 1.5,
            }}
          >
            <Box
              component="img"
              src="/logo-round-192.png"
              alt={t("logoAlt")}
              sx={{ width: 64, height: 64, borderRadius: "18px" }}
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mb: 1, flexWrap: "wrap" }}>
            <Chip
              icon={<WindowsIcon size={16} />}
              label="Windows 10 / 11 PC"
              size="small"
              sx={{
                bgcolor: "rgba(0, 164, 239, 0.2)",
                color: "#38BDF8",
                fontWeight: 800,
                fontSize: "0.75rem",
                border: "1px solid rgba(56, 189, 248, 0.3)",
              }}
            />
            <Chip
              label={t("winBadge")}
              size="small"
              sx={{
                height: "auto",
                minHeight: 24,
                maxWidth: "100%",
                bgcolor: "#10B981",
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: "0.75rem",
                "& .MuiChip-label": { whiteSpace: "normal", py: 0.3 },
              }}
            />
          </Box>

          <Typography
            variant="h5"
            component="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: "1.2rem", sm: "1.5rem" },
              letterSpacing: "-0.02em",
              lineHeight: 1.3,
              color: "#FFFFFF",
            }}
          >
            {t("winTitle")}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#38BDF8",
              fontWeight: 700,
              mt: 0.5,
              fontSize: "0.875rem",
            }}
          >
            {t("winSubtitle")}
          </Typography>
        </Box>

        {/* Direct One-Click Install Banner (if prompt available) */}
        {canPromptDirectly && !installSuccess && (
          <Box
            sx={{
              mb: 2.5,
              p: 2,
              borderRadius: "16px",
              background: "linear-gradient(135deg, #0078D7 0%, #005A9E 100%)",
              border: "1px solid #60A5FA",
              boxShadow: "0 8px 24px rgba(0, 120, 215, 0.4)",
              textAlign: "center",
            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#FFFFFF", mb: 0.5 }}>
              {t("winDirectTitle")}
            </Typography>
            <Typography variant="caption" sx={{ color: "#E0F2FE", display: "block", mb: 1.5 }}>
              {t("winDirectText")}
            </Typography>
            <Button
              onClick={() => void handleDirectInstall()}
              variant="contained"
              fullWidth
              startIcon={<GetAppIcon />}
              sx={{
                bgcolor: "#10B981",
                color: "#FFFFFF",
                fontWeight: 900,
                fontSize: "0.95rem",
                lineHeight: 1.35,
                py: 1.2,
                borderRadius: "12px",
                textTransform: "none",
                "&:hover": { bgcolor: "#059669" },
              }}
            >
              {t("winInstallNow")}
            </Button>
          </Box>
        )}

        {installSuccess && (
          <Box
            role="status"
            sx={{
              mb: 2.5,
              p: 2,
              borderRadius: "16px",
              bgcolor: "#065F46",
              border: "1px solid #10B981",
              textAlign: "center",
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#FFFFFF" }}>
              {t("winSuccessTitle")}
            </Typography>
            <Typography variant="caption" sx={{ color: "#D1FAE5" }}>
              {t("winSuccessText")}
            </Typography>
          </Box>
        )}

        {/* 3 Step Cards for Chrome / Edge on Windows */}
        <Box component="ol" sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 2.5, mt: 0, p: 0, listStyle: "none" }}>
          {STEPS.map((step, idx) => (
            <Box
              component="li"
              key={step.title}
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "16px",
                p: 2,
                border: "1px solid rgba(255, 255, 255, 0.1)",
                display: "flex",
                alignItems: "flex-start",
                gap: 2,
                transition: "all 0.2s ease",
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.08)",
                  borderColor: step.hover,
                },
              }}
            >
              <Box
                aria-hidden
                sx={{
                  bgcolor: step.badge,
                  color: "#FFFFFF",
                  width: 36,
                  height: 36,
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: "1rem",
                  flexShrink: 0,
                }}
              >
                {idx + 1}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                  <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 800, color: "#FFFFFF", fontSize: "0.95rem", lineHeight: 1.35 }}>
                    {t(step.title)}
                  </Typography>
                  {step.icon && <Box sx={{ display: "inline-flex", flexShrink: 0 }}>{step.icon}</Box>}
                </Box>
                <Typography variant="body2" sx={{ color: "#CBD5E1", fontSize: "0.825rem", lineHeight: 1.5 }}>
                  {renderInlineBold(t(step.text), "#FFFFFF")}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Benefits Grid */}
        <Box
          sx={{
            bgcolor: "rgba(0, 0, 0, 0.25)",
            borderRadius: "14px",
            p: 1.75,
            border: "1px solid rgba(255, 255, 255, 0.08)",
            mb: 2.5,
          }}
        >
          <Grid container spacing={1}>
            {BENEFITS.map((key) => (
              <Grid key={key} size={{ xs: 12, sm: 6 }}>
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 0.75 }}>
                  <CheckCircleIcon sx={{ color: "#10B981", fontSize: 16, mt: "1px", flexShrink: 0 }} />
                  <Typography variant="caption" sx={{ color: "#E2E8F0", fontWeight: 700, fontSize: "0.75rem", lineHeight: 1.4 }}>
                    {t(key)}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Bottom Done Button */}
        <Button
          onClick={handleClose}
          variant="contained"
          fullWidth
          sx={{
            bgcolor: "#0078D7",
            color: "#FFFFFF",
            fontWeight: 800,
            fontSize: "0.95rem",
            lineHeight: 1.35,
            py: 1.2,
            borderRadius: "12px",
            textTransform: "none",
            boxShadow: "0 8px 20px rgba(0, 120, 215, 0.35)",
            "&:hover": { bgcolor: "#005A9E" },
          }}
        >
          {t("winDone")}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
