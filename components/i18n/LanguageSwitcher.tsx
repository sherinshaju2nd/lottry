"use client";

import { useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import TranslateIcon from "@mui/icons-material/Translate";
import CheckIcon from "@mui/icons-material/Check";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { LOCALES, LOCALE_COOKIE, LOCALE_META, type Locale } from "@/lib/i18n/config";
import { localizePath, stripLocale } from "@/lib/i18n/paths";
import { useLocale, useT } from "@/lib/i18n/client";

/** Remember the choice for a year (preference only: URLs decide the language, never the cookie). */
const rememberLocale = (locale: Locale): void => {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
};

/** Keeps the current query (e.g. /search?q=…) when the link is followed; hrefs stay clean for crawlers. */
export const keepQueryOnClick = (event: MouseEvent<HTMLAnchorElement>): void => {
  const { search } = window.location;
  if (search) event.currentTarget.href = `${event.currentTarget.getAttribute("href") ?? "/"}${search}`;
};

/**
 * The same page in every language: /ml/karunya ⇄ /karunya ⇄ /ta/karunya. Plain <a> links (a full
 * page load), not next/link: the root layout differs per language (<html lang>, script font).
 */
const useLanguageLinks = () => {
  const path = stripLocale(usePathname() ?? "/");
  return LOCALES.map((locale) => ({ locale, href: localizePath(locale, path), ...LOCALE_META[locale] }));
};

interface LanguageSwitcherProps {
  /** Icon + short label only (narrow phone headers). */
  compact?: boolean;
}

/** Header dropdown: current language, then every language in its own script. */
const LanguageSwitcher = ({ compact = false }: LanguageSwitcherProps) => {
  const locale = useLocale();
  const t = useT("nav");
  const links = useLanguageLinks();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);
  const current = LOCALE_META[locale];

  const handleOpen = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <ButtonBase
        aria-label={`${t("changeLanguage")}: ${current.nativeName}`}
        aria-haspopup="menu"
        aria-controls={open ? "language-switcher-menu" : undefined}
        aria-expanded={open ? "true" : undefined}
        onClick={handleOpen}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.5,
          flexShrink: 0,
          height: 38,
          px: compact ? 0.9 : 1.25,
          borderRadius: "10px",
          border: "1px solid #E2E8F0",
          bgcolor: open ? "#EFF6FF" : "#FFFFFF",
          color: "#0B3C5D",
          transition: "background-color 0.15s ease, border-color 0.15s ease",
          "&:hover": { bgcolor: "#F1F5F9", borderColor: "#CBD5E1" },
          "&.Mui-focusVisible": { outline: "2px solid #0B3C5D", outlineOffset: 2 },
        }}
      >
        <TranslateIcon sx={{ fontSize: 18 }} />
        <Box
          component="span"
          lang={current.hreflang}
          sx={{ fontSize: "0.8125rem", fontWeight: 700, lineHeight: 1, whiteSpace: "nowrap" }}
        >
          {compact ? current.short : current.nativeName}
        </Box>
        {!compact && <KeyboardArrowDownIcon sx={{ fontSize: 18, color: "#64748B", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.15s ease" }} />}
      </ButtonBase>
      <Menu
        id="language-switcher-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: { sx: { mt: 0.75, borderRadius: "12px", minWidth: 200, border: "1px solid #E2E8F0", boxShadow: "0 12px 32px rgba(15, 23, 42, 0.12)" } },
          list: { "aria-label": t("languageLabel"), sx: { py: 0.5 } },
        }}
      >
        {links.map(({ locale: target, href, nativeName, englishName, hreflang }) => {
          const selected = target === locale;
          return (
            <MenuItem
              key={target}
              component="a"
              href={href}
              hrefLang={hreflang}
              lang={hreflang}
              selected={selected}
              aria-current={selected ? "page" : undefined}
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                keepQueryOnClick(event);
                rememberLocale(target);
                handleClose();
              }}
              sx={{ gap: 1.5, py: 1, px: 1.75, mx: 0.5, borderRadius: "8px" }}
            >
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontSize: "0.9375rem", fontWeight: selected ? 800 : 600, color: "#0F172A", lineHeight: 1.4 }}>
                  {nativeName}
                </Typography>
                {target !== "en" && (
                  <Typography lang="en" sx={{ fontSize: "0.75rem", color: "#64748B", lineHeight: 1.3 }}>
                    {englishName}
                  </Typography>
                )}
              </Box>
              {selected && <CheckIcon sx={{ fontSize: 18, color: "#0B3C5D" }} />}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};

interface LanguageLinkListProps {
  /** Called after a language is chosen (e.g. closes the mobile drawer). */
  onNavigate?: () => void;
}

/** All languages as a two-column grid (mobile drawer). */
export const LanguageLinkList = ({ onNavigate }: LanguageLinkListProps) => {
  const locale = useLocale();
  const t = useT("nav");
  const links = useLanguageLinks();
  return (
    <Box component="nav" aria-label={t("languageLabel")}>
      <Typography
        sx={{ fontSize: "0.7rem", fontWeight: 800, color: "#64748B", display: "flex", alignItems: "center", gap: 0.5, px: 0.5, mb: 1 }}
      >
        <TranslateIcon sx={{ fontSize: 14 }} /> {t("languageLabel")}
      </Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 0.75 }}>
        {links.map(({ locale: target, href, nativeName, hreflang }) => {
          const selected = target === locale;
          return (
            <Box
              key={target}
              component="a"
              href={href}
              hrefLang={hreflang}
              lang={hreflang}
              aria-current={selected ? "page" : undefined}
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                keepQueryOnClick(event);
                rememberLocale(target);
                onNavigate?.();
              }}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 0.5,
                minHeight: 44,
                px: 1.25,
                borderRadius: "10px",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: selected ? 800 : 600,
                color: selected ? "#0B3C5D" : "#0F172A",
                bgcolor: selected ? "#EFF6FF" : "#FFFFFF",
                border: `1px solid ${selected ? "#BFDBFE" : "#E2E8F0"}`,
                "&:hover": { bgcolor: selected ? "#EFF6FF" : "#F8FAFC" },
              }}
            >
              <span>{nativeName}</span>
              {selected && <CheckIcon sx={{ fontSize: 16 }} />}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default LanguageSwitcher;
