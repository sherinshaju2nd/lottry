"use client";

import React, { useEffect, useMemo, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import CircularProgress from "@mui/material/CircularProgress";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";
import ShareIcon from "@mui/icons-material/Share";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import InstagramIcon from "@mui/icons-material/Instagram";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CollectionsIcon from "@mui/icons-material/Collections";
import {
  generateLotteryPostPages,
  downloadLotteryPostSlide,
  downloadAllLotteryPostSlides,
  shareLotteryPostImage,
  type InstagramPostPage,
  type LotteryPostImageOptions,
  type LotteryImageFormat,
} from "@/lib/lotteryImageGenerator";
import SocialPostMetadataBox from "@/components/SocialPostMetadataBox";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatIsoDate } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";

interface LotteryImagePostModalProps {
  open: boolean;
  onClose: () => void;
  drawResult?: LotteryPostImageOptions["drawResult"];
  lotteryInfo?: LotteryPostImageOptions["lotteryInfo"];
  siteUrl?: string;
}

/** The text drawn on the image stays English (lib/lotteryImageGenerator); only the modal UI is translated. */
const FORMAT: LotteryImageFormat = "story";

const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : String(err));

interface RenderResult {
  options: LotteryPostImageOptions;
  pages: InstagramPostPage[];
}

const navButtonSx = {
  color: "#38BDF8",
  borderColor: "rgba(56, 189, 248, 0.4)",
  fontWeight: 700,
  textTransform: "none",
  lineHeight: 1.2,
  "&.Mui-disabled": { color: "#475569", borderColor: "rgba(255,255,255,0.08)" },
} as const;

const actionButtonSx = {
  borderRadius: "10px",
  px: 2,
  py: 1,
  textTransform: "none",
  lineHeight: 1.25,
} as const;

