"use client";

import { DRAW_STATUS_DISPLAY, getDrawStatusLabel, type DrawStatus } from "@/lib/drawStatus";
import { useLocale } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";

interface DrawStatusBadgeProps {
  status: DrawStatus | null | undefined;
  size?: "sm" | "md";
  /** On English pages, adds the Malayalam label after the English one. */
  showMalayalam?: boolean;
  /** Overrides the page language (defaults to the I18nProvider locale). */
  locale?: Locale;
  className?: string;
}

/**
 * Pill showing the admin-set status of today's draw ("Live: result in progress" /
 * "Result completed") in the page language. Renders nothing when no status is set.
 * A client component, so it can be used from server and client components alike.
 */
export const DrawStatusBadge = ({ status, size = "sm", showMalayalam = false, locale, className = "" }: DrawStatusBadgeProps) => {
  const pageLocale = useLocale();
  if (!status) return null;
  const activeLocale = locale ?? pageLocale;
  const { tone, dot, labelMl } = DRAW_STATUS_DISPLAY[status];
  const sizing = size === "md" ? "px-3 py-1 text-sm" : "px-2.5 py-0.5 text-xs";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full font-bold leading-snug ${sizing} ${tone} ${className}`}
    >
      <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
      <span className="min-w-0">
        {getDrawStatusLabel(activeLocale, status)}
        {showMalayalam && activeLocale === "en" && (
          <span lang="ml" className="font-semibold opacity-80">
            {` · ${labelMl}`}
          </span>
        )}
      </span>
    </span>
  );
};

export default DrawStatusBadge;
