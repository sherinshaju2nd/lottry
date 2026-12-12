"use client";

import React, { useCallback, useState, useRef, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import FlashOffIcon from "@mui/icons-material/FlashOff";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
// Type-only import: the ~350 KB camera library is loaded on demand in startScanner(),
// not on every page (this component is mounted site-wide in the root layout).
import type { Html5Qrcode } from "html5-qrcode";

import { useT } from "@/lib/i18n/client";
import BarcodeResultModal from "./BarcodeResultModal";

interface AiTicketScannerProps {
  onTicketDetected?: (ticketNumber: string, lotteryCode?: string, drawDate?: string) => void;
  buttonLabel?: string;
  variant?: "button" | "full" | "dialog-only" | "hidden";
}

// Extract valid Kerala Lottery Ticket digits from barcode or raw text
export function parseKeralaBarcodeText(rawText: string): {
  ticketNumber: string;
  lotteryCode?: string;
} {
  const clean = rawText.trim().toUpperCase();

  // Pattern 1: Format with 2-letter code + 6 digits e.g. "BT 263322", "SS263322", "BT-263322"
  const fullMatch = clean.match(/([A-Z]{2})[\s\-–]?([0-9]{6})/);
  if (fullMatch) {
    return {
      lotteryCode: fullMatch[1],
      ticketNumber: `${fullMatch[1]} ${fullMatch[2]}`,
    };
  }

  // Pattern 2: 6 digits sequence
  const sixDigits = clean.match(/([0-9]{6})/);
  if (sixDigits) {
    return { ticketNumber: sixDigits[1] };
  }

  // Pattern 3: 4 digits sequence
  const fourDigits = clean.match(/([0-9]{4})/);
  if (fourDigits) {
    return { ticketNumber: fourDigits[1] };
  }

  return { ticketNumber: clean };
}

type TorchCapabilities = MediaTrackCapabilities & { torch?: boolean };

const warn = (label: string, err: unknown) =>
  console.warn(`[AiTicketScanner] ${label}:`, err instanceof Error ? err.message : String(err));

export default function AiTicketScanner({
  onTicketDetected,
  buttonLabel,
  variant = "button",
}: AiTicketScannerProps) {
  const t = useT("ai");
  const tc = useT("common");
  const [open, setOpen] = useState(false);
  const [scannedResult, setScannedResult] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState(false);
  const [torchOn, setTorchOn] = useState(false);

  // Result modal state matching mobile app
  const [resultModalOpen, setResultModalOpen] = useState(false);
  const [detectedTicket, setDetectedTicket] = useState<string | null>(null);
  const [detectedLotteryCode, setDetectedLotteryCode] = useState<string | null>(null);

  const scannerRef = useRef<Html5Qrcode | null>(null);
  const videoTrackRef = useRef<MediaStreamTrack | null>(null);
  /** Set on the first successful read so the 25 fps decoder cannot fire twice. */
  const scannedRef = useRef(false);
  /** Latest callback, so an inline parent arrow function does not restart the camera. */
  const onDetectedRef = useRef(onTicketDetected);

  useEffect(() => {
    onDetectedRef.current = onTicketDetected;
  }, [onTicketDetected]);

  const handleOpen = useCallback(() => {
    scannedRef.current = false;
    setScannedResult(null);
    setCameraError(false);
    setTorchOn(false);
    setOpen(true);
  }, []);

  const stopScanner = useCallback(async () => {
    const scanner = scannerRef.current;
    scannerRef.current = null;
    if (scanner) {
      try {
        if (scanner.isScanning) await scanner.stop();
        scanner.clear();
      } catch (err: unknown) {
        warn("stop failed", err);
      }
    }
    if (videoTrackRef.current) {
      try {
        videoTrackRef.current.stop();
      } catch (err: unknown) {
        warn("track stop failed", err);
      }
      videoTrackRef.current = null;
    }
  }, []);

  const handleClose = () => {
    void stopScanner();
    setTorchOn(false);
    setOpen(false);
  };

  // Global event listener to open barcode scanner
  useEffect(() => {
    window.addEventListener("open-ai-ticket-scanner", handleOpen);
    window.addEventListener("open-barcode-scanner", handleOpen);
    return () => {
      window.removeEventListener("open-ai-ticket-scanner", handleOpen);
      window.removeEventListener("open-barcode-scanner", handleOpen);
    };
  }, [handleOpen]);

  // When barcode is detected successfully
  const handleBarcodeSuccess = useCallback(
    (rawText: string) => {
      if (scannedRef.current) return;
      scannedRef.current = true;
      setScannedResult(rawText);

      // Haptic vibration feedback
      try {
        navigator.vibrate?.([120, 60, 120]);
      } catch (err: unknown) {
        warn("vibrate failed", err);
      }

      const { ticketNumber, lotteryCode } = parseKeralaBarcodeText(rawText);

      setTimeout(() => {
        void stopScanner();
        setTorchOn(false);
        setOpen(false);
        if (onDetectedRef.current) {
          onDetectedRef.current(ticketNumber, lotteryCode);
        } else {
          setDetectedTicket(ticketNumber);
          setDetectedLotteryCode(lotteryCode ?? null);
          setResultModalOpen(true);
        }
      }, 600);
    },
    [stopScanner],
  );

  // Initialize live camera barcode scanner
  const startScanner = useCallback(
    async (isCancelled: () => boolean) => {
      const readerElem = document.getElementById("kerala-barcode-reader");
      if (!readerElem || isCancelled()) return;

      try {
        await stopScanner();

        // Load the camera library only when the scanner actually starts.
        const { Html5Qrcode, Html5QrcodeSupportedFormats } = await import("html5-qrcode");
        if (isCancelled()) return;

        // Instantiate with broad Kerala lottery barcode & QR format support
        const html5QrCode = new Html5Qrcode("kerala-barcode-reader", {
          formatsToSupport: [
            Html5QrcodeSupportedFormats.CODE_128,
            Html5QrcodeSupportedFormats.CODE_39,
            Html5QrcodeSupportedFormats.CODE_93,
            Html5QrcodeSupportedFormats.EAN_13,
            Html5QrcodeSupportedFormats.EAN_8,
            Html5QrcodeSupportedFormats.UPC_A,
            Html5QrcodeSupportedFormats.UPC_E,
            Html5QrcodeSupportedFormats.ITF,
            Html5QrcodeSupportedFormats.QR_CODE,
            Html5QrcodeSupportedFormats.DATA_MATRIX,
          ],
          verbose: false,
        });
        scannerRef.current = html5QrCode;

        const config = { fps: 25, aspectRatio: undefined };
        const ignoreFrameMiss = () => {
          // Called for every frame without a barcode; nothing to do.
        };

        try {
          await html5QrCode.start({ facingMode: "environment" }, config, handleBarcodeSuccess, ignoreFrameMiss);
        } catch (primaryErr: unknown) {
          warn("facingMode 'environment' failed, trying the camera list", primaryErr);
          const cameras = await Html5Qrcode.getCameras();
          if (!cameras?.length) throw primaryErr;
          // Select back/rear camera if present, or fall back to the last (usually rear) one
          const preferredCam = cameras.find((c) => /back|rear|environment|outward/i.test(c.label)) ?? cameras.at(-1) ?? cameras[0];
          await html5QrCode.start(preferredCam.id, config, handleBarcodeSuccess, ignoreFrameMiss);
        }

        // Safely acquire video track from existing HTMLVideoElement without conflicting getUserMedia
        setTimeout(() => {
          const stream = readerElem.querySelector("video")?.srcObject;
          const track = stream instanceof MediaStream ? stream.getVideoTracks()[0] : undefined;
          if (track) videoTrackRef.current = track;
        }, 500);
      } catch (err: unknown) {
        warn("camera start error", err);
        if (!isCancelled()) setCameraError(true);
      }
    },
    [handleBarcodeSuccess, stopScanner],
  );

  // Toggle camera flashlight
  const toggleTorch = async () => {
    const track = videoTrackRef.current;
    if (!track) return;
    const nextTorch = !torchOn;
    try {
      const capabilities: TorchCapabilities = track.getCapabilities?.() ?? {};
      if (capabilities.torch) {
        await track.applyConstraints({ advanced: [{ torch: nextTorch } as unknown as MediaTrackConstraintSet] });
      }
    } catch (err: unknown) {
      warn("torch toggle failed", err);
    } finally {
      setTorchOn(nextTorch);
    }
  };

  // Manage camera on open/close
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    // Give the dialog time to mount the camera container before starting.
    const timer = window.setTimeout(() => void startScanner(() => cancelled), 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      void stopScanner();
    };
  }, [open, startScanner, stopScanner]);

  return (
    <>
      {variant === "button" ? (
        <Button
          variant="contained"
          onClick={handleOpen}
          startIcon={<QrCodeScannerIcon />}
          sx={{
            background: "linear-gradient(135deg, #0B3C5D 0%, #0F2C59 100%)",
            color: "#FFFFFF",
            fontWeight: 800,
            fontSize: "0.875rem",
            px: 2.5,
            py: 1.1,
            borderRadius: "12px",
            boxShadow: "0 4px 14px rgba(11, 60, 93, 0.25)",
            textTransform: "none",
            "&:hover": {
              background: "linear-gradient(135deg, #07263b 0%, #081C38 100%)",
            },
          }}
        >
          {buttonLabel ?? t("scanBarcode")}
        </Button>
      ) : null}

      {/* Global CSS overrides for html5-qrcode to guarantee 100% full-bleed, perfectly centered camera video without canvas offsets */}
      <style dangerouslySetInnerHTML={{ __html: `
        #kerala-barcode-reader {
          width: 100% !important;
          height: 100% !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          overflow: hidden !important;
          border: none !important;
          padding: 0 !important;
          margin: 0 !important;
        }
        #kerala-barcode-reader video {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          border: none !important;
          border-radius: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          z-index: 2 !important;
        }
        #kerala-barcode-reader canvas {
          opacity: 0 !important;
          position: absolute !important;
          pointer-events: none !important;
          z-index: 1 !important;
        }
        #kerala-barcode-reader img {
          display: none !important;
        }
        #kerala-barcode-reader__scan_region {
          width: 100% !important;
          height: 100% !important;
          min-height: 100% !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        #kerala-barcode-reader__header_message {
          display: none !important;
        }
        #kerala-barcode-reader__status_span {
          display: none !important;
        }
      `}} />

      {/* Full-Screen Barcode Scanner Modal */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullScreen
        slotProps={{
          paper: {
            sx: {
              bgcolor: "#070B14",
              color: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              height: "100%",
              width: "100%",
              m: 0,
              p: 0,
              overflow: "hidden",
            },
          },
        }}
      >
        {/* Top Header Overlay */}
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            bgcolor: "rgba(7, 11, 20, 0.96)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            py: { xs: 1.5, sm: 2 },
            px: { xs: 2, sm: 3 },
            zIndex: 30,
          }}
        >
          <IconButton
            onClick={handleClose}
            aria-label={tc("close")}
            sx={{
              color: "#FFFFFF",
              bgcolor: "rgba(255, 255, 255, 0.12)",
              flexShrink: 0,
              width: 42,
              height: 42,
              borderRadius: "50%",
              "&:hover": { bgcolor: "rgba(255, 255, 255, 0.22)" },
            }}
          >
            <CloseIcon sx={{ fontSize: 22 }} />
          </IconButton>

          <Box sx={{ textAlign: "center", flex: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.8 }}>
              <QrCodeScannerIcon sx={{ fontSize: 20, color: "#00E5FF", flexShrink: 0 }} />
              <Typography component="span" sx={{ display: "block", fontWeight: 900, fontSize: { xs: "1rem", sm: "1.1rem" }, lineHeight: 1.3, color: "#FFFFFF", letterSpacing: "0.02em" }}>
                {t("scannerTitle")}
              </Typography>
            </Box>
            <Typography sx={{ fontSize: "0.7rem", color: "#94A3B8", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {t("scannerTagline")}
            </Typography>
          </Box>

          <IconButton
            onClick={() => void toggleTorch()}
            aria-label={torchOn ? t("torchOff") : t("torchOn")}
            aria-pressed={torchOn}
            sx={{
              color: torchOn ? "#0F172A" : "#FFFFFF",
              bgcolor: torchOn ? "#FACC15" : "rgba(255, 255, 255, 0.12)",
              flexShrink: 0,
              width: 42,
              height: 42,
              borderRadius: "50%",
              "&:hover": { bgcolor: torchOn ? "#EAB308" : "rgba(255, 255, 255, 0.22)" },
            }}
          >
            {torchOn ? <FlashOnIcon sx={{ fontSize: 22 }} /> : <FlashOffIcon sx={{ fontSize: 22 }} />}
          </IconButton>
        </DialogTitle>

        {/* Full-Width Camera Body */}
        <DialogContent
          sx={{
            p: 0,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            bgcolor: "#000000",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top Instruction Pill */}
          <Box
            sx={{
              width: "100%",
              py: 1.5,
              px: 2,
              bgcolor: "rgba(7, 11, 20, 0.8)",
              display: "flex",
              justifyContent: "center",
              zIndex: 20,
            }}
          >
            <Box
              sx={{
                bgcolor: "rgba(15, 23, 42, 0.9)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                borderRadius: "20px",
                px: 2.2,
                py: 0.6,
              }}
            >
              <Typography sx={{ color: "#E2E8F0", fontSize: { xs: "0.78rem", sm: "0.85rem" }, fontWeight: 700, textAlign: "center" }}>
                {t("scannerAlign")}
              </Typography>
            </Box>
          </Box>

          {/* Center Camera Viewport with Reticle & Animated Laser */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* HTML5 Live Video Stream */}
            <div
              id="kerala-barcode-reader"
              style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                top: 0,
                left: 0,
              }}
            />

            {/* Centered Reticle with Shaded Mask */}
            <Box
              sx={{
                position: "relative",
                width: { xs: "82%", sm: 340 },
                height: { xs: 180, sm: 200 },
                pointerEvents: "none",
                zIndex: 10,
                boxShadow: "0 0 0 9999px rgba(7, 11, 20, 0.6)",
                borderRadius: "14px",
              }}
            >
              {/* 4 Cyan Corner Brackets (#00E5FF) Matching Mobile App */}
              <Box
                sx={{
                  position: "absolute",
                  top: -2,
                  left: -2,
                  width: 32,
                  height: 32,
                  borderTop: "4px solid #00E5FF",
                  borderLeft: "4px solid #00E5FF",
                  borderTopLeftRadius: "12px",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  top: -2,
                  right: -2,
                  width: 32,
                  height: 32,
                  borderTop: "4px solid #00E5FF",
                  borderRight: "4px solid #00E5FF",
                  borderTopRightRadius: "12px",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: -2,
                  left: -2,
                  width: 32,
                  height: 32,
                  borderBottom: "4px solid #00E5FF",
                  borderLeft: "4px solid #00E5FF",
                  borderBottomLeftRadius: "12px",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: -2,
                  right: -2,
                  width: 32,
                  height: 32,
                  borderBottom: "4px solid #00E5FF",
                  borderRight: "4px solid #00E5FF",
                  borderBottomRightRadius: "12px",
                }}
              />

              {/* Animated Laser Beam */}
              <Box
                sx={{
                  position: "absolute",
                  left: 4,
                  right: 4,
                  height: "3px",
                  bgcolor: "#00E5FF",
                  boxShadow: "0 0 14px #00E5FF, 0 0 24px #00E5FF",
                  animation: "laserScanFull 1.8s ease-in-out infinite alternate",
                  "@keyframes laserScanFull": {
                    "0%": { top: 6 },
                    "100%": { top: "calc(100% - 10px)" },
                  },
                }}
              />

              {/* Scanned Success Overlay */}
              {scannedResult && (
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    bgcolor: "rgba(7, 11, 20, 0.94)",
                    borderRadius: "12px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 25,
                  }}
                >
                  <CheckCircleIcon sx={{ fontSize: 54, color: "#22C55E", mb: 1 }} />
                  <Typography sx={{ fontWeight: 900, fontSize: "1.1rem", color: "#FFFFFF" }}>
                    {t("scannerDone")}
                  </Typography>
                  <Chip
                    label={scannedResult}
                    sx={{
                      mt: 1,
                      bgcolor: "#22C55E",
                      color: "#FFFFFF",
                      fontWeight: 900,
                      fontSize: "0.95rem",
                      px: 1,
                    }}
                  />
                </Box>
              )}
            </Box>
          </Box>

          {/* Error Notice */}
          {cameraError && (
            <Box sx={{ width: "100%", px: 2, zIndex: 20 }}>
              <Alert
                severity="warning"
                icon={<WarningAmberIcon />}
                sx={{ borderRadius: "12px", fontSize: "0.82rem", bgcolor: "#1E293B", color: "#FDE047" }}
              >
                {t("cameraError")}
              </Alert>
            </Box>
          )}

          {/* Bottom Visual Ticket Guide ("WHERE TO SCAN") */}
          <Box
            sx={{
              width: "100%",
              bgcolor: "rgba(7, 11, 20, 0.96)",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              py: { xs: 2, sm: 2.5 },
              px: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 20,
            }}
          >
            {/* Divider: SCAN THIS BARCODE */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                maxWidth: 360,
                mb: 1.5,
                gap: 1.5,
              }}
            >
              <Box sx={{ flex: 1, minWidth: 16, height: "1px", bgcolor: "rgba(255, 255, 255, 0.15)" }} />
              <Typography
                sx={{
                  color: "#94A3B8",
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  textAlign: "center",
                  minWidth: 0,
                }}
              >
                {t("scannerWhere")}
              </Typography>
              <Box sx={{ flex: 1, minWidth: 16, height: "1px", bgcolor: "rgba(255, 255, 255, 0.15)" }} />
            </Box>

            {/* Clean Sample Barcode Illustration Card with Cyan Corners Matching Mobile App */}
            <Box
              sx={{
                position: "relative",
                p: 1.2,
                bgcolor: "rgba(255, 255, 255, 0.04)",
                borderRadius: "14px",
                border: "1px solid rgba(0, 229, 255, 0.35)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "100%",
                maxWidth: 320,
              }}
            >
              {/* Four Cyan Mini Corners */}
              <Box sx={{ position: "absolute", top: 0, left: 0, width: 10, height: 10, borderTop: "2px solid #00E5FF", borderLeft: "2px solid #00E5FF", borderTopLeftRadius: "5px" }} />
              <Box sx={{ position: "absolute", top: 0, right: 0, width: 10, height: 10, borderTop: "2px solid #00E5FF", borderRight: "2px solid #00E5FF", borderTopRightRadius: "5px" }} />
              <Box sx={{ position: "absolute", bottom: 0, left: 0, width: 10, height: 10, borderBottom: "2px solid #00E5FF", borderLeft: "2px solid #00E5FF", borderBottomLeftRadius: "5px" }} />
              <Box sx={{ position: "absolute", bottom: 0, right: 0, width: 10, height: 10, borderBottom: "2px solid #00E5FF", borderRight: "2px solid #00E5FF", borderBottomRightRadius: "5px" }} />

              <Box
                sx={{
                  bgcolor: "#FFFFFF",
                  borderRadius: "8px",
                  px: 2.5,
                  py: 1,
                  width: "100%",
                  maxWidth: 240,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Barcode Graphic Lines */}
                <Box sx={{ display: "flex", alignItems: "center", height: 26, gap: "1.5px", mb: 0.5 }}>
                  {[
                    3, 1, 2, 1, 4, 1, 2, 3, 1, 2, 4, 1, 3, 2, 1, 2, 4, 1, 3,
                    1, 2, 4, 2, 1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3,
                  ].map((w, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        width: w,
                        height: "100%",
                        bgcolor: idx % 2 === 0 ? "#0F172A" : "transparent",
                      }}
                    />
                  ))}
                </Box>
                <Typography sx={{ color: "#0F172A", fontSize: "0.75rem", fontWeight: 900, letterSpacing: "0.12em", fontFamily: "monospace" }}>
                  EIH24US5NXQER09
                </Typography>
              </Box>

              <Typography sx={{ color: "#94A3B8", fontSize: "0.7rem", mt: 0.8, textAlign: "center", fontWeight: 600 }}>
                {t("scannerHold")}
              </Typography>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>

      {/* Scanned Barcode Result Modal Matching Mobile App */}
      <BarcodeResultModal
        open={resultModalOpen}
        scannedBarcode={detectedTicket}
        targetLotteryCode={detectedLotteryCode}
        onClose={() => setResultModalOpen(false)}
        onRescan={() => {
          setResultModalOpen(false);
          handleOpen();
        }}
      />
    </>
  );
}
