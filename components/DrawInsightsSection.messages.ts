/**
 * Editorial text of DrawInsightsSection in every site language. SERVER ONLY: import it from
 * server components only (it holds all languages). Kept out of the global `widgets` namespace so
 * this long prose is not shipped to every page's client bundle.
 *
 * Syntax: {placeholders} as in lib/i18n messages, plus <b>…</b> for bold runs.
 * Statute names (Section 194B, S.R.O. No. 34/2005), TDS, KYC, PAN, Aadhaar, NEFT/RTGS stay in English.
 */
import { defineMessages } from "@/lib/i18n/define";

export const DRAW_INSIGHTS_MESSAGES = defineMessages({
  en: {
    heading0: "Financial Breakdown and Post-Tax Payout Analysis for {draw} — {date}",
    heading1: "Regional Result Dispatch and Claim Office Routing for {draw} — {date}",
    heading2: "Gazette Verification Protocol and Winner Safety Briefing: {draw} — {date}",
    heading3: "Prize-Tier Distribution and Draw Archive Context: {draw} — {date}",

    introT0: "The Directorate of Kerala State Lotteries concluded the <b>{draw}</b> draw on <b>{date}</b> at Gorky Bhavan, Thiruvananthapuram.",
    introT1: "Ticket holders reviewing the <b>{date}</b> edition of <b>{draw}</b> saw the headline prize decided at Gorky Bhavan, Thiruvananthapuram.",
    introT2: "Official draw proceedings for <b>{draw}</b> took place on <b>{date}</b> under independent judging supervision at Gorky Bhavan, Thiruvananthapuram, followed by the afternoon announcement and the official Directorate result sheet.",
    introT3: "The <b>{draw}</b> draw on <b>{date}</b> published <b>{count}</b> winning entries across {categories} prize categories.",
    winnerAmount: "The top prize of {amount} went to ticket number <b>{ticket}</b>.",
    winner: "The top prize went to ticket number <b>{ticket}</b>.",
    schedulePublished: "The complete winning number schedule has been published.",
    soldWhere: "Counter records indicate the winning paper ticket was sold {where}.",
    whereIn: "in {location}",
    whereThrough: "through {agent}",
    whereAgency: "through {agent} (agency no. {agencyNo})",
    totalEntries: "Across all prize categories, the draw recorded <b>{count}</b> winning number entries.",
    secondPrize: "The second prize was {amount}.",
    thirdPrize: "The third prize was {amount}.",
    consolationCount: "{count} consolation-series numbers were also listed.",
    seriesJackpot: "The {series} series took the jackpot, and the same six-digit number in the other series qualifies for consolation prizes.",

    tax1: "Because headline lottery figures often confuse first-time winners, it helps to understand the statutory deductions before the bank pays out.",
    tax2: "Under Kerala State Lotteries prize rules, a mandatory <b>10% agent prize commission ({commission})</b> is deducted from the gross jackpot and paid to the selling agent, leaving <b>{taxable}</b> as the net taxable winning amount.",
    tax3: "Next, <b>Section 194B of the Income Tax Act, 1961</b> requires a flat <b>30% Tax Deducted at Source (TDS)</b> of <b>{tds}</b> on winnings above ₹10,000, with no basic exemption slab or Chapter VI-A deductions allowed under <b>Section 115BB</b>.",
    tax4: "After the applicable New Tax Regime surcharge ({surcharge}) and the 4% Health and Education Cess ({cess}) at Income Tax Return filing, the estimated net take-home payout is about <b>{net}</b>.",
    claimT0: "All prize claims for the {date} draw must be submitted in person or through an authorised bank on or before <b>{deadline}</b>, within the 90-day surrender period. Keep the paper ticket undamaged, sign the back with your full name and address, and check your serial number against the printed Kerala Government Gazette before filing the claim.",

    whereT1: "Where you surrender a winning {draw} ticket depends on your prize tier under the <b>Kerala Paper Lotteries (Regulation) Rules, 2005</b>. Prizes up to <b>₹5,000</b> (4th to 9th tiers and consolation prizes) can be encashed at any registered lottery shop or authorised agent in Kerala by handing over the intact original ticket. Winners of prizes between <b>₹5,001 and ₹1,00,000</b> must submit the signed original ticket and KYC documents at a <b>District Lottery Office</b> in Kerala.",
    highT1: "For prizes above <b>₹1,00,000</b>, the original ticket must be surrendered at the <b>Directorate of State Lotteries, Vikas Bhavan, Thiruvananthapuram</b>, or sent through a nationalised, scheduled or co-operative bank with an official forwarding letter.",
    payoutT1: "High-tier prizes are paid by NEFT/RTGS after the 10% agent share and 30% TDS under Section 194B.",
    payoutT1Amounts: "High-tier prizes are paid by NEFT/RTGS after the 10% agent share ({commission}) and 30% TDS under Section 194B ({tds}).",
    deadlineT1: "The 90-day surrender deadline ends on <b>{deadline}</b>. Bring self-attested PAN and Aadhaar copies, two passport photos attested by a Gazetted Officer, a cancelled cheque, and a claim receipt with a ₹1 revenue stamp.",

    scamT2: "After every high-value draw, fraudsters target ticket holders through WhatsApp messages, fake claim portals and calls demanding “processing fees” or “advance tax deposits”. Follow four safety rules.",
    rule1: "First, <b>never pay anyone to release a prize</b>: the Kerala State Lotteries Department deducts the 10% agent commission and 30% TDS under Section 194B itself before crediting your bank account.",
    rule1Amounts: "First, <b>never pay anyone to release a prize</b>: the Kerala State Lotteries Department deducts the 10% agent commission ({commission}) and 30% TDS under Section 194B ({tds}) itself before crediting your bank account.",
    rule2: "Second, never courier your ticket or share barcode photos with strangers; photocopies and screenshots have no legal value.",
    rule3: "Third, write your full name, address and signature on the back of the original paper ticket straight away to establish ownership, before visiting a District Lottery Office or Vikas Bhavan on or before <b>{deadline}</b>.",
    rule4: "Fourth, buying Kerala lottery tickets online or through WhatsApp groups is prohibited under Kerala Government notification S.R.O. No. 34/2005 and punishable under <b>Section 7(3) of the Lotteries (Regulation) Act, 1998</b>.",

    endingsT3: "Lower prize tiers (4th to 9th) are matched only by the last four digits of a paper ticket, so each published four-digit number pays out across every matching series sold in Kerala.",
    digitsT3: "Across the {outOf} four-digit winning numbers in this draw, the most frequent last digit was <b>{digit}</b> ({count} times), with {low} numbers starting with 0–4 and {high} starting with 5–9.",
    prevDraw: "The previous {lottery} draw was on {link}.",
    prevWinner: "Its 1st prize went to {ticket}.",
    prevWinnerAt: "Its 1st prize went to {ticket} ({location}).",
    repeatOne: "1 four-digit ending ({list}) appeared in both draws.",
    repeatMany: "{count} four-digit endings ({list}) appeared in both draws.",
    noRepeat: "No four-digit ending repeated across both draws.",
    chance: "Every state draw is an independent mechanical event decided purely by chance. Digit patterns are historical observations only and never predict future results.",
    claimT3: "Winners must verify their numbers against the official Kerala Government Gazette and surrender the original ticket within 90 days (on or before <b>{deadline}</b>). Prizes above ₹10,000 are subject to the 10% agent commission and 30% TDS under Section 194B / 115BB of the Income Tax Act, 1961.",

    tableCaption: "Prize tier breakdown for {draw}",
    colCount: "Winning numbers listed",
    taxTitle: "Section 194B / 115BB Statutory Tax & Net Payout Estimate (1st Prize)",
    taxGross: "Gross 1st Prize Jackpot",
    taxCommission: "Less: 10% Agent Commission",
    taxTaxable: "Net Taxable Winnings (u/s 115BB)",
    taxTds: "Less: 30% Base TDS (u/s 194B)",
    taxSurcharge: "Less: Income Tax Surcharge (New Regime)",
    taxCess: "Less: 4% Health & Education Cess",
    taxNet: "Estimated Net Take-Home Payout",

    guidesTitle: "Winner Next-Steps Guide",
    gKarunyaTitle: "How Karunya funds public healthcare",
    gKarunyaSub: "Civic welfare & benevolent fund overview",
    gTaxTitle: "Section 194B TDS, surcharge & cess explained",
    gTaxSub: "Exact payout deductions for ₹1 Lakh+ wins",
    gTaxHighSub: "Net take-home math for 1st–3rd prize winners",
    gAgeTitle: "18+ eligibility & statutory rules in Kerala",
    gAgeSub: "Legal participation & claim compliance",
    gAgentTitle: "How the 10% agent commission works",
    gAgentSub: "Mandatory agent share before bank payout",
    gBankTitle: "Bank claim procedure for ₹1 Lakh+ prizes",
    gBankSub: "NEFT/RTGS surrender via nationalized banks",
    gFakeTitle: "Verify ticket authenticity (10 checks)",
    gFakeSub: "Security marks, barcode & paper checks",
    gKycTitle: "District Office KYC checklist",
    gKycSub: "PAN, Aadhaar, attested photos & ₹1 stamp",
    gOnlineTitle: "Why online & WhatsApp tickets are invalid",
    gOnlineSub: "Section 7(3) of the Lotteries (Regulation) Act",

    verify: "Before claiming, verify your ticket against the official result published by the Kerala State Lotteries Department at {site}. Prizes must be claimed within 90 days ({deadline}) — see our {claim}.",
    claimLink: "prize claim & TDS calculator",
  },
});

export type DrawInsightsKey = keyof (typeof DRAW_INSIGHTS_MESSAGES)["en"];
