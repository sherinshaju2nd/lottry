/**
 * Shape of a blog post's translated metadata (data/blogs.ts stays the English source).
 * Only text is translated: slugs, dates, images, ids, hrefs and lottery codes come from English.
 */
import type { Locale } from "./config";

export interface BlogPostTranslation {
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  tags: string[];
  readTime: string;
  coverAlt?: string;
  /** Titles in the same order as the English tableOfContents (ids are taken from English). */
  tableOfContents: string[];
  faqs: { question: string; answer: string }[];
  /** Text of primaryCta (href is taken from English). */
  primaryCta?: { label: string; heading: string; description: string };
  howTo?: { name: string; steps: string[] };
}

/** One post in every non-English language. Text may keep {{drawDate}}-style tokens. */
export type BlogTranslations = Record<Exclude<Locale, "en">, BlogPostTranslation | null>;
