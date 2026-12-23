"use client";

import React, { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Link from "@/components/i18n/LocaleLink";
import { getBlogBySlug } from "@/data/blogs";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Chip from "@mui/material/Chip";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import PhoneIcon from "@mui/icons-material/Phone";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import MobileMenu from "@/components/MobileMenu";
import AiHeaderButton from "@/components/AiHeaderButton";
import HideOnAdmin from "@/components/HideOnAdmin";
import { brandLogoProps } from "@/lib/brandLogo";
import { glowSx } from "@/lib/glowEffect";
import { useLocale, usePathWithoutLocale, useT } from "@/lib/i18n/client";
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
} from "@/lib/drawShared";
// Loaded only when the digest is opened (keeps it out of the first JS download).
const AiSocialDigestModal = dynamic(() => import("@/components/AiSocialDigestModal"), { ssr: false });


const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : String(err));

const isActivePath = (pathname: string, href: string): boolean =>
  pathname === href || pathname.startsWith(`${href}/`);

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
  const targetUrl = getLotteryUrl(lottery.code);
  const isActive = isActivePath(pathname, targetUrl);
  const logo = getLotteryLogoThumb(lottery.code);
  const name = getLotteryName(locale, lottery.code, lottery.name);
  const logoAlt = getLotteryLogoAlt(lottery.name, lottery.day);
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

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [digestOpen, setDigestOpen] = useState(false);
  const locale = useLocale();
  const t = useT("nav");
  const tc = useT("common");
  const pathname = usePathWithoutLocale();
  // Articles & News covers the /blog listing, root-level guide posts and /news/{slug} articles.
  const isPostsActive =
    pathname.startsWith("/blog") || pathname.startsWith("/news") || Boolean(getBlogBySlug(pathname.slice(1)));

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

  // About/Contact (also in the footer) wait for 1200px+, link icons for 1536px+.
  const roomyOnlySx = {};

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
        // iPhone / iPad: frosted bar like the app's; the page shows softly through while scrolling
        "@supports (-webkit-touch-callout: none)": {
          bgcolor: "rgba(255, 255, 255, 0.82)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          backdropFilter: "blur(20px) saturate(180%)",
        },
        // Installed app: keep clear of the status bar, and of the notch in landscape
        pt: "env(safe-area-inset-top, 0px)",
        pl: "env(safe-area-inset-left, 0px)",
        pr: { xs: "env(safe-area-inset-right, 0px)", md: 0 },
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4, lg: 5 } }}>
        <Toolbar
          disableGutters
          // Compact on phones so the sticky header doesn't eat ~11% of the screen
          sx={{ justifyContent: "space-between", gap: 1, py: { xs: 0.5, md: 1 }, minHeight: { xs: 60, md: 64 }, "@media (max-width: 429px)": { minHeight: 52 } }}
        >
          {/* Logo & Brand Name */}
          <Box
            component={Link}
            href="/"
            sx={{ display: "flex", alignItems: "center", flexShrink: 0, textDecoration: "none", color: "inherit" }}
          >
            <Box
              component="img"
              {...brandLogoProps("(max-width: 429px) 42px, (max-width: 899px) 50px, 73px")}
              alt={t("logoAlt")}
              sx={{
                width: { xs: 50, md: 73 },
                height: { xs: 50, md: 75 },
                "@media (max-width: 429px)": { width: 42, height: 42 },
                "@media (max-width: 349px)": { width: 38, height: 38 },
                borderRadius: "50%",
                boxShadow: "0 2px 8px rgba(15,90,36,0.3)",
                objectFit: "contain",
              }}
            />
          </Box>

          {/* Desktop: navigation links */}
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
                  display: { md: "none", lg: "inherit" },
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

          </Box>

          {/* Mobile Right Controls: App Button & Drawer Toggle */}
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
                "@media (max-width: 429px)": { fontSize: "0.68rem", px: 1, py: 0.45, "& .MuiButton-startIcon": { mr: 0.5 }, "& .MuiButton-startIcon svg": { fontSize: 14 } },
                "@media (max-width: 349px)": { fontSize: "0.62rem", px: 0.8 },
                "&:hover": {
                  background: "linear-gradient(135deg, #0F2C59 0%, #1E3A8A 100%)",
                },
              }}
            >
              {t("downloadAppShort")}
            </Button>

            {/* The assistant itself is not loaded on /admin */}
            <HideOnAdmin>
              <AiHeaderButton />
            </HideOnAdmin>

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
                "@media (max-width: 429px)": { p: 0.7 },
              }}
            >
              <MenuIcon sx={{ color: "#0B3C5D", fontSize: 22, "@media (max-width: 429px)": { fontSize: 19 } }} />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile App Style Drawer */}
      <MobileMenu open={mobileOpen} onClose={closeDrawer} onShare={() => void handleShareApp()} isPostsActive={isPostsActive} />

      {/* AI Daily WhatsApp Status & Telegram Digest Modal */}
      {digestOpen && <AiSocialDigestModal open onClose={() => setDigestOpen(false)} />}
    </AppBar>
  );
}
