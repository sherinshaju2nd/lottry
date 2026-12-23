"use client";

import Box from "@mui/material/Box";
import { useT } from "@/lib/i18n/client";

const openAssistant = () => window.dispatchEvent(new CustomEvent("open-ai-voice-assistant"));

/**
 * AI assistant entry in the phone header, same as the mobile app's AiHeaderButton: gradient
 * ring, sparkle mark, and a gentle shimmer every few seconds.
 */
export default function AiHeaderButton() {
  const t = useT("ai");
  return (
    <Box
      component="button"
      type="button"
      onClick={openAssistant}
      aria-label={t("launcherAria")}
      sx={{
        flexShrink: 0,
        width: 38,
        height: 38,
        "@media (max-width: 429px)": { width: 33, height: 33, "& svg": { width: 17, height: 17 } },
        "@media (max-width: 349px)": { width: 30, height: 30, "& svg": { width: 15, height: 15 } },
        p: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        border: "2px solid transparent",
        background:
          "linear-gradient(#FFFFFF, #FFFFFF) padding-box, linear-gradient(135deg, #1A73E8 0%, #7C3AED 40%, #DB2777 75%, #F59E0B 100%) border-box",
        cursor: "pointer",
        transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        WebkitTapHighlightColor: "transparent",
        "&:active": { transform: "scale(0.86)" },
        "&:focus-visible": { outline: "2px solid #7C3AED", outlineOffset: "2px" },
        "& svg": {
          animation: "aiSparkle 4.3s ease-in-out infinite",
          "@keyframes aiSparkle": {
            "0%, 74%, 100%": { transform: "scale(1) rotate(0deg)" },
            "85%": { transform: "scale(1.18) rotate(14deg)" },
          },
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        },
      }}
    >
      <svg aria-hidden width="20" height="20" viewBox="0 0 24 24">
        <defs>
          <linearGradient id="aiHeaderStar" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1A73E8" />
            <stop offset="0.45" stopColor="#7C3AED" />
            <stop offset="1" stopColor="#DB2777" />
          </linearGradient>
        </defs>
        <path d="M10.5 1.5C10.5 6.8 6.3 11 1 11C6.3 11 10.5 15.2 10.5 20.5C10.5 15.2 14.7 11 20 11C14.7 11 10.5 6.8 10.5 1.5Z" fill="url(#aiHeaderStar)" />
        <path d="M19 2.5C19 4.2 17.7 5.5 16 5.5C17.7 5.5 19 6.8 19 8.5C19 6.8 20.3 5.5 22 5.5C20.3 5.5 19 4.2 19 2.5Z" fill="#F59E0B" />
      </svg>
    </Box>
  );
}
