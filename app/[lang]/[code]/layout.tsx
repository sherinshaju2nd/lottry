import type { ReactNode } from "react";

/**
 * Lottery hub segment layout. Metadata (title, description, canonical, hreflang, Open Graph)
 * is built once in page.tsx with buildPageMetadata, per language.
 */
const LotteryCodeLayout = ({ children }: { children: ReactNode }) => <>{children}</>;

export default LotteryCodeLayout;
