import type { Metadata, Viewport } from "next";
import Script from "next/script";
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
import LanguageSuggestion from "@/components/i18n/LanguageSuggestion";
import { GA_MEASUREMENT_ID, getConsentDefaultsScript, getGtagInitScript } from "@/lib/analytics";
import { notFound } from "next/navigation";
import { LOCALES, LOCALE_META, SITE_URL, isLocale, type Locale } from "@/lib/i18n/config";
import { getFontClassName } from "@/lib/i18n/fonts";
import { getLegacyEnglishRootMetadata } from "@/lib/i18n/legacyEnglishMetadata";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { GLOBAL_NAMESPACES } from "@/lib/i18n/messages";
import { I18nProvider } from "@/lib/i18n/client";
import { renderRich } from "@/components/i18n/RichText";
import "../globals.css";

export const revalidate = 86400; // Cache 24h; updated instantly on-demand via revalidatePath when live results sync

// Pinch-zoom is allowed (accessibility). iOS no longer auto-zooms into inputs because
// globals.css keeps input text at >= 16px on iOS only.
export const viewport: Viewport = {
  themeColor: "#0B3C5D",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * Site-wide defaults in the page's language. Every page sets its own title, description,
 * canonical and hreflang (lib/i18n/metadata.ts buildPageMetadata); there is deliberately no
 * default canonical here, so a page can never inherit the homepage's.
 */
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  // English keeps its site-wide defaults exactly as before the language work.
  if (locale === "en") return getLegacyEnglishRootMetadata();
  const t = getT(locale, "seo");
  const { ogLocale } = LOCALE_META[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("siteTitle"),
      template: `%s | ${t("titleSuffix")}`,
    },
    description: t("siteDescription"),
    authors: [{ name: "Kerala Lottery Results Team" }],
    creator: "Kerala Lottery Results",
    publisher: "Kerala Lottery Results",
    applicationName: t("siteName"),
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
    openGraph: {
      siteName: t("siteName"),
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1024,
          height: 1024,
          alt: t("siteName"),
        },
      ],
      locale: ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      images: [`${SITE_URL}/og-image.png`],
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

export const generateStaticParams = (): { lang: Locale }[] => LOCALES.map((lang) => ({ lang }));

// No `dynamicParams = false` here: a layout setting applies to every route below it, so it
// turned the on-demand lottery pages (/karunya, /karunya/2026-12-12: not listed at build time)
// into 404s in production. Unknown languages are rejected below instead (proxy.ts already sends
// only the 7 site languages here).

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  if (!isLocale((await params).lang)) notFound();
  const locale = await resolveLocale(params);
  const t = getT(locale, "nav");
  const messages = getMessages(locale, GLOBAL_NAMESPACES);

  return (
    <html lang={LOCALE_META[locale].hreflang} className={getFontClassName(locale)} suppressHydrationWarning>
      <head>
        {/* Consent Mode v2 defaults: a plain inline script so it runs during parsing, before
            AdSense, GTM and gtag.js (all next/script) can set any cookie. */}
        <script id="consent-defaults" dangerouslySetInnerHTML={{ __html: getConsentDefaultsScript() }} />
        {/* Google AdSense. Loaded with next/script (after hydration): a raw <script> in <head> let
            adsbygoogle inject its own tags into <head> before React hydrated (hydration mismatch)
            and competed with the first render. Site ownership is verified by the meta tag below. */}
        <AdSenseScript />
        <meta name="google-adsense-account" content="ca-pub-9534243975459248" />

        {/* Search Console verification comes from metadata.verification (every language) and the
            HTML file public/googlebdc0ae26b48716d4.html; no hand-written duplicates here. */}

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
          <I18nProvider locale={locale} messages={messages}>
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
              {/* Desktop only (900px+, MUI's md breakpoint): on phones it took two lines above the header.
                  The same "independent, not affiliated" note stays in the footer disclaimer. */}
              <div
                role="note"
                aria-label={t("noticeLabel")}
                className="hidden min-[900px]:block"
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
                <strong>{t("noticeLead")}</strong> {renderRich(t("noticeText"))}{" "}
                <strong style={{ color: "#0B3C5D" }}>{t("noticeGazette")}</strong>.
              </div>
            </HideOnAdmin>
            <HideOnAdmin>
              <LanguageSuggestion />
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
          </I18nProvider>
        </MuiProvider>
      </body>
    </html>
  );
}
