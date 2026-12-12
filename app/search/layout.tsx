import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Kerala Lottery Ticket Checker – Check Result by Ticket Number" },
  description:
    "Check your Kerala lottery ticket number online: enter the full number or last 4 digits to match today's and past results, 1st prize jackpot to 9th prize.",
  alternates: {
    canonical: "https://www.keralalotteryresultstoday.in/search",
  },
  openGraph: {
    title: "Kerala Lottery Ticket Checker – Check Result by Ticket Number",
    description:
      "Search Kerala State Lottery ticket numbers instantly. Check today's winning numbers, jackpot prizes, and match series numbers quickly.",
    url: "https://www.keralalotteryresultstoday.in/search",
    siteName: "Kerala Lottery Result Today",
    images: [
      {
        url: "https://www.keralalotteryresultstoday.in/website-banner-1600x500.png",
        width: 1600,
        height: 500,
        alt: "Kerala Lottery Ticket Price Checker Banner",
      },
      {
        url: "https://www.keralalotteryresultstoday.in/og-image.png",
        width: 1024,
        height: 1024,
        alt: "kerala-lottery-results-logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala Lottery Ticket Search & Checker Engine",
    description:
      "Search your Kerala Lottery ticket number to instantly see if you have won. Fast and easy checker search engine.",
    images: [
      "https://www.keralalotteryresultstoday.in/website-banner-1600x500.png",
    ],
  },
};

export default function SearchLayout({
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
        name: "Ticket Search & Number Checker",
        item: "https://www.keralalotteryresultstoday.in/search",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I check my Kerala lottery ticket number online?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Enter your two-letter series and six-digit ticket number (or the last four digits for 4th to 9th prizes) into the Ticket Number Checker, select your draw date from the dropdown filter, and click Check Winning Status. Always cross-verify winning numbers with the official Kerala Government Gazette.",
        },
      },
      {
        "@type": "Question",
        name: "Is the Kerala lottery barcode scanner official or affiliated with the Government of Kerala?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Kerala Lottery Results Today is an independent public-information utility and is not affiliated with the Directorate of Kerala State Lotteries or the Government of Kerala. The scanner is a convenience tool only; final prize verification must be done against the official Government Gazette.",
        },
      },
      {
        "@type": "Question",
        name: "Can I buy Kerala lottery tickets through this search tool or mobile app?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Online sale and digital purchase of Kerala State Lottery tickets are strictly prohibited by law. Physical paper tickets can only be purchased in person from authorized retail lottery agents within Kerala.",
        },
      },
      {
        "@type": "Question",
        name: "What is the deadline to claim a winning Kerala lottery ticket after checking results?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under the Kerala Paper Lotteries (Regulation) Rules, 2005, original winning tickets must be surrendered within 90 days of the draw date at an authorized shop (up to ₹5,000), District Lottery Office (₹5,001 to ₹1,00,000), or the Directorate of State Lotteries in Thiruvananthapuram (above ₹1,00,000).",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, faqSchema]),
        }}
      />
      {children}
    </>
  );
}
