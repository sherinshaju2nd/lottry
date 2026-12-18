import { defineMessages } from "../define";

/**
 * /faq page: metadata, heading and the question/answer pairs (q1/a1 … q15/a15, read in order
 * by app/[lang]/faq/faqData.ts). The same strings feed the visible accordion and the FAQPage
 * JSON-LD, so they always match. Facts, numbers, rule references and office names must stay
 * identical across languages.
 */
export const faq = defineMessages({
  en: {
    metaTitle: "Kerala Lottery FAQ: Result Time, Ticket Check, Claim & Tax",
    metaDescription:
      "Find answers to frequently asked questions about Kerala Lottery draws, timings, ticket purchase rules, tax rates, prize claims, and result timings.",
    ogImageAlt: "Kerala Lottery FAQ Banner",
    breadcrumb: "FAQ",
    heading: "Frequently Asked Questions (FAQ)",
    intro:
      "Find answers to common questions about Kerala State Lottery rules, draws, ticket purchases, tax deductions, and claim procedures.",
    q1: "What is Kerala State Lottery?",
    a1: "Kerala State Lottery is the first government-run lottery program in India, established in 1967 by the Government of Kerala. Conducted by the Directorate of Kerala State Lotteries, it generates transparent non-tax revenue for state welfare and healthcare initiatives such as the Karunya Benevolent Fund while providing regulated retail livelihoods across Kerala.",
    q2: "How often are the draws conducted and at what time?",
    a2: "Weekly draws are conducted daily, Monday through Sunday, at Gorky Bhavan, near Bakery Junction, Thiruvananthapuram, starting at 3:00 PM IST, with the official Directorate result sheet published around 4:00 PM IST. Six seasonal Bumper draws are conducted at 2:00 PM IST on notified festival dates.",
    q3: "Which weekly Kerala lotteries are active in 2026?",
    a3: "Kerala operates seven daily ₹50 weekly schemes: Bhagyathara (Monday), Sthree Sakthi (Tuesday), Dhanalekshmi (Wednesday), Karunya Plus (Thursday), Suvarna Keralam (Friday), Karunya (Saturday), and Samrudhi (Sunday). Every active weekly scheme features a ₹1,00,00,000 (₹1 Crore) 1st prize.",
    q4: "Is it legal to buy Kerala Lottery tickets online or via WhatsApp?",
    a4: "No. Computerized and online lottery ticket sales are strictly prohibited in Kerala under Government notification S.R.O. No. 34/2005 and the Kerala Paper Lotteries (Regulation) Rules, 2005. Under Section 7(3) of the Lotteries (Regulation) Act, 1998, unauthorized sale or purchase of lottery tickets is a cognizable, non-bailable offence punishable by up to two years of rigorous imprisonment, a fine, or both. Valid tickets exist solely as physical paper tickets bought from registered agents inside Kerala.",
    q5: "What is the minimum age to buy a ticket or claim a prize?",
    a5: "You must be 18 years of age or older to purchase Kerala State Lottery tickets or to legally claim any winning prize money.",
    q6: "What are the tax deductions and agent commissions on lottery prizes?",
    a6: "For prizes above ₹10,000, a mandatory 10% agent commission is deducted first and paid to the selling agent. From the remaining taxable winnings, a flat 30% Tax Deducted at Source (TDS) is withheld under Section 194B and Section 115BB of the Income Tax Act, 1961, with no basic exemption or Chapter VI-A deductions allowed. Applicable income-tax surcharge (capped at 25% under the New Tax Regime u/s 115BAC vs. up to 37% under the Old Regime) and 4% Health and Education Cess are settled during annual Income Tax Return filing.",
    q7: "How long is the statutory prize claim window?",
    a7: "Under the Kerala Paper Lotteries (Regulation) Rules, 2005, as amended in December 2024, original winning tickets must be surrendered within 90 days of the draw date. A late claim of ₹1 lakh or more made within a further 60 days may still be paid at the Government's discretion.",
    q8: "Where do I claim my winning ticket based on the prize amount?",
    a8: "Prizes up to ₹5,000 (4th through 9th tiers and consolation prizes) can be claimed directly in cash from any authorized lottery shop or agent in Kerala. Prizes from ₹5,001 to ₹1,00,000 must be submitted with KYC documents at a District Lottery Office. Prizes above ₹1,00,000 must be surrendered at the Directorate of State Lotteries, Vikas Bhavan, Thiruvananthapuram, or routed through a nationalized, scheduled, state, or district co-operative bank.",
    q9: "What documents are required to claim a prize above ₹5,000?",
    a9: "You need the undamaged original winning ticket (signed with your full name and address on the reverse), self-attested copies of your PAN Card and Aadhaar Card (or valid government photo ID), two passport-size photographs attested by a Gazetted Officer or Notary, a cancelled cheque or bank passbook front page for NEFT/RTGS transfer, and the official claim application bearing a ₹1 revenue stamp.",
    q10: "How do 1st–3rd prize series matches differ from 4th–9th prize four-digit matches?",
    a10: "Top-tier prizes (1st, 2nd, and 3rd) require an exact match of both the two-letter series prefix and all six digits printed on your ticket. If your six-digit number matches the 1st Prize in a different series of the same draw, you win the ₹5,000 Consolation Prize. Lower tiers (4th through 9th) match only the last four digits across all series.",
    q11: "What happens if my winning ticket is torn, soiled, or lost?",
    a11: "Photocopies, scans, or mobile photos of a ticket have zero legal validity. If a physical ticket is torn or damaged, the security imprint and barcode must remain intact for forensic inspection by the Directorate before payout approval. Lost tickets cannot be claimed.",
    q12: "Can residents of other Indian states or NRIs claim a Kerala lottery prize?",
    a12: "Yes, provided the physical paper ticket was legally purchased in person within Kerala and is surrendered in original within the 90-day deadline with valid PAN, passport/ID, and Indian bank account details (or NRO/bank routing as permitted by RBI and Income Tax rules).",
    q13: "Is Kerala Lottery Results Today affiliated with the Government of Kerala?",
    a13: "No. Kerala Lottery Results Today (keralalotteryresultstoday.in) is an independent public-information portal operated from Idukki, Kerala. We are not affiliated with the Directorate of Kerala State Lotteries or the Government of Kerala, we do not sell tickets, and we do not predict numbers. Always confirm winning numbers in the official Kerala Government Gazette at statelottery.kerala.gov.in.",
    q14: "Does the barcode scanner upload my ticket photo to any server?",
    a14: "No. The smart barcode scanner decodes the printed ticket serial number locally in your browser and compares the digits against published draw records without uploading ticket images to external servers.",
    q15: "How do I avoid fake lottery claim scams?",
    a15: "Never pay any individual or intermediary 'processing fees', 'release charges', or 'advance tax deposits' to claim a prize. Statutory agent commission (10%) and TDS (30%) are deducted automatically by the disbursing authority before crediting your bank account via NEFT/RTGS.",
  },
});
