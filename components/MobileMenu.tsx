"use client";

import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import type { SvgIconComponent } from "@mui/icons-material";
import ArticleIcon from "@mui/icons-material/NewspaperOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import DescriptionIcon from "@mui/icons-material/DescriptionOutlined";
import EmojiEventsIcon from "@mui/icons-material/EmojiEventsOutlined";
import GridViewIcon from "@mui/icons-material/GridView";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlineOutlined";
import HomeIcon from "@mui/icons-material/HomeOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LayersIcon from "@mui/icons-material/LayersOutlined";
import LocalCafeIcon from "@mui/icons-material/LocalCafeOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBookOutlined";
import PhoneIcon from "@mui/icons-material/PhoneInTalkOutlined";
import SearchIcon from "@mui/icons-material/Search";
import SecurityIcon from "@mui/icons-material/VerifiedUserOutlined";
import ShareIcon from "@mui/icons-material/ShareOutlined";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import WarningIcon from "@mui/icons-material/ReportProblemOutlined";
import Link from "@/components/i18n/LocaleLink";
import { usePathWithoutLocale, useT } from "@/lib/i18n/client";
import { brandLogoProps } from "@/lib/brandLogo";
import { selectUiMode, useUiMode, type UiMode } from "@/lib/uiMode";

/**
 * Phone / tablet side menu, the web version of the mobile app's SideMenuDrawerModal
 * (mobile/src/components/SideMenuDrawerModal.tsx): quick-action tiles, the home layout as a
 * sliding switch, and grouped lists with solid colour icon tiles.
 */
const PRIMARY = "#0B3C5D";
const TEXT = "#0F172A";
const MUTED = "#64748B";
const PRESSED = "#EEF2F7";
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const FOCUS_SX = { "&:focus-visible": { outline: `2px solid ${PRIMARY}`, outlineOffset: "-2px" } } as const;
/** The menu opens from its button only: an edge swipe is the phone's own Back gesture. */
const openByButtonOnly = () => undefined;

/** Resets a <button> or link to a plain tappable box. */
const TAP_SX = { border: 0, m: 0, font: "inherit", textAlign: "left", textDecoration: "none", cursor: "pointer", WebkitTapHighlightColor: "transparent", ...FOCUS_SX } as const;
const ONE_LINE = { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } as const;

interface MenuEntry {
  icon: SvgIconComponent;
  /** Solid icon tile colour. */
  color: string;
  label: string;
  hint?: string;
  href?: string;
  onClick: () => void;
  active?: boolean;
}

const tapProps = ({ href, onClick, active }: Pick<MenuEntry, "href" | "onClick" | "active">) =>
  href
    ? { component: Link, href, prefetch: false, onClick, "aria-current": active ? ("page" as const) : undefined }
    : { component: "button" as const, type: "button" as const, onClick };

