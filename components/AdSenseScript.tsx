"use client";

import Script from "next/script";
import { usePathWithoutLocale } from "@/lib/i18n/client";
import { ADSENSE_SCRIPT_SRC } from "@/lib/adsConfig";
import "@/lib/adsReady"; // must be listening before the script below loads

/**
 * Loads Google AdSense only on ad-eligible public pages.
 * Excluded on /support (UPI donation page) and /admin to comply with AdSense policy.
 */
export default function AdSenseScript() {
  // Path without the internal /en prefix, so /en/support is excluded too.
  const pathname = usePathWithoutLocale();
  if (pathname.startsWith("/support") || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <Script
      id="adsbygoogle-init"
      strategy="afterInteractive"
      src={ADSENSE_SCRIPT_SRC}
      crossOrigin="anonymous"
    />
  );
}
