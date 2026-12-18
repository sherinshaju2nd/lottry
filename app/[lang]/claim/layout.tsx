import type { Metadata } from "next";
import { SITE_URL } from "@/lib/i18n/config";

const CLAIM_PATH = "/claim";
const BANNER_URL = `${SITE_URL}/website-banner-1600x500.png`;

/** Page metadata. */
const EN_METADATA: Metadata = {
  title: { absolute: "How to Claim Kerala Lottery Prize: Documents, Time Limit & Tax" },
  description:
    "How to claim a Kerala lottery prize step by step: where to submit the ticket, documents and ID needed, claim time limit, bank process and tax (TDS) deducted.",
  alternates: {
    canonical: `${SITE_URL}${CLAIM_PATH}`,
  },
  openGraph: {
    title: "How to Claim Kerala Lottery Prize: Documents, Time Limit & Tax",
    description:
      "Step-by-step guide on how to claim Kerala State Lottery prizes. Learn the claim process, required documents, and office locations.",
    url: `${SITE_URL}${CLAIM_PATH}`,
    siteName: "Kerala Lottery Result Today",
    images: [{ url: BANNER_URL, width: 1600, height: 500, alt: "Kerala Lottery Claim Guide Banner" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Claim Kerala Lottery Prize Money Guide",
    description: "Step-by-step guide on how to claim Kerala State Lottery prizes, required documents, and claim centers.",
    images: [BANNER_URL],
  },
};

/** English JSON-LD exactly as before: a bare BreadcrumbList. */
const EN_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "How to Claim Prize Money", item: `${SITE_URL}${CLAIM_PATH}` },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  return EN_METADATA;
}

export default async function ClaimLayout({ children, params }: LayoutProps<"/[lang]/claim">) {

  const pageSchema =
    EN_SCHEMA;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      {children}
    </>
  );
}
