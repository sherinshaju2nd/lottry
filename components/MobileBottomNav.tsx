"use client";

import type { KeyboardEvent, ReactNode } from "react";
import Link from "@/components/i18n/LocaleLink";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { usePathWithoutLocale, useT } from "@/lib/i18n/client";
import { ALL_LOTTERIES, getLotteryUrl } from "@/lib/supabase";

const ACTIVE = "#0B3C5D";
const IDLE = "#64748B";

/** One short word per language (nav `bottom*` keys), centred under the icon; long words wrap, never clip. */
const LABEL_SX = {
  fontSize: "0.68rem",
  mt: 0.2,
  lineHeight: 1.2,
  textAlign: "center",
  maxWidth: "100%",
  overflowWrap: "anywhere",
} as const;

interface TabProps {
  href: string;
  label: string;
  active: boolean;
  renderIcon: (color: string) => ReactNode;
}

const Tab = ({ href, label, active, renderIcon }: TabProps) => {
  const color = active ? ACTIVE : IDLE;
  return (
    <Box
      component={Link}
      href={href}
      prefetch={false}
      aria-current={active ? "page" : undefined}
      sx={{
        flex: 1,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        color,
        py: 0.5,
        position: "relative",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      <Box
        sx={{
          px: 1.6,
          py: 0.3,
          borderRadius: "16px",
          bgcolor: active ? "rgba(11, 60, 93, 0.12)" : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.15s ease",
        }}
      >
        {renderIcon(color)}
      </Box>
      <Typography sx={{ ...LABEL_SX, fontWeight: active ? 800 : 600 }}>{label}</Typography>
    </Box>
  );
};

const openScanner = () => window.dispatchEvent(new CustomEvent("open-ai-ticket-scanner"));

const handleScannerKey = (event: KeyboardEvent<HTMLElement>) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openScanner();
  }
};

export default function MobileBottomNav() {
  const pathname = usePathWithoutLocale();
  const t = useT("nav");
  const tc = useT("common");

  const isLotteries =
    pathname === "/lotteries" ||
    pathname === "/lottery" ||
    pathname.startsWith("/lottery/") ||
    ALL_LOTTERIES.some((l) => pathname.startsWith(getLotteryUrl(l.code)));

  return (
    <Box
      component="nav"
      aria-label={t("bottomNavLabel")}
      sx={{
        display: { xs: "flex", md: "none" },
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        // Above sticky header (1100), below MUI Drawer (1200) so the side menu covers it
        zIndex: 1150,
        bgcolor: "rgba(255, 255, 255, 0.96)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderTop: "1px solid rgba(226, 232, 240, 0.9)",
        boxShadow: "0 -3px 14px rgba(15, 23, 42, 0.08)",
        alignItems: "center",
        justifyContent: "space-around",
        px: 1,
        py: 0.5,
        pb: "max(6px, env(safe-area-inset-bottom, 6px))",
        height: "calc(58px + max(4px, env(safe-area-inset-bottom, 4px)))",
      }}
    >
      <Tab
        href="/"
        label={tc("home")}
        active={pathname === "/"}
        renderIcon={(color) => <HomeIcon sx={{ fontSize: 22, color }} />}
      />
      <Tab
        href="/search"
        label={t("bottomSearch")}
        active={pathname === "/search"}
        renderIcon={(color) => <SearchIcon sx={{ fontSize: 22, color }} />}
      />

      {/* Center Elevated Animated Scan Button */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          mt: -2.8,
        }}
      >
        <Box
          onClick={openScanner}
          onKeyDown={handleScannerKey}
          role="button"
          tabIndex={0}
          aria-label={t("openScanner")}
          sx={{
            width: 50,
            height: 50,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #0B3C5D 0%, #0F2C59 100%)",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 16px rgba(11, 60, 93, 0.35)",
            border: "3px solid #FFFFFF",
            cursor: "pointer",
            transition: "transform 0.15s ease, box-shadow 0.15s ease",
            "&:active": {
              transform: "scale(0.92)",
            },
          }}
        >
          <CameraAltIcon sx={{ fontSize: 24, color: "#FFFFFF" }} />
        </Box>
        <Typography aria-hidden sx={{ ...LABEL_SX, fontWeight: 800, color: ACTIVE, mt: 0.3 }}>
          {t("bottomScan")}
        </Typography>
      </Box>

      <Tab
        href="/lotteries"
        label={t("bottomLotteries")}
        active={isLotteries}
        renderIcon={(color) => <ConfirmationNumberIcon sx={{ fontSize: 22, color }} />}
      />
    </Box>
  );
}
