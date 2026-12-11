import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "How to Claim Kerala Lottery Prize: Documents, Time Limit & Tax" },
  description:
    "How to claim a Kerala lottery prize step by step: where to submit the ticket, documents and ID needed, claim time limit, bank process and tax (TDS) deducted.",
  alternates: {
    canonical: "https://www.keralalotteryresultstoday.in/claim",
  },
  openGraph: {
    title: "How to Claim Kerala Lottery Prize: Documents, Time Limit & Tax",
    description:
      "Step-by-step guide on how to claim Kerala State Lottery prizes. Learn the claim process, required documents, and office locations.",
    url: "https://www.keralalotteryresultstoday.in/claim",
    siteName: "Kerala Lottery Result Today",
    images: [
      {
        url: "https://www.keralalotteryresultstoday.in/website-banner-1600x500.png",
        width: 1600,
        height: 500,
        alt: "Kerala Lottery Claim Guide Banner",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Claim Kerala Lottery Prize Money Guide",
    description:
      "Step-by-step guide on how to claim Kerala State Lottery prizes, required documents, and claim centers.",
    images: ["https://www.keralalotteryresultstoday.in/website-banner-1600x500.png"],
  },
};

export default function ClaimLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.keralalotteryresultstoday.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "How to Claim Prize Money",
        item: "https://www.keralalotteryresultstoday.in/claim",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      {children}
    </>
  );
}
