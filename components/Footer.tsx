"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "@/components/i18n/LocaleLink";
import {
  GooglePlayIcon,
  AppleIcon,
  WindowsIcon,
  PLAY_STORE_URL,
} from "./DownloadAppModal";
import { BUMPER_LOTTERIES, WEEKLY_LOTTERIES } from "@/lib/lotteryCatalog";
import { getLotteryUrl } from "@/lib/lotterySlugs";
import { MIN_TAP_SIZE } from "@/lib/responsiveSx";
import { useLocale, usePathWithoutLocale, useT } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, SITE_URL } from "@/lib/i18n/config";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import type { MessageKey } from "@/lib/i18n/messages";

/**
 * English pages list the lotteries by their Malayalam names (people search for them that way);
 * every other language uses its own names.
 */
const LOTTERY_GROUPS = [
  { titleMl: "പ്രതിവാര ലോട്ടറികൾ", titleKey: "weeklyLotteries", lotteries: WEEKLY_LOTTERIES },
  { titleMl: "ബംപർ ലോട്ടറികൾ", titleKey: "bumperLotteries", lotteries: BUMPER_LOTTERIES },
] as const satisfies readonly { titleMl: string; titleKey: MessageKey<"footer">; lotteries: unknown }[];

const LINK_SX = {
  color: "#4B5563",
  textDecoration: "none",
  fontWeight: 600,
  "&:hover": { color: "#0B3C5D" },
} as const;

/** Page links under the logo (same order as before). Labels come from nav, footer or common. */
const PAGE_LINKS = [
  { href: "/", ns: "common", key: "home" },
  { href: "/#schedule", ns: "footer", key: "weeklySchedule" },
  { href: "/faq", ns: "nav", key: "linkFaq" },
  { href: "/kerala-lottery-tax-calculator", ns: "footer", key: "taxCalculator" },
  { href: "/terms-conditions", ns: "nav", key: "linkTerms" },
  { href: "/privacy-policy", ns: "nav", key: "linkPrivacy" },
  { href: "/disclaimer", ns: "nav", key: "linkDisclaimer" },
  {
    href: "/kerala-lottery-app",
    ns: "footer",
    key: "downloadApp",
    icon: "📱 ",
    sx: { color: "#0B3C5D", fontWeight: 700, "&:hover": { color: "#10B981" } },
  },
  {
    href: "/support",
    ns: "nav",
    key: "linkSupport",
    sx: {
      color: "#B45309",
      fontWeight: 800,
      bgcolor: "#FFFBEB",
      px: 1,
      py: 0.3,
      borderRadius: "6px",
      border: "1px solid #FDE68A",
      "&:hover": { color: "#92400E", bgcolor: "#FEF3C7" },
    },
  },
  { href: "/about", ns: "nav", key: "linkAbout" },
  { href: "/contact", ns: "nav", key: "linkContact" },
] as const;

const storeButtonSx = (hoverBorder: string) => ({
  py: 1.25,
  px: 2.8,
  borderRadius: "14px",
  borderColor: "rgba(255, 255, 255, 0.2)",
  color: "#FFFFFF",
  fontWeight: 800,
  fontSize: "0.925rem",
  textTransform: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  bgcolor: "rgba(255, 255, 255, 0.06)",
  boxShadow: "0 4px 14px rgba(0, 0, 0, 0.25)",
  transition: "all 0.2s ease",
  "&:hover": {
    bgcolor: "rgba(255, 255, 255, 0.14)",
    borderColor: hoverBorder,
    transform: "translateY(-2px)",
  },
});

