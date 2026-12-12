"use client";

import React, { useState, useEffect, useRef } from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Tooltip from "@mui/material/Tooltip";

// Icons
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AddBoxOutlinedIcon from "@mui/icons-material/AddBoxOutlined";
import IosShareIcon from "@mui/icons-material/IosShare";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import ReplayIcon from "@mui/icons-material/Replay";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";

import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";
import { renderInlineBold } from "./AiFormattedText";
import { AppleIcon } from "./DownloadAppModal";

interface IosInstallGuideModalProps {
  open?: boolean;
  onClose?: () => void;
}

interface GuideStep {
  title: MessageKey<"ai">;
  text: MessageKey<"ai">;
  color: string;
  icon: React.ReactElement;
}

const STEPS: GuideStep[] = [
  { title: "iosStep1Title", text: "iosStep1Text", color: "56, 189, 248", icon: <IosShareIcon sx={{ fontSize: 16, color: "#38BDF8" }} /> },
  { title: "iosStep2Title", text: "iosStep2Text", color: "129, 140, 248", icon: <AddBoxOutlinedIcon sx={{ fontSize: 16, color: "#818CF8" }} /> },
  { title: "iosStep3Title", text: "iosStep3Text", color: "52, 211, 153", icon: <CheckCircleIcon sx={{ fontSize: 16, color: "#34D399" }} /> },
];

const FEATURES: MessageKey<"ai">[] = ["installLiveSync", "iosFullScreen", "installNoStorage"];

const videoButtonSx = { color: "#FFFFFF", p: 0.4, "&:hover": { bgcolor: "rgba(255, 255, 255, 0.2)" } } as const;

