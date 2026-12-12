import { Fragment, type ReactNode } from "react";
import { renderRich } from "@/components/i18n/RichText";
import Link from "next/link";
import type { StructuredDrawResult } from "@/lib/supabase";
import { buildDrawInsights } from "@/lib/drawInsights";
import { PRIZE_TIER_MESSAGE_KEY } from "@/lib/liveStatus";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { formatIsoDate, formatMessage, formatNumber, type MessageVars } from "@/lib/i18n/format";
import { formatDrawDateLong } from "@/lib/drawIndexing";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { localizePath } from "@/lib/i18n/paths";
import { getT } from "@/lib/i18n/server";
import { DRAW_INSIGHTS_MESSAGES, type DrawInsightsKey } from "./DrawInsightsSection.messages";

interface DrawInsightsSectionProps {
  draw: StructuredDrawResult;
  previousDraw?: StructuredDrawResult | null;
  /** English lottery name (fallback when the draw code is unknown). */
  lotteryName: string;
  lotterySlug: string;
  /** Page language (server components: pass `await resolveLocale(params)`). */
  locale?: Locale;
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

const surchargeRateFor = (taxableAmount: number): number => {
  if (taxableAmount > 20_000_000) return 0.25;
  if (taxableAmount > 10_000_000) return 0.15;
  if (taxableAmount > 5_000_000) return 0.1;
  return 0;
};

/** Computes Section 194B / 115BB + New Tax Regime (115BAC) surcharge and 4% cess. */
const computePrizeTaxBreakdown = (gross: number): TaxBreakdown => {
  const agentCommission = Math.round(gross * 0.1);
  const taxableAmount = gross - agentCommission;
  const tds30 = Math.round(taxableAmount * 0.3);
  const surcharge = Math.round(tds30 * surchargeRateFor(taxableAmount));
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

/** "2026-12-12" + 90 → "2027-03-12". */
const addDaysIso = (isoDate: string, days: number): string =>
  new Date(Date.parse(`${isoDate}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

interface GuideLink {
  href: string;
  titleKey: DrawInsightsKey;
  subtitleKey: DrawInsightsKey;
}

const getWinnerNextStepsGuides = (lotterySlug: string, hasHighTier: boolean): GuideLink[] => {
  if (lotterySlug.includes("karunya") || lotterySlug.includes("bumper")) {
    return [
      { href: "/kerala-lottery-social-impact-karunya-benevolent-fund", titleKey: "gKarunyaTitle", subtitleKey: "gKarunyaSub" },
      { href: "/kerala-lottery-tax-deduction-on-winnings", titleKey: "gTaxTitle", subtitleKey: "gTaxSub" },
      { href: "/minimum-age-to-buy-kerala-lottery-ticket", titleKey: "gAgeTitle", subtitleKey: "gAgeSub" },
    ];
  }
  if (hasHighTier) {
    return [
      { href: "/kerala-lottery-tax-deduction-on-winnings", titleKey: "gTaxTitle", subtitleKey: "gTaxHighSub" },
      { href: "/kerala-lottery-agent-commission-on-winning-tickets", titleKey: "gAgentTitle", subtitleKey: "gAgentSub" },
      { href: "/surrender-kerala-lottery-winning-ticket-through-bank", titleKey: "gBankTitle", subtitleKey: "gBankSub" },
    ];
  }
  return [
    { href: "/how-to-find-fake-kerala-lottery-tickets", titleKey: "gFakeTitle", subtitleKey: "gFakeSub" },
    { href: "/documents-required-to-claim-kerala-lottery-prize", titleKey: "gKycTitle", subtitleKey: "gKycSub" },
    { href: "/why-online-kerala-lottery-ticket-sales-are-illegal", titleKey: "gOnlineTitle", subtitleKey: "gOnlineSub" },
  ];
};

type RichVars = Record<string, ReactNode>;

/** Message with <b>…</b> bold runs and {placeholders} whose values may be React nodes. */

/** Sentences of one paragraph (null = left out), separated by spaces. */
const joinSentences = (sentences: (ReactNode | null | false)[]): ReactNode[] =>
  sentences
    .filter((sentence): sentence is ReactNode => Boolean(sentence))
    .flatMap((sentence, i) => (i === 0 ? [<Fragment key={i}>{sentence}</Fragment>] : [" ", <Fragment key={i}>{sentence}</Fragment>]));

const linkClass = "font-semibold text-sky-800 underline";

type DrawInsights = ReturnType<typeof buildDrawInsights>;

interface EnglishProseProps {
  insights: DrawInsights;
  templateIndex: number;
  drawLabel: string;
  dateLong: string;
  deadlineDate: string;
  tax: TaxBreakdown | null;
  lotteryName: string;
  lotterySlug: string;
}

/** "₹1,00,00,000" (English page figures, Indian grouping). */
const formatINR = (amount: number): string => `₹${Math.round(amount).toLocaleString("en-IN")}`;

/**
 * English editorial paragraphs, word for word as they were before the language work (English
 * URLs must not change). Other languages build the same facts from DrawInsightsSection.messages.
 */
const EnglishInsightsProse = ({
  insights,
  templateIndex,
  drawLabel,
  dateLong,
  deadlineDate,
  tax,
  lotteryName,
  lotterySlug,
}: EnglishProseProps) => {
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
  const secondTier = tiers.find(({ key }) => key === "2nd");
  const thirdTier = tiers.find(({ key }) => key === "3rd");
  const consolationTier = tiers.find(({ key }) => key === "consolation");
  const winnerWhere = firstLocation ? ` in ${firstLocation}` : "";
  const agentInfo = firstAgent
    ? ` through ${firstAgent}${firstAgencyNo ? ` (agency no. ${firstAgencyNo})` : ""}`
    : "";

  return (
    <>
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
            before <strong>{deadlineDate}</strong>, within the 90-day surrender period. Keep the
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
            {tax ? ` (${formatINR(tax.tds30)})` : ""}. Remember that the 90-day surrender deadline expires on{" "}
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
            surrender original tickets within 90 days (on or before <strong>{deadlineDate}</strong>). High-tier wins
            above ₹10,000 are subject to 10% agent commission and 30% TDS under Section 194B / 115BB of the Income Tax
            Act, 1961.
          </p>
        </div>
      )}
    </>
  );
};

/**
 * Server-rendered editorial summary for a single draw, in the page language. Uses a deterministic
 * 4-template rotation (draw_index % 4) with Section 194B/115BB tax math and contextual evergreen
 * guide links so every result page delivers unique, high-value SSR content.
 */
const DrawInsightsSection = ({ draw, previousDraw, lotteryName, lotterySlug, locale = DEFAULT_LOCALE }: DrawInsightsSectionProps) => {
  const isEnglish = locale === DEFAULT_LOCALE;
  const table = DRAW_INSIGHTS_MESSAGES[locale] ?? DRAW_INSIGHTS_MESSAGES[DEFAULT_LOCALE];
  const tc = getT(locale, "common");
  const ts = (key: DrawInsightsKey, vars?: MessageVars): string => formatMessage(table[key], vars);
  const tr = (key: DrawInsightsKey, vars?: RichVars): ReactNode[] => renderRich(table[key], { values: vars });
  const lp = (href: string): string => localizePath(locale, href);
  const inr = (amount: number): string => (isEnglish ? formatINR(amount) : `₹${formatNumber(locale, Math.round(amount))}`);
  const dateText = (iso: string): string => (isEnglish ? formatDrawDateLong(iso) : formatIsoDate(locale, iso));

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

  // English keeps the catalog name it always showed.
  const localName = isEnglish ? lotteryName : getLotteryName(locale, draw.draw_code || draw.lottery_code, lotteryName);
  const drawLabel = draw.draw_code ? `${localName} (${draw.draw_code})` : localName;
  const dateLong = dateText(draw.draw_date);
  const deadlineDate = dateText(addDaysIso(draw.draw_date, 90)); // claim limit: 90 days since the 2024 rules amendment
  const templateIndex = getDrawTemplateIndex(draw.draw_code, draw.draw_date);
  const totalCount = formatNumber(locale, totalWinningEntries);

  const grossRupees = parseRupees(firstAmount);
  const tax = grossRupees ? computePrizeTaxBreakdown(grossRupees) : null;
  const secondTier = tiers.find(({ key }) => key === "2nd");
  const thirdTier = tiers.find(({ key }) => key === "3rd");
  const consolationTier = tiers.find(({ key }) => key === "consolation");
  const nextStepsGuides = getWinnerNextStepsGuides(lotterySlug, Boolean(tax));

  const headingKeys: DrawInsightsKey[] = ["heading0", "heading1", "heading2", "heading3"];
  const heading = ts(headingKeys[templateIndex], { draw: drawLabel, date: dateLong });

  // Shared sentences
  const winnerSentence = firstTicket
    ? firstAmount
      ? tr("winnerAmount", { amount: firstAmount, ticket: firstTicket })
      : tr("winner", { ticket: firstTicket })
    : null;
  const agentPart = firstAgent
    ? firstAgencyNo
      ? ts("whereAgency", { agent: firstAgent, agencyNo: firstAgencyNo })
      : ts("whereThrough", { agent: firstAgent })
    : "";
  const wherePart = [firstLocation ? ts("whereIn", { location: firstLocation }) : "", agentPart].filter(Boolean).join(" ");
  const soldSentence = wherePart ? tr("soldWhere", { where: wherePart }) : null;
  const totalSentence = tr("totalEntries", { count: totalCount });
  const commissionAndTds = tax
    ? { commission: inr(tax.agentCommission), tds: inr(tax.tds30) }
    : null;

  const previousSentences = previous
    ? [
        tr("prevDraw", {
          lottery: localName,
          link: (
            <Link href={lp(`/${lotterySlug}/${previous.date}`)} className={linkClass}>
              {dateText(previous.date)}
              {previous.drawCode ? ` (${previous.drawCode})` : ""}
            </Link>
          ),
        }),
        previous.firstTicket
          ? previous.firstLocation
            ? tr("prevWinnerAt", { ticket: previous.firstTicket, location: previous.firstLocation })
            : tr("prevWinner", { ticket: previous.firstTicket })
          : null,
        previous.repeatedEndings.length === 0
          ? tr("noRepeat")
          : tr(previous.repeatedEndings.length === 1 ? "repeatOne" : "repeatMany", {
              count: previous.repeatedEndings.length,
              list: `${previous.repeatedEndings.slice(0, 6).join(", ")}${previous.repeatedEndings.length > 6 ? "…" : ""}`,
            }),
      ]
    : [];

  const paragraphs: ReactNode[][] = isEnglish ? [] : (() => {
    switch (templateIndex) {
      // Template 0: financial literacy and statutory payout
      case 0:
        return [
          joinSentences([
            tr("introT0", { draw: drawLabel, date: dateLong }),
            winnerSentence,
            soldSentence,
            totalSentence,
            secondTier?.amount ? tr("secondPrize", { amount: secondTier.amount }) : null,
            thirdTier?.amount ? tr("thirdPrize", { amount: thirdTier.amount }) : null,
            consolationTier ? tr("consolationCount", { count: consolationTier.count }) : null,
          ]),
          ...(tax
            ? [
                joinSentences([
                  tr("tax1"),
                  tr("tax2", { commission: inr(tax.agentCommission), taxable: inr(tax.taxableAmount) }),
                  tr("tax3", { tds: inr(tax.tds30) }),
                  tr("tax4", { surcharge: inr(tax.surcharge), cess: inr(tax.cess4), net: inr(tax.netTakeHome) }),
                ]),
              ]
            : []),
          joinSentences([tr("claimT0", { date: dateLong, deadline: deadlineDate })]),
        ];
      // Template 1: district dispatch and claim logistics
      case 1:
        return [
          joinSentences([
            tr("introT1", { draw: drawLabel, date: dateLong }),
            winnerSentence,
            soldSentence,
            totalSentence,
            firstSeries ? tr("seriesJackpot", { series: firstSeries }) : null,
          ]),
          joinSentences([tr("whereT1", { draw: drawLabel })]),
          joinSentences([
            tr("highT1"),
            commissionAndTds ? tr("payoutT1Amounts", commissionAndTds) : tr("payoutT1"),
            tr("deadlineT1", { deadline: deadlineDate }),
          ]),
        ];
      // Template 2: verification workflow and anti-scam safety
      case 2:
        return [
          joinSentences([
            tr("introT2", { draw: drawLabel, date: dateLong }),
            winnerSentence ?? tr("schedulePublished"),
            soldSentence,
            totalSentence,
          ]),
          joinSentences([
            tr("scamT2"),
            commissionAndTds ? tr("rule1Amounts", commissionAndTds) : tr("rule1"),
            tr("rule2"),
          ]),
          joinSentences([tr("rule3", { deadline: deadlineDate }), tr("rule4")]),
        ];
      // Template 3: historical archive and prize-tier distribution
      default:
        return [
          joinSentences([
            tr("introT3", { draw: drawLabel, date: dateLong, count: totalCount, categories: tiers.length + (firstTicket ? 1 : 0) }),
            winnerSentence,
            soldSentence,
            tr("endingsT3"),
          ]),
          ...(topEndingDigit && lowHighSplit
            ? [
                joinSentences([
                  tr("digitsT3", {
                    outOf: topEndingDigit.outOf,
                    digit: topEndingDigit.digit,
                    count: topEndingDigit.count,
                    low: lowHighSplit.low,
                    high: lowHighSplit.high,
                  }),
                  ...previousSentences,
                  tr("chance"),
                ]),
              ]
            : []),
          joinSentences([tr("claimT3", { deadline: deadlineDate })]),
        ];
    }
  })();

  return (
    <section
      aria-labelledby="draw-insights-heading"
      className="mx-auto my-8 max-w-4xl rounded-2xl border border-slate-200 bg-white px-4 py-6 text-slate-800 sm:px-8"
    >
      <h2 id="draw-insights-heading" className="mb-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
        {heading}
      </h2>

      {isEnglish ? (
        <EnglishInsightsProse
          insights={insights}
          templateIndex={templateIndex}
          drawLabel={drawLabel}
          dateLong={dateLong}
          deadlineDate={deadlineDate}
          tax={tax}
          lotteryName={lotteryName}
          lotterySlug={lotterySlug}
        />
      ) : (
        <div className="space-y-3 leading-relaxed">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      )}

      {/* Prize tier breakdown table */}
      {tiers.length > 0 && (
        <div className="my-5 overflow-x-auto">
          <table className={`w-full ${isEnglish ? "min-w-[320px] " : ""}border-collapse text-left text-sm`}>
            <caption className="sr-only">{ts("tableCaption", { draw: drawLabel })}</caption>
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th scope="col" className="py-2 pr-4 font-semibold">
                  {tc("prize")}
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  {tc("amount")}
                </th>
                <th scope="col" className="py-2 font-semibold">
                  {ts("colCount")}
                </th>
              </tr>
            </thead>
            <tbody>
              {tiers.map(({ key, label, amount, count }) => (
                <tr key={key} className="border-b border-slate-100">
                  <td className="py-2 pr-4 font-medium">{isEnglish ? label : tc(PRIZE_TIER_MESSAGE_KEY[key])}</td>
                  <td className="py-2 pr-4 whitespace-nowrap">{amount ?? "—"}</td>
                  <td className="py-2">{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Section 194B / 115BB tax breakdown */}
      {tax && (
        <div className="my-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="mb-2 text-sm font-bold text-slate-900">{ts("taxTitle")}</h3>
          <div className="overflow-x-auto">
            <table className={`w-full ${isEnglish ? "min-w-[300px] " : ""}border-collapse text-left text-xs sm:text-sm`}>
              <tbody>
                {[
                  { key: "taxGross" as const, value: inr(tax.gross), strong: true },
                  { key: "taxCommission" as const, value: `− ${inr(tax.agentCommission)}` },
                  { key: "taxTaxable" as const, value: inr(tax.taxableAmount), strong: true },
                  { key: "taxTds" as const, value: `− ${inr(tax.tds30)}` },
                  ...(tax.surcharge > 0 ? [{ key: "taxSurcharge" as const, value: `− ${inr(tax.surcharge)}` }] : []),
                  { key: "taxCess" as const, value: `− ${inr(tax.cess4)}` },
                ].map(({ key, value, strong }) => (
                  <tr key={key} className="border-b border-slate-200">
                    <td className="py-1.5 pr-4 text-slate-600">{ts(key)}</td>
                    <td className={`py-1.5 whitespace-nowrap ${strong ? "font-semibold text-slate-900" : "text-slate-800"}`}>
                      {value}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="pt-2 pr-4 font-bold text-slate-900">{ts("taxNet")}</td>
                  <td className="pt-2 whitespace-nowrap font-extrabold text-emerald-700">{inr(tax.netTakeHome)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Winner next-steps guide links */}
      <div className="my-5 rounded-xl border border-sky-100 bg-sky-50/60 p-4">
        <h3 className="mb-2.5 text-sm font-bold text-slate-900">{ts("guidesTitle")}</h3>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {nextStepsGuides.map(({ href, titleKey, subtitleKey }) => (
            <Link
              key={href}
              href={lp(href)}
              className="block rounded-lg border border-sky-200/80 bg-white p-3 transition hover:border-sky-400"
            >
              <div className="text-sm font-bold text-sky-900">{ts(titleKey)}</div>
              <div className="mt-0.5 text-xs text-slate-600">{ts(subtitleKey)}</div>
            </Link>
          ))}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-slate-600">
        {tr("verify", {
          site: (
            <a href={OFFICIAL_RESULTS_URL} target="_blank" rel="noopener noreferrer nofollow" className={linkClass}>
              statelottery.kerala.gov.in
            </a>
          ),
          deadline: deadlineDate,
          claim: (
            <Link href={lp("/claim")} className={linkClass}>
              {ts("claimLink")}
            </Link>
          ),
        })}
      </p>
    </section>
  );
};

export default DrawInsightsSection;
