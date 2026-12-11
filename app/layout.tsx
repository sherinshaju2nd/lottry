import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import MuiProvider from "@/components/MuiProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollRestorer from "@/components/ScrollRestorer";
import PwaRegister from "@/components/PwaRegister";
import IosInstallPrompt from "@/components/IosInstallPrompt";
import MobileBottomNav from "@/components/MobileBottomNav";
import HideOnAdmin from "@/components/HideOnAdmin";
import AdSenseScript from "@/components/AdSenseScript";
import LazyGlobalWidgets from "@/components/LazyGlobalWidgets";
import { getTodaySEOPackage } from "@/lib/homeSeo";
import { GA_MEASUREMENT_ID, getGtagInitScript } from "@/lib/analytics";
import "./globals.css";

export const revalidate = 86400; // Cache 24h; updated instantly on-demand via revalidatePath when live results sync

/**
 * Self-hosted Inter (variable font, all weights). Exposed as --font-inter and used by the MUI
 * theme (lib/theme.ts). Replaces the render-blocking fonts.googleapis.com stylesheet; Montserrat
 * was loaded there but never used, so it is dropped.
 */
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

// Pinch-zoom is allowed (accessibility). iOS no longer auto-zooms into inputs because
// globals.css keeps input text at >= 16px on iOS only.
export const viewport: Viewport = {
  themeColor: "#0B3C5D",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Default title/description = the homepage's (today's draw); other pages set their own. */
export async function generateMetadata(): Promise<Metadata> {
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
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Google AdSense. Loaded with next/script (after hydration): a raw <script> in <head> let
            adsbygoogle inject its own tags into <head> before React hydrated (hydration mismatch)
            and competed with the first render. Site ownership is verified by the meta tag below. */}
        <AdSenseScript />
        <meta name="google-adsense-account" content="ca-pub-9534243975459248" />

        {/* Google Search Console Verification */}
        <meta
          name="google-site-verification"
          content="1XeVOR9aNk4f21LP_pNIRfrJHxYaPUuOzeV7HyPAAgw"
        />
        <meta
          name="google-site-verification"
          content="googlebdc0ae26b48716d4"
        />

        {/* Apple & Mobile PWA Meta Tags */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Kerala Lottery" />
        <link rel="apple-touch-icon" href="/apple-touch-icon-180x180.png" />

        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5RV79GG9');`,
          }}
        />
        {/* End Google Tag Manager */}

        {/* Google tag (gtag.js) — GA4 stream "Kerala lottery results" (see lib/analytics.ts).
            The tiny inline init runs early so window.gtag exists and events queue in dataLayer;
            the heavy gtag.js / GTM downloads wait until the browser is idle (lazyOnload). */}
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: getGtagInitScript() }}
        />
        <Script
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />

        {/* Inter is self-hosted via next/font (see `inter` above): no render-blocking Google Fonts stylesheet. */}
        {/* AI & LLM Auto-Discovery Links */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs-Full.txt" />
        {/* Daily RSS / Atom Feed for Fast Googlebot & Search Engine Daily Crawling */}
        <link rel="alternate" type="application/rss+xml" href="/feed.xml" title="Kerala Lottery Results Daily RSS Feed" />

        {/* Instant UI Mode Initializer (Prevents any flash on hard reload) */}
        <script
          id="kerala-ui-mode-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var mode = localStorage.getItem('kerala_lottery_ui_mode');
                  if (mode === 'modern') {
                    document.documentElement.setAttribute('data-ui-mode', 'modern');
                  } else {
                    document.documentElement.setAttribute('data-ui-mode', 'normal');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5RV79GG9"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <MuiProvider>
          <PwaRegister />
          <ScrollRestorer />
          {/* No full-screen splash on the website: it covered content on every page load (interstitial / LCP).
              The installed app uses the phone's own launch screen from the web manifest. */}
          {/* Public-site prompts & fixed overlays are hidden on /admin (they covered admin save buttons on phones) */}
          <HideOnAdmin>
            <IosInstallPrompt />
          </HideOnAdmin>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              minHeight: "100vh",
            }}
          >
            <HideOnAdmin>
              <div
                role="note"
                aria-label="Independent Portal Notice"
                style={{
                  backgroundColor: "#F8FAFC",
                  borderBottom: "1px solid #E2E8F0",
                  color: "#1E293B",
                  fontSize: "12px",
                  lineHeight: 1.4,
                  padding: "6px 12px",
                  textAlign: "center",
                }}
              >
                <strong>Independent Information Portal:</strong> Not affiliated with the Govt. of Kerala or State Lotteries Dept. We never sell tickets or predict numbers. Strictly <strong>18+</strong>. Always verify wins with the{" "}
                <a
                  href="https://statelottery.kerala.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  style={{ color: "#0B3C5D", fontWeight: 700, textDecoration: "underline" }}
                >
                  Official Kerala Gazette
                </a>
                .
              </div>
            </HideOnAdmin>
            <Navbar />
            <main style={{ flex: 1 }}>{children}</main>

            <HideOnAdmin>
              <Footer />
              <MobileBottomNav />
              {/* AI assistant, ticket scanner and install guides load after the page is interactive */}
              <LazyGlobalWidgets />
            </HideOnAdmin>
          </div>
        </MuiProvider>
      </body>
    </html>
  );
}
