"use client";

import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";

/** What the assistant is doing; drives the speed and brightness of the glow (as in the mobile app's AiGlow). */
export type AiState = "idle" | "listening" | "thinking";

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";
const RIM_SECONDS: Record<AiState, number> = { idle: 7, listening: 2.2, thinking: 3.2 };
const ORB_SECONDS: Record<AiState, number> = { idle: 9, listening: 3, thinking: 1.8 };
const BREATHE: Record<AiState, { scale: number; seconds: number }> = {
  idle: { scale: 1.035, seconds: 3.6 },
  listening: { scale: 1.12, seconds: 1.04 },
  thinking: { scale: 1.06, seconds: 1.4 },
};

const PANEL = "#0A1024";
const GLASS = "rgba(255, 255, 255, 0.08)";
const GLASS_EDGE = "rgba(255, 255, 255, 0.14)";
const important = <T extends string>(value: T) => `${value} !important` as const;

const blob = (x: number, y: number, r: number, color: string) => `radial-gradient(circle at ${x}% ${y}%, ${color} 0%, transparent ${r}%)`;

/** The assistant's "living" orb: glowing colour blobs that drift and breathe. */
export const AiOrb = ({ state, size, className, sx }: { state: AiState; size: number; className?: string; sx?: SxProps<Theme> }) => {
  const { scale, seconds } = BREATHE[state];
  const layer = { position: "absolute", inset: 0, borderRadius: "50%", [REDUCED_MOTION]: { animation: "none" } } as const;
  return (
    <Box
      aria-hidden
      className={className}
      sx={[
        {
          position: "relative",
          width: size,
          height: size,
          flexShrink: 0,
          animation: `aiBreathe ${seconds}s ease-in-out infinite`,
          "@keyframes aiBreathe": { "0%, 100%": { transform: "scale(1)" }, "50%": { transform: `scale(${scale})` } },
          "@keyframes aiSpin": { to: { transform: "rotate(360deg)" } },
          [REDUCED_MOTION]: { animation: "none" },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box sx={{ ...layer, background: "radial-gradient(circle, rgba(124, 92, 255, 0.35) 38%, transparent 70%)" }} />
      <Box sx={{ ...layer, background: `${blob(39, 40, 27, "#2E9BFF")}, ${blob(62, 59, 26, "#FF4FA3")}`, animation: `aiSpin ${ORB_SECONDS[state]}s linear infinite` }} />
      <Box sx={{ ...layer, background: `${blob(60, 38, 26, "#7C5CFF")}, ${blob(40, 62, 21, "#FF9F45")}`, animation: `aiSpin ${ORB_SECONDS[state]}s linear infinite reverse` }} />
      <Box sx={{ ...layer, background: "radial-gradient(circle at 44% 40%, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.18) 16%, transparent 32%)" }} />
    </Box>
  );
};

/**
 * The sweeping colour edge behind the phone sheet. It clips itself: a layer larger than the
 * sheet inside the sheet would let scrollIntoView() scroll the whole sheet out of place.
 */
export const AiGlowRim = ({ state }: { state: AiState }) => (
  <Box aria-hidden sx={{ display: { xs: "block", md: "none" }, position: "absolute", inset: 0, overflow: "hidden", borderRadius: "inherit", pointerEvents: "none" }}>
    <Box
      sx={{
        position: "absolute",
        left: "calc(50% - 75vmax)",
        top: "calc(50% - 75vmax)",
        width: "150vmax",
        height: "150vmax",
        background: "linear-gradient(135deg, #2E9BFF, #7C5CFF, #FF4FA3, #FF9F45, #2E9BFF)",
        opacity: state === "idle" ? 0.55 : 1,
        transition: "opacity 0.35s ease",
        willChange: "transform",
        animation: `aiRimSpin ${RIM_SECONDS[state]}s linear infinite`,
        "@keyframes aiRimSpin": { to: { transform: "rotate(360deg)" } },
        [REDUCED_MOTION]: { animation: "none" },
      }}
    />
  </Box>
);

/**
 * Phone look of the assistant sheet, copied from the mobile app: dark panel inside the
 * glowing edge (AiGlowRim). Goes on the Dialog paper; the `ai-*`
 * class names mark the parts it restyles. Nothing here applies from 900 px up.
 */
export const phoneAssistantSx = (theme: Theme) => ({
  [theme.breakpoints.down("md")]: {
    p: "3px",
    border: "none",
    bgcolor: PANEL,
    "& .ai-header, & .ai-chips, & .ai-chat, & .ai-dock": { position: "relative", background: PANEL, boxShadow: "none" },
    "& .ai-header": { borderRadius: "21px 21px 0 0" },
    "& .ai-dock": { borderRadius: { xs: 0, sm: "0 0 21px 21px" }, borderTop: "1px solid rgba(255, 255, 255, 0.12)", pb: "calc(10px + env(safe-area-inset-bottom, 0px))" },
    "& .ai-desktop-only": { display: "none" },
    "& .ai-title": { fontSize: 15, whiteSpace: "nowrap" },
    "& .ai-status": { color: "#A5B4FC", fontSize: 11.5, whiteSpace: "nowrap" },
    // Very small phones: the title needs the room more than the small orb
    "@media (max-width: 359px)": { "& .ai-header-orb": { display: "none" }, "& .ai-title": { fontSize: 14 }, "& .ai-status": { fontSize: 10.5 } },
    // Phones in landscape: use the full height, and leave the short screen to the chat
    "@media (max-height: 499px)": { height: "100dvh", maxHeight: "100dvh", my: 0, "& .ai-hero": { display: "none" } },
    "& .ai-lang[aria-pressed=true]": { bgcolor: "#FFFFFF", color: PANEL },
    "& .ai-header .MuiIconButton-root": { width: 32, height: 32, p: 0, bgcolor: GLASS, border: `1px solid ${GLASS_EDGE}`, ml: 0.5 },
    "& .ai-chips": { borderBottom: "none" },
    "& .ai-chat": { scrollbarWidth: "none" },
    "& .ai-chips .MuiChip-root": { bgcolor: GLASS, borderColor: GLASS_EDGE, color: "#E2E8F0" },
    "& .ai-chips .MuiChip-icon": { color: important("#A5B4FC") },
    "& .ai-bot": { background: GLASS, borderColor: GLASS_EDGE, boxShadow: "none" },
    "& .ai-bot .MuiTypography-root, & .ai-bot strong": { color: "#E2E8F0" },
    "& .ai-bot .ai-meta, & .ai-bot .ai-meta .MuiTypography-root": { color: "#94A3B8", borderColor: "rgba(255, 255, 255, 0.1)" },
    "& .ai-bot .MuiIconButton-root": { color: "#A5B4FC" },
    "& .ai-user": { background: "#5B5BF7", boxShadow: "0 4px 10px rgba(91, 91, 247, 0.35)" },
    "& .ai-dock .MuiOutlinedInput-root": { bgcolor: GLASS, color: "#FFFFFF", height: 48 },
    "& .ai-dock .MuiOutlinedInput-root fieldset": { borderColor: important(GLASS_EDGE) },
    "& .ai-dock .MuiOutlinedInput-root.Mui-focused fieldset": { borderColor: important("#7C5CFF") },
    "& .ai-dock input::placeholder": { color: "#94A3B8", opacity: 1 },
    "& .ai-dock .ai-mic": { width: 48, height: 48, bgcolor: "#7C5CFF", border: "1.5px solid rgba(255, 255, 255, 0.35)", boxShadow: "0 0 14px rgba(124, 92, 255, 0.7)" },
    "& .ai-dock .ai-send": { width: 48, height: 48, bgcolor: "#5B5BF7", boxShadow: "none" },
    "& .ai-recording": { bgcolor: "rgba(255, 79, 163, 0.1)", borderColor: "rgba(255, 79, 163, 0.55)" },
  },
});
