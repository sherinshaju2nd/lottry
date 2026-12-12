"use client";

import React, { useState, useSyncExternalStore } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import TelegramIcon from "@mui/icons-material/Telegram";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ShareIcon from "@mui/icons-material/Share";
import CheckIcon from "@mui/icons-material/Check";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import InstagramIcon from "@mui/icons-material/Instagram";
import LotteryImagePostModal from "@/components/LotteryImagePostModal";
import { trackEvent } from "@/lib/analytics";
import { fixAmountSeparators } from "@/lib/drawInsights";
import type { LotteryPostImageOptions } from "@/lib/lotteryImageGenerator";
import { useLocale, useT } from "@/lib/i18n/client";
import { SITE_URL, type Locale } from "@/lib/i18n/config";
import { formatIsoDate } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { localizedUrl, stripLocale } from "@/lib/i18n/paths";

type ShareDrawResult = LotteryPostImageOptions["drawResult"];
type ShareLotteryInfo = LotteryPostImageOptions["lotteryInfo"];

interface ShareButtonsProps {
  /** Share title. Omit it to build a localized one from drawResult, or to use the page title. */
  title?: string;
  /** Share text. Omit it to build a localized one from drawResult, or to use a generic line. */
  text?: string;
  /** Page to share. Paths and site URLs are moved to the page language. Defaults to the current URL. */
  url?: string;
  pdfUrl?: string;
  variant?: "compact" | "full" | "inline";
  drawResult?: ShareDrawResult;
  lotteryInfo?: ShareLotteryInfo;
}

/**
 * A path ("/karunya/2026-12-12") or a site URL ("https://www.keralalotteryresultstoday.in/karunya")
 * → the absolute URL of that page in `locale`. Other URLs are returned unchanged.
 */
export const localizeShareUrl = (locale: Locale, url: string): string => {
  const isPath = url.startsWith("/") && !url.startsWith("//");
  if (!isPath && !url.startsWith(SITE_URL)) return url;
  const rest = isPath ? url : url.slice(SITE_URL.length);
  return localizedUrl(locale, stripLocale(rest.startsWith("/") ? rest : `/${rest}`));
};

const noopSubscribe = () => () => undefined;

/** Localized share title/text for a draw, or null when there is no draw. */
const useDrawShareCopy = (drawResult: ShareDrawResult, lotteryInfo: ShareLotteryInfo) => {
  const locale = useLocale();
  const t = useT("widgets");
  const tc = useT("common");
  if (!drawResult?.draw_code && !drawResult?.draw_name) return null;
  const code = drawResult.draw_code ?? "";
  const lottery = getLotteryName(locale, code || drawResult.lottery_code, drawResult.draw_name ?? lotteryInfo?.name);
  const date = drawResult.draw_date ? formatIsoDate(locale, drawResult.draw_date) : tc("today");
  const amount = fixAmountSeparators(drawResult.prizes?.amounts?.["1st"]) ?? `₹1 ${tc("crore")}`;
  const ticket = drawResult.first?.ticket?.trim() || tc("resultPending");
  return {
    title: t("shareDrawTitle", { lottery, code, date }),
    text: t("shareDrawText", { lottery, code, date, amount, ticket }),
  };
};

const fullButtonSx = (bgcolor: string, hover: string, shadow?: string) => ({
  bgcolor,
  color: "#FFFFFF",
  fontWeight: 800,
  fontSize: "0.825rem",
  lineHeight: 1.25,
  textTransform: "none",
  borderRadius: "10px",
  py: 1,
  ...(shadow ? { boxShadow: shadow } : {}),
  "&:hover": { bgcolor: hover },
});

const compactButtonSx = (bgcolor: string, hover: string) => ({
  bgcolor,
  color: "#FFFFFF",
  "&:hover": { bgcolor: hover },
  width: 36,
  height: 36,
});

