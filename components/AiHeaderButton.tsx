"use client";

import Box from "@mui/material/Box";
import { warmWidget } from "@/lib/globalWidgets";
import { useT } from "@/lib/i18n/client";

const openAssistant = () => window.dispatchEvent(new CustomEvent("open-ai-voice-assistant"));

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

/**
 * AI assistant entry in the phone header: a labelled pill in the site's own navy and gold. Light,
 * so it reads as a second action next to the solid navy "Download App" button.
 */
export default function AiHeaderButton() {
  const t = useT("ai");
  return (
    <Box
      component="button"
      type="button"
      onPointerDown={() => warmWidget("assistant")}
      onClick={openAssistant}
      aria-label={t("askAi")}
      sx={{
        flexShrink: 0,
        height: 38,
        m: 0,
        py: 0,
        pl: "10px",
        pr: "13px",
        display: "flex",
        alignItems: "center",
        gap: "5px",
        border: "1.5px solid #EDB92E",
        boxSizing: "border-box",
        borderRadius: "999px",
        color: "#0B3C5D",
        font: "inherit",
        fontSize: 13,
        lineHeight: 1,
        fontWeight: 700,
        letterSpacing: "-0.01em",
        whiteSpace: "nowrap",
        bgcolor: "#FFF3CC",
        cursor: "pointer",
        transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        WebkitTapHighlightColor: "transparent",
        "&:active": { transform: "scale(0.94)", bgcolor: "#FFE69A" },
        "&:focus-visible": { outline: "2px solid #0B3C5D", outlineOffset: "2px" },
        "& svg": { width: 19, height: 19, flexShrink: 0 },
        "& .ai-star": {
          transformOrigin: "10px 13px",
          animation: "aiTwinkle 4.2s ease-in-out infinite",
          "@keyframes aiTwinkle": { "0%, 72%, 100%": { transform: "scale(1) rotate(0deg)" }, "84%": { transform: "scale(1.14) rotate(16deg)" } },
        },
        "& .ai-star-small": {
          transformOrigin: "19px 5px",
          animation: "aiTwinkleSmall 4.2s ease-in-out infinite",
          "@keyframes aiTwinkleSmall": { "0%, 66%, 100%": { opacity: 1, transform: "scale(1)" }, "78%": { opacity: 0.35, transform: "scale(0.6)" } },
        },
        [REDUCED_MOTION]: { "& .ai-star, & .ai-star-small": { animation: "none" } },
        "@media (max-width: 429px)": { height: 33, pl: "8px", pr: "10px", gap: "4px", fontSize: 11.5, "& svg": { width: 16, height: 16 } },
        "@media (max-width: 349px)": { height: 30, pl: "7px", pr: "9px", fontSize: 10.5, "& svg": { width: 14, height: 14 } },
      }}
    >
      <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
        <path className="ai-star" fill="#D98A00" d="M10 3C10.6 9.2 13.8 12.4 20 13C13.8 13.6 10.6 16.8 10 23C9.4 16.8 6.2 13.6 0 13C6.2 12.4 9.4 9.2 10 3Z" />
        <path className="ai-star-small" fill="#0B3C5D" d="M19 0.5C19.3 3.4 20.6 4.7 23.5 5C20.6 5.3 19.3 6.6 19 9.5C18.7 6.6 17.4 5.3 14.5 5C17.4 4.7 18.7 3.4 19 0.5Z" />
      </svg>
      {t("askAi")}
    </Box>
  );
}
