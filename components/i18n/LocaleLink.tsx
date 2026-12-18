"use client";

import { forwardRef, type ComponentProps } from "react";
import NextLink from "next/link";
import { useLocalizePath } from "@/lib/i18n/client";

type LinkProps = ComponentProps<typeof NextLink>;

/**
 * Drop-in next/link. English has no prefix, so hrefs are passed through unchanged.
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
