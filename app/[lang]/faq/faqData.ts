/**
 * FAQ questions and answers in one language, read from the "faq" namespace (q1/a1 … q15/a15).
 * Server only (it uses the full message registry): the page renders them and the layout puts
 * the same strings in the FAQPage JSON-LD, so the structured data always matches the page.
 */
import type { Locale } from "@/lib/i18n/config";
import type { MessageKey } from "@/lib/i18n/messages";
import { getT } from "@/lib/i18n/server";

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_PATH = "/faq";

/** Number of question/answer pairs in the "faq" namespace. */
const FAQ_COUNT = 15;

export const getFaqItems = (locale: Locale): FaqItem[] => {
  const t = getT(locale, "faq");
  return Array.from({ length: FAQ_COUNT }, (_, index) => ({
    q: t(`q${index + 1}` as MessageKey<"faq">),
    a: t(`a${index + 1}` as MessageKey<"faq">),
  }));
};
