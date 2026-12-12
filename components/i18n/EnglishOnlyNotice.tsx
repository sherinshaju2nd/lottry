"use client";

import type { ReactNode } from "react";
import { DEFAULT_LOCALE, LOCALE_META } from "@/lib/i18n/config";
import { useLocale, usePathWithoutLocale, useT } from "@/lib/i18n/client";

/**
 * Shown on the /ml, /ta … copies of pages whose body is English only (blog, news, legal
 * pages). Those copies keep the visitor's language in the header and footer, but are noindex
 * and canonical to the English URL (lib/i18n/metadata.ts englishOnlyMetadata).
 */
export const EnglishOnlyNotice = () => {
  const locale = useLocale();
  const path = usePathWithoutLocale();
  const t = useT("common");
  if (locale === DEFAULT_LOCALE) return null;
  return (
    <div role="note" lang={LOCALE_META[locale].hreflang} className="mx-auto mt-4 max-w-5xl px-4">
      <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
        {t("englishOnlyNotice")}{" "}
        <a href={path} hrefLang="en" lang="en" className="font-bold text-[#0B3C5D] underline">
          English
        </a>
      </p>
    </div>
  );
};

/** Route layout for English-only sections: the notice above the page. */
const EnglishOnlyLayout = ({ children }: { children: ReactNode }) => (
  <>
    <EnglishOnlyNotice />
    {children}
  </>
);

export default EnglishOnlyLayout;
