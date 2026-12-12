import { FOUNDER } from "@/lib/siteAuthor";
export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  tags: string[];
  publishedDate: string;
  updatedDate: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  featured: boolean;
  coverImage?: string;
  /** Descriptive alt text for the cover (falls back to the title). */
  coverAlt?: string;
  tableOfContents: {
    id: string;
    title: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  /** Lottery codes (e.g. "PB") whose draw pages should link back to this post. */
  relatedLotteryCodes?: string[];
  /** Primary internal call-to-action shown in the sidebar (defaults to ticket checker). */
  primaryCta?: {
    href: string;
    label: string;
    heading: string;
    description: string;
  };
  /** Step list emitted as HowTo JSON-LD for answer engines. */
  howTo?: {
    name: string;
    steps: string[];
  };
  /**
   * Lottery code whose announced draw (lotteries.draw_date) this post is about.
   * Text fields may use {{drawDate}}, {{drawDateShort}}, {{drawTime}}, {{drawUrl}} — resolved
   * server-side from the database, so no draw dates are hardcoded here.
   */
  drawLotteryCode?: string;
  /** Renders the latest published draws (draw_results) inside the article body. */
  showRecentDraws?: boolean;
}

/** A recently published draw with its prize-claim deadline, for in-article data panels. */
export interface BlogRecentDraw {
  name: string;
  code: string;
  /** ISO draw date (YYYY-MM-DD). */
  date: string;
  dateLong: string;
  /** First prize ticket number, e.g. "SA 286401". */
  firstTicket: string;
  location: string;
  /** Draw result page. */
  url: string;
  /** ISO date by which the winning ticket must be surrendered. */
  claimDeadline: string;
  claimDeadlineLong: string;
  /** Days left until the claim deadline (negative once passed). */
  daysLeft: number;
}

/** Server-loaded data an article body can render. */
export interface BlogRenderContext {
  draw: BlogDrawContext | null;
  recentDraws: BlogRecentDraw[];
}

/** Draw details resolved from the database for a post's `drawLotteryCode`. */
export interface BlogDrawContext {
  lotteryCode: string;
  /** Canonical draw-date page, or the lottery page when no date is announced. */
  url: string;
  date: string | null;
  dateLong: string;
  dateShort: string;
  drawTime: string;
  isUpcoming: boolean;
}

export const SITE_URL = "https://www.keralalotteryresultstoday.in";

/** Public path of a post. Posts live at the site root (e.g. /pooja-bumper-lottery-2026); proxy.ts rewrites them to app/blog/[slug]. */
export const getBlogPath = (slug: string): string => `/${slug}`;