export default function LotteryImagePostModal({
  open,
  onClose,
  drawResult,
  lotteryInfo,
  siteUrl,
}: LotteryImagePostModalProps) {
  const locale = useLocale();
  const t = useT("widgets");
  const tc = useT("common");
  const [result, setResult] = useState<RenderResult | null>(null);
  const [activePageIndex, setActivePageIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const options = useMemo<LotteryPostImageOptions>(
    () => ({
      drawResult,
      lotteryInfo,
      format: FORMAT,
      siteUrl: siteUrl ?? (typeof window !== "undefined" ? window.location.origin : undefined),
    }),
    [drawResult, lotteryInfo, siteUrl],
  );

  // Render the slides whenever the modal opens or its input changes.
  useEffect(() => {
    if (!open) return;
    let isMounted = true;
    const render = async () => {
      try {
        const generatedPages = await generateLotteryPostPages(options);
        if (!isMounted) return;
        setResult({ options, pages: generatedPages });
        setActivePageIndex(0);
      } catch (err: unknown) {
        console.error("[LotteryImagePostModal] failed to render slides:", errorMessage(err));
        if (isMounted) setResult({ options, pages: [] });
      }
    };
    void render();
    return () => {
      isMounted = false;
    };
  }, [open, options]);

  const isLoading = open && result?.options !== options;
  const pages = isLoading ? [] : (result?.pages ?? []);
  const activePage = pages[activePageIndex] ?? pages[0];

  const handleNextPage = () => setActivePageIndex((prev) => Math.min(prev + 1, pages.length - 1));
  const handlePrevPage = () => setActivePageIndex((prev) => Math.max(prev - 1, 0));

  const handleDownloadCurrentSlide = async () => {
    if (!activePage) return;
    try {
      await downloadLotteryPostSlide(activePage, options);
      setToastMsg(t("toastSlideDownloaded", { number: activePage.pageNumber }));
    } catch (err: unknown) {
      console.error("[LotteryImagePostModal] download failed:", errorMessage(err));
      setToastMsg(t("toastDownloadFailed"));
    }
  };

  const handleDownloadAllSlides = async () => {
    if (pages.length === 0) return;
    try {
      setToastMsg(t("toastDownloadingAll", { count: pages.length }));
      await downloadAllLotteryPostSlides(pages, options);
      setToastMsg(t("toastAllDownloaded", { count: pages.length }));
    } catch (err: unknown) {
      console.error("[LotteryImagePostModal] download all failed:", errorMessage(err));
      setToastMsg(t("toastDownloadAllFailed"));
    }
  };

  const handleShare = async () => {
    try {
      const shared = await shareLotteryPostImage(options, activePageIndex);
      setToastMsg(shared ? t("toastImageShared") : t("toastSlideSaved"));
    } catch (err: unknown) {
      console.error("[LotteryImagePostModal] share failed:", errorMessage(err));
      setToastMsg(t("toastShareFallback"));
      await handleDownloadCurrentSlide();
    }
  };

  const handleCopyImage = async () => {
    if (!activePage) return;
    if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
      await handleDownloadCurrentSlide();
      return;
    }
    try {
      const blob = await new Promise<Blob>((resolve, reject) => {
        activePage.canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Blob error"))), "image/jpeg", 0.96);
      });
      await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
      setCopied(true);
      setToastMsg(t("toastSlideCopied", { number: activePage.pageNumber }));
      setTimeout(() => setCopied(false), 3000);
    } catch (err: unknown) {
      console.warn("[LotteryImagePostModal] clipboard write failed, downloading instead:", errorMessage(err));
      await handleDownloadCurrentSlide();
    }
  };

  const drawTitle = getLotteryName(
    locale,
    drawResult?.draw_code ?? drawResult?.lottery_code ?? lotteryInfo?.code,
    drawResult?.draw_name ?? lotteryInfo?.name ?? tc("keralaLottery"),
  );
  const drawDate = drawResult?.draw_date ? formatIsoDate(locale, drawResult.draw_date) : tc("today");
  const drawCode = drawResult?.draw_code ? ` (${drawResult.draw_code})` : "";
  const slideCount = pages.length === 1 ? t("slideCountOne") : t("slideCountMany", { count: pages.length });

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="md"
        fullWidth
        scroll="paper"
        slotProps={{
          paper: {
            sx: {
              borderRadius: "20px",
              bgcolor: "#0F172A",
              color: "#FFFFFF",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.75)",
            },
          },
        }}
      >
        {/* Modal header */}
        <DialogTitle
          sx={{
            p: { xs: 2, sm: 2.5 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            background: "linear-gradient(135deg, #0B3C5D 0%, #1E293B 100%)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                flexShrink: 0,
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(45deg, #F58529, #DD2A7B, #8134AF, #515BD4)",
                color: "#FFFFFF",
              }}
            >
              <InstagramIcon sx={{ fontSize: 24 }} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#FFFFFF", fontSize: "1.1rem", lineHeight: 1.3 }}>
                {t("imagePostTitle")}
              </Typography>
              <Typography variant="caption" sx={{ color: "#94A3B8", display: "block" }}>
                {`${drawTitle}${drawCode} • ${drawDate} • ${slideCount}`}
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={onClose}
            aria-label={tc("close")}
            sx={{
              color: "#94A3B8",
              flexShrink: 0,
              "&:hover": { color: "#FFFFFF", bgcolor: "rgba(255,255,255,0.1)" },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        {/* Modal content */}
        <DialogContent sx={{ p: { xs: 1.5, sm: 2.5 } }}>
          {/* Slide navigation bar (when there are several slides) */}
          {pages.length > 1 && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1,
                bgcolor: "#0A182F",
                border: "1px solid rgba(56, 189, 248, 0.2)",
                borderRadius: "12px",
                p: 1.2,
                mb: 2,
              }}
            >
              <Button
                size="small"
                variant="outlined"
                disabled={activePageIndex === 0}
                onClick={handlePrevPage}
                startIcon={<ArrowBackIosNewIcon sx={{ fontSize: "13px !important" }} />}
                sx={navButtonSx}
              >
                {t("prevSlide")}
              </Button>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CollectionsIcon sx={{ color: "#F59E0B", fontSize: 20 }} />
                <Typography sx={{ fontWeight: 800, color: "#FEF08A", fontSize: "0.95rem" }}>
                  {t("slideOf", { current: activePageIndex + 1, total: pages.length })}
                </Typography>
              </Box>

              <Button
                size="small"
                variant="outlined"
                disabled={activePageIndex === pages.length - 1}
                onClick={handleNextPage}
                endIcon={<ArrowForwardIosIcon sx={{ fontSize: "13px !important" }} />}
                sx={navButtonSx}
              >
                {t("nextSlide")}
              </Button>
            </Box>
          )}

          {/* Image preview */}
          <Box
            sx={{
              position: "relative",
              minHeight: 380,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#020617",
              borderRadius: "16px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              p: { xs: 1, sm: 2 },
              overflow: "hidden",
            }}
          >
            {isLoading ? (
              <Box sx={{ textAlign: "center", py: 8 }}>
                <CircularProgress sx={{ color: "#F59E0B", mb: 2 }} />
                <Typography variant="body2" sx={{ color: "#94A3B8", fontWeight: 600 }}>
                  {t("generatingSlides")}
                </Typography>
              </Box>
            ) : activePage ? (
              <Box
                component="img"
                src={activePage.dataUrl}
                alt={t("slideAlt", { number: activePage.pageNumber })}
                sx={{
                  maxWidth: "100%",
                  maxHeight: { xs: 480, sm: 600 },
                  height: "auto",
                  borderRadius: "12px",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  objectFit: "contain",
                }}
              />
            ) : (
              <Typography variant="body2" role="alert" sx={{ color: "#EF4444" }}>
                {t("previewFailed")}
              </Typography>
            )}
          </Box>

          {/* Thumbnail strip */}
          {pages.length > 1 && (
            <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", mt: 2, overflowX: "auto", py: 0.5 }}>
              {pages.map((p, idx) => (
                <Box
                  key={p.pageNumber}
                  component="button"
                  type="button"
                  onClick={() => setActivePageIndex(idx)}
                  aria-label={t("slideThumbAlt", { number: idx + 1 })}
                  aria-pressed={idx === activePageIndex}
                  sx={{
                    p: 0,
                    bgcolor: "transparent",
                    cursor: "pointer",
                    border: idx === activePageIndex ? "2px solid #F59E0B" : "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "8px",
                    overflow: "hidden",
                    opacity: idx === activePageIndex ? 1 : 0.6,
                    transition: "all 0.2s ease",
                    "&:hover": { opacity: 0.9, borderColor: "#38BDF8" },
                  }}
                >
                  <Box
                    component="img"
                    src={p.dataUrl}
                    alt=""
                    sx={{ width: 60, height: 75, objectFit: "cover", display: "block" }}
                  />
                </Box>
              ))}
            </Box>
          )}

          {/* Social media upload metadata (title, description, tags) */}
          <SocialPostMetadataBox drawResult={drawResult} lotteryInfo={lotteryInfo} siteUrl={siteUrl} mediaType="image" />
        </DialogContent>

        {/* Modal actions */}
        <DialogActions
          sx={{
            p: { xs: 2, sm: 2.5 },
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1.5,
            "& > :not(style) ~ :not(style)": { ml: 0 },
          }}
        >
          <Button
            onClick={handleCopyImage}
            startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
            sx={{
              ...actionButtonSx,
              color: "#E2E8F0",
              bgcolor: "rgba(255, 255, 255, 0.08)",
              fontWeight: 700,
              "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)" },
            }}
          >
            {copied ? tc("copied") : t("copySlide")}
          </Button>

          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            <Button
              onClick={handleShare}
              variant="outlined"
              startIcon={<ShareIcon />}
              sx={{
                ...actionButtonSx,
                color: "#38BDF8",
                borderColor: "#38BDF8",
                fontWeight: 800,
                "&:hover": { bgcolor: "rgba(56, 189, 248, 0.1)", borderColor: "#7DD3FC" },
              }}
            >
              {t("shareSlide")}
            </Button>

            {pages.length > 1 && (
              <Button
                onClick={handleDownloadAllSlides}
                variant="outlined"
                startIcon={<CollectionsIcon />}
                sx={{
                  ...actionButtonSx,
                  color: "#FDE047",
                  borderColor: "rgba(253, 224, 71, 0.6)",
                  fontWeight: 800,
                  "&:hover": { bgcolor: "rgba(253, 224, 71, 0.1)", borderColor: "#FDE047" },
                }}
              >
                {t("downloadAllSlides", { count: pages.length })}
              </Button>
            )}

            <Button
              onClick={handleDownloadCurrentSlide}
              variant="contained"
              startIcon={<DownloadIcon />}
              disabled={!activePage}
              sx={{
                ...actionButtonSx,
                px: 2.5,
                bgcolor: "#10B981",
                color: "#FFFFFF",
                fontWeight: 900,
                boxShadow: "0 4px 14px rgba(16, 185, 129, 0.4)",
                "&:hover": { bgcolor: "#059669" },
              }}
            >
              {t("downloadSlide", { number: activePage?.pageNumber ?? "" })}
            </Button>
          </Box>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(toastMsg)}
        autoHideDuration={3000}
        onClose={() => setToastMsg(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%", fontWeight: 700 }}>
          {toastMsg}
        </Alert>
      </Snackbar>
    </>
  );
}
