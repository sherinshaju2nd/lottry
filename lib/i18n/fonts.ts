import {
  Inter,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Kannada,
  Noto_Sans_Malayalam,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
} from "next/font/google";
import type { Locale } from "./config";

/**
 * Self-hosted fonts (next/font). Inter draws Latin text and digits everywhere (--font-inter).
 * Each Indic language gets a Noto Sans family for its own script (--font-script). They are not
 * preloaded: the unicode-range subset is only downloaded on pages that show that script.
 */
export const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

const malayalam = Noto_Sans_Malayalam({ subsets: ["malayalam"], weight: "variable", display: "swap", preload: false, variable: "--font-script" });
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], weight: "variable", display: "swap", preload: false, variable: "--font-script" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: "variable", display: "swap", preload: false, variable: "--font-script" });
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], weight: "variable", display: "swap", preload: false, variable: "--font-script" });
const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], weight: "variable", display: "swap", preload: false, variable: "--font-script" });
const bengali = Noto_Sans_Bengali({ subsets: ["bengali"], weight: "variable", display: "swap", preload: false, variable: "--font-script" });

const SCRIPT_FONT_CLASS: Record<Locale, string> = {
  en: "",
  ml: malayalam.variable,
  ta: tamil.variable,
  hi: devanagari.variable,
  te: telugu.variable,
  kn: kannada.variable,
  bn: bengali.variable,
};

/** Class names for <html>: Inter plus the page language's script font. */
export const getFontClassName = (locale: Locale): string => [inter.variable, SCRIPT_FONT_CLASS[locale]].filter(Boolean).join(" ");
