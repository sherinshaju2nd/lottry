import { defineMessages } from "../define";

/** /kerala-lottery-tax-calculator page and components/TaxCalculator. */
export const taxCalculator = defineMessages({
  en: {
    metaTitle: "Kerala Lottery Tax Calculator: Prize Money After Tax (2026)",
    metaDescription:
      "Free Kerala lottery tax calculator: see the 10% agent commission, 30% TDS, surcharge and 4% cess on any prize, and the net amount, under the new and old regime.",
    appName: "Kerala Lottery Tax Calculator",
    breadcrumbCurrent: "Tax Calculator",
    h1: "Kerala Lottery Tax Calculator: Prize Money After Tax",
    intro:
      "On a Kerala lottery prize above ₹10,000, the agent's 10% commission comes off first, then 30% tax (TDS) on the rest, plus a surcharge on big prizes and 4% cess. A ₹1 crore 1st prize leaves about {net} ({netWords}) after all tax; the bank credits {paid} after TDS. Prizes up to ₹10,000 are paid in full.",
    introCta: "Enter any prize amount below to see the full breakdown.",

    examplesTitle: "Worked examples: ₹1 crore, ₹25 crore and ₹30 crore",
    example1Label: "₹1 crore (weekly lottery 1st prize)",
    example2Label: "₹25 crore (Christmas New Year bumper)",
    example3Label: "₹30 crore (Thiruvonam bumper)",
    colPrize: "Prize",
    colRegime: "Regime",
    colCommission: "Commission (10%)",
    colTds: "TDS (30%)",
    colSurcharge: "Surcharge",
    colCess: "Cess (4%)",
    colNet: "Net after tax",
    regimeNew: "New",
    regimeOld: "Old",

    howTitle: "How tax on a Kerala lottery prize is worked out",
    how1Label: "Up to ₹10,000:",
    how1Text: "the prize is paid in full. No agent commission and no tax is deducted.",
    how2Label: "Agent commission:",
    how2Text: "for prizes above ₹10,000, 10% goes to the agent who sold the ticket. The rest is your taxable winnings.",
    how3Label: "30% TDS:",
    how3Text:
      "a flat 30% tax is deducted at source from the winnings before the money reaches your bank. No basic exemption or deductions can be set off against lottery winnings.",
    how4Label: "Surcharge:",
    how4Text:
      "on the 30% tax, if the winnings after commission are above ₹50 lakh (10%), ₹1 crore (15%), ₹2 crore (25%) or ₹5 crore (37%, old regime only; the new regime stops at 25%).",
    how5Label: "4% cess:",
    how5Text:
      "health & education cess on the tax plus surcharge. Surcharge and cess are usually paid when you file your income tax return, not deducted with the TDS.",
    howAssumption:
      "The calculator assumes the prize is your only income for the year and ignores marginal relief near the surcharge limits.",
    disclaimerAria: "Disclaimer",
    disclaimerStrong: "Estimate only.",
    disclaimerText:
      "These figures are a guide, not tax advice. Check with a tax professional before you file, and note that current Income-tax Act section numbers and rates may differ from those mentioned on this site.",
    claimTitle: "Claiming your prize",
    claimText:
      "Documents, where to claim and the 90-day deadline are explained on the {claimLink}. Check your ticket first on the {homeLink} page or in the {chartLink}.",
    claimLinkText: "Kerala lottery prize claim guide",
    homeLinkText: "Kerala lottery result today",
    chartLinkText: "Kerala lottery result chart",

    calcAria: "Kerala lottery tax calculator",
    prizeInputLabel: "Prize amount (₹)",
    enterPrize: "Enter the prize amount in rupees.",
    regimeLegend: "Income tax regime",
    regimeNewDefault: "New regime (default)",
    regimeOldButton: "Old regime",
    breakdownCaption: "Breakdown for {amount} ({regime})",
    regimeNewName: "new regime",
    regimeOldName: "old regime",
    rowPrize: "Prize amount (gross)",
    rowCommission: "Agent commission (10%)",
    rowAfterCommission: "Winnings after commission",
    rowTds: "Tax deducted at source, TDS (30%)",
    rowPaid: "Amount credited after TDS",
    rowSurcharge: "Surcharge ({rate}% of tax)",
    rowCess: "Health & education cess (4%)",
    rowTotalTax: "Total tax",
    rowNet: "Net prize money after all tax",
    takeHome: "You take home about {net} ({netWords}) out of {prize}.",
    noteTaxFree: "Prizes up to ₹10,000 are paid in full: no agent commission and no tax is deducted.",
    noteEstimate: "This is an estimate only; check with a tax professional.",
    noteCommission: "The selling agent's {rate}% commission is deducted first.",
    noteTds: "{rate}% tax (TDS) is deducted at source from the amount left after commission.",
    noteSurcharge:
      "Surcharge of {rate}% on the tax applies under the {regime}, plus 4% health & education cess; these are usually settled when you file your income tax return.",
    noteNoSurcharge: "No surcharge applies at this amount; 4% health & education cess is added on the tax.",
    noteOnlyIncome: "Assumes the prize is your only income for the year. Marginal relief near the surcharge limits is ignored.",
    noteEstimateSections:
      "This is an estimate only; check with a tax professional. Current Income-tax Act section numbers may differ.",
    taxRegimeNew: "new tax regime",
    taxRegimeOld: "old tax regime",
    unitCrore: "crore",
    unitLakh: "lakh",
  },
});
