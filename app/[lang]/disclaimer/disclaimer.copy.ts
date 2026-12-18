/**
 * Disclaimer text. Server only: imported by page.tsx alone.
 * Act and rule names, section numbers and notification numbers stay exactly as in English.
 */
import type { Locale } from "@/lib/i18n/config";
import type { LegalCopy } from "../_legal/LegalDocument";

const en: LegalCopy = {
  intro: [
    "Welcome to our Kerala Lottery Results website. The information provided on this website is intended for general informational and educational purposes only. Our main objective is to help visitors access Kerala lottery results, winning numbers, prize details, draw schedules, and other lottery-related information in a simple and convenient manner.",
    "Although we make reasonable efforts to provide clear, accurate, and updated information, we do not guarantee that all the content published on this website is always complete, accurate, reliable, or up to date. Visitors are advised to independently verify all lottery-related information through the official sources before making any decisions based on the information available here.",
    "By accessing and using this website, you acknowledge that you have read, understood, and agreed to the terms mentioned in this Disclaimer.",
  ],
  sections: [
    {
      heading: "No Official Affiliation with the Kerala Government",
      blocks: [
        "Our website is an independent information platform and is not affiliated with, associated with, authorised by, sponsored by, or officially connected to the Government of Kerala or the Kerala State Lotteries Department.",
        "We are not an official government website, and we do not represent any government authority or lottery department. The name Kerala Lottery is used only to describe the subject of the information provided on this website.",
        "Visitors should always refer to the official Kerala State Lotteries Department website and government publications for authentic announcements, official lottery results, and other authoritative information.",
      ],
    },
    {
      heading: "No Lottery Ticket Sales or Distribution (1998 Act & 2005 Rules)",
      blocks: [
        "Our website does not sell, purchase, distribute, or promote the sale of Kerala lottery tickets or any other lottery tickets. We operate strictly as an independent information publisher in alignment with Indian statutory law.",
        "Under the Lotteries (Regulation) Act, 1998 (Central Act No. 17 of 1998), only State Governments may organize or conduct lotteries under strict statutory conditions (Sections 3 and 4). Under Section 7(3) of the Act, acting as an unauthorized promoter, agent, seller, or purchaser of illegal lottery tickets is a cognizable and non-bailable offence (Section 8) punishable with rigorous imprisonment of up to two years, a fine, or both.",
        "Under the Kerala Paper Lotteries (Regulation) Rules, 2005 and Kerala Government notification S.R.O. No. 34/2005, computerized and online lottery ticket sales are strictly prohibited in Kerala. Valid Kerala State Lottery tickets exist exclusively as physical paper tickets sold offline by registered agents within Kerala, and winning tickets must be verified against the official Kerala Government Gazette and surrendered within the 90-day claim period.",
        "We do not participate in lottery ticket transactions, draw operations, prize distribution, or payment collection, and we never request ticket purchase fees or registration charges.",
      ],
    },
    {
      heading: "Official Lottery Results Verification",
      blocks: [
        "We make reasonable efforts to publish lottery-related information based on available sources. However, there may be occasional errors, technical issues, delays, or differences between the information displayed on our website and official government records.",
        "Therefore, visitors must independently verify all winning numbers, prize amounts, ticket details, and prize eligibility through the official Kerala Government Gazette and announcements published by the Kerala State Lotteries Department.",
        "The official government records shall always be considered the final and authoritative source for confirming lottery results and winning claims.",
        { note: "⚠️ Our website should not be treated as an official source for confirming lottery winnings or claiming prizes." },
      ],
    },
    {
      heading: "Accuracy and Updates of Information",
      blocks: [
        "We strive to maintain the quality and accuracy of the information published on our website. However, we cannot guarantee that every article, result, announcement, or update will always be free from errors or omissions.",
        "Lottery information may change, and updates may not always appear on our website immediately after official announcements.",
        "We reserve the right to update, modify, correct, or remove website content at any time without prior notice. Visitors are encouraged to check official sources regularly to obtain the latest and most accurate information.",
      ],
    },
    {
      heading: "No Guarantee of Lottery Winnings",
      blocks: [
        "All lottery results are based on chance. Our website does not predict lottery results, guarantee winning numbers, or promise that any visitor will win a lottery prize.",
        "Any information published about previous results, winning numbers, prize categories, or lottery trends should not be interpreted as a prediction of future lottery outcomes.",
        "We do not encourage visitors to spend money on lottery tickets based on previously published results or any information available on this website.",
        "Visitors are encouraged to participate responsibly, understand the risks involved, and make their own informed decisions.",
      ],
    },
    {
      heading: "Limitation of Liability",
      blocks: [
        "By using this website, visitors acknowledge that the information is provided for general informational purposes only.",
        "We shall not be held responsible for any direct or indirect loss, damage, financial loss, or inconvenience arising from:",
        [
          "Errors, inaccuracies, or omissions in published lottery information.",
          "Delays in updating lottery results or announcements.",
          "Decisions made based on information available on this website.",
          "Differences between our published information and official government records.",
          "Losses arising from lottery ticket purchases or participation.",
          "Technical interruptions, website downtime, or temporary unavailability.",
        ],
        "Visitors are responsible for independently verifying all information before relying on it.",
      ],
    },
    {
      heading: "External Website Links",
      blocks: [
        "Our website may contain links to external websites, including official government websites and other third-party information sources, to help visitors access additional information.",
        "These external websites are not controlled or maintained by us. We are not responsible for the accuracy, availability, privacy policies, security, or content of any third-party websites.",
        "Visiting external websites through links provided on our platform is entirely at the visitor's own discretion. We recommend reviewing the terms and privacy policies of external websites before using their services.",
      ],
    },
    {
      heading: "Age Restriction (18+) and Responsible Use",
      blocks: [
        "Content on this website is intended strictly for adults aged 18 years and older. Lottery participation involves financial risk, and there is no guarantee of winning a prize.",
        "Visitors should avoid making financial commitments or important decisions based solely on lottery-related information. We do not encourage excessive lottery participation, borrowing money to buy tickets, or unrealistic expectations about winning.",
        "Our website is intended only to provide general information and does not offer financial advice, investment advice, or guaranteed winning strategies.",
      ],
    },
    {
      heading: "Copyright and Website Content",
      blocks: [
        "All original text, website content, design elements, and other materials published on this website are intended for informational purposes.",
        "Visitors may not reproduce, republish, distribute, or commercially use our original website content without appropriate permission, except where permitted by applicable law.",
        "Names, trademarks, logos, and other identifying materials belonging to government departments or third parties remain the property of their respective owners. Their appearance or mention on this website does not imply any official partnership, sponsorship, or endorsement.",
      ],
    },
    {
      heading: "Changes to This Disclaimer",
      blocks: [
        "We reserve the right to revise, update, or modify this Disclaimer whenever necessary to reflect changes in our website operations, content practices, or applicable requirements.",
        "Any changes will be published on this page. Visitors are encouraged to review this page periodically to stay informed about our Disclaimer and website policies.",
        "Continued use of our website after changes are published indicates acceptance of the updated Disclaimer, to the extent permitted by applicable law.",
      ],
    },
    {
      heading: "Contact Us",
      blocks: [
        "If you have any questions, concerns, or suggestions regarding this Disclaimer or the information published on our website, please visit our <contact>Contact Us</contact> page.",
        "We welcome genuine feedback and correction requests from our visitors and will make reasonable efforts to review them.",
      ],
    },
  ],
  closing:
    "Thank you for visiting our Kerala Lottery Results website. We appreciate your understanding and encourage you to verify all lottery results through official government sources before making any decisions.",
};

export const DISCLAIMER_COPY: Record<Locale, LegalCopy> = { en };
