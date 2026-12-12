"use client";

/**
 * Client-side translations. The server picks the namespaces a page needs (lib/i18n/server
 * getMessages) and passes them to <I18nProvider>; nested providers add more namespaces.
 * Only types are imported from the registry, so no language data ends up in client bundles.
 */
import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DEFAULT_LOCALE, type Locale } from "./config";
import { formatMessage, type MessageVars } from "./format";
import { localizePath, stripLocale } from "./paths";
import type { MessageBundle, MessageKey, Namespace } from "./messages";

interface I18nContextValue {
  locale: Locale;
  messages: MessageBundle;
}

const I18nContext = createContext<I18nContextValue>({ locale: DEFAULT_LOCALE, messages: {} });

interface I18nProviderProps {
  /** Omit in nested providers to keep the parent's locale. */
  locale?: Locale;
  messages: MessageBundle;
  children: ReactNode;
}

export const I18nProvider = ({ locale, messages, children }: I18nProviderProps) => {
  const parent = useContext(I18nContext);
  const value = useMemo<I18nContextValue>(
    () => ({ locale: locale ?? parent.locale, messages: { ...parent.messages, ...messages } }),
    [locale, messages, parent],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useLocale = (): Locale => useContext(I18nContext).locale;

const warned = new Set<string>();

/** const t = useT("home"); t("title", { date }) */
export const useT = <N extends Namespace>(ns: N) => {
  const { messages } = useContext(I18nContext);
  const table = messages[ns];
  return useCallback(
    (key: MessageKey<N>, vars?: MessageVars): string => {
      const template = table?.[key];
      if (template === undefined) {
        const id = `${ns}.${key}`;
        if (process.env.NODE_ENV !== "production" && !warned.has(id)) {
          warned.add(id);
          console.error(`[i18n] missing message "${id}" (is the "${ns}" namespace passed to an I18nProvider?)`);
        }
        return key;
      }
      return formatMessage(template, vars);
    },
    [ns, table],
  );
};

/** Localizes internal hrefs for the current language: lp("/karunya") → "/ml/karunya". */
export const useLocalizePath = () => {
  const locale = useLocale();
  return useCallback((href: string) => localizePath(locale, href), [locale]);
};

/** Current path without the language prefix ("/ml/faq" → "/faq"), for active-link checks. */
export const usePathWithoutLocale = (): string => stripLocale(usePathname() ?? "/");

/** useRouter() whose push/replace/prefetch keep the current language. */
export const useLocalizedRouter = () => {
  const router = useRouter();
  const lp = useLocalizePath();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) => router.push(lp(href), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) => router.replace(lp(href), options),
      prefetch: (href: string, options?: Parameters<typeof router.prefetch>[1]) => router.prefetch(lp(href), options),
    }),
    [router, lp],
  );
};
