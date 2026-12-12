import type { ReactNode } from "react";

/**
 * Pass-through layout. The page's generateMetadata is the single source of this route's
 * metadata (title, canonical, hreflang, robots), in every language.
 */
export default function LotteryDateLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
