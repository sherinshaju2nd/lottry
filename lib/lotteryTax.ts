import { AGENT_COMMISSION_RATE, TAX_FREE_LIMIT, TDS_RATE, calculateClaim } from "@/lib/claimCalculator";

/**
 * Full tax estimate on a Kerala lottery prize (the /kerala-lottery-tax-calculator page).
 *
 * Builds on lib/claimCalculator.ts (same commission/TDS rules as /claim and the mobile app):
 *  - Prizes up to ₹10,000: paid in full, no commission, no tax deducted.
 *  - Above ₹10,000: the agent's 10% commission comes off first; 30% tax is charged on the
 *    amount left (this 30% is what is deducted at source as TDS).
 *  - Surcharge on that tax by the winnings after commission (taken as the winner's only income):
 *    above ₹50 lakh 10%, above ₹1 crore 15%, above ₹2 crore 25%, above ₹5 crore 37% under the
 *    old regime only (the new regime caps surcharge at 25%).
 *  - 4% health & education cess on tax + surcharge.
 * Marginal relief is ignored. Every amount is rounded to whole rupees. This reproduces the
 * New vs Old regime table on /claim (₹1 crore → ₹59,11,200; ₹12 crore old regime → ₹6,18,36,480).
 */

export type TaxRegime = "new" | "old";

export const CESS_RATE = 0.04;

interface SurchargeBand {
  /** Surcharge applies when winnings after commission are above this amount. */
  above: number;
  rate: number;
  oldRegimeOnly?: boolean;
}

/** Highest band first. */
export const SURCHARGE_BANDS: ReadonlyArray<SurchargeBand> = [
  { above: 50_000_000, rate: 0.37, oldRegimeOnly: true },
  { above: 20_000_000, rate: 0.25 },
  { above: 10_000_000, rate: 0.15 },
  { above: 5_000_000, rate: 0.1 },
];

export interface LotteryPayoutInput {
  prize: number;
  regime: TaxRegime;
}

/** Explanation lines under the calculator; the UI turns them into sentences (taxCalculator messages). */
export type LotteryTaxNoteKey =
  | "noteTaxFree"
  | "noteEstimate"
  | "noteCommission"
  | "noteTds"
  | "noteSurcharge"
  | "noteNoSurcharge"
  | "noteOnlyIncome"
  | "noteEstimateSections";

export interface LotteryTaxNote {
  key: LotteryTaxNoteKey;
  /** Percentage the sentence quotes (commission, TDS or surcharge rate). */
  rate?: number;
}

export interface LotteryPayout {
  /** Gross prize (rupees, rounded, never negative). */
  prize: number;
  /** Agent's 10% commission (0 for prizes up to ₹10,000). */
  commission: number;
  /** Prize minus commission: the taxable winnings. */
  afterCommission: number;
  /** 30% tax on the winnings after commission, deducted at source (TDS). */
  tds: number;
  surchargeRate: number;
  surcharge: number;
  /** 4% health & education cess on TDS + surcharge. */
  cess: number;
  /** tds + surcharge + cess. */
  totalTax: number;
  /** What the bank credits: after commission and 30% TDS only. */
  paidAfterTds: number;
  /** Net after the full tax (surcharge and cess are settled when the return is filed). */
  net: number;
  notes: LotteryTaxNote[];
}

export const getSurchargeRate = (winnings: number, regime: TaxRegime): number =>
  SURCHARGE_BANDS.find(({ above, oldRegimeOnly }) => winnings > above && (!oldRegimeOnly || regime === "old"))?.rate ??
  0;

export const computeLotteryPayout = ({ prize: prizeInput, regime }: LotteryPayoutInput): LotteryPayout => {
  const { grossPrize: prize, agentCommission: commission, taxableAmount: afterCommission, tds } =
    calculateClaim(prizeInput);

  if (prize <= TAX_FREE_LIMIT) {
    return {
      prize,
      commission: 0,
      afterCommission: prize,
      tds: 0,
      surchargeRate: 0,
      surcharge: 0,
      cess: 0,
      totalTax: 0,
      paidAfterTds: prize,
      net: prize,
      notes: [{ key: "noteTaxFree" }, { key: "noteEstimate" }],
    };
  }

  const surchargeRate = getSurchargeRate(afterCommission, regime);
  const surcharge = Math.round(tds * surchargeRate);
  const cess = Math.round((tds + surcharge) * CESS_RATE);
  const totalTax = tds + surcharge + cess;

  return {
    prize,
    commission,
    afterCommission,
    tds,
    surchargeRate,
    surcharge,
    cess,
    totalTax,
    paidAfterTds: afterCommission - tds,
    net: Math.max(0, afterCommission - totalTax),
    notes: [
      { key: "noteCommission", rate: AGENT_COMMISSION_RATE * 100 },
      { key: "noteTds", rate: TDS_RATE * 100 },
      surchargeRate > 0
        ? { key: "noteSurcharge", rate: Math.round(surchargeRate * 100) }
        : { key: "noteNoSurcharge" },
      { key: "noteOnlyIncome" },
      { key: "noteEstimateSections" },
    ],
  };
};

/** Indian digit grouping: 10000000 → "₹1,00,00,000". */
export const formatRupees = (amount: number): string =>
  `₹${Math.round(amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const trimDecimals = (value: number): string => value.toFixed(2).replace(/\.?0+$/, "");

/** Words for crore / lakh in the page language (English by default). */
export interface RupeeUnits {
  crore: string;
  lakh: string;
}

const ENGLISH_UNITS: RupeeUnits = { crore: "crore", lakh: "lakh" };

/** Indian words: 10000000 → "₹1 crore", 250000 → "₹2.5 lakh", 5000 → "₹5,000". */
export const formatRupeesInWords = (amount: number, units: RupeeUnits = ENGLISH_UNITS): string => {
  const value = Math.round(amount);
  if (value >= 10_000_000) return `₹${trimDecimals(value / 10_000_000)} ${units.crore}`;
  if (value >= 100_000) return `₹${trimDecimals(value / 100_000)} ${units.lakh}`;
  return formatRupees(value);
};