/** One settings-style row: colour icon tile, title and hint, chevron. */
const MenuRow = ({ isLast, ...entry }: MenuEntry & { isLast: boolean }) => {
  const { icon: Icon, color, label, hint, active } = entry;
  return (
    <Box
      {...tapProps(entry)}
      sx={{ ...TAP_SX, display: "flex", alignItems: "center", width: "100%", minHeight: 54, p: 0, pl: 1.5, bgcolor: active ? "#EAF2FA" : "transparent", "&:active, &:hover": { bgcolor: PRESSED } }}
    >
      <Box sx={{ width: 30, height: 30, flexShrink: 0, borderRadius: "9px", bgcolor: color, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon sx={{ fontSize: 18 }} />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", ml: 1.5, pr: 1.5, py: 1.25, borderBottom: isLast ? "none" : "1px solid #E6EAF0" }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ ...ONE_LINE, fontSize: 13, lineHeight: 1.3, fontWeight: active ? 900 : 700, color: active ? PRIMARY : TEXT }}>{label}</Box>
          {hint && <Box sx={{ ...ONE_LINE, mt: "1px", fontSize: 11, lineHeight: 1.35, fontWeight: 500, color: MUTED }}>{hint}</Box>}
        </Box>
        <ChevronRightIcon sx={{ fontSize: 19, flexShrink: 0, color: "#C1C7D0" }} />
      </Box>
    </Box>
  );
};

/** Big rounded tile for the most used actions. */
const QuickTile = (entry: MenuEntry) => {
  const { icon: Icon, color, label, active } = entry;
  return (
    <Box
      {...tapProps(entry)}
      sx={{
        ...TAP_SX,
        flex: 1,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "7px",
        py: 1.5,
        px: 0.5,
        borderRadius: "18px",
        bgcolor: "#FFFFFF",
        boxShadow: active ? `0 0 0 2px ${PRIMARY}` : "0 2px 6px rgba(15, 23, 42, 0.05)",
        "&:active": { bgcolor: PRESSED },
      }}
    >
      <Box sx={{ width: 38, height: 38, borderRadius: "12px", bgcolor: color, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon sx={{ fontSize: 21 }} />
      </Box>
      <Box sx={{ fontSize: 11, lineHeight: 1.25, fontWeight: 800, color: TEXT, textAlign: "center" }}>{label}</Box>
    </Box>
  );
};

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <Box component="h2" sx={{ m: 0, mt: 2.5, mb: 1, ml: 0.75, fontSize: 11, lineHeight: 1.4, fontWeight: 800, letterSpacing: "0.3px", textTransform: "uppercase", color: MUTED }}>
    {children}
  </Box>
);

/** Home layout switch: a navy lens slides and stretches between the two options. */
const LayoutSwitch = ({ label, options }: { label: string; options: { mode: UiMode; label: string; icon: SvgIconComponent }[] }) => {
  const uiMode = useUiMode();
  const index = Math.max(options.findIndex(({ mode }) => mode === uiMode), 0);
  return (
    <Box
      role="group"
      aria-label={label}
      sx={{ position: "relative", display: "flex", height: 44, p: "4px", boxSizing: "border-box", borderRadius: "22px", background: "linear-gradient(to bottom, #FFFFFF, #F8FAFC)", boxShadow: "0 3px 8px rgba(11, 60, 93, 0.1)" }}
    >
      <Box
        aria-hidden
        sx={{ position: "absolute", top: 4, bottom: 4, left: 4, width: `calc((100% - 8px) / ${options.length})`, transition: "transform 0.4s cubic-bezier(0.34, 1.4, 0.64, 1)", [REDUCED_MOTION]: { transition: "none" } }}
        style={{ transform: `translateX(${index * 100}%)` }}
      >
        <Box
          key={uiMode}
          sx={{
            height: "100%",
            borderRadius: "18px",
            bgcolor: PRIMARY,
            boxShadow: "0 3px 6px rgba(11, 60, 93, 0.3)",
            animation: "menuLensStretch 0.4s ease-out",
            "@keyframes menuLensStretch": { "0%, 100%": { transform: "scaleX(1)" }, "35%": { transform: "scaleX(1.1)" } },
            [REDUCED_MOTION]: { animation: "none" },
          }}
        />
      </Box>
      {options.map(({ mode, label: text, icon: Icon }) => {
        const active = mode === uiMode;
        return (
          <Box
            key={mode}
            component="button"
            type="button"
            aria-pressed={active}
            onClick={() => selectUiMode(mode)}
            sx={{ ...TAP_SX, position: "relative", flex: 1, minWidth: 0, p: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 0.75, borderRadius: "18px", bgcolor: "transparent", fontSize: 11, fontWeight: active ? 900 : 700, color: active ? "#FFFFFF" : "#334155", transition: "color 0.2s ease" }}
          >
            <Icon sx={{ fontSize: 16 }} />
            {text}
          </Box>
        );
      })}
    </Box>
  );
};

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onShare: () => void;
  /** Articles & News also covers root-level guide posts, which only the header can tell apart. */
  isPostsActive: boolean;
}

export default function MobileMenu({ open, onClose, onShare, isPostsActive }: MobileMenuProps) {
  const pathname = usePathWithoutLocale();
  const t = useT("nav");
  const tc = useT("common");

  const page = (href: string, icon: SvgIconComponent, color: string, label: string, hint?: string, active = pathname === href): MenuEntry => ({
    href, icon, color, label, hint, active, onClick: onClose,
  });

  const quickActions: MenuEntry[] = [
    page("/search", SearchIcon, "#F59E0B", t("ticketCheckerLabel")),
    page("/kerala-lottery-app", SmartphoneIcon, PRIMARY, t("downloadAppShort")),
    {
      icon: ShareIcon,
      color: "#10B981",
      label: t("shareLabel"),
      onClick: () => {
        onClose();
        onShare();
      },
    },
  ];

  const sections: { title: string; entries: MenuEntry[] }[] = [
    {
      title: t("menuHeading"),
      entries: [
        page("/", HomeIcon, PRIMARY, tc("home"), t("homeHint")),
        page("/lotteries", ConfirmationNumberIcon, "#16A34A", t("lotteriesLabel"), t("lotteriesHint")),
        page("/blog", ArticleIcon, "#7C3AED", t("articlesLabel"), t("articlesHint"), isPostsActive),
      ],
    },
    {
      title: t("guidesHeading"),
      entries: [
        page("/claim", EmojiEventsIcon, "#D97706", t("claimLabel"), t("claimHint")),
        page("/guide", MenuBookIcon, "#9333EA", t("guideLabel"), t("guideHint")),
        page("/faq", HelpOutlineIcon, "#2563EB", t("faqLabel"), t("faqHint")),
      ],
    },
    {
      title: t("supportHeading"),
      entries: [
        page("/support", LocalCafeIcon, "#E11D48", t("supportLabel"), t("supportHint")),
        page("/about", InfoOutlinedIcon, PRIMARY, t("linkAbout")),
        page("/contact", PhoneIcon, "#0891B2", t("linkContact")),
        page("/terms-conditions", DescriptionIcon, "#64748B", t("linkTerms")),
        page("/privacy-policy", SecurityIcon, "#059669", t("linkPrivacy")),
        page("/disclaimer", WarningIcon, "#CA8A04", t("linkDisclaimer")),
      ],
    },
  ];

  return (
    <SwipeableDrawer
      anchor="left"
      open={open}
      onClose={onClose}
      onOpen={openByButtonOnly}
      disableSwipeToOpen
      disableDiscovery
      ModalProps={{ keepMounted: false }}
      slotProps={{ backdrop: { sx: { bgcolor: "rgba(15, 23, 42, 0.45)" } } }}
      sx={{
        display: { xs: "block", md: "none" },
        "& .MuiDrawer-paper": {
          boxSizing: "border-box",
          width: "86vw",
          maxWidth: 360,
          bgcolor: "#F2F4F8",
          borderRadius: "0 28px 28px 0",
          boxShadow: "6px 0 24px rgba(15, 23, 42, 0.22)",
          // The rounded panel clips; its content scrolls
          overflow: "hidden",
        },
      }}
    >
      <Box
        component="nav"
        aria-label={t("menuHeading")}
        sx={{
          height: "100%",
          boxSizing: "border-box",
          overflowY: "auto",
          overscrollBehavior: "contain",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          pt: "calc(14px + env(safe-area-inset-top, 0px))",
          pb: "calc(28px + env(safe-area-inset-bottom, 0px))",
          pl: "max(16px, env(safe-area-inset-left, 0px))",
          pr: 2,
          "@media (max-width: 349px)": { pl: 1.5, pr: 1.5 },
        }}
      >
        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.25 }}>
          <Box component="img" {...brandLogoProps("52px")} alt={t("logoAlt")} sx={{ width: 52, height: 52, flexShrink: 0, borderRadius: "50%", objectFit: "contain" }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ fontSize: 16, lineHeight: 1.22, fontWeight: 900, letterSpacing: "-0.3px", color: TEXT }}>{tc("keralaLottery")}</Box>
            <Box component="span" sx={{ ...ONE_LINE, display: "inline-block", maxWidth: "100%", boxSizing: "border-box", mt: 0.5, px: 1, py: "2px", borderRadius: "999px", bgcolor: "#E2E8F0", fontSize: 11, fontWeight: 800, color: "#475569" }}>
              {t("drawerTagline")}
            </Box>
          </Box>
          <Box
            component="button"
            type="button"
            aria-label={t("closeMenu")}
            onClick={onClose}
            sx={{ ...TAP_SX, width: 36, height: 36, p: 0, flexShrink: 0, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "#FFFFFF", color: "#475569", boxShadow: "0 3px 8px rgba(11, 60, 93, 0.12)", transition: "transform 0.2s ease", "&:active": { transform: "scale(0.88)" } }}
          >
            <CloseIcon sx={{ fontSize: 19 }} />
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 1.25 }}>
          {quickActions.map((entry) => (
            <QuickTile key={entry.label} {...entry} />
          ))}
        </Box>

        <SectionTitle>{t("themeHeading")}</SectionTitle>
        <LayoutSwitch
          label={t("themeHeading")}
          options={[
            { mode: "normal", label: t("themeNormal"), icon: GridViewIcon },
            { mode: "modern", label: t("themeModern"), icon: LayersIcon },
          ]}
        />

        {sections.map(({ title, entries }) => (
          <Box key={title}>
            <SectionTitle>{title}</SectionTitle>
            <Box sx={{ bgcolor: "#FFFFFF", borderRadius: "18px", overflow: "hidden" }}>
              {entries.map((entry, index) => (
                <MenuRow key={entry.label} {...entry} isLast={index === entries.length - 1} />
              ))}
            </Box>
          </Box>
        ))}

        {/* Footer */}
        <Box sx={{ display: "flex", gap: 0.75, mt: 2.75, px: 0.75, color: MUTED }}>
          <SecurityIcon sx={{ fontSize: 15, flexShrink: 0, color: "#94A3B8" }} />
          <Box sx={{ fontSize: 11, lineHeight: 1.45, fontWeight: 500 }}>{t("drawerFooterText")}</Box>
        </Box>
      </Box>
    </SwipeableDrawer>
  );
}
