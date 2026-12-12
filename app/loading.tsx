"use client";

import { usePathname } from "next/navigation";
import { HomeSkeleton } from "@/components/skeletons/PageSkeletons";
import { LegalDocumentSkeleton } from "@/components/skeletons/InfoPageSkeletons";

/**
 * Root loading UI. It is the first fallback streamed on EVERY page (before the page's own
 * loading.tsx), so it must match the page type: the homepage skeleton for "/", the document
 * skeleton for everything else.
 *
 * When Vercel re-renders "/" in the background (ISR), usePathname() is not "/" (the homepage is
 * stored as "/index"), which made the live homepage stream the document skeleton first. So
 * "/index" and an empty path count as the homepage too; no real page uses either.
 */
const HOME_PATHS = new Set(["/", "/index", ""]);

export default function Loading() {
  const pathname = usePathname();
  return HOME_PATHS.has(pathname ?? "") ? <HomeSkeleton /> : <LegalDocumentSkeleton />;
}