export default function ShareButtons({
  title,
  text,
  url,
  pdfUrl,
  variant = "full",
  drawResult,
  lotteryInfo,
}: ShareButtonsProps) {
  const locale = useLocale();
  const t = useT("widgets");
  const tc = useT("common");
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<{ message: string; severity: "success" | "error" } | null>(null);
  const [imageModalOpen, setImageModalOpen] = useState(false);

  const drawCopy = useDrawShareCopy(drawResult, lotteryInfo);
  const pageUrl = useSyncExternalStore(
    noopSubscribe,
    () => window.location.href,
    () => "",
  );
  const pageTitle = useSyncExternalStore(
    noopSubscribe,
    () => document.title,
    () => "",
  );

  const currentUrl = url ? localizeShareUrl(locale, url) : pageUrl || localizedUrl(locale, "/");
  const shareTitle = title ?? drawCopy?.title ?? (pageTitle || t("shareDefaultTitle"));
  const shareText = text ?? drawCopy?.text ?? t("shareDefaultText");

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(currentUrl);
      } else {
        const textField = document.createElement("textarea");
        textField.value = currentUrl;
        document.body.appendChild(textField);
        textField.select();
        document.execCommand("copy");
        textField.remove();
      }
      setCopied(true);
      setToast({ message: t("linkCopied"), severity: "success" });
      setTimeout(() => setCopied(false), 3000);
    } catch (err: unknown) {
      console.error("[ShareButtons] copy link failed:", err instanceof Error ? err.message : String(err));
      setToast({ message: t("copyLinkFailed"), severity: "error" });
    }
  };

  const handleNativeShare = async () => {
    if (!navigator.share) {
      await handleCopyLink();
      return;
    }
    try {
      await navigator.share({ title: shareTitle, text: `${shareText}\n${shareTitle}`, url: currentUrl });
      trackEvent({ name: "share", params: { method: "native", content_type: "page", item_id: currentUrl } });
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") return;
      console.error("[ShareButtons] native share failed:", err instanceof Error ? err.message : String(err));
      await handleCopyLink();
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `📢 *${shareTitle}*\n${shareText}\n\n${t("shareWhatsappCta", { url: currentUrl })}`,
  )}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(
    `📢 ${shareTitle}\n${shareText}`,
  )}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(
    `📢 ${shareTitle}\n${shareText}`,
  )}`;

  const imageModal = (
    <LotteryImagePostModal
      open={imageModalOpen}
      onClose={() => setImageModalOpen(false)}
      drawResult={drawResult}
      lotteryInfo={lotteryInfo}
      siteUrl={currentUrl}
    />
  );

  const toastBar = (
    <Snackbar
      open={Boolean(toast)}
      autoHideDuration={2500}
      onClose={() => setToast(null)}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert severity={toast?.severity ?? "success"} sx={{ width: "100%", fontWeight: 700 }}>
        {toast?.message}
      </Alert>
    </Snackbar>
  );

  if (variant === "compact") {
    return (
      <>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 1, flexWrap: "wrap" }}>
          <Tooltip title={t("shareOnWhatsapp")}>
            <IconButton
              component="a"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={compactButtonSx("#25D366", "#1EBE5D")}
              size="small"
              aria-label={t("shareOnWhatsapp")}
            >
              <WhatsAppIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title={t("shareOnTelegram")}>
            <IconButton
              component="a"
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={compactButtonSx("#229ED9", "#1B87BA")}
              size="small"
              aria-label={t("shareOnTelegram")}
            >
              <TelegramIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          {pdfUrl && (
            <Tooltip title={t("downloadResultPdf")}>
              <IconButton
                component="a"
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                sx={compactButtonSx("#DC2626", "#B91C1C")}
                size="small"
                aria-label={t("downloadResultPdf")}
              >
                <PictureAsPdfIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
        {toastBar}
        {imageModal}
      </>
    );
  }

  return (
    <>
      <Box
        sx={{
          bgcolor: "#F9FAFB",
          border: "1px solid #E5E7EB",
          borderRadius: "16px",
          p: { xs: 2, sm: 2.5 },
          mt: 3,
          mb: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1.5,
            mb: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
            <ShareIcon sx={{ color: "#0B3C5D", fontSize: "1.3rem", flexShrink: 0 }} />
            <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 800, color: "#111827", fontSize: "1rem" }}>
              {t("shareSectionTitle")}
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 600 }}>
            {t("shareSectionHint")}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(3, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
              lg: "repeat(7, minmax(0, 1fr))",
            },
            gap: 1.25,
          }}
        >
          {/* Instagram & FB post JPG generator: desktop only */}
          <Button
            onClick={() => setImageModalOpen(true)}
            startIcon={<InstagramIcon />}
            sx={{
              ...fullButtonSx("transparent", "transparent", "0 2px 8px rgba(221,42,123,0.3)"),
              display: { xs: "none", md: "inline-flex" },
              background: "linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)",
              "&:hover": {
                background: "linear-gradient(45deg, #E0731E, #C8206C, #6E2A96)",
                transform: "translateY(-1px)",
              },
            }}
          >
            {t("shareInstaFbJpg")}
          </Button>

          <Button
            component="a"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<WhatsAppIcon />}
            sx={fullButtonSx("#25D366", "#1EBE5D", "0 2px 6px rgba(37,211,102,0.25)")}
          >
            WhatsApp
          </Button>

          <Button
            component="a"
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<TelegramIcon />}
            sx={fullButtonSx("#229ED9", "#1B87BA", "0 2px 6px rgba(34,158,217,0.25)")}
          >
            Telegram
          </Button>

          <Button
            component="a"
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<FacebookIcon />}
            sx={fullButtonSx("#1877F2", "#0C63D4", "0 2px 6px rgba(24,119,242,0.25)")}
          >
            Facebook
          </Button>

          <Button
            component="a"
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<XIcon />}
            sx={fullButtonSx("#000000", "#333333", "0 2px 6px rgba(0,0,0,0.25)")}
          >
            X (Twitter)
          </Button>

          <Button
            onClick={handleCopyLink}
            startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
            sx={{
              ...fullButtonSx(copied ? "#0B3C5D" : "#FFFFFF", copied ? "#0F2C59" : "#F3F4F6"),
              color: copied ? "#FFFFFF" : "#374151",
              border: "1px solid #D1D5DB",
            }}
          >
            {copied ? tc("copied") : t("copyLink")}
          </Button>

          <Button
            onClick={handleNativeShare}
            startIcon={<ShareIcon />}
            sx={fullButtonSx("#0B3C5D", "#0F2C59", "0 2px 6px rgba(11,60,93,0.25)")}
          >
            {t("moreShare")}
          </Button>
        </Box>

        {toastBar}
      </Box>

      {imageModal}
    </>
  );
}
