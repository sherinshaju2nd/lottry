import Link from "next/link";
import type { StructuredDrawResult } from "@/lib/supabase";
import { buildDrawInsights } from "@/lib/drawInsights";
import { formatDrawDateLong } from "@/lib/drawIndexing";

interface DrawInsightsSectionProps {
  draw: StructuredDrawResult;
  previousDraw?: StructuredDrawResult | null;
  lotteryName: string;
  lotterySlug: string;
}

const OFFICIAL_RESULTS_URL = "https://statelottery.kerala.gov.in/";

interface TaxBreakdown {
  gross: number;
  agentCommission: number;
  taxableAmount: number;
  tds30: number;
  surcharge: number;
  cess4: number;
  netTakeHome: number;
}

const formatINR = (amount: number): string =>
  `₹${Math.round(amount).toLocaleString("en-IN")}`;

/** Parses Indian currency strings like "₹1,00,00,000" or "₹30 Crore" into rupees. */
const parseRupees = (raw?: string): number | null => {
  if (!raw) return null;
  const cleaned = raw.replace(/[,₹\s]/g, "").toLowerCase();
  const numMatch = cleaned.match(/(\d+(?:\.\d+)?)/);
  if (!numMatch) return null;
  const value = parseFloat(numMatch[1]);
  if (cleaned.includes("crore") || cleaned.includes("cr")) return Math.round(value * 10_000_000);
  if (cleaned.includes("lakh") || cleaned.includes("lac")) return Math.round(value * 100_000);
  return value >= 10_000 ? Math.round(value) : null;
};

/** Computes Section 194B / 115BB + New Tax Regime (115BAC) surcharge and 4% cess. */
const computePrizeTaxBreakdown = (gross: number): TaxBreakdown => {
  const agentCommission = Math.round(gross * 0.1);
  const taxableAmount = gross - agentCommission;
  const tds30 = Math.round(taxableAmount * 0.3);

  let surchargeRate = 0;
  if (taxableAmount > 20_000_000) surchargeRate = 0.25;
  else if (taxableAmount > 10_000_000) surchargeRate = 0.15;
  else if (taxableAmount > 5_000_000) surchargeRate = 0.1;

  const surcharge = Math.round(tds30 * surchargeRate);
  const cess4 = Math.round((tds30 + surcharge) * 0.04);
  const netTakeHome = taxableAmount - tds30 - surcharge - cess4;

  return { gross, agentCommission, taxableAmount, tds30, surcharge, cess4, netTakeHome };
};

/** Deterministic template index (0–3) from draw serial or draw date so adjacent draws never repeat. */
const getDrawTemplateIndex = (drawCode?: string, drawDate?: string): number => {
  const digits = drawCode?.match(/(\d+)/)?.[1];
  if (digits) return parseInt(digits, 10) % 4;
  if (drawDate) {
    const dayNum = Math.floor(Date.parse(`${drawDate}T00:00:00Z`) / 86_400_000);
    return ((dayNum % 4) + 4) % 4;
  }
  return 0;
};

const addDaysFormatted = (isoDate: string, days: number): string => {
  const d = new Date(Date.parse(`${isoDate}T00:00:00Z`) + days * 86_400_000);
  return formatDrawDateLong(d.toISOString().slice(0, 10));
};

interface GuideLink {
  href: string;
  title: string;
  subtitle: string;
}

