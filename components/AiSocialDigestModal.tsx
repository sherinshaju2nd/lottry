"use client";

import React, { useCallback, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import TelegramIcon from "@mui/icons-material/Telegram";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import type { SocialMediaDigest } from "@/lib/gemini";
import { LOCALE_META } from "@/lib/i18n/config";
import { useLocale, useT } from "@/lib/i18n/client";
import { localizedUrl } from "@/lib/i18n/paths";
import type { MessageKey } from "@/lib/i18n/messages";

interface AiSocialDigestModalProps {
  open: boolean;
  onClose: () => void;
  drawCode?: string;
  drawDate?: string;
}

type Platform = "whatsapp" | "telegram";

/** One tab per AI-written post. The posts themselves stay in the language Gemini wrote them in. */
interface DigestTab {
  key: string;
  field: "whatsapp_malayalam" | "whatsapp_english" | "telegram_post";
  platform: Platform;
  /** Tab label: a translated key, or a fixed "WhatsApp (language)" label. */
  label: { key: MessageKey<"ai"> } | { text: string };
  shareKey: MessageKey<"ai">;
  paper: { bg: string; border: string; color: string };
}

const DIGEST_TABS: DigestTab[] = [
  {
    key: "wa_ml",
    field: "whatsapp_malayalam",
    platform: "whatsapp",
    label: { text: `WhatsApp (${LOCALE_META.ml.nativeName})` },
    shareKey: "shareWhatsAppStatus",
    paper: { bg: "#E7F8EE", border: "#A7F3D0", color: "#064E3B" },
  },
  {
    key: "wa_en",
    field: "whatsapp_english",
    platform: "whatsapp",
    label: { text: `WhatsApp (${LOCALE_META.en.nativeName})` },
    shareKey: "shareWhatsApp",
    paper: { bg: "#F8FAFC", border: "#E2E8F0", color: "#1E293B" },
  },
  {
    key: "tg",
    field: "telegram_post",
    platform: "telegram",
    label: { key: "telegramPost" },
    shareKey: "shareTelegram",
    paper: { bg: "#F0F9FF", border: "#BAE6FD", color: "#0369A1" },
  },
];

const PLATFORM_STYLE: Record<Platform, { icon: React.ReactElement; color: string; hover: string }> = {
  whatsapp: { icon: <WhatsAppIcon />, color: "#25D366", hover: "#1EBE5D" },
  telegram: { icon: <TelegramIcon />, color: "#0088cc", hover: "#0077b5" },
};

const shareUrl = (platform: Platform, text: string, siteUrl: string) =>
  platform === "whatsapp"
    ? `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`
    : `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${encodeURIComponent(text)}`;

export default function AiSocialDigestModal({ open, onClose, drawCode, drawDate }: AiSocialDigestModalProps) {
  const t = useT("ai");
  const tc = useT("common");
  const homeUrl = localizedUrl(useLocale(), "/");
  const [currentTab, setCurrentTab] = useState<number>(0);
  const [digest, setDigest] = useState<SocialMediaDigest | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  const loadDigest = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const params = drawCode ? `?${new URLSearchParams({ code: drawCode, date: drawDate ?? "" })}` : "";
      const res = await fetch(`/api/ai/digest${params}`);
      const data: { success?: boolean; digest?: SocialMediaDigest; error?: string } = await res.json();
      if (!data.success || !data.digest) throw new Error(data.error ?? `Digest request failed (${res.status})`);
      setDigest(data.digest);
    } catch (err: unknown) {
      console.error("[AiSocialDigestModal] digest failed:", err instanceof Error ? err.message : String(err));
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, [drawCode, drawDate]);

  useEffect(() => {
    if (!open) return;
    // Fetch runs outside the effect body so state updates happen after the request, not synchronously.
    const timer = window.setTimeout(() => void loadDigest(), 0);
    return () => window.clearTimeout(timer);
  }, [open, loadDigest]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    } catch (err: unknown) {
      console.warn("[AiSocialDigestModal] copy failed:", err instanceof Error ? err.message : String(err));
    }
  };

  const playVoiceScript = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    // The audio script is always written in Malayalam.
    utterance.lang = LOCALE_META.ml.bcp47;
    window.speechSynthesis.speak(utterance);
  };

  const activeTab = DIGEST_TABS[currentTab] ?? DIGEST_TABS[0];
  const activeText = digest?.[activeTab.field] ?? "";
  const platform = PLATFORM_STYLE[activeTab.platform];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: "20px", overflow: "hidden", m: { xs: 1.5, sm: 4 }, width: { xs: "calc(100% - 24px)", sm: "calc(100% - 64px)" } } } }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
          bgcolor: "#0B3C5D",
          color: "#FFF",
          py: 2,
          px: { xs: 2, sm: 3 },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
          <AutoAwesomeIcon sx={{ color: "#FFD700", flexShrink: 0 }} />
          <Typography variant="subtitle1" component="span" sx={{ fontWeight: 800, lineHeight: 1.3 }}>
            {t("digestTitle")}
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small" aria-label={tc("close")} sx={{ color: "#FFF", flexShrink: 0 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
        {isLoading ? (
          <Box sx={{ p: { xs: 3, sm: 6 }, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <CircularProgress sx={{ color: "#0B3C5D" }} />
            <Typography variant="body2" sx={{ color: "#64748B", fontWeight: 700, textAlign: "center" }}>
              {t("digestLoading")}
            </Typography>
          </Box>
        ) : hasError ? (
          <Alert
            severity="error"
            sx={{ my: 2, borderRadius: "10px" }}
            action={
              <Button color="inherit" size="small" onClick={() => void loadDigest()} sx={{ fontWeight: 700 }}>
                {tc("retry")}
              </Button>
            }
          >
            {t("digestError")}
          </Alert>
        ) : digest ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {/* Platform tabs (labels wrap on narrow phones) */}
            <Tabs
              value={currentTab}
              onChange={(_, val: number) => setCurrentTab(val)}
              variant="fullWidth"
              sx={{
                borderBottom: "1px solid #E2E8F0",
                "& .MuiTab-root": { fontWeight: 800, textTransform: "none", minWidth: 0, px: 1, lineHeight: 1.25 },
              }}
            >
              {DIGEST_TABS.map((tab) => (
                <Tab
                  key={tab.key}
                  icon={tab.platform === "whatsapp" ? <WhatsAppIcon sx={{ color: "#25D366" }} /> : <TelegramIcon sx={{ color: "#0088cc" }} />}
                  iconPosition="start"
                  label={"key" in tab.label ? t(tab.label.key) : tab.label.text}
                />
              ))}
            </Tabs>

            <Box sx={{ pt: 2 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  bgcolor: activeTab.paper.bg,
                  border: `1px solid ${activeTab.paper.border}`,
                  borderRadius: "14px",
                  whiteSpace: "pre-line",
                  fontFamily: "inherit",
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                  color: activeTab.paper.color,
                  maxHeight: 250,
                  overflowY: "auto",
                  mb: 2,
                }}
              >
                {activeText}
              </Paper>
              <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 1.5 }}>
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={platform.icon}
                  onClick={() => window.open(shareUrl(activeTab.platform, activeText, homeUrl),"_blank", "noopener,noreferrer")}
                  sx={{ bgcolor: platform.color, color: "#FFF", fontWeight: 800, lineHeight: 1.3, "&:hover": { bgcolor: platform.hover } }}
                >
                  {t(activeTab.shareKey)}
                </Button>
                <Button
                  variant="outlined"
                  startIcon={copiedKey === activeTab.key ? <CheckCircleIcon color="success" /> : <ContentCopyIcon />}
                  onClick={() => void handleCopy(activeText, activeTab.key)}
                  sx={{ fontWeight: 700, flexShrink: 0 }}
                >
                  {copiedKey === activeTab.key ? tc("copied") : tc("copy")}
                </Button>
              </Box>
            </Box>

            {/* Audio voice script preview */}
            {digest.short_audio_script_ml && (
              <Box sx={{ mt: 1, p: 2, bgcolor: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: "12px" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: "#92400E" }}>
                    {t("audioScript", { language: LOCALE_META.ml.nativeName })}
                  </Typography>
                  <Button
                    size="small"
                    startIcon={<VolumeUpIcon />}
                    onClick={() => playVoiceScript(digest.short_audio_script_ml)}
                    sx={{ textTransform: "none", fontWeight: 700, color: "#92400E" }}
                  >
                    {t("listen")}
                  </Button>
                </Box>
                <Typography variant="body2" lang="ml" sx={{ color: "#78350F", mt: 0.5, fontStyle: "italic" }}>
                  &ldquo;{digest.short_audio_script_ml}&rdquo;
                </Typography>
              </Box>
            )}
          </Box>
        ) : null}
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} sx={{ fontWeight: 700, color: "#64748B" }}>
          {tc("close")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
