import type { Locale } from "./config";

/** One namespace's strings in English; keys are flat, values may contain {placeholders}. */
export type MessageTable = Record<string, string>;

/**
 * A namespace in every language. English is the source of truth: every other language must
 * have exactly the same keys, so a missing translation fails `tsc`.
 */
export type LocalizedTable<T extends MessageTable> = { en: T } & {
  [L in Exclude<Locale, "en">]: { [K in keyof T]: string };
};

export const defineMessages = <T extends MessageTable>(table: LocalizedTable<T>): LocalizedTable<T> => table;
