import React from "react";
import Link from "next/link";
import SearchClient from "./SearchClient";

const SEARCH_FAQS = [
  {
    q: "How do I check my Kerala lottery ticket number online?",
    a: "Enter your two-letter series and six-digit ticket number (or the last four digits for 4th to 9th prizes) into the Ticket Number Checker, select your draw date from the dropdown filter, and click Check Winning Status. Always cross-verify winning numbers with the official Kerala Government Gazette.",
  },
  {
    q: "Is the Kerala lottery barcode scanner official or affiliated with the Government of Kerala?",
    a: "No. Kerala Lottery Results Today is an independent public-information utility and is not affiliated with the Directorate of Kerala State Lotteries or the Government of Kerala. The scanner is a convenience tool only; final prize verification must be done against the official Government Gazette.",
  },
  {
    q: "Can I buy Kerala lottery tickets through this search tool or mobile app?",
    a: "No. Online sale and digital purchase of Kerala State Lottery tickets are strictly prohibited by law. Physical paper tickets can only be purchased in person from authorized retail lottery agents within Kerala.",
  },
  {
    q: "What is the deadline to claim a winning Kerala lottery ticket after checking results?",
    a: "Under the Kerala Paper Lotteries (Regulation) Rules, 2005, original winning tickets must be surrendered within 30 days of the draw date at an authorized shop (up to ₹5,000), District Lottery Office (₹5,001 to ₹1,00,000), or the Directorate of State Lotteries in Thiruvananthapuram (above ₹1,00,000).",
  },
];

export default function SearchPage() {
  return (
    <>
      <div className="ticket-checker-shell">
        <SearchClient />
      </div>

      {/* Static SSR Instructional Guide & Visible FAQ (separated by 150px ad-safe margin) */}
      <section
        aria-labelledby="search-guide-heading"
        className="mx-auto mb-12 max-w-4xl px-4 text-slate-800 sm:px-6"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="search-guide-heading" className="mb-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
            How to Use the Kerala Lottery Ticket Checker and Barcode Scanner
          </h2>
          <p className="mb-4 leading-relaxed text-slate-700">
            Our free Kerala Lottery Ticket Number Checker and Barcode Scanner helps physical ticket holders cross-check
            their printed numbers against daily weekly draws and seasonal bumper results in seconds. Whether you hold a
            ₹50 weekly paper ticket—such as Bhagyathara, Sthree Sakthi, Dhanalekshmi, Karunya Plus, Suvarna Keralam,
            Karunya, or Samrudhi—or a seasonal bumper ticket like Thiruvonam, Vishu, or Pooja Bumper, this lookup
            utility compares your entry across all prize categories from the 1st Prize jackpot down to the 9th Prize and
            Consolation tier.
          </p>

          <h3 className="mb-2 mt-6 text-lg font-bold text-slate-900">
            Checking by Ticket Number (Single or Batch Search)
          </h3>
          <p className="mb-4 leading-relaxed text-slate-700">
            To verify a ticket manually, select either <strong>Single Search</strong> for one ticket or{" "}
            <strong>Batch Search</strong> to review multiple numbers from the same draw. Enter the full two-letter
            series prefix and six-digit number printed on the front of your ticket (for example,{" "}
            <code>PG 989670</code>) to check eligibility for the 1st, 2nd, 3rd, and Consolation prizes. If you only
            want to check lower prize tiers (4th through 9th prizes), entering the last four digits is sufficient. Next,
            choose the exact draw date from the <strong>Draw Date Filter</strong> dropdown—printed prominently on your
            physical ticket—and click <strong>Check Winning Status</strong>.
          </p>

          <h3 className="mb-2 mt-6 text-lg font-bold text-slate-900">Using the Smart Barcode Scanner</h3>
          <p className="mb-4 leading-relaxed text-slate-700">
            Tap the <strong>Scan</strong> button to launch your device camera and frame the printed barcode on the front
            of your original Kerala lottery ticket under even lighting. The scanner decodes the printed serial number
            locally in your browser without uploading personal images to external servers, automatically matching the
            digits against our verified draw database.
          </p>

          <h3 className="mb-2 mt-6 text-lg font-bold text-slate-900">Important Verification and Safety Notice</h3>
          <p className="mb-4 leading-relaxed text-slate-700">
            Live draw results begin updating at 3:00 PM IST from Gorky Bhavan, Thiruvananthapuram, and are reconciled
            against the official Directorate result sheet released at 4:00 PM IST. However, automated scanning and web
            lookup tools are strictly <strong>informational reference utilities</strong> and can occasionally be affected
            by worn ink, creased paper, or network delays. Before travelling to an authorized lottery agency, District
            Lottery Office, or the Directorate of State Lotteries to claim a prize within the mandatory 30-day deadline,
            always verify your winning number directly against the official Kerala Government Gazette published at{" "}
            <a
              href="https://statelottery.kerala.gov.in/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="font-semibold text-sky-800 underline"
            >
              statelottery.kerala.gov.in
            </a>
            . We do not sell tickets, charge verification fees, or predict future draws. Review our{" "}
            <Link href="/claim" className="font-semibold text-sky-800 underline">
              prize claim &amp; TDS calculator
            </Link>{" "}
            or{" "}
            <Link href="/disclaimer" className="font-semibold text-sky-800 underline">
              legal disclaimer
            </Link>{" "}
            for full claim rules.
          </p>

          <hr className="my-6 border-slate-200" />

          <h3 className="mb-4 text-lg font-bold text-slate-900">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {SEARCH_FAQS.map((item) => (
              <div key={item.q} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h4 className="font-bold text-slate-900">{item.q}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
