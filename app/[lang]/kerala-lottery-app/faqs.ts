import type { MessageKey } from "@/lib/i18n/messages";

type AppPageKey = MessageKey<"appPage">;

export interface AppFaq {
  id: string;
  question: AppPageKey;
  /** Small Malayalam second line on the English page; empty in other languages. */
  sub: AppPageKey;
  answer: AppPageKey;
}

/** FAQ shown on /kerala-lottery-app and mirrored in its FAQPage JSON-LD (layout.tsx). */
export const APP_FAQS: readonly AppFaq[] = [
  { id: "faq_ios", question: "faqIosQ", sub: "faqIosSub", answer: "faqIosA" },
  { id: "faq_win", question: "faqWinQ", sub: "faqWinSub", answer: "faqWinA" },
  { id: "faq_android", question: "faqAndroidQ", sub: "faqAndroidSub", answer: "faqAndroidA" },
  { id: "faq_security", question: "faqStorageQ", sub: "faqStorageSub", answer: "faqStorageA" },
];
