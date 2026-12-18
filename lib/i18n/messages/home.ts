import { defineMessages } from "../define";

/**
 * Homepage (/): metadata and JSON-LD templates (lib/homeSeo.ts), the server-rendered
 * today summary (app/[lang]/page.tsx) and the info sections of app/[lang]/HomeLiveClient.tsx.
 * Prize tier names, "Live", "Result out", "Close" … come from `common`.
 */
export const home = defineMessages({
  en: {
    // Times ("3 PM", "2:55 PM") used inside the templates below.
    hourPm: "{hour} PM",
    timePm: "{time} PM",

    // <title> / meta description (lib/homeSeo.ts buildHomeSeoText). English is SEO-tuned: keep stable.
    metaTitleLive: "Kerala Lottery Result Today LIVE {date}: {name} {code} ({time})",
    metaTitleOut: "Kerala Lottery Result Today {date} OUT: {name} {code} – {ticket}",
    metaTitleNoDraw: "Kerala Lottery Result Today {date} | No Draw Today ({reason})",
    metaDescLive:
      "Kerala Lottery Result Today Live {date}: {name} {code} live updates from {liveFrom} – winning numbers, {jackpot} 1st prize and full winners list. Official PDF by 4 PM.",
    metaDescOutWeekly:
      "Kerala Lottery Result Today Live {date}: {name} {code} winning numbers out – jackpot {jackpot} won by {ticket}. Full winners list, ticket checker and PDF.",
    metaDescOutBumper:
      "Kerala Lottery Result Today Live {date}: {name} {code} winning numbers out – 1st prize {jackpot} {ticket}. Full winners list, ticket checker and PDF.",
    metaDescNoDraw:
      "Kerala Lottery notice for {longDate}: today's draw is {status} ({reason}). See the new draw date, yesterday's result, the weekly schedule and previous results.",
    metaDescFallback:
      "Kerala Lottery Result Today {date}: {name} LIVE from 3 PM. Winning numbers, prize list, ticket checker and Result PDF.",
    defaultPostponedReason: "Draw Postponed",
    bumperJackpot: "Bumper Jackpot",
    kwResultToday: "{name} Result Today",
    kwResultCode: "{name} {code} Result",

    // JSON-LD
    ldTierHeadline: "{name} {code} {prize}: {tickets}",
    ldTierCount: "{count} winning numbers",
    ldTierBody: "{prize} winning numbers for {name} {code} ({date}): {tickets}",
    ldEventName: "Kerala State Lottery {name} draw",
    ldHeadlineOut: "{name} {code} result {date}: 1st prize {ticket}",
    ldHeadlineLive: "{name} {code} draw {date} — live from {time}",
    ldFaqTimeQ: "What time is the Kerala Lottery {name} result today ({date})?",
    ldFaqTimeA:
      "The {name} draw starts at {time} IST at Gorky Bhavan, Thiruvananthapuram. Winning numbers appear here live, and the official Result PDF follows by about 4 PM.",
    ldFaqScheduleQ: "Which Kerala lottery is drawn on each day of the week?",
    ldFaqScheduleA: "{schedule}. All weekly draws are at 3 PM with a ₹1 Crore first prize.",
    ldFaqCheckQ: "How can I check my Kerala Lottery ticket number?",
    ldFaqCheckA:
      "Open {url} and enter your full ticket number or its last 4 digits to see every prize it matches. Always confirm a win against the official Kerala Gazette before claiming.",
    ldFaqClaimQ: "How long do I have to claim a Kerala Lottery prize?",
    ldFaqClaimA:
      "Winning tickets must be surrendered within 90 days of the draw (Kerala Paper Lotteries Rules as amended in 2024) at a District Lottery Office or the Directorate of State Lotteries, with ID proof.",

    // Server-rendered today summary (app/[lang]/page.tsx)
    summaryHeading: "Kerala Lottery Result Today Live Updates {date}: {name} {code}",
    summaryFirstPrize: "1st prize ({jackpot})",
    summaryNoDraw: "There is no Kerala lottery draw today, {date} ({reason}).",
    summaryOut:
      "Today's ({weekday}, {date}) {name} {code} live result is out: the 1st prize of {jackpot} went to ticket {ticket}. The full winners list is above and on the result page.",
    summaryLive:
      "Today's ({weekday}, {date}) Kerala lottery is {name} ({altName}). Live updates start at {liveFrom} and the draw is at {drawTime} IST at Gorky Bhavan, Thiruvananthapuram. Winning numbers and the full winners list appear here live as each prize is drawn; the official Result PDF follows by about 4 PM.",
    summaryDrawDetail: "{time}, Gorky Bhavan",
    summaryJackpotTerm: "Kerala jackpot result today",
    summaryJackpotDetail: "1st prize {jackpot}",
    summaryPdfTerm: "Result PDF",
    summaryPdfDetail: "By about {time}",
    summaryLiveUpdates: "Live prize updates",
    summaryPublished: "{count} of {total} published",
    summaryWaiting: "Waiting for the draw",
    summaryResultLink: "{name} result {date}",
    summaryCheckTicket: "Check your ticket number",
    summaryNoPredictions: "We only publish official results; we never predict or guess numbers.",
    yesterdayTitle: "Kerala lottery result yesterday",
    yesterdayFirstPrize: "1st prize",
    yesterdayFullList: "Kerala lottery result yesterday – full winners list",
    last7Title: "Kerala lottery results – last 7 days",
    srResult: "result",
    chartLink: "Kerala lottery result chart",

    // HomeLiveClient: ticket search form
    searchRequired: "Please enter a ticket number or last 4 digits",
    searchMinDigits: "Please enter at least 4 digits (e.g. 6429, 136429, or MJ 136429)",

    // HomeLiveClient: info section
    infoBadge: "Official 2026 Government Information & Schedule",
    infoTitle: "Live Kerala Lottery Result Today 2026: Daily Draw Chart",
    infoIntro:
      "Official live draw timings, daily prize charts, bumper schedules, and claim procedures directly from the Directorate of Kerala State Lotteries (केरल लॉटरी के नतीजे / கேரளா லாட்டரி குலுக்கல்).",
    factsTitle: "Kerala Lottery Quick Facts & Draw Standards",
    factsUpdated: "Updated for 2026 Cycle",
    factDrawLabel: "Today's Live Draw Time",
    factDrawValue: "Starts at 2:55 PM IST daily",
    factDrawDesc: "Live stream telecast commences from Gorky Bhavan.",
    factPdfValue: "Published at 4:00 PM IST",
    factPdfDesc: "Printable prize chart for every draw, available after results are published.",
    factVenueLabel: "Live Venue Location",
    factVenueValue: "Gorky Bhavan, Trivandrum",
    factVenueDesc: "Near Bakery Junction, Thiruvananthapuram, Kerala.",
    factAuthorityLabel: "Governing Authority",
    factAuthorityValue: "Directorate of State Lotteries",
    factAuthorityDesc: "Taxes Department, Government of Kerala.",
    factSchemesLabel: "Active Draw Schemes",
    factSchemesValue: "7 Weekly + 6 Seasonal Bumpers",
    factSchemesDesc: "Bhagyathara, Sthree-Sakthi, Dhanalekshmi & series.",
    factPriceLabel: "Ticket Price & Format",
    factPriceValue: "₹50 Physical Paper Ticket",
    factPriceDesc: "Online digital purchase is strictly unauthorized.",
    posterTitle: "Weekly Schedule & Results Infographic Poster",
    posterChip: "Official Chart",
    posterAlt: "Kerala State Lottery Weekly Draw Schedule and Results Chart - Monday to Sunday ({names})",
    welcome:
      "Welcome to {brand} (केरल लॉटरी के नतीजे / கேரளா லாட்டரி குலுக்கல்), your trusted platform for instant daily draw updates. All draws are conducted by authorized lottery officials live at Gorky Bhavan, Near Bakery Junction, Thiruvananthapuram.",
    streaming:
      "The live streaming commences at {liveTime}, and winning numbers are drawn live starting at 3:00 PM. Following the draw conclusion, the full official Kerala lottery result chart and Result PDF are available at {pdfTime}.",
    bookmarkTitle: "Independent Reference Portal",
    bookmarkText: "Save and bookmark {url} for daily live prize updates, yesterday's draw archives, and instant ticket barcode scanning.",
    weeklyTitle: "Kerala Lottery Weekly Draw Schedule & Prizes",
    weeklySubtitle: "The Kerala State Lottery Department runs seven regular weekly lotteries across Monday to Sunday.",
    weeklyChip: "1st Prize: ₹1 Crore Guaranteed",
    rosterLabel: "2026 Active Roster Note:",
    rosterText: "The active weekly schedule features {list}.",
    prizeTitle: "Understanding the Ticket Prize & Consolation Structure",
    prizeIntro: "Kerala State Lotteries are authentic paper tickets containing a {series} followed by a {digits} (e.g., {example}).",
    prizeSeries: "2-letter Alphabetical Series Code",
    prizeDigits: "6-digit number",
    firstTitle: "1st Prize (Jackpot Winning Match)",
    firstSub: "Exact Series + 6-Digit Number",
    firstDesc:
      "Awarded exclusively to the single ticket that matches both the exact alphabetical series letter code and the 6-digit number drawn by the machine.",
    example: "Example: {ticket}",
    consTitle: "Consolation Prize (₹5,000 Each)",
    consSub: "Matching 6 Digits in Remaining Series",
    consDesc:
      "Awarded to all ticket holders possessing the exact same 6-digit number across all non-jackpot printed series letters of that draw.",
    consOtherSeries: "[Other Series]",
    consPayout: "₹5,000 Payout",
    bumperTitle: "Kerala State Bumper Lotteries Seasonal Calendar",
    bumperSubtitle: "Massive festive bumper draws held throughout the year with jackpots ranging up to ₹30 Crore.",
    bumperDrawOn: "Draw: {date}",
    bumperMonthDraw: "{month} Draw",
    bumperAnnual: "Annual",
    bumperViewDraw: "View {date} Draw",
    bumperViewDetails: "View Bumper Details",
    fraudTitle: "Government Consumer Protection & Anti-Fraud Advisory",
    fraudOnlineTitle: "No Online Sales",
    fraudOnlineText:
      "The Government of Kerala strictly prohibits digital/online sales of lottery tickets. Physical paper tickets are the only valid legal format.",
    fraudAppsTitle: "Beware of Fake Apps & Schemes",
    fraudAppsText:
      "Websites or unauthorized portals claiming digital purchases or unofficial “Dear Lottery” predictions are financial frauds.",
    fraudAgentsTitle: "Purchase From Registered Agents",
    fraudAgentsText:
      "Always buy your genuine paper tickets directly from authorized offline retailers across Kerala at the standard ₹50 price.",
    claimTitle: "How to Claim Your Prize Money",
    claimIntro: "Prize claims must be officially filed within {days} from the draw date. Sign the back of your ticket immediately upon winning.",
    claimDays: "90 days",
    claimTier1: "Tier 1: Up to ₹5,000",
    claimTier1Desc: "Claimable instantly directly at any authorized retail lottery shop across Kerala upon ticket handover.",
    claimTier1Badge: "Instant Cash Payout",
    claimTier2: "Tier 2: ₹5,001 – ₹1,00,000",
    claimTier2Desc: "Must be submitted at any District Lottery Office across Kerala with original identity proofs.",
    claimTier2Badge: "District Office Verification",
    claimTier3: "Tier 3: Above ₹1,00,000",
    claimTier3Desc: "Must be presented at the Directorate of Kerala State Lotteries at Vikas Bhavan, Thiruvananthapuram.",
    claimTier3Badge: "Direct Bank Transfer",
    tdsTitle: "Mandatory Tax Deduction at Source (TDS):",
    tdsText:
      "All prize payouts exceeding ₹10,000 attract a mandatory flat {tds} under Indian Income Tax Act regulations. A valid PAN card and active bank account are mandatory for payouts.",
    tdsRate: "30% TDS",
    docsTitle: "Mandatory Documents Checklist for Claim Verification:",
    doc1: "Original winning ticket signed on the back with your contact details",
    doc2: "Kerala State Lottery official claim application form with passport photographs",
    doc3: "Government Photo ID Proof (Aadhaar Card, PAN Card, Passport, or Voter ID)",
    doc4: "Bank Account passbook / cancelled cheque for direct RTGS/NEFT electronic transfer",
    aboutTitle: "About the Kerala State Lottery (History & Social Welfare)",
    aboutText:
      "Established over 54 years ago in 1967 under the vision of then Finance Minister {person}, the Kerala State Lottery was the very first government-operated lottery system in India. The initiative directly funds state welfare schemes, healthcare subsidies (Karunya Benevolent Fund), government hospitals, and employment for thousands of differently-abled retail agents.",
    aboutPerson: "P.K. Kunju Sahib",
    faqTitle: "Frequently Asked Questions (Kerala Lottery Queries)",
    faq1Q: "What is Kerala Lottery?",
    faq1A:
      "The Kerala State Lottery is India's first government-run paper lottery scheme established in 1967 by the Directorate of Kerala State Lotteries. It operates 7 regular weekly draws and 6 seasonal bumper lotteries with revenue funding state welfare, hospitals, and public health schemes.",
    faq2Q: "How to Get Kerala Lottery Ticket & Can You Buy Online?",
    faq2A:
      "Kerala lottery tickets can only be purchased in person as physical paper tickets from government-authorized offline lottery agents across Kerala. The Government of Kerala strictly does NOT sell lottery tickets online, and digital online purchase portals are unauthorized.",
    faq3Q: "What is the Price of Kerala Lottery Ticket?",
    faq3A:
      "The official ticket price for all 7 standard weekly lotteries (Bhagyathara, Sthree-Sakthi, Dhanalekshmi, Karunya Plus, Suvarna Keralam, Karunya, and Samrudhi) is ₹50 per paper ticket. Seasonal bumper lottery tickets range from ₹250 to ₹500 depending on the bumper edition.",
    faq4Q: "How to See Kerala Lottery Result Today?",
    faq4A:
      "You can see today's Kerala lottery result live right here on Kerala Lottery Results Today ({url}). Live drawing starts at 2:55 PM IST, and complete prize chart breakdown is updated by 4:00 PM IST. You can also use our instant Ticket Checker search tool at the top of the page.",
    faq5Q: "How to Download Kerala Lottery Result PDF?",
    faq5A:
      "To download the Result PDF, visit any lottery draw result page on our website and tap 'Download Result PDF'. Always verify winning numbers with the official Kerala Government Gazette before claiming. The PDF format includes all winning ticket numbers from 1st prize down to consolation and 9th prize.",

    // HomeLiveClient: ticket search dialog
    dialogTitle: "Search Results for {draw}: \"{query}\"",
    previousDraw: "Previous Draw",
    dialogFound: "🎉 CONGRATULATIONS! Matching winning ticket found in {draw} draw!",
    matchDrawLine: "{name} ({code}) on {date}",
    matchTicketLabel: "Matching Ticket Number:",
    viewBreakdown: "View Full Draw Breakdown →",
    noMatchTitle: "No Winning Match Found for {draw}",
    noMatchText: "Ticket \"{query}\" did not match any winning ticket for {draw}. Please double-check your ticket number.",
    drawFrom: "{name} ({code}) draw from {date}",
  },
});