export default function IosInstallGuideModal({
  open: controlledOpen,
  onClose: controlledOnClose,
}: IosInstallGuideModalProps) {
  const t = useT("ai");
  const tc = useT("common");
  const [internalOpen, setInternalOpen] = useState(false);

  // Video Player state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);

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
    const handleOpenEvent = () => setInternalOpen(true);
    window.addEventListener("open-ios-install-guide", handleOpenEvent);
    return () => window.removeEventListener("open-ios-install-guide", handleOpenEvent);
  }, []);

  const playVideo = async (video: HTMLVideoElement) => {
    try {
      await video.play();
      setIsPlaying(true);
    } catch (err: unknown) {
      console.warn("[IosInstallGuideModal] video play failed:", err instanceof Error ? err.message : String(err));
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      void playVideo(video);
    }
  };

  const restartVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void playVideo(video);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: { xs: "24px", sm: "28px" },
            p: { xs: 2, sm: 3.5 },
            m: { xs: 1.5, sm: 4 },
            width: { xs: "calc(100% - 24px)", sm: "calc(100% - 64px)" },
            background: "linear-gradient(160deg, #090D16 0%, #0F172A 100%)",
            color: "#FFFFFF",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            boxShadow: "0 25px 60px -10px rgba(0, 0, 0, 0.7)",
            position: "relative",
            overflow: "hidden",
            maxHeight: "92vh",
          },
        },
      }}
    >
      {/* Decorative Ambient Glows */}
      <Box
        sx={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(0,0,0,0) 70%)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -80,
          left: -80,
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(129, 140, 248, 0.12) 0%, rgba(0,0,0,0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Close Button */}
      <IconButton
        onClick={handleClose}
        size="small"
        aria-label={tc("close")}
        sx={{
          position: "absolute",
          right: 16,
          top: 16,
          color: "#94A3B8",
          bgcolor: "rgba(255, 255, 255, 0.06)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)", color: "#FFFFFF" },
          zIndex: 5,
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>

      <DialogContent sx={{ p: { xs: 0.5, sm: 1 }, zIndex: 1 }}>
        {/* Header with App Title & Badges */}
        <Box sx={{ textAlign: "center", mb: 3, px: { xs: 3, sm: 4 } }}>
          <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mb: 1, flexWrap: "wrap" }}>
            <Chip
              icon={<AppleIcon size={16} />}
              label="iPhone & iPad (iOS)"
              size="small"
              sx={{
                bgcolor: "rgba(56, 189, 248, 0.12)",
                color: "#38BDF8",
                fontWeight: 800,
                fontSize: "0.75rem",
                border: "1px solid rgba(56, 189, 248, 0.25)",
              }}
            />
            <Chip
              icon={<ShieldOutlinedIcon sx={{ "&&": { color: "#34D399", fontSize: 14 } }} />}
              label={t("iosBadge")}
              size="small"
              sx={{
                height: "auto",
                minHeight: 24,
                maxWidth: "100%",
                bgcolor: "rgba(52, 211, 153, 0.1)",
                color: "#A7F3D0",
                fontWeight: 700,
                fontSize: "0.75rem",
                border: "1px solid rgba(52, 211, 153, 0.2)",
                "& .MuiChip-label": { whiteSpace: "normal", py: 0.3 },
              }}
            />
          </Box>

          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: "1.3rem", sm: "1.8rem" },
              letterSpacing: "-0.02em",
              lineHeight: 1.3,
              color: "#FFFFFF",
              mb: 0.5,
            }}
          >
            {t("iosTitle")}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#94A3B8",
              fontSize: "0.875rem",
              maxWidth: 520,
              mx: "auto",
            }}
          >
            {renderInlineBold(t("iosIntro"))}
          </Typography>
        </Box>

        {/* 2-Column Responsive Layout: Left Steps & Right Video */}
        <Grid container spacing={3} sx={{ alignItems: "center", mb: 3 }}>
          {/* Left Column: 3 Step Cards */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box component="ol" sx={{ display: "flex", flexDirection: "column", gap: 1.5, m: 0, p: 0, listStyle: "none" }}>
              {STEPS.map((step, idx) => (
                <Box
                  component="li"
                  key={step.title}
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.04)",
                    borderRadius: "16px",
                    p: 2,
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.8,
                    transition: "all 0.2s ease",
                    "&:hover": {
                      bgcolor: "rgba(255, 255, 255, 0.07)",
                      borderColor: `rgba(${step.color}, 0.4)`,
                    },
                  }}
                >
                  <Box
                    aria-hidden
                    sx={{
                      bgcolor: `rgba(${step.color}, 0.15)`,
                      border: `1px solid rgba(${step.color}, 0.3)`,
                      color: `rgb(${step.color})`,
                      width: 34,
                      height: 34,
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 900,
                      fontSize: "0.95rem",
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 0.25 }}>
                      <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 800, color: "#FFFFFF", fontSize: "0.925rem", lineHeight: 1.35 }}>
                        {t(step.title)}
                      </Typography>
                      <Box sx={{ display: "inline-flex", flexShrink: 0 }}>{step.icon}</Box>
                    </Box>
                    <Typography variant="body2" sx={{ color: "#94A3B8", fontSize: "0.825rem", lineHeight: 1.5 }}>
                      {renderInlineBold(t(step.text), "#E2E8F0")}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Micro Feature Highlights */}
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2 }}>
              {FEATURES.map((key) => (
                <Chip
                  key={key}
                  icon={<CheckCircleIcon sx={{ "&&": { color: "#38BDF8", fontSize: 14 } }} />}
                  label={t(key)}
                  size="small"
                  sx={{
                    height: "auto",
                    minHeight: 24,
                    maxWidth: "100%",
                    bgcolor: "rgba(255, 255, 255, 0.05)",
                    color: "#E2E8F0",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    "& .MuiChip-label": { whiteSpace: "normal", py: 0.3 },
                  }}
                />
              ))}
            </Box>
          </Grid>

          {/* Right Column: Embedded iPhone Video Player */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Box
                sx={{
                  width: { xs: 220, sm: 240 },
                  maxWidth: "100%",
                  borderRadius: "36px",
                  p: "8px",
                  bgcolor: "#1E293B",
                  border: "2px solid rgba(255, 255, 255, 0.18)",
                  boxShadow: "0 20px 50px -10px rgba(0, 0, 0, 0.7), 0 0 30px rgba(56, 189, 248, 0.15)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Dynamic Island Notch */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 14,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 70,
                    height: 14,
                    borderRadius: "10px",
                    bgcolor: "#000000",
                    zIndex: 10,
                  }}
                />

                {/* Video */}
                <Box
                  sx={{
                    borderRadius: "28px",
                    overflow: "hidden",
                    position: "relative",
                    bgcolor: "#000000",
                    aspectRatio: "9/19.5",
                    width: "100%",
                  }}
                >
                  <video
                    ref={videoRef}
                    src="/ios-install-steps.mp4"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  {/* Video Overlay Controls */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 8,
                      left: "50%",
                      transform: "translateX(-50%)",
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      p: 0.4,
                      borderRadius: "100px",
                      bgcolor: "rgba(15, 23, 42, 0.8)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      zIndex: 5,
                    }}
                  >
                    <Tooltip title={isPlaying ? t("videoPause") : t("videoPlay")}>
                      <IconButton size="small" onClick={togglePlay} aria-label={isPlaying ? t("videoPause") : t("videoPlay")} sx={videoButtonSx}>
                        {isPlaying ? <PauseIcon sx={{ fontSize: 14 }} /> : <PlayArrowIcon sx={{ fontSize: 14 }} />}
                      </IconButton>
                    </Tooltip>

                    <Tooltip title={t("videoReplay")}>
                      <IconButton size="small" onClick={restartVideo} aria-label={t("videoReplay")} sx={videoButtonSx}>
                        <ReplayIcon sx={{ fontSize: 14 }} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title={isMuted ? t("videoUnmute") : t("videoMute")}>
                      <IconButton size="small" onClick={toggleMute} aria-label={isMuted ? t("videoUnmute") : t("videoMute")} sx={videoButtonSx}>
                        {isMuted ? <VolumeOffIcon sx={{ fontSize: 14 }} /> : <VolumeUpIcon sx={{ fontSize: 14 }} />}
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
              </Box>

              <Typography
                variant="caption"
                sx={{
                  color: "#64748B",
                  mt: 1,
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  textAlign: "center",
                }}
              >
                {t("iosVideoCaption")}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Done Action Button (Modern Glass Pill Style) */}
        <Button
          onClick={handleClose}
          variant="contained"
          fullWidth
          sx={{
            background: "linear-gradient(135deg, #0078D7 0%, #005A9E 100%)",
            color: "#FFFFFF",
            fontWeight: 800,
            fontSize: "0.95rem",
            lineHeight: 1.35,
            py: 1.3,
            borderRadius: "14px",
            textTransform: "none",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow: "0 10px 24px rgba(0, 120, 215, 0.35)",
            transition: "all 0.2s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #0086F0 0%, #0066B3 100%)",
              transform: "translateY(-1px)",
              boxShadow: "0 14px 30px rgba(0, 120, 215, 0.45)",
            },
          }}
        >
          {t("iosDone")}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
