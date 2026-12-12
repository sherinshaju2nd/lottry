import type { Metadata, Viewport } from "next";
import MuiProvider from "@/components/MuiProvider";
import Navbar from "@/components/Navbar";
import { I18nProvider } from "@/lib/i18n/client";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { inter } from "@/lib/i18n/fonts";
import { GLOBAL_NAMESPACES } from "@/lib/i18n/messages";
import { getMessages } from "@/lib/i18n/server";
import "../globals.css";

/**
 * Root layout of the admin panel (English only). The public site's root layout lives in
 * app/[lang]/layout.tsx; going between the two is a full page load, which admin never minds.
 */
export const metadata: Metadata = {
  title: "Admin Panel",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B3C5D",
  width: "device-width",
  initialScale: 1,
};

const messages = getMessages(DEFAULT_LOCALE, GLOBAL_NAMESPACES);

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <MuiProvider>
          <I18nProvider locale={DEFAULT_LOCALE} messages={messages}>
            <Navbar />
            <main>{children}</main>
          </I18nProvider>
        </MuiProvider>
      </body>
    </html>
  );
}
