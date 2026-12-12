"use client";

import { useEffect, useState } from "react";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import TranslateIcon from "@mui/icons-material/Translate";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALE_META, PREFIXED_LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { localizePath } from "@/lib/i18n/paths";
import { useLocale, usePathWithoutLocale } from "@/lib/i18n/client";
import { keepQueryOnClick } from "@/components/i18n/LanguageSwitcher";

const DISMISSED_KEY = "klrt_language_hint_dismissed";

const readCookieLocale = (): string | undefined =>
  document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${LOCALE_COOKIE}=`))
    ?.split("=")[1];

/** First supported non-English language in the browser's preferences, unless the visitor already chose. */
const detectSuggestion = (): Locale | null => {
  const chosen = readCookieLocale();
  if (chosen) return null;
  try {
    if (localStorage.getItem(DISMISSED_KEY)) return null;
  } catch (err: unknown) {
    console.warn("[i18n] localStorage unavailable:", err instanceof Error ? err.message : String(err));
  }
  const preferred = (navigator.languages ?? [navigator.language]).map((tag) => tag.toLowerCase().split("-")[0]);
  const firstSupported = preferred.find((code) => isLocale(code));
  return firstSupported && firstSupported !== DEFAULT_LOCALE && (PREFIXED_LOCALES as readonly string[]).includes(firstSupported)
    ? (firstSupported as Locale)
    : null;
};

/**
 * A one-line, dismissible hint on English pages for visitors whose browser prefers Malayalam,
 * Tamil, Hindi, Telugu, Kannada or Bengali. Never redirects: Googlebot and shared links must
 * always get the page they asked for.
 */
const LanguageSuggestion = () => {
  const locale = useLocale();
  const path = usePathWithoutLocale();
  const [suggested, setSuggested] = useState<Locale | null>(null);

  useEffect(() => {
    if (locale !== DEFAULT_LOCALE) return;
    // Browser-only APIs: read after hydration so the server HTML stays the same for everyone.
    const timer = window.setTimeout(() => setSuggested(detectSuggestion()), 0);
    return () => window.clearTimeout(timer);
  }, [locale]);

  if (locale !== DEFAULT_LOCALE || !suggested) return null;
  const { nativeName, hreflang } = LOCALE_META[suggested];

  const dismiss = () => {
    setSuggested(null);
    try {
      localStorage.setItem(DISMISSED_KEY, "1");
    } catch (err: unknown) {
      console.warn("[i18n] could not save dismissal:", err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <div role="note" className="flex items-center justify-center gap-2 border-b border-sky-100 bg-sky-50 px-3 py-1.5 text-sm text-slate-800">
      <TranslateIcon sx={{ fontSize: 16, color: "#0B3C5D" }} aria-hidden />
      <a
        href={localizePath(suggested, path)}
        hrefLang={hreflang}
        lang={hreflang}
        onClick={(event) => {
          keepQueryOnClick(event);
          document.cookie = `${LOCALE_COOKIE}=${suggested}; path=/; max-age=31536000; samesite=lax`;
        }}
        className="font-bold text-[#0B3C5D] underline underline-offset-2"
      >
        {nativeName}
      </a>
      <IconButton size="small" aria-label="Dismiss" onClick={dismiss} sx={{ p: 0.25 }}>
        <CloseIcon sx={{ fontSize: 16 }} />
      </IconButton>
    </div>
  );
};

export default LanguageSuggestion;
