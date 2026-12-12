"use client";

import Script from "next/script";
import { usePathWithoutLocale } from "@/lib/i18n/client";

/**
 * Loads Google AdSense only on ad-eligible public pages.
 * Excluded on /support (UPI donation page) and /admin to comply with AdSense policy.
 */
export default function AdSenseScript() {
  // Path without the language prefix, so /ml/support (and the internal /en/support) are excluded too.
  const pathname = usePathWithoutLocale();
  if (pathname.startsWith("/support") || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <Script
      id="adsbygoogle-init"
      strategy="afterInteractive"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9534243975459248"
      crossOrigin="anonymous"
    />
  );
}
