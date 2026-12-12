"use client";

import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

/**
 * Renders `**bold**` markers inside one line of text (AI answers and translated UI strings).
 * `boldColor` defaults to the surrounding text colour.
 */
export const renderInlineBold = (text: string, boldColor?: string): React.ReactNode[] =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
    part.length > 4 && part.startsWith("**") && part.endsWith("**") ? (
      <Box key={idx} component="strong" sx={{ fontWeight: 800, ...(boldColor ? { color: boldColor } : {}) }}>
        {part.slice(2, -2)}
      </Box>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    ),
  );

// Helper to format structured AI response with bold text and clean paragraphs
export default function FormattedMessageText({ text, isUser }: { text: string; isUser: boolean }) {
  const lines = text.split("\n");

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.6 }}>
      {lines.map((line, lIdx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <Box key={lIdx} sx={{ height: 6 }} />;
        }

        // Check if line is a bullet item
        const isBullet = trimmed.startsWith("•") || trimmed.startsWith("- ") || trimmed.startsWith("* ");
        const content = isBullet ? trimmed.replace(/^(\s*[-•*]\s*)/, "") : trimmed;

        const renderedLine = renderInlineBold(content, isUser ? "#FEF08A" : "#0F172A");

        if (isBullet) {
          return (
            <Box
              key={lIdx}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1,
                pl: 0.5,
              }}
            >
              <Box
                sx={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  bgcolor: isUser ? "#93C5FD" : "#0B3C5D",
                  mt: "7px",
                  flexShrink: 0,
                }}
              />
              <Typography
                component="div"
                sx={{
                  fontSize: { xs: "0.86rem", sm: "0.91rem" },
                  lineHeight: 1.55,
                  color: isUser ? "#FFFFFF" : "#1E293B",
                  fontWeight: isUser ? 500 : 450,
                }}
              >
                {renderedLine}
              </Typography>
            </Box>
          );
        }

        return (
          <Typography
            key={lIdx}
            sx={{
              fontSize: { xs: "0.86rem", sm: "0.91rem" },
              lineHeight: 1.58,
              color: isUser ? "#FFFFFF" : "#1E293B",
              fontWeight: isUser ? 500 : 450,
            }}
          >
            {renderedLine}
          </Typography>
        );
      })}
    </Box>
  );
}
