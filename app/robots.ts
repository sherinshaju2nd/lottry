import { MetadataRoute } from "next";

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

const DISALLOW_PATHS = [
  "/admin/",
  "/api/",
  "/search?*",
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
      { userAgent: "*", allow: ALLOW_PATHS, disallow: DISALLOW_PATHS },
      { userAgent: AI_ANSWER_BOTS, allow: ALLOW_PATHS, disallow: DISALLOW_PATHS },
      { userAgent: BLOCKED_BOTS, disallow: ["/"] },
    ],
    // feed.xml stays discoverable via <link rel="alternate">; listed here it was parsed as a
    // sitemap and flagged "Invalid representation" (every URL in it is already in sitemap.xml).
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
