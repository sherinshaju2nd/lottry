"use client";

import { forwardRef, type ComponentProps } from "react";
import NextLink from "next/link";
import { useLocalizePath } from "@/lib/i18n/client";

type LinkProps = ComponentProps<typeof NextLink>;

/**
 * Drop-in replacement for next/link that keeps the visitor in their language:
 * href="/karunya" renders /ml/karunya on Malayalam pages. External URLs, anchors, admin/API
 * routes and files are left alone. Links to another language (the switcher) use next/link.
 */
const LocaleLink = forwardRef<HTMLAnchorElement, LinkProps>(({ href, ...props }, ref) => {
  const lp = useLocalizePath();
  const localizedHref =
    typeof href === "string"
      ? lp(href)
      : { ...href, pathname: typeof href.pathname === "string" ? lp(href.pathname) : href.pathname };
  return <NextLink ref={ref} href={localizedHref} {...props} />;
});

LocaleLink.displayName = "LocaleLink";

export default LocaleLink;
