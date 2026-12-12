/**
 * Server-side translation helpers (Server Components, generateMetadata, route handlers).
 * Never import from a "use client" file: it pulls in every language.
 */
import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";
import { formatMessage, localizeAmountUnits, type MessageVars } from "./format";
import { MESSAGES, type MessageBundle, type MessageKey, type Namespace } from "./messages";

/** Locale from a [lang] route's params; anything unknown falls back to English. */
export const resolveLocale = async (params: Promise<{ lang?: string }> | { lang?: string }): Promise<Locale> => {
  const { lang } = await params;
  return isLocale(lang) ? lang : DEFAULT_LOCALE;
};

const lookup = (locale: Locale, ns: Namespace, key: string): string => {
  const table = MESSAGES[ns] as Record<Locale, Record<string, string>>;
  return table[locale]?.[key] ?? table[DEFAULT_LOCALE]?.[key] ?? key;
};

export type Translator<N extends Namespace> = (key: MessageKey<N>, vars?: MessageVars) => string;

/** t("key", { vars }) for one namespace in one language. */
export const getT =
  <N extends Namespace>(locale: Locale, ns: N): Translator<N> =>
  (key, vars) =>
    formatMessage(lookup(locale, ns, key), vars);

/** The strings of some namespaces in one language, for <I18nProvider messages>. */
export const getMessages = (locale: Locale, namespaces: readonly Namespace[]): MessageBundle =>
  Object.fromEntries(
    namespaces.map((ns) => {
      const table = MESSAGES[ns] as Record<Locale, Record<string, string>>;
      return [ns, { ...table[DEFAULT_LOCALE], ...table[locale] }];
    }),
  );

/** Server shortcut for localizeAmountUnits with the common unit words. */
export const localizeAmount = (locale: Locale, amount: string | null | undefined): string => {
  const t = getT(locale, "common");
  return localizeAmountUnits(locale, amount, { crore: t("crore"), lakh: t("lakh") });
};
