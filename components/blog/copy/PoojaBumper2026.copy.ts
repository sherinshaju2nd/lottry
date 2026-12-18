/**
 * Body text of "pooja-bumper-lottery-2026" (SERVER ONLY).
 * Placeholders: {date} (draw date, localized), {time} (draw time), {weekday}.
 * Rich tags: <b>, <draw>, <drawAmber>, <history>, <home>, <search>, <tax>, <claim>, <official>
 * (links set in PoojaBumper2026GuideContent). Prize tier names come from the common namespace.
 */
import type { Locale } from "@/lib/i18n/config";

const en = {
  dateFallback: "the date announced by the Kerala State Lotteries Department",
  tba: "TBA",
  dateWithWeekday: "{weekday}, {date}",
  intro1:
    "The Kerala State Lottery Department conducts several bumper lottery draws every year, offering participants an opportunity to win substantial cash prizes. Among these draws, the <b>Pooja Bumper Lottery</b> attracts considerable attention from lottery enthusiasts across Kerala. It is associated with the festive season and features an attractive prize structure with multiple winning categories.",
  intro2:
    "If you are planning to purchase a ticket or want to understand the draw process, this guide covers the important details. From ticket prices and prize information to result checking and claiming procedures, here is everything you should know about the Pooja Bumper Lottery. The next draw result will be published live on our <draw>Pooja Bumper result {date}</draw> page.",
  quickTitle: "Quick Answer: Pooja Bumper 2026 at a Glance",
  quickAnswer:
    "<b>Kerala Pooja Bumper 2026 (BR-112) offers a ₹12 crore first prize. The ticket costs ₹300, tickets are sold in five series (JA, JB, JC, JD, JE), and the draw is on {date} at {time} IST.</b> Total prize money is ₹39,11,20,000.",
  facts: {
    lottery: "Lottery",
    drawDate: "Draw Date",
    drawTime: "Draw Time",
    firstPrize: "First Prize",
    ticketPrice: "Ticket Price",
    series: "Series",
    totalPrize: "Total Prize Money",
  },
  lotteryName: "Kerala Pooja Bumper 2026 (BR-112)",
  timeIst: "{time} IST",
  cta: {
    title: "Pooja Bumper BR-112 Result — {date}",
    upcoming: "Live winning numbers from {time} IST, full prize chart and Result PDF.",
    past: "Winning numbers, full prize chart and Result PDF.",
    live: "View Live Result",
    view: "View Result",
  },
  whatTitle: "What Is Kerala Pooja Bumper Lottery?",
  what1:
    "The Kerala Pooja Bumper is a special seasonal lottery organised by the Kerala State Lotteries Department. It is one of the popular bumper draws in the state, attracting participants because of its large first prize and additional prize categories.",
  what2:
    "Unlike regular weekly lotteries, bumper lotteries generally offer higher prize amounts and a different prize distribution structure. The department announces the official notification, ticket details, draw schedule and prize structure before the draw.",
  what3:
    "The Pooja Bumper Lottery is particularly popular during the festive period, when many people look forward to the announcement of winning numbers. You can see previous draws and history on the <history>Pooja Bumper lottery results</history> page.",
  pricesTitle: "Kerala Pooja Bumper Lottery 2026 Ticket Price and Complete Prize Details",
  prices1:
    "The Kerala Pooja Bumper Lottery 2026 (BR-112) offers an attractive prize structure with a first prize of <b>₹12 crore</b>. The ticket price is <b>₹300</b>, and tickets are issued in five series: JA, JB, JC, JD and JE. The department has announced a total of <b>₹39,11,20,000</b> as prize money across different winning categories.",
  prices2: "Here is the complete prize distribution for the 2026 draw:",
  tableCaption: "Kerala Pooja Bumper BR-112 (2026) prize structure — total ₹39,11,20,000",
  tableHeads: ["Prize Category", "Prize Amount", "Number of Winners"],
  prices3:
    "The first prize of ₹12 crore is the biggest attraction of this bumper draw. The second prize offers ₹50 lakh each to 10 winners, while the third prize provides ₹5 lakh each to another 10 winners. Additional prizes of ₹3 lakh, ₹2 lakh and ₹1 lakh are also available.",
  prices4:
    "The lower prize categories provide further opportunities for ticket holders to receive ₹5,000, ₹1,000, ₹500 or ₹300, depending on their ticket numbers and the official result.",
  prices5:
    "The total announced prize amount is ₹39 crore 11 lakh 20 thousand. Participants should check the official Kerala State Lotteries notification for the complete prize conditions and verify their ticket numbers after the draw.",
  checkTitle: "How to Check Pooja Bumper Lottery Results Online",
  check1:
    "Checking the winning numbers is simple when you use reliable sources. After the official draw, participants can verify their ticket numbers against the published result list. Follow these steps:",
  checkSteps: [
    "Visit the official Kerala State Lotteries website or our Pooja Bumper {date} result page.",
    "Find the Pooja Bumper result section.",
    "Select the relevant 2026 draw.",
    "Open the official result PDF.",
    "Check your ticket number and series carefully.",
    "Verify the prize category before proceeding with a claim.",
  ],
  check2:
    "You can also visit <home>Kerala Lottery Results Today</home> to find lottery-related updates and information in one place, or use our <search>Kerala lottery ticket checker</search> to search your number.",
  check3:
    "People searching for <b>Pooja Bumper Lottery Result Today</b> should always compare the published numbers with the official result notification. Check the complete ticket number, series and other printed details rather than relying only on a partial number.",
  drawTitle: "Pooja Bumper Lottery 2026: Draw Date, Time and Prize Structure",
  drawBox: "Pooja Bumper 2026 draw: {date} at {time} IST",
  drawBoxNote:
    "Watch the <drawAmber>Pooja Bumper BR-112 live result</drawAmber> — the first prize number is updated within minutes of the draw.",
  draw1:
    "The draw date and time are announced by the Kerala State Lotteries Department. Participants should check the official notification for the confirmed schedule of the 2026 draw.",
  draw2:
    "The draw follows an organised process conducted under the department's supervision. Once the draw is completed, the winning numbers are published through official channels.",
  draw3:
    "The prize structure determines how the available prize money is distributed among different winning categories. The first prize receives the highest amount, while the remaining prizes are allocated according to the announced scheme.",
  draw4: "Keep the official notification available so you can confirm the correct draw date, time and prize details.",
  buyTitle: "How to Buy Kerala Pooja Bumper Lottery Tickets",
  buy1: "Purchasing a Kerala bumper lottery ticket should be done through authorised lottery agents or approved sales channels. Here are some important points to remember:",
  buyList: [
    "Purchase tickets only from authorised Kerala lottery sellers.",
    "Check that the ticket is genuine and clearly printed.",
    "Verify the ticket number and series.",
    "Keep the original ticket in a safe place.",
    "Avoid damaged, altered or suspicious tickets.",
    "Do not share unnecessary ticket details with strangers.",
  ],
  buy2: "The Pooja Bumper Lottery ticket should be purchased according to the official rules and regulations. Always check the ticket price and availability before making a purchase.",
  taxTitle: "Pooja Bumper Lottery First Prize: Prize Money and Tax Details",
  tax1: "The first prize is one of the biggest attractions of a bumper lottery. However, the actual amount received by a winner may differ from the advertised prize because applicable taxes and deductions must be considered.",
  tax2: "Lottery winnings in India are generally subject to tax under <b>Section 115BB of the Income Tax Act, 1961</b>. The applicable tax rate is generally 30%, along with applicable surcharge and cess. Tax deduction at source may also apply. Winners should consider the following:",
  taxList: [
    "The announced prize amount is not necessarily the final take-home amount.",
    "Applicable taxes and deductions must be considered.",
    "Keep the original winning ticket.",
    "Maintain the required identity and banking documents.",
    "Consult a tax professional for individual tax guidance.",
  ],
  tax3: "Understanding these requirements can help winners prepare for the prize claim process. See our guide to <tax>Kerala lottery tax and TDS on winnings</tax> for take-home examples.",
  claimTitle: "How to Claim Pooja Bumper Lottery Prize Money",
  claim1:
    "Winning a prize is exciting, but claiming it requires following the official procedures. The process may vary depending on the prize amount and applicable department guidelines. Generally, winners need to:",
  claimSteps: [
    "Sign the original winning ticket as required.",
    "Complete the official prize claim application.",
    "Attach the required identity and address documents.",
    "Provide the original ticket and supporting documents.",
    "Submit the claim to the designated lottery office or authorised bank, depending on the prize category.",
    "Follow the department's verification instructions.",
  ],
  claim2:
    "Winners should submit their claims within the prescribed time limit. Check the latest official notification for the applicable deadline and submission requirements. For documents, offices and deadlines in detail, read our <claim>step-by-step Kerala lottery prize claim guide</claim>.",
  rulesTitle: "Kerala Pooja Bumper Lottery Rules and Regulations",
  rules1:
    "Every participant should understand the rules before purchasing a ticket. Kerala State Lotteries operates under established regulations to maintain transparency and ensure an organised lottery system. Some important rules include:",
  rulesList: [
    "Only valid and authorised lottery tickets are eligible for prizes.",
    "The original ticket is essential for claiming a winning amount.",
    "Prize claims must follow the prescribed procedures.",
    "Winners must provide valid supporting documents.",
    "Claims must be submitted within the permitted period.",
    "Duplicate, altered or invalid tickets may be rejected.",
  ],
  rules2: "Participants should read the official terms and conditions to understand their responsibilities.",
  officialTitle: "Where to Check the Official Pooja Bumper Lottery Results",
  official1:
    "The safest way to confirm winning numbers is through the official <official>Kerala State Lotteries Department website</official>. The department publishes the results after the draw, usually through downloadable result documents.",
  official2:
    "You can also follow <draw>Kerala Lottery Results Today — Pooja Bumper 2026 result</draw> for lottery information, result-related updates and useful guides.",
  warnTitle: "Verify before you celebrate",
  warnText:
    "When searching for Pooja Bumper Lottery Result Today, remember to verify the numbers against the official PDF. Unofficial websites and social media posts may contain incorrect or outdated information.",
  conclusionTitle: "Conclusion",
  conclusion1:
    "The Pooja Bumper draw is an important part of Kerala's seasonal lottery calendar. Understanding the ticket price, prize structure, draw schedule, result-checking methods and claim procedures helps participants make informed decisions.",
  conclusion2:
    "Always purchase tickets through authorised sellers and verify winning numbers using official sources. For more lottery information, result updates and helpful guides, visit <home>Kerala Lottery Results Today</home>. Remember that lotteries involve financial risk, and purchasing a ticket does not guarantee a prize.",
  buttons: {
    drawResult: "Pooja Bumper {date} Result",
    all: "All Pooja Bumper Results",
    checkTicket: "Check Your Ticket Number",
  },
};

export type PoojaBumper2026Copy = typeof en;

export const POOJA_BUMPER_2026_COPY: Record<Locale, PoojaBumper2026Copy> = { en };
