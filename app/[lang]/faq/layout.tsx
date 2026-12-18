import type { Metadata } from "next";
import { SITE_URL } from "@/lib/i18n/config";
import { resolveLocale } from "@/lib/i18n/server";
import { FAQ_PATH, getFaqItems } from "./faqData";

const BANNER_URL = `${SITE_URL}/website-banner-1600x500.png`;

/** Page metadata. */
const EN_METADATA: Metadata = {
  title: { absolute: "Kerala Lottery FAQ: Result Time, Ticket Check, Claim & Tax" },
  description:
    "Find answers to frequently asked questions about Kerala Lottery draws, timings, ticket purchase rules, tax rates, prize claims, and result timings.",
  alternates: {
    canonical: `${SITE_URL}${FAQ_PATH}`,
  },
  openGraph: {
    title: "Kerala Lottery FAQ: Result Time, Ticket Check, Claim & Tax",
    description:
      "Find answers to frequently asked questions about Kerala Lottery draws, timings, ticket purchase rules, tax rates, and prize claims.",
    url: `${SITE_URL}${FAQ_PATH}`,
    siteName: "Kerala Lottery Result Today",
    images: [{ url: BANNER_URL, width: 1600, height: 500, alt: "Kerala Lottery FAQ Banner" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala Lottery Frequently Asked Questions FAQ",
    description:
      "Frequently asked questions about Kerala State Lotteries, draw timings, rules, prize claim procedures, and tax deductions.",
    images: [BANNER_URL],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return EN_METADATA;
}

export default async function FAQLayout({ children, params }: LayoutProps<"/[lang]/faq">) {
  const locale = await resolveLocale(params);

  const mainEntity = getFaqItems(locale).map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  }));

  const faqSchema =
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {children}
    </>
  );
}