const getWinnerNextStepsGuides = (lotterySlug: string, hasHighTier: boolean): GuideLink[] => {
  const isKarunyaOrBumper =
    lotterySlug.includes("karunya") || lotterySlug.includes("bumper");

  if (isKarunyaOrBumper) {
    return [
      {
        href: "/blog/kerala-lottery-social-impact-karunya-benevolent-fund",
        title: "How Karunya funds public healthcare",
        subtitle: "Civic welfare & benevolent fund overview",
      },
      {
        href: "/blog/kerala-lottery-tax-deduction-on-winnings",
        title: "Section 194B TDS, surcharge & cess explained",
        subtitle: "Exact payout deductions for ₹1 Lakh+ wins",
      },
      {
        href: "/blog/minimum-age-to-buy-kerala-lottery-ticket",
        title: "18+ eligibility & statutory rules in Kerala",
        subtitle: "Legal participation & claim compliance",
      },
    ];
  }

  if (hasHighTier) {
    return [
      {
        href: "/blog/kerala-lottery-tax-deduction-on-winnings",
        title: "Section 194B TDS, surcharge & cess explained",
        subtitle: "Net take-home math for 1st–3rd prize winners",
      },
      {
        href: "/blog/kerala-lottery-agent-commission-on-winning-tickets",
        title: "How the 10% agent commission works",
        subtitle: "Mandatory agent share before bank payout",
      },
      {
        href: "/blog/surrender-kerala-lottery-winning-ticket-through-bank",
        title: "Bank claim procedure for ₹1 Lakh+ prizes",
        subtitle: "NEFT/RTGS surrender via nationalized banks",
      },
    ];
  }

  return [
    {
      href: "/blog/how-to-find-fake-kerala-lottery-tickets",
      title: "Verify ticket authenticity (10 checks)",
      subtitle: "Security marks, barcode & paper checks",
    },
    {
      href: "/blog/documents-required-to-claim-kerala-lottery-prize",
      title: "District Office KYC checklist",
      subtitle: "PAN, Aadhaar, attested photos & ₹1 stamp",
    },
    {
      href: "/blog/why-online-kerala-lottery-ticket-sales-are-illegal",
      title: "Why online & WhatsApp tickets are invalid",
      subtitle: "Section 7(3) of the Lotteries (Regulation) Act",
    },
  ];
};

/**
 * Server-rendered editorial summary for a single draw. Uses a deterministic 4-template
 * rotation engine (draw_index % 4) with Section 194B/115BB tax math and contextual
 * evergreen guide links so every result page delivers unique, high-value SSR content.
 */
