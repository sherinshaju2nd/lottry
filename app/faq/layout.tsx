import type { Metadata } from "next";
import { FAQ_ITEMS } from "./faqData";

export const metadata: Metadata = {
  title: { absolute: "Kerala Lottery FAQ: Result Time, Ticket Check, Claim & Tax" },
  description:
    "Find answers to frequently asked questions about Kerala Lottery draws, timings, ticket purchase rules, tax rates, prize claims, and result timings.",
  alternates: {
    canonical: "https://www.keralalotteryresultstoday.in/faq",
  },
  openGraph: {
    title: "Kerala Lottery FAQ: Result Time, Ticket Check, Claim & Tax",
    description:
      "Find answers to frequently asked questions about Kerala Lottery draws, timings, ticket purchase rules, tax rates, and prize claims.",
    url: "https://www.keralalotteryresultstoday.in/faq",
    siteName: "Kerala Lottery Result Today",
    images: [
      {
        url: "https://www.keralalotteryresultstoday.in/website-banner-1600x500.png",
        width: 1600,
        height: 500,
        alt: "Kerala Lottery FAQ Banner",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala Lottery Frequently Asked Questions FAQ",
    description:
      "Frequently asked questions about Kerala State Lotteries, draw timings, rules, prize claim procedures, and tax deductions.",
    images: ["https://www.keralalotteryresultstoday.in/website-banner-1600x500.png"],
  },
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      {children}
    </>
  );
}
