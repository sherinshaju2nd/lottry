/**
 * Body text of "minimum-age-to-buy-kerala-lottery-ticket" (SERVER ONLY).
 * Rich tags: <b>, <commission>, <home>, <tax>, <fake>, <online> (links set in MinimumAgeGuideContent).
 */
import type { Locale } from "@/lib/i18n/config";

const en = {
  lead: "Kerala State Lotteries attract buyers from every background, but lottery participation is not meant for children or young people who may not understand the financial risks of a game of chance. This guide explains why there is a minimum age to buy a Kerala lottery ticket, the age rules for agents, and how to play responsibly.",
  quickTitle: "Quick Answer: Minimum Age for Kerala Lottery",
  quickAnswer:
    "Kerala lottery participation is intended for <b>eligible adults only</b>. The Kerala lottery agent registration framework sets an <b>18-year age requirement</b> for agents. Minors should not buy tickets, and sellers should not sell to them.",
  whyTitle: "1. Why Is a Minimum Age Important for Lottery Participation?",
  whyP: "A lottery is chance: buying a ticket guarantees no prize or return. Younger people may not see the difference between entertainment and financial risk. Age restrictions limit participation to people mature enough to make that judgement. Their purpose is to:",
  purposes: [
    "Protect young people from gambling-related risks.",
    "Encourage responsible participation.",
    "Reduce the possibility of financial harm.",
    "Prevent minors from developing unhealthy gambling habits.",
    "Support compliance with lottery regulations.",
  ],
  financialTitle: "2. Protecting Young People from Financial Risks",
  financialP:
    "Young people often have little experience managing money. Lottery play can create the false belief that tickets are a reliable way to earn. A minimum age protects minors until they have the financial awareness to understand the risks, and opens a conversation about saving, budgeting and good money habits.",
  responsibleTitle: "3. Encouraging Responsible Lottery Participation",
  responsibleP:
    "Responsible play means accepting that results are random. Never spend money meant for food, education, rent, healthcare or family needs. Good habits:",
  responsible: [
    "Set a spending limit.",
    "Buy tickets only with money you can afford to lose.",
    "Never borrow money to buy tickets.",
    "Never chase previous losses.",
    "Remember that every draw is chance.",
    "Ignore pressure from friends or sellers.",
  ],
  agentsTitle: "4. Why Age Restrictions Matter for Lottery Agents and Sellers",
  agentsP1:
    "Kerala lotteries are sold through authorised agents and sellers who must meet registration requirements. The agent registration framework includes an age requirement of 18 years for individuals seeking to become agents, so the people handling tickets understand their legal responsibilities.",
  agentsP2: "Learn how these agents are paid in <commission>Kerala lottery agent commission on winning tickets</commission>.",
  parentsTitle: "5. The Role of Parents and Guardians",
  parentsP:
    "Open talk about money and games of chance helps children build healthy habits. Parents can encourage young people to focus on:",
  parentFocus: [
    "Education and skill development.",
    "Saving money.",
    "Understanding personal budgets.",
    "Avoiding financial risks.",
    "Recognising misleading advertisements.",
    "Making informed decisions.",
  ],
  resultsTitle: "6. Understanding Lottery Results Does Not Mean Participating",
  resultsP:
    "Reading the winning numbers on <home>Kerala Lottery Results Today</home> is public information, not participation. Parents and teachers should help young people understand the difference between reading information and taking part in a game of chance.",
  notInvestTitle: "7. Why Lottery Tickets Should Not Be Viewed as an Investment",
  notInvestP:
    "Unlike a savings account or investment, a lottery ticket gives no predictable growth. Do not depend on lottery winnings for:",
  notFor: ["Household expenses.", "Loan repayments.", "Education fees.", "Medical bills.", "Long-term financial security."],
  notInvestP2:
    "Even a winning ticket pays less than the headline prize after agent commission and <tax>30% tax on lottery winnings</tax>.",
  buyTitle: "8. Following the Rules and Buying Tickets Responsibly",
  buyP: "Before buying a ticket, adults should:",
  beforeBuying: [
    "Confirm the seller is authorised.",
    "Check the printed ticket details.",
    "Understand the ticket price.",
    "Avoid unauthorised online offers.",
    "Keep the original ticket safe.",
    "Stay within your personal budget.",
  ],
  buyP2:
    "Learn to <fake>spot fake Kerala lottery tickets</fake> and why <online>buying Kerala lottery tickets online is illegal</online>.",
  conclusionTitle: "Conclusion",
  conclusionP:
    "Minimum age rules protect young people and encourage safer lottery practice. A lottery ticket is chance, never a guaranteed way to earn money. Parents, sellers and buyers all have a part in promoting informed, responsible decisions.",
};

export type MinimumAgeCopy = typeof en;

export const MINIMUM_AGE_COPY: Record<Locale, MinimumAgeCopy> = { en };
