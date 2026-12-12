/**
 * The English site-wide metadata exactly as it was before the language work (app/layout.tsx at
 * 641aa1e): the homepage title/description/keywords of the day as defaults, the canonical,
 * Open Graph and Twitter defaults that English pages inherit. English URLs must not change;
 * only hreflang alternates are added, by the pages themselves.
 */
import type { Metadata } from "next";
import { getTodaySEOPackage } from "@/lib/homeSeo";

export const getLegacyEnglishRootMetadata = async (): Promise<Metadata> => {
  const seoData = await getTodaySEOPackage();

  return {
    metadataBase: new URL("https://www.keralalotteryresultstoday.in"),
    title: {
      default: seoData.title,
      template: "%s | Kerala Lottery",
    },
    description: seoData.description,
    keywords: seoData.keywords,
    authors: [{ name: "Kerala Lottery Results Team" }],
    creator: "Kerala Lottery Results",
    publisher: "Kerala Lottery Results",
    applicationName: "Kerala Lottery Result Today",
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: "Kerala Lottery",
    },
    formatDetection: {
      telephone: false,
    },
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/icon-128x128.png", sizes: "128x128", type: "image/png" },
        { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-256x256.png", sizes: "256x256", type: "image/png" },
        { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        {
          url: "/apple-touch-icon-180x180.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
    alternates: {
      canonical: "https://www.keralalotteryresultstoday.in",
    },
    openGraph: {
      title: seoData.title,
      description: seoData.description,
      url: "https://www.keralalotteryresultstoday.in",
      siteName: "Kerala Lottery Result Today",
      images: [
        {
          url: "https://www.keralalotteryresultstoday.in/og-image.png",
          width: 1024,
          height: 1024,
          alt: `${seoData.lotteryName} Result Today - Kerala Lottery`,
        },
        {
          url: "https://www.keralalotteryresultstoday.in/website-banner-1600x500.png",
          width: 1600,
          height: 500,
          alt: "Kerala Lottery Schedule & Live Draw Banner",
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.title,
      description: seoData.description,
      images: ["https://www.keralalotteryresultstoday.in/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "1XeVOR9aNk4f21LP_pNIRfrJHxYaPUuOzeV7HyPAAgw",
    },
    // No itunes/apple-itunes-app meta until a real App Store ID exists (placeholder IDs look deceptive).
    other: {
      "google-play-app": "app-id=com.keralalotteryresultstoday.app",
    },
  };
};
