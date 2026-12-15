"use client";

import React, { useState, type ReactNode } from "react";
import { selectUiMode, useUiMode } from "@/lib/uiMode";
import dynamic from "next/dynamic";
import Link from "@/components/i18n/LocaleLink";
import LanguageSwitcher, { LanguageLinkList } from "@/components/i18n/LanguageSwitcher";
import { getBlogBySlug } from "@/data/blogs";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Chip from "@mui/material/Chip";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import CloseIcon from "@mui/icons-material/Close";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import PhoneIcon from "@mui/icons-material/Phone";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import GridViewIcon from "@mui/icons-material/GridView";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CheckIcon from "@mui/icons-material/Check";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlineOutlined";
import SecurityIcon from "@mui/icons-material/Security";
import ShareIcon from "@mui/icons-material/Share";
import DescriptionIcon from "@mui/icons-material/Description";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LocalCafeIcon from "@mui/icons-material/LocalCafe";
import { glowSx } from "@/lib/glowEffect";
import { useLocale, usePathWithoutLocale, useT } from "@/lib/i18n/client";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { formatCatalogWeekday } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { localizedUrl } from "@/lib/i18n/paths";
import type { WeeklyLotteryItem } from "@/lib/lotteryCatalog";
import {
  WEEKLY_LOTTERIES,
  BUMPER_LOTTERIES,
  ALL_LOTTERIES,
  getLotteryUrl,
  getLotteryLogoThumb,
  getLotteryLogoAlt,
} from "@/lib/supabase";
// Loaded only when the digest is opened (keeps it out of the first JS download).
const AiSocialDigestModal = dynamic(() => import("@/components/AiSocialDigestModal"), { ssr: false });


const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : String(err));

const isActivePath = (pathname: string, href: string): boolean =>
  pathname === href || pathname.startsWith(`${href}/`);

/** Icon tile colours of the drawer links. */
const TONES = {
  blue: { bgcolor: "#EFF6FF", border: "1px solid #BFDBFE", color: "#0B3C5D" },
  brightBlue: { bgcolor: "#EFF6FF", border: "1px solid #BFDBFE", color: "#2563EB" },
  green: { bgcolor: "#F0FDF4", border: "1px solid #BBF7D0", color: "#16A34A" },
  amber: { bgcolor: "#FEF3C7", border: "1px solid #FDE68A", color: "#D97706" },
  lightAmber: { bgcolor: "#FFFBEB", border: "1px solid #FDE68A", color: "#D97706" },
  coffee: { bgcolor: "#FEF3C7", border: "1px solid #F59E0B", color: "#D97706" },
  purple: { bgcolor: "#FAF5FF", border: "1px solid #E9D5FF", color: "#9333EA" },
  cyan: { bgcolor: "#ECFEFF", border: "1px solid #A5F3FC", color: "#0891B2" },
  slate: { bgcolor: "#F8FAFC", border: "1px solid #E2E8F0", color: "#475569" },
  red: { bgcolor: "#FEF2F2", border: "1px solid #FECACA", color: "#DC2626" },
} as const;

type Tone = keyof typeof TONES;

interface DrawerLinkProps {
  href?: string;
  onClick: () => void;
  icon: ReactNode;
  tone: Tone;
  label: string;
  hint: string;
  active?: boolean;
  /** Amber "Support Us" card. */
  highlight?: boolean;
}

