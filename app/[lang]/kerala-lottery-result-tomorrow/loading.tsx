"use client";

import { LegalDocumentSkeleton } from "@/components/skeletons/InfoPageSkeletons";

/** Document-style skeleton (heading, text, table) while the page streams. */
export default function Loading() {
  return <LegalDocumentSkeleton />;
}
