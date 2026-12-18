import { FOUNDER } from "@/lib/siteAuthor";
import { defineMessages } from "../define";

/**
 * /about page. English founder fields come from lib/siteAuthor (single source of truth);
 * Tags: <b> bold, <site> official site link, <mail> email
 * link, <link> internal link. {name} is the founder's name (never translated).
 */
export const about = defineMessages({
  en: {
    metaTitle: "About Us",
    metaDescription:
      "About Kerala Lottery Result Today: an independent information website that makes Kerala lottery results, winning numbers, draw schedules and prize details simple to find and understand.",
    heroBadge: "Independent information website",
    heading: "About Us",
    heroIntro:
      "We are an independent information website dedicated to helping users easily and quickly access Kerala lottery results, draw information, winning numbers, and prize details. Our primary objective is to provide users with important lottery-related information, including Kerala Lottery Results Today, in a simple, clear, and convenient manner.",
    ctaTodayResults: "Today's Results",
    ctaCheckTicket: "Check Your Ticket",
    whyIntro:
      "Many people in Kerala check lottery results every day. However, finding accurate information and understanding the required results can sometimes be difficult. Understanding this need, we have developed our website to provide relevant lottery-related information in one place, making it easier for users to find the information they are looking for.",
    tocAria: "On this page",
    founderHeading: "Who Runs This Site",
    missionHeading: "Our Mission",
    tocOffer: "What We Offer",
    tocSourcing: "How We Source Results",
    correctionsHeading: "Corrections Policy",
    tocAccuracy: "Accuracy",
    tocIndependent: "Independence",
    tocResponsible: "Responsible Use",
    tocContact: "Contact",
    founderPhotoAlt: "{name}, {role} of Kerala Lottery Result Today",
    founderRole: FOUNDER.role,
    founderExpertise: FOUNDER.expertise,
    founderLocation: FOUNDER.location,
    founderShortBio: FOUNDER.shortBio,
    founderBio1: FOUNDER.bio[0],
    founderBio2: FOUNDER.bio[1],
    founderBio3: FOUNDER.bio[2],
    emailLabel: "Email:",
    sourcingHeading: "How We Source and Verify Results",
    sourcingLive:
      "<b>Live draw.</b> Draws are held by the Kerala State Lotteries Department at Gorky Bhavan, Thiruvananthapuram (3:00 PM for weekly lotteries, 2:00 PM for bumpers). We follow the live draw and publish the first prize and early tiers as they are announced, marked as provisional.",
    sourcingOfficial:
      "<b>Official result.</b> When the department publishes its official result sheet on <site>statelottery.kerala.gov.in</site>, every prize tier on our page is compared with it number by number, and any difference is corrected.",
    sourcingCheck:
      "<b>Second check.</b> Ticket numbers are entered in a structured format and checked automatically for impossible values (wrong length, duplicate entries, missing tiers) before the page is updated.",
    sourcingGazette:
      "<b>Gazette remains final.</b> The Kerala Government Gazette is the only legal record of results. Our pages and Result PDFs are reference copies to help you find your number quickly.",
    corrections1:
      "If you find a wrong number, date, prize amount or any other error, email <mail>{email}</mail> with the page link and what should change. Please include the official source if you have it.",
    corrections2:
      "Errors in winning numbers are treated as urgent: they are checked against the official result and fixed as soon as they are confirmed, normally the same day. Other corrections are reviewed within 3 working days. Significant corrections to guides are noted on the page with the date of the change.",
    correctionsHandledBy: "Corrections are handled by {name}, founder & editor.",
    mission1:
      "Our main mission is to make lottery-related information easily accessible to the public. We aim to provide a convenient browsing experience where users can find the information they need without spending too much time searching across different sources.",
    mission2:
      "We give importance to clarity, information accuracy, user convenience, and responsible information sharing. We strive to present lottery results in an understandable format and remind users of the importance of verifying all winning information through official sources.",
    principleClarity: "Clarity",
    principleAccuracy: "Information accuracy",
    principleConvenience: "User convenience",
    principleResponsible: "Responsible sharing",
    offerHeading: "Information Available on Our Website",
    offerIntro:
      "Our website publishes various types of lottery-related information that may be useful to visitors. Some of the important information available on our website includes:",
    offer1Title: "Kerala Lottery Results Today",
    offer1Text:
      "We publish information to help users easily find the latest Kerala lottery results. Our content includes winning numbers, prize details, and relevant draw information, presented in a simple and understandable format.",
    offer2Title: "Daily Kerala Lottery Results",
    offer2Text:
      "We aim to provide users with information related to different lottery draws conducted in Kerala. The published information is organised in a clear format so that visitors can easily access and understand the results.",
    offer3Title: "Lottery Draw Information",
    offer3Text:
      "Our website may also include general information about different lottery draws, draw dates, schedules, and announcements related to lottery results. This helps visitors stay informed about relevant lottery-related updates.",
    offer4Title: "Winning Numbers and Prize Details",
    offer4Text:
      "We present information about winning numbers and prize categories in an organised manner to help users understand and check the published lottery results conveniently.",
    accuracyHeading: "Information Accuracy and Reliability",
    accuracy1:
      "We understand the importance of providing accurate information to our visitors. Therefore, we make reasonable efforts to review the available information before publishing lottery-related updates and results on our website.",
    accuracy2:
      "However, errors, delays, or changes in published information may occasionally occur. For this reason, visitors should not rely solely on the information available on our website for final confirmation.",
    accuracyNote:
      "To verify lottery winnings and prize eligibility, users should refer to the official announcements of the Kerala State Lotteries Department and the official Kerala Government Gazette. Information published through official government records should always be considered final and authoritative.",
    independentHeading: "We Are an Independent Information Website",
    independent1:
      "Our website is not an official website of the Government of Kerala or the Kerala State Lotteries Department. We are not officially affiliated with, associated with, or endorsed by either of these organisations.",
    independent2:
      "We operate as an independent information platform that provides general lottery-related information to the public. We do not sell, purchase, or distribute lottery tickets. We are not involved in conducting lottery draws or distributing lottery prizes.",
    independent3:
      "Our purpose is solely to make publicly relevant lottery information easier for users to access and understand.",
    weAre: "We are",
    weAreNot: "We are not",
    weAre1: "An independent information platform",
    weAre2: "Focused on making lottery information easy to access",
    weAre3: "Free to browse, with no registration or fees",
    weAreNot1: "An official Government of Kerala or Kerala State Lotteries Department website",
    weAreNot2: "Selling, purchasing, or distributing lottery tickets",
    weAreNot3: "Conducting lottery draws or distributing prizes",
    uxHeading: "User-Friendly Website Experience",
    ux1: "We aim to make our website simple and convenient for visitors of all backgrounds. We give importance to a clean website layout, easy navigation, and clearly presented content so that users can quickly find the information they need.",
    ux2: "We also strive to provide a convenient browsing experience across different devices, including mobile phones, tablets, and desktop computers. Our goal is to make accessing Kerala lottery-related information easier, regardless of the device visitors use.",
    deviceMobile: "Mobile",
    deviceTablet: "Tablet",
    deviceDesktop: "Desktop",
    responsibleHeading: "Responsible Use of Information",
    responsible1:
      "Purchasing lottery tickets and participating in lotteries are personal decisions. Our website does not guarantee lottery winnings or provide any information that promises a guaranteed prize. Lottery results are based on chance.",
    responsible2:
      "We encourage visitors to exercise caution when making financial decisions and to verify all winning numbers and prize details using official government sources. Users should always refer to the relevant official documents before making any decisions based on lottery results.",
    readDisclaimer: "Read our full <link>Disclaimer</link> for more details.",
    contactHeading: "Contact Us",
    contact1:
      "We value the opinions, feedback, and suggestions of our website visitors. If you have questions about the information published on our website, suggestions for improvement, correction requests, or general enquiries, email <mail>{email}</mail> or visit our Contact Us page. Messages are read by {name} in {locality}, Kerala.",
    contact2:
      "Feedback from our visitors helps us improve our website content and provide a better browsing experience. We appreciate every suggestion that helps us make our platform more useful and informative.",
    contactCta: "Go to Contact Us",
    commitmentHeading: "Our Commitment",
    commitment1:
      "We remain committed to providing lottery-related information in a simple, clear, and responsible manner. Transparency, content clarity, user convenience, and responsible information sharing are the key principles that guide our website.",
    commitment2:
      "We will continue our efforts to make our website a useful independent information source for people looking to access Kerala lottery results and related information.",
    commitmentThanks: "Thank you for visiting our website and placing your trust in us!",
  },
});
