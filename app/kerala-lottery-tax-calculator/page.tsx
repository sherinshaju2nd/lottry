import type { Metadata } from "next";
import Link from "next/link";
import TaxCalculator from "@/components/TaxCalculator";
import { computeLotteryPayout, formatRupees, formatRupeesInWords, type TaxRegime } from "@/lib/lotteryTax";

/** "Kerala lottery tax calculator": prize money after commission, TDS, surcharge and cess. */
export const revalidate = 86400;

const SITE_URL = "https://www.keralalotteryresultstoday.in";
const PAGE_PATH = "/kerala-lottery-tax-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const TITLE = "Kerala Lottery Tax Calculator: Prize Money After Tax (2026)";
const DESCRIPTION =
  "Free Kerala lottery tax calculator: see the 10% agent commission, 30% TDS, surcharge and 4% cess on any prize, and the net amount, under the new and old regime.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: "Kerala Lottery Result Today", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const WORKED_EXAMPLES: ReadonlyArray<{ prize: number; label: string }> = [
  { prize: 1_00_00_000, label: "₹1 crore (weekly lottery 1st prize)" },
  { prize: 25_00_00_000, label: "₹25 crore (Christmas New Year bumper)" },
  { prize: 30_00_00_000, label: "₹30 crore (Thiruvonam bumper)" },
];
const REGIMES: ReadonlyArray<TaxRegime> = ["new", "old"];

const cellStyle = { padding: "8px 10px", borderBottom: "1px solid #E2E8F0", verticalAlign: "top", textAlign: "left" } as const;
const numStyle = { ...cellStyle, textAlign: "right", whiteSpace: "nowrap" } as const;
const H2_STYLE = { fontSize: "1.2rem", fontWeight: 800, color: "#0B3C5D", margin: "24px 0 8px" } as const;
const LINK_STYLE = { color: "#0B3C5D", fontWeight: 700 } as const;

