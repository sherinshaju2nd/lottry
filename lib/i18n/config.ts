/**
 * Site languages. Dependency-free (runs in proxy.ts, server and client code).
 * English is the default and is served without a path prefix; every other language lives
 * under /{locale}/... with the same (English) slugs.
 */

export const LOCALES = ["en", "ml", "ta", "hi", "te", "kn", "bn"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE = "en" satisfies Locale;

/** Languages that need a path prefix (all but English). */
export const PREFIXED_LOCALES = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

export const isLocale = (value: string | null | undefined): value is Locale =>
  (LOCALES as readonly string[]).includes(value ?? "");

export interface LocaleMeta {
  /** Name in its own script (switcher, aria labels). */
  nativeName: string;
  /** English name (for English-language UI such as the admin or llms.txt). */
  englishName: string;
  /** Two- or three-letter label for the compact switcher button. */
  short: string;
  /** hreflang value and <html lang>. */
  hreflang: string;
  /** BCP-47 tag with region, for Intl formatting and JSON-LD inLanguage. */
  bcp47: string;
  /** Open Graph locale (og:locale). */
  ogLocale: string;
  /** Script, used by CSS (line height, fonts). */
  script: "latin" | "malayalam" | "tamil" | "devanagari" | "telugu" | "kannada" | "bengali";
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { nativeName: "English", englishName: "English", short: "EN", hreflang: "en", bcp47: "en-IN", ogLocale: "en_IN", script: "latin" },
  ml: { nativeName: "മലയാളം", englishName: "Malayalam", short: "മല", hreflang: "ml", bcp47: "ml-IN", ogLocale: "ml_IN", script: "malayalam" },
  ta: { nativeName: "தமிழ்", englishName: "Tamil", short: "தமி", hreflang: "ta", bcp47: "ta-IN", ogLocale: "ta_IN", script: "tamil" },
  hi: { nativeName: "हिन्दी", englishName: "Hindi", short: "हिं", hreflang: "hi", bcp47: "hi-IN", ogLocale: "hi_IN", script: "devanagari" },
  te: { nativeName: "తెలుగు", englishName: "Telugu", short: "తెలు", hreflang: "te", bcp47: "te-IN", ogLocale: "te_IN", script: "telugu" },
  kn: { nativeName: "ಕನ್ನಡ", englishName: "Kannada", short: "ಕನ್ನ", hreflang: "kn", bcp47: "kn-IN", ogLocale: "kn_IN", script: "kannada" },
  bn: { nativeName: "বাংলা", englishName: "Bengali", short: "বাং", hreflang: "bn", bcp47: "bn-IN", ogLocale: "bn_IN", script: "bengali" },
};

/** Cookie that remembers the visitor's last chosen language (preference only, never a redirect). */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const SITE_URL = "https://www.keralalotteryresultstoday.in";