const DrawerLink = ({ href, onClick, icon, tone, label, hint, active = false, highlight = false }: DrawerLinkProps) => {
  return (
    <Box
      component={href ? Link : "button"}
      href={href}
      type={href ? undefined : "button"}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        p: 1,
        width: "100%",
        borderRadius: "10px",
        textDecoration: "none",
        textAlign: "left",
        font: "inherit",
        cursor: "pointer",
        border: highlight ? "1px solid #FDE68A" : "none",
        mb: highlight ? 0.8 : 0,
        bgcolor: highlight ? (active ? "#FEF3C7" : "#FFFBEB") : active ? "#EFF6FF" : "transparent",
        transition: "all 0.15s ease",
        "&:hover": { bgcolor: highlight ? "#FEF3C7" : "#F8FAFC" },
      }}
    >
      <Box
        sx={{
          ...TONES[tone],
          width: 36,
          height: 36,
          flexShrink: 0,
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: "0.875rem",
            lineHeight: 1.35,
            fontWeight: highlight || active ? 800 : 700,
            color: highlight ? "#92400E" : active ? "#0B3C5D" : "#0F172A",
          }}
        >
          {label}
        </Typography>
        <Typography sx={{ fontSize: "0.68rem", lineHeight: 1.4, color: highlight ? "#B45309" : "#64748B" }}>
          {hint}
        </Typography>
      </Box>
      <ChevronRightIcon sx={{ fontSize: 16, flexShrink: 0, color: highlight ? "#D97706" : "#94A3B8" }} />
    </Box>
  );
};

const SECTION_SX = {
  bgcolor: "#FFFFFF",
  borderRadius: "14px",
  border: "1px solid #F1F5F9",
  p: 1,
  boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
} as const;

/** Small uppercase section label (globals.css drops the uppercase/letter-spacing outside English). */
const SectionHeading = ({ children, inset = true }: { children: ReactNode; inset?: boolean }) => (
  <Typography
    variant="caption"
    sx={{
      fontSize: "0.65rem",
      fontWeight: 800,
      color: "#64748B",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      display: "block",
      lineHeight: 1.5,
      ...(inset ? { px: 1, pt: 0.5, mb: 0.5 } : { mb: 1 }),
    }}
  >
    {children}
  </Typography>
);

interface UiModeCardProps {
  selected: boolean;
  onSelect: () => void;
  icon: ReactNode;
  label: string;
  hint: string;
}

