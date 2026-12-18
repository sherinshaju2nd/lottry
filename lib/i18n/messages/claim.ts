import { defineMessages } from "../define";

/**
 * /claim page and the prize claim calculator (components/AiClaimCalculator, keys "calc*").
 * Text between <b> … </b> is rendered bold by the page. Facts, amounts, deadlines, rule and
 * form references (FORM V/VI/VII, S.R.O. numbers, sections) must stay identical in every
 * language. Placeholders: {rate} is a percentage number.
 */
export const claim = defineMessages({
  en: {
    metaTitle: "How to Claim Kerala Lottery Prize: Documents, Time Limit & Tax",
    metaDescription:
      "How to claim a Kerala lottery prize step by step: where to submit the ticket, documents and ID needed, claim time limit, bank process and tax (TDS) deducted.",
    ogImageAlt: "Kerala Lottery Claim Guide Banner",
    breadcrumb: "How to Claim Prize Money",
    heading: "How to Claim Kerala Lottery Prize",
    intro:
      "A step-by-step guide to checking your ticket, working out TDS, and claiming weekly and bumper prizes from the Directorate of Kerala State Lotteries. This is an independent website; the rules linked below are the authority.",
    buyTitle: "Kerala Lottery Ticket Purchasing Guidelines",
    buyLead: "Important safety rules regarding purchasing authentic paper lottery tickets:",
    buyNoOnlineTitle: "🚫 No Online Sales",
    buyNoOnlineText: "The Government of Kerala strictly does <b>NOT</b> sell lottery tickets online.",
    buyFraudTitle: "⚠️ Beware of Frauds",
    buyFraudText:
      "Websites or mobile apps offering digital sales of Kerala lotteries or \"Dear Lottery\" charts are unauthorized financial scams.",
    buyOfflineTitle: "🎟️ Buy Offline Only",
    buyOfflineText: "Buy paper tickets only from authorised lottery agents and sellers. A weekly draw ticket costs ₹50.",
    processTitle: "How to Claim Your Prize Money",
    deadline:
      "Surrender the original winning ticket within 90 days of the draw date. For a late claim of ₹1 lakh or more, made within 60 days after that period, the Government may still pay the prize at its discretion after examining the reason for the delay.",
    signTicket: "Write your name and address on the back of the winning ticket as soon as you have checked the result.",
    tier1Title: "Up to ₹5,000",
    tier1Text:
      "Can be claimed directly in cash from any local authorized lottery shop or retail agent across Kerala by surrendering the winning ticket.",
    tier2Title: "₹5,001 to ₹1,00,000",
    tier2Text:
      "Must be submitted and processed at any <b>District Lottery Office (DLO)</b> along with standard identity verification documents.",
    tier3Title: "Above ₹1,00,000",
    tier3Text:
      "Must be submitted directly to the <b>Directorate of Kerala State Lotteries</b> office (Vikas Bhavan P.O., Thiruvananthapuram) or through Nationalised / Scheduled banks.",
    docsTitle: "Documents Required for Prize Verification",
    doc1: "Original Winning Ticket (signed on the back).",
    doc2: "Prize claim form (FORM V under the Rules; not needed for prizes below ₹10,000).",
    doc3: "Valid Photo Identity Proof (Aadhaar Card, PAN Card, Voter ID, or Passport).",
    doc4: "Bank Account Passbook Copy with IFSC / cancelled cheque for direct electronic fund transfer.",
    doc5: "Two passport size photos of the winner attested by a Gazetted Officer or Notary.",
    doc6: "Receipt for the prize money with a revenue stamp affixed.",
    taxTitle: "Taxation (TDS) & Deductions",
    tax1: "For prizes above ₹10,000, the selling agent's 10% commission is deducted first. A PAN card is required.",
    tax2: "A flat 30% Tax Deduction at Source (TDS, Section 194B) is then taken from the amount left after the commission. Example: ₹30 Crore → ₹27 Crore after commission → ₹18.9 Crore after TDS. Surcharge and 4% cess may still apply when filing your return.",
    tax3: "The net prize amount is disbursed directly via electronic bank transfer to the winner's account.",
    remindTitle: "Important Verification Reminders",
    remind1: "Check your numbers against the result published in the Kerala Gazette before presenting your claim.",
    remind2: "Keep your original winning ticket safe, dry, and undamaged. Torn or altered tickets are disqualified.",
    regimeTitle: "Section 194B & Section 115BB: New vs. Old Tax Regime Surcharge Comparison",
    regimeText:
      "Under the Income Tax Act, 1961, lottery winnings above ₹10,000 are taxed at a flat <b>30% rate under Section 115BB</b> (with mandatory <b>30% TDS under Section 194B</b> deducted before bank payout). Basic exemption limits, 80C deductions, and standard deductions cannot be offset against lottery winnings. However, when filing your annual Income Tax Return, the applicable <b>surcharge</b> on your tax depends on whether you file under the default <b>New Tax Regime (u/s 115BAC)</b>—which caps the highest surcharge at <b>25%</b>—or the <b>Old Tax Regime</b> (up to <b>37%</b> above ₹5 Crore), plus a mandatory <b>4% Health and Education Cess</b> on tax plus surcharge.",
    thTier: "Prize Tier (Gross)",
    thAgent: "10% Agent Share",
    thTaxable: "Taxable Winnings",
    thTds: "30% Base TDS",
    thNew: "New Regime Net Take-Home",
    thOld: "Old Regime Net Take-Home",
    rowWeekly: "₹1 Crore (All Weekly 1st)",
    rowVishu: "₹12 Crore (Vishu / Pooja)",
    rowXmas: "₹25 Crore (Xmas-NY 2026-27)",
    rowOnam: "₹30 Crore (Thiruvonam)",
    surcharge: "({rate}% Surcharge)",
    cap: "({rate}% Cap)",
    bankLabel: "Bank Routing & Joint Claims:",
    bankText:
      "Winners of prizes above ₹1,00,000 may surrender their signed original ticket at the Directorate of State Lotteries (Vikas Bhavan, Thiruvananthapuram) or through a nationalised bank, scheduled commercial bank, Kerala Bank or urban co-operative bank, with the winner's authorisation. For a ticket bought jointly, each winner is paid into their own bank account after a joint affidavit (FORM VI) attested by a notary is submitted. Winners from outside Kerala also need a notarised affidavit in FORM VII.",
    sourcesTitle: "Sources",
    sourcesText:
      "The claim rules on this page come from rule 9 of the Kerala Paper Lotteries (Regulation) Rules, 2005, as amended by the Kerala Paper Lotteries (Regulation) Amendment Rules, 2024 (S.R.O. No. 1197/2024, Kerala Gazette, 30 December 2024). That amendment replaced the old 30-day limit with 90 days.",
    source1: "Kerala Paper Lotteries (Regulation) Rules, 2005, with amendments (PDF, Directorate of Kerala State Lotteries)",
    source2: "Acts and Rules page, Directorate of Kerala State Lotteries",
    source3: "Prize claim page, Directorate of Kerala State Lotteries",
    source4: "Lotteries (Regulation) Act, 1998 (Central Act 17 of 1998), full text (PDF)",
    sourcesNote:
      "Tax figures use the 30% rate on lottery winnings plus surcharge and 4% cess. Check the current income-tax provisions or ask a tax adviser before filing.",
    calcTitle: "Prize Claim & Tax (TDS) Calculator",
    calcSubtitle: "Calculate exact net take-home cash, statutory deductions (Section 194B), and claim office guidelines.",
    calcPresetsLabel: "Quick prize amounts",
    calcPresetOnam: "₹30 Crore (Onam Bumper)",
    calcPresetXmas: "₹25 Crore (Xmas Bumper)",
    calcPresetWeekly: "₹1 Crore (All Weekly 1st Prize)",
    calcPreset2ndA: "₹30 Lakhs (2nd Prize — BT/SS/DL/KN/SK)",
    calcPreset2ndB: "₹25 Lakhs (2nd Prize — KR/SM)",
    calcPreset3rd: "₹5 Lakhs (3rd Prize)",
    calcPreset4th: "₹5,000 (4th Prize / Consolation)",
    calcAmountLabel: "Total Winning Prize Amount (₹)",
    calcBreakdownTitle: "Statutory Deduction Breakdown",
    calcGross: "Gross Winning Amount:",
    calcCommission: "Agent Commission (10%):",
    calcTds: "Income Tax TDS (30% of amount after commission, u/s 194B):",
    calcNet: "Net Take-Home Cash:",
    calcWhereTitle: "Where to Surrender & Claim:",
    calcOfficeAgent: "Local Authorized Retail Agent / Vendor",
    calcOfficeAgentDesc: "You can exchange and collect prize money directly at any authorized retail lottery shop in Kerala.",
    calcOfficeDistrict: "District Lottery Office (DLO)",
    calcOfficeDistrictDesc: "Claim at your nearest District Lottery Office (located in all 14 Kerala district headquarters).",
    calcOfficeDirectorate: "Directorate of State Lotteries, Thiruvananthapuram",
    calcOfficeDirectorateDesc: "Submit winning ticket, KYC forms, and ID proofs to the Directorate or through Nationalized Banks.",
    calcChecklistTitle: "Mandatory KYC Claim Checklist (90 Days)",
    calcDocTicket: "Original Winning Ticket (Signed on reverse)",
    calcDocPan: "Self-attested PAN Card copy",
    calcDocAadhaar: "Aadhaar / Voter ID / Passport address proof",
    calcDocPhoto: "2 Passport-size Photos (Attested by Gazetted Officer)",
    calcDocStamp: "Claim Receipt Form with ₹1 Revenue Stamp",
    calcDocBank: "Bank Passbook / Cancelled Cheque for direct NEFT",
  },
});