export default function Footer() {
  const locale = useLocale();
  const t = useT("footer");
  const tn = useT("nav");
  const tc = useT("common");
  const pathname = usePathWithoutLocale();
  const isAppPage = pathname === "/kerala-lottery-app" || pathname === "/app";
  const isEnglish = locale === DEFAULT_LOCALE;

  const linkLabel = ({ ns, key }: (typeof PAGE_LINKS)[number]): string => {
    if (ns === "common") return tc(key);
    if (ns === "footer") return t(key);
    return tn(key);
  };

  const handleWindowsDirectInstall = async () => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      deferredPwaPrompt?: {
        prompt: () => Promise<void>;
        userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
      };
    };

    if (win.deferredPwaPrompt) {
      try {
        await win.deferredPwaPrompt.prompt();
        const choice = await win.deferredPwaPrompt.userChoice;
        if (choice.outcome === "accepted") {
          win.deferredPwaPrompt = undefined;
        }
      } catch (err: unknown) {
        console.warn("Direct install prompt error:", err instanceof Error ? err.message : String(err));
      }
      return;
    }
    alert(window.matchMedia("(display-mode: standalone)").matches ? t("pwaInstalled") : t("pwaWindowsSteps"));
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#FFFFFF",
        borderTop: "1px solid #E5E7EB",
        py: 6,
        mt: "auto",
      }}
    >
      <Container
        maxWidth={false}
        sx={{ px: { xs: 2, sm: 3, md: 4, lg: 5 }, textAlign: "center" }}
      >
        {/* App Download Promo Banner (Sleek Modern Glass Design) */}
        {!isAppPage && (
          <Box
            sx={{
              display: { xs: "none", md: "block" },
              maxWidth: 820,
              mx: "auto",
              mb: 5,
              p: { xs: 3, sm: 4 },
              borderRadius: "24px",
              background: "linear-gradient(135deg, #090D16 0%, #0F172A 100%)",
              color: "#FFFFFF",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Soft Ambient Background Glow */}
            <Box
              sx={{
                position: "absolute",
                top: "-50%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "400px",
                height: "200px",
                borderRadius: "50%",
                background:
                  "radial-gradient(ellipse at center, rgba(56, 189, 248, 0.15) 0%, rgba(99, 102, 241, 0.08) 40%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <Typography
              variant="h5"
              component="p"
              sx={{
                fontWeight: 900,
                fontSize: { xs: "1.35rem", sm: "1.65rem" },
                lineHeight: 1.35,
                color: "#FFFFFF",
                mb: 1,
                position: "relative",
                zIndex: 1,
              }}
            >
              {t("promoTitle")}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#94A3B8",
                maxWidth: 580,
                mx: "auto",
                mb: 3,
                fontSize: "0.925rem",
                lineHeight: 1.6,
                position: "relative",
                zIndex: 1,
              }}
            >
              {t("promoText")}
            </Typography>

            {/* Badges Container (Sleek Glass Pill Buttons) */}
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                gap: 1.5,
                position: "relative",
                zIndex: 1,
              }}
            >
              <Button
                onClick={() => window.dispatchEvent(new CustomEvent("open-ios-install-guide"))}
                variant="outlined"
                sx={storeButtonSx("#38BDF8")}
              >
                <AppleIcon size={20} />
                <span>iPhone (iOS)</span>
              </Button>

              <Button onClick={handleWindowsDirectInstall} variant="outlined" sx={storeButtonSx("#00A4EF")}>
                <WindowsIcon size={18} />
                <span>Windows (PC)</span>
              </Button>

              <Button
                component="a"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                sx={storeButtonSx("#34D399")}
              >
                <GooglePlayIcon size={20} />
                <span>Google Play</span>
              </Button>
            </Box>
          </Box>
        )}

        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mb: 1.5 }}>
          <Box
            component="img"
            src="/logo-round-192.png"
            alt={tn("logoAlt")}
            sx={{ width: 150, height: 150, borderRadius: "50%", objectFit: "contain" }}
          />
        </Box>

        <Typography
          variant="body2"
          sx={{ color: "#4B5563", mb: 3, maxWidth: 800, mx: "auto", fontWeight: 500, lineHeight: 1.7 }}
        >
          <strong>{t("aboutLead")}</strong> {t("aboutText")}
        </Typography>

        {/* 1. Core Page Links */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            columnGap: { xs: 2, sm: 3 },
            rowGap: 0,
            mb: 2.5,
            // Comfortable touch targets on phones without changing the visual text size
            "& > a": { display: "inline-flex", alignItems: "center", minHeight: MIN_TAP_SIZE },
          }}
        >
          {PAGE_LINKS.map((link) => (
            <Typography
              key={link.href}
              variant="body2"
              component={Link}
              href={link.href}
              prefetch={link.href === "/" ? undefined : false}
              sx={{ ...LINK_SX, ...("sx" in link ? link.sx : {}) }}
            >
              {"icon" in link ? link.icon : null}
              {linkLabel(link)}
            </Typography>
          ))}
        </Box>

        {/* Weekly + bumper lotteries by name, each linking to its results archive */}
        <Box
          component="nav"
          aria-label={t("lotteriesNavLabel")}
          sx={{ maxWidth: 900, mx: "auto", mb: 3, display: "grid", gap: 2 }}
        >
          {LOTTERY_GROUPS.map(({ titleMl, titleKey, lotteries }) => (
            <Box key={titleKey}>
              <Typography
                component="h2"
                sx={{ fontSize: "0.8rem", fontWeight: 800, color: "#0B3C5D", mb: 1, lineHeight: 1.5 }}
              >
                {isEnglish ? (
                  <>
                    <Box component="span" lang="ml">{titleMl}</Box>
                    <Box component="span" sx={{ color: "#64748B", fontWeight: 600 }}>{` · ${t(titleKey)}`}</Box>
                  </>
                ) : (
                  t(titleKey)
                )}
              </Typography>
              <Box
                component="ul"
                sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1 }}
              >
                {lotteries.map(({ code, name, nameMl }) => {
                  const localName = getLotteryName(locale, code, name);
                  return (
                    <Box component="li" key={code}>
                      <Typography
                        component={Link}
                        href={getLotteryUrl(code)}
                        prefetch={false}
                        lang={isEnglish ? "ml" : undefined}
                        title={t("lotteryResultTitle", { name: localName })}
                        sx={{
                          display: "inline-block",
                          fontSize: "0.82rem",
                          fontWeight: 700,
                          color: "#334155",
                          textDecoration: "none",
                          bgcolor: "#F8FAFC",
                          border: "1px solid #E2E8F0",
                          borderRadius: "999px",
                          px: 1.5,
                          py: 0.5,
                          lineHeight: 1.6,
                          transition: "color 0.15s ease, border-color 0.15s ease, background-color 0.15s ease",
                          "&:hover": { color: "#0B3C5D", borderColor: "#93C5FD", bgcolor: "#EFF6FF" },
                        }}
                      >
                        {isEnglish ? nameMl : localName}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          ))}
        </Box>

        <Typography
          variant="body2"
          sx={{
            color: "#64748B",
            mb: 3.5,
            maxWidth: 850,
            mx: "auto",
            fontSize: "0.75rem",
            fontStyle: isEnglish ? "italic" : "normal",
            lineHeight: 1.7,
            overflowWrap: "anywhere",
          }}
        >
          <strong>{t("disclaimerLead")}</strong> {tc("siteName")} (
          <a href={`${SITE_URL}/`} style={{ color: "#64748B" }}>
            {`${SITE_URL}/`}
          </a>
          ) {t("disclaimerText")}
        </Typography>

        {/* The year comes from the clock: an ISR page cached over New Year may differ by one. */}
        <Typography variant="caption" suppressHydrationWarning sx={{ color: "#64748B", display: "block", lineHeight: 1.6 }}>
          {t("copyright", { year: new Date().getFullYear() })}•{" "}
          <span style={{ color: "red", fontWeight: 700 }}>{t("neverSell")}</span>
        </Typography>
      </Container>
    </Box>
  );
}
