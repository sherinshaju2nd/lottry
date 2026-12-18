import type { Locale } from "@/lib/i18n/config";

/**
 * Body text of the "kerala-lottery-agent-commission-on-winning-tickets" guide (components/blog/AgentCommissionGuideContent.tsx).
 * Rich tags: <b>…</b> bold; links <tax>, <claim>, <docs>, <online>, <fake>, <age>, <impact> (guides) and <home> (results page).
 */
const en = {
  lead: "Kerala State Lotteries reach buyers through a network of authorised agents and local retail sellers in towns, cities and villages. Many people ask how these agents earn, and whether they get extra money when a customer wins. This guide explains the Kerala lottery agent commission on ticket sales and on winning tickets.",
  quickAnswer: {
    title: "Quick Answer: How Do Kerala Lottery Agents Earn?",
    text: "Agents earn mainly from <b>commission on ticket sales</b>. When a ticket they sold wins an eligible prize, they may also receive a <b>selling-agent prize commission</b>, widely reported as 10% of the prize for major and bumper prizes. It is deducted from the prize before the winner is paid, and the exact amount depends on the rules in force.",
  },
  whoAre: {
    title: "1. Who Are Kerala Lottery Retail Agents?",
    intro:
      "Retail agents are individuals or businesses authorised to sell lottery tickets through the prescribed distribution system. They get tickets through approved channels and sell them at the printed price. You will find them in:",
    locations: [
      "Local shops and commercial areas.",
      "Bus stations and transport hubs.",
      "Marketplaces.",
      "Residential neighbourhoods.",
      "Town centres and busy public areas.",
    ],
    closing: "Their main job is to make tickets available to customers while following the lottery rules.",
  },
  salesCommission: {
    title: "2. How Do Local Lottery Agents Earn Their Commission?",
    paragraphs: [
      "The main income for a retail agent is commission on ticket sales. Agents do not charge customers a separate service fee. They earn a commission on the tickets sold through their authorised distribution arrangement.",
      "The rate is set by government rules. What an agent earns depends on the number and value of tickets sold, the lottery category and the prescribed rate. Steady sales are what keep an agent's income stable.",
    ],
  },
  winningCommission: {
    title: "3. Do Agents Earn Commission When Customers Win?",
    intro:
      "Yes, in many cases. Depending on the rules and prize category, the agent who sold a winning ticket may be eligible for a selling-agent commission. An agent can therefore earn twice: the regular sales commission, and an extra commission on an eligible winning ticket.",
    deduction:
      "For winners, the agent's share is deducted from the prize before <tax>tax (30% TDS) on lottery winnings</tax> is applied. That is why the amount credited is well below the prize in the result.",
  },
  howItWorks: {
    title: "4. How Does the Winning Ticket Commission Work?",
    intro: "When a ticket sold by an authorised agent wins, the process usually runs in five stages:",
    steps: [
      { title: "Ticket sale", desc: "The authorised agent sells the original printed lottery ticket to a customer." },
      { title: "Customer checks the result", desc: "The customer matches the ticket against the declared Kerala lottery result." },
      {
        title: "Winning ticket is identified",
        desc: "If the ticket wins, the ticket details and the selling agent's information (agency seal on the reverse) are examined during the claim.",
      },
      { title: "Prize claim verification", desc: "The Lottery Department verifies the original ticket and the claim documents." },
      {
        title: "Applicable commission is processed",
        desc: "If the selling agent is eligible under the rules, the commission is processed through the prescribed procedure.",
      },
    ],
    warning: "The commission is not a fixed amount for every winning ticket. It depends on the lottery regulations and the prize category.",
  },
  whyAgent: {
    title: "5. Why Is the Selling Agent Important When a Ticket Wins?",
    intro: "When a ticket wins, the agent can help the customer with:",
    help: [
      "Identifying the lottery name and draw number.",
      "Checking the ticket number and series.",
      "Understanding the basic prize-claim process.",
      "Explaining why the original ticket must be kept safe.",
      "Directing winners to the correct claim procedure.",
    ],
    closing:
      "The agent does not approve or guarantee prize payments. Verification and payment are handled by the Lottery Department. Winners should follow the <claim>official Kerala lottery prize claim procedure</claim> and prepare the <docs>documents required to claim the prize</docs>.",
  },
  income: {
    title: "6. How Ticket Sales Affect an Agent's Income",
    intro: "Agent income varies with sales, location, demand and the lotteries available:",
    factors: [
      { title: "Tickets sold", text: "Higher sales volume increases the commission earned through ticket distribution." },
      { title: "Customer demand", text: "Popular draws, especially bumper lotteries, attract more buyers." },
      { title: "Location", text: "Stalls in busy areas get more footfall than shops in small villages." },
      { title: "Lottery availability", text: "The mix of daily and bumper lotteries on offer shapes what customers buy." },
      { title: "Winning-ticket commission", text: "Eligible winning tickets can add a selling-agent commission under the rules." },
    ],
    closing: "Agents should keep accurate sales records and follow the applicable financial and distribution requirements.",
  },
  prizeCategories: {
    title: "7. Do Agents Receive Commission for Every Prize Category?",
    intro: "Not necessarily. Commission can differ by lottery, prize category and regulation. The official rules decide:",
    rules: [
      "Whether a commission is payable.",
      "The eligible prize category.",
      "The applicable rate or amount.",
      "The procedure for processing the commission.",
      "Any documentation or verification required.",
    ],
    closing: "Agents should refer to the latest official instructions for their exact entitlement.",
  },
  support: {
    title: "8. How Customers Can Support Authorised Local Lottery Agents",
    intro:
      "Buying from authorised agents keeps the regulated paper-ticket system working and lowers the risk of counterfeit tickets. Customers should:",
    tips: [
      "Buy original printed tickets from authorised sellers.",
      "Check the lottery name, draw number and ticket number.",
      "Keep the original ticket safe and unaltered.",
      "Avoid online or WhatsApp ticket offers.",
      "Check the declared result carefully.",
      "Follow the official prize-claim process if you win.",
    ],
    closing:
      "Online sale of Kerala lottery tickets is not permitted. See <online>why online Kerala lottery ticket sales are illegal</online> and <fake>how to spot fake Kerala lottery tickets</fake>. Checking results on <home>Kerala Lottery Results Today</home> is free, but you still need the original ticket from an authorised seller to claim a prize.",
  },
  responsibilities: {
    title: "9. Responsibilities of Local Lottery Retail Agents",
    items: [
      "Selling tickets only through authorised channels.",
      "Charging the printed ticket price.",
      "Maintaining proper sales records.",
      "Protecting tickets from loss or damage.",
      "Giving customers the original ticket.",
      "Never making misleading winning promises.",
      "Following official instructions and regulations.",
    ],
    closing:
      "Agents must also meet the eligibility rules, including the <age>18-year age requirement for lottery agents</age>. Responsible agents keep customer trust and help the distribution network run properly.",
  },
  conclusion: {
    title: "Conclusion",
    summary:
      "Kerala lottery agents earn mainly through commission on authorised ticket sales, with an extra selling-agent commission on eligible winning tickets. The amount varies with sales, lottery category, winning tickets and the rules in force.",
    impact: "The same network also supports thousands of livelihoods. Read more on the <impact>social impact of Kerala lotteries</impact>.",
  },
};

export type AgentCommissionCopy = typeof en;

export const AGENT_COMMISSION_COPY: Record<Locale, AgentCommissionCopy> = { en };
