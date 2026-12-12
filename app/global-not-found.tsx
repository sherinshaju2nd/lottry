import type { Metadata } from "next";
import { inter } from "@/lib/i18n/fonts";
import "./globals.css";

/**
 * 404 for URLs that match no route at all (the root layout sits under app/[lang], so there is
 * no single layout to render it in). Most bad URLs never get here: proxy.ts answers unknown
 * lottery slugs, dates and posts with its own real 404.
 */
export const metadata: Metadata = {
  title: "Page Not Found | Kerala Lottery Results Today",
  robots: { index: false, follow: true },
};

const GlobalNotFound = () => (
  <html lang="en" className={inter.variable}>
    <body>
      <main style={{ textAlign: "center", padding: "64px 16px", color: "#0F172A" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800 }}>404 – Page not found</h1>
        <p style={{ marginTop: 8 }}>This page does not exist or has been moved.</p>
        <p style={{ marginTop: 16 }}>
          {/* Plain anchors: this page renders outside the app's layouts and router. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" style={{ color: "#0B3C5D", fontWeight: 700 }}>
            Kerala Lottery Results Today
          </a>
          {" · "}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/lotteries" style={{ color: "#0B3C5D", fontWeight: 700 }}>
            All Lotteries
          </a>
        </p>
      </main>
    </body>
  </html>
);

export default GlobalNotFound;
