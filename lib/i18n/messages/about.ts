import { FOUNDER } from "@/lib/siteAuthor";
import { defineMessages } from "../define";

/**
 * /about page. English founder fields come from lib/siteAuthor (single source of truth);
 * the other languages translate them. Tags: <b> bold, <site> official site link, <mail> email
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
  ml: {
    metaTitle: "ഞങ്ങളെക്കുറിച്ച്",
    metaDescription:
      "Kerala Lottery Result Today-യെക്കുറിച്ച്: കേരള ലോട്ടറി ഫലം, വിജയ നമ്പറുകൾ, നറുക്കെടുപ്പ് സമയക്രമം, സമ്മാന വിവരങ്ങൾ എന്നിവ എളുപ്പം കണ്ടെത്താനും മനസ്സിലാക്കാനും സഹായിക്കുന്ന ഒരു സ്വതന്ത്ര വിവര വെബ്സൈറ്റ്.",
    heroBadge: "സ്വതന്ത്ര വിവര വെബ്സൈറ്റ്",
    heading: "ഞങ്ങളെക്കുറിച്ച്",
    heroIntro:
      "കേരള ലോട്ടറി ഫലങ്ങൾ, നറുക്കെടുപ്പ് വിവരങ്ങൾ, വിജയ നമ്പറുകൾ, സമ്മാന വിവരങ്ങൾ എന്നിവ എളുപ്പത്തിലും വേഗത്തിലും കാണാൻ സഹായിക്കുന്ന ഒരു സ്വതന്ത്ര വിവര വെബ്സൈറ്റാണ് ഞങ്ങൾ. ഇന്നത്തെ കേരള ലോട്ടറി ഫലം ഉൾപ്പെടെ ലോട്ടറിയുമായി ബന്ധപ്പെട്ട പ്രധാന വിവരങ്ങൾ ലളിതവും വ്യക്തവും സൗകര്യപ്രദവുമായ രീതിയിൽ നൽകുക എന്നതാണ് ഞങ്ങളുടെ പ്രധാന ലക്ഷ്യം.",
    ctaTodayResults: "ഇന്നത്തെ ഫലങ്ങൾ",
    ctaCheckTicket: "ടിക്കറ്റ് പരിശോധിക്കുക",
    whyIntro:
      "കേരളത്തിൽ ഒട്ടേറെ പേർ ദിവസവും ലോട്ടറി ഫലം നോക്കുന്നു. എന്നാൽ കൃത്യമായ വിവരം കണ്ടെത്താനും ആവശ്യമായ ഫലം മനസ്സിലാക്കാനും ചിലപ്പോൾ ബുദ്ധിമുട്ടാണ്. ഈ ആവശ്യം മനസ്സിലാക്കി, ലോട്ടറിയുമായി ബന്ധപ്പെട്ട വിവരങ്ങൾ ഒരിടത്ത് ലഭ്യമാക്കാനാണ് ഞങ്ങൾ ഈ വെബ്സൈറ്റ് ഒരുക്കിയത്. ഇതുവഴി ആവശ്യമുള്ള വിവരം എളുപ്പത്തിൽ കണ്ടെത്താം.",
    tocAria: "ഈ പേജിൽ",
    founderHeading: "ഈ സൈറ്റ് നടത്തുന്നത് ആര്",
    missionHeading: "ഞങ്ങളുടെ ലക്ഷ്യം",
    tocOffer: "ഞങ്ങൾ നൽകുന്നത്",
    tocSourcing: "ഫലങ്ങളുടെ ഉറവിടം",
    correctionsHeading: "തിരുത്തൽ നയം",
    tocAccuracy: "കൃത്യത",
    tocIndependent: "സ്വതന്ത്ര സൈറ്റ്",
    tocResponsible: "ഉത്തരവാദിത്ത ഉപയോഗം",
    tocContact: "ബന്ധപ്പെടുക",
    founderPhotoAlt: "{name}, Kerala Lottery Result Today-യുടെ {role}",
    founderRole: "സ്ഥാപകനും എഡിറ്ററും",
    founderExpertise: "SEO വിദഗ്ധൻ · React ഡെവലപ്പർ",
    founderLocation: "ഇടുക്കി, കേരളം, ഇന്ത്യ",
    founderShortBio:
      "Kerala Lottery Result Today-യുടെ സ്ഥാപകനും എഡിറ്ററുമാണ് ഇടുക്കിയിൽ നിന്നുള്ള Ajo mon John. SEO വിദഗ്ധനും React ഡെവലപ്പറുമായ Ajo ആണ് ഈ സൈറ്റ് നിർമ്മിച്ചത്. പ്രസിദ്ധീകരിക്കുന്ന ഫലങ്ങൾ ഔദ്യോഗിക കേരള സർക്കാർ ഗസറ്റുമായി ഒത്തുനോക്കുന്നതും അദ്ദേഹമാണ്.",
    founderBio1:
      "Ajo mon John ആണ് Kerala Lottery Result Today ആരംഭിച്ചത്. ഇടുക്കിയിൽ നിന്നാണ് സൈറ്റ് നടത്തുന്നത്. SEO വിദഗ്ധനും React ഡെവലപ്പറുമായ Ajo ആണ് ഈ വെബ്സൈറ്റും ടിക്കറ്റ് ചെക്കറും ഫല ആർക്കൈവും രൂപകൽപ്പന ചെയ്ത് നിർമ്മിച്ചത്.",
    founderBio2:
      "കേരളത്തിലെ ലോട്ടറി ടിക്കറ്റ് ഉടമകൾക്ക് ഇംഗ്ലീഷിലും മലയാളത്തിലും വേഗത്തിലും വൃത്തിയായും ഫലം നോക്കാൻ ഒരു വഴി ഒരുക്കാനാണ് ഈ സൈറ്റ് തുടങ്ങിയത്. സമ്മാനം ക്ലെയിം ചെയ്യൽ, നികുതി കിഴിവ്, ടിക്കറ്റ് സുരക്ഷ എന്നിവയെക്കുറിച്ചുള്ള ലളിതമായ ഗൈഡുകളും ഇവിടെയുണ്ട്.",
    founderBio3:
      "എഡിറ്റർ എന്ന നിലയിൽ ഓരോ ഗൈഡും പ്രസിദ്ധീകരിക്കുന്നതിന് മുമ്പ് Ajo പരിശോധിക്കുന്നു. തിരുത്തലുകളുടെ ഉത്തരവാദിത്തവും അദ്ദേഹത്തിനാണ്. Ajo കേരള സംസ്ഥാന ലോട്ടറി വകുപ്പിലെ ജീവനക്കാരനല്ല, വകുപ്പുമായി ഒരു ബന്ധവുമില്ല.",
    emailLabel: "ഇമെയിൽ:",
    sourcingHeading: "ഫലങ്ങൾ എങ്ങനെ ശേഖരിക്കുന്നു, ഉറപ്പാക്കുന്നു",
    sourcingLive:
      "<b>തത്സമയ നറുക്കെടുപ്പ്.</b> തിരുവനന്തപുരം ഗോർക്കി ഭവനിൽ കേരള സംസ്ഥാന ലോട്ടറി വകുപ്പാണ് നറുക്കെടുപ്പ് നടത്തുന്നത് (പ്രതിവാര ലോട്ടറികൾക്ക് 3:00 PM, ബമ്പറുകൾക്ക് 2:00 PM). ഞങ്ങൾ തത്സമയ നറുക്കെടുപ്പ് പിന്തുടർന്ന്, ഒന്നാം സമ്മാനവും ആദ്യ സമ്മാനങ്ങളും പ്രഖ്യാപിക്കുന്ന മുറയ്ക്ക് 'താൽക്കാലികം' എന്ന് അടയാളപ്പെടുത്തി പ്രസിദ്ധീകരിക്കുന്നു.",
    sourcingOfficial:
      "<b>ഔദ്യോഗിക ഫലം.</b> വകുപ്പ് <site>statelottery.kerala.gov.in</site> സൈറ്റിൽ ഔദ്യോഗിക ഫലപ്പട്ടിക പ്രസിദ്ധീകരിക്കുമ്പോൾ, ഞങ്ങളുടെ പേജിലെ ഓരോ സമ്മാന വിഭാഗവും ഓരോ നമ്പറായി അതുമായി ഒത്തുനോക്കുന്നു. വ്യത്യാസമുണ്ടെങ്കിൽ തിരുത്തുന്നു.",
    sourcingCheck:
      "<b>രണ്ടാം പരിശോധന.</b> ടിക്കറ്റ് നമ്പറുകൾ ഒരു നിശ്ചിത ഘടനയിലാണ് നൽകുന്നത്. പേജ് അപ്ഡേറ്റ് ചെയ്യുന്നതിന് മുമ്പ് അസാധ്യമായ മൂല്യങ്ങൾ (തെറ്റായ നീളം, ആവർത്തിച്ച എൻട്രികൾ, വിട്ടുപോയ സമ്മാന വിഭാഗങ്ങൾ) ഉണ്ടോ എന്ന് സ്വയം പരിശോധിക്കുന്നു.",
    sourcingGazette:
      "<b>ഗസറ്റാണ് അന്തിമം.</b> ഫലങ്ങളുടെ ഏക നിയമപരമായ രേഖ കേരള സർക്കാർ ഗസറ്റാണ്. ഞങ്ങളുടെ പേജുകളും Result PDF-കളും നിങ്ങളുടെ നമ്പർ വേഗത്തിൽ കണ്ടെത്താൻ സഹായിക്കുന്ന റഫറൻസ് പകർപ്പുകൾ മാത്രമാണ്.",
    corrections1:
      "തെറ്റായ നമ്പർ, തീയതി, സമ്മാനത്തുക അല്ലെങ്കിൽ മറ്റേതെങ്കിലും പിശക് കണ്ടാൽ, പേജ് ലിങ്കും എന്താണ് മാറ്റേണ്ടതെന്നും ചേർത്ത് <mail>{email}</mail> എന്ന വിലാസത്തിൽ ഇമെയിൽ ചെയ്യുക. ഔദ്യോഗിക ഉറവിടം കൈവശമുണ്ടെങ്കിൽ അതും ചേർക്കുക.",
    corrections2:
      "വിജയ നമ്പറുകളിലെ പിശകുകൾ അടിയന്തരമായി പരിഗണിക്കുന്നു: ഔദ്യോഗിക ഫലവുമായി ഒത്തുനോക്കി, ഉറപ്പായാലുടൻ (സാധാരണ അതേ ദിവസം) തിരുത്തുന്നു. മറ്റ് തിരുത്തലുകൾ 3 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ പരിശോധിക്കും. ഗൈഡുകളിലെ പ്രധാന തിരുത്തലുകൾ മാറ്റം വരുത്തിയ തീയതി സഹിതം പേജിൽ രേഖപ്പെടുത്തും.",
    correctionsHandledBy: "തിരുത്തലുകൾ കൈകാര്യം ചെയ്യുന്നത് സ്ഥാപകനും എഡിറ്ററുമായ {name} ആണ്.",
    mission1:
      "ലോട്ടറിയുമായി ബന്ധപ്പെട്ട വിവരങ്ങൾ പൊതുജനങ്ങൾക്ക് എളുപ്പത്തിൽ ലഭ്യമാക്കുക എന്നതാണ് ഞങ്ങളുടെ പ്രധാന ലക്ഷ്യം. പല ഉറവിടങ്ങളിൽ തിരഞ്ഞ് സമയം കളയാതെ ആവശ്യമുള്ള വിവരം കണ്ടെത്താവുന്ന സൗകര്യം ഒരുക്കാൻ ഞങ്ങൾ ശ്രമിക്കുന്നു.",
    mission2:
      "വ്യക്തത, വിവരങ്ങളുടെ കൃത്യത, ഉപയോക്തൃ സൗകര്യം, ഉത്തരവാദിത്തത്തോടെയുള്ള വിവര പങ്കുവെക്കൽ എന്നിവയ്ക്ക് ഞങ്ങൾ പ്രാധാന്യം നൽകുന്നു. ലോട്ടറി ഫലങ്ങൾ മനസ്സിലാകുന്ന രീതിയിൽ അവതരിപ്പിക്കാനും, എല്ലാ വിജയ വിവരങ്ങളും ഔദ്യോഗിക ഉറവിടങ്ങളിലൂടെ ഉറപ്പാക്കേണ്ടതിന്റെ പ്രാധാന്യം ഓർമ്മിപ്പിക്കാനും ഞങ്ങൾ ശ്രമിക്കുന്നു.",
    principleClarity: "വ്യക്തത",
    principleAccuracy: "വിവരങ്ങളുടെ കൃത്യത",
    principleConvenience: "ഉപയോക്തൃ സൗകര്യം",
    principleResponsible: "ഉത്തരവാദിത്ത പങ്കുവെക്കൽ",
    offerHeading: "ഞങ്ങളുടെ വെബ്സൈറ്റിൽ ലഭ്യമായ വിവരങ്ങൾ",
    offerIntro:
      "സന്ദർശകർക്ക് ഉപകാരപ്പെടുന്ന പലതരം ലോട്ടറി വിവരങ്ങൾ ഞങ്ങളുടെ വെബ്സൈറ്റിൽ പ്രസിദ്ധീകരിക്കുന്നു. അവയിൽ പ്രധാനപ്പെട്ടവ:",
    offer1Title: "ഇന്നത്തെ കേരള ലോട്ടറി ഫലം",
    offer1Text:
      "ഏറ്റവും പുതിയ കേരള ലോട്ടറി ഫലങ്ങൾ എളുപ്പത്തിൽ കണ്ടെത്താൻ സഹായിക്കുന്ന വിവരങ്ങൾ ഞങ്ങൾ പ്രസിദ്ധീകരിക്കുന്നു. വിജയ നമ്പറുകൾ, സമ്മാന വിവരങ്ങൾ, ബന്ധപ്പെട്ട നറുക്കെടുപ്പ് വിവരങ്ങൾ എന്നിവ ലളിതവും മനസ്സിലാകുന്നതുമായ രീതിയിൽ നൽകുന്നു.",
    offer2Title: "ദിവസേനയുള്ള കേരള ലോട്ടറി ഫലങ്ങൾ",
    offer2Text:
      "കേരളത്തിൽ നടക്കുന്ന വിവിധ ലോട്ടറി നറുക്കെടുപ്പുകളുടെ വിവരങ്ങൾ നൽകാൻ ഞങ്ങൾ ശ്രമിക്കുന്നു. സന്ദർശകർക്ക് ഫലങ്ങൾ എളുപ്പത്തിൽ കാണാനും മനസ്സിലാക്കാനും കഴിയുന്ന വിധം വിവരങ്ങൾ വ്യക്തമായി ക്രമീകരിച്ചിരിക്കുന്നു.",
    offer3Title: "ലോട്ടറി നറുക്കെടുപ്പ് വിവരങ്ങൾ",
    offer3Text:
      "വിവിധ നറുക്കെടുപ്പുകൾ, നറുക്കെടുപ്പ് തീയതികൾ, സമയക്രമം, ഫലവുമായി ബന്ധപ്പെട്ട അറിയിപ്പുകൾ എന്നിവയെക്കുറിച്ചുള്ള പൊതുവിവരങ്ങളും വെബ്സൈറ്റിൽ ഉണ്ടാകാം. ലോട്ടറിയുമായി ബന്ധപ്പെട്ട പുതിയ വിവരങ്ങൾ അറിയാൻ ഇത് സഹായിക്കുന്നു.",
    offer4Title: "വിജയ നമ്പറുകളും സമ്മാന വിവരങ്ങളും",
    offer4Text:
      "പ്രസിദ്ധീകരിച്ച ലോട്ടറി ഫലങ്ങൾ എളുപ്പത്തിൽ മനസ്സിലാക്കാനും പരിശോധിക്കാനും കഴിയുന്ന വിധം വിജയ നമ്പറുകളും സമ്മാന വിഭാഗങ്ങളും ക്രമമായി അവതരിപ്പിക്കുന്നു.",
    accuracyHeading: "വിവരങ്ങളുടെ കൃത്യതയും വിശ്വാസ്യതയും",
    accuracy1:
      "സന്ദർശകർക്ക് കൃത്യമായ വിവരം നൽകേണ്ടതിന്റെ പ്രാധാന്യം ഞങ്ങൾ മനസ്സിലാക്കുന്നു. അതിനാൽ ലോട്ടറി അപ്ഡേറ്റുകളും ഫലങ്ങളും പ്രസിദ്ധീകരിക്കുന്നതിന് മുമ്പ് ലഭ്യമായ വിവരങ്ങൾ പരിശോധിക്കാൻ ന്യായമായ ശ്രമം നടത്തുന്നു.",
    accuracy2:
      "എങ്കിലും, പ്രസിദ്ധീകരിച്ച വിവരങ്ങളിൽ ചിലപ്പോൾ പിശകുകളോ കാലതാമസമോ മാറ്റങ്ങളോ ഉണ്ടാകാം. അതിനാൽ അന്തിമ സ്ഥിരീകരണത്തിന് ഞങ്ങളുടെ വെബ്സൈറ്റിലെ വിവരങ്ങളെ മാത്രം ആശ്രയിക്കരുത്.",
    accuracyNote:
      "ലോട്ടറി വിജയവും സമ്മാനയോഗ്യതയും ഉറപ്പാക്കാൻ കേരള സംസ്ഥാന ലോട്ടറി വകുപ്പിന്റെ ഔദ്യോഗിക അറിയിപ്പുകളും ഔദ്യോഗിക കേരള സർക്കാർ ഗസറ്റും പരിശോധിക്കുക. ഔദ്യോഗിക സർക്കാർ രേഖകളിലെ വിവരങ്ങളാണ് എപ്പോഴും അന്തിമവും ആധികാരികവും.",
    independentHeading: "ഞങ്ങൾ ഒരു സ്വതന്ത്ര വിവര വെബ്സൈറ്റാണ്",
    independent1:
      "ഞങ്ങളുടെ വെബ്സൈറ്റ് കേരള സർക്കാരിന്റെയോ കേരള സംസ്ഥാന ലോട്ടറി വകുപ്പിന്റെയോ ഔദ്യോഗിക വെബ്സൈറ്റല്ല. ഈ സ്ഥാപനങ്ങളുമായി ഞങ്ങൾക്ക് ഔദ്യോഗിക ബന്ധമോ പങ്കാളിത്തമോ അംഗീകാരമോ ഇല്ല.",
    independent2:
      "പൊതുജനങ്ങൾക്ക് ലോട്ടറിയുമായി ബന്ധപ്പെട്ട പൊതുവിവരങ്ങൾ നൽകുന്ന ഒരു സ്വതന്ത്ര വിവര പ്ലാറ്റ്‌ഫോമാണ് ഞങ്ങൾ. ഞങ്ങൾ ലോട്ടറി ടിക്കറ്റുകൾ വിൽക്കുകയോ വാങ്ങുകയോ വിതരണം ചെയ്യുകയോ ചെയ്യുന്നില്ല. ലോട്ടറി നറുക്കെടുപ്പ് നടത്തുന്നതിലോ സമ്മാനം വിതരണം ചെയ്യുന്നതിലോ ഞങ്ങൾക്ക് പങ്കില്ല.",
    independent3:
      "പൊതുജനങ്ങൾക്ക് പ്രസക്തമായ ലോട്ടറി വിവരങ്ങൾ എളുപ്പം കാണാനും മനസ്സിലാക്കാനും സഹായിക്കുക എന്നത് മാത്രമാണ് ഞങ്ങളുടെ ഉദ്ദേശ്യം.",
    weAre: "ഞങ്ങൾ ഇതാണ്",
    weAreNot: "ഞങ്ങൾ ഇതല്ല",
    weAre1: "ഒരു സ്വതന്ത്ര വിവര പ്ലാറ്റ്‌ഫോം",
    weAre2: "ലോട്ടറി വിവരങ്ങൾ എളുപ്പം ലഭ്യമാക്കുന്നതിൽ ശ്രദ്ധ",
    weAre3: "രജിസ്ട്രേഷനോ ഫീസോ ഇല്ലാതെ സൗജന്യമായി ഉപയോഗിക്കാം",
    weAreNot1: "കേരള സർക്കാരിന്റെയോ കേരള സംസ്ഥാന ലോട്ടറി വകുപ്പിന്റെയോ ഔദ്യോഗിക വെബ്സൈറ്റ്",
    weAreNot2: "ലോട്ടറി ടിക്കറ്റ് വിൽക്കുകയോ വാങ്ങുകയോ വിതരണം ചെയ്യുകയോ ചെയ്യുന്നവർ",
    weAreNot3: "ലോട്ടറി നറുക്കെടുപ്പ് നടത്തുകയോ സമ്മാനം വിതരണം ചെയ്യുകയോ ചെയ്യുന്നവർ",
    uxHeading: "ഉപയോഗിക്കാൻ എളുപ്പമുള്ള വെബ്സൈറ്റ്",
    ux1: "എല്ലാ തരം സന്ദർശകർക്കും ലളിതവും സൗകര്യപ്രദവുമാകുന്ന രീതിയിലാണ് ഞങ്ങൾ വെബ്സൈറ്റ് ഒരുക്കുന്നത്. വൃത്തിയുള്ള ലേഔട്ട്, എളുപ്പമുള്ള നാവിഗേഷൻ, വ്യക്തമായ ഉള്ളടക്കം എന്നിവയിലൂടെ ആവശ്യമുള്ള വിവരം വേഗത്തിൽ കണ്ടെത്താം.",
    ux2: "മൊബൈൽ ഫോൺ, ടാബ്‌ലെറ്റ്, ഡെസ്ക്ടോപ്പ് കമ്പ്യൂട്ടർ എന്നിങ്ങനെ ഏത് ഉപകരണത്തിലും സൗകര്യപ്രദമായി ഉപയോഗിക്കാൻ കഴിയുന്നതാക്കാനും ഞങ്ങൾ ശ്രമിക്കുന്നു. ഏത് ഉപകരണം ഉപയോഗിച്ചാലും കേരള ലോട്ടറി വിവരങ്ങൾ എളുപ്പം ലഭ്യമാക്കുകയാണ് ലക്ഷ്യം.",
    deviceMobile: "മൊബൈൽ",
    deviceTablet: "ടാബ്‌ലെറ്റ്",
    deviceDesktop: "ഡെസ്ക്ടോപ്പ്",
    responsibleHeading: "വിവരങ്ങളുടെ ഉത്തരവാദിത്തപരമായ ഉപയോഗം",
    responsible1:
      "ലോട്ടറി ടിക്കറ്റ് വാങ്ങുന്നതും ലോട്ടറിയിൽ പങ്കെടുക്കുന്നതും വ്യക്തിപരമായ തീരുമാനങ്ങളാണ്. ഞങ്ങളുടെ വെബ്സൈറ്റ് ലോട്ടറി വിജയം ഉറപ്പ് നൽകുന്നില്ല, ഉറപ്പായ സമ്മാനം വാഗ്ദാനം ചെയ്യുന്ന ഒരു വിവരവും നൽകുന്നില്ല. ലോട്ടറി ഫലങ്ങൾ ഭാഗ്യത്തെ മാത്രം ആശ്രയിച്ചാണ്.",
    responsible2:
      "സാമ്പത്തിക തീരുമാനങ്ങൾ എടുക്കുമ്പോൾ ജാഗ്രത പാലിക്കാനും എല്ലാ വിജയ നമ്പറുകളും സമ്മാന വിവരങ്ങളും ഔദ്യോഗിക സർക്കാർ ഉറവിടങ്ങളിലൂടെ ഉറപ്പാക്കാനും ഞങ്ങൾ അഭ്യർത്ഥിക്കുന്നു. ലോട്ടറി ഫലത്തെ അടിസ്ഥാനമാക്കി എന്തെങ്കിലും തീരുമാനം എടുക്കുന്നതിന് മുമ്പ് ബന്ധപ്പെട്ട ഔദ്യോഗിക രേഖകൾ പരിശോധിക്കുക.",
    readDisclaimer: "കൂടുതൽ വിവരങ്ങൾക്ക് ഞങ്ങളുടെ പൂർണ്ണ <link>നിരാകരണം (Disclaimer)</link> വായിക്കുക.",
    contactHeading: "ഞങ്ങളെ ബന്ധപ്പെടുക",
    contact1:
      "സന്ദർശകരുടെ അഭിപ്രായങ്ങളും നിർദ്ദേശങ്ങളും ഞങ്ങൾ വിലമതിക്കുന്നു. വെബ്സൈറ്റിലെ വിവരങ്ങളെക്കുറിച്ചുള്ള ചോദ്യങ്ങൾ, മെച്ചപ്പെടുത്താനുള്ള നിർദ്ദേശങ്ങൾ, തിരുത്തൽ അഭ്യർത്ഥനകൾ, പൊതുവായ അന്വേഷണങ്ങൾ എന്നിവയ്ക്ക് <mail>{email}</mail> എന്ന വിലാസത്തിൽ ഇമെയിൽ ചെയ്യുക, അല്ലെങ്കിൽ ഞങ്ങളുടെ 'ബന്ധപ്പെടുക' പേജ് സന്ദർശിക്കുക. സന്ദേശങ്ങൾ വായിക്കുന്നത് ഇടുക്കിയിലുള്ള {name} ആണ്.",
    contact2:
      "സന്ദർശകരുടെ പ്രതികരണങ്ങൾ വെബ്സൈറ്റിലെ ഉള്ളടക്കം മെച്ചപ്പെടുത്താനും മികച്ച അനുഭവം നൽകാനും ഞങ്ങളെ സഹായിക്കുന്നു. പ്ലാറ്റ്‌ഫോം കൂടുതൽ ഉപകാരപ്രദമാക്കാൻ സഹായിക്കുന്ന ഓരോ നിർദ്ദേശത്തിനും ഞങ്ങൾ നന്ദിയുള്ളവരാണ്.",
    contactCta: "ബന്ധപ്പെടുക പേജിലേക്ക്",
    commitmentHeading: "ഞങ്ങളുടെ പ്രതിബദ്ധത",
    commitment1:
      "ലോട്ടറി വിവരങ്ങൾ ലളിതവും വ്യക്തവും ഉത്തരവാദിത്തപരവുമായ രീതിയിൽ നൽകാൻ ഞങ്ങൾ പ്രതിജ്ഞാബദ്ധരാണ്. സുതാര്യത, ഉള്ളടക്കത്തിന്റെ വ്യക്തത, ഉപയോക്തൃ സൗകര്യം, ഉത്തരവാദിത്തത്തോടെയുള്ള വിവര പങ്കുവെക്കൽ എന്നിവയാണ് ഞങ്ങളുടെ വെബ്സൈറ്റിനെ നയിക്കുന്ന പ്രധാന തത്വങ്ങൾ.",
    commitment2:
      "കേരള ലോട്ടറി ഫലങ്ങളും ബന്ധപ്പെട്ട വിവരങ്ങളും തേടുന്നവർക്ക് ഉപകാരപ്രദമായ ഒരു സ്വതന്ത്ര വിവര ഉറവിടമായി ഈ വെബ്സൈറ്റിനെ വളർത്താനുള്ള ശ്രമം ഞങ്ങൾ തുടരും.",
    commitmentThanks: "ഞങ്ങളുടെ വെബ്സൈറ്റ് സന്ദർശിച്ചതിനും ഞങ്ങളിൽ വിശ്വാസം അർപ്പിച്ചതിനും നന്ദി!",
  },
  ta: {
    metaTitle: "எங்களைப் பற்றி",
    metaDescription:
      "Kerala Lottery Result Today பற்றி: கேரளா லாட்டரி ரிசல்ட், வெற்றி எண்கள், குலுக்கல் அட்டவணை, பரிசு விவரங்களை எளிதாகக் கண்டறிந்து புரிந்துகொள்ள உதவும் ஒரு சுயாதீன தகவல் இணையதளம்.",
    heroBadge: "சுயாதீன தகவல் இணையதளம்",
    heading: "எங்களைப் பற்றி",
    heroIntro:
      "கேரளா லாட்டரி முடிவுகள், குலுக்கல் தகவல்கள், வெற்றி எண்கள், பரிசு விவரங்களை எளிதாகவும் விரைவாகவும் பார்க்க உதவும் ஒரு சுயாதீன தகவல் இணையதளம் நாங்கள். இன்றைய கேரளா லாட்டரி ரிசல்ட் உட்பட லாட்டரி தொடர்பான முக்கிய தகவல்களை எளிமையாகவும் தெளிவாகவும் வசதியாகவும் வழங்குவதே எங்கள் முதன்மை நோக்கம்.",
    ctaTodayResults: "இன்றைய முடிவுகள்",
    ctaCheckTicket: "உங்கள் டிக்கெட்டைச் சரிபார்க்கவும்",
    whyIntro:
      "கேரளாவில் பலர் தினமும் லாட்டரி முடிவுகளைப் பார்க்கிறார்கள். ஆனால் சரியான தகவலைக் கண்டறிவதும் தேவையான முடிவைப் புரிந்துகொள்வதும் சில நேரங்களில் கடினமாக இருக்கும். இந்தத் தேவையை உணர்ந்து, லாட்டரி தொடர்பான தகவல்களை ஒரே இடத்தில் வழங்க இந்த இணையதளத்தை உருவாக்கினோம். இதனால் நீங்கள் தேடும் தகவலை எளிதாகக் கண்டறியலாம்.",
    tocAria: "இந்தப் பக்கத்தில்",
    founderHeading: "இந்த தளத்தை நடத்துபவர் யார்",
    missionHeading: "எங்கள் நோக்கம்",
    tocOffer: "நாங்கள் வழங்குவது",
    tocSourcing: "முடிவுகள் எங்கிருந்து",
    correctionsHeading: "திருத்தக் கொள்கை",
    tocAccuracy: "துல்லியம்",
    tocIndependent: "சுயாதீனம்",
    tocResponsible: "பொறுப்பான பயன்பாடு",
    tocContact: "தொடர்பு",
    founderPhotoAlt: "{name}, Kerala Lottery Result Today-இன் {role}",
    founderRole: "நிறுவனர் & ஆசிரியர்",
    founderExpertise: "SEO நிபுணர் · React டெவலப்பர்",
    founderLocation: "இடுக்கி, கேரளா, இந்தியா",
    founderShortBio:
      "Ajo mon John, கேரளாவின் இடுக்கியைச் சேர்ந்த Kerala Lottery Result Today-இன் நிறுவனர் மற்றும் ஆசிரியர். SEO நிபுணரும் React டெவலப்பருமான Ajo இந்த தளத்தை உருவாக்கினார்; வெளியிடப்படும் முடிவுகளை அதிகாரப்பூர்வ கேரள அரசு கெசட்டுடன் ஒப்பிட்டுச் சரிபார்க்கிறார்.",
    founderBio1:
      "Ajo mon John, Kerala Lottery Result Today-ஐத் தொடங்கி, கேரளாவின் இடுக்கியிலிருந்து நடத்தி வருகிறார். SEO நிபுணரும் React டெவலப்பருமான Ajo இந்த இணையதளம், அதன் டிக்கெட் சரிபார்ப்பு கருவி மற்றும் முடிவுகள் காப்பகத்தை வடிவமைத்து உருவாக்கினார்.",
    founderBio2:
      "கேரளாவில் லாட்டரி டிக்கெட் வைத்திருப்பவர்கள் ஆங்கிலத்திலும் மலையாளத்திலும் விரைவாகவும் தெளிவாகவும் முடிவுகளைப் பார்க்க ஒரு வழி வேண்டும் என்பதற்காக இந்த தளம் தொடங்கப்பட்டது. பரிசு கோருதல், வரிப் பிடித்தம், டிக்கெட் பாதுகாப்பு பற்றிய எளிய வழிகாட்டிகளும் இங்கே உள்ளன.",
    founderBio3:
      "ஆசிரியராக, ஒவ்வொரு வழிகாட்டியையும் வெளியிடும் முன் Ajo சரிபார்க்கிறார்; திருத்தங்களுக்கும் அவரே பொறுப்பு. Ajo கேரள மாநில லாட்டரி துறையில் பணியாற்றவில்லை, அதனுடன் எந்தத் தொடர்பும் இல்லை.",
    emailLabel: "மின்னஞ்சல்:",
    sourcingHeading: "முடிவுகளை எப்படிப் பெற்றுச் சரிபார்க்கிறோம்",
    sourcingLive:
      "<b>நேரலை குலுக்கல்.</b> குலுக்கல்கள் திருவனந்தபுரம் கோர்க்கி பவனில் கேரள மாநில லாட்டரி துறையால் நடத்தப்படுகின்றன (வாராந்திர லாட்டரிகளுக்கு 3:00 PM, பம்பர்களுக்கு 2:00 PM). நாங்கள் நேரலை குலுக்கலைப் பின்தொடர்ந்து, முதல் பரிசு மற்றும் ஆரம்ப பரிசுகள் அறிவிக்கப்படும்போதே அவற்றை 'தற்காலிகம்' எனக் குறித்து வெளியிடுகிறோம்.",
    sourcingOfficial:
      "<b>அதிகாரப்பூர்வ முடிவு.</b> துறை தனது அதிகாரப்பூர்வ முடிவுப் பட்டியலை <site>statelottery.kerala.gov.in</site> தளத்தில் வெளியிட்டதும், எங்கள் பக்கத்தில் உள்ள ஒவ்வொரு பரிசு நிலையும் எண் எண்ணாக அதனுடன் ஒப்பிடப்பட்டு, வேறுபாடு இருந்தால் திருத்தப்படுகிறது.",
    sourcingCheck:
      "<b>இரண்டாம் சரிபார்ப்பு.</b> டிக்கெட் எண்கள் ஒரு குறிப்பிட்ட வடிவத்தில் உள்ளிடப்பட்டு, பக்கம் புதுப்பிக்கப்படும் முன் சாத்தியமற்ற மதிப்புகள் (தவறான நீளம், இரட்டைப் பதிவுகள், விடுபட்ட பரிசு நிலைகள்) உள்ளதா எனத் தானாகச் சரிபார்க்கப்படுகின்றன.",
    sourcingGazette:
      "<b>கெசட்டே இறுதியானது.</b> முடிவுகளுக்கான ஒரே சட்டப்பூர்வ ஆவணம் கேரள அரசு கெசட் மட்டுமே. எங்கள் பக்கங்களும் Result PDF-களும் உங்கள் எண்ணை விரைவாகக் கண்டறிய உதவும் குறிப்பு நகல்கள் மட்டுமே.",
    corrections1:
      "தவறான எண், தேதி, பரிசுத் தொகை அல்லது வேறு ஏதேனும் பிழையைக் கண்டால், பக்க இணைப்பையும் என்ன மாற்ற வேண்டும் என்பதையும் சேர்த்து <mail>{email}</mail> முகவரிக்கு மின்னஞ்சல் அனுப்புங்கள். அதிகாரப்பூர்வ ஆதாரம் இருந்தால் அதையும் சேர்க்கவும்.",
    corrections2:
      "வெற்றி எண்களில் உள்ள பிழைகள் அவசரமாகக் கருதப்படுகின்றன: அவை அதிகாரப்பூர்வ முடிவுடன் ஒப்பிடப்பட்டு, உறுதியானதும் (பொதுவாக அதே நாளில்) திருத்தப்படுகின்றன. மற்ற திருத்தங்கள் 3 வேலை நாட்களுக்குள் பரிசீலிக்கப்படும். வழிகாட்டிகளில் செய்யப்படும் முக்கிய திருத்தங்கள் மாற்றிய தேதியுடன் பக்கத்தில் குறிப்பிடப்படும்.",
    correctionsHandledBy: "திருத்தங்களைக் கையாள்பவர் நிறுவனர் & ஆசிரியர் {name}.",
    mission1:
      "லாட்டரி தொடர்பான தகவல்களைப் பொதுமக்கள் எளிதாக அணுகும்படி செய்வதே எங்கள் முக்கிய நோக்கம். பல்வேறு ஆதாரங்களில் தேடி நேரத்தை வீணாக்காமல், தேவையான தகவலைக் கண்டறியும் வசதியான அனுபவத்தை வழங்க முயல்கிறோம்.",
    mission2:
      "தெளிவு, தகவல் துல்லியம், பயனர் வசதி, பொறுப்பான தகவல் பகிர்வு ஆகியவற்றுக்கு நாங்கள் முக்கியத்துவம் தருகிறோம். லாட்டரி முடிவுகளைப் புரியும் வகையில் வழங்கவும், அனைத்து வெற்றித் தகவல்களையும் அதிகாரப்பூர்வ ஆதாரங்கள் மூலம் உறுதிசெய்வதன் முக்கியத்துவத்தை நினைவூட்டவும் முயல்கிறோம்.",
    principleClarity: "தெளிவு",
    principleAccuracy: "தகவல் துல்லியம்",
    principleConvenience: "பயனர் வசதி",
    principleResponsible: "பொறுப்பான பகிர்வு",
    offerHeading: "எங்கள் இணையதளத்தில் கிடைக்கும் தகவல்கள்",
    offerIntro:
      "பார்வையாளர்களுக்குப் பயனுள்ள பல்வேறு லாட்டரி தகவல்களை எங்கள் இணையதளம் வெளியிடுகிறது. அவற்றில் முக்கியமானவை:",
    offer1Title: "இன்றைய கேரளா லாட்டரி ரிசல்ட்",
    offer1Text:
      "சமீபத்திய கேரளா லாட்டரி முடிவுகளை எளிதாகக் கண்டறிய உதவும் தகவல்களை வெளியிடுகிறோம். வெற்றி எண்கள், பரிசு விவரங்கள், தொடர்புடைய குலுக்கல் தகவல்கள் எளிமையான, புரியும் வடிவில் வழங்கப்படுகின்றன.",
    offer2Title: "தினசரி கேரளா லாட்டரி முடிவுகள்",
    offer2Text:
      "கேரளாவில் நடைபெறும் பல்வேறு லாட்டரி குலுக்கல்களின் தகவல்களை வழங்க முயல்கிறோம். பார்வையாளர்கள் முடிவுகளை எளிதாகப் பார்த்துப் புரிந்துகொள்ளும் வகையில் தகவல்கள் தெளிவாக ஒழுங்கமைக்கப்பட்டுள்ளன.",
    offer3Title: "லாட்டரி குலுக்கல் தகவல்கள்",
    offer3Text:
      "பல்வேறு குலுக்கல்கள், குலுக்கல் தேதிகள், அட்டவணைகள், முடிவுகள் தொடர்பான அறிவிப்புகள் பற்றிய பொதுத் தகவல்களும் எங்கள் இணையதளத்தில் இருக்கலாம். இது லாட்டரி தொடர்பான புதிய தகவல்களை அறிய உதவுகிறது.",
    offer4Title: "வெற்றி எண்கள் மற்றும் பரிசு விவரங்கள்",
    offer4Text:
      "வெளியிடப்பட்ட லாட்டரி முடிவுகளை வசதியாகப் புரிந்துகொண்டு சரிபார்க்க உதவும் வகையில் வெற்றி எண்களையும் பரிசு வகைகளையும் ஒழுங்காக வழங்குகிறோம்.",
    accuracyHeading: "தகவல் துல்லியமும் நம்பகத்தன்மையும்",
    accuracy1:
      "பார்வையாளர்களுக்குத் துல்லியமான தகவல் வழங்குவதன் முக்கியத்துவத்தை நாங்கள் உணர்கிறோம். எனவே லாட்டரி அப்டேட்களையும் முடிவுகளையும் வெளியிடும் முன் கிடைக்கும் தகவல்களைச் சரிபார்க்க நியாயமான முயற்சி எடுக்கிறோம்.",
    accuracy2:
      "இருப்பினும், வெளியிடப்பட்ட தகவல்களில் சில நேரங்களில் பிழைகள், தாமதங்கள் அல்லது மாற்றங்கள் ஏற்படலாம். எனவே இறுதி உறுதிப்படுத்தலுக்கு எங்கள் இணையதளத் தகவலை மட்டும் நம்ப வேண்டாம்.",
    accuracyNote:
      "லாட்டரி வெற்றி மற்றும் பரிசுத் தகுதியை உறுதிசெய்ய, கேரள மாநில லாட்டரி துறையின் அதிகாரப்பூர்வ அறிவிப்புகளையும் அதிகாரப்பூர்வ கேரள அரசு கெசட்டையும் பார்க்கவும். அதிகாரப்பூர்வ அரசு ஆவணங்களில் வெளியான தகவலே எப்போதும் இறுதியானதும் அதிகாரப்பூர்வமானதும் ஆகும்.",
    independentHeading: "நாங்கள் ஒரு சுயாதீன தகவல் இணையதளம்",
    independent1:
      "எங்கள் இணையதளம் கேரள அரசு அல்லது கேரள மாநில லாட்டரி துறையின் அதிகாரப்பூர்வ இணையதளம் அல்ல. இந்த அமைப்புகளுடன் எங்களுக்கு அதிகாரப்பூர்வ இணைப்போ தொடர்போ ஒப்புதலோ இல்லை.",
    independent2:
      "பொதுமக்களுக்கு லாட்டரி தொடர்பான பொதுத் தகவல்களை வழங்கும் சுயாதீன தகவல் தளமாக நாங்கள் செயல்படுகிறோம். நாங்கள் லாட்டரி டிக்கெட்டுகளை விற்பதோ வாங்குவதோ விநியோகிப்பதோ இல்லை. லாட்டரி குலுக்கல் நடத்துவதிலோ பரிசுகளை வழங்குவதிலோ எங்களுக்குப் பங்கு இல்லை.",
    independent3:
      "பொதுமக்களுக்குத் தேவையான லாட்டரி தகவல்களை எளிதாக அணுகவும் புரிந்துகொள்ளவும் உதவுவதே எங்கள் ஒரே நோக்கம்.",
    weAre: "நாங்கள்",
    weAreNot: "நாங்கள் அல்ல",
    weAre1: "ஒரு சுயாதீன தகவல் தளம்",
    weAre2: "லாட்டரி தகவல்களை எளிதாக அணுக வைப்பதில் கவனம்",
    weAre3: "பதிவு அல்லது கட்டணம் இல்லாமல் இலவசமாகப் பார்க்கலாம்",
    weAreNot1: "கேரள அரசு அல்லது கேரள மாநில லாட்டரி துறையின் அதிகாரப்பூர்வ இணையதளம்",
    weAreNot2: "லாட்டரி டிக்கெட்டுகளை விற்பது, வாங்குவது அல்லது விநியோகிப்பது",
    weAreNot3: "லாட்டரி குலுக்கல் நடத்துவது அல்லது பரிசுகளை வழங்குவது",
    uxHeading: "பயன்படுத்த எளிதான இணையதளம்",
    ux1: "அனைத்துப் பின்னணியைச் சேர்ந்த பார்வையாளர்களுக்கும் எளிமையாகவும் வசதியாகவும் இருக்கும்படி எங்கள் இணையதளத்தை வடிவமைக்கிறோம். சுத்தமான அமைப்பு, எளிதான வழிசெலுத்தல், தெளிவான உள்ளடக்கம் மூலம் தேவையான தகவலை விரைவாகக் கண்டறியலாம்.",
    ux2: "மொபைல் போன், டேப்லெட், டெஸ்க்டாப் கணினி என எந்தச் சாதனத்திலும் வசதியாகப் பயன்படுத்தும் அனுபவத்தை வழங்கவும் முயல்கிறோம். எந்தச் சாதனத்தைப் பயன்படுத்தினாலும் கேரளா லாட்டரி தகவல்களை எளிதாக அணுகச் செய்வதே எங்கள் இலக்கு.",
    deviceMobile: "மொபைல்",
    deviceTablet: "டேப்லெட்",
    deviceDesktop: "டெஸ்க்டாப்",
    responsibleHeading: "தகவலைப் பொறுப்புடன் பயன்படுத்துதல்",
    responsible1:
      "லாட்டரி டிக்கெட் வாங்குவதும் லாட்டரியில் பங்கேற்பதும் தனிப்பட்ட முடிவுகள். எங்கள் இணையதளம் லாட்டரி வெற்றிக்கு உத்தரவாதம் அளிப்பதில்லை, உறுதியான பரிசை வாக்குறுதி அளிக்கும் எந்தத் தகவலையும் வழங்குவதில்லை. லாட்டரி முடிவுகள் அதிர்ஷ்டத்தை மட்டுமே சார்ந்தவை.",
    responsible2:
      "நிதி முடிவுகளை எடுக்கும்போது கவனமாக இருக்கவும், அனைத்து வெற்றி எண்களையும் பரிசு விவரங்களையும் அதிகாரப்பூர்வ அரசு ஆதாரங்கள் மூலம் சரிபார்க்கவும் கேட்டுக்கொள்கிறோம். லாட்டரி முடிவுகளை அடிப்படையாகக் கொண்டு எந்த முடிவையும் எடுக்கும் முன் தொடர்புடைய அதிகாரப்பூர்வ ஆவணங்களைப் பார்க்கவும்.",
    readDisclaimer: "மேலும் விவரங்களுக்கு எங்கள் முழு <link>பொறுப்புத் துறப்பை (Disclaimer)</link> படிக்கவும்.",
    contactHeading: "எங்களைத் தொடர்புகொள்ள",
    contact1:
      "பார்வையாளர்களின் கருத்துகளையும் ஆலோசனைகளையும் நாங்கள் மதிக்கிறோம். இணையதளத் தகவல்கள் பற்றிய கேள்விகள், மேம்பாட்டு ஆலோசனைகள், திருத்தக் கோரிக்கைகள் அல்லது பொதுவான விசாரணைகளுக்கு <mail>{email}</mail> முகவரிக்கு மின்னஞ்சல் அனுப்புங்கள், அல்லது எங்கள் 'தொடர்புகொள்ள' பக்கத்துக்குச் செல்லுங்கள். செய்திகளைப் படிப்பவர் கேரளாவின் இடுக்கியில் உள்ள {name}.",
    contact2:
      "பார்வையாளர்களின் கருத்துகள் எங்கள் உள்ளடக்கத்தை மேம்படுத்தவும் சிறந்த அனுபவத்தை வழங்கவும் உதவுகின்றன. எங்கள் தளத்தை மேலும் பயனுள்ளதாக்க உதவும் ஒவ்வொரு ஆலோசனைக்கும் நன்றி.",
    contactCta: "தொடர்பு பக்கத்துக்குச் செல்ல",
    commitmentHeading: "எங்கள் உறுதிமொழி",
    commitment1:
      "லாட்டரி தகவல்களை எளிமையாகவும் தெளிவாகவும் பொறுப்புடனும் வழங்குவதில் நாங்கள் உறுதியாக உள்ளோம். வெளிப்படைத்தன்மை, உள்ளடக்கத் தெளிவு, பயனர் வசதி, பொறுப்பான தகவல் பகிர்வு ஆகியவையே எங்கள் இணையதளத்தை வழிநடத்தும் முக்கியக் கொள்கைகள்.",
    commitment2:
      "கேரளா லாட்டரி முடிவுகளையும் தொடர்புடைய தகவல்களையும் தேடுபவர்களுக்குப் பயனுள்ள சுயாதீன தகவல் ஆதாரமாக எங்கள் இணையதளத்தை மாற்றும் முயற்சியைத் தொடர்வோம்.",
    commitmentThanks: "எங்கள் இணையதளத்துக்கு வருகை தந்து எங்கள் மீது நம்பிக்கை வைத்ததற்கு நன்றி!",
  },
  hi: {
    metaTitle: "हमारे बारे में",
    metaDescription:
      "Kerala Lottery Result Today के बारे में: एक स्वतंत्र जानकारी वेबसाइट, जो केरल लॉटरी रिजल्ट, विजेता नंबर, ड्रॉ शेड्यूल और इनाम की जानकारी को ढूंढना और समझना आसान बनाती है।",
    heroBadge: "स्वतंत्र जानकारी वेबसाइट",
    heading: "हमारे बारे में",
    heroIntro:
      "हम एक स्वतंत्र जानकारी वेबसाइट हैं, जो केरल लॉटरी रिजल्ट, ड्रॉ की जानकारी, विजेता नंबर और इनाम की जानकारी आसानी से और जल्दी देखने में मदद करती है। हमारा मुख्य उद्देश्य आज का केरल लॉटरी रिजल्ट समेत लॉटरी से जुड़ी ज़रूरी जानकारी सरल, साफ़ और सुविधाजनक तरीके से देना है।",
    ctaTodayResults: "आज के रिजल्ट",
    ctaCheckTicket: "अपना टिकट जांचें",
    whyIntro:
      "केरल में बहुत से लोग हर दिन लॉटरी रिजल्ट देखते हैं। लेकिन सही जानकारी ढूंढना और ज़रूरी रिजल्ट समझना कभी-कभी मुश्किल होता है। इसी ज़रूरत को समझते हुए हमने यह वेबसाइट बनाई है, ताकि लॉटरी से जुड़ी जानकारी एक ही जगह मिले और आप जो ढूंढ रहे हैं वह आसानी से मिल सके।",
    tocAria: "इस पेज पर",
    founderHeading: "यह साइट कौन चलाता है",
    missionHeading: "हमारा मिशन",
    tocOffer: "हम क्या देते हैं",
    tocSourcing: "रिजल्ट कहां से आते हैं",
    correctionsHeading: "सुधार नीति",
    tocAccuracy: "सटीकता",
    tocIndependent: "स्वतंत्रता",
    tocResponsible: "ज़िम्मेदार उपयोग",
    tocContact: "संपर्क",
    founderPhotoAlt: "{name}, Kerala Lottery Result Today के {role}",
    founderRole: "संस्थापक और संपादक",
    founderExpertise: "SEO विशेषज्ञ · React डेवलपर",
    founderLocation: "इडुक्की, केरल, भारत",
    founderShortBio:
      "Ajo mon John, Kerala Lottery Result Today के संस्थापक और संपादक हैं और इडुक्की, केरल में रहते हैं। SEO विशेषज्ञ और React डेवलपर Ajo ने यह साइट बनाई है और वे प्रकाशित रिजल्ट को आधिकारिक केरल सरकार गजट से मिलाकर जांचते हैं।",
    founderBio1:
      "Ajo mon John ने Kerala Lottery Result Today शुरू की और इसे इडुक्की, केरल से चलाते हैं। SEO विशेषज्ञ और React डेवलपर के रूप में Ajo ने यह वेबसाइट, इसका टिकट चेकर और रिजल्ट आर्काइव डिज़ाइन करके बनाया।",
    founderBio2:
      "यह साइट इसलिए शुरू हुई ताकि केरल के लॉटरी टिकट धारक अंग्रेज़ी और मलयालम में जल्दी और साफ़ तरीके से रिजल्ट देख सकें। साथ ही इनाम क्लेम करने, टैक्स कटौती और टिकट की सुरक्षा पर आसान भाषा में गाइड भी मिलें।",
    founderBio3:
      "संपादक के रूप में Ajo हर गाइड को प्रकाशित करने से पहले जांचते हैं और सुधारों की ज़िम्मेदारी उन्हीं की है। Ajo केरल राज्य लॉटरी विभाग के कर्मचारी नहीं हैं और न ही उससे जुड़े हैं।",
    emailLabel: "ईमेल:",
    sourcingHeading: "हम रिजल्ट कैसे लेते और जांचते हैं",
    sourcingLive:
      "<b>लाइव ड्रॉ।</b> ड्रॉ केरल राज्य लॉटरी विभाग द्वारा गोर्की भवन, तिरुवनंतपुरम में होते हैं (साप्ताहिक लॉटरी के लिए 3:00 PM, बंपर के लिए 2:00 PM)। हम लाइव ड्रॉ देखते हैं और पहला इनाम व शुरुआती इनाम घोषित होते ही 'अस्थायी' लिखकर प्रकाशित करते हैं।",
    sourcingOfficial:
      "<b>आधिकारिक रिजल्ट।</b> जब विभाग <site>statelottery.kerala.gov.in</site> पर अपनी आधिकारिक रिजल्ट शीट प्रकाशित करता है, तो हमारे पेज का हर इनाम स्तर उससे नंबर-दर-नंबर मिलाया जाता है और कोई भी अंतर ठीक किया जाता है।",
    sourcingCheck:
      "<b>दूसरी जांच।</b> टिकट नंबर एक तय फ़ॉर्मेट में डाले जाते हैं और पेज अपडेट होने से पहले असंभव वैल्यू (गलत लंबाई, दोहराई गई एंट्री, छूटे हुए इनाम स्तर) के लिए अपने-आप जांचे जाते हैं।",
    sourcingGazette:
      "<b>गजट ही अंतिम है।</b> केरल सरकार गजट ही रिजल्ट का एकमात्र कानूनी रिकॉर्ड है। हमारे पेज और Result PDF केवल संदर्भ प्रतियां हैं, जो आपका नंबर जल्दी ढूंढने में मदद करती हैं।",
    corrections1:
      "अगर आपको कोई गलत नंबर, तारीख, इनाम राशि या कोई और गलती दिखे, तो पेज का लिंक और क्या बदलना चाहिए, यह लिखकर <mail>{email}</mail> पर ईमेल करें। अगर आपके पास आधिकारिक स्रोत है तो वह भी जोड़ें।",
    corrections2:
      "विजेता नंबरों की गलतियों को तुरंत ठीक किया जाता है: उन्हें आधिकारिक रिजल्ट से मिलाया जाता है और पुष्टि होते ही, आमतौर पर उसी दिन, सुधारा जाता है। बाकी सुधार 3 कार्य दिवसों में देखे जाते हैं। गाइड में बड़े सुधार बदलाव की तारीख के साथ पेज पर लिखे जाते हैं।",
    correctionsHandledBy: "सुधार {name} देखते हैं, जो संस्थापक और संपादक हैं।",
    mission1:
      "हमारा मुख्य मिशन लॉटरी से जुड़ी जानकारी को आम लोगों के लिए आसानी से उपलब्ध कराना है। हम ऐसा सुविधाजनक अनुभव देना चाहते हैं, जिसमें अलग-अलग स्रोतों पर ज़्यादा समय लगाए बिना ज़रूरी जानकारी मिल जाए।",
    mission2:
      "हम स्पष्टता, जानकारी की सटीकता, यूज़र की सुविधा और ज़िम्मेदारी से जानकारी साझा करने को महत्व देते हैं। हम लॉटरी रिजल्ट को समझने लायक तरीके से दिखाने और यह याद दिलाने की कोशिश करते हैं कि जीत की हर जानकारी आधिकारिक स्रोतों से ज़रूर जांचें।",
    principleClarity: "स्पष्टता",
    principleAccuracy: "जानकारी की सटीकता",
    principleConvenience: "यूज़र की सुविधा",
    principleResponsible: "ज़िम्मेदार साझा करना",
    offerHeading: "हमारी वेबसाइट पर उपलब्ध जानकारी",
    offerIntro:
      "हमारी वेबसाइट पर लॉटरी से जुड़ी कई तरह की जानकारी प्रकाशित होती है, जो विज़िटर्स के काम आ सकती है। इनमें से कुछ ज़रूरी जानकारी:",
    offer1Title: "केरल लॉटरी रिजल्ट आज",
    offer1Text:
      "हम ऐसी जानकारी प्रकाशित करते हैं जिससे ताज़ा केरल लॉटरी रिजल्ट आसानी से मिल सकें। इसमें विजेता नंबर, इनाम की जानकारी और ड्रॉ से जुड़ी बातें सरल और समझने लायक तरीके से दी जाती हैं।",
    offer2Title: "रोज़ाना केरल लॉटरी रिजल्ट",
    offer2Text:
      "हम केरल में होने वाले अलग-अलग लॉटरी ड्रॉ की जानकारी देने की कोशिश करते हैं। जानकारी साफ़ तरीके से व्यवस्थित है, ताकि विज़िटर रिजल्ट आसानी से देख और समझ सकें।",
    offer3Title: "लॉटरी ड्रॉ की जानकारी",
    offer3Text:
      "हमारी वेबसाइट पर अलग-अलग ड्रॉ, ड्रॉ की तारीखें, शेड्यूल और रिजल्ट से जुड़ी घोषणाओं की सामान्य जानकारी भी हो सकती है। इससे विज़िटर लॉटरी से जुड़े अपडेट से जुड़े रहते हैं।",
    offer4Title: "विजेता नंबर और इनाम की जानकारी",
    offer4Text:
      "हम विजेता नंबर और इनाम की श्रेणियों को व्यवस्थित तरीके से दिखाते हैं, ताकि प्रकाशित लॉटरी रिजल्ट आसानी से समझे और जांचे जा सकें।",
    accuracyHeading: "जानकारी की सटीकता और भरोसा",
    accuracy1:
      "हम समझते हैं कि विज़िटर्स को सही जानकारी देना कितना ज़रूरी है। इसलिए वेबसाइट पर लॉटरी अपडेट और रिजल्ट प्रकाशित करने से पहले उपलब्ध जानकारी जांचने की उचित कोशिश करते हैं।",
    accuracy2:
      "फिर भी, प्रकाशित जानकारी में कभी-कभी गलती, देरी या बदलाव हो सकता है। इसलिए अंतिम पुष्टि के लिए केवल हमारी वेबसाइट की जानकारी पर निर्भर न रहें।",
    accuracyNote:
      "लॉटरी जीत और इनाम की पात्रता की पुष्टि के लिए केरल राज्य लॉटरी विभाग की आधिकारिक घोषणाएं और आधिकारिक केरल सरकार गजट देखें। आधिकारिक सरकारी रिकॉर्ड में प्रकाशित जानकारी को ही हमेशा अंतिम और प्रामाणिक मानें।",
    independentHeading: "हम एक स्वतंत्र जानकारी वेबसाइट हैं",
    independent1:
      "हमारी वेबसाइट केरल सरकार या केरल राज्य लॉटरी विभाग की आधिकारिक वेबसाइट नहीं है। हम इनमें से किसी भी संस्था से आधिकारिक रूप से जुड़े नहीं हैं, न ही उनकी ओर से मान्यता प्राप्त हैं।",
    independent2:
      "हम एक स्वतंत्र जानकारी प्लेटफ़ॉर्म हैं, जो आम लोगों को लॉटरी से जुड़ी सामान्य जानकारी देता है। हम लॉटरी टिकट बेचते, खरीदते या बांटते नहीं हैं। हम लॉटरी ड्रॉ कराने या इनाम बांटने में शामिल नहीं हैं।",
    independent3:
      "हमारा एकमात्र उद्देश्य लोगों के लिए ज़रूरी लॉटरी जानकारी तक पहुंचना और उसे समझना आसान बनाना है।",
    weAre: "हम हैं",
    weAreNot: "हम नहीं हैं",
    weAre1: "एक स्वतंत्र जानकारी प्लेटफ़ॉर्म",
    weAre2: "लॉटरी जानकारी को आसानी से उपलब्ध कराने पर ध्यान",
    weAre3: "बिना रजिस्ट्रेशन या फ़ीस के मुफ़्त",
    weAreNot1: "केरल सरकार या केरल राज्य लॉटरी विभाग की आधिकारिक वेबसाइट",
    weAreNot2: "लॉटरी टिकट बेचना, खरीदना या बांटना",
    weAreNot3: "लॉटरी ड्रॉ कराना या इनाम बांटना",
    uxHeading: "इस्तेमाल में आसान वेबसाइट",
    ux1: "हम अपनी वेबसाइट को हर तरह के विज़िटर के लिए सरल और सुविधाजनक बनाना चाहते हैं। साफ़ लेआउट, आसान नेविगेशन और स्पष्ट कंटेंट की मदद से ज़रूरी जानकारी जल्दी मिल जाती है।",
    ux2: "हम मोबाइल फ़ोन, टैबलेट और डेस्कटॉप कंप्यूटर, हर डिवाइस पर अच्छा अनुभव देने की कोशिश करते हैं। हमारा लक्ष्य है कि आप कोई भी डिवाइस इस्तेमाल करें, केरल लॉटरी की जानकारी आसानी से मिले।",
    deviceMobile: "मोबाइल",
    deviceTablet: "टैबलेट",
    deviceDesktop: "डेस्कटॉप",
    responsibleHeading: "जानकारी का ज़िम्मेदार उपयोग",
    responsible1:
      "लॉटरी टिकट खरीदना और लॉटरी में भाग लेना निजी फ़ैसले हैं। हमारी वेबसाइट लॉटरी जीतने की गारंटी नहीं देती और न ही पक्के इनाम का वादा करने वाली कोई जानकारी देती है। लॉटरी रिजल्ट पूरी तरह किस्मत पर निर्भर होते हैं।",
    responsible2:
      "हम विज़िटर्स से अनुरोध करते हैं कि पैसों से जुड़े फ़ैसले सोच-समझकर लें और सभी विजेता नंबर व इनाम की जानकारी आधिकारिक सरकारी स्रोतों से जांचें। लॉटरी रिजल्ट के आधार पर कोई भी फ़ैसला लेने से पहले संबंधित आधिकारिक दस्तावेज़ ज़रूर देखें।",
    readDisclaimer: "ज़्यादा जानकारी के लिए हमारा पूरा <link>अस्वीकरण (Disclaimer)</link> पढ़ें।",
    contactHeading: "हमसे संपर्क करें",
    contact1:
      "हम अपने विज़िटर्स की राय, फ़ीडबैक और सुझावों की कद्र करते हैं। वेबसाइट की जानकारी के बारे में सवाल, सुधार के सुझाव, गलती ठीक करने का अनुरोध या कोई सामान्य पूछताछ हो, तो <mail>{email}</mail> पर ईमेल करें या हमारा 'संपर्क करें' पेज देखें। संदेश इडुक्की, केरल में {name} पढ़ते हैं।",
    contact2:
      "विज़िटर्स का फ़ीडबैक हमें कंटेंट बेहतर करने और अच्छा अनुभव देने में मदद करता है। हमारे प्लेटफ़ॉर्म को और उपयोगी बनाने वाले हर सुझाव के लिए हम आभारी हैं।",
    contactCta: "संपर्क पेज पर जाएं",
    commitmentHeading: "हमारी प्रतिबद्धता",
    commitment1:
      "हम लॉटरी से जुड़ी जानकारी सरल, साफ़ और ज़िम्मेदार तरीके से देने के लिए प्रतिबद्ध हैं। पारदर्शिता, कंटेंट की स्पष्टता, यूज़र की सुविधा और ज़िम्मेदारी से जानकारी साझा करना, यही हमारी वेबसाइट के मुख्य सिद्धांत हैं।",
    commitment2:
      "हम अपनी वेबसाइट को केरल लॉटरी रिजल्ट और उससे जुड़ी जानकारी ढूंढने वालों के लिए एक उपयोगी स्वतंत्र स्रोत बनाने की कोशिश जारी रखेंगे।",
    commitmentThanks: "हमारी वेबसाइट पर आने और हम पर भरोसा करने के लिए धन्यवाद!",
  },
  te: {
    metaTitle: "మా గురించి",
    metaDescription:
      "Kerala Lottery Result Today గురించి: కేరళ లాటరీ ఫలితాలు, గెలిచిన నంబర్లు, డ్రా షెడ్యూల్, బహుమతి వివరాలను సులభంగా కనుగొని అర్థం చేసుకోవడానికి సహాయపడే ఒక స్వతంత్ర సమాచార వెబ్‌సైట్.",
    heroBadge: "స్వతంత్ర సమాచార వెబ్‌సైట్",
    heading: "మా గురించి",
    heroIntro:
      "కేరళ లాటరీ ఫలితాలు, డ్రా సమాచారం, గెలిచిన నంబర్లు, బహుమతి వివరాలను సులభంగా, వేగంగా చూడటానికి సహాయపడే ఒక స్వతంత్ర సమాచార వెబ్‌సైట్ మాది. కేరళ లాటరీ ఫలితం ఈరోజు సహా లాటరీకి సంబంధించిన ముఖ్యమైన సమాచారాన్ని సరళంగా, స్పష్టంగా, సౌకర్యంగా అందించడమే మా ప్రధాన లక్ష్యం.",
    ctaTodayResults: "ఈరోజు ఫలితాలు",
    ctaCheckTicket: "మీ టికెట్ చెక్ చేయండి",
    whyIntro:
      "కేరళలో చాలా మంది ప్రతిరోజూ లాటరీ ఫలితాలు చూస్తారు. కానీ సరైన సమాచారం కనుగొనడం, కావాల్సిన ఫలితాన్ని అర్థం చేసుకోవడం కొన్నిసార్లు కష్టంగా ఉంటుంది. ఈ అవసరాన్ని గుర్తించి, లాటరీ సమాచారాన్ని ఒకే చోట అందించేందుకు ఈ వెబ్‌సైట్‌ను రూపొందించాం. దీనివల్ల మీరు వెతుకుతున్న సమాచారం సులభంగా దొరుకుతుంది.",
    tocAria: "ఈ పేజీలో",
    founderHeading: "ఈ సైట్‌ను ఎవరు నడుపుతున్నారు",
    missionHeading: "మా లక్ష్యం",
    tocOffer: "మేము అందించేవి",
    tocSourcing: "ఫలితాలు ఎక్కడి నుంచి",
    correctionsHeading: "సవరణల విధానం",
    tocAccuracy: "ఖచ్చితత్వం",
    tocIndependent: "స్వతంత్రత",
    tocResponsible: "బాధ్యతాయుత వినియోగం",
    tocContact: "సంప్రదించండి",
    founderPhotoAlt: "{name}, Kerala Lottery Result Today {role}",
    founderRole: "వ్యవస్థాపకుడు & ఎడిటర్",
    founderExpertise: "SEO నిపుణుడు · React డెవలపర్",
    founderLocation: "ఇడుక్కి, కేరళ, భారతదేశం",
    founderShortBio:
      "Ajo mon John, కేరళలోని ఇడుక్కికి చెందిన Kerala Lottery Result Today వ్యవస్థాపకుడు, ఎడిటర్. SEO నిపుణుడు, React డెవలపర్ అయిన Ajo ఈ సైట్‌ను నిర్మించారు, ప్రచురించిన ఫలితాలను అధికారిక కేరళ ప్రభుత్వ గెజిట్‌తో సరిపోల్చి తనిఖీ చేస్తారు.",
    founderBio1:
      "Ajo mon John, Kerala Lottery Result Todayని ప్రారంభించి, కేరళలోని ఇడుక్కి నుంచి నడుపుతున్నారు. SEO నిపుణుడు, React డెవలపర్‌గా Ajo ఈ వెబ్‌సైట్‌ను, దాని టికెట్ చెకర్‌ను, ఫలితాల ఆర్కైవ్‌ను డిజైన్ చేసి నిర్మించారు.",
    founderBio2:
      "కేరళలోని లాటరీ టికెట్ ఉన్నవారు ఇంగ్లీష్, మలయాళంలో వేగంగా, స్పష్టంగా ఫలితాలు చూసుకునేందుకు ఈ సైట్ ప్రారంభమైంది. బహుమతి క్లెయిమ్, పన్ను మినహాయింపు, టికెట్ భద్రతపై సరళమైన గైడ్‌లు కూడా ఇక్కడ ఉన్నాయి.",
    founderBio3:
      "ఎడిటర్‌గా Ajo ప్రతి గైడ్‌ను ప్రచురించే ముందు సమీక్షిస్తారు, సవరణల బాధ్యత కూడా ఆయనదే. Ajo కేరళ రాష్ట్ర లాటరీ శాఖలో ఉద్యోగి కాదు, ఆ శాఖతో ఎలాంటి సంబంధం లేదు.",
    emailLabel: "ఈమెయిల్:",
    sourcingHeading: "ఫలితాలను ఎలా సేకరించి ధృవీకరిస్తాం",
    sourcingLive:
      "<b>లైవ్ డ్రా.</b> డ్రాలను కేరళ రాష్ట్ర లాటరీ శాఖ తిరువనంతపురంలోని గోర్కీ భవన్‌లో నిర్వహిస్తుంది (వారపు లాటరీలకు 3:00 PM, బంపర్‌లకు 2:00 PM). మేము లైవ్ డ్రాను అనుసరించి, మొదటి బహుమతి మరియు ప్రారంభ బహుమతులు ప్రకటించగానే 'తాత్కాలికం' అని గుర్తించి ప్రచురిస్తాం.",
    sourcingOfficial:
      "<b>అధికారిక ఫలితం.</b> శాఖ తన అధికారిక ఫలితాల షీట్‌ను <site>statelottery.kerala.gov.in</site>లో ప్రచురించగానే, మా పేజీలోని ప్రతి బహుమతి స్థాయిని నంబర్ వారీగా దానితో సరిపోల్చి, తేడా ఉంటే సరిచేస్తాం.",
    sourcingCheck:
      "<b>రెండో తనిఖీ.</b> టికెట్ నంబర్లను ఒక నిర్దిష్ట ఫార్మాట్‌లో నమోదు చేసి, పేజీ అప్‌డేట్ చేసే ముందు అసాధ్యమైన విలువలు (తప్పు పొడవు, రెండుసార్లు వచ్చిన ఎంట్రీలు, తప్పిపోయిన బహుమతి స్థాయిలు) ఉన్నాయేమో ఆటోమేటిక్‌గా తనిఖీ చేస్తాం.",
    sourcingGazette:
      "<b>గెజిట్ తుది నిర్ణయం.</b> ఫలితాలకు ఏకైక చట్టబద్ధ రికార్డు కేరళ ప్రభుత్వ గెజిట్ మాత్రమే. మా పేజీలు, Result PDFలు మీ నంబర్‌ను త్వరగా కనుగొనడానికి సహాయపడే సూచన కాపీలు మాత్రమే.",
    corrections1:
      "తప్పు నంబర్, తేదీ, బహుమతి మొత్తం లేదా మరేదైనా పొరపాటు కనిపిస్తే, పేజీ లింక్‌తో పాటు ఏమి మార్చాలో రాసి <mail>{email}</mail>కి ఈమెయిల్ చేయండి. అధికారిక ఆధారం మీ దగ్గర ఉంటే దాన్ని కూడా జతచేయండి.",
    corrections2:
      "గెలిచిన నంబర్లలో పొరపాట్లను అత్యవసరంగా పరిగణిస్తాం: వాటిని అధికారిక ఫలితంతో సరిపోల్చి, నిర్ధారణ అయిన వెంటనే (సాధారణంగా అదే రోజు) సరిచేస్తాం. ఇతర సవరణలను 3 పని దినాల్లో సమీక్షిస్తాం. గైడ్‌లలో ముఖ్యమైన సవరణలను మార్పు తేదీతో పాటు పేజీలో పేర్కొంటాం.",
    correctionsHandledBy: "సవరణలను వ్యవస్థాపకుడు & ఎడిటర్ {name} చూసుకుంటారు.",
    mission1:
      "లాటరీకి సంబంధించిన సమాచారాన్ని ప్రజలకు సులభంగా అందుబాటులోకి తేవడమే మా ప్రధాన లక్ష్యం. వేర్వేరు చోట్ల వెతుకుతూ ఎక్కువ సమయం గడపకుండానే కావాల్సిన సమాచారం దొరికేలా సౌకర్యవంతమైన అనుభవాన్ని ఇవ్వాలని ప్రయత్నిస్తాం.",
    mission2:
      "స్పష్టత, సమాచార ఖచ్చితత్వం, వినియోగదారుల సౌలభ్యం, బాధ్యతాయుతంగా సమాచారం పంచుకోవడానికి మేము ప్రాధాన్యం ఇస్తాం. లాటరీ ఫలితాలను అర్థమయ్యేలా చూపించడానికి, గెలుపు సమాచారాన్నంతా అధికారిక మూలాల ద్వారా ధృవీకరించుకోవడం ఎంత ముఖ్యమో గుర్తుచేయడానికి ప్రయత్నిస్తాం.",
    principleClarity: "స్పష్టత",
    principleAccuracy: "సమాచార ఖచ్చితత్వం",
    principleConvenience: "వినియోగదారుల సౌలభ్యం",
    principleResponsible: "బాధ్యతాయుత పంపిణీ",
    offerHeading: "మా వెబ్‌సైట్‌లో లభించే సమాచారం",
    offerIntro:
      "సందర్శకులకు ఉపయోగపడే వివిధ రకాల లాటరీ సమాచారాన్ని మా వెబ్‌సైట్ ప్రచురిస్తుంది. వాటిలో ముఖ్యమైనవి:",
    offer1Title: "కేరళ లాటరీ ఫలితం ఈరోజు",
    offer1Text:
      "తాజా కేరళ లాటరీ ఫలితాలను సులభంగా కనుగొనడానికి సహాయపడే సమాచారాన్ని ప్రచురిస్తాం. గెలిచిన నంబర్లు, బహుమతి వివరాలు, సంబంధిత డ్రా సమాచారం సరళంగా, అర్థమయ్యేలా ఉంటాయి.",
    offer2Title: "రోజువారీ కేరళ లాటరీ ఫలితాలు",
    offer2Text:
      "కేరళలో జరిగే వివిధ లాటరీ డ్రాల సమాచారాన్ని అందించాలని ప్రయత్నిస్తాం. సందర్శకులు ఫలితాలను సులభంగా చూసి అర్థం చేసుకునేలా సమాచారం స్పష్టంగా అమర్చబడింది.",
    offer3Title: "లాటరీ డ్రా సమాచారం",
    offer3Text:
      "వివిధ డ్రాలు, డ్రా తేదీలు, షెడ్యూల్‌లు, ఫలితాలకు సంబంధించిన ప్రకటనల గురించి సాధారణ సమాచారం కూడా మా వెబ్‌సైట్‌లో ఉండవచ్చు. దీనివల్ల లాటరీ అప్‌డేట్‌లు తెలుసుకోవచ్చు.",
    offer4Title: "గెలిచిన నంబర్లు, బహుమతి వివరాలు",
    offer4Text:
      "ప్రచురించిన లాటరీ ఫలితాలను సౌకర్యంగా అర్థం చేసుకుని తనిఖీ చేసుకునేలా గెలిచిన నంబర్లను, బహుమతి విభాగాలను క్రమబద్ధంగా చూపిస్తాం.",
    accuracyHeading: "సమాచార ఖచ్చితత్వం మరియు విశ్వసనీయత",
    accuracy1:
      "సందర్శకులకు ఖచ్చితమైన సమాచారం ఇవ్వడం ఎంత ముఖ్యమో మాకు తెలుసు. అందుకే లాటరీ అప్‌డేట్‌లు, ఫలితాలు ప్రచురించే ముందు అందుబాటులో ఉన్న సమాచారాన్ని సమీక్షించడానికి తగిన ప్రయత్నం చేస్తాం.",
    accuracy2:
      "అయినప్పటికీ, ప్రచురించిన సమాచారంలో అప్పుడప్పుడు పొరపాట్లు, ఆలస్యం లేదా మార్పులు జరగవచ్చు. కాబట్టి తుది నిర్ధారణకు మా వెబ్‌సైట్ సమాచారంపై మాత్రమే ఆధారపడకండి.",
    accuracyNote:
      "లాటరీ గెలుపు, బహుమతి అర్హతను ధృవీకరించుకోవడానికి కేరళ రాష్ట్ర లాటరీ శాఖ అధికారిక ప్రకటనలు, అధికారిక కేరళ ప్రభుత్వ గెజిట్ చూడండి. అధికారిక ప్రభుత్వ రికార్డుల్లో ప్రచురించిన సమాచారమే ఎప్పుడూ తుది, ప్రామాణికమైనది.",
    independentHeading: "మేము ఒక స్వతంత్ర సమాచార వెబ్‌సైట్",
    independent1:
      "మా వెబ్‌సైట్ కేరళ ప్రభుత్వం లేదా కేరళ రాష్ట్ర లాటరీ శాఖ అధికారిక వెబ్‌సైట్ కాదు. ఈ సంస్థలతో మాకు అధికారిక అనుబంధం, సంబంధం లేదా ఆమోదం లేదు.",
    independent2:
      "ప్రజలకు లాటరీ సంబంధిత సాధారణ సమాచారాన్ని అందించే స్వతంత్ర సమాచార వేదికగా పనిచేస్తాం. మేము లాటరీ టికెట్లు అమ్మడం, కొనడం లేదా పంపిణీ చేయడం చేయం. లాటరీ డ్రాలు నిర్వహించడంలో లేదా బహుమతులు పంపిణీ చేయడంలో మా పాత్ర లేదు.",
    independent3:
      "ప్రజలకు అవసరమైన లాటరీ సమాచారాన్ని సులభంగా అందుబాటులోకి తెచ్చి, అర్థమయ్యేలా చేయడమే మా ఏకైక ఉద్దేశం.",
    weAre: "మేము",
    weAreNot: "మేము కాదు",
    weAre1: "ఒక స్వతంత్ర సమాచార వేదిక",
    weAre2: "లాటరీ సమాచారాన్ని సులభంగా అందించడంపై దృష్టి",
    weAre3: "రిజిస్ట్రేషన్ లేదా ఫీజు లేకుండా ఉచితంగా చూడవచ్చు",
    weAreNot1: "కేరళ ప్రభుత్వం లేదా కేరళ రాష్ట్ర లాటరీ శాఖ అధికారిక వెబ్‌సైట్",
    weAreNot2: "లాటరీ టికెట్లు అమ్మడం, కొనడం లేదా పంపిణీ చేయడం",
    weAreNot3: "లాటరీ డ్రాలు నిర్వహించడం లేదా బహుమతులు పంపిణీ చేయడం",
    uxHeading: "ఉపయోగించడానికి సులభమైన వెబ్‌సైట్",
    ux1: "అన్ని రకాల సందర్శకులకు సరళంగా, సౌకర్యంగా ఉండేలా మా వెబ్‌సైట్‌ను రూపొందిస్తాం. శుభ్రమైన లేఅవుట్, సులభమైన నావిగేషన్, స్పష్టమైన కంటెంట్‌తో కావాల్సిన సమాచారం త్వరగా దొరుకుతుంది.",
    ux2: "మొబైల్ ఫోన్, టాబ్లెట్, డెస్క్‌టాప్ కంప్యూటర్, ఏ పరికరంలోనైనా సౌకర్యవంతమైన అనుభవం ఇవ్వడానికి ప్రయత్నిస్తాం. మీరు ఏ పరికరం వాడినా కేరళ లాటరీ సమాచారం సులభంగా అందుబాటులో ఉండటమే మా లక్ష్యం.",
    deviceMobile: "మొబైల్",
    deviceTablet: "టాబ్లెట్",
    deviceDesktop: "డెస్క్‌టాప్",
    responsibleHeading: "సమాచారాన్ని బాధ్యతాయుతంగా వాడటం",
    responsible1:
      "లాటరీ టికెట్లు కొనడం, లాటరీలో పాల్గొనడం వ్యక్తిగత నిర్ణయాలు. మా వెబ్‌సైట్ లాటరీ గెలుపుకు హామీ ఇవ్వదు, ఖచ్చితమైన బహుమతి వస్తుందని చెప్పే సమాచారం ఇవ్వదు. లాటరీ ఫలితాలు పూర్తిగా అదృష్టంపై ఆధారపడతాయి.",
    responsible2:
      "ఆర్థిక నిర్ణయాలు తీసుకునేటప్పుడు జాగ్రత్తగా ఉండాలని, గెలిచిన నంబర్లు, బహుమతి వివరాలన్నింటినీ అధికారిక ప్రభుత్వ మూలాల ద్వారా ధృవీకరించుకోవాలని కోరుతున్నాం. లాటరీ ఫలితాల ఆధారంగా ఏ నిర్ణయం తీసుకునే ముందైనా సంబంధిత అధికారిక పత్రాలను చూడండి.",
    readDisclaimer: "మరిన్ని వివరాలకు మా పూర్తి <link>నిరాకరణ (Disclaimer)</link> చదవండి.",
    contactHeading: "మమ్మల్ని సంప్రదించండి",
    contact1:
      "సందర్శకుల అభిప్రాయాలు, ఫీడ్‌బ్యాక్, సూచనలను మేము విలువైనవిగా భావిస్తాం. వెబ్‌సైట్ సమాచారం గురించి ప్రశ్నలు, మెరుగుదల సూచనలు, సవరణ అభ్యర్థనలు లేదా సాధారణ విచారణలు ఉంటే <mail>{email}</mail>కి ఈమెయిల్ చేయండి లేదా మా 'సంప్రదించండి' పేజీని చూడండి. సందేశాలను కేరళలోని ఇడుక్కిలో ఉన్న {name} చదువుతారు.",
    contact2:
      "సందర్శకుల ఫీడ్‌బ్యాక్ మా కంటెంట్‌ను మెరుగుపరచడానికి, మంచి అనుభవం ఇవ్వడానికి సహాయపడుతుంది. మా వేదికను మరింత ఉపయోగకరంగా చేసే ప్రతి సూచనకు ధన్యవాదాలు.",
    contactCta: "సంప్రదింపుల పేజీకి వెళ్లండి",
    commitmentHeading: "మా నిబద్ధత",
    commitment1:
      "లాటరీ సమాచారాన్ని సరళంగా, స్పష్టంగా, బాధ్యతాయుతంగా అందించడానికి మేము కట్టుబడి ఉన్నాం. పారదర్శకత, కంటెంట్ స్పష్టత, వినియోగదారుల సౌలభ్యం, బాధ్యతాయుత సమాచార పంపిణీ మా వెబ్‌సైట్‌ను నడిపించే ముఖ్య సూత్రాలు.",
    commitment2:
      "కేరళ లాటరీ ఫలితాలు, సంబంధిత సమాచారం కోసం వెతికేవారికి మా వెబ్‌సైట్‌ను ఉపయోగకరమైన స్వతంత్ర సమాచార వనరుగా మార్చే ప్రయత్నం కొనసాగిస్తాం.",
    commitmentThanks: "మా వెబ్‌సైట్‌ను సందర్శించి, మాపై నమ్మకం ఉంచినందుకు ధన్యవాదాలు!",
  },
  kn: {
    metaTitle: "ನಮ್ಮ ಬಗ್ಗೆ",
    metaDescription:
      "Kerala Lottery Result Today ಬಗ್ಗೆ: ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ, ವಿಜೇತ ಸಂಖ್ಯೆಗಳು, ಡ್ರಾ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಬಹುಮಾನ ವಿವರಗಳನ್ನು ಸುಲಭವಾಗಿ ಹುಡುಕಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನೆರವಾಗುವ ಒಂದು ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ವೆಬ್‌ಸೈಟ್.",
    heroBadge: "ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ವೆಬ್‌ಸೈಟ್",
    heading: "ನಮ್ಮ ಬಗ್ಗೆ",
    heroIntro:
      "ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶಗಳು, ಡ್ರಾ ಮಾಹಿತಿ, ವಿಜೇತ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಬಹುಮಾನ ವಿವರಗಳನ್ನು ಸುಲಭವಾಗಿ ಮತ್ತು ವೇಗವಾಗಿ ನೋಡಲು ನೆರವಾಗುವ ಒಂದು ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ವೆಬ್‌ಸೈಟ್ ನಮ್ಮದು. ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು ಸೇರಿದಂತೆ ಲಾಟರಿಗೆ ಸಂಬಂಧಿಸಿದ ಮುಖ್ಯ ಮಾಹಿತಿಯನ್ನು ಸರಳವಾಗಿ, ಸ್ಪಷ್ಟವಾಗಿ ಮತ್ತು ಅನುಕೂಲಕರವಾಗಿ ನೀಡುವುದೇ ನಮ್ಮ ಮುಖ್ಯ ಗುರಿ.",
    ctaTodayResults: "ಇಂದಿನ ಫಲಿತಾಂಶಗಳು",
    ctaCheckTicket: "ನಿಮ್ಮ ಟಿಕೆಟ್ ಪರಿಶೀಲಿಸಿ",
    whyIntro:
      "ಕೇರಳದಲ್ಲಿ ಅನೇಕರು ಪ್ರತಿದಿನ ಲಾಟರಿ ಫಲಿತಾಂಶ ನೋಡುತ್ತಾರೆ. ಆದರೆ ಸರಿಯಾದ ಮಾಹಿತಿ ಹುಡುಕುವುದು ಮತ್ತು ಬೇಕಾದ ಫಲಿತಾಂಶವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಕೆಲವೊಮ್ಮೆ ಕಷ್ಟ. ಈ ಅಗತ್ಯವನ್ನು ಅರಿತು, ಲಾಟರಿ ಮಾಹಿತಿಯನ್ನು ಒಂದೇ ಕಡೆ ನೀಡಲು ಈ ವೆಬ್‌ಸೈಟ್ ರೂಪಿಸಿದ್ದೇವೆ. ಇದರಿಂದ ನೀವು ಹುಡುಕುತ್ತಿರುವ ಮಾಹಿತಿ ಸುಲಭವಾಗಿ ಸಿಗುತ್ತದೆ.",
    tocAria: "ಈ ಪುಟದಲ್ಲಿ",
    founderHeading: "ಈ ಸೈಟ್ ನಡೆಸುವವರು ಯಾರು",
    missionHeading: "ನಮ್ಮ ಧ್ಯೇಯ",
    tocOffer: "ನಾವು ನೀಡುವುದು",
    tocSourcing: "ಫಲಿತಾಂಶಗಳ ಮೂಲ",
    correctionsHeading: "ತಿದ್ದುಪಡಿ ನೀತಿ",
    tocAccuracy: "ನಿಖರತೆ",
    tocIndependent: "ಸ್ವಾತಂತ್ರ್ಯ",
    tocResponsible: "ಜವಾಬ್ದಾರಿಯುತ ಬಳಕೆ",
    tocContact: "ಸಂಪರ್ಕ",
    founderPhotoAlt: "{name}, Kerala Lottery Result Today ನ {role}",
    founderRole: "ಸ್ಥಾಪಕರು & ಸಂಪಾದಕರು",
    founderExpertise: "SEO ತಜ್ಞ · React ಡೆವಲಪರ್",
    founderLocation: "ಇಡುಕ್ಕಿ, ಕೇರಳ, ಭಾರತ",
    founderShortBio:
      "Ajo mon John ಅವರು ಕೇರಳದ ಇಡುಕ್ಕಿಯಲ್ಲಿರುವ Kerala Lottery Result Today ನ ಸ್ಥಾಪಕರು ಮತ್ತು ಸಂಪಾದಕರು. SEO ತಜ್ಞ ಮತ್ತು React ಡೆವಲಪರ್ ಆಗಿರುವ Ajo ಈ ಸೈಟ್ ನಿರ್ಮಿಸಿದ್ದು, ಪ್ರಕಟಿತ ಫಲಿತಾಂಶಗಳನ್ನು ಅಧಿಕೃತ ಕೇರಳ ಸರ್ಕಾರಿ ಗೆಜೆಟ್ ಜೊತೆ ಹೋಲಿಸಿ ಪರಿಶೀಲಿಸುತ್ತಾರೆ.",
    founderBio1:
      "Ajo mon John ಅವರು Kerala Lottery Result Today ಆರಂಭಿಸಿ, ಕೇರಳದ ಇಡುಕ್ಕಿಯಿಂದ ನಡೆಸುತ್ತಿದ್ದಾರೆ. SEO ತಜ್ಞ ಮತ್ತು React ಡೆವಲಪರ್ ಆಗಿ Ajo ಈ ವೆಬ್‌ಸೈಟ್, ಅದರ ಟಿಕೆಟ್ ಚೆಕರ್ ಮತ್ತು ಫಲಿತಾಂಶ ಆರ್ಕೈವ್ ಅನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸಿ ನಿರ್ಮಿಸಿದ್ದಾರೆ.",
    founderBio2:
      "ಕೇರಳದ ಲಾಟರಿ ಟಿಕೆಟ್ ಹೊಂದಿರುವವರು ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಮಲಯಾಳಂನಲ್ಲಿ ವೇಗವಾಗಿ, ಸ್ಪಷ್ಟವಾಗಿ ಫಲಿತಾಂಶ ನೋಡಲು ಅನುಕೂಲವಾಗಲೆಂದು ಈ ಸೈಟ್ ಆರಂಭವಾಯಿತು. ಬಹುಮಾನ ಕ್ಲೈಮ್, ತೆರಿಗೆ ಕಡಿತ ಮತ್ತು ಟಿಕೆಟ್ ಸುರಕ್ಷತೆಯ ಬಗ್ಗೆ ಸರಳ ಮಾರ್ಗದರ್ಶಿಗಳೂ ಇಲ್ಲಿವೆ.",
    founderBio3:
      "ಸಂಪಾದಕರಾಗಿ Ajo ಪ್ರತಿಯೊಂದು ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಪ್ರಕಟಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸುತ್ತಾರೆ ಮತ್ತು ತಿದ್ದುಪಡಿಗಳ ಹೊಣೆ ಅವರದೇ. Ajo ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ಇಲಾಖೆಯ ಉದ್ಯೋಗಿ ಅಲ್ಲ, ಇಲಾಖೆಯೊಂದಿಗೆ ಯಾವುದೇ ಸಂಬಂಧ ಹೊಂದಿಲ್ಲ.",
    emailLabel: "ಇಮೇಲ್:",
    sourcingHeading: "ನಾವು ಫಲಿತಾಂಶಗಳನ್ನು ಹೇಗೆ ಪಡೆದು ಪರಿಶೀಲಿಸುತ್ತೇವೆ",
    sourcingLive:
      "<b>ಲೈವ್ ಡ್ರಾ.</b> ಡ್ರಾಗಳನ್ನು ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ಇಲಾಖೆ ತಿರುವನಂತಪುರದ ಗೋರ್ಕಿ ಭವನದಲ್ಲಿ ನಡೆಸುತ್ತದೆ (ವಾರದ ಲಾಟರಿಗಳಿಗೆ 3:00 PM, ಬಂಪರ್‌ಗಳಿಗೆ 2:00 PM). ನಾವು ಲೈವ್ ಡ್ರಾವನ್ನು ಅನುಸರಿಸಿ, ಮೊದಲ ಬಹುಮಾನ ಮತ್ತು ಆರಂಭಿಕ ಬಹುಮಾನಗಳು ಘೋಷಣೆಯಾದಂತೆ 'ತಾತ್ಕಾಲಿಕ' ಎಂದು ಗುರುತಿಸಿ ಪ್ರಕಟಿಸುತ್ತೇವೆ.",
    sourcingOfficial:
      "<b>ಅಧಿಕೃತ ಫಲಿತಾಂಶ.</b> ಇಲಾಖೆ ತನ್ನ ಅಧಿಕೃತ ಫಲಿತಾಂಶ ಪಟ್ಟಿಯನ್ನು <site>statelottery.kerala.gov.in</site> ನಲ್ಲಿ ಪ್ರಕಟಿಸಿದಾಗ, ನಮ್ಮ ಪುಟದ ಪ್ರತಿಯೊಂದು ಬಹುಮಾನ ಹಂತವನ್ನು ಸಂಖ್ಯೆವಾರು ಅದರೊಂದಿಗೆ ಹೋಲಿಸಿ, ವ್ಯತ್ಯಾಸವಿದ್ದರೆ ಸರಿಪಡಿಸುತ್ತೇವೆ.",
    sourcingCheck:
      "<b>ಎರಡನೇ ಪರಿಶೀಲನೆ.</b> ಟಿಕೆಟ್ ಸಂಖ್ಯೆಗಳನ್ನು ನಿಗದಿತ ಸ್ವರೂಪದಲ್ಲಿ ನಮೂದಿಸಿ, ಪುಟ ನವೀಕರಿಸುವ ಮೊದಲು ಅಸಾಧ್ಯ ಮೌಲ್ಯಗಳು (ತಪ್ಪು ಉದ್ದ, ಪುನರಾವರ್ತಿತ ನಮೂದುಗಳು, ಬಿಟ್ಟುಹೋದ ಬಹುಮಾನ ಹಂತಗಳು) ಇವೆಯೇ ಎಂದು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪರಿಶೀಲಿಸುತ್ತೇವೆ.",
    sourcingGazette:
      "<b>ಗೆಜೆಟ್ ಅಂತಿಮ.</b> ಫಲಿತಾಂಶಗಳ ಏಕೈಕ ಕಾನೂನುಬದ್ಧ ದಾಖಲೆ ಕೇರಳ ಸರ್ಕಾರಿ ಗೆಜೆಟ್. ನಮ್ಮ ಪುಟಗಳು ಮತ್ತು Result PDF ಗಳು ನಿಮ್ಮ ಸಂಖ್ಯೆಯನ್ನು ಬೇಗ ಹುಡುಕಲು ನೆರವಾಗುವ ಉಲ್ಲೇಖ ಪ್ರತಿಗಳು ಮಾತ್ರ.",
    corrections1:
      "ತಪ್ಪು ಸಂಖ್ಯೆ, ದಿನಾಂಕ, ಬಹುಮಾನ ಮೊತ್ತ ಅಥವಾ ಬೇರೆ ಯಾವುದೇ ದೋಷ ಕಂಡರೆ, ಪುಟದ ಲಿಂಕ್ ಮತ್ತು ಏನು ಬದಲಾಗಬೇಕು ಎಂಬುದನ್ನು ಬರೆದು <mail>{email}</mail> ಗೆ ಇಮೇಲ್ ಮಾಡಿ. ಅಧಿಕೃತ ಮೂಲ ನಿಮ್ಮ ಬಳಿ ಇದ್ದರೆ ಅದನ್ನೂ ಸೇರಿಸಿ.",
    corrections2:
      "ವಿಜೇತ ಸಂಖ್ಯೆಗಳ ದೋಷಗಳನ್ನು ತುರ್ತು ಎಂದು ಪರಿಗಣಿಸುತ್ತೇವೆ: ಅವನ್ನು ಅಧಿಕೃತ ಫಲಿತಾಂಶದೊಂದಿಗೆ ಹೋಲಿಸಿ, ಖಚಿತವಾದ ಕೂಡಲೇ (ಸಾಮಾನ್ಯವಾಗಿ ಅದೇ ದಿನ) ಸರಿಪಡಿಸುತ್ತೇವೆ. ಇತರ ತಿದ್ದುಪಡಿಗಳನ್ನು 3 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸುತ್ತೇವೆ. ಮಾರ್ಗದರ್ಶಿಗಳಲ್ಲಿನ ಪ್ರಮುಖ ತಿದ್ದುಪಡಿಗಳನ್ನು ಬದಲಾವಣೆಯ ದಿನಾಂಕದೊಂದಿಗೆ ಪುಟದಲ್ಲಿ ಉಲ್ಲೇಖಿಸುತ್ತೇವೆ.",
    correctionsHandledBy: "ತಿದ್ದುಪಡಿಗಳನ್ನು ಸ್ಥಾಪಕರು & ಸಂಪಾದಕರಾದ {name} ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ.",
    mission1:
      "ಲಾಟರಿಗೆ ಸಂಬಂಧಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಸಾರ್ವಜನಿಕರಿಗೆ ಸುಲಭವಾಗಿ ಲಭ್ಯವಾಗಿಸುವುದೇ ನಮ್ಮ ಮುಖ್ಯ ಧ್ಯೇಯ. ಬೇರೆ ಬೇರೆ ಮೂಲಗಳಲ್ಲಿ ಹುಡುಕಿ ಹೆಚ್ಚು ಸಮಯ ಕಳೆಯದೆ ಬೇಕಾದ ಮಾಹಿತಿ ಸಿಗುವಂತಹ ಅನುಕೂಲಕರ ಅನುಭವ ನೀಡಲು ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.",
    mission2:
      "ಸ್ಪಷ್ಟತೆ, ಮಾಹಿತಿಯ ನಿಖರತೆ, ಬಳಕೆದಾರರ ಅನುಕೂಲ ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತ ಮಾಹಿತಿ ಹಂಚಿಕೆಗೆ ನಾವು ಮಹತ್ವ ನೀಡುತ್ತೇವೆ. ಲಾಟರಿ ಫಲಿತಾಂಶಗಳನ್ನು ಅರ್ಥವಾಗುವ ರೀತಿಯಲ್ಲಿ ತೋರಿಸಲು ಮತ್ತು ಎಲ್ಲಾ ಗೆಲುವಿನ ಮಾಹಿತಿಯನ್ನು ಅಧಿಕೃತ ಮೂಲಗಳ ಮೂಲಕ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳುವ ಮಹತ್ವವನ್ನು ನೆನಪಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.",
    principleClarity: "ಸ್ಪಷ್ಟತೆ",
    principleAccuracy: "ಮಾಹಿತಿಯ ನಿಖರತೆ",
    principleConvenience: "ಬಳಕೆದಾರರ ಅನುಕೂಲ",
    principleResponsible: "ಜವಾಬ್ದಾರಿಯುತ ಹಂಚಿಕೆ",
    offerHeading: "ನಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಸಿಗುವ ಮಾಹಿತಿ",
    offerIntro:
      "ಸಂದರ್ಶಕರಿಗೆ ಉಪಯುಕ್ತವಾಗಬಹುದಾದ ವಿವಿಧ ರೀತಿಯ ಲಾಟರಿ ಮಾಹಿತಿಯನ್ನು ನಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಪ್ರಕಟಿಸುತ್ತದೆ. ಅವುಗಳಲ್ಲಿ ಮುಖ್ಯವಾದವು:",
    offer1Title: "ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು",
    offer1Text:
      "ಇತ್ತೀಚಿನ ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶಗಳನ್ನು ಸುಲಭವಾಗಿ ಹುಡುಕಲು ನೆರವಾಗುವ ಮಾಹಿತಿಯನ್ನು ಪ್ರಕಟಿಸುತ್ತೇವೆ. ವಿಜೇತ ಸಂಖ್ಯೆಗಳು, ಬಹುಮಾನ ವಿವರಗಳು ಮತ್ತು ಸಂಬಂಧಿತ ಡ್ರಾ ಮಾಹಿತಿಯನ್ನು ಸರಳ, ಅರ್ಥವಾಗುವ ರೂಪದಲ್ಲಿ ನೀಡುತ್ತೇವೆ.",
    offer2Title: "ದೈನಂದಿನ ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶಗಳು",
    offer2Text:
      "ಕೇರಳದಲ್ಲಿ ನಡೆಯುವ ವಿವಿಧ ಲಾಟರಿ ಡ್ರಾಗಳ ಮಾಹಿತಿ ನೀಡಲು ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ. ಸಂದರ್ಶಕರು ಫಲಿತಾಂಶಗಳನ್ನು ಸುಲಭವಾಗಿ ನೋಡಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವಂತೆ ಮಾಹಿತಿಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಜೋಡಿಸಲಾಗಿದೆ.",
    offer3Title: "ಲಾಟರಿ ಡ್ರಾ ಮಾಹಿತಿ",
    offer3Text:
      "ವಿವಿಧ ಡ್ರಾಗಳು, ಡ್ರಾ ದಿನಾಂಕಗಳು, ವೇಳಾಪಟ್ಟಿಗಳು ಮತ್ತು ಫಲಿತಾಂಶಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಪ್ರಕಟಣೆಗಳ ಬಗ್ಗೆ ಸಾಮಾನ್ಯ ಮಾಹಿತಿಯೂ ನಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಇರಬಹುದು. ಇದು ಲಾಟರಿ ಸುದ್ದಿಗಳ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಲು ನೆರವಾಗುತ್ತದೆ.",
    offer4Title: "ವಿಜೇತ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಬಹುಮಾನ ವಿವರಗಳು",
    offer4Text:
      "ಪ್ರಕಟಿತ ಲಾಟರಿ ಫಲಿತಾಂಶಗಳನ್ನು ಅನುಕೂಲಕರವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಂಡು ಪರಿಶೀಲಿಸಲು ನೆರವಾಗುವಂತೆ ವಿಜೇತ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಬಹುಮಾನ ವರ್ಗಗಳನ್ನು ಕ್ರಮಬದ್ಧವಾಗಿ ತೋರಿಸುತ್ತೇವೆ.",
    accuracyHeading: "ಮಾಹಿತಿಯ ನಿಖರತೆ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹತೆ",
    accuracy1:
      "ಸಂದರ್ಶಕರಿಗೆ ನಿಖರ ಮಾಹಿತಿ ನೀಡುವುದು ಎಷ್ಟು ಮುಖ್ಯ ಎಂಬುದು ನಮಗೆ ಗೊತ್ತು. ಆದ್ದರಿಂದ ಲಾಟರಿ ಅಪ್‌ಡೇಟ್‌ಗಳು ಮತ್ತು ಫಲಿತಾಂಶಗಳನ್ನು ಪ್ರಕಟಿಸುವ ಮೊದಲು ಲಭ್ಯವಿರುವ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ಸೂಕ್ತ ಪ್ರಯತ್ನ ಮಾಡುತ್ತೇವೆ.",
    accuracy2:
      "ಆದರೂ, ಪ್ರಕಟಿತ ಮಾಹಿತಿಯಲ್ಲಿ ಕೆಲವೊಮ್ಮೆ ದೋಷಗಳು, ವಿಳಂಬ ಅಥವಾ ಬದಲಾವಣೆಗಳು ಆಗಬಹುದು. ಆದ್ದರಿಂದ ಅಂತಿಮ ದೃಢೀಕರಣಕ್ಕೆ ನಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಬೇಡಿ.",
    accuracyNote:
      "ಲಾಟರಿ ಗೆಲುವು ಮತ್ತು ಬಹುಮಾನ ಅರ್ಹತೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ಇಲಾಖೆಯ ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ಅಧಿಕೃತ ಕೇರಳ ಸರ್ಕಾರಿ ಗೆಜೆಟ್ ನೋಡಿ. ಅಧಿಕೃತ ಸರ್ಕಾರಿ ದಾಖಲೆಗಳಲ್ಲಿ ಪ್ರಕಟವಾದ ಮಾಹಿತಿಯೇ ಯಾವಾಗಲೂ ಅಂತಿಮ ಮತ್ತು ಪ್ರಾಮಾಣಿಕ.",
    independentHeading: "ನಾವು ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ವೆಬ್‌ಸೈಟ್",
    independent1:
      "ನಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಕೇರಳ ಸರ್ಕಾರ ಅಥವಾ ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ಇಲಾಖೆಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ. ಈ ಸಂಸ್ಥೆಗಳೊಂದಿಗೆ ನಮಗೆ ಅಧಿಕೃತ ಸಂಬಂಧ, ಸಹಯೋಗ ಅಥವಾ ಅನುಮೋದನೆ ಇಲ್ಲ.",
    independent2:
      "ಸಾರ್ವಜನಿಕರಿಗೆ ಲಾಟರಿ ಸಂಬಂಧಿತ ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ನೀಡುವ ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ವೇದಿಕೆಯಾಗಿ ನಾವು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತೇವೆ. ನಾವು ಲಾಟರಿ ಟಿಕೆಟ್‌ಗಳನ್ನು ಮಾರುವುದಿಲ್ಲ, ಖರೀದಿಸುವುದಿಲ್ಲ ಅಥವಾ ವಿತರಿಸುವುದಿಲ್ಲ. ಲಾಟರಿ ಡ್ರಾ ನಡೆಸುವುದರಲ್ಲಿ ಅಥವಾ ಬಹುಮಾನ ವಿತರಣೆಯಲ್ಲಿ ನಮ್ಮ ಪಾತ್ರವಿಲ್ಲ.",
    independent3:
      "ಸಾರ್ವಜನಿಕರಿಗೆ ಬೇಕಾದ ಲಾಟರಿ ಮಾಹಿತಿಯನ್ನು ಸುಲಭವಾಗಿ ಸಿಗುವಂತೆ ಮತ್ತು ಅರ್ಥವಾಗುವಂತೆ ಮಾಡುವುದೇ ನಮ್ಮ ಏಕೈಕ ಉದ್ದೇಶ.",
    weAre: "ನಾವು",
    weAreNot: "ನಾವು ಅಲ್ಲ",
    weAre1: "ಒಂದು ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ವೇದಿಕೆ",
    weAre2: "ಲಾಟರಿ ಮಾಹಿತಿಯನ್ನು ಸುಲಭವಾಗಿ ತಲುಪಿಸುವುದರ ಮೇಲೆ ಗಮನ",
    weAre3: "ನೋಂದಣಿ ಅಥವಾ ಶುಲ್ಕವಿಲ್ಲದೆ ಉಚಿತವಾಗಿ ನೋಡಬಹುದು",
    weAreNot1: "ಕೇರಳ ಸರ್ಕಾರ ಅಥವಾ ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ಇಲಾಖೆಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್",
    weAreNot2: "ಲಾಟರಿ ಟಿಕೆಟ್ ಮಾರಾಟ, ಖರೀದಿ ಅಥವಾ ವಿತರಣೆ",
    weAreNot3: "ಲಾಟರಿ ಡ್ರಾ ನಡೆಸುವುದು ಅಥವಾ ಬಹುಮಾನ ವಿತರಣೆ",
    uxHeading: "ಬಳಸಲು ಸುಲಭವಾದ ವೆಬ್‌ಸೈಟ್",
    ux1: "ಎಲ್ಲಾ ಹಿನ್ನೆಲೆಯ ಸಂದರ್ಶಕರಿಗೂ ಸರಳ ಮತ್ತು ಅನುಕೂಲಕರವಾಗುವಂತೆ ನಮ್ಮ ವೆಬ್‌ಸೈಟ್ ರೂಪಿಸುತ್ತೇವೆ. ಸ್ವಚ್ಛ ವಿನ್ಯಾಸ, ಸುಲಭ ನ್ಯಾವಿಗೇಶನ್ ಮತ್ತು ಸ್ಪಷ್ಟ ವಿಷಯದಿಂದ ಬೇಕಾದ ಮಾಹಿತಿ ಬೇಗ ಸಿಗುತ್ತದೆ.",
    ux2: "ಮೊಬೈಲ್ ಫೋನ್, ಟ್ಯಾಬ್ಲೆಟ್ ಮತ್ತು ಡೆಸ್ಕ್‌ಟಾಪ್ ಕಂಪ್ಯೂಟರ್ ಸೇರಿದಂತೆ ಯಾವುದೇ ಸಾಧನದಲ್ಲಿ ಅನುಕೂಲಕರ ಅನುಭವ ನೀಡಲು ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ. ನೀವು ಯಾವುದೇ ಸಾಧನ ಬಳಸಿದರೂ ಕೇರಳ ಲಾಟರಿ ಮಾಹಿತಿ ಸುಲಭವಾಗಿ ಸಿಗಬೇಕು ಎಂಬುದೇ ನಮ್ಮ ಗುರಿ.",
    deviceMobile: "ಮೊಬೈಲ್",
    deviceTablet: "ಟ್ಯಾಬ್ಲೆಟ್",
    deviceDesktop: "ಡೆಸ್ಕ್‌ಟಾಪ್",
    responsibleHeading: "ಮಾಹಿತಿಯ ಜವಾಬ್ದಾರಿಯುತ ಬಳಕೆ",
    responsible1:
      "ಲಾಟರಿ ಟಿಕೆಟ್ ಖರೀದಿಸುವುದು ಮತ್ತು ಲಾಟರಿಯಲ್ಲಿ ಭಾಗವಹಿಸುವುದು ವೈಯಕ್ತಿಕ ನಿರ್ಧಾರಗಳು. ನಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಲಾಟರಿ ಗೆಲುವಿನ ಖಾತರಿ ನೀಡುವುದಿಲ್ಲ, ಖಚಿತ ಬಹುಮಾನದ ಭರವಸೆ ನೀಡುವ ಯಾವುದೇ ಮಾಹಿತಿಯನ್ನೂ ನೀಡುವುದಿಲ್ಲ. ಲಾಟರಿ ಫಲಿತಾಂಶಗಳು ಅದೃಷ್ಟವನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಿವೆ.",
    responsible2:
      "ಹಣಕಾಸಿನ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವಾಗ ಎಚ್ಚರಿಕೆಯಿಂದಿರಲು ಮತ್ತು ಎಲ್ಲಾ ವಿಜೇತ ಸಂಖ್ಯೆಗಳು ಹಾಗೂ ಬಹುಮಾನ ವಿವರಗಳನ್ನು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಮೂಲಗಳ ಮೂಲಕ ಪರಿಶೀಲಿಸಲು ವಿನಂತಿಸುತ್ತೇವೆ. ಲಾಟರಿ ಫಲಿತಾಂಶದ ಆಧಾರದ ಮೇಲೆ ಯಾವುದೇ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಸಂಬಂಧಿತ ಅಧಿಕೃತ ದಾಖಲೆಗಳನ್ನು ನೋಡಿ.",
    readDisclaimer: "ಹೆಚ್ಚಿನ ವಿವರಗಳಿಗೆ ನಮ್ಮ ಪೂರ್ಣ <link>ಹಕ್ಕು ನಿರಾಕರಣೆ (Disclaimer)</link> ಓದಿ.",
    contactHeading: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
    contact1:
      "ಸಂದರ್ಶಕರ ಅಭಿಪ್ರಾಯ, ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ಸಲಹೆಗಳನ್ನು ನಾವು ಗೌರವಿಸುತ್ತೇವೆ. ವೆಬ್‌ಸೈಟ್ ಮಾಹಿತಿಯ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳು, ಸುಧಾರಣೆಗೆ ಸಲಹೆಗಳು, ತಿದ್ದುಪಡಿ ವಿನಂತಿಗಳು ಅಥವಾ ಸಾಮಾನ್ಯ ವಿಚಾರಣೆಗಳಿದ್ದರೆ <mail>{email}</mail> ಗೆ ಇಮೇಲ್ ಮಾಡಿ ಅಥವಾ ನಮ್ಮ 'ಸಂಪರ್ಕಿಸಿ' ಪುಟಕ್ಕೆ ಭೇಟಿ ನೀಡಿ. ಸಂದೇಶಗಳನ್ನು ಕೇರಳದ ಇಡುಕ್ಕಿಯಲ್ಲಿರುವ {name} ಓದುತ್ತಾರೆ.",
    contact2:
      "ಸಂದರ್ಶಕರ ಪ್ರತಿಕ್ರಿಯೆಗಳು ನಮ್ಮ ವಿಷಯವನ್ನು ಸುಧಾರಿಸಲು ಮತ್ತು ಉತ್ತಮ ಅನುಭವ ನೀಡಲು ನೆರವಾಗುತ್ತವೆ. ನಮ್ಮ ವೇದಿಕೆಯನ್ನು ಇನ್ನಷ್ಟು ಉಪಯುಕ್ತವಾಗಿಸುವ ಪ್ರತಿಯೊಂದು ಸಲಹೆಗೂ ಧನ್ಯವಾದಗಳು.",
    contactCta: "ಸಂಪರ್ಕ ಪುಟಕ್ಕೆ ಹೋಗಿ",
    commitmentHeading: "ನಮ್ಮ ಬದ್ಧತೆ",
    commitment1:
      "ಲಾಟರಿ ಮಾಹಿತಿಯನ್ನು ಸರಳವಾಗಿ, ಸ್ಪಷ್ಟವಾಗಿ ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತವಾಗಿ ನೀಡಲು ನಾವು ಬದ್ಧರಾಗಿದ್ದೇವೆ. ಪಾರದರ್ಶಕತೆ, ವಿಷಯದ ಸ್ಪಷ್ಟತೆ, ಬಳಕೆದಾರರ ಅನುಕೂಲ ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತ ಮಾಹಿತಿ ಹಂಚಿಕೆ ನಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ನ ಮುಖ್ಯ ತತ್ವಗಳು.",
    commitment2:
      "ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶಗಳು ಮತ್ತು ಸಂಬಂಧಿತ ಮಾಹಿತಿ ಹುಡುಕುವವರಿಗೆ ನಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಉಪಯುಕ್ತ ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ಮೂಲವಾಗುವಂತೆ ನಮ್ಮ ಪ್ರಯತ್ನ ಮುಂದುವರಿಸುತ್ತೇವೆ.",
    commitmentThanks: "ನಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ ನಮ್ಮ ಮೇಲೆ ನಂಬಿಕೆ ಇಟ್ಟಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು!",
  },
  bn: {
    metaTitle: "আমাদের সম্পর্কে",
    metaDescription:
      "Kerala Lottery Result Today সম্পর্কে: একটি স্বাধীন তথ্য ওয়েবসাইট, যা কেরালা লটারি রেজাল্ট, বিজয়ী নম্বর, ড্র-এর সময়সূচি ও পুরস্কারের তথ্য খুঁজে পাওয়া ও বোঝা সহজ করে।",
    heroBadge: "স্বাধীন তথ্য ওয়েবসাইট",
    heading: "আমাদের সম্পর্কে",
    heroIntro:
      "আমরা একটি স্বাধীন তথ্য ওয়েবসাইট, যা কেরালা লটারি রেজাল্ট, ড্র-এর তথ্য, বিজয়ী নম্বর ও পুরস্কারের বিবরণ সহজে ও দ্রুত দেখতে সাহায্য করে। কেরালা লটারি রেজাল্ট আজ সহ লটারি সংক্রান্ত গুরুত্বপূর্ণ তথ্য সহজ, পরিষ্কার ও সুবিধাজনকভাবে দেওয়াই আমাদের মূল লক্ষ্য।",
    ctaTodayResults: "আজকের রেজাল্ট",
    ctaCheckTicket: "আপনার টিকিট মিলিয়ে দেখুন",
    whyIntro:
      "কেরালায় অনেকেই প্রতিদিন লটারি রেজাল্ট দেখেন। কিন্তু সঠিক তথ্য খুঁজে পাওয়া ও প্রয়োজনীয় রেজাল্ট বোঝা কখনও কখনও কঠিন হয়। এই প্রয়োজনের কথা ভেবে আমরা ওয়েবসাইটটি তৈরি করেছি, যাতে লটারি সংক্রান্ত তথ্য এক জায়গায় পাওয়া যায় এবং আপনি যা খুঁজছেন তা সহজে পান।",
    tocAria: "এই পেজে",
    founderHeading: "এই সাইট কে চালান",
    missionHeading: "আমাদের লক্ষ্য",
    tocOffer: "আমরা যা দিই",
    tocSourcing: "রেজাল্টের উৎস",
    correctionsHeading: "সংশোধন নীতি",
    tocAccuracy: "নির্ভুলতা",
    tocIndependent: "স্বাধীনতা",
    tocResponsible: "দায়িত্বশীল ব্যবহার",
    tocContact: "যোগাযোগ",
    founderPhotoAlt: "{name}, Kerala Lottery Result Today-এর {role}",
    founderRole: "প্রতিষ্ঠাতা ও সম্পাদক",
    founderExpertise: "SEO বিশেষজ্ঞ · React ডেভেলপার",
    founderLocation: "ইডুক্কি, কেরালা, ভারত",
    founderShortBio:
      "Ajo mon John কেরালার ইডুক্কিতে থাকেন এবং Kerala Lottery Result Today-এর প্রতিষ্ঠাতা ও সম্পাদক। SEO বিশেষজ্ঞ ও React ডেভেলপার Ajo এই সাইটটি তৈরি করেছেন এবং প্রকাশিত রেজাল্ট সরকারি কেরালা গেজেটের সঙ্গে মিলিয়ে দেখেন।",
    founderBio1:
      "Ajo mon John, Kerala Lottery Result Today শুরু করেছেন এবং কেরালার ইডুক্কি থেকে এটি চালান। SEO বিশেষজ্ঞ ও React ডেভেলপার হিসেবে Ajo এই ওয়েবসাইট, এর টিকিট চেকার ও রেজাল্ট আর্কাইভ ডিজাইন করে তৈরি করেছেন।",
    founderBio2:
      "কেরালার লটারি টিকিটধারীরা যাতে ইংরেজি ও মালয়ালমে দ্রুত ও পরিষ্কারভাবে রেজাল্ট দেখতে পারেন, সেজন্য সাইটটি শুরু হয়েছিল। পুরস্কার দাবি, কর কাটা ও টিকিটের সুরক্ষা নিয়ে সহজ ভাষায় গাইডও এখানে আছে।",
    founderBio3:
      "সম্পাদক হিসেবে Ajo প্রতিটি গাইড প্রকাশের আগে দেখে নেন এবং সংশোধনের দায়িত্বও তাঁর। Ajo কেরালা রাজ্য লটারি বিভাগের কর্মী নন এবং বিভাগের সঙ্গে কোনোভাবে যুক্ত নন।",
    emailLabel: "ইমেল:",
    sourcingHeading: "আমরা কীভাবে রেজাল্ট সংগ্রহ ও যাচাই করি",
    sourcingLive:
      "<b>লাইভ ড্র।</b> কেরালা রাজ্য লটারি বিভাগ তিরুবনন্তপুরমের গোর্কি ভবনে ড্র করে (সাপ্তাহিক লটারির জন্য 3:00 PM, বাম্পারের জন্য 2:00 PM)। আমরা লাইভ ড্র অনুসরণ করি এবং প্রথম পুরস্কার ও শুরুর পুরস্কারগুলো ঘোষণার সঙ্গে সঙ্গে 'অস্থায়ী' চিহ্ন দিয়ে প্রকাশ করি।",
    sourcingOfficial:
      "<b>সরকারি রেজাল্ট।</b> বিভাগ যখন <site>statelottery.kerala.gov.in</site>-এ সরকারি রেজাল্ট শিট প্রকাশ করে, তখন আমাদের পেজের প্রতিটি পুরস্কার স্তর নম্বর ধরে ধরে তার সঙ্গে মেলানো হয় এবং কোনো পার্থক্য থাকলে ঠিক করা হয়।",
    sourcingCheck:
      "<b>দ্বিতীয় যাচাই।</b> টিকিট নম্বর একটি নির্দিষ্ট ফরম্যাটে লেখা হয় এবং পেজ আপডেটের আগে অসম্ভব মান (ভুল দৈর্ঘ্য, একই এন্ট্রি দুবার, বাদ পড়া পুরস্কার স্তর) আছে কি না তা স্বয়ংক্রিয়ভাবে যাচাই হয়।",
    sourcingGazette:
      "<b>গেজেটই চূড়ান্ত।</b> রেজাল্টের একমাত্র আইনি রেকর্ড কেরালা সরকারি গেজেট। আমাদের পেজ ও Result PDF শুধু রেফারেন্স কপি, যা আপনার নম্বর দ্রুত খুঁজে পেতে সাহায্য করে।",
    corrections1:
      "কোনো ভুল নম্বর, তারিখ, পুরস্কারের অঙ্ক বা অন্য কোনো ভুল দেখলে, পেজের লিংক ও কী বদলানো দরকার লিখে <mail>{email}</mail>-এ ইমেল করুন। সরকারি উৎস থাকলে সেটিও দিন।",
    corrections2:
      "বিজয়ী নম্বরের ভুলকে জরুরি হিসেবে দেখা হয়: সরকারি রেজাল্টের সঙ্গে মিলিয়ে নিশ্চিত হলেই, সাধারণত সেদিনই, ঠিক করা হয়। অন্যান্য সংশোধন 3 কর্মদিবসের মধ্যে দেখা হয়। গাইডে বড় সংশোধন হলে পরিবর্তনের তারিখসহ পেজে উল্লেখ করা হয়।",
    correctionsHandledBy: "সংশোধনের দায়িত্বে আছেন প্রতিষ্ঠাতা ও সম্পাদক {name}।",
    mission1:
      "লটারি সংক্রান্ত তথ্য সাধারণ মানুষের কাছে সহজলভ্য করাই আমাদের প্রধান লক্ষ্য। নানা জায়গায় খুঁজে বেশি সময় নষ্ট না করেই যাতে প্রয়োজনীয় তথ্য পাওয়া যায়, সেরকম সুবিধাজনক অভিজ্ঞতা দিতে চাই।",
    mission2:
      "আমরা স্পষ্টতা, তথ্যের নির্ভুলতা, ব্যবহারকারীর সুবিধা ও দায়িত্বশীলভাবে তথ্য শেয়ার করাকে গুরুত্ব দিই। লটারি রেজাল্ট বোধগম্যভাবে দেখাতে এবং জয়ের সব তথ্য সরকারি উৎস থেকে যাচাই করার গুরুত্ব মনে করিয়ে দিতে চেষ্টা করি।",
    principleClarity: "স্পষ্টতা",
    principleAccuracy: "তথ্যের নির্ভুলতা",
    principleConvenience: "ব্যবহারকারীর সুবিধা",
    principleResponsible: "দায়িত্বশীল শেয়ারিং",
    offerHeading: "আমাদের ওয়েবসাইটে যে তথ্য পাবেন",
    offerIntro:
      "আমাদের ওয়েবসাইটে লটারি সংক্রান্ত নানা ধরনের তথ্য প্রকাশিত হয়, যা দর্শকদের কাজে লাগতে পারে। তার মধ্যে গুরুত্বপূর্ণ কিছু:",
    offer1Title: "কেরালা লটারি রেজাল্ট আজ",
    offer1Text:
      "সর্বশেষ কেরালা লটারি রেজাল্ট সহজে খুঁজে পেতে সাহায্য করে এমন তথ্য আমরা প্রকাশ করি। বিজয়ী নম্বর, পুরস্কারের বিবরণ ও ড্র সংক্রান্ত তথ্য সহজ ও বোধগম্যভাবে দেওয়া হয়।",
    offer2Title: "প্রতিদিনের কেরালা লটারি রেজাল্ট",
    offer2Text:
      "কেরালায় হওয়া বিভিন্ন লটারি ড্র-এর তথ্য দেওয়ার চেষ্টা করি। তথ্য পরিষ্কারভাবে সাজানো থাকে, যাতে দর্শকরা সহজে রেজাল্ট দেখতে ও বুঝতে পারেন।",
    offer3Title: "লটারি ড্র-এর তথ্য",
    offer3Text:
      "আমাদের ওয়েবসাইটে বিভিন্ন ড্র, ড্র-এর তারিখ, সময়সূচি ও রেজাল্ট সংক্রান্ত ঘোষণার সাধারণ তথ্যও থাকতে পারে। এতে দর্শকরা লটারির খবরাখবর জানতে পারেন।",
    offer4Title: "বিজয়ী নম্বর ও পুরস্কারের বিবরণ",
    offer4Text:
      "প্রকাশিত লটারি রেজাল্ট সুবিধামতো বুঝতে ও মিলিয়ে দেখতে বিজয়ী নম্বর ও পুরস্কারের বিভাগগুলো গুছিয়ে দেখাই।",
    accuracyHeading: "তথ্যের নির্ভুলতা ও নির্ভরযোগ্যতা",
    accuracy1:
      "দর্শকদের সঠিক তথ্য দেওয়া কতটা জরুরি, তা আমরা বুঝি। তাই ওয়েবসাইটে লটারির আপডেট ও রেজাল্ট প্রকাশের আগে প্রাপ্ত তথ্য যাচাই করার যথাযথ চেষ্টা করি।",
    accuracy2:
      "তবুও প্রকাশিত তথ্যে মাঝে মাঝে ভুল, দেরি বা পরিবর্তন হতে পারে। তাই চূড়ান্ত নিশ্চিতকরণের জন্য শুধু আমাদের ওয়েবসাইটের তথ্যের উপর নির্ভর করবেন না।",
    accuracyNote:
      "লটারি জয় ও পুরস্কারের যোগ্যতা যাচাই করতে কেরালা রাজ্য লটারি বিভাগের সরকারি ঘোষণা ও সরকারি কেরালা গেজেট দেখুন। সরকারি রেকর্ডে প্রকাশিত তথ্যই সবসময় চূড়ান্ত ও প্রামাণিক।",
    independentHeading: "আমরা একটি স্বাধীন তথ্য ওয়েবসাইট",
    independent1:
      "আমাদের ওয়েবসাইট কেরালা সরকার বা কেরালা রাজ্য লটারি বিভাগের সরকারি ওয়েবসাইট নয়। এই প্রতিষ্ঠানগুলোর সঙ্গে আমাদের কোনো সরকারি সম্পর্ক, যোগাযোগ বা অনুমোদন নেই।",
    independent2:
      "আমরা একটি স্বাধীন তথ্য প্ল্যাটফর্ম, যা সাধারণ মানুষকে লটারি সংক্রান্ত সাধারণ তথ্য দেয়। আমরা লটারি টিকিট বিক্রি, কেনা বা বিতরণ করি না। লটারি ড্র পরিচালনা বা পুরস্কার বিতরণে আমাদের কোনো ভূমিকা নেই।",
    independent3:
      "মানুষের জন্য প্রাসঙ্গিক লটারি তথ্য সহজলভ্য ও বোধগম্য করাই আমাদের একমাত্র উদ্দেশ্য।",
    weAre: "আমরা যা",
    weAreNot: "আমরা যা নই",
    weAre1: "একটি স্বাধীন তথ্য প্ল্যাটফর্ম",
    weAre2: "লটারির তথ্য সহজলভ্য করায় মনোযোগী",
    weAre3: "রেজিস্ট্রেশন বা ফি ছাড়াই বিনামূল্যে দেখা যায়",
    weAreNot1: "কেরালা সরকার বা কেরালা রাজ্য লটারি বিভাগের সরকারি ওয়েবসাইট",
    weAreNot2: "লটারি টিকিট বিক্রি, কেনা বা বিতরণ",
    weAreNot3: "লটারি ড্র পরিচালনা বা পুরস্কার বিতরণ",
    uxHeading: "সহজে ব্যবহারযোগ্য ওয়েবসাইট",
    ux1: "সব ধরনের দর্শকের জন্য ওয়েবসাইটটি সহজ ও সুবিধাজনক করতে চাই। পরিচ্ছন্ন লেআউট, সহজ নেভিগেশন ও স্পষ্ট কনটেন্টের ফলে প্রয়োজনীয় তথ্য দ্রুত পাওয়া যায়।",
    ux2: "মোবাইল ফোন, ট্যাবলেট ও ডেস্কটপ কম্পিউটার, সব ডিভাইসেই সুবিধাজনক অভিজ্ঞতা দেওয়ার চেষ্টা করি। আপনি যে ডিভাইসই ব্যবহার করুন, কেরালা লটারির তথ্য সহজে পাওয়াই আমাদের লক্ষ্য।",
    deviceMobile: "মোবাইল",
    deviceTablet: "ট্যাবলেট",
    deviceDesktop: "ডেস্কটপ",
    responsibleHeading: "তথ্যের দায়িত্বশীল ব্যবহার",
    responsible1:
      "লটারি টিকিট কেনা ও লটারিতে অংশ নেওয়া ব্যক্তিগত সিদ্ধান্ত। আমাদের ওয়েবসাইট লটারি জেতার নিশ্চয়তা দেয় না এবং নিশ্চিত পুরস্কারের প্রতিশ্রুতি দেয় এমন কোনো তথ্যও দেয় না। লটারির রেজাল্ট পুরোপুরি ভাগ্যের উপর নির্ভর করে।",
    responsible2:
      "আর্থিক সিদ্ধান্ত নেওয়ার সময় সতর্ক থাকতে এবং সব বিজয়ী নম্বর ও পুরস্কারের বিবরণ সরকারি উৎস থেকে যাচাই করতে অনুরোধ করি। লটারির রেজাল্টের ভিত্তিতে কোনো সিদ্ধান্ত নেওয়ার আগে সংশ্লিষ্ট সরকারি নথি অবশ্যই দেখুন।",
    readDisclaimer: "আরও বিস্তারিত জানতে আমাদের সম্পূর্ণ <link>দাবিত্যাগ (Disclaimer)</link> পড়ুন।",
    contactHeading: "যোগাযোগ করুন",
    contact1:
      "আমরা দর্শকদের মতামত, ফিডব্যাক ও পরামর্শকে মূল্য দিই। ওয়েবসাইটের তথ্য নিয়ে প্রশ্ন, উন্নতির পরামর্শ, সংশোধনের অনুরোধ বা সাধারণ জিজ্ঞাসা থাকলে <mail>{email}</mail>-এ ইমেল করুন অথবা আমাদের 'যোগাযোগ' পেজে যান। বার্তাগুলো পড়েন কেরালার ইডুক্কিতে থাকা {name}।",
    contact2:
      "দর্শকদের ফিডব্যাক আমাদের কনটেন্ট উন্নত করতে ও ভালো অভিজ্ঞতা দিতে সাহায্য করে। আমাদের প্ল্যাটফর্মকে আরও উপযোগী করে তোলে এমন প্রতিটি পরামর্শের জন্য ধন্যবাদ।",
    contactCta: "যোগাযোগ পেজে যান",
    commitmentHeading: "আমাদের অঙ্গীকার",
    commitment1:
      "লটারি সংক্রান্ত তথ্য সহজ, পরিষ্কার ও দায়িত্বশীলভাবে দিতে আমরা অঙ্গীকারবদ্ধ। স্বচ্ছতা, কনটেন্টের স্পষ্টতা, ব্যবহারকারীর সুবিধা ও দায়িত্বশীল তথ্য শেয়ারিং, এগুলোই আমাদের ওয়েবসাইটের মূল নীতি।",
    commitment2:
      "কেরালা লটারি রেজাল্ট ও সংশ্লিষ্ট তথ্য খুঁজছেন এমন মানুষের জন্য আমাদের ওয়েবসাইটকে একটি উপযোগী স্বাধীন তথ্যের উৎস করে তোলার চেষ্টা চালিয়ে যাব।",
    commitmentThanks: "আমাদের ওয়েবসাইটে আসার এবং আমাদের উপর আস্থা রাখার জন্য ধন্যবাদ!",
  },
});