/** Absolute canonical URL of a post. */
export const getBlogUrl = (slug: string): string => `${SITE_URL}${getBlogPath(slug)}`;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "importance-of-responsible-lottery-information-sharing",
    coverImage: "/blog/importance-of-responsible-lottery-information-sharing.jpg",
    coverAlt: "Forwarded lottery result message with no draw details next to a 'before you share' verification checklist",
    title: "The Importance of Responsible Lottery Information Sharing",
    metaTitle: "Responsible Lottery Information Sharing: Verify Before You Share",
    description:
      "Why lottery results and announcements should be verified before sharing, how to spot fake prize messages and scams, and how readers can identify reliable Kerala lottery information sources.",
    category: "Safety Guide",
    tags: [
      "Fake Lottery Messages",
      "Kerala Lottery Scams",
      "Verify Kerala Lottery Results",
      "Responsible Lottery Participation",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-12-12",
    updatedDate: "2026-12-12",
    readTime: "8 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    primaryCta: {
      href: "/how-to-find-fake-kerala-lottery-tickets",
      label: "Spot a Fake Ticket",
      heading: "Avoid Lottery Scams",
      description: "10 checks to find fake or altered Kerala lottery tickets before you trust them.",
    },
    tableOfContents: [
      { id: "why-important", title: "1. Why Responsible Sharing Is Important" },
      { id: "digital-platforms", title: "2. The Role of Digital Platforms" },
      { id: "verify-results", title: "3. Verify Results Before Sharing" },
      { id: "fake-messages", title: "4. Fake Lottery Messages and Scams" },
      { id: "ticket-safety", title: "5. Ticket Safety for Participants" },
      { id: "lottery-taxes", title: "6. Accurate Information About Lottery Taxes" },
      { id: "legal-eligibility", title: "7. Legal Eligibility and Responsible Participation" },
      { id: "transparency", title: "8. Transparency in Lottery Websites" },
      { id: "reliable-sources", title: "9. Identifying Reliable Sources" },
      { id: "public-trust", title: "10. Building Public Trust" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "What is responsible lottery information sharing?",
        answer:
          "Responsible lottery information sharing means publishing and distributing accurate, verified and transparent lottery-related information without misleading readers.",
      },
      {
        question: "Why is it important to verify Kerala lottery results?",
        answer:
          "Verification helps prevent incorrect winning numbers, false prize announcements and confusion among ticket holders.",
      },
      {
        question: "How can people identify fake lottery messages?",
        answer:
          "People should be cautious of messages promising guaranteed winnings, requesting advance payments, or asking for confidential banking information.",
      },
      {
        question: "Can Kerala lottery tickets be purchased online?",
        answer:
          "Kerala State Lotteries paper tickets are sold through authorised agents and sellers. The department does not authorise public online ticket sales through its agent portal.",
      },
      {
        question: "What happens if you lose your Kerala lottery ticket?",
        answer:
          "Losing the original ticket can create difficulties when claiming a prize. Participants should contact the relevant District Lottery Office for guidance.",
      },
      {
        question: "Why should lottery winners understand TDS?",
        answer:
          "Understanding TDS helps winners know about applicable tax deductions and the difference between the announced prize and the amount they receive.",
      },
      {
        question: "Why are age restrictions important in lottery participation?",
        answer:
          "Age restrictions help ensure that participation follows applicable legal requirements and discourage underage participation.",
      },
      {
        question: "How can lottery websites build public trust?",
        answer:
          "Websites can build trust by publishing verified information, maintaining transparency, correcting mistakes, and providing clear disclaimers.",
      },
      {
        question: "Should lottery information be shared through social media?",
        answer:
          "Yes, but users should verify information through reliable sources before sharing it to avoid spreading misinformation.",
      },
      {
        question: "What is the main purpose of Kerala Lottery Results Today?",
        answer:
          "Kerala Lottery Results Today aims to provide visitors with useful lottery-related updates and educational information while encouraging verification through official sources.",
      },
    ],
  },
  {
    slug: "why-government-lottery-tickets-follow-standardised-printing",
    coverImage: "/blog/why-government-lottery-tickets-follow-standardised-printing.jpg",
    coverAlt: "Kerala lottery ticket specimen under a magnifier showing microprint, beside a list of details printed on every ticket",
    title: "Why Government Lottery Tickets Follow Standardised Printing Formats",
    metaTitle: "Why Kerala Lottery Tickets Follow a Standard Printing Format",
    description:
      "What is printed on every Kerala lottery ticket, why the State Lotteries Department controls ticket design and printing, the security features that stop fake tickets, and how to identify a genuine ticket.",
    category: "Explainer",
    tags: [
      "Kerala Lottery Ticket Format",
      "Lottery Ticket Security Features",
      "Fake Kerala Lottery Tickets",
      "Kerala Paper Lotteries Rules",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-12-08",
    updatedDate: "2026-12-08",
    readTime: "8 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    primaryCta: {
      href: "/search",
      label: "Check Your Ticket",
      heading: "Check the Full Number",
      description: "Match your complete ticket number and series against published Kerala lottery results.",
    },
    howTo: {
      name: "How to identify a genuine Kerala lottery ticket",
      steps: [
        "Purchase tickets only from authorised lottery sellers.",
        "Check the lottery name, draw date, series and ticket number.",
        "Examine the ticket for visible damage or suspicious alterations.",
        "Follow the department's official ticket-verification instructions.",
        "Avoid purchasing tickets from unofficial online sellers.",
        "Keep the original ticket safely until the prize-claim period and any related requirements are completed.",
      ],
    },
    tableOfContents: [
      { id: "what-is-standardised", title: "1. What Is a Standardised Printing Format?" },
      { id: "why-needed", title: "2. Why Lotteries Need Standardised Printing" },
      { id: "prevent-fakes", title: "3. How It Helps Prevent Fake Tickets" },
      { id: "security-features", title: "4. Security Features on Lottery Tickets" },
      { id: "numbers-series", title: "5. Why Numbers and Series Are Printed Clearly" },
      { id: "original-ticket", title: "6. Why the Original Ticket Is Important" },
      { id: "prize-claim", title: "7. Support for the Prize-Claim Process" },
      { id: "tax", title: "8. TDS and Tax Deductions" },
      { id: "minimum-age", title: "9. Minimum Age to Buy a Ticket" },
      { id: "identify-genuine", title: "10. How to Identify Genuine Tickets" },
      { id: "reliable-websites", title: "11. Reliable Lottery Information Websites" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Why do government lottery tickets follow standardised printing formats?",
        answer:
          "Government lottery tickets follow standardised printing formats to maintain consistency, improve security, prevent counterfeiting, and make ticket verification easier.",
      },
      {
        question: "What details are printed on a Kerala lottery ticket?",
        answer:
          "A Kerala lottery ticket generally contains the lottery name, draw number, draw date, ticket series, ticket number, ticket price, and other important information.",
      },
      {
        question: "How does standardised printing help prevent fake lottery tickets?",
        answer:
          "Standardised printing uses controlled production processes, specialised printing techniques, numbering, coding, and security features to make unauthorised duplication more difficult.",
      },
      {
        question: "Who prints Kerala government lottery tickets?",
        answer:
          "The Kerala State Lotteries Department uses authorised printing arrangements. The Kerala Books and Publications Society is one of the organisations involved in printing tickets for the government.",
      },
      {
        question: "Why are lottery ticket numbers and series important?",
        answer:
          "Ticket numbers and series help identify individual tickets and allow participants and officials to compare ticket details with officially announced winning numbers.",
      },
      {
        question: "What happens if you lose your Kerala lottery ticket?",
        answer:
          "Losing the original ticket can create difficulties when claiming a prize. Participants should contact the relevant District Lottery Office for official guidance.",
      },
      {
        question: "Do Kerala lottery winners have to pay TDS?",
        answer:
          "Applicable income tax provisions require tax deductions on qualifying lottery winnings. The final amount received may be different from the announced prize amount.",
      },
      {
        question: "Why is there a minimum age to buy a Kerala lottery ticket?",
        answer:
          "Age restrictions help ensure that lottery participation follows applicable legal requirements and promotes responsible participation.",
      },
      {
        question: "Can a photocopy of a Kerala lottery ticket be used to claim a prize?",
        answer:
          "A photocopy should not be assumed to replace the original winning ticket. Winners should follow the official prize-claim requirements.",
      },
      {
        question: "Where can people verify genuine Kerala lottery tickets?",
        answer:
          "People should purchase tickets through authorised sellers and refer to the Kerala State Lotteries Department for official verification and prize-claim guidance.",
      },
    ],
  },
  {
    slug: "how-historical-kerala-lottery-records-are-preserved",
    coverImage: "/blog/how-historical-kerala-lottery-records-are-preserved.jpg",
    coverAlt: "Kerala lottery ticket specimen, archive register books and a Kerala Gazette lottery result page stamped since 1967",
    title: "How Historical Kerala Lottery Records Are Preserved",
    metaTitle: "How Historical Kerala Lottery Records and Results Are Preserved",
    description:
      "How Kerala lottery records are kept: official registers under the Kerala Paper Lotteries Rules, Government Gazette result publications, the LOTIS digital system, the State Archives, and why accuracy matters for old results.",
    category: "Explainer",
    tags: [
      "Kerala Lottery Old Results",
      "Kerala Lottery History",
      "Kerala Government Gazette",
      "Kerala Lottery Records",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-12-04",
    updatedDate: "2026-12-04",
    readTime: "8 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    primaryCta: {
      href: "/lotteries",
      label: "Browse Past Results",
      heading: "Explore Old Results",
      description: "Look up previous Kerala lottery draws by lottery name and draw date.",
    },
    tableOfContents: [
      { id: "why-important", title: "1. Why Historical Records Are Important" },
      { id: "official-records", title: "2. How Official Records Are Maintained" },
      { id: "gazette", title: "3. The Role of Government Gazettes" },
      { id: "digital-technology", title: "4. How Digital Technology Helps" },
      { id: "accuracy", title: "5. Why Accuracy Matters for Old Results" },
      { id: "original-tickets", title: "6. Preserving Original Tickets" },
      { id: "taxation", title: "7. Historical Records and Lottery Taxation" },
      { id: "minimum-age", title: "8. Minimum Age to Buy a Ticket" },
      { id: "state-archives", title: "9. The Kerala State Archives" },
      { id: "reliable-websites", title: "10. Exploring Historical Information Online" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Why are historical Kerala lottery records preserved?",
        answer:
          "Historical records are preserved to maintain information about previous draws, winning numbers, prize structures, ticket distribution, and important administrative activities.",
      },
      {
        question: "When did Kerala start government lotteries?",
        answer:
          "Kerala started government-sector lotteries in 1967, becoming the first Indian state to introduce lotteries in the government sector.",
      },
      {
        question: "Where can people find previous Kerala lottery results?",
        answer:
          "People can access previously published results through the official Kerala State Lotteries Department's digital portal and relevant Government Gazette publications.",
      },
      {
        question: "How does digital technology help preserve lottery records?",
        answer:
          "Digital systems help organise, store, retrieve, and access lottery information more conveniently than relying entirely on physical registers and printed documents.",
      },
      {
        question: "What information is maintained in lottery records?",
        answer:
          "Records may include ticket printing details, issued and sold tickets, unsold tickets, winning numbers, draw dates, and prize amounts.",
      },
      {
        question: "What happens if you lose your Kerala lottery ticket?",
        answer:
          "Losing the original ticket can create difficulties when claiming a prize. The ticket holder should contact the relevant District Lottery Office for official guidance.",
      },
      {
        question: "Why should lottery winners understand TDS and tax deductions?",
        answer:
          "Understanding TDS helps winners know about applicable tax deductions and the difference between the announced prize and the amount they actually receive.",
      },
      {
        question: "Why is there a minimum age to buy a Kerala lottery ticket?",
        answer:
          "Age restrictions help ensure that participation follows applicable legal requirements and encourages responsible lottery participation.",
      },
      {
        question: "Does the Kerala State Archives Department preserve lottery results?",
        answer:
          "The State Archives Department preserves government records of enduring historical value. However, specific lottery draw records should be requested from or verified with the State Lotteries Department.",
      },
      {
        question: "Can previous lottery results predict future winning numbers?",
        answer:
          "No. Historical lottery results are useful for reference and research, but they cannot reliably predict future winning numbers.",
      },
    ],
  },
  {
    slug: "how-kerala-lottery-draw-dates-are-decided",
    coverImage: "/blog/how-kerala-lottery-draw-dates-are-decided.jpg",
    coverAlt: "Kerala lottery paper ticket specimen beside a monthly draw calendar marking daily weekly draws and a bumper draw date",
    title: "How Are Kerala Lottery Draw Dates and Schedules Decided?",
    metaTitle: "How Kerala Lottery Draw Dates & Schedules Are Decided",
    description:
      "Who decides Kerala lottery draw dates, how weekly schedules are prepared, why draws are announced in advance, where they are held, and what happens when a draw is postponed under the 2024 rules.",
    category: "Explainer",
    tags: [
      "Kerala Lottery Draw Schedule",
      "Kerala Lottery Draw Date",
      "Weekly Kerala Lotteries",
      "Kerala Paper Lotteries Rules",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-18",
    updatedDate: "2026-11-18",
    readTime: "8 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    primaryCta: {
      href: "/lotteries",
      label: "See All Lotteries",
      heading: "Check the Schedule",
      description: "Every weekly and bumper Kerala lottery with its draw day and latest results.",
    },
    tableOfContents: [
      { id: "who-decides", title: "1. Who Decides Draw Dates?" },
      { id: "weekly-schedules", title: "2. How Weekly Schedules Are Prepared" },
      { id: "factors", title: "3. Factors That Influence Draw Dates" },
      { id: "announced-in-advance", title: "4. Why Dates Are Announced in Advance" },
      { id: "venue", title: "5. Where Draws Are Conducted" },
      { id: "postponed", title: "6. Can Draws Be Postponed?" },
      { id: "check-online", title: "7. Checking Draw Schedules Online" },
      { id: "lost-ticket", title: "8. If You Lose Your Ticket" },
      { id: "tax", title: "9. Kerala Lottery Tax and TDS" },
      { id: "minimum-age", title: "10. Minimum Age to Buy a Ticket" },
      { id: "follow-official", title: "11. Follow the Official Schedule" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "How are Kerala lottery draw dates decided?",
        answer:
          "Kerala lottery draw dates are decided according to government-notified lottery schemes and administrative arrangements managed by the Kerala State Lotteries Department.",
      },
      {
        question: "Who is responsible for conducting Kerala lottery draws?",
        answer:
          "The Kerala State Lotteries Department, under the Government of Kerala, is responsible for organising and conducting lottery draws under the supervision of authorised officials and a panel of judges.",
      },
      {
        question: "How many weekly lottery draws are conducted in Kerala?",
        answer:
          "Kerala operates seven active weekly lottery series: Samrudhi, Bhagyathara, Sthree Sakthi, Dhanalekshmi, Karunya Plus, Suvarna Keralam, and Karunya. The exact schedule should be checked through official announcements.",
      },
      {
        question: "Are Kerala lottery draw dates announced in advance?",
        answer:
          "Yes. Draw dates and times are announced in advance according to the applicable lottery scheme, allowing agents, sellers and participants to access schedule information.",
      },
      {
        question: "Can Kerala lottery draw dates change?",
        answer:
          "Yes. The Director can postpone a draw under the applicable rules. The government may also cancel an announced draw or lottery scheme in exceptional circumstances.",
      },
      {
        question: "Where can I check the upcoming Kerala lottery draw schedule?",
        answer:
          "You can check upcoming draw dates, times and venues through the official Kerala State Lotteries Department website and its Lottery Information System (LOTIS) portal.",
      },
      {
        question: "At what time are Kerala lottery draws conducted?",
        answer:
          "The draw time is decided by the Director and announced in advance. Participants should check the official schedule because different draws may have different timings.",
      },
      {
        question: "Where are Kerala lottery draws conducted?",
        answer:
          "Draws are conducted at officially designated venues within Kerala. Thiruvananthapuram is a regular location for these events.",
      },
      {
        question: "How can I check Kerala Lottery Results Today?",
        answer:
          "You can check Kerala Lottery Results Today through official department announcements and authorised publications. Always verify the lottery name, draw number and winning ticket numbers.",
      },
      {
        question: "What happens if you lose your Kerala lottery ticket?",
        answer:
          "Losing the original ticket can make claiming a prize difficult. The original ticket is generally required for verification, so participants should keep their tickets safe.",
      },
    ],
  },
  {
    slug: "how-digital-platforms-help-access-lottery-information",
    coverImage: "/blog/how-digital-platforms-help-access-lottery-information.jpg",
    coverAlt: "Laptop and smartphone showing live Kerala lottery results, draw schedule, ticket checker and claim guide",
    title: "How Digital Platforms Help People Access Lottery Information",
    metaTitle: "How Digital Platforms Help You Access Kerala Lottery Information",
    description:
      "How websites and mobile apps make Kerala lottery results, schedules, rules, ticket safety and tax information easier to access, and how to tell a reliable lottery information website from a misleading one.",
    category: "Explainer",
    tags: [
      "Kerala Lottery Online Results",
      "Lottery Information Website",
      "Kerala Lottery App",
      "Responsible Lottery Participation",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-21",
    updatedDate: "2026-11-21",
    readTime: "6 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    primaryCta: {
      href: "/kerala-lottery-app",
      label: "Get the App",
      heading: "Results on Your Phone",
      description: "Install the free Kerala Lottery Results Today app on Android, iPhone or Windows.",
    },
    tableOfContents: [
      { id: "easy-access", title: "1. Easy Access to Results and Updates" },
      { id: "faster-availability", title: "2. Faster Availability of Information" },
      { id: "rules", title: "3. Understanding Rules and Regulations" },
      { id: "ticket-safety", title: "4. Learning About Ticket Safety" },
      { id: "tax", title: "5. Lottery Tax and Prize Deductions" },
      { id: "mobile", title: "6. Smartphones and Mobile-Friendly Websites" },
      { id: "search-engines", title: "7. Search Engines and Discovery" },
      { id: "responsible-participation", title: "8. Informed and Responsible Participation" },
      { id: "reliable-websites", title: "9. Reliable Lottery Information Websites" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "How do digital platforms help people access lottery information?",
        answer:
          "Digital platforms provide convenient access to lottery results, draw schedules, prize details and important updates through websites and mobile devices.",
      },
      {
        question: "Where can people check Kerala Lottery Results Today?",
        answer:
          "People can check Kerala Lottery Results Today through online information websites and verify the announced winning numbers through the official Kerala State Lotteries website.",
      },
      {
        question: "Are online lottery results reliable?",
        answer:
          "Online lottery results can be useful, but visitors should always verify winning numbers and prize details through official Kerala State Lotteries announcements.",
      },
      {
        question: "What happens if you lose your Kerala lottery ticket?",
        answer:
          "Losing a lottery ticket can create difficulties when claiming a prize. The original ticket is generally essential for prize claims, so participants should keep it safe and follow official claim procedures.",
      },
      {
        question: "Why is there a minimum age to buy a Kerala lottery ticket?",
        answer:
          "Minimum age requirements are intended to restrict lottery participation to legally eligible individuals and promote responsible participation.",
      },
      {
        question: "Do Kerala lottery winners have to pay tax?",
        answer:
          "Yes. Lottery winnings are subject to applicable income tax provisions. Tax may be deducted at source, depending on the applicable rules and prize amount.",
      },
      {
        question: "What is TDS on Kerala lottery winnings?",
        answer:
          "TDS stands for Tax Deducted at Source. It is the tax deducted from applicable lottery winnings before the remaining prize amount is paid to the winner.",
      },
      {
        question: "Can people access lottery information using mobile phones?",
        answer:
          "Yes. Mobile-friendly websites allow users to access lottery results, schedules, prize information and educational articles using smartphones and tablets.",
      },
      {
        question: "Why should people use reliable lottery information websites?",
        answer:
          "Reliable websites help visitors access organised information, understand lottery procedures, avoid misleading claims and verify important details through official sources.",
      },
      {
        question: "Does checking lottery results online guarantee winning?",
        answer:
          "No. Checking lottery results online does not guarantee winning. Lottery outcomes are based on chance, and users should always participate responsibly.",
      },
    ],
  },
  {
    slug: "responsible-online-lottery-information-sharing",
    coverImage: "/blog/responsible-online-lottery-information-sharing.jpg",
    coverAlt: "Verified official Kerala lottery result card next to a phone showing a fake prize scam message stamped FAKE",
    title: "The Importance of Responsible Online Lottery Information Sharing",
    metaTitle: "Responsible Online Lottery Information Sharing: Why It Matters",
    description:
      "Why accurate, transparent lottery information matters online: verifying Kerala lottery results, avoiding fake announcements and prize scams, agent commission, prize claim documents and the 90-day claim window.",
    category: "Safety Guide",
    tags: [
      "Kerala Lottery Scams",
      "Fake Lottery Results",
      "Kerala Lottery Prize Claim Documents",
      "Kerala Lottery Agent Commission",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-24",
    updatedDate: "2026-11-24",
    readTime: "8 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    primaryCta: {
      href: "/how-to-find-fake-kerala-lottery-tickets",
      label: "Spot a Fake Ticket",
      heading: "Avoid Lottery Scams",
      description: "10 checks to find fake or altered Kerala lottery tickets before you trust them.",
    },
    tableOfContents: [
      { id: "why-it-matters", title: "Why Responsible Sharing Matters" },
      { id: "digital-platforms", title: "The Role of Digital Platforms" },
      { id: "accurate-results", title: "Accurate Kerala Lottery Results" },
      { id: "social-impact", title: "Social Impact on Healthcare and Welfare" },
      { id: "agent-commission", title: "How Agents Earn Commission" },
      { id: "claim-documents", title: "Documents to Claim a Prize" },
      { id: "risks", title: "Risks of Unverified Information" },
      { id: "promote-awareness", title: "How Websites Promote Awareness" },
      { id: "future", title: "The Future of Responsible Sharing" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Why is responsible online lottery information sharing important?",
        answer:
          "Responsible sharing helps prevent misinformation, fake winning announcements, fraudulent prize claims and confusion among lottery participants. It also encourages people to verify information through official sources.",
      },
      {
        question: "Where can people verify Kerala lottery results?",
        answer:
          "People should verify winning numbers through the official Kerala State Lotteries Department website and its published result announcements before making any prize claim.",
      },
      {
        question: "How do online lottery websites help readers?",
        answer:
          "Online lottery websites provide convenient access to result updates, lottery-related announcements, prize information and educational articles explaining lottery procedures.",
      },
      {
        question: "How do Kerala lottery agents earn commissions?",
        answer:
          "Authorised agents can earn commissions through ticket sales and applicable winning-ticket commission or incentive arrangements, according to the relevant government rules.",
      },
      {
        question: "What documents are needed to claim a Kerala lottery prize?",
        answer:
          "Depending on the prize category, documents may include the original winning ticket, completed claim form, identity proof, PAN details, photographs, ticket photocopies and bank account information.",
      },
      {
        question: "How can people avoid online lottery scams?",
        answer:
          "People should verify results through official sources, avoid paying unknown individuals for prize releases, and never share OTPs, passwords or sensitive banking information.",
      },
      {
        question: "Does purchasing a lottery ticket guarantee a financial return?",
        answer:
          "No. Lottery outcomes depend on chance. Purchasing a ticket does not guarantee a prize or financial benefit. Participants should spend responsibly and within their financial limits.",
      },
    ],
  },
  {
    slug: "why-kerala-lottery-bumper-draws-attract-attention",
    coverImage: "/blog/why-kerala-lottery-bumper-draws-attract-attention.jpg",
    coverAlt: "Pooja Bumper 2026 BR-112 Kerala lottery ticket specimen with a ₹12 crore first prize beside the full prize structure",
    title: "Why Kerala Lottery Bumper Draws Attract Public Attention",
    metaTitle: "Why Kerala Bumper Lotteries Attract Attention | Pooja Bumper BR-112",
    description:
      "Why Kerala bumper draws draw huge interest, with Pooja Bumper 2026 (BR-112) ticket price, ₹12 crore first prize, full prize structure, how to check the result and how to surrender a winning ticket through a bank.",
    category: "Bumper Guide",
    tags: [
      "Kerala Bumper Lottery",
      "Pooja Bumper 2026",
      "Pooja Bumper BR-112",
      "Kerala Lottery Prize Structure",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-28",
    updatedDate: "2026-11-28",
    readTime: "8 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    relatedLotteryCodes: ["PB"],
    primaryCta: {
      href: "/pooja-bumper-lottery-2026",
      label: "Pooja Bumper 2026 Guide",
      heading: "Holding a Pooja Bumper Ticket?",
      description: "Prize structure, result and claim steps for Pooja Bumper BR-112.",
    },
    howTo: {
      name: "How to surrender a Kerala lottery winning ticket through a bank",
      steps: [
        "Keep the original winning ticket safe and undamaged.",
        "Write your name, address and signature on the reverse of the ticket.",
        "Ask your bank whether it can facilitate the Kerala lottery prize surrender procedure.",
        "Prepare the claim form, PAN, identity proof, photographs, bank details and bank authorisation.",
        "Submit the ticket and documents through the bank's accepted procedure.",
        "Wait for the lottery authorities to verify the ticket and approve payment.",
      ],
    },
    tableOfContents: [
      { id: "prize-structures", title: "Attractive Prize Structures" },
      { id: "special-occasions", title: "Special Occasions Increase Excitement" },
      { id: "large-prizes", title: "Large Prize Amounts" },
      { id: "pooja-bumper-2026", title: "Pooja Bumper 2026 (BR-112)" },
      { id: "surrender-through-bank", title: "Surrender a Winning Ticket Through Bank" },
      { id: "minimum-age", title: "Minimum Age to Buy a Ticket" },
      { id: "digital-platforms", title: "Role of Digital Platforms" },
      { id: "responsible-participation", title: "Responsible Participation" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Why do Kerala Lottery Bumper Draws attract public attention?",
        answer:
          "Kerala Lottery Bumper Draws attract attention because of their large first prizes, multiple prize categories, special occasions and the excitement surrounding the announcement of winning numbers.",
      },
      {
        question: "What is the first prize of Pooja Bumper Lottery 2026 (BR-112)?",
        answer: "The first prize of Pooja Bumper Lottery 2026 (BR-112) is ₹12 crore.",
      },
      {
        question: "What is the ticket price of Pooja Bumper 2026?",
        answer: "Each Pooja Bumper BR-112 lottery ticket costs ₹300.",
      },
      {
        question: "When will the Pooja Bumper 2026 draw take place?",
        answer:
          "The Pooja Bumper BR-112 draw is scheduled for 28 November 2026 at 2:00 PM at Gorky Bhavan, Thiruvananthapuram.",
      },
      {
        question: "How can I check Kerala Lottery Bumper results?",
        answer:
          "You can check the results through the official Kerala State Lotteries website. Match your complete ticket number and series with the published winning numbers.",
      },
      {
        question: "How can I surrender a Kerala lottery winning ticket through a bank?",
        answer:
          "Contact an eligible bank, prepare the original winning ticket and required documents, complete the necessary authorisation and follow the bank's prescribed submission procedure.",
      },
      {
        question: "What documents are required to claim a Kerala lottery prize?",
        answer:
          "Depending on the prize amount, documents may include the original winning ticket, PAN card, identity proof, photographs, bank account details and the prescribed prize claim application.",
      },
      {
        question: "Why is there a minimum age to purchase Kerala lottery tickets?",
        answer:
          "Age restrictions help protect minors from gambling-related financial risks and encourage responsible participation among eligible adults.",
      },
      {
        question: "Can I claim a Kerala lottery prize without the original ticket?",
        answer:
          "The original winning ticket is generally essential for claiming a prize. A photocopy or photograph is not a substitute for the original ticket.",
      },
      {
        question: "Where can I find Kerala Lottery Results Today?",
        answer:
          "Readers can follow Kerala Lottery Results Today for lottery-related information and updates. Winning numbers should always be verified using the official Kerala State Lotteries Department publication.",
      },
    ],
  },
  {
    slug: "kerala-lottery-tax-deduction-on-winnings",
    coverImage: "/blog/kerala-lottery-tax-deduction-on-winnings.jpg",
    coverAlt: "Dhanalekshmi Kerala lottery ticket specimen beside a prize payment statement showing agent commission and 30% TDS deductions",
    title: "Kerala Lottery Tax: Why Winners Should Understand TDS and Tax Deductions",
    metaTitle: "Kerala Lottery Tax on Winnings: 30% TDS & Take-Home Prize",
    description:
      "How tax applies to Kerala lottery winnings: 30% TDS under Section 194B, surcharge and cess, agent commission, take-home prize examples, documents to keep and how to plan before spending.",
    category: "Claim Guide",
    tags: [
      "Kerala Lottery Tax",
      "Lottery Winnings Tax India",
      "TDS on Lottery Winnings",
      "Section 194B",
      "Section 115BB",
      "Kerala Lottery Prize Money",
    ],
    publishedDate: "2026-11-21",
    updatedDate: "2026-11-21",
    readTime: "7 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    primaryCta: {
      href: "/how-to-claim-kerala-lottery-prize",
      label: "How to Claim a Prize",
      heading: "Won a Prize?",
      description: "Follow the official claim procedure before tax is deducted and the prize is paid.",
    },
    tableOfContents: [
      { id: "quick-answer", title: "Quick Answer: Tax on Kerala Lottery Winnings" },
      { id: "tax-on-winnings", title: "1. How Lottery Winnings Are Taxed" },
      { id: "actual-amount", title: "2. Why the Amount Received Is Lower" },
      { id: "tds", title: "3. Tax Deducted at Source (TDS)" },
      { id: "check-details", title: "4. Check Your Tax Details" },
      { id: "documents", title: "5. Tax Documents to Keep" },
      { id: "dont-spend", title: "6. Don't Spend the Prize Immediately" },
      { id: "tax-vs-expenses", title: "7. Tax vs Other Expenses" },
      { id: "professional-advice", title: "8. Professional Tax Advice" },
      { id: "planning", title: "9. Financial Planning After Winning" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Are Kerala lottery winnings taxable in India?",
        answer:
          "Yes. Lottery winnings are taxable under Indian income-tax law at a flat rate of 30% (Section 115BB), plus applicable surcharge and 4% health and education cess. Tax is deducted at source before the prize is paid.",
      },
      {
        question: "What is the TDS rate on Kerala lottery winnings?",
        answer:
          "TDS on lottery winnings is 30% under Section 194B of the Income Tax Act when the winnings cross the prescribed threshold (₹10,000). Surcharge and cess may apply on top of the base rate depending on the amount.",
      },
      {
        question: "Will I receive the full advertised Kerala lottery prize amount?",
        answer:
          "No. The selling agent's commission and the applicable tax are deducted, so the amount credited to your bank account is lower than the prize announced in the result.",
      },
      {
        question: "Can I claim deductions or the basic exemption against lottery winnings?",
        answer:
          "Generally no. Lottery winnings are taxed at the special 30% rate and deductions or the basic exemption limit cannot be set off against them. Consult a tax professional for your situation.",
      },
      {
        question: "Why should lottery winners keep tax documents?",
        answer:
          "The prize payment confirmation, TDS certificate and bank statement help you verify deductions, report the winnings correctly in your income-tax return and answer any tax notice.",
      },
      {
        question: "Does checking Kerala lottery results mean I need to pay tax?",
        answer:
          "No. Checking results creates no tax liability. Tax arises only when you receive taxable lottery winnings.",
      },
    ],
  },
  {
    slug: "minimum-age-to-buy-kerala-lottery-ticket",
    coverImage: "/blog/minimum-age-to-buy-kerala-lottery-ticket.jpg",
    coverAlt: "Bhagyathara Kerala lottery ticket specimen beside an identity card and an 18+ adults-only badge",
    title: "Why Is There a Minimum Age to Buy a Kerala Lottery Ticket?",
    metaTitle: "Minimum Age to Buy Kerala Lottery Ticket: Rules & Reasons",
    description:
      "Why Kerala lottery participation is for adults only: the reasons behind minimum age rules, the 18-year age requirement for lottery agents, responsible play tips and how parents can explain lottery risks.",
    category: "Safety Guide",
    tags: [
      "Kerala Lottery Minimum Age",
      "Kerala Lottery Age Limit",
      "Responsible Lottery Play",
      "Kerala Lottery Agent Eligibility",
      "Kerala Lottery Rules",
    ],
    publishedDate: "2026-11-20",
    updatedDate: "2026-11-20",
    readTime: "6 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    primaryCta: {
      href: "/how-to-find-fake-kerala-lottery-tickets",
      label: "Spot Fake Tickets",
      heading: "Buy Responsibly",
      description: "10 checks to make sure the ticket you buy from an authorised seller is genuine.",
    },
    tableOfContents: [
      { id: "quick-answer", title: "Quick Answer: Minimum Age for Kerala Lottery" },
      { id: "why-minimum-age", title: "1. Why a Minimum Age Matters" },
      { id: "financial-risks", title: "2. Protecting Young People from Financial Risk" },
      { id: "responsible-play", title: "3. Responsible Lottery Participation" },
      { id: "agents-sellers", title: "4. Age Rules for Agents and Sellers" },
      { id: "parents", title: "5. The Role of Parents and Guardians" },
      { id: "results-vs-playing", title: "6. Reading Results Is Not Participating" },
      { id: "not-investment", title: "7. A Lottery Ticket Is Not an Investment" },
      { id: "buy-responsibly", title: "8. Buying Tickets Responsibly" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Why is there a minimum age for Kerala lottery participation?",
        answer:
          "Age restrictions protect young people from financial risk and gambling-related harm, and limit participation to adults who can understand that a lottery is a game of chance.",
      },
      {
        question: "Is Kerala lottery participation intended for children?",
        answer:
          "No. Kerala lottery participation is intended for eligible adults, and age-related requirements apply under the relevant rules and regulations.",
      },
      {
        question: "What age requirement applies to Kerala lottery agents?",
        answer:
          "The Kerala lottery agent registration framework includes an 18-year age requirement for individuals seeking to become agents. Additional eligibility and documentation requirements may apply.",
      },
      {
        question: "Can young people check Kerala lottery results online?",
        answer:
          "Reading publicly available results is different from buying a ticket or taking part in a draw. Young people should not be encouraged to participate in lottery activities.",
      },
      {
        question: "Should a lottery ticket be considered an investment?",
        answer:
          "No. Lottery tickets are games of chance and do not provide a guaranteed or predictable return. Savings, budgeting and suitable financial products are the basis of financial planning.",
      },
      {
        question: "How can parents explain lottery risks to children?",
        answer:
          "Parents can explain probability, responsible spending, saving and budgeting, and the difference between entertainment and reliable financial planning.",
      },
    ],
  },
  {
    slug: "kerala-lottery-social-impact-karunya-benevolent-fund",
    coverImage: "/blog/kerala-lottery-social-impact-karunya-benevolent-fund.jpg",
    coverAlt: "Karunya and Karunya Plus Kerala lottery ticket specimens with a heart, medical cross and hospital showing lottery support for healthcare",
    title: "The Social Impact of Kerala Lotteries on Healthcare and Public Welfare",
    metaTitle: "Kerala Lottery Social Impact: Karunya Fund, Jobs & Revenue",
    description:
      "How Kerala lotteries support public welfare: the Karunya Benevolent Fund for serious illnesses, livelihoods for over one lakh agents and sellers, and what the CAG audit says about lottery revenue.",
    category: "Explainer",
    tags: [
      "Karunya Benevolent Fund",
      "Kerala Lottery Social Impact",
      "Kerala Lottery Revenue",
      "Kerala Lottery Healthcare",
      "Kerala State Lotteries",
    ],
    publishedDate: "2026-11-19",
    updatedDate: "2026-11-19",
    readTime: "7 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    relatedLotteryCodes: ["KR", "KN"],
    primaryCta: {
      href: "/",
      label: "Check Today's Result",
      heading: "Today's Kerala Lottery Result",
      description: "Live Karunya, Karunya Plus and daily draw results with the full prize chart.",
    },
    tableOfContents: [
      { id: "quick-answer", title: "Quick Answer: How Kerala Lotteries Help Society" },
      { id: "public-welfare", title: "1. How Lotteries Contribute to Public Welfare" },
      { id: "karunya-fund", title: "2. Karunya Benevolent Fund" },
      { id: "medical-expenses", title: "3. Support for Families Facing Medical Bills" },
      { id: "employment", title: "4. Employment Through the Lottery System" },
      { id: "revenue", title: "5. Lottery Revenue: What the CAG Audit Shows" },
      { id: "weaker-sections", title: "6. Supporting Economically Weaker Sections" },
      { id: "responsible-play", title: "7. Responsible Lottery Participation" },
      { id: "transparency", title: "8. Transparency and Accountability" },
      { id: "wider-importance", title: "9. Wider Social Importance" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "How do Kerala lotteries contribute to public welfare?",
        answer:
          "Kerala lotteries generate non-tax revenue for the State, create livelihoods for agents and sellers, and support healthcare assistance through the Karunya Benevolent Fund.",
      },
      {
        question: "What is the Karunya Benevolent Fund?",
        answer:
          "The Karunya Benevolent Fund (KBF) is a Kerala Government healthcare assistance scheme, supported by lottery funds, that helps eligible economically disadvantaged patients with serious illnesses.",
      },
      {
        question: "Which diseases are covered under the Karunya Benevolent Fund?",
        answer:
          "The scheme covers specified serious conditions including cancer, kidney diseases, heart diseases, haemophilia and palliative care, subject to eligibility and scheme rules.",
      },
      {
        question: "How much revenue does the Kerala lottery generate?",
        answer:
          "According to the CAG State Finances Audit Report for 2024–25, Kerala received ₹12,711.18 crore in State Lottery receipts. After lottery expenditure of ₹11,721.98 crore, the net receipt was ₹989.20 crore.",
      },
      {
        question: "Do all Kerala lottery proceeds go directly to healthcare?",
        answer:
          "No. Most receipts go to prizes, agent commission and operating costs. The net revenue joins the State's general resources, while specific healthcare help is provided through schemes such as the Karunya Benevolent Fund.",
      },
      {
        question: "Do Kerala lotteries create employment?",
        answer:
          "Yes. Kerala's 2024 Budget Speech noted that the lottery sector provides income and employment to more than one lakh people, including agents, retail sellers and distribution workers.",
      },
    ],
  },
  {
    slug: "kerala-lottery-agent-commission-on-winning-tickets",
    coverImage: "/blog/kerala-lottery-agent-commission-on-winning-tickets.jpg",
    coverAlt: "Samrudhi and Suvarna Keralam Kerala lottery ticket specimens with an authorised agent seal and rupee coins representing agent commission",
    title: "How Kerala Lottery Agents Earn Commission on Winning Tickets",
    metaTitle: "Kerala Lottery Agent Commission on Winning Tickets Explained",
    description:
      "How local Kerala lottery retail agents earn: commission on ticket sales, the selling-agent commission on winning tickets, how it is processed, what affects agent income and agents' responsibilities.",
    category: "Explainer",
    tags: [
      "Kerala Lottery Agent Commission",
      "Lottery Agent Prize Commission",
      "Kerala Lottery Agent",
      "Kerala Lottery Retail Seller",
      "Kerala Lottery Winning Ticket",
    ],
    publishedDate: "2026-11-18",
    updatedDate: "2026-11-18",
    readTime: "7 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    primaryCta: {
      href: "/kerala-lottery-tax-deduction-on-winnings",
      label: "See Tax on Winnings",
      heading: "Your Take-Home Prize",
      description: "Agent commission and 30% TDS are deducted before the prize reaches your account.",
    },
    howTo: {
      name: "How the selling-agent commission on a winning Kerala lottery ticket is processed",
      steps: [
        "An authorised agent sells the original printed ticket to a customer.",
        "The customer checks the ticket against the declared result.",
        "The winning ticket and the selling agent's details are identified during the claim.",
        "The Lottery Department verifies the original ticket and claim documents.",
        "Any eligible selling-agent commission is processed under the prescribed rules.",
      ],
    },
    tableOfContents: [
      { id: "quick-answer", title: "Quick Answer: How Agents Earn" },
      { id: "who-are-agents", title: "1. Who Are Kerala Lottery Retail Agents?" },
      { id: "sales-commission", title: "2. How Agents Earn Commission" },
      { id: "winning-commission", title: "3. Commission When Customers Win" },
      { id: "how-it-works", title: "4. How the Winning Ticket Commission Works" },
      { id: "why-agent-matters", title: "5. Why the Selling Agent Matters" },
      { id: "agent-income", title: "6. What Affects an Agent's Income" },
      { id: "prize-categories", title: "7. Commission by Prize Category" },
      { id: "support-agents", title: "8. Supporting Authorised Agents" },
      { id: "responsibilities", title: "9. Agent Responsibilities" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "How do Kerala lottery retail agents earn money?",
        answer:
          "Kerala lottery agents mainly earn commission on authorised ticket sales. Their earnings depend on the prescribed commission structure and the number of tickets they sell.",
      },
      {
        question: "Do Kerala lottery agents get commission when a ticket wins?",
        answer:
          "Yes, depending on the rules and prize category, the agent who sold a winning ticket may receive a selling-agent commission. For major and bumper prizes this is widely reported as 10% of the prize amount, deducted before the winner is paid.",
      },
      {
        question: "Is the agent commission the same for every Kerala lottery prize?",
        answer:
          "No. Commission arrangements can vary by lottery, prize category and the rules in force, so agents should check the latest official instructions.",
      },
      {
        question: "Does the lottery agent pay the prize to the winner?",
        answer:
          "No. The agent does not approve or guarantee prize payments. Claims are verified and paid by the Kerala State Lotteries Department or the competent authority.",
      },
      {
        question: "Can Kerala lottery agents sell tickets online?",
        answer:
          "No. Kerala paper lottery tickets are distributed only as original printed tickets through the regulated physical sales system. Online sale is not permitted.",
      },
      {
        question: "What factors affect a lottery agent's income?",
        answer:
          "Ticket sales volume, customer demand, shop location, the lotteries available and any eligible selling-agent commission on winning tickets.",
      },
    ],
  },
  {
    slug: "how-to-find-fake-kerala-lottery-tickets",
    coverImage: "/blog/how-to-find-fake-kerala-lottery-tickets.jpg",
    coverAlt: "A genuine Sthree Sakthi SS-546 Kerala lottery ticket next to an altered copy with an overwritten digit under a magnifying glass",
    title: "How to Find Fake Kerala Lottery Tickets: 10 Checks Before You Trust a Ticket",
    metaTitle: "How to Find Fake Kerala Lottery Tickets: 10 Warning Signs",
    description:
      "Learn how to find fake Kerala lottery tickets: check printing quality, ticket number, alterations, draw details and seller, compare with recent results, and what to do if you suspect a fake.",
    category: "Safety Guide",
    tags: [
      "Fake Kerala Lottery Ticket",
      "Kerala Lottery Fraud",
      "Duplicate Lottery Ticket",
      "Kerala Lottery Ticket Verification",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-17",
    updatedDate: "2026-11-17",
    readTime: "6 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    showRecentDraws: true,
    primaryCta: {
      href: "/",
      label: "Check Today's Result",
      heading: "Verify Against the Result",
      description: "Match the full ticket number, series, draw code and date with the published result.",
    },
    howTo: {
      name: "How to check whether a Kerala lottery ticket is fake",
      steps: [
        "Examine the printing quality, colours and spelling on the ticket.",
        "Check the ticket number for overwritten, uneven or missing digits.",
        "Look for scratches, ink marks, pasted numbers or replaced sections.",
        "Confirm the lottery name, draw number and draw date are consistent.",
        "Buy only from authorised agents and get official verification when in doubt.",
      ],
    },
    tableOfContents: [
      { id: "printing-quality", title: "1. Examine the Printing Quality" },
      { id: "ticket-number", title: "2. Check the Ticket Number" },
      { id: "alterations", title: "3. Look for Alterations" },
      { id: "draw-details", title: "4. Verify Lottery Name & Draw Details" },
      { id: "physical-condition", title: "5. Physical Condition of the Ticket" },
      { id: "unknown-sellers", title: "6. Unknown Sellers" },
      { id: "compare-genuine", title: "7. Compare with a Genuine Ticket" },
      { id: "winning-number", title: "8. A Winning Number Is Not Proof" },
      { id: "suspect-fake", title: "9. If You Suspect a Fake Ticket" },
      { id: "tips", title: "10. Tips to Avoid Fake Tickets" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "How can I identify a fake Kerala lottery ticket?",
        answer:
          "Check the printing quality, the ticket number for overwritten or uneven digits, signs of alteration such as scratches or pasted numbers, the lottery name, draw number and draw date, and the physical condition of the paper. If anything looks suspicious, ask an authorised Kerala State Lottery official to verify it.",
      },
      {
        question: "Is a ticket genuine if its number matches the winning result?",
        answer:
          "No. A counterfeit or altered ticket can carry a number that matches a published result. The ticket must belong to the correct draw, be the unaltered original and pass the official verification process.",
      },
      {
        question: "Does a damaged ticket mean it is fake?",
        answer:
          "Not necessarily. Genuine tickets can be damaged through normal handling. Damage is a reason for closer examination, not proof of counterfeiting.",
      },
      {
        question: "Where should I buy Kerala lottery tickets to avoid fakes?",
        answer:
          "Buy original printed tickets only from authorised lottery agents and sellers. Avoid unknown sellers, unusual discounts, guaranteed-win offers and any online or WhatsApp seller.",
      },
      {
        question: "What should I do if I bought a fake Kerala lottery ticket?",
        answer:
          "Do not alter the ticket or pay anyone to 'approve' it. Keep the ticket and purchase details, contact an authorised Kerala State Lottery official, and report the fraud to the authorities or the cybercrime helpline 1930.",
      },
    ],
  },
  {
    slug: "documents-required-to-claim-kerala-lottery-prize",
    coverImage: "/blog/documents-required-to-claim-kerala-lottery-prize.jpg",
    coverAlt: "Bhagyathara BT-80 Kerala lottery ticket beside a prize claim form, PAN card and bank passbook",
    title: "What Documents Are Required to Claim a Kerala Lottery Prize?",
    metaTitle: "Documents Required to Claim Kerala Lottery Prize (Checklist)",
    description:
      "Complete checklist of documents required to claim a Kerala lottery prize: original ticket, ID and address proof, PAN, bank proof, photographs and the claim form, plus submission steps and deadlines.",
    category: "Claim Guide",
    tags: [
      "Kerala Lottery Claim Documents",
      "Kerala Lottery Prize Claim",
      "District Lottery Officer",
      "Form V Kerala Lottery",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-15",
    updatedDate: "2026-11-15",
    readTime: "6 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    showRecentDraws: true,
    primaryCta: {
      href: "/surrender-kerala-lottery-winning-ticket-through-bank",
      label: "Submit Through a Bank",
      heading: "Documents Ready?",
      description: "Step-by-step guide to surrendering your winning ticket through an eligible bank.",
    },
    howTo: {
      name: "How to submit documents to claim a Kerala lottery prize",
      steps: [
        "Organise the original ticket, identification documents, bank details, photographs and claim form.",
        "Verify the ticket number, draw details, personal information and bank details.",
        "Visit the District Lottery Officer or the designated authority.",
        "Submit the original ticket and supporting documents.",
        "Obtain an acknowledgement and complete the verification process.",
      ],
    },
    tableOfContents: [
      { id: "original-ticket", title: "1. Original Winning Ticket" },
      { id: "identity-proof", title: "2. Identity Proof" },
      { id: "photographs", title: "3. Passport-Size Photographs" },
      { id: "pan-card", title: "4. PAN Card" },
      { id: "bank-details", title: "5. Bank Account Details" },
      { id: "claim-form", title: "6. Claim Application Form" },
      { id: "address-proof", title: "7. Address Proof" },
      { id: "self-attested", title: "8. Self-Attested Copies" },
      { id: "how-to-submit", title: "9. How to Submit Documents" },
      { id: "remember", title: "10. Things to Remember" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "What documents are required to claim a Kerala lottery prize?",
        answer:
          "Winners may need the original winning ticket, identity proof, PAN card, passport-size photographs, bank account details, address proof and a completed prize claim application form. Additional documents may be required depending on the prize amount and applicable rules.",
      },
      {
        question: "Where should I submit my Kerala lottery winning ticket?",
        answer:
          "Submit the ticket and documents to the authorised lottery office or designated authority for your prize category, or through an eligible bank. Contact the District Lottery Officer for guidance on the correct location.",
      },
      {
        question: "Is the original Kerala lottery ticket compulsory for claiming a prize?",
        answer:
          "Yes. The original winning ticket is essential for verification. A photocopy or photograph generally cannot replace it.",
      },
      {
        question: "Is a PAN card necessary to claim a Kerala lottery prize?",
        answer:
          "A PAN card may be required for identity verification and tax formalities, particularly for higher-value prizes. Check the latest requirements for your prize category.",
      },
      {
        question: "Do I need a bank passbook to claim a Kerala lottery prize?",
        answer:
          "Bank account proof may be required to verify your account and process payment. A passbook copy, account statement or cancelled cheque may be requested.",
      },
      {
        question: "How many photographs are required for a Kerala lottery prize claim?",
        answer:
          "It depends on the current claim application requirements. Keep recent passport-size photographs ready and confirm the quantity with the District Lottery Officer.",
      },
      {
        question: "What happens if my Kerala lottery ticket is damaged?",
        answer:
          "A damaged ticket may need additional examination. Do not repair or alter it; keep it safe and contact the Lottery Department for guidance.",
      },
      {
        question: "What is the time limit for claiming a Kerala lottery prize?",
        answer:
          "Under the Kerala Paper Lotteries (Regulation) Amendment Rules, 2024, the original winning ticket must generally be surrendered within 90 days from the draw date. Check the official instructions as soon as you find a winning ticket.",
      },
      {
        question: "Can someone else submit my Kerala lottery winning ticket?",
        answer:
          "Prize claims follow specific rules about claimants and authorised representatives. Confirm the permitted procedure with the Lottery Department before letting anyone else submit or receive the prize.",
      },
      {
        question: "Are photocopies of documents accepted for Kerala lottery prize claims?",
        answer:
          "Self-attested photocopies of supporting documents may be required along with the originals for verification, but the original winning ticket must always be presented.",
      },
    ],
  },
  {
    slug: "surrender-kerala-lottery-winning-ticket-through-bank",
    coverImage: "/blog/surrender-kerala-lottery-winning-ticket-through-bank.jpg",
    coverAlt: "Dhanalekshmi DL-77 Kerala lottery winning ticket and Form V being taken to a bank, with a 90-day deadline calendar",
    title: "How to Surrender a Kerala Lottery Winning Ticket Through Bank",
    metaTitle: "Surrender Kerala Lottery Winning Ticket Through Bank: Form V Guide",
    description:
      "How to surrender a Kerala lottery winning ticket through a bank: eligible banks, Form V, documents, bank authorisation, verification, payment and the 90-day deadline, with real deadlines for the latest draws.",
    category: "Claim Guide",
    tags: [
      "Surrender Kerala Lottery Ticket Bank",
      "Kerala Lottery Form V",
      "Kerala Lottery Claim Through Bank",
      "Kerala Lottery 90 Days Claim",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-12",
    updatedDate: "2026-11-12",
    readTime: "7 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    showRecentDraws: true,
    primaryCta: {
      href: "/documents-required-to-claim-kerala-lottery-prize",
      label: "See the Document Checklist",
      heading: "Preparing Form V?",
      description: "Every document you need before visiting the bank or lottery office.",
    },
    howTo: {
      name: "How to surrender a Kerala lottery winning ticket through a bank",
      steps: [
        "Verify the ticket number, series, lottery name and draw date against the official result.",
        "Choose an eligible bank branch and confirm it accepts lottery prize claims.",
        "Prepare the original ticket, PAN, Aadhaar, bank passbook copy and photograph.",
        "Complete Form V including the bank authorisation section.",
        "Write your name, address and signature on the reverse of the ticket.",
        "Submit everything at the bank within 90 days of the draw and keep the acknowledgement.",
      ],
    },
    tableOfContents: [
      { id: "verify-ticket", title: "1. Verify Your Winning Ticket" },
      { id: "eligible-bank", title: "2. Choose an Eligible Bank" },
      { id: "documents", title: "3. Collect the Documents" },
      { id: "form-v", title: "4. Complete Form V" },
      { id: "reverse-side", title: "5. Details on the Reverse Side" },
      { id: "submit-at-bank", title: "6. Submit the Ticket to the Bank" },
      { id: "verification", title: "7. Verification & Approval" },
      { id: "receive-money", title: "8. How You Receive the Prize Money" },
      { id: "deadline", title: "9. Submission Deadline" },
      { id: "safety", title: "10. Safety Tips" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Can I submit a Kerala lottery winning ticket through a bank?",
        answer:
          "Yes. Eligible winning tickets can be submitted through nationalised banks, scheduled commercial banks, Kerala Bank and urban cooperative banks, following the prescribed procedure.",
      },
      {
        question: "What is the minimum prize amount for submitting Form V?",
        answer: "Form V is required for prize claims above ₹10,000. It is not required for prizes below ₹10,000 under the amended rules.",
      },
      {
        question: "What is Form V in Kerala lottery?",
        answer:
          "Form V is the official application for claiming Kerala lottery prizes above ₹10,000. It contains the winner's personal details, ticket information, bank account details and declaration.",
      },
      {
        question: "What is the deadline for submitting a Kerala lottery winning ticket?",
        answer:
          "The original winning ticket must generally be surrendered within 90 days from the draw date. Certain delayed claims of ₹1 lakh or more may be considered within a further 60 days at the Government's discretion.",
      },
      {
        question: "Can I submit my winning ticket through any bank?",
        answer:
          "No. The rules specify eligible bank categories, and not every branch accepts lottery prize claims. Confirm the procedure with the branch before visiting.",
      },
      {
        question: "How does the bank receive the prize money?",
        answer:
          "In Form V the winner authorises the Director of State Lotteries to pay the approved prize to the designated bank branch, which then pays the winner.",
      },
      {
        question: "What happens if my lottery ticket is damaged?",
        answer:
          "Damaged, torn or mutilated tickets may face additional scrutiny or rejection. If authenticity is doubtful, the authorities may require further verification and, in certain cases, an affidavit in Form VIII.",
      },
      {
        question: "Can two people claim one Kerala lottery prize together?",
        answer: "Yes. Joint claims are permitted. The winners must submit their individual claim documents and a notarised affidavit in Form VI.",
      },
      {
        question: "What happens if the winner lives outside Kerala?",
        answer:
          "A claimant whose Aadhaar address is outside Kerala may need to submit an affidavit in Form VII, sworn before and attested by a Notary, along with the original ticket and other documents.",
      },
    ],
  },
  {
    slug: "why-online-kerala-lottery-ticket-sales-are-illegal",
    coverImage: "/blog/why-online-kerala-lottery-ticket-sales-are-illegal.jpg",
    coverAlt: "Original Suvarna Keralam SK-77 printed lottery ticket next to a phone offering online Kerala lottery tickets, crossed out as illegal",
    title: "Why Online Ticket Sales for Kerala Lotteries Are Strictly Illegal",
    metaTitle: "Is Buying Kerala Lottery Online Legal? Why Online Sales Are Illegal",
    description:
      "Kerala lottery tickets cannot be sold online, on WhatsApp or through apps under the 2024 amended rules. Learn the risks of online sellers, how tickets are officially sold, how to claim prizes and how to report fraud.",
    category: "Safety Guide",
    tags: [
      "Kerala Lottery Online",
      "Buy Kerala Lottery Online",
      "Kerala Lottery WhatsApp Scam",
      "Kerala Paper Lotteries Rules 2024",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-10",
    updatedDate: "2026-11-10",
    readTime: "7 min read",
    author: { name: FOUNDER.name, role: FOUNDER.role, avatar: FOUNDER.avatar },
    featured: false,
    showRecentDraws: true,
    primaryCta: {
      href: "/how-to-find-fake-kerala-lottery-tickets",
      label: "Spot a Fake Ticket",
      heading: "Got a Ticket Online?",
      description: "10 checks to find fake or altered Kerala lottery tickets before you trust them.",
    },
    tableOfContents: [
      { id: "why-prohibited", title: "1. Why Online Sales Are Prohibited" },
      { id: "department-stand", title: "2. What the Lottery Department Says" },
      { id: "risks", title: "3. Risks of Buying Online" },
      { id: "official-distribution", title: "4. Official Ticket Distribution" },
      { id: "fake-ads", title: "5. Fake Lottery Advertisements" },
      { id: "results-vs-buying", title: "6. Checking Results vs Buying Tickets" },
      { id: "claim-prize", title: "7. Claiming Prizes" },
      { id: "claim-documents", title: "8. Documents for Prize Claims" },
      { id: "report", title: "9. Reporting Unauthorised Sales" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Is selling Kerala lottery tickets online illegal?",
        answer:
          "Kerala's 2024 amended lottery rules prohibit selling Kerala lottery tickets, their numbers or images through communication devices, computers and social media. Only original printed ticket sales through permitted channels are allowed.",
      },
      {
        question: "Can I purchase Kerala lottery tickets through WhatsApp?",
        answer: "No. WhatsApp is not an authorised channel. Buy original physical tickets from authorised agents and sellers.",
      },
      {
        question: "Can I check Kerala lottery results online?",
        answer: "Yes. Result information is available online, but checking results is different from buying tickets electronically.",
      },
      {
        question: "Are Kerala lottery tickets available through mobile applications?",
        answer:
          "The Kerala State Lotteries Department has not authorised anyone to sell its paper lottery tickets through mobile applications. Be cautious of apps claiming official online sales.",
      },
      {
        question: "Can I receive a Kerala lottery prize using a digital ticket image?",
        answer: "No. A digital image cannot replace the original physical winning ticket, which must be submitted for verification.",
      },
      {
        question: "What is the deadline for claiming a Kerala lottery prize?",
        answer:
          "The general deadline is 90 days from the draw date under the Kerala Paper Lotteries (Regulation) Amendment Rules, 2024. Limited provisions exist for certain delayed claims.",
      },
      {
        question: "What should I do if someone took money promising an online Kerala lottery ticket?",
        answer:
          "Stop further payments, save the transaction details and messages, and report the fraud on the National Cyber Crime Reporting Portal or helpline 1930.",
      },
    ],
  },
  {
    slug: "what-happens-if-you-lose-kerala-lottery-ticket",
    coverImage: "/blog/what-happens-if-you-lose-kerala-lottery-ticket.jpg",
    coverAlt: "A wallet and a lost Kerala lottery ticket under a magnifying glass with question marks",
    title: "What Happens If You Lose Your Kerala Lottery Ticket?",
    metaTitle: "Lost Kerala Lottery Ticket? Can You Still Claim the Prize",
    description:
      "Lost your Kerala lottery ticket? Learn whether you can claim a prize without the original ticket, if a photocopy or screenshot works, what to do right away, and how to protect your ticket.",
    category: "Claim Guide",
    tags: [
      "Lost Kerala Lottery Ticket",
      "Claim Prize Without Ticket",
      "Lottery Ticket Photocopy",
      "Kerala Lottery Prize Claim Rules",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-06",
    updatedDate: "2026-11-06",
    readTime: "5 min read",
    author: {
      name: FOUNDER.name,
      role: FOUNDER.role,
      avatar: FOUNDER.avatar,
    },
    featured: false,
    primaryCta: {
      href: "/how-to-claim-kerala-lottery-prize",
      label: "Read the Prize Claim Guide",
      heading: "Still Have Your Ticket?",
      description: "Documents, offices and the 90-day deadline for claiming a Kerala lottery prize.",
    },
    howTo: {
      name: "What to do if your Kerala lottery ticket is lost",
      steps: [
        "Search your wallet, bag, clothes, vehicle and other usual places carefully.",
        "Note the lottery name, draw number, series and ticket number from any photo or record you have.",
        "Visit or contact your nearest District Lottery Office and explain what happened.",
        "File a police complaint if you believe the ticket was stolen and keep a copy.",
        "Keep all photographs, messages and records that support your explanation.",
      ],
    },
    tableOfContents: [
      { id: "what-happens", title: "What Happens If You Lose Your Ticket?" },
      { id: "can-you-still-claim", title: "Lost Ticket: Can You Still Claim the Prize?" },
      { id: "what-to-do", title: "What to Do If Your Ticket Is Lost" },
      { id: "claim-without-ticket", title: "Can I Claim a Prize Without the Ticket?" },
      { id: "photocopy", title: "Can I Claim With a Photocopy?" },
      { id: "claim-rules", title: "Prize Claim Rules You Should Know" },
      { id: "protect-ticket", title: "How to Protect Your Original Ticket" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Can I get a replacement for a lost Kerala lottery ticket?",
        answer:
          "There is no standard replacement process for a lost winning ticket under the published prize claim rules. The original ticket is required for claiming the prize.",
      },
      {
        question: "Can I claim a prize using a screenshot of my lottery ticket?",
        answer:
          "No. A screenshot may help you remember the ticket details, but it cannot replace the original physical ticket.",
      },
      {
        question: "What should I do if someone steals my winning ticket?",
        answer:
          "Report the theft to the police and contact the nearest District Lottery Office. Keep all available purchase details and evidence. A complaint does not guarantee prize payment.",
      },
      {
        question: "Is a photocopy enough to claim Kerala lottery prize money?",
        answer:
          "No. A photocopy is a supporting document. The original winning ticket must also be submitted.",
      },
      {
        question: "Can I claim my prize if the ticket is damaged?",
        answer:
          "Damaged, torn or mutilated tickets may face rejection. The applicable rules provide limited scope for certain torn tickets to be examined and accepted if their genuineness is established. Contact the lottery office before making a claim.",
      },
    ],
  },
  {
    slug: "pooja-bumper-lottery-2026",
    coverImage: "/blog/pooja-bumper-lottery-2026.jpg",
    coverAlt: "Kerala Pooja Bumper BR-112 2026 golden ticket with a ₹12 crore first prize beside a traditional nilavilakku lamp",
    title: "Pooja Bumper Lottery 2026 (BR-112): Ticket Price, Prize Structure, Draw Date & Result",
    metaTitle: "Pooja Bumper 2026 BR-112: ₹12 Crore Prize, ₹300 Ticket, Draw {{drawDateShort}}",
    description:
      "Kerala Pooja Bumper 2026 (BR-112) guide: ₹12 crore first prize, ₹300 ticket price, JA–JE series, full prize chart (₹39.11 crore total), draw date & time, how to check the result, tax and how to claim.",
    category: "Bumper Guide",
    tags: [
      "Pooja Bumper 2026",
      "Pooja Bumper BR-112",
      "Pooja Bumper Lottery Result",
      "Pooja Bumper Ticket Price",
      "Pooja Bumper Prize Structure",
      "Kerala Bumper Lottery",
      "Kerala Lottery Results Today",
    ],
    publishedDate: "2026-11-05",
    updatedDate: "2026-11-05",
    readTime: "7 min read",
    author: {
      name: FOUNDER.name,
      role: FOUNDER.role,
      avatar: FOUNDER.avatar,
    },
    featured: true,
    relatedLotteryCodes: ["PB"],
    drawLotteryCode: "PB",
    primaryCta: {
      href: "{{drawUrl}}",
      label: "Pooja Bumper {{drawDateShort}} Result",
      heading: "Pooja Bumper BR-112 Draw",
      description: "Live result on {{drawDate}} at {{drawTime}} IST. ₹12 Crore 1st prize.",
    },
    howTo: {
      name: "How to check the Pooja Bumper 2026 lottery result",
      steps: [
        "Open the Pooja Bumper BR-112 result page for {{drawDate}} on Kerala Lottery Results Today, or the official Kerala State Lotteries website.",
        "Select the Pooja Bumper 2026 draw.",
        "Open the official result list or Gazette PDF.",
        "Match your complete ticket number and series (JA, JB, JC, JD or JE).",
        "Confirm the prize category before starting a claim.",
      ],
    },
    tableOfContents: [
      { id: "quick-answer", title: "Quick Answer: Pooja Bumper 2026 at a Glance" },
      { id: "what-is-pooja-bumper", title: "What Is Kerala Pooja Bumper Lottery?" },
      { id: "ticket-price-prizes", title: "Ticket Price & Complete Prize Details" },
      { id: "check-results", title: "How to Check Pooja Bumper Results Online" },
      { id: "draw-date-time", title: "Draw Date, Time & Prize Structure" },
      { id: "buy-tickets", title: "How to Buy Pooja Bumper Tickets" },
      { id: "first-prize-tax", title: "First Prize Money & Tax Details" },
      { id: "claim-prize", title: "How to Claim Pooja Bumper Prize Money" },
      { id: "rules", title: "Rules and Regulations" },
      { id: "official-results", title: "Where to Check Official Results" },
      { id: "conclusion", title: "Conclusion" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "When is the Pooja Bumper 2026 draw?",
        answer:
          "The Kerala Pooja Bumper 2026 (BR-112) draw is scheduled for {{drawDate}} at {{drawTime}} IST in Thiruvananthapuram. The live result is published on the Pooja Bumper {{drawDate}} result page at Kerala Lottery Results Today. Always confirm the schedule with the official Kerala State Lotteries notification.",
      },
      {
        question: "What is the Pooja Bumper 2026 first prize and ticket price?",
        answer:
          "The Pooja Bumper 2026 (BR-112) first prize is ₹12 crore for one winner. The ticket price is ₹300, and tickets are issued in five series: JA, JB, JC, JD and JE. Total prize money announced is ₹39,11,20,000.",
      },
      {
        question: "How can I check my Pooja Bumper ticket number?",
        answer:
          "Open the Pooja Bumper 2026 result page or the official Kerala lottery website, download the result PDF and compare your complete ticket number and series. Do not rely on a partial number match.",
      },
      {
        question: "How much will the Pooja Bumper first prize winner actually receive?",
        answer:
          "Lottery winnings in India are taxed under Section 115BB of the Income Tax Act at 30% plus applicable surcharge and cess, with tax deducted at source. Agent commission is also deducted, so the take-home amount is significantly lower than ₹12 crore. Consult a tax professional for individual guidance.",
      },
      {
        question: "Can people from other states buy Kerala lottery tickets?",
        answer:
          "Kerala lottery sales and participation are governed by applicable state and central regulations. Buyers should check the current legal requirements before purchasing tickets.",
      },
      {
        question: "What documents are needed to claim a Pooja Bumper prize?",
        answer:
          "Generally, winners need the original signed ticket, completed claim form, identity proof, address proof, PAN card and bank details. Additional documents may be required depending on the prize category.",
      },
      {
        question: "Where can I find Pooja Bumper winning numbers?",
        answer:
          "Official winning numbers are published by the Kerala State Lotteries Department. Kerala Lottery Results Today also publishes the live Pooja Bumper 2026 result, full prize chart and Result PDF on its {{drawDate}} result page.",
      },
    ],
  },
  {
    slug: "how-to-claim-kerala-lottery-prize",
    coverImage: "/blog/how-to-claim-kerala-lottery-prize.jpg",
    coverAlt: "Kerala lottery prize claim checklist on a clipboard with a verified stamp, a winning ticket, a bank and rupee coins",
    title: "How to Claim Kerala Lottery Prize: Complete Step-by-Step Guide",
    metaTitle: "How to Claim Kerala Lottery Prize: Complete Step-by-Step Guide",
    description:
      "How to claim a Kerala lottery prize safely: the step-by-step claim procedure, required documents, authorized claim offices, payment methods, deadlines, and anti-fraud tips.",
    category: "Claim Guide",
    tags: [
      "Kerala Lottery Claim",
      "Lottery Prize Money",
      "Claim Documents",
      "Kerala Lottery Results Today",
      "Lottery Office",
    ],
    publishedDate: "2026-11-02",
    updatedDate: "2026-11-02",
    readTime: "6 min read",
    author: {
      name: FOUNDER.name,
      role: FOUNDER.role,
      avatar: FOUNDER.avatar,
    },
    featured: false,
    tableOfContents: [
      { id: "what-to-do-after-winning", title: "What to Do After Winning" },
      { id: "how-to-claim-general", title: "How to Claim Kerala Lottery" },
      { id: "prize-claim-process", title: "Prize Claim Process" },
      { id: "claim-documents", title: "Essential Claim Documents" },
      { id: "claim-prize-money", title: "How to Claim Prize Money" },
      { id: "where-to-claim", title: "Where to Claim Kerala Lottery Prize" },
      { id: "claim-deadline", title: "Prize Claim Deadline (90 Days)" },
      { id: "claim-safely", title: "How to Claim Safely & Avoid Scams" },
      { id: "ticket-verification", title: "What Happens During Ticket Verification?" },
      { id: "prize-categories", title: "Procedure by Prize Categories" },
      { id: "final-checklist", title: "Final Checklist Before Claiming" },
      { id: "faqs", title: "Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "How can I claim a Kerala lottery prize?",
        answer:
          "To claim a prize, first verify the winning ticket against the official Kerala Lottery Gazette result notification. Keep the original ticket safe without folding or writing on it, prepare the required documents (identity proof, PAN, bank details, claim form), and submit the claim through the appropriate authorized channel based on the prize amount.",
      },
      {
        question: "What documents are needed to claim a Kerala lottery prize?",
        answer:
          "The required Kerala lottery claim documents include: 1) Original winning lottery ticket signed on both sides, 2) Valid government identity proof (Aadhaar, Voter ID, Passport, or Driving License), 3) PAN card copy, 4) Bank account passbook or cancelled cheque with IFSC details, 5) Passport-size photographs attested by a Gazetted Officer/Notary (for high-value prizes), and 6) Filled official claim application form.",
      },
      {
        question: "How to claim Kerala lottery prize money?",
        answer:
          "To claim Kerala lottery prize money, verify your ticket and submit your claim to the designated lottery office or authorized bank. After identity and physical ticket forensic verification, the prize amount is calculated minus applicable TDS (30% on amounts above ₹10,000) and transferred directly to your bank account via NEFT/RTGS.",
      },
      {
        question: "Where to claim Kerala lottery prize?",
        answer:
          "Where to claim depends on the prize amount: Prizes up to ₹5,000 can be claimed directly from any authorized lottery agency. Prizes between ₹5,000 and ₹1,00,000 can be claimed at District Lottery Offices or Sub-Treasuries. Prizes above ₹1 Lakh (including 1st Prize and Bumper Jackpots) must be submitted to the Directorate of Kerala State Lotteries at Vikas Bhavan, Thiruvananthapuram, or through nationalized/scheduled banks.",
      },
      {
        question: "What is the Kerala lottery prize claim deadline?",
        answer:
          "A winning ticket must be surrendered within 90 days from the date of the draw (raised from 30 days by the 2024 amendment to the Kerala Paper Lotteries Rules). For a prize of ₹1 lakh or more, a late claim within a further 60 days may still be paid at the Government's discretion on a request with valid reasons to the Director of State Lotteries, but winners are strongly advised to start the claim immediately.",
      },
      {
        question: "Can I claim a prize without the original ticket?",
        answer:
          "No, the original physical winning ticket is mandatory to claim any Kerala lottery prize. Duplicate copies, photocopies, scans, or photos on smartphones are strictly not accepted. If the ticket is damaged or torn, it must be referred to the Directorate for forensic verification.",
      },
    ],
  },
];

export function getAllBlogs(): BlogPost[] {
  return BLOG_POSTS;
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug);
}

export function getFeaturedBlog(): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.featured) ?? BLOG_POSTS[0];
}

export function getRecentBlogs(limit: number = 5): BlogPost[] {
  return BLOG_POSTS.slice(0, limit);
}

const DRAW_TOKEN = /\{\{(drawDate|drawDateShort|drawTime|drawUrl)\}\}/g;

/** Fills {{drawDate}}-style tokens in every string field of a post. */
export const resolveBlogPost = (post: BlogPost, draw: BlogDrawContext | null): BlogPost => {
  const values: Record<string, string> = {
    drawDate: draw?.dateLong ?? "the date announced by the Kerala State Lotteries Department",
    drawDateShort: draw?.dateShort ?? "TBA",
    drawTime: draw?.drawTime ?? "2:00 PM",
    drawUrl: draw?.url ?? "/lotteries",
  };
  const fill = (value: unknown): unknown => {
    if (typeof value === "string") return value.replace(DRAW_TOKEN, (_, key: string) => values[key] ?? "");
    if (Array.isArray(value)) return value.map(fill);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v)]));
    }
    return value;
  };
  return fill(post) as BlogPost;
};

