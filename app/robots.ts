import { MetadataRoute } from "next";
import { PREFIXED_LOCALES } from "@/lib/i18n/config";

const ALLOW_PATHS = [
  "/",
  "/feed.xml",
  "/llms.txt",
  "/llms-full.txt",
  "/kerala-lottery-app",
  "/lotteries",
  "/claim",
  "/guide",
  "/faq",
  "/blog",
  "/.well-known/assetlinks.json",
  "/.well-known/apple-app-site-association",
];

/** The language homepages and their main sections (same pages as English, under /ml, /ta …). */
const LANGUAGE_ALLOW_PATHS = PREFIXED_LOCALES.map((locale) => `/${locale}`);

const DISALLOW_PATHS = [
  "/admin/",
  "/api/",
  "/search?*",
  // Ticket-search result URLs in every language (/ml/search?q=…)
  ...PREFIXED_LOCALES.map((locale) => `/${locale}/search?*`),
  "/*?highlight=*",
  "/*?q=*",
];

/**
 * AI answer-engine & assistant crawlers (AEO). Allowed so ChatGPT, Claude, Perplexity,
 * Gemini and Copilot can cite this site; private/API paths stay blocked.
 */
const AI_ANSWER_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

/** Scrapers / SEO-tool crawlers that cost bandwidth and send no visitors. */
const BLOCKED_BOTS = [
  "Bytespider",
  "CCBot",
  "AhrefsBot",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "PetalBot",
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.keralalotteryresultstoday.in";

  return {
    rules: [
      { userAgent: "*", allow: [...ALLOW_PATHS, ...LANGUAGE_ALLOW_PATHS], disallow: DISALLOW_PATHS },
      { userAgent: AI_ANSWER_BOTS, allow: [...ALLOW_PATHS, ...LANGUAGE_ALLOW_PATHS], disallow: DISALLOW_PATHS },
      { userAgent: BLOCKED_BOTS, disallow: ["/"] },
    ],
    // feed.xml stays discoverable via <link rel="alternate">; listed here it was parsed as a
    // sitemap and flagged "Invalid representation" (every URL in it is already in sitemap.xml).
    sitemap: [`${baseUrl}/sitemap.xml`, ...PREFIXED_LOCALES.map((locale) => `${baseUrl}/sitemaps/${locale}.xml`)],
    host: "www.keralalotteryresultstoday.in",
  };
}
