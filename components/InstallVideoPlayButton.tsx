"use client";

import React from "react";
import ButtonBase from "@mui/material/ButtonBase";
import Box from "@mui/material/Box";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

interface InstallVideoPlayButtonProps {
  onClick: () => void;
  label: string;
  size?: number;
}

/** Large centred Play button shown over the install video's poster until the user starts it. */
const InstallVideoPlayButton = ({ onClick, label, size = 72 }: InstallVideoPlayButtonProps) => (
  <ButtonBase
    onClick={onClick}
    aria-label={label}
    sx={{
      position: "absolute",
      inset: 0,
      zIndex: 5,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      bgcolor: "rgba(15, 23, 42, 0.25)",
      transition: "background-color 0.2s ease",
      "&:hover": { bgcolor: "rgba(15, 23, 42, 0.4)" },
      "&:hover .install-video-play-disc": { transform: "scale(1.08)" },
    }}
  >
    <Box
      className="install-video-play-disc"
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(12px)",
        border: "2px solid rgba(255, 255, 255, 0.85)",
        color: "#FFFFFF",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
        transition: "transform 0.2s ease",
      }}
    >
      <PlayArrowIcon sx={{ fontSize: size * 0.55 }} />
    </Box>
  </ButtonBase>
);

export default InstallVideoPlayButton;
