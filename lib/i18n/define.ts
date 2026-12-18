/** One namespace's strings; keys are flat, values may contain {placeholders}. */
export type MessageTable = Record<string, string>;

export type LocalizedTable<T extends MessageTable> = { en: T };

export const defineMessages = <T extends MessageTable>(table: LocalizedTable<T>): LocalizedTable<T> => table;