export default function KeralaLotteryTaxCalculatorPage() {
  const [oneCrore] = WORKED_EXAMPLES;
  const oneCroreNew = computeLotteryPayout({ prize: oneCrore?.prize ?? 0, regime: "new" });

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Kerala Lottery Tax Calculator",
      url: PAGE_URL,
      description: DESCRIPTION,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      inLanguage: "en-IN",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      publisher: { "@type": "Organization", name: "Kerala Lottery Result Today", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Kerala Lottery Result Today", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Kerala Lottery Tax Calculator", item: PAGE_URL },
      ],
    },
  ];

  return (
    <article style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px 48px", color: "#1E293B", lineHeight: 1.6 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", marginBottom: 8 }}>
        <Link href="/" style={{ color: "#0B3C5D" }}>Kerala Lottery Result Today</Link> › Tax Calculator
      </nav>

      <h1 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#0B3C5D", margin: "0 0 8px" }}>
        Kerala Lottery Tax Calculator: Prize Money After Tax
      </h1>
      <p style={{ margin: "0 0 8px" }}>
        On a Kerala lottery prize above ₹10,000, the agent&apos;s 10% commission comes off first, then 30% tax (TDS)
        on the rest, plus a surcharge on big prizes and 4% cess. A ₹1 crore 1st prize leaves about{" "}
        <strong>{formatRupees(oneCroreNew.net)}</strong> ({formatRupeesInWords(oneCroreNew.net)}) after all tax; the
        bank credits {formatRupees(oneCroreNew.paidAfterTds)} after TDS. Prizes up to ₹10,000 are paid in full.
      </p>
      <p style={{ margin: 0 }}>Enter any prize amount below to see the full breakdown.</p>

      <TaxCalculator />

      <section>
        <h2 style={H2_STYLE}>Worked examples: ₹1 crore, ₹25 crore and ₹30 crore</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
            <thead>
              <tr style={{ background: "#0B3C5D", color: "#FFFFFF" }}>
                <th scope="col" style={cellStyle}>Prize</th>
                <th scope="col" style={cellStyle}>Regime</th>
                <th scope="col" style={numStyle}>Commission (10%)</th>
                <th scope="col" style={numStyle}>TDS (30%)</th>
                <th scope="col" style={numStyle}>Surcharge</th>
                <th scope="col" style={numStyle}>Cess (4%)</th>
                <th scope="col" style={numStyle}>Net after tax</th>
              </tr>
            </thead>
            <tbody>
              {WORKED_EXAMPLES.flatMap(({ prize, label }) =>
                REGIMES.map((regime) => {
                  const { commission, tds, surcharge, surchargeRate, cess, net } = computeLotteryPayout({ prize, regime });
                  return (
                    <tr key={`${prize}-${regime}`}>
                      <th scope="row" style={{ ...cellStyle, fontWeight: 700 }}>{label}</th>
                      <td style={cellStyle}>{regime === "new" ? "New" : "Old"}</td>
                      <td style={numStyle}>{formatRupees(commission)}</td>
                      <td style={numStyle}>{formatRupees(tds)}</td>
                      <td style={numStyle}>
                        {formatRupees(surcharge)} ({Math.round(surchargeRate * 100)}%)
                      </td>
                      <td style={numStyle}>{formatRupees(cess)}</td>
                      <td style={{ ...numStyle, fontWeight: 800, color: "#047857" }}>
                        {formatRupees(net)} ({formatRupeesInWords(net)})
                      </td>
                    </tr>
                  );
                }),
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 style={H2_STYLE}>How tax on a Kerala lottery prize is worked out</h2>
        <ol style={{ margin: 0, paddingLeft: 20 }}>
          <li>
            <strong>Up to ₹10,000:</strong> the prize is paid in full. No agent commission and no tax is deducted.
          </li>
          <li>
            <strong>Agent commission:</strong> for prizes above ₹10,000, 10% goes to the agent who sold the ticket. The
            rest is your taxable winnings.
          </li>
          <li>
            <strong>30% TDS:</strong> a flat 30% tax is deducted at source from the winnings before the money reaches
            your bank. No basic exemption or deductions can be set off against lottery winnings.
          </li>
          <li>
            <strong>Surcharge:</strong> on the 30% tax, if the winnings after commission are above ₹50 lakh (10%), ₹1
            crore (15%), ₹2 crore (25%) or ₹5 crore (37%, old regime only; the new regime stops at 25%).
          </li>
          <li>
            <strong>4% cess:</strong> health &amp; education cess on the tax plus surcharge. Surcharge and cess are
            usually paid when you file your income tax return, not deducted with the TDS.
          </li>
        </ol>
        <p style={{ margin: "10px 0 0" }}>
          The calculator assumes the prize is your only income for the year and ignores marginal relief near the
          surcharge limits.
        </p>
      </section>

      <section
        style={{ marginTop: 24, padding: 14, borderRadius: 10, background: "#FFFBEB", border: "1px solid #FCD34D" }}
        aria-label="Disclaimer"
      >
        <p style={{ margin: 0 }}>
          <strong>Estimate only.</strong> These figures are a guide, not tax advice. Check with a tax professional
          before you file, and note that current Income-tax Act section numbers and rates may differ from those
          mentioned on this site.
        </p>
      </section>

      <section>
        <h2 style={H2_STYLE}>Claiming your prize</h2>
        <p style={{ margin: 0 }}>
          Documents, where to claim and the 90-day deadline are explained on the{" "}
          <Link href="/claim" style={LINK_STYLE}>
            Kerala lottery prize claim guide
          </Link>
          . Check your ticket first on the{" "}
          <Link href="/" style={LINK_STYLE}>
            Kerala lottery result today
          </Link>{" "}
          page or in the{" "}
          <Link href="/chart" style={LINK_STYLE}>
            Kerala lottery result chart
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