const UiModeCard = ({ selected, onSelect, icon, label, hint }: UiModeCardProps) => (
  <Box
    component="button"
    type="button"
    onClick={onSelect}
    aria-pressed={selected}
    sx={{
      p: 1.2,
      borderRadius: "12px",
      border: "1.5px solid",
      borderColor: selected ? "#0B3C5D" : "#E2E8F0",
      bgcolor: selected ? "#EFF6FF" : "#F8FAFC",
      cursor: "pointer",
      transition: "all 0.15s ease",
      display: "flex",
      flexDirection: "column",
      textAlign: "left",
      font: "inherit",
      minWidth: 0,
      "&:hover": { bgcolor: "#EFF6FF" },
    }}
  >
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", mb: 0.6 }}>
      <Box
        sx={{
          width: 28,
          height: 28,
          borderRadius: "8px",
          bgcolor: selected ? "#DBEAFE" : "#FFFFFF",
          border: "1px solid",
          borderColor: selected ? "#BFDBFE" : "#E2E8F0",
          color: selected ? "#0B3C5D" : "#64748B",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>
      {selected && (
        <Box
          sx={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            bgcolor: "#0B3C5D",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CheckIcon sx={{ fontSize: 12, strokeWidth: 2 }} />
        </Box>
      )}
    </Box>
    <Typography sx={{ fontSize: "0.8rem", lineHeight: 1.35, fontWeight: selected ? 800 : 700, color: selected ? "#0B3C5D" : "#334155" }}>
      {label}
    </Typography>
    <Typography sx={{ fontSize: "0.68rem", lineHeight: 1.4, color: "#64748B", mt: 0.2 }}>{hint}</Typography>
  </Box>
);

interface LotteryMenuItemProps {
  lottery: WeeklyLotteryItem;
  pathname: string;
  onClick: () => void;
  /** Right-hand detail: draw time for weekly draws, jackpot chip for bumpers. */
  aside: ReactNode;
  caption?: string;
}

const LotteryMenuItem = ({ lottery, pathname, onClick, aside, caption }: LotteryMenuItemProps) => {
  const locale = useLocale();
  const t = useT("nav");
  const targetUrl = getLotteryUrl(lottery.code);
  const isActive = isActivePath(pathname, targetUrl);
  const logo = getLotteryLogoThumb(lottery.code);
  const name = getLotteryName(locale, lottery.code, lottery.name);
  const logoAlt = locale === DEFAULT_LOCALE ? getLotteryLogoAlt(lottery.name, lottery.day) : t("lotteryLogoAlt", { name });
  return (
    <MenuItem
      component={Link}
      href={targetUrl}
      prefetch={false}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      sx={{
        borderRadius: "8px",
        py: 0.75,
        px: 1.5,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 1,
        textDecoration: "none",
        color: "inherit",
        whiteSpace: "normal",
        bgcolor: isActive ? "#EBF5FF" : "transparent",
        "&:hover": { bgcolor: "#F0F7FF" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, minWidth: 0 }}>
        {logo ? (
          <Box
            component="img"
            src={logo}
            alt={logoAlt}
            // Menu logos are hidden until the menu opens: lazy stops React preloading all of them.
            loading="lazy"
            sx={{ width: 26, height: 26, borderRadius: "6px", objectFit: "cover", border: "1px solid #E2E8F0", flexShrink: 0 }}
          />
        ) : (
          <Chip
            label={lottery.code}
            size="small"
            sx={{
              fontWeight: 800,
              bgcolor: isActive ? "#0B3C5D" : "#E0F2FE",
              color: isActive ? "#FFFFFF" : "#0369A1",
              fontSize: "0.725rem",
              height: 20,
            }}
          />
        )}
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: isActive ? 800 : 700, color: "#111827", lineHeight: 1.3 }}>
            {name}
          </Typography>
          {caption && (
            <Typography variant="caption" sx={{ color: "#6B7280", fontSize: "0.68rem", fontWeight: 600 }}>
              {caption}
            </Typography>
          )}
        </Box>
      </Box>
      {aside}
    </MenuItem>
  );
};

/** Sections of the mobile drawer (after the theme picker). */
type DrawerSection = {
  heading: string;
  items: (Omit<DrawerLinkProps, "onClick" | "active"> & { onClick?: () => void; active?: boolean })[];
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [digestOpen, setDigestOpen] = useState(false);
  const uiMode = useUiMode();
  const locale = useLocale();
  const t = useT("nav");
  const tc = useT("common");
  const pathname = usePathWithoutLocale();
  const isEnglish = locale === DEFAULT_LOCALE;
  // The admin panel is English-only, so it gets no language switcher.
  const isAdmin = pathname.startsWith("/admin");
  // Articles & News covers the /blog listing, root-level guide posts and /news/{slug} articles.
  const isPostsActive =
    pathname.startsWith("/blog") || pathname.startsWith("/news") || Boolean(getBlogBySlug(pathname.slice(1)));

  const handleSelectUiMode = selectUiMode;

  const handleShareApp = async () => {
    const url = localizedUrl(locale, "/");
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: t("shareTitle"), text: t("shareText"), url });
      } catch (err: unknown) {
        // Closing the share sheet rejects with AbortError: not a failure.
        if (!(err instanceof Error && err.name === "AbortError")) {
          console.warn("[Navbar] share failed:", errorMessage(err));
        }
      }
      return;
    }
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(t("shareWhatsApp", { url }))}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const isLotteryPage =
    pathname === "/lotteries" ||
    pathname === "/lottery" ||
    ALL_LOTTERIES.some((l) => pathname.startsWith(getLotteryUrl(l.code))) ||
    pathname.startsWith("/lottery/");

  const isMenuOpen = Boolean(anchorEl);
  const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleDrawerToggle = () => setMobileOpen((open) => !open);
  const closeDrawer = () => setMobileOpen(false);

  const navButtonSx = (active: boolean, highlightBg = active) => ({
    color: active ? "#0B3C5D" : "#374151",
    fontWeight: active ? 800 : 600,
    borderRadius: "8px",
    bgcolor: highlightBg ? "#EBF5FF" : "transparent",
  });

  // Longer Indic labels: About/Contact (also in the footer) wait for 1200px+, link icons for 1536px+.
  const roomyOnlySx = isEnglish ? {} : { display: { md: "none", lg: "inline-flex" } };

  const drawerSections: DrawerSection[] = [
    {
      heading: t("menuHeading"),
      items: [
        { href: "/", icon: <HomeIcon sx={{ fontSize: 18 }} />, tone: "blue", label: tc("home"), hint: t("homeHint"), active: pathname === "/" },
        { href: "/lotteries", icon: <ConfirmationNumberIcon sx={{ fontSize: 18 }} />, tone: "green", label: t("lotteriesLabel"), hint: t("lotteriesHint"), active: pathname === "/lotteries" },
        { href: "/search", icon: <SearchIcon sx={{ fontSize: 18 }} />, tone: "amber", label: t("ticketCheckerLabel"), hint: t("ticketCheckerHint"), active: pathname === "/search" },
        { href: "/blog", icon: <MenuBookIcon sx={{ fontSize: 18 }} />, tone: "blue", label: t("articlesLabel"), hint: t("articlesHint"), active: isPostsActive },
        { href: "/kerala-lottery-app", icon: <SmartphoneIcon sx={{ fontSize: 18 }} />, tone: "blue", label: t("appLabel"), hint: t("appHint"), active: pathname === "/kerala-lottery-app" },
      ],
    },
    {
      heading: t("guidesHeading"),
      items: [
        { href: "/claim", icon: <EmojiEventsIcon sx={{ fontSize: 18 }} />, tone: "amber", label: t("claimLabel"), hint: t("claimHint"), active: pathname === "/claim" },
        { href: "/guide", icon: <MenuBookIcon sx={{ fontSize: 18 }} />, tone: "purple", label: t("guideLabel"), hint: t("guideHint"), active: pathname === "/guide" },
        { href: "/faq", icon: <HelpOutlineIcon sx={{ fontSize: 18 }} />, tone: "brightBlue", label: t("faqLabel"), hint: t("faqHint"), active: pathname === "/faq" },
      ],
    },
    {
      heading: t("supportHeading"),
      items: [
        { href: "/support", icon: <LocalCafeIcon sx={{ fontSize: 18 }} />, tone: "coffee", label: t("supportLabel"), hint: t("supportHint"), active: pathname === "/support", highlight: true },
        { href: "/about", icon: <InfoOutlinedIcon sx={{ fontSize: 18 }} />, tone: "blue", label: t("linkAbout"), hint: t("aboutHint"), active: pathname === "/about" },
        { href: "/contact", icon: <PhoneIcon sx={{ fontSize: 18 }} />, tone: "cyan", label: t("linkContact"), hint: t("contactHint"), active: pathname === "/contact" },
        { href: "/terms-conditions", icon: <DescriptionIcon sx={{ fontSize: 18 }} />, tone: "slate", label: t("linkTerms"), hint: t("termsHint"), active: pathname === "/terms-conditions" },
        { href: "/privacy-policy", icon: <SecurityIcon sx={{ fontSize: 18 }} />, tone: "green", label: t("linkPrivacy"), hint: t("privacyHint"), active: pathname === "/privacy-policy" },
        { href: "/disclaimer", icon: <InfoOutlinedIcon sx={{ fontSize: 18 }} />, tone: "lightAmber", label: t("linkDisclaimer"), hint: t("disclaimerHint"), active: pathname === "/disclaimer" },
        {
          icon: <ShareIcon sx={{ fontSize: 18 }} />,
          tone: "red",
          label: t("shareLabel"),
          hint: t("shareHint"),
          onClick: () => {
            closeDrawer();
            void handleShareApp();
          },
        },
      ],
    },
  ];

  const menuHeadingSx = { color: "#0B3C5D", fontWeight: 800, letterSpacing: "0.05em", textTransform: "uppercase", fontSize: "0.7rem", lineHeight: 1.5 } as const;

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{
        borderBottom: "1px solid #E5E7EB",
        bgcolor: "#FFFFFF",
        zIndex: 1100,
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4, lg: 5 } }}>
        <Toolbar
          disableGutters
          // Compact on phones so the sticky header doesn't eat ~11% of the screen
          sx={{ justifyContent: "space-between", gap: 1, py: { xs: 0.5, md: 1 }, minHeight: { xs: 60, md: 64 } }}
        >
          {/* Logo & Brand Name */}
          <Box
            component={Link}
            href="/"
            sx={{ display: "flex", alignItems: "center", flexShrink: 0, textDecoration: "none", color: "inherit" }}
          >
            <Box
              component="img"
              src="/logo-round-192.png"
              alt={t("logoAlt")}
              sx={{
                width: { xs: 50, md: 73 },
                height: { xs: 50, md: 75 },
                borderRadius: "50%",
                boxShadow: "0 2px 8px rgba(15,90,36,0.3)",
                objectFit: "contain",
              }}
            />
          </Box>

          {/* Desktop: navigation links + language switcher */}
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: { md: 1, lg: 1.5 }, minWidth: 0 }}>
            <Box
              component="nav"
              aria-label={t("mainNavLabel")}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { md: 0.25, lg: 0.5, xl: 1 },
                // One line per label: the desktop bar only uses the short (`nav*Short`) labels.
                "& > .MuiButton-root": {
                  whiteSpace: "nowrap",
                  minWidth: 0,
                  flexShrink: 0,
                  px: { md: 0.75, lg: 1.25, xl: 2 },
                },
                "& > .MuiButton-root .MuiButton-startIcon": {
                  display: isEnglish ? { md: "none", lg: "inherit" } : { md: "none", xl: "inherit" },
                },
              }}
            >
              <Button component={Link} href="/" startIcon={<HomeIcon />} sx={navButtonSx(pathname === "/", false)}>
                {tc("home")}
              </Button>

              {/* Submenu Dropdown Button for Kerala Lotteries */}
              <Button
                onClick={handleMenuClick}
                endIcon={<KeyboardArrowDownIcon />}
                startIcon={<LocalActivityIcon />}
                aria-haspopup="menu"
                aria-expanded={isMenuOpen ? "true" : undefined}
                sx={{ ...navButtonSx(isLotteryPage, isMenuOpen || isLotteryPage), fontWeight: isLotteryPage ? 800 : 700 }}
              >
                {t("navLotteriesShort")}
              </Button>

              {/* Desktop Popover Menu for Lotteries */}
              <Menu
                anchorEl={anchorEl}
                open={isMenuOpen}
                onClose={handleMenuClose}
                slotProps={{
                  paper: {
                    sx: {
                      mt: 1,
                      borderRadius: "14px",
                      boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                      border: "1px solid #E5E7EB",
                      minWidth: 320,
                      maxWidth: 380,
                      p: 1,
                      maxHeight: 520,
                    },
                  },
                }}
              >
                {/* 1. Weekly Lotteries */}
                <Box sx={{ px: 1.5, py: 0.75, borderBottom: "1px solid #F3F4F6", mb: 0.5 }}>
                  <Typography variant="caption" sx={menuHeadingSx}>
                    {t("menuWeeklyHeading")}
                  </Typography>
                </Box>

                {WEEKLY_LOTTERIES.map((lottery) => (
                  <LotteryMenuItem
                    key={lottery.code}
                    lottery={lottery}
                    pathname={pathname}
                    onClick={handleMenuClose}
                    caption={`${lottery.code} • ${formatCatalogWeekday(locale, lottery.day)}`}
                    aside={
                      <Typography variant="caption" sx={{ color: "#0B3C5D", fontWeight: 700, fontSize: "0.75rem", flexShrink: 0 }}>
                        {t("menuDrawTime")}
                      </Typography>
                    }
                  />
                ))}

                {/* 2. Bumper Lotteries */}
                <Box
                  sx={{
                    px: 1.5,
                    py: 0.75,
                    borderBottom: "1px solid #E5E7EB",
                    bgcolor: "#F9FAFB",
                    borderRadius: "8px",
                    mt: 1,
                    mb: 0.5,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Typography variant="caption" sx={{ ...menuHeadingSx, color: "#374151" }}>
                    {t("menuBumperHeading")}
                  </Typography>
                  <AutoAwesomeIcon sx={{ fontSize: 14, color: "#0B3C5D" }} />
                </Box>

                {BUMPER_LOTTERIES.map((bumper) => (
                  <LotteryMenuItem
                    key={bumper.code}
                    lottery={bumper}
                    pathname={pathname}
                    onClick={handleMenuClose}
                    aside={
                      bumper.jackpot ? (
                        <Chip
                          label={bumper.jackpot.replace("Crore", tc("crore"))}
                          size="small"
                          sx={{ fontWeight: 800, bgcolor: "#EBF5FF", color: "#0B3C5D", fontSize: "0.68rem", height: 18, flexShrink: 0 }}
                        />
                      ) : null
                    }
                  />
                ))}
              </Menu>

              <Button
                component={Link}
                href="/about"
                prefetch={false}
                startIcon={<InfoOutlinedIcon />}
                sx={{ ...navButtonSx(pathname === "/about"), ...roomyOnlySx }}
              >
                {t("navAboutShort")}
              </Button>

              <Button
                component={Link}
                href="/contact"
                prefetch={false}
                startIcon={<PhoneIcon />}
                sx={{ ...navButtonSx(pathname === "/contact"), ...roomyOnlySx }}
              >
                {t("navContactShort")}
              </Button>

              <Button
                component={Link}
                href="/blog"
                prefetch={false}
                startIcon={<MenuBookIcon />}
                sx={{ ...navButtonSx(isPostsActive), fontWeight: isPostsActive ? 800 : 700 }}
              >
                {t("navArticlesShort")}
              </Button>

              <Button
                component={Link}
                href="/search"
                prefetch={false}
                startIcon={<SearchIcon />}
                sx={{ ...navButtonSx(pathname === "/search"), color: "#0B3C5D", fontWeight: 700 }}
              >
                {t("navTicketCheckerShort")}
              </Button>

              {/* "Download App" and "Support Us" are phone-only (mobile header + drawer);
                  on laptops/desktops they are reachable from the footer. */}
            </Box>

            {!isAdmin && (
              <>
                <Box sx={{ display: { md: "flex", lg: "none" } }}>
                  <LanguageSwitcher compact />
                </Box>
                <Box sx={{ display: { xs: "none", lg: "flex" } }}>
                  <LanguageSwitcher />
                </Box>
              </>
            )}
          </Box>

          {/* Mobile Right Controls: App Button, Language & Drawer Toggle */}
          <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center", gap: 1, minWidth: 0 }}>
            <Button
              component={Link}
              href="/kerala-lottery-app"
              size="small"
              startIcon={<SmartphoneIcon sx={{ fontSize: 16, color: "#FFFFFF" }} />}
              sx={{
                // Phones only: hidden on tablets (sm+) as on desktop.
                // glowSx keeps it on one line (no shrink, nowrap): downloadAppShort is one short word everywhere.
                display: { xs: "inline-flex", sm: "none" },
                minWidth: 0,
                // Never squeezed by the flex row: glowSx sets flexShrink: 0 (its overflow is hidden for the glow, so it would clip).
                background: "linear-gradient(135deg, #0B3C5D 0%, #0F2C59 100%)",
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: "0.75rem",
                borderRadius: "8px",
                px: 1.2,
                py: 0.6,
                border: "1px solid rgba(255, 255, 255, 0.15)",
                textTransform: "none",
                ...glowSx({ rgb: "37, 99, 235" }),
                "&:hover": {
                  background: "linear-gradient(135deg, #0F2C59 0%, #1E3A8A 100%)",
                },
              }}
            >
              {t("downloadAppShort")}
            </Button>

            {!isAdmin && <LanguageSwitcher compact />}

            <IconButton
              color="inherit"
              aria-label={t("openMenu")}
              onClick={handleDrawerToggle}
              sx={{
                flexShrink: 0,
                bgcolor: "#F3F4F6",
                p: 0.9,
                borderRadius: "8px",
                border: "1px solid #E5E7EB",
                "&:hover": { bgcolor: "#E5E7EB" },
              }}
            >
              <MenuIcon sx={{ color: "#0B3C5D", fontSize: 22 }} />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile App Style Drawer */}
      <Drawer
        variant="temporary"
        anchor="left"
        open={mobileOpen}
        onClose={closeDrawer}
        ModalProps={{ keepMounted: false }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: { xs: "82vw", sm: 330 },
            maxWidth: 330,
            bgcolor: "#F8FAFC",
            display: "flex",
            flexDirection: "column",
            boxShadow: "4px 0 24px rgba(0,0,0,0.15)",
          },
        }}
      >
        {/* Drawer Header */}
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            bgcolor: "#FAFAFA",
            borderBottom: "1px solid #F1F5F9",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, minWidth: 0 }}>
            <Box
              component="img"
              src="/logo-round-192.png"
              alt={t("logoAlt")}
              sx={{ width: 38, height: 38, flexShrink: 0, borderRadius: "10px", objectFit: "contain" }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: "0.95rem", fontWeight: 800, color: "#0B3C5D", lineHeight: 1.3 }}>
                {tc("keralaLottery")}
              </Typography>
              <Typography sx={{ fontSize: "0.68rem", fontWeight: 600, color: "#64748B", mt: 0.2, lineHeight: 1.4 }}>
                {t("drawerTagline")}
              </Typography>
            </Box>
          </Box>

          <IconButton
            aria-label={t("closeMenu")}
            onClick={closeDrawer}
            size="small"
            sx={{
              width: 32,
              height: 32,
              flexShrink: 0,
              borderRadius: "50%",
              bgcolor: "#F1F5F9",
              color: "#64748B",
              "&:hover": { bgcolor: "#E2E8F0", color: "#0F172A" },
            }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>

        {/* Drawer Scrollable Content */}
        <Box sx={{ p: 1.75, pb: 4, overflowY: "auto", flex: 1, display: "flex", flexDirection: "column", gap: 1.5 }}>
          {!isAdmin && (
            <Box sx={{ ...SECTION_SX, p: 1.5 }}>
              <LanguageLinkList onNavigate={closeDrawer} />
            </Box>
          )}

          {/* UI Theme & Layout */}
          <Box sx={{ ...SECTION_SX, p: 1.5 }}>
            <SectionHeading inset={false}>{t("themeHeading")}</SectionHeading>
            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 1 }}>
              <UiModeCard
                selected={uiMode === "normal"}
                onSelect={() => handleSelectUiMode("normal")}
                icon={<GridViewIcon sx={{ fontSize: 15 }} />}
                label={t("themeNormal")}
                hint={t("themeNormalHint")}
              />
              <UiModeCard
                selected={uiMode === "modern"}
                onSelect={() => handleSelectUiMode("modern")}
                icon={<DashboardIcon sx={{ fontSize: 15 }} />}
                label={t("themeModern")}
                hint={t("themeModernHint")}
              />
            </Box>
          </Box>

          {drawerSections.map(({ heading, items }) => (
            <Box key={heading} sx={SECTION_SX}>
              <SectionHeading>{heading}</SectionHeading>
              {items.map(({ onClick, ...item }) => (
                <DrawerLink key={item.href ?? item.label} {...item} onClick={onClick ?? closeDrawer} />
              ))}
            </Box>
          ))}

          {/* Drawer Footer */}
          <Box sx={{ px: 1, py: 1.5, textAlign: "center" }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.75, mb: 0.5 }}>
              <SecurityIcon sx={{ fontSize: 14, color: "#64748B" }} />
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748B" }}>
                {t("drawerFooterTitle")}
              </Typography>
            </Box>
            <Typography sx={{ fontSize: "0.65rem", color: "#64748B", lineHeight: 1.5 }}>
              {t("drawerFooterText")}
            </Typography>
          </Box>
        </Box>
      </Drawer>

      {/* AI Daily WhatsApp Status & Telegram Digest Modal */}
      <AiSocialDigestModal open={digestOpen} onClose={() => setDigestOpen(false)} />
    </AppBar>
  );
}
