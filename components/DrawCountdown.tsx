"use client";

import { Fragment, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { calculateDrawCountdown } from "@/lib/lotteryConfig";
import { useT } from "@/lib/i18n/client";

const CLOCK_SX = {
  flex: 1,
  maxWidth: 140,
  textAlign: "center",
  bgcolor: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(8px)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  py: { xs: 1.5, sm: 2 },
  borderRadius: "14px",
} as const;
/** The seconds clock is gold. */
const SECONDS_SX = { bgcolor: "rgba(251, 191, 36, 0.18)", border: "1px solid rgba(251, 191, 36, 0.4)" } as const;

/**
 * Hours : minutes : seconds until today's draw. It keeps its own time, so a tick redraws only these
 * digits: when the homepage held the time, the whole dashboard was redrawn every second.
 */
export default function DrawCountdown({ isBumper }: { isBumper: boolean }) {
  const t = useT("homeViews");
  const [{ hours, minutes, seconds }, setCountdown] = useState(() => calculateDrawCountdown(isBumper));

  useEffect(() => {
    const tick = () => {
      const next = calculateDrawCountdown(isBumper);
      setCountdown(next);
      // The dashboard swaps this for the live view at draw time; nothing left to count.
      if (next.isDrawPassed) clearInterval(timer);
    };
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [isBumper]);

  const clocks = [
    { key: "hours", value: hours, label: t("hours"), color: "#FFFFFF", labelColor: "rgba(255, 255, 255, 0.75)" },
    { key: "minutes", value: minutes, label: t("minutes"), color: "#FFFFFF", labelColor: "rgba(255, 255, 255, 0.75)" },
    { key: "seconds", value: seconds, label: t("seconds"), color: "#FBBF24", labelColor: "#FDE68A", sx: SECONDS_SX },
  ];

  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: { xs: 1.5, sm: 2.5 } }}>
      {clocks.map(({ key, value, label, color, labelColor, sx }, index) => (
        <Fragment key={key}>
          {index > 0 && <Typography sx={{ fontWeight: 900, fontSize: "2rem", color: "rgba(255, 255, 255, 0.4)" }}>:</Typography>}
          <Box sx={{ ...CLOCK_SX, ...sx }}>
            <Typography
              sx={{ fontFamily: "'Geist Mono', monospace, sans-serif", fontWeight: 900, fontSize: { xs: "2rem", sm: "2.8rem" }, color, lineHeight: 1 }}
            >
              {String(value).padStart(2, "0")}
            </Typography>
            <Typography sx={{ fontSize: "0.72rem", fontWeight: 800, color: labelColor, textTransform: "uppercase", mt: 0.5, letterSpacing: "0.08em" }}>
              {label}
            </Typography>
          </Box>
        </Fragment>
      ))}
    </Box>
  );
}
