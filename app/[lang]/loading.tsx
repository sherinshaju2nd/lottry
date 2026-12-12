"use client";

import { usePathWithoutLocale } from "@/lib/i18n/client";
import { HomeSkeleton } from "@/components/skeletons/PageSkeletons";
import { LegalDocumentSkeleton } from "@/components/skeletons/InfoPageSkeletons";

/**
 * Root loading UI. It is the first fallback streamed on EVERY page (before the page's own
 * loading.tsx), so it must match the page type: the homepage skeleton for "/", the document
 * skeleton for everything else.
 *
 * When Vercel re-renders "/" in the background (ISR), the path is not "/" (the homepage is
 * stored as "/index"), which made the live homepage stream the document skeleton first. So
 * "/index" and an empty path count as the homepage too; no real page uses either. The language
 * prefix is stripped first ("/ml" → "/"); English renders internally under "/en".
 */
const HOME_PATHS = new Set(["/", "/index", "", "/en", "/en/index"]);

export default function Loading() {
  const pathname = usePathWithoutLocale();
  return HOME_PATHS.has(pathname) ? <HomeSkeleton /> : <LegalDocumentSkeleton />;
}