const DrawInsightsSection = ({ draw, previousDraw, lotteryName, lotterySlug }: DrawInsightsSectionProps) => {
  const insights = buildDrawInsights(draw, previousDraw);
  const {
    firstTicket,
    firstSeries,
    firstLocation,
    firstAgent,
    firstAgencyNo,
    firstAmount,
    tiers,
    totalWinningEntries,
    topEndingDigit,
    lowHighSplit,
    previous,
  } = insights;

  const drawLabel = draw.draw_code ? `${lotteryName} (${draw.draw_code})` : lotteryName;
  const dateLong = formatDrawDateLong(draw.draw_date);
  const deadlineDate = addDaysFormatted(draw.draw_date, 30);
  const templateIndex = getDrawTemplateIndex(draw.draw_code, draw.draw_date);

  const grossRupees = parseRupees(firstAmount);
  const tax = grossRupees ? computePrizeTaxBreakdown(grossRupees) : null;
  const secondTier = tiers.find((t) => t.key === "2nd");
  const thirdTier = tiers.find((t) => t.key === "3rd");
  const consolationTier = tiers.find((t) => t.key === "consolation");

  const nextStepsGuides = getWinnerNextStepsGuides(lotterySlug, Boolean(tax));

  const headings = [
    `Financial Breakdown and Post-Tax Payout Analysis for ${drawLabel} — ${dateLong}`,
    `Regional Result Dispatch and Claim Office Routing for ${drawLabel} — ${dateLong}`,
    `Gazette Verification Protocol and Winner Safety Briefing: ${drawLabel} — ${dateLong}`,
    `Prize-Tier Distribution and Draw Archive Context: ${drawLabel} — ${dateLong}`,
  ];

  const winnerWhere = firstLocation ? ` in ${firstLocation}` : "";
  const agentInfo = firstAgent
    ? ` through ${firstAgent}${firstAgencyNo ? ` (agency no. ${firstAgencyNo})` : ""}`
    : "";

  return (
    <section
      aria-labelledby="draw-insights-heading"
      className="mx-auto my-8 max-w-4xl rounded-2xl border border-slate-200 bg-white px-4 py-6 text-slate-800 sm:px-8"
    >
      <h2 id="draw-insights-heading" className="mb-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
        {headings[templateIndex]}
      </h2>

      {/* Template 0: Financial Literacy & Statutory Payout Focus */}
      {templateIndex === 0 && (
        <div className="space-y-3 leading-relaxed">
          <p>
            The Directorate of Kerala State Lotteries concluded the <strong>{drawLabel}</strong> draw on{" "}
            <strong>{dateLong}</strong> at Gorky Bhavan, Thiruvananthapuram
            {firstTicket ? (
              <>
                , awarding the top gross jackpot{firstAmount ? ` of ${firstAmount}` : ""} to ticket number{" "}
                <strong>{firstTicket}</strong>
              </>
            ) : null}
            .{" "}
            {firstLocation || firstAgent
              ? `Counter records indicate the winning paper ticket was sold${winnerWhere}${agentInfo}. `
              : ""}
            Across all prize categories, the draw recorded{" "}
            <strong>{totalWinningEntries.toLocaleString("en-IN")}</strong> winning number entries
            {secondTier?.amount ? `, including a ${secondTier.amount} second prize` : ""}
            {thirdTier?.amount ? ` and a ${thirdTier.amount} third prize` : ""}
            {consolationTier ? `, plus ${consolationTier.count} consolation-series matches` : ""}.
          </p>
          {tax && (
            <p>
              Because headline lottery figures often cause confusion among first-time winners, understanding statutory
              deductions before bank disbursement is essential. Under Kerala State Lotteries prize rules, a mandatory{" "}
              <strong>10% agent prize commission ({formatINR(tax.agentCommission)})</strong> is deducted from the gross
              jackpot and credited to the selling agent, leaving <strong>{formatINR(tax.taxableAmount)}</strong> as the
              net taxable winning amount. Next, <strong>Section 194B of the Income Tax Act, 1961</strong> requires a
              flat <strong>30% Tax Deducted at Source (TDS)</strong> of <strong>{formatINR(tax.tds30)}</strong> on
              winnings above ₹10,000, with no basic exemption slab or Chapter VI-A deductions permitted under{" "}
              <strong>Section 115BB</strong>. After accounting for applicable New Tax Regime surcharge (
              {formatINR(tax.surcharge)}) and 4% Health and Education Cess ({formatINR(tax.cess4)}) at Income Tax Return
              filing, the estimated net take-home payout stands at approximately{" "}
              <strong>{formatINR(tax.netTakeHome)}</strong>.
            </p>
          )}
          <p>
            All prize claims for the {dateLong} draw must be submitted in person or through an authorized bank on or
            before <strong>{deadlineDate}</strong>, strictly within the 30-day statutory surrender period. Keep the
            physical paper ticket undamaged, sign the reverse with your full name and address, and cross-check your
            serial number against the printed Kerala Government Gazette before filing claim paperwork.
          </p>
        </div>
      )}

      {/* Template 1: District Dispatch & Claim Logistics Focus */}
      {templateIndex === 1 && (
        <div className="space-y-3 leading-relaxed">
          <p>
            Ticket holders reviewing the <strong>{dateLong}</strong> edition of <strong>{drawLabel}</strong> saw the
            headline prize{firstAmount ? ` of ${firstAmount}` : ""}
            {firstLocation ? ` go to ${firstLocation}` : " decided at Gorky Bhavan, Thiruvananthapuram"}
            {firstTicket ? (
              <>
                {" "}
                on ticket <strong>{firstTicket}</strong>
              </>
            ) : null}
            {agentInfo ? ` (distributed${agentInfo})` : ""}. Alongside the top tier, the afternoon draw produced{" "}
            <strong>{totalWinningEntries.toLocaleString("en-IN")}</strong> winning entries across all categories
            {firstSeries
              ? `, with the ${firstSeries} series taking the jackpot and matching six-digit numbers in parallel series qualifying for consolation awards`
              : ""}
            .
          </p>
          <p>
            Where you surrender a winning {drawLabel} ticket depends strictly on your prize tier under the{" "}
            <strong>Kerala Paper Lotteries (Regulation) Rules, 2005</strong>. Prizes up to <strong>₹5,000</strong>{" "}
            (4th through 9th tiers and consolation awards) can be encashed directly at any registered lottery shop or
            authorized agent in Kerala by handing over the intact original ticket. Winners of prizes between{" "}
            <strong>₹5,001 and ₹1,00,000</strong> must submit their signed original ticket and Know Your Customer (KYC)
            documents at a <strong>District Lottery Office</strong> within Kerala.
          </p>
          <p>
            For high-value prizes exceeding <strong>₹1,00,000</strong>, the original ticket must be surrendered at the{" "}
            <strong>Directorate of State Lotteries, Vikas Bhavan, Thiruvananthapuram</strong>, or routed through a
            nationalized, scheduled, or co-operative bank with an official forwarding letter. High-tier payouts are
            settled via NEFT/RTGS after the 10% agent share
            {tax ? ` (${formatINR(tax.agentCommission)})` : ""} and 30% statutory TDS u/s 194B
            {tax ? ` (${formatINR(tax.tds30)})` : ""}. Remember that the 30-day surrender deadline expires on{" "}
            <strong>{deadlineDate}</strong>—bring self-attested PAN and Aadhaar copies, two Gazetted-Officer-attested
            passport photos, a cancelled cheque, and a claim receipt bearing a ₹1 revenue stamp.
          </p>
        </div>
      )}

      {/* Template 2: Verification Workflow & Anti-Scam Safety Focus */}
      {templateIndex === 2 && (
        <div className="space-y-3 leading-relaxed">
          <p>
            Official draw proceedings for <strong>{drawLabel}</strong> took place on <strong>{dateLong}</strong> under
            independent judging supervision at Gorky Bhavan, Thiruvananthapuram. Following the afternoon announcement and
            official Directorate result sheet release,{" "}
            {firstTicket ? (
              <>
                ticket <strong>{firstTicket}</strong>
                {winnerWhere ? ` (${firstLocation})` : ""} was recorded as the{" "}
                {firstAmount ? `${firstAmount} ` : ""}first-prize winner
              </>
            ) : (
              "the complete winning number schedule was published"
            )}
            , alongside <strong>{totalWinningEntries.toLocaleString("en-IN")}</strong> total winning entries across all
            prize tiers.
          </p>
          <p>
            Whenever high-value draws conclude, fraudsters often target ticket holders via WhatsApp messages, fake claim
            portals, or calls demanding &ldquo;processing fees&rdquo; or &ldquo;advance tax deposits.&rdquo; Follow four
            non-negotiable safety rules: first, <strong>never pay anyone to release a prize</strong>—the Kerala State
            Lotteries Department deducts the 10% agent commission
            {tax ? ` (${formatINR(tax.agentCommission)})` : ""} and 30% TDS under Section 194B
            {tax ? ` (${formatINR(tax.tds30)})` : ""} automatically before crediting your bank account. Second, never
            courier your ticket or share barcode photos with strangers; photocopies and screenshots have zero legal
            validity.
          </p>
          <p>
            Third, write your full name, address, and signature on the back of your original paper ticket immediately to
            establish ownership before visiting a District Lottery Office or Vikas Bhavan on or before{" "}
            <strong>{deadlineDate}</strong>. Fourth, remember that buying Kerala lottery tickets online or through
            WhatsApp groups is strictly prohibited under Kerala Government notification S.R.O. No. 34/2005 and
            punishable under <strong>Section 7(3) of the Lotteries (Regulation) Act, 1998</strong>.
          </p>
        </div>
      )}

      {/* Template 3: Historical Archive & Prize-Tier Distribution Focus */}
      {templateIndex === 3 && (
        <div className="space-y-3 leading-relaxed">
          <p>
            The <strong>{drawLabel}</strong> draw on <strong>{dateLong}</strong> published{" "}
            <strong>{totalWinningEntries.toLocaleString("en-IN")}</strong> winning entries across{" "}
            {tiers.length + (firstTicket ? 1 : 0)} prize categories
            {firstTicket ? (
              <>
                , led by first-prize ticket <strong>{firstTicket}</strong>
                {firstAmount ? ` (${firstAmount})` : ""}
                {winnerWhere ? ` sold${winnerWhere}` : ""}
              </>
            ) : null}
            . Lower prize tiers (4th through 9th) are matched strictly by the final four digits of a paper ticket,
            meaning each published four-digit number pays out across every matching series sold in Kerala.
          </p>
          {topEndingDigit && lowHighSplit && (
            <p>
              Across the {topEndingDigit.outOf} four-digit winning numbers in this draw, the most frequent trailing
              digit was <strong>{topEndingDigit.digit}</strong> ({topEndingDigit.count} occurrences), with{" "}
              {lowHighSplit.low} entries starting with digits 0–4 and {lowHighSplit.high} starting with digits 5–9.
              {previous ? (
                <>
                  {" "}
                  Compared with the previous {lotteryName} draw on{" "}
                  <Link href={`/${lotterySlug}/${previous.date}`} className="font-semibold text-sky-800 underline">
                    {formatDrawDateLong(previous.date)}
                    {previous.drawCode ? ` (${previous.drawCode})` : ""}
                  </Link>
                  {previous.firstTicket ? ` (1st prize ${previous.firstTicket}` : ""}
                  {previous.firstLocation ? `, ${previous.firstLocation}` : ""}
                  {previous.firstTicket ? ")" : ""},{" "}
                  {previous.repeatedEndings.length > 0
                    ? `${previous.repeatedEndings.length} four-digit ending${previous.repeatedEndings.length === 1 ? "" : "s"} (${previous.repeatedEndings.slice(0, 6).join(", ")}${previous.repeatedEndings.length > 6 ? "…" : ""}) appeared in both draws`
                    : "no four-digit ending repeated across both draws"}
                  .
                </>
              ) : null}{" "}
              Every state draw is an independent mechanical event governed purely by chance—digit patterns are historical
              observations only and never predict future outcomes.
            </p>
          )}
          <p>
            Winning ticket holders must verify their numbers against the official Kerala Government Gazette and
            surrender original tickets within 30 days (on or before <strong>{deadlineDate}</strong>). High-tier wins
            above ₹10,000 are subject to 10% agent commission and 30% TDS under Section 194B / 115BB of the Income Tax
            Act, 1961.
          </p>
        </div>
      )}

      {/* Prize Tier Breakdown Table */}
      {tiers.length > 0 && (
        <div className="my-5 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-left text-sm">
            <caption className="sr-only">Prize tier breakdown for {drawLabel}</caption>
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th scope="col" className="py-2 pr-4 font-semibold">Prize</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Amount</th>
                <th scope="col" className="py-2 font-semibold">Winning numbers listed</th>
              </tr>
            </thead>
            <tbody>
              {tiers.map(({ key, label, amount, count }) => (
                <tr key={key} className="border-b border-slate-100">
                  <td className="py-2 pr-4 font-medium">{label}</td>
                  <td className="py-2 pr-4">{amount ?? "—"}</td>
                  <td className="py-2">{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Section 194B / 115BB Tax Breakdown Module */}
      {tax && (
        <div className="my-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="mb-2 text-sm font-bold text-slate-900">
            Section 194B / 115BB Statutory Tax &amp; Net Payout Estimate (1st Prize)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[300px] border-collapse text-left text-xs sm:text-sm">
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 pr-4 text-slate-600">Gross 1st Prize Jackpot</td>
                  <td className="py-1.5 font-semibold text-slate-900">{formatINR(tax.gross)}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 pr-4 text-slate-600">Less: 10% Agent Commission</td>
                  <td className="py-1.5 text-slate-800">− {formatINR(tax.agentCommission)}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 pr-4 text-slate-600">Net Taxable Winnings (u/s 115BB)</td>
                  <td className="py-1.5 font-semibold text-slate-900">{formatINR(tax.taxableAmount)}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 pr-4 text-slate-600">Less: 30% Base TDS (u/s 194B)</td>
                  <td className="py-1.5 text-slate-800">− {formatINR(tax.tds30)}</td>
                </tr>
                {tax.surcharge > 0 && (
                  <tr className="border-b border-slate-200">
                    <td className="py-1.5 pr-4 text-slate-600">Less: Income Tax Surcharge (New Regime)</td>
                    <td className="py-1.5 text-slate-800">− {formatINR(tax.surcharge)}</td>
                  </tr>
                )}
                <tr className="border-b border-slate-200">
                  <td className="py-1.5 pr-4 text-slate-600">Less: 4% Health &amp; Education Cess</td>
                  <td className="py-1.5 text-slate-800">− {formatINR(tax.cess4)}</td>
                </tr>
                <tr>
                  <td className="pt-2 pr-4 font-bold text-slate-900">Estimated Net Take-Home Payout</td>
                  <td className="pt-2 font-extrabold text-emerald-700">{formatINR(tax.netTakeHome)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Dynamic 3-Link Winner Next-Steps Guide */}
      <div className="my-5 rounded-xl border border-sky-100 bg-sky-50/60 p-4">
        <h3 className="mb-2.5 text-sm font-bold text-slate-900">Winner Next-Steps Guide</h3>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {nextStepsGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="block rounded-lg border border-sky-200/80 bg-white p-3 transition hover:border-sky-400"
            >
              <div className="text-sm font-bold text-sky-900">{guide.title}</div>
              <div className="mt-0.5 text-xs text-slate-600">{guide.subtitle}</div>
            </Link>
          ))}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-slate-600">
        Before claiming, verify your ticket against the official result published by the Kerala State Lotteries
        Department at{" "}
        <a
          href={OFFICIAL_RESULTS_URL}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="font-semibold text-sky-800 underline"
        >
          statelottery.kerala.gov.in
        </a>
        . Prizes must be claimed within 30 days ({deadlineDate}) — see our{" "}
        <Link href="/claim" className="font-semibold text-sky-800 underline">
          prize claim &amp; TDS calculator
        </Link>
        .
      </p>
    </section>
  );
};

export default DrawInsightsSection;
