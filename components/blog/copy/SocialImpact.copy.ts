/**
 * Body text of "kerala-lottery-social-impact-karunya-benevolent-fund".
 * SERVER ONLY (imported by a server component). Tags: <b> is bold; <home>, <agent>, <karunya>,
 * <karunyaPlus>, <age>, <online>, <tax> are inline links. cagFigures keep the CAG amounts exactly.
 */
import type { Locale } from "@/lib/i18n/config";

const en = {
  lead: "Kerala State Lotteries are more than a chance to win a prize. They generate revenue for the State, provide livelihoods for agents and sellers, and support healthcare through the Karunya Benevolent Fund. This guide looks at the social impact of Kerala lotteries on healthcare, employment and public welfare.",
  quickTitle: "Quick Answer: How Do Kerala Lotteries Help Society?",
  quickCallout:
    "Kerala lotteries support society in three main ways: the <b>Karunya Benevolent Fund</b> helps eligible patients with serious illnesses; the sales network gives <b>income to more than one lakh people</b>; and net lottery revenue (<b>₹989.20 crore in 2024–25</b>, per the CAG) adds to the State's resources for public spending.",
  welfareTitle: "1. How Kerala Lotteries Contribute to Public Welfare",
  welfareText:
    "The Government of Kerala runs the lotteries through the State Lotteries Department. Money from ticket sales first pays for prizes and <agent>agent commissions</agent>. The remaining revenue joins the government's financial resources. The social contribution covers:",
  welfareAreas: [
    "Financial assistance for eligible patients.",
    "Employment for lottery agents and sellers.",
    "Government revenue generation.",
    "Support for selected welfare programmes.",
    "Contribution to the State's economic activity.",
  ],
  kbfTitle: "2. Karunya Benevolent Fund: Support for Serious Medical Conditions",
  kbfText:
    "The Karunya Benevolent Fund (KBF) gives financial assistance to eligible economically disadvantaged people with serious illnesses. The Kerala Health Department describes it as a government assurance scheme supported by funds raised through Kerala lotteries. It covers conditions such as:",
  kbfConditions: ["Cancer", "Kidney diseases", "Heart diseases", "Haemophilia", "Palliative care"],
  kbfAfter:
    "Eligible beneficiaries get treatment through participating hospitals under the scheme. The weekly <karunya>Karunya lottery</karunya> and <karunyaPlus>Karunya Plus lottery</karunyaPlus> share the scheme's name.",
  medicalTitle: "3. Financial Support for Families Facing Medical Expenses",
  medicalText:
    "Hospital bills, tests, medicines, surgery and long-term treatment can overwhelm a low-income family. Schemes such as the Karunya Benevolent Fund help eligible families with specified serious illnesses, easing the financial pressure during a difficult time.",
  employmentTitle: "4. Employment Opportunities Through the Kerala Lottery System",
  employmentIntro: "The lottery distribution network provides work and income across the State, including for:",
  jobs: [
    "Registered lottery agents.",
    "Local retail ticket sellers.",
    "Sub-agents and permitted distributors.",
    "Printing and distribution workers.",
    "Administrative staff.",
  ],
  employmentAfter:
    "Kerala's 2024 Budget Speech noted that the lottery sector provides income and employment to more than one lakh people. Many retail sellers depend on ticket sales as their main livelihood.",
  revenueTitle: "5. How Lottery Revenue Supports Government Development",
  revenueText:
    "Lottery revenue is an important part of Kerala's non-tax revenue. It goes into the general budget, not a fund reserved for one department, and supports public spending on:",
  publicSpending: [
    "Healthcare and medical services.",
    "Education and public institutions.",
    "Infrastructure development.",
    "Social welfare initiatives.",
    "Government administration and other public services.",
  ],
  cagIntro: "The Comptroller and Auditor General's State Finances Audit Report for 2024–25 shows:",
  cagFigures: [
    { label: "Lottery receipts", value: "₹12,711.18 cr" },
    { label: "Lottery expenditure", value: "₹11,721.98 cr" },
    { label: "Net receipt", value: "₹989.20 cr" },
  ],
  revenueAfter:
    "So most receipts are spent on prizes, commissions and operations. The net receipt is meaningful, but much smaller than the headline sales figure.",
  weakerTitle: "6. Supporting Economically Weaker Sections of Society",
  weakerText:
    "Through the Karunya Benevolent Fund, lottery-linked resources help families who cannot afford treatment. Alongside this, the sales network gives income to people working as authorised agents and sellers. Together, these show the social and economic role of the lottery system.",
  responsibleTitle: "7. The Role of Responsible Lottery Participation",
  responsibleText:
    "Social benefits do not make a lottery ticket a way to earn money. Spend only what you can afford to lose and take these precautions:",
  precautions: [
    "Buy original printed tickets from authorised sellers.",
    "Avoid unauthorised online ticket offers.",
    "Keep the original ticket safe.",
    "Check winning numbers carefully.",
    "Never borrow money to buy tickets.",
    "Ignore promises of guaranteed winnings.",
    "Remember that winning is purely chance.",
  ],
  responsibleAfter:
    "Lottery participation is for adults only. Read <age>why there is a minimum age to buy a Kerala lottery ticket</age>, and <online>why online ticket sales are illegal</online>.",
  transparencyTitle: "8. Transparency and Accountability in Lottery Revenue",
  transparencyText:
    "Public trust depends on clear reporting of ticket sales, prizes, commissions, costs and net revenue. Independent audits such as the CAG report show how much is collected and spent. The Karunya Benevolent Fund has its own eligibility rules and procedures so that help reaches eligible beneficiaries.",
  widerTitle: "9. Why Kerala Lotteries Have a Wider Social Importance",
  widerText:
    "For authorised sellers, the lottery is a livelihood. For eligible patients, Karunya assistance reduces the cost of serious illness. For the government, net lottery revenue is part of the money available for public services. Winners contribute too: their prizes are taxed at 30% (see <tax>Kerala lottery tax on winnings</tax>).",
  conclusionTitle: "Conclusion",
  conclusionText:
    "Kerala State Lotteries contribute to government revenue, create employment and support healthcare through the Karunya Benevolent Fund. Understanding this helps people see their wider social and economic role. Check the latest draws on <home>Kerala Lottery Results Today</home>.",
};

export type SocialImpactCopy = typeof en;

export const SOCIAL_IMPACT_COPY: Record<Locale, SocialImpactCopy> = { en };
