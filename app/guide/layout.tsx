import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Kerala Lottery Prize Structure: 1st to 9th Prizes, Rules & Tax" },
  description:
    "Kerala lottery prize structure explained: 1st prize jackpot to 9th prize and consolation for weekly and bumper draws, plus draw rules and tax deductions.",
  alternates: {
    canonical: "https://www.keralalotteryresultstoday.in/guide",
  },
  openGraph: {
    title: "Kerala Lottery Prize Structure: 1st to 9th Prizes, Rules & Tax",
    description:
      "Comprehensive guide to Kerala State Lotteries. Learn about daily draw schedules, bumper lotteries, prize structures, and rules.",
    url: "https://www.keralalotteryresultstoday.in/guide",
    siteName: "Kerala Lottery Result Today",
    images: [
      {
        url: "https://www.keralalotteryresultstoday.in/website-banner-1600x500.png",
        width: 1600,
        height: 500,
        alt: "Kerala Lottery Complete Guide Banner",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala Lottery Guide, Rules, Schedule & Tax Info",
    description:
      "Complete guide to Kerala State Lotteries: draw schedules, ticket rules, prize claims, and tax rates.",
    images: ["https://www.keralalotteryresultstoday.in/website-banner-1600x500.png"],
  },
};

export default function GuideLayout({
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
        name: "Complete Lottery Guide",
        item: "https://www.keralalotteryresultstoday.in/guide",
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
