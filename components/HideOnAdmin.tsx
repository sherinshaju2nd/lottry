"use client";

import type { ReactNode } from "react";
import { usePathWithoutLocale } from "@/lib/i18n/client";

/**
 * Hides public-site chrome (mobile bottom nav, AI assistant bubble, install prompts, footer)
 * on /admin. Those are fixed to the screen edges and, on phones, covered the admin's own
 * save bar and action buttons, so admins could not save from mobile.
 * /admin is never language-prefixed; the locale is stripped only so /ml/admin-like paths match too.
 */
export default function HideOnAdmin({ children }: { children: ReactNode }) {
  const pathname = usePathWithoutLocale();
  return pathname.startsWith("/admin") ? null : <>{children}</>;
}