/** Words too common across every guide to signal topical relatedness. */
const RELATED_STOPWORDS = new Set([
  "kerala", "lottery", "lotteries", "ticket", "tickets", "results", "today", "the", "a", "an", "to", "of", "on",
  "and", "for", "how", "what", "why", "is", "are", "you", "your", "it", "in", "with", "through",
]);

const topicWords = ({ title, tags }: BlogPost): Set<string> =>
  new Set(
    `${title} ${tags.join(" ")}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length > 2 && !RELATED_STOPWORDS.has(word)),
  );

/**
 * "More guides" for the bottom of a post: ranked by shared tags, category and topic words,
 * newest first on ties, so every post (including new ones) always gets `limit` suggestions.
 */
export const getRelatedBlogs = (slug: string, limit = 3): BlogPost[] => {
  const current = getBlogBySlug(slug);
  if (!current) return BLOG_POSTS.slice(0, limit);
  const currentTags = new Set(current.tags.map((tag) => tag.toLowerCase()));
  const currentWords = topicWords(current);

  return BLOG_POSTS.filter((post) => post.slug !== slug)
    .map((post, index) => {
      const sharedTags = post.tags.filter((tag) => currentTags.has(tag.toLowerCase())).length;
      const sharedWords = [...topicWords(post)].filter((word) => currentWords.has(word)).length;
      const sameCategory = post.category === current.category ? 1 : 0;
      return { post, index, score: sharedTags * 3 + sameCategory * 2 + sharedWords };
    })
    .sort((a, b) => b.score - a.score || b.post.publishedDate.localeCompare(a.post.publishedDate) || a.index - b.index)
    .slice(0, limit)
    .map(({ post }) => post);
};

/** Blog guides that should be cross-linked from a lottery's draw pages. */
export const getBlogsForLottery = (lotteryCode: string): BlogPost[] =>
  BLOG_POSTS.filter((b) => b.relatedLotteryCodes?.includes(lotteryCode) ?? false);
