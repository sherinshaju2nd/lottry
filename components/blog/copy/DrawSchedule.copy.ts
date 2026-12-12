import type { Locale } from "@/lib/i18n/config";

/**
 * Body text of "how-kerala-lottery-draw-dates-are-decided" in every language (SERVER ONLY).
 * Rich tags: <b>, <home>, <lotteries>, <lostGuide>, <taxGuide>, <ageGuide>.
 * The weekly series names come from getLotteryName, not from this file.
 */
const en = {
  lead: "Kerala State Lotteries is one of the well-known government lottery systems in India. Established in 1967, the department introduced a regulated lottery system to generate government revenue and create employment opportunities for people across the state. Every year, thousands of people participate in different lottery draws, making draw dates and schedules important information for ticket buyers.",
  intro: [
    "Many participants regularly search for <home>Kerala Lottery Results Today</home> to find the latest winning numbers, prize details and upcoming draw announcements. However, not everyone understands how these draw dates are selected, who is responsible for preparing the schedules and what happens when a scheduled draw needs to be postponed.",
    "The Kerala State Lotteries Department follows established rules and administrative procedures when organising lottery draws. These procedures help maintain transparency, consistency and public confidence in the lottery system. In this article, we explore how Kerala lottery draw dates and schedules are decided, the importance of official announcements and other essential information every lottery participant should understand.",
  ],
  whoDecides: {
    title: "1. Who Decides Kerala Lottery Draw Dates?",
    paragraphs: [
      "The Kerala State Lotteries Department operates under the Government of Kerala and is responsible for organising and managing lottery activities in the state. The government establishes lottery schemes, while the Director of State Lotteries and the department manage the administrative arrangements for conducting individual draws.",
      "Draw schedules are prepared according to the notified lottery scheme and relevant government rules. Important details, including the draw date, time, venue and prize structure, are announced in advance.",
    ],
    callout:
      "The <b>Kerala Paper Lotteries (Regulation) Rules, 2005</b>, as amended, provide the regulatory framework for conducting draws. The 2024 amendments specify that draws must follow the scheme notified in the Official Gazette.",
    outro: "This process ensures that lottery participants can access information about upcoming draws before purchasing tickets.",
  },
  weekly: {
    title: "2. How Are Weekly Kerala Lottery Schedules Prepared?",
    paragraph:
      "Kerala conducts different weekly lottery draws throughout the year. Each lottery has its own name, draw number and scheduled date. The department prepares its calendar to organise these draws systematically, with different weekly lotteries distributed across the days of the week.",
    seriesIntro: "The weekly lottery series include:",
    outro:
      "Each lottery follows its officially announced schedule. The department publishes relevant details so that agents, sellers and participants can identify the correct draw date. The schedule also helps the department manage ticket printing, distribution, sales and administrative arrangements. You can see every series on our <lotteries>Kerala lotteries list</lotteries>.",
  },
  factors: {
    title: "3. What Factors Influence Kerala Lottery Draw Dates?",
    intro: "Several administrative and operational factors influence the preparation of Kerala lottery schedules.",
    items: [
      "<b>Government notifications:</b> Lottery schemes and their important conditions are notified by the government. Draw dates must follow the applicable approved scheme.",
      "<b>Administrative convenience:</b> The department considers the availability of officials, judges, venues and other resources required to conduct a draw.",
      "<b>Ticket distribution:</b> Sufficient time must be provided for printing and distributing tickets through authorised agents and sellers.",
      "<b>Public communication:</b> Draw dates should be announced in advance so participants can access accurate information.",
      "<b>Special lottery events:</b> Bumper lotteries and special seasonal draws may have separate schedules and arrangements.",
    ],
    outro: "These factors help the department maintain an organised lottery calendar throughout the year.",
  },
  advance: {
    title: "4. Why Are Kerala Lottery Draw Dates Announced in Advance?",
    paragraph:
      "Advance announcements are important for maintaining transparency and helping lottery participants plan their activities. When the department publishes draw dates in advance, authorised agents and sellers can organise ticket distribution. Participants can also identify the correct lottery and avoid confusion between different draws.",
    detailsIntro: "Official announcements generally provide essential information, such as:",
    details: [
      "Lottery name and draw number",
      "Scheduled draw date",
      "Draw time",
      "Draw venue",
      "Prize structure",
      "Other relevant lottery conditions",
    ],
    outro:
      "People searching for Kerala Lottery Results Today should always verify the draw details through official department announcements. Digital information platforms such as Kerala Lottery Results Today can also help readers stay informed about lottery-related updates, draw schedules and result information. However, the official Kerala State Lotteries Department remains the authoritative source for confirming draw dates and winning numbers.",
  },
  venue: {
    title: "5. Where Are Kerala Lottery Draws Conducted?",
    paragraphs: [
      "Kerala lottery draws are conducted at officially designated venues within the state of Kerala. Thiruvananthapuram is a regular location for conducting lottery draws, and Gorky Bhavan is one of the venues used by the department.",
      "The draw is conducted under the supervision of a panel of judges consisting of at least three members, including a chairman. The Director or an authorised officer manages and supervises the process. Under the amended rules, the draw time is decided by the Director and announced in advance. These arrangements help ensure that the process follows the prescribed procedures.",
    ],
  },
  postponed: {
    title: "6. Can Kerala Lottery Draw Dates Be Changed or Postponed?",
    paragraphs: [
      "Yes. In certain circumstances, an officially announced lottery draw may be postponed or cancelled. Unexpected administrative issues, operational difficulties and other exceptional circumstances may affect the scheduled date.",
      "Under the 2024 amendments to the Kerala Paper Lotteries Regulation Rules, the Director is empowered to postpone a draw and must inform the government. The government may also cancel an announced lottery scheme or draw in exceptional circumstances. When a draw is postponed, the revised date should be communicated through appropriate official announcements.",
    ],
    callout:
      "Avoid relying entirely on previously published schedules. Always check the latest updates before referring to a particular draw.",
  },
  checkOnline: {
    title: "7. How Can Participants Check Kerala Lottery Draw Schedules Online?",
    paragraphs: [
      "Digital platforms have made it easier for people to access lottery information. Instead of depending entirely on printed announcements, participants can now check draw schedules and result updates through online sources.",
      "The official Kerala State Lotteries Department website provides information about lottery schemes, notifications and results. The LOTIS (Lottery Information System) portal also provides information about upcoming draws, including scheduled dates, times and venues.",
      "Kerala Lottery Results Today also publishes informative updates about Kerala lottery schedules and results, helping readers understand upcoming draws and important announcements. However, users should always compare published information with official department notifications before making decisions.",
    ],
  },
  lostTicket: {
    title: "8. What Happens If You Lose Your Kerala Lottery Ticket?",
    paragraph:
      "Losing a Kerala lottery ticket can create difficulties, particularly when the ticket carries a winning number. The original physical ticket is generally essential for claiming a prize. Without it, verifying ownership and completing the prize-claim process can become challenging.",
    precautionsIntro: "Here are some precautions lottery participants should follow:",
    precautions: [
      "Keep lottery tickets in a secure location.",
      "Avoid damaging or altering the ticket.",
      "Record the lottery name, draw number and ticket details for personal reference.",
      "Do not hand over a winning ticket to unknown individuals.",
      "Follow the department's official prize-claim requirements.",
    ],
    outro:
      "Remember that a photograph or photocopy is not automatically accepted as a substitute for the original ticket. Read more in <lostGuide>what happens if you lose your Kerala lottery ticket</lostGuide>.",
  },
  tax: {
    title: "9. Kerala Lottery Tax: Why Winners Should Understand TDS and Tax Deductions",
    paragraph:
      "Lottery winners should understand their tax responsibilities before claiming a prize. Under the Indian income-tax provisions applicable to lottery winnings, tax is generally deducted at 30% on qualifying winnings exceeding the applicable threshold. For winnings governed by the earlier Section 194B, the threshold was ₹10,000 per single transaction.",
    callout:
      "<b>Example:</b> if a qualifying lottery winner receives a prize of ₹10 lakh, the basic tax deduction at 30% would amount to ₹3 lakh, before considering any applicable additional tax components.",
    pointsIntro: "Winners should understand the following points:",
    points: [
      "Tax may be deducted before the prize money is paid.",
      "The applicable tax rules depend on the relevant financial year and transaction.",
      "Winners should obtain appropriate tax deduction documentation.",
      "Lottery winnings must be reported correctly in income tax returns.",
    ],
    outro:
      "Understanding tax deductions helps winners manage their prize money and avoid unexpected financial complications. See our full guide to <taxGuide>Kerala lottery tax and TDS</taxGuide>.",
  },
  minimumAge: {
    title: "10. Why Is There a Minimum Age to Buy a Kerala Lottery Ticket?",
    paragraphs: [
      "Age restrictions and eligibility conditions are important aspects of responsible lottery participation. Lottery activities involve financial risk, and restrictions help protect young people from participating in gambling-related activities before reaching adulthood.",
      "Participants should follow the applicable Kerala State Lotteries rules and official eligibility requirements, and understand that purchasing a lottery ticket does not guarantee winning a prize. Adults should participate responsibly, avoid unnecessary spending and never use money reserved for essential household expenses. Parents and guardians should also educate younger family members about financial responsibility and the risks associated with gambling. Learn more about the <ageGuide>minimum age to buy a Kerala lottery ticket</ageGuide>.",
    ],
  },
  followOfficial: {
    title: "11. Why Is It Important to Follow the Official Kerala Lottery Schedule?",
    paragraphs: [
      "Following the official lottery schedule helps participants avoid confusion and misinformation. Different lotteries have different draw numbers and dates. Checking the correct schedule ensures that participants refer to the appropriate draw when verifying winning numbers, and helps prevent misunderstandings caused by outdated announcements or unofficial information.",
      "For example, someone searching for Kerala Lottery Results Today should verify the lottery name, draw number and date before checking the winning numbers. Kerala Lottery Results Today supports readers by sharing useful lottery information and educational content, but official department announcements should always be treated as the final reference.",
    ],
  },
  conclusion: {
    title: "Conclusion",
    paragraphs: [
      "Kerala lottery draw dates and schedules are decided through an organised administrative process under the Government of Kerala. The department considers approved lottery schemes, operational arrangements, ticket distribution and public communication when preparing its draw calendar.",
      "Advance announcements help lottery agents, sellers and participants stay informed about upcoming draws. Although schedules are generally planned in advance, postponements or cancellations may occur under exceptional circumstances. Understanding ticket safety, tax deductions and eligibility requirements is equally important for responsible participation.",
      "Whether you are checking upcoming draw dates or searching for <home>Kerala Lottery Results Today</home>, always depend on accurate information and verify important announcements through official government sources.",
    ],
  },
};

export type DrawScheduleCopy = typeof en;

const ml: DrawScheduleCopy = {
  lead: "ഇന്ത്യയിലെ പ്രശസ്തമായ സർക്കാർ ലോട്ടറി സംവിധാനങ്ങളിൽ ഒന്നാണ് കേരള ഭാഗ്യക്കുറി (Kerala State Lotteries). 1967-ൽ സ്ഥാപിതമായ വകുപ്പ്, സർക്കാരിന് വരുമാനം ഉണ്ടാക്കാനും സംസ്ഥാനത്തുടനീളം ആളുകൾക്ക് തൊഴിലവസരങ്ങൾ സൃഷ്ടിക്കാനുമായി നിയന്ത്രിത ലോട്ടറി സംവിധാനം അവതരിപ്പിച്ചു. ഓരോ വർഷവും ആയിരക്കണക്കിന് ആളുകൾ വിവിധ നറുക്കെടുപ്പുകളിൽ പങ്കെടുക്കുന്നതിനാൽ നറുക്കെടുപ്പ് തീയതികളും ഷെഡ്യൂളുകളും ടിക്കറ്റ് വാങ്ങുന്നവർക്ക് പ്രധാന വിവരമാണ്.",
  intro: [
    "ഏറ്റവും പുതിയ വിജയ നമ്പറുകൾ, സമ്മാന വിവരങ്ങൾ, വരാനിരിക്കുന്ന നറുക്കെടുപ്പ് അറിയിപ്പുകൾ എന്നിവ കണ്ടെത്താൻ പലരും പതിവായി <home>കേരള ലോട്ടറി ഫലം ഇന്ന്</home> തിരയുന്നു. എന്നാൽ ഈ നറുക്കെടുപ്പ് തീയതികൾ എങ്ങനെ തിരഞ്ഞെടുക്കുന്നു, ഷെഡ്യൂൾ തയ്യാറാക്കുന്നത് ആരുടെ ചുമതലയാണ്, നിശ്ചയിച്ച നറുക്കെടുപ്പ് മാറ്റിവയ്ക്കേണ്ടി വന്നാൽ എന്ത് സംഭവിക്കും എന്നൊന്നും എല്ലാവർക്കും അറിയില്ല.",
    "ലോട്ടറി നറുക്കെടുപ്പുകൾ സംഘടിപ്പിക്കുമ്പോൾ കേരള ഭാഗ്യക്കുറി വകുപ്പ് (Kerala State Lotteries Department) നിലവിലുള്ള ചട്ടങ്ങളും ഭരണ നടപടിക്രമങ്ങളും പാലിക്കുന്നു. ഇവ ലോട്ടറി സംവിധാനത്തിൽ സുതാര്യതയും സ്ഥിരതയും പൊതുവിശ്വാസവും നിലനിർത്താൻ സഹായിക്കുന്നു. കേരള ലോട്ടറി നറുക്കെടുപ്പ് തീയതികളും ഷെഡ്യൂളുകളും എങ്ങനെ തീരുമാനിക്കുന്നു, ഔദ്യോഗിക അറിയിപ്പുകളുടെ പ്രാധാന്യം, ഓരോ ലോട്ടറി പങ്കാളിയും അറിഞ്ഞിരിക്കേണ്ട മറ്റ് പ്രധാന വിവരങ്ങൾ എന്നിവ ഈ ലേഖനത്തിൽ പരിശോധിക്കുന്നു.",
  ],
  whoDecides: {
    title: "1. കേരള ലോട്ടറി നറുക്കെടുപ്പ് തീയതികൾ ആരാണ് തീരുമാനിക്കുന്നത്?",
    paragraphs: [
      "കേരള സർക്കാരിന് കീഴിൽ പ്രവർത്തിക്കുന്ന കേരള ഭാഗ്യക്കുറി വകുപ്പിനാണ് സംസ്ഥാനത്തെ ലോട്ടറി പ്രവർത്തനങ്ങൾ സംഘടിപ്പിക്കുന്നതിന്റെയും നിയന്ത്രിക്കുന്നതിന്റെയും ചുമതല. സർക്കാർ ലോട്ടറി പദ്ധതികൾ രൂപീകരിക്കുന്നു; ഓരോ നറുക്കെടുപ്പും നടത്തുന്നതിനുള്ള ഭരണ ക്രമീകരണങ്ങൾ ഭാഗ്യക്കുറി ഡയറക്ടറും (Director of State Lotteries) വകുപ്പും കൈകാര്യം ചെയ്യുന്നു.",
      "വിജ്ഞാപനം ചെയ്ത ലോട്ടറി പദ്ധതിയും ബന്ധപ്പെട്ട സർക്കാർ ചട്ടങ്ങളും അനുസരിച്ചാണ് നറുക്കെടുപ്പ് ഷെഡ്യൂൾ തയ്യാറാക്കുന്നത്. നറുക്കെടുപ്പ് തീയതി, സമയം, വേദി, സമ്മാന ഘടന തുടങ്ങിയ പ്രധാന വിവരങ്ങൾ മുൻകൂട്ടി പ്രഖ്യാപിക്കും.",
    ],
    callout:
      "ഭേദഗതി ചെയ്ത <b>കേരള പേപ്പർ ലോട്ടറി (നിയന്ത്രണ) ചട്ടങ്ങൾ, 2005 (Kerala Paper Lotteries (Regulation) Rules, 2005)</b> ആണ് നറുക്കെടുപ്പ് നടത്തുന്നതിനുള്ള നിയന്ത്രണ ചട്ടക്കൂട്. ഔദ്യോഗിക ഗസറ്റിൽ വിജ്ഞാപനം ചെയ്ത പദ്ധതി അനുസരിച്ചായിരിക്കണം നറുക്കെടുപ്പ് എന്ന് 2024-ലെ ഭേദഗതികൾ വ്യക്തമാക്കുന്നു.",
    outro: "ടിക്കറ്റ് വാങ്ങുന്നതിന് മുമ്പ് വരാനിരിക്കുന്ന നറുക്കെടുപ്പുകളെക്കുറിച്ചുള്ള വിവരങ്ങൾ പങ്കാളികൾക്ക് ലഭ്യമാകുന്നുവെന്ന് ഈ പ്രക്രിയ ഉറപ്പാക്കുന്നു.",
  },
  weekly: {
    title: "2. കേരള പ്രതിവാര ലോട്ടറി ഷെഡ്യൂൾ എങ്ങനെ തയ്യാറാക്കുന്നു?",
    paragraph:
      "വർഷം മുഴുവൻ കേരളം വിവിധ പ്രതിവാര ലോട്ടറി നറുക്കെടുപ്പുകൾ നടത്തുന്നു. ഓരോ ലോട്ടറിക്കും സ്വന്തം പേരും നറുക്കെടുപ്പ് നമ്പറും നിശ്ചിത തീയതിയുമുണ്ട്. ഈ നറുക്കെടുപ്പുകൾ ചിട്ടയായി സംഘടിപ്പിക്കാൻ വകുപ്പ് കലണ്ടർ തയ്യാറാക്കുന്നു; വിവിധ പ്രതിവാര ലോട്ടറികൾ ആഴ്ചയിലെ വിവിധ ദിവസങ്ങളിലായി ക്രമീകരിക്കുന്നു.",
    seriesIntro: "പ്രതിവാര ലോട്ടറി സീരീസുകൾ:",
    outro:
      "ഓരോ ലോട്ടറിയും ഔദ്യോഗികമായി പ്രഖ്യാപിച്ച ഷെഡ്യൂൾ പിന്തുടരുന്നു. ഏജന്റുമാർക്കും വിൽപ്പനക്കാർക്കും പങ്കാളികൾക്കും ശരിയായ നറുക്കെടുപ്പ് തീയതി തിരിച്ചറിയാൻ വകുപ്പ് ബന്ധപ്പെട്ട വിവരങ്ങൾ പ്രസിദ്ധീകരിക്കുന്നു. ടിക്കറ്റ് അച്ചടി, വിതരണം, വിൽപ്പന, ഭരണ ക്രമീകരണങ്ങൾ എന്നിവ കൈകാര്യം ചെയ്യാനും ഷെഡ്യൂൾ വകുപ്പിനെ സഹായിക്കുന്നു. എല്ലാ സീരീസുകളും ഞങ്ങളുടെ <lotteries>കേരള ലോട്ടറി പട്ടികയിൽ</lotteries> കാണാം.",
  },
  factors: {
    title: "3. കേരള ലോട്ടറി നറുക്കെടുപ്പ് തീയതികളെ സ്വാധീനിക്കുന്ന ഘടകങ്ങൾ ഏവ?",
    intro: "കേരള ലോട്ടറി ഷെഡ്യൂൾ തയ്യാറാക്കുന്നതിനെ നിരവധി ഭരണപരവും പ്രവർത്തനപരവുമായ ഘടകങ്ങൾ സ്വാധീനിക്കുന്നു.",
    items: [
      "<b>സർക്കാർ വിജ്ഞാപനങ്ങൾ:</b> ലോട്ടറി പദ്ധതികളും അവയുടെ പ്രധാന വ്യവസ്ഥകളും സർക്കാരാണ് വിജ്ഞാപനം ചെയ്യുന്നത്. നറുക്കെടുപ്പ് തീയതികൾ ബാധകമായ അംഗീകൃത പദ്ധതി അനുസരിച്ചായിരിക്കണം.",
      "<b>ഭരണപരമായ സൗകര്യം:</b> നറുക്കെടുപ്പ് നടത്താൻ ആവശ്യമായ ഉദ്യോഗസ്ഥർ, വിധികർത്താക്കൾ, വേദികൾ, മറ്റ് സൗകര്യങ്ങൾ എന്നിവയുടെ ലഭ്യത വകുപ്പ് പരിഗണിക്കുന്നു.",
      "<b>ടിക്കറ്റ് വിതരണം:</b> അംഗീകൃത ഏജന്റുമാരിലൂടെയും വിൽപ്പനക്കാരിലൂടെയും ടിക്കറ്റ് അച്ചടിക്കാനും വിതരണം ചെയ്യാനും മതിയായ സമയം നൽകണം.",
      "<b>പൊതു ആശയവിനിമയം:</b> പങ്കാളികൾക്ക് കൃത്യമായ വിവരം ലഭിക്കാൻ നറുക്കെടുപ്പ് തീയതികൾ മുൻകൂട്ടി പ്രഖ്യാപിക്കണം.",
      "<b>പ്രത്യേക ലോട്ടറി പരിപാടികൾ:</b> ബംപർ ലോട്ടറികൾക്കും സീസണൽ പ്രത്യേക നറുക്കെടുപ്പുകൾക്കും പ്രത്യേക ഷെഡ്യൂളും ക്രമീകരണങ്ങളും ഉണ്ടാകാം.",
    ],
    outro: "വർഷം മുഴുവൻ ചിട്ടയായ ലോട്ടറി കലണ്ടർ നിലനിർത്താൻ ഈ ഘടകങ്ങൾ വകുപ്പിനെ സഹായിക്കുന്നു.",
  },
  advance: {
    title: "4. കേരള ലോട്ടറി നറുക്കെടുപ്പ് തീയതികൾ മുൻകൂട്ടി പ്രഖ്യാപിക്കുന്നത് എന്തുകൊണ്ട്?",
    paragraph:
      "സുതാര്യത നിലനിർത്താനും പങ്കാളികൾക്ക് മുൻകൂട്ടി ആസൂത്രണം ചെയ്യാനും മുൻകൂർ അറിയിപ്പുകൾ പ്രധാനമാണ്. വകുപ്പ് നറുക്കെടുപ്പ് തീയതികൾ മുൻകൂട്ടി പ്രസിദ്ധീകരിക്കുമ്പോൾ അംഗീകൃത ഏജന്റുമാർക്കും വിൽപ്പനക്കാർക്കും ടിക്കറ്റ് വിതരണം ക്രമീകരിക്കാം. പങ്കാളികൾക്ക് ശരിയായ ലോട്ടറി തിരിച്ചറിയാനും വിവിധ നറുക്കെടുപ്പുകൾ തമ്മിലുള്ള ആശയക്കുഴപ്പം ഒഴിവാക്കാനും കഴിയും.",
    detailsIntro: "ഔദ്യോഗിക അറിയിപ്പുകളിൽ സാധാരണയായി ഉണ്ടാകുന്ന പ്രധാന വിവരങ്ങൾ:",
    details: [
      "ലോട്ടറിയുടെ പേരും നറുക്കെടുപ്പ് നമ്പറും",
      "നിശ്ചയിച്ച നറുക്കെടുപ്പ് തീയതി",
      "നറുക്കെടുപ്പ് സമയം",
      "നറുക്കെടുപ്പ് വേദി",
      "സമ്മാന ഘടന",
      "ബന്ധപ്പെട്ട മറ്റ് ലോട്ടറി വ്യവസ്ഥകൾ",
    ],
    outro:
      "കേരള ലോട്ടറി ഫലം ഇന്ന് തിരയുന്നവർ നറുക്കെടുപ്പ് വിവരങ്ങൾ എപ്പോഴും വകുപ്പിന്റെ ഔദ്യോഗിക അറിയിപ്പുകളിലൂടെ ഉറപ്പാക്കണം. ലോട്ടറി അപ്‌ഡേറ്റുകൾ, നറുക്കെടുപ്പ് ഷെഡ്യൂൾ, ഫല വിവരങ്ങൾ എന്നിവ അറിയാൻ കേരള ലോട്ടറി ഫലം ഇന്ന് പോലുള്ള ഡിജിറ്റൽ വിവര പ്ലാറ്റ്‌ഫോമുകളും സഹായിക്കും. എന്നാൽ നറുക്കെടുപ്പ് തീയതികളും വിജയ നമ്പറുകളും സ്ഥിരീകരിക്കുന്നതിനുള്ള ആധികാരിക ഉറവിടം ഔദ്യോഗിക കേരള ഭാഗ്യക്കുറി വകുപ്പ് തന്നെയാണ്.",
  },
  venue: {
    title: "5. കേരള ലോട്ടറി നറുക്കെടുപ്പുകൾ എവിടെയാണ് നടക്കുന്നത്?",
    paragraphs: [
      "കേരള സംസ്ഥാനത്തിനുള്ളിൽ ഔദ്യോഗികമായി നിശ്ചയിച്ച വേദികളിലാണ് കേരള ലോട്ടറി നറുക്കെടുപ്പുകൾ നടക്കുന്നത്. തിരുവനന്തപുരം നറുക്കെടുപ്പുകളുടെ പതിവ് വേദിയാണ്; വകുപ്പ് ഉപയോഗിക്കുന്ന വേദികളിലൊന്നാണ് ഗോർക്കി ഭവൻ.",
      "ഒരു ചെയർമാൻ ഉൾപ്പെടെ കുറഞ്ഞത് മൂന്ന് അംഗങ്ങളുള്ള വിധികർത്താക്കളുടെ പാനലിന്റെ മേൽനോട്ടത്തിലാണ് നറുക്കെടുപ്പ് നടക്കുന്നത്. ഡയറക്ടറോ അധികാരപ്പെടുത്തിയ ഉദ്യോഗസ്ഥനോ പ്രക്രിയ നിയന്ത്രിക്കുകയും മേൽനോട്ടം വഹിക്കുകയും ചെയ്യുന്നു. ഭേദഗതി ചെയ്ത ചട്ടങ്ങൾ പ്രകാരം നറുക്കെടുപ്പ് സമയം ഡയറക്ടർ തീരുമാനിച്ച് മുൻകൂട്ടി പ്രഖ്യാപിക്കും. നിശ്ചിത നടപടിക്രമങ്ങൾ പാലിക്കുന്നുവെന്ന് ഉറപ്പാക്കാൻ ഈ ക്രമീകരണങ്ങൾ സഹായിക്കുന്നു.",
    ],
  },
  postponed: {
    title: "6. കേരള ലോട്ടറി നറുക്കെടുപ്പ് തീയതികൾ മാറ്റുകയോ മാറ്റിവയ്ക്കുകയോ ചെയ്യാമോ?",
    paragraphs: [
      "ഉവ്വ്. ചില സാഹചര്യങ്ങളിൽ ഔദ്യോഗികമായി പ്രഖ്യാപിച്ച നറുക്കെടുപ്പ് മാറ്റിവയ്ക്കുകയോ റദ്ദാക്കുകയോ ചെയ്യാം. അപ്രതീക്ഷിത ഭരണ പ്രശ്നങ്ങൾ, പ്രവർത്തന ബുദ്ധിമുട്ടുകൾ, മറ്റ് അസാധാരണ സാഹചര്യങ്ങൾ എന്നിവ നിശ്ചിത തീയതിയെ ബാധിക്കാം.",
      "കേരള പേപ്പർ ലോട്ടറി നിയന്ത്രണ ചട്ടങ്ങളിലെ 2024-ലെ ഭേദഗതികൾ പ്രകാരം നറുക്കെടുപ്പ് മാറ്റിവയ്ക്കാൻ ഡയറക്ടർക്ക് അധികാരമുണ്ട്; അത് സർക്കാരിനെ അറിയിക്കണം. അസാധാരണ സാഹചര്യങ്ങളിൽ പ്രഖ്യാപിച്ച ലോട്ടറി പദ്ധതിയോ നറുക്കെടുപ്പോ സർക്കാരിന് റദ്ദാക്കാനും കഴിയും. നറുക്കെടുപ്പ് മാറ്റിവയ്ക്കുമ്പോൾ പുതിയ തീയതി ഉചിതമായ ഔദ്യോഗിക അറിയിപ്പുകളിലൂടെ അറിയിക്കണം.",
    ],
    callout:
      "മുമ്പ് പ്രസിദ്ധീകരിച്ച ഷെഡ്യൂളുകളെ മാത്രം ആശ്രയിക്കരുത്. ഒരു നറുക്കെടുപ്പിനെക്കുറിച്ച് പരാമർശിക്കുന്നതിന് മുമ്പ് ഏറ്റവും പുതിയ അപ്‌ഡേറ്റുകൾ എപ്പോഴും പരിശോധിക്കുക.",
  },
  checkOnline: {
    title: "7. കേരള ലോട്ടറി നറുക്കെടുപ്പ് ഷെഡ്യൂൾ ഓൺലൈനിൽ എങ്ങനെ പരിശോധിക്കാം?",
    paragraphs: [
      "ഡിജിറ്റൽ പ്ലാറ്റ്‌ഫോമുകൾ ലോട്ടറി വിവരങ്ങൾ ലഭിക്കുന്നത് എളുപ്പമാക്കി. അച്ചടിച്ച അറിയിപ്പുകളെ മാത്രം ആശ്രയിക്കുന്നതിന് പകരം ഇപ്പോൾ ഓൺലൈൻ ഉറവിടങ്ങളിലൂടെ നറുക്കെടുപ്പ് ഷെഡ്യൂളും ഫല അപ്‌ഡേറ്റുകളും പരിശോധിക്കാം.",
      "ലോട്ടറി പദ്ധതികൾ, വിജ്ഞാപനങ്ങൾ, ഫലങ്ങൾ എന്നിവയെക്കുറിച്ചുള്ള വിവരങ്ങൾ ഔദ്യോഗിക കേരള ഭാഗ്യക്കുറി വകുപ്പ് വെബ്സൈറ്റിൽ ലഭ്യമാണ്. നിശ്ചിത തീയതി, സമയം, വേദി ഉൾപ്പെടെ വരാനിരിക്കുന്ന നറുക്കെടുപ്പുകളുടെ വിവരങ്ങൾ LOTIS (Lottery Information System) പോർട്ടലും നൽകുന്നു.",
      "കേരള ലോട്ടറി ഷെഡ്യൂളുകളെയും ഫലങ്ങളെയും കുറിച്ചുള്ള വിവരദായക അപ്‌ഡേറ്റുകൾ കേരള ലോട്ടറി ഫലം ഇന്നും പ്രസിദ്ധീകരിക്കുന്നു; വരാനിരിക്കുന്ന നറുക്കെടുപ്പുകളും പ്രധാന അറിയിപ്പുകളും മനസ്സിലാക്കാൻ ഇത് വായനക്കാരെ സഹായിക്കുന്നു. എന്നാൽ തീരുമാനമെടുക്കുന്നതിന് മുമ്പ് പ്രസിദ്ധീകരിച്ച വിവരങ്ങൾ വകുപ്പിന്റെ ഔദ്യോഗിക വിജ്ഞാപനങ്ങളുമായി എപ്പോഴും ഒത്തുനോക്കണം.",
    ],
  },
  lostTicket: {
    title: "8. കേരള ലോട്ടറി ടിക്കറ്റ് നഷ്ടപ്പെട്ടാൽ എന്ത് സംഭവിക്കും?",
    paragraph:
      "കേരള ലോട്ടറി ടിക്കറ്റ് നഷ്ടപ്പെടുന്നത്, പ്രത്യേകിച്ച് അതിന് സമ്മാനമുണ്ടെങ്കിൽ, ബുദ്ധിമുട്ടുകൾ ഉണ്ടാക്കും. സമ്മാനം ക്ലെയിം ചെയ്യാൻ സാധാരണയായി ഒറിജിനൽ ടിക്കറ്റ് അനിവാര്യമാണ്. അതില്ലാതെ ഉടമസ്ഥത സ്ഥിരീകരിക്കാനും സമ്മാന ക്ലെയിം പ്രക്രിയ പൂർത്തിയാക്കാനും പ്രയാസമാകും.",
    precautionsIntro: "ലോട്ടറി പങ്കാളികൾ പാലിക്കേണ്ട ചില മുൻകരുതലുകൾ:",
    precautions: [
      "ലോട്ടറി ടിക്കറ്റുകൾ സുരക്ഷിതമായ സ്ഥലത്ത് സൂക്ഷിക്കുക.",
      "ടിക്കറ്റിന് കേടുവരുത്തുകയോ മാറ്റം വരുത്തുകയോ ചെയ്യരുത്.",
      "വ്യക്തിപരമായ റഫറൻസിനായി ലോട്ടറിയുടെ പേര്, നറുക്കെടുപ്പ് നമ്പർ, ടിക്കറ്റ് വിവരങ്ങൾ എന്നിവ കുറിച്ചുവയ്ക്കുക.",
      "സമ്മാന ടിക്കറ്റ് അപരിചിതർക്ക് കൈമാറരുത്.",
      "വകുപ്പിന്റെ ഔദ്യോഗിക സമ്മാന ക്ലെയിം വ്യവസ്ഥകൾ പാലിക്കുക.",
    ],
    outro:
      "ഫോട്ടോയോ ഫോട്ടോകോപ്പിയോ ഒറിജിനൽ ടിക്കറ്റിന് പകരമായി സ്വയമേവ സ്വീകരിക്കപ്പെടില്ലെന്ന് ഓർക്കുക. <lostGuide>കേരള ലോട്ടറി ടിക്കറ്റ് നഷ്ടപ്പെട്ടാൽ എന്ത് സംഭവിക്കും</lostGuide> എന്നതിൽ കൂടുതൽ വായിക്കുക.",
  },
  tax: {
    title: "9. കേരള ലോട്ടറി നികുതി: വിജയികൾ TDS-ഉം നികുതി കിഴിവും മനസ്സിലാക്കേണ്ടത് എന്തുകൊണ്ട്",
    paragraph:
      "സമ്മാനം ക്ലെയിം ചെയ്യുന്നതിന് മുമ്പ് ലോട്ടറി വിജയികൾ തങ്ങളുടെ നികുതി ബാധ്യതകൾ മനസ്സിലാക്കണം. ലോട്ടറി സമ്മാനങ്ങൾക്ക് ബാധകമായ ഇന്ത്യൻ ആദായനികുതി വ്യവസ്ഥകൾ പ്രകാരം, ബാധകമായ പരിധി കവിയുന്ന അർഹമായ സമ്മാനങ്ങൾക്ക് സാധാരണയായി 30% നികുതി കിഴിക്കും. മുൻപത്തെ സെക്ഷൻ 194B ബാധകമായ സമ്മാനങ്ങൾക്ക് ഒറ്റ ഇടപാടിന് ₹10,000 ആയിരുന്നു പരിധി.",
    callout:
      "<b>ഉദാഹരണം:</b> അർഹനായ ഒരു ലോട്ടറി വിജയിക്ക് ₹10 ലക്ഷം സമ്മാനം ലഭിച്ചാൽ, ബാധകമായ അധിക നികുതി ഘടകങ്ങൾ കണക്കാക്കുന്നതിന് മുമ്പുള്ള 30% അടിസ്ഥാന നികുതി കിഴിവ് ₹3 ലക്ഷം ആയിരിക്കും.",
    pointsIntro: "വിജയികൾ മനസ്സിലാക്കേണ്ട കാര്യങ്ങൾ:",
    points: [
      "സമ്മാനത്തുക നൽകുന്നതിന് മുമ്പ് നികുതി കിഴിച്ചേക്കാം.",
      "ബാധകമായ നികുതി ചട്ടങ്ങൾ ബന്ധപ്പെട്ട സാമ്പത്തിക വർഷത്തെയും ഇടപാടിനെയും ആശ്രയിച്ചിരിക്കുന്നു.",
      "വിജയികൾ ഉചിതമായ നികുതി കിഴിവ് രേഖകൾ വാങ്ങണം.",
      "ലോട്ടറി സമ്മാനം ആദായനികുതി റിട്ടേണിൽ ശരിയായി കാണിക്കണം.",
    ],
    outro:
      "നികുതി കിഴിവുകൾ മനസ്സിലാക്കുന്നത് സമ്മാനത്തുക കൈകാര്യം ചെയ്യാനും അപ്രതീക്ഷിത സാമ്പത്തിക പ്രശ്നങ്ങൾ ഒഴിവാക്കാനും വിജയികളെ സഹായിക്കുന്നു. <taxGuide>കേരള ലോട്ടറി നികുതിയും TDS-ഉം</taxGuide> സംബന്ധിച്ച ഞങ്ങളുടെ സമ്പൂർണ്ണ ഗൈഡ് കാണുക.",
  },
  minimumAge: {
    title: "10. കേരള ലോട്ടറി ടിക്കറ്റ് വാങ്ങാൻ കുറഞ്ഞ പ്രായപരിധി എന്തുകൊണ്ട്?",
    paragraphs: [
      "പ്രായപരിധിയും അർഹതാ വ്യവസ്ഥകളും ഉത്തരവാദിത്തത്തോടെയുള്ള ലോട്ടറി പങ്കാളിത്തത്തിന്റെ പ്രധാന ഭാഗങ്ങളാണ്. ലോട്ടറിയിൽ സാമ്പത്തിക അപകടസാധ്യതയുണ്ട്; പ്രായപൂർത്തിയാകുന്നതിന് മുമ്പ് ചെറുപ്പക്കാർ ചൂതാട്ടവുമായി ബന്ധപ്പെട്ട പ്രവർത്തനങ്ങളിൽ പങ്കെടുക്കുന്നത് തടയാൻ നിയന്ത്രണങ്ങൾ സഹായിക്കുന്നു.",
      "പങ്കെടുക്കുന്നവർ ബാധകമായ കേരള ഭാഗ്യക്കുറി ചട്ടങ്ങളും ഔദ്യോഗിക അർഹതാ വ്യവസ്ഥകളും പാലിക്കണം; ലോട്ടറി ടിക്കറ്റ് വാങ്ങുന്നത് സമ്മാനം ഉറപ്പാക്കുന്നില്ലെന്ന് മനസ്സിലാക്കുകയും വേണം. മുതിർന്നവർ ഉത്തരവാദിത്തത്തോടെ പങ്കെടുക്കുകയും അനാവശ്യ ചെലവ് ഒഴിവാക്കുകയും അത്യാവശ്യ വീട്ടുചെലവുകൾക്കായി മാറ്റിവച്ച പണം ഒരിക്കലും ഉപയോഗിക്കാതിരിക്കുകയും വേണം. സാമ്പത്തിക ഉത്തരവാദിത്തത്തെക്കുറിച്ചും ചൂതാട്ടത്തിന്റെ അപകടസാധ്യതകളെക്കുറിച്ചും മാതാപിതാക്കളും രക്ഷിതാക്കളും കുടുംബത്തിലെ കുട്ടികളെ ബോധവൽക്കരിക്കണം. <ageGuide>കേരള ലോട്ടറി ടിക്കറ്റ് വാങ്ങാനുള്ള കുറഞ്ഞ പ്രായം</ageGuide> എന്നതിനെക്കുറിച്ച് കൂടുതൽ അറിയുക.",
    ],
  },
  followOfficial: {
    title: "11. ഔദ്യോഗിക കേരള ലോട്ടറി ഷെഡ്യൂൾ പിന്തുടരേണ്ടത് എന്തുകൊണ്ട് പ്രധാനം?",
    paragraphs: [
      "ഔദ്യോഗിക ലോട്ടറി ഷെഡ്യൂൾ പിന്തുടരുന്നത് ആശയക്കുഴപ്പവും തെറ്റായ വിവരങ്ങളും ഒഴിവാക്കാൻ സഹായിക്കുന്നു. വിവിധ ലോട്ടറികൾക്ക് വ്യത്യസ്ത നറുക്കെടുപ്പ് നമ്പറുകളും തീയതികളുമാണ്. ശരിയായ ഷെഡ്യൂൾ പരിശോധിക്കുന്നത് വിജയ നമ്പറുകൾ ഉറപ്പാക്കുമ്പോൾ ശരിയായ നറുക്കെടുപ്പ് തന്നെ നോക്കുന്നുവെന്ന് ഉറപ്പാക്കുകയും പഴയ അറിയിപ്പുകളോ അനൗദ്യോഗിക വിവരങ്ങളോ മൂലമുള്ള തെറ്റിദ്ധാരണകൾ തടയുകയും ചെയ്യുന്നു.",
      "ഉദാഹരണത്തിന്, കേരള ലോട്ടറി ഫലം ഇന്ന് തിരയുന്ന ഒരാൾ വിജയ നമ്പറുകൾ പരിശോധിക്കുന്നതിന് മുമ്പ് ലോട്ടറിയുടെ പേര്, നറുക്കെടുപ്പ് നമ്പർ, തീയതി എന്നിവ ഉറപ്പാക്കണം. ഉപകാരപ്രദമായ ലോട്ടറി വിവരങ്ങളും വിജ്ഞാനപ്രദമായ ഉള്ളടക്കവും പങ്കുവച്ച് കേരള ലോട്ടറി ഫലം ഇന്ന് വായനക്കാരെ സഹായിക്കുന്നു, എന്നാൽ വകുപ്പിന്റെ ഔദ്യോഗിക അറിയിപ്പുകളാണ് എപ്പോഴും അന്തിമ റഫറൻസ്.",
    ],
  },
  conclusion: {
    title: "ഉപസംഹാരം",
    paragraphs: [
      "കേരള സർക്കാരിന് കീഴിലുള്ള ചിട്ടയായ ഭരണ പ്രക്രിയയിലൂടെയാണ് കേരള ലോട്ടറി നറുക്കെടുപ്പ് തീയതികളും ഷെഡ്യൂളുകളും തീരുമാനിക്കുന്നത്. നറുക്കെടുപ്പ് കലണ്ടർ തയ്യാറാക്കുമ്പോൾ അംഗീകൃത ലോട്ടറി പദ്ധതികൾ, പ്രവർത്തന ക്രമീകരണങ്ങൾ, ടിക്കറ്റ് വിതരണം, പൊതു ആശയവിനിമയം എന്നിവ വകുപ്പ് പരിഗണിക്കുന്നു.",
      "മുൻകൂർ അറിയിപ്പുകൾ ലോട്ടറി ഏജന്റുമാർക്കും വിൽപ്പനക്കാർക്കും പങ്കാളികൾക്കും വരാനിരിക്കുന്ന നറുക്കെടുപ്പുകളെക്കുറിച്ച് അറിയാൻ സഹായിക്കുന്നു. ഷെഡ്യൂളുകൾ സാധാരണയായി മുൻകൂട്ടി ആസൂത്രണം ചെയ്യുന്നുണ്ടെങ്കിലും അസാധാരണ സാഹചര്യങ്ങളിൽ മാറ്റിവയ്ക്കലോ റദ്ദാക്കലോ ഉണ്ടാകാം. ഉത്തരവാദിത്തത്തോടെയുള്ള പങ്കാളിത്തത്തിന് ടിക്കറ്റ് സുരക്ഷ, നികുതി കിഴിവുകൾ, അർഹതാ വ്യവസ്ഥകൾ എന്നിവ മനസ്സിലാക്കുന്നതും ഒരുപോലെ പ്രധാനമാണ്.",
      "വരാനിരിക്കുന്ന നറുക്കെടുപ്പ് തീയതികൾ പരിശോധിക്കുകയാണെങ്കിലും <home>കേരള ലോട്ടറി ഫലം ഇന്ന്</home> തിരയുകയാണെങ്കിലും, എപ്പോഴും കൃത്യമായ വിവരങ്ങളെ ആശ്രയിക്കുകയും പ്രധാന അറിയിപ്പുകൾ ഔദ്യോഗിക സർക്കാർ ഉറവിടങ്ങളിലൂടെ ഉറപ്പാക്കുകയും ചെയ്യുക.",
    ],
  },
};

const ta: DrawScheduleCopy = {
  lead: "இந்தியாவின் நன்கு அறியப்பட்ட அரசு லாட்டரி முறைகளில் ஒன்று கேரள மாநில லாட்டரி (Kerala State Lotteries). 1967-ல் நிறுவப்பட்ட இத்துறை, அரசுக்கு வருவாய் ஈட்டவும் மாநிலம் முழுவதும் மக்களுக்கு வேலைவாய்ப்புகளை உருவாக்கவும் ஒழுங்குபடுத்தப்பட்ட லாட்டரி முறையை அறிமுகப்படுத்தியது. ஒவ்வொரு ஆண்டும் ஆயிரக்கணக்கான மக்கள் பல்வேறு குலுக்கல்களில் பங்கேற்பதால், குலுக்கல் தேதிகளும் அட்டவணைகளும் டிக்கெட் வாங்குபவர்களுக்கு முக்கியத் தகவலாகும்.",
  intro: [
    "சமீபத்திய வெற்றி எண்கள், பரிசு விவரங்கள் மற்றும் வரவிருக்கும் குலுக்கல் அறிவிப்புகளுக்காகப் பலர் தொடர்ந்து <home>கேரளா லாட்டரி ரிசல்ட் இன்று</home> தேடுகிறார்கள். ஆனால் இந்தக் குலுக்கல் தேதிகள் எப்படித் தேர்ந்தெடுக்கப்படுகின்றன, அட்டவணையைத் தயாரிப்பது யாருடைய பொறுப்பு, திட்டமிட்ட குலுக்கலை ஒத்திவைக்க வேண்டியிருந்தால் என்ன நடக்கும் என்பது எல்லோருக்கும் தெரிவதில்லை.",
    "லாட்டரி குலுக்கல்களை நடத்தும்போது கேரள மாநில லாட்டரி துறை (Kerala State Lotteries Department) நிறுவப்பட்ட விதிகள் மற்றும் நிர்வாக நடைமுறைகளைப் பின்பற்றுகிறது. இவை லாட்டரி முறையில் வெளிப்படைத்தன்மை, நிலைத்தன்மை மற்றும் பொதுமக்கள் நம்பிக்கையைப் பேண உதவுகின்றன. கேரளா லாட்டரி குலுக்கல் தேதிகளும் அட்டவணைகளும் எப்படி முடிவு செய்யப்படுகின்றன, அதிகாரப்பூர்வ அறிவிப்புகளின் முக்கியத்துவம் மற்றும் ஒவ்வொரு பங்கேற்பாளரும் அறிய வேண்டிய பிற முக்கியத் தகவல்களை இக்கட்டுரையில் பார்க்கலாம்.",
  ],
  whoDecides: {
    title: "1. கேரளா லாட்டரி குலுக்கல் தேதிகளை யார் முடிவு செய்கிறார்கள்?",
    paragraphs: [
      "கேரள அரசின் கீழ் செயல்படும் கேரள மாநில லாட்டரி துறை மாநிலத்தில் லாட்டரி செயல்பாடுகளை ஏற்பாடு செய்து நிர்வகிக்கும் பொறுப்பில் உள்ளது. அரசு லாட்டரி திட்டங்களை உருவாக்குகிறது; ஒவ்வொரு குலுக்கலையும் நடத்துவதற்கான நிர்வாக ஏற்பாடுகளை மாநில லாட்டரி இயக்குநரும் (Director of State Lotteries) துறையும் கவனிக்கின்றனர்.",
      "அறிவிக்கப்பட்ட லாட்டரி திட்டம் மற்றும் தொடர்புடைய அரசு விதிகளின்படி குலுக்கல் அட்டவணைகள் தயாரிக்கப்படுகின்றன. குலுக்கல் தேதி, நேரம், இடம் மற்றும் பரிசு அமைப்பு உள்ளிட்ட முக்கிய விவரங்கள் முன்கூட்டியே அறிவிக்கப்படுகின்றன.",
    ],
    callout:
      "திருத்தப்பட்ட <b>கேரள காகித லாட்டரி (ஒழுங்குமுறை) விதிகள், 2005 (Kerala Paper Lotteries (Regulation) Rules, 2005)</b> குலுக்கல்களை நடத்துவதற்கான ஒழுங்குமுறைக் கட்டமைப்பை வழங்குகின்றன. அதிகாரப்பூர்வ அரசிதழில் அறிவிக்கப்பட்ட திட்டத்தின்படியே குலுக்கல்கள் நடைபெற வேண்டும் என்று 2024 திருத்தங்கள் குறிப்பிடுகின்றன.",
    outro: "டிக்கெட் வாங்கும் முன் வரவிருக்கும் குலுக்கல்கள் பற்றிய தகவல்களைப் பங்கேற்பாளர்கள் பெற முடிவதை இந்த நடைமுறை உறுதி செய்கிறது.",
  },
  weekly: {
    title: "2. வாராந்திர கேரளா லாட்டரி அட்டவணைகள் எப்படித் தயாரிக்கப்படுகின்றன?",
    paragraph:
      "ஆண்டு முழுவதும் கேரளா பல்வேறு வாராந்திர லாட்டரி குலுக்கல்களை நடத்துகிறது. ஒவ்வொரு லாட்டரிக்கும் அதன் சொந்தப் பெயர், குலுக்கல் எண் மற்றும் திட்டமிட்ட தேதி உண்டு. இந்தக் குலுக்கல்களை முறையாக ஒழுங்கமைக்கத் துறை தனது நாள்காட்டியைத் தயாரிக்கிறது; பல்வேறு வாராந்திர லாட்டரிகள் வாரத்தின் வெவ்வேறு நாட்களில் பகிர்ந்தளிக்கப்படுகின்றன.",
    seriesIntro: "வாராந்திர லாட்டரி வரிசைகள்:",
    outro:
      "ஒவ்வொரு லாட்டரியும் அதிகாரப்பூர்வமாக அறிவிக்கப்பட்ட அட்டவணையைப் பின்பற்றுகிறது. முகவர்கள், விற்பனையாளர்கள் மற்றும் பங்கேற்பாளர்கள் சரியான குலுக்கல் தேதியை அறியத் துறை தொடர்புடைய விவரங்களை வெளியிடுகிறது. டிக்கெட் அச்சிடுதல், விநியோகம், விற்பனை மற்றும் நிர்வாக ஏற்பாடுகளை நிர்வகிக்கவும் அட்டவணை துறைக்கு உதவுகிறது. எல்லா வரிசைகளையும் எங்கள் <lotteries>கேரளா லாட்டரி பட்டியலில்</lotteries> பார்க்கலாம்.",
  },
  factors: {
    title: "3. கேரளா லாட்டரி குலுக்கல் தேதிகளைப் பாதிக்கும் காரணிகள் எவை?",
    intro: "பல நிர்வாக மற்றும் செயல்பாட்டுக் காரணிகள் கேரளா லாட்டரி அட்டவணைகளின் தயாரிப்பைப் பாதிக்கின்றன.",
    items: [
      "<b>அரசு அறிவிக்கைகள்:</b> லாட்டரி திட்டங்களும் அவற்றின் முக்கிய நிபந்தனைகளும் அரசால் அறிவிக்கப்படுகின்றன. குலுக்கல் தேதிகள் பொருந்தக்கூடிய அங்கீகரிக்கப்பட்ட திட்டத்தைப் பின்பற்ற வேண்டும்.",
      "<b>நிர்வாக வசதி:</b> குலுக்கலை நடத்தத் தேவையான அதிகாரிகள், நடுவர்கள், இடங்கள் மற்றும் பிற வளங்களின் கிடைக்கும் தன்மையைத் துறை கருத்தில் கொள்கிறது.",
      "<b>டிக்கெட் விநியோகம்:</b> அங்கீகரிக்கப்பட்ட முகவர்கள் மற்றும் விற்பனையாளர்கள் மூலம் டிக்கெட்டுகளை அச்சிட்டு விநியோகிக்கப் போதுமான நேரம் வழங்கப்பட வேண்டும்.",
      "<b>பொதுத் தகவல் தொடர்பு:</b> பங்கேற்பாளர்கள் துல்லியமான தகவலைப் பெறக் குலுக்கல் தேதிகள் முன்கூட்டியே அறிவிக்கப்பட வேண்டும்.",
      "<b>சிறப்பு லாட்டரி நிகழ்வுகள்:</b> பம்பர் லாட்டரிகள் மற்றும் பருவகாலச் சிறப்புக் குலுக்கல்களுக்குத் தனி அட்டவணைகளும் ஏற்பாடுகளும் இருக்கலாம்.",
    ],
    outro: "இந்தக் காரணிகள் ஆண்டு முழுவதும் ஒழுங்கான லாட்டரி நாள்காட்டியைப் பராமரிக்கத் துறைக்கு உதவுகின்றன.",
  },
  advance: {
    title: "4. கேரளா லாட்டரி குலுக்கல் தேதிகள் ஏன் முன்கூட்டியே அறிவிக்கப்படுகின்றன?",
    paragraph:
      "வெளிப்படைத்தன்மையைப் பேணவும் பங்கேற்பாளர்கள் திட்டமிடவும் முன்கூட்டிய அறிவிப்புகள் முக்கியம். துறை குலுக்கல் தேதிகளை முன்கூட்டியே வெளியிடும்போது அங்கீகரிக்கப்பட்ட முகவர்களும் விற்பனையாளர்களும் டிக்கெட் விநியோகத்தை ஏற்பாடு செய்யலாம். பங்கேற்பாளர்களும் சரியான லாட்டரியை அடையாளம் கண்டு, வெவ்வேறு குலுக்கல்களுக்கு இடையிலான குழப்பத்தைத் தவிர்க்கலாம்.",
    detailsIntro: "அதிகாரப்பூர்வ அறிவிப்புகள் பொதுவாக வழங்கும் அத்தியாவசியத் தகவல்கள்:",
    details: [
      "லாட்டரி பெயர் மற்றும் குலுக்கல் எண்",
      "திட்டமிட்ட குலுக்கல் தேதி",
      "குலுக்கல் நேரம்",
      "குலுக்கல் இடம்",
      "பரிசு அமைப்பு",
      "தொடர்புடைய பிற லாட்டரி நிபந்தனைகள்",
    ],
    outro:
      "கேரளா லாட்டரி ரிசல்ட் இன்று தேடுபவர்கள் குலுக்கல் விவரங்களை எப்போதும் துறையின் அதிகாரப்பூர்வ அறிவிப்புகள் மூலம் சரிபார்க்க வேண்டும். லாட்டரி புதுப்பிப்புகள், குலுக்கல் அட்டவணைகள் மற்றும் ரிசல்ட் தகவல்களை அறிய கேரளா லாட்டரி ரிசல்ட் இன்று போன்ற டிஜிட்டல் தகவல் தளங்களும் உதவலாம். இருப்பினும், குலுக்கல் தேதிகளையும் வெற்றி எண்களையும் உறுதிசெய்வதற்கான அதிகாரப்பூர்வ ஆதாரம் கேரள மாநில லாட்டரி துறையே.",
  },
  venue: {
    title: "5. கேரளா லாட்டரி குலுக்கல்கள் எங்கே நடத்தப்படுகின்றன?",
    paragraphs: [
      "கேரளா லாட்டரி குலுக்கல்கள் கேரள மாநிலத்திற்குள் அதிகாரப்பூர்வமாக நியமிக்கப்பட்ட இடங்களில் நடத்தப்படுகின்றன. திருவனந்தபுரம் குலுக்கல்களுக்கான வழக்கமான இடம்; துறை பயன்படுத்தும் இடங்களில் கோர்க்கி பவனும் ஒன்று.",
      "ஒரு தலைவர் உட்பட குறைந்தது மூன்று உறுப்பினர்களைக் கொண்ட நடுவர் குழுவின் மேற்பார்வையில் குலுக்கல் நடத்தப்படுகிறது. இயக்குநர் அல்லது அங்கீகரிக்கப்பட்ட அதிகாரி இந்த நடைமுறையை நிர்வகித்து மேற்பார்வையிடுகிறார். திருத்தப்பட்ட விதிகளின்படி குலுக்கல் நேரத்தை இயக்குநர் முடிவு செய்து முன்கூட்டியே அறிவிக்கிறார். நிர்ணயிக்கப்பட்ட நடைமுறைகள் பின்பற்றப்படுவதை இந்த ஏற்பாடுகள் உறுதிசெய்ய உதவுகின்றன.",
    ],
  },
  postponed: {
    title: "6. கேரளா லாட்டரி குலுக்கல் தேதிகளை மாற்றவோ ஒத்திவைக்கவோ முடியுமா?",
    paragraphs: [
      "ஆம். சில சூழ்நிலைகளில் அதிகாரப்பூர்வமாக அறிவிக்கப்பட்ட குலுக்கல் ஒத்திவைக்கப்படலாம் அல்லது ரத்து செய்யப்படலாம். எதிர்பாராத நிர்வாகப் பிரச்சினைகள், செயல்பாட்டுச் சிரமங்கள் மற்றும் பிற விதிவிலக்கான சூழ்நிலைகள் திட்டமிட்ட தேதியைப் பாதிக்கலாம்.",
      "கேரள காகித லாட்டரி ஒழுங்குமுறை விதிகளின் 2024 திருத்தங்களின்படி, குலுக்கலை ஒத்திவைக்க இயக்குநருக்கு அதிகாரம் உண்டு; அவர் அரசுக்குத் தெரிவிக்க வேண்டும். விதிவிலக்கான சூழ்நிலைகளில் அறிவிக்கப்பட்ட லாட்டரி திட்டத்தையோ குலுக்கலையோ அரசும் ரத்து செய்யலாம். குலுக்கல் ஒத்திவைக்கப்படும்போது, திருத்தப்பட்ட தேதி முறையான அதிகாரப்பூர்வ அறிவிப்புகள் மூலம் தெரிவிக்கப்பட வேண்டும்.",
    ],
    callout:
      "முன்பு வெளியிடப்பட்ட அட்டவணைகளை மட்டுமே நம்பாதீர்கள். ஒரு குறிப்பிட்ட குலுக்கலைக் குறிப்பிடுவதற்கு முன் எப்போதும் சமீபத்திய புதுப்பிப்புகளைச் சரிபாருங்கள்.",
  },
  checkOnline: {
    title: "7. கேரளா லாட்டரி குலுக்கல் அட்டவணைகளை ஆன்லைனில் எப்படிப் பார்ப்பது?",
    paragraphs: [
      "டிஜிட்டல் தளங்கள் லாட்டரி தகவல்களைப் பெறுவதை எளிதாக்கியுள்ளன. அச்சிடப்பட்ட அறிவிப்புகளை மட்டுமே நம்புவதற்குப் பதிலாக, பங்கேற்பாளர்கள் இப்போது ஆன்லைன் ஆதாரங்கள் மூலம் குலுக்கல் அட்டவணைகளையும் ரிசல்ட் புதுப்பிப்புகளையும் பார்க்கலாம்.",
      "அதிகாரப்பூர்வ கேரள மாநில லாட்டரி துறை இணையதளம் லாட்டரி திட்டங்கள், அறிவிக்கைகள் மற்றும் ரிசல்ட்கள் பற்றிய தகவல்களை வழங்குகிறது. திட்டமிட்ட தேதிகள், நேரங்கள் மற்றும் இடங்கள் உள்ளிட்ட வரவிருக்கும் குலுக்கல்கள் பற்றிய தகவல்களை LOTIS (Lottery Information System) போர்ட்டலும் வழங்குகிறது.",
      "கேரளா லாட்டரி அட்டவணைகள் மற்றும் ரிசல்ட்கள் பற்றிய தகவல் புதுப்பிப்புகளை கேரளா லாட்டரி ரிசல்ட் இன்றும் வெளியிடுகிறது; வரவிருக்கும் குலுக்கல்களையும் முக்கிய அறிவிப்புகளையும் புரிந்துகொள்ள இது வாசகர்களுக்கு உதவுகிறது. இருப்பினும், முடிவெடுக்கும் முன் வெளியிடப்பட்ட தகவல்களைத் துறையின் அதிகாரப்பூர்வ அறிவிக்கைகளுடன் பயனர்கள் எப்போதும் ஒப்பிட வேண்டும்.",
    ],
  },
  lostTicket: {
    title: "8. உங்கள் கேரளா லாட்டரி டிக்கெட் தொலைந்தால் என்ன நடக்கும்?",
    paragraph:
      "கேரளா லாட்டரி டிக்கெட் தொலைவது, குறிப்பாக அதில் வெற்றி எண் இருந்தால், சிரமங்களை உருவாக்கும். பரிசைக் கோர பொதுவாக அசல் டிக்கெட் அவசியம். அது இல்லாமல் உரிமையைச் சரிபார்ப்பதும் பரிசுக் கோரிக்கை நடைமுறையை முடிப்பதும் கடினமாகலாம்.",
    precautionsIntro: "லாட்டரி பங்கேற்பாளர்கள் பின்பற்ற வேண்டிய சில முன்னெச்சரிக்கைகள்:",
    precautions: [
      "லாட்டரி டிக்கெட்டுகளைப் பாதுகாப்பான இடத்தில் வைத்திருங்கள்.",
      "டிக்கெட்டைச் சேதப்படுத்துவதையோ மாற்றுவதையோ தவிர்க்கவும்.",
      "தனிப்பட்ட குறிப்புக்காக லாட்டரி பெயர், குலுக்கல் எண் மற்றும் டிக்கெட் விவரங்களைப் பதிவு செய்யுங்கள்.",
      "வெற்றி டிக்கெட்டை அறிமுகமில்லாதவர்களிடம் ஒப்படைக்காதீர்கள்.",
      "துறையின் அதிகாரப்பூர்வ பரிசுக் கோரிக்கை விதிமுறைகளைப் பின்பற்றுங்கள்.",
    ],
    outro:
      "புகைப்படமோ நகலோ அசல் டிக்கெட்டுக்கு மாற்றாகத் தானாக ஏற்றுக்கொள்ளப்படாது என்பதை நினைவில் கொள்ளுங்கள். <lostGuide>உங்கள் கேரளா லாட்டரி டிக்கெட் தொலைந்தால் என்ன நடக்கும்</lostGuide> என்பதில் மேலும் படியுங்கள்.",
  },
  tax: {
    title: "9. கேரளா லாட்டரி வரி: வெற்றியாளர்கள் TDS மற்றும் வரிப் பிடித்தத்தைப் புரிந்துகொள்ள வேண்டியது ஏன்",
    paragraph:
      "பரிசைக் கோருவதற்கு முன் லாட்டரி வெற்றியாளர்கள் தங்கள் வரிப் பொறுப்புகளைப் புரிந்துகொள்ள வேண்டும். லாட்டரி வெற்றிகளுக்குப் பொருந்தும் இந்திய வருமான வரி விதிகளின்படி, பொருந்தக்கூடிய வரம்பைத் தாண்டும் தகுதியான வெற்றிகளுக்குப் பொதுவாக 30% வரி பிடித்தம் செய்யப்படுகிறது. முந்தைய பிரிவு 194B-ன் கீழ் வரும் வெற்றிகளுக்கு, ஒரு பரிவர்த்தனைக்கு ₹10,000 என்பது வரம்பாக இருந்தது.",
    callout:
      "<b>உதாரணம்:</b> தகுதியான லாட்டரி வெற்றியாளர் ₹10 லட்சம் பரிசு பெற்றால், பொருந்தக்கூடிய கூடுதல் வரிக் கூறுகளைக் கணக்கிடுவதற்கு முன் 30% அடிப்படை வரிப் பிடித்தம் ₹3 லட்சமாக இருக்கும்.",
    pointsIntro: "வெற்றியாளர்கள் புரிந்துகொள்ள வேண்டிய விஷயங்கள்:",
    points: [
      "பரிசுத் தொகை வழங்கப்படுவதற்கு முன் வரி பிடித்தம் செய்யப்படலாம்.",
      "பொருந்தக்கூடிய வரி விதிகள் தொடர்புடைய நிதியாண்டு மற்றும் பரிவர்த்தனையைப் பொறுத்தது.",
      "வெற்றியாளர்கள் முறையான வரிப் பிடித்த ஆவணங்களைப் பெற வேண்டும்.",
      "லாட்டரி வெற்றிகளை வருமான வரி ரிட்டர்னில் சரியாகக் காட்ட வேண்டும்.",
    ],
    outro:
      "வரிப் பிடித்தங்களைப் புரிந்துகொள்வது பரிசுத் தொகையை நிர்வகிக்கவும் எதிர்பாராத நிதிச் சிக்கல்களைத் தவிர்க்கவும் வெற்றியாளர்களுக்கு உதவுகிறது. <taxGuide>கேரளா லாட்டரி வரி மற்றும் TDS</taxGuide> பற்றிய எங்கள் முழு வழிகாட்டியைப் பாருங்கள்.",
  },
  minimumAge: {
    title: "10. கேரளா லாட்டரி டிக்கெட் வாங்க குறைந்தபட்ச வயது ஏன்?",
    paragraphs: [
      "வயது வரம்புகளும் தகுதி நிபந்தனைகளும் பொறுப்பான லாட்டரி பங்கேற்பின் முக்கிய அம்சங்கள். லாட்டரியில் நிதி அபாயம் உண்டு; வயதுக்கு வருவதற்கு முன் இளைஞர்கள் சூதாட்டம் தொடர்பான செயல்பாடுகளில் பங்கேற்பதிலிருந்து பாதுகாக்க கட்டுப்பாடுகள் உதவுகின்றன.",
      "பங்கேற்பாளர்கள் பொருந்தக்கூடிய கேரள மாநில லாட்டரி விதிகளையும் அதிகாரப்பூர்வ தகுதித் தேவைகளையும் பின்பற்ற வேண்டும்; லாட்டரி டிக்கெட் வாங்குவது பரிசுக்கு உத்தரவாதம் அல்ல என்பதையும் புரிந்துகொள்ள வேண்டும். பெரியவர்கள் பொறுப்புடன் பங்கேற்று, தேவையற்ற செலவைத் தவிர்த்து, அத்தியாவசிய வீட்டுச் செலவுகளுக்கான பணத்தை ஒருபோதும் பயன்படுத்தக்கூடாது. பெற்றோரும் பாதுகாவலர்களும் நிதிப் பொறுப்பு மற்றும் சூதாட்டத்தின் அபாயங்கள் குறித்து இளைய குடும்ப உறுப்பினர்களுக்குக் கற்பிக்க வேண்டும். <ageGuide>கேரளா லாட்டரி டிக்கெட் வாங்க குறைந்தபட்ச வயது</ageGuide> பற்றி மேலும் அறியுங்கள்.",
    ],
  },
  followOfficial: {
    title: "11. அதிகாரப்பூர்வ கேரளா லாட்டரி அட்டவணையைப் பின்பற்றுவது ஏன் முக்கியம்?",
    paragraphs: [
      "அதிகாரப்பூர்வ லாட்டரி அட்டவணையைப் பின்பற்றுவது குழப்பத்தையும் தவறான தகவல்களையும் தவிர்க்க உதவுகிறது. வெவ்வேறு லாட்டரிகளுக்கு வெவ்வேறு குலுக்கல் எண்களும் தேதிகளும் உண்டு. சரியான அட்டவணையைச் சரிபார்ப்பது வெற்றி எண்களைச் சரிபார்க்கும்போது சரியான குலுக்கலைக் குறிப்பிடுவதை உறுதிசெய்கிறது; பழைய அறிவிப்புகள் அல்லது அதிகாரப்பூர்வமற்ற தகவல்களால் ஏற்படும் தவறான புரிதல்களையும் தடுக்கிறது.",
      "உதாரணமாக, கேரளா லாட்டரி ரிசல்ட் இன்று தேடும் ஒருவர் வெற்றி எண்களைப் பார்ப்பதற்கு முன் லாட்டரி பெயர், குலுக்கல் எண் மற்றும் தேதியைச் சரிபார்க்க வேண்டும். பயனுள்ள லாட்டரி தகவல்களையும் கல்வி உள்ளடக்கத்தையும் பகிர்வதன் மூலம் கேரளா லாட்டரி ரிசல்ட் இன்று வாசகர்களுக்கு உதவுகிறது, ஆனால் துறையின் அதிகாரப்பூர்வ அறிவிப்புகளே எப்போதும் இறுதிக் குறிப்பாகக் கருதப்பட வேண்டும்.",
    ],
  },
  conclusion: {
    title: "முடிவுரை",
    paragraphs: [
      "கேரள அரசின் கீழ் ஒழுங்கமைக்கப்பட்ட நிர்வாக நடைமுறை மூலம் கேரளா லாட்டரி குலுக்கல் தேதிகளும் அட்டவணைகளும் முடிவு செய்யப்படுகின்றன. குலுக்கல் நாள்காட்டியைத் தயாரிக்கும்போது அங்கீகரிக்கப்பட்ட லாட்டரி திட்டங்கள், செயல்பாட்டு ஏற்பாடுகள், டிக்கெட் விநியோகம் மற்றும் பொதுத் தகவல் தொடர்பு ஆகியவற்றைத் துறை கருத்தில் கொள்கிறது.",
      "முன்கூட்டிய அறிவிப்புகள் லாட்டரி முகவர்கள், விற்பனையாளர்கள் மற்றும் பங்கேற்பாளர்கள் வரவிருக்கும் குலுக்கல்கள் பற்றி அறிந்திருக்க உதவுகின்றன. அட்டவணைகள் பொதுவாக முன்கூட்டியே திட்டமிடப்பட்டாலும், விதிவிலக்கான சூழ்நிலைகளில் ஒத்திவைப்போ ரத்தோ நிகழலாம். பொறுப்பான பங்கேற்புக்கு டிக்கெட் பாதுகாப்பு, வரிப் பிடித்தங்கள் மற்றும் தகுதித் தேவைகளைப் புரிந்துகொள்வதும் அதே அளவு முக்கியம்.",
      "வரவிருக்கும் குலுக்கல் தேதிகளைப் பார்த்தாலும் <home>கேரளா லாட்டரி ரிசல்ட் இன்று</home> தேடினாலும், எப்போதும் துல்லியமான தகவல்களை நம்பி, முக்கிய அறிவிப்புகளை அதிகாரப்பூர்வ அரசு ஆதாரங்கள் மூலம் சரிபாருங்கள்.",
    ],
  },
};

const hi: DrawScheduleCopy = {
  lead: "केरल राज्य लॉटरी (Kerala State Lotteries) भारत की जानी-मानी सरकारी लॉटरी व्यवस्थाओं में से एक है। 1967 में स्थापित इस विभाग ने सरकारी राजस्व जुटाने और राज्य भर के लोगों के लिए रोज़गार के अवसर बनाने के लिए एक विनियमित लॉटरी व्यवस्था शुरू की। हर साल हज़ारों लोग अलग-अलग लॉटरी ड्रॉ में भाग लेते हैं, इसलिए ड्रॉ की तारीखें और शेड्यूल टिकट खरीदारों के लिए अहम जानकारी हैं।",
  intro: [
    "कई प्रतिभागी नवीनतम विजेता नंबर, इनाम की जानकारी और आने वाले ड्रॉ की घोषणाओं के लिए नियमित रूप से <home>केरल लॉटरी रिजल्ट आज</home> खोजते हैं। लेकिन हर कोई यह नहीं जानता कि ये ड्रॉ तारीखें कैसे चुनी जाती हैं, शेड्यूल तैयार करने की ज़िम्मेदारी किसकी है और तय ड्रॉ को टालना पड़े तो क्या होता है।",
    "लॉटरी ड्रॉ आयोजित करते समय केरल राज्य लॉटरी विभाग (Kerala State Lotteries Department) स्थापित नियमों और प्रशासनिक प्रक्रियाओं का पालन करता है। ये प्रक्रियाएं लॉटरी व्यवस्था में पारदर्शिता, निरंतरता और जनता का भरोसा बनाए रखने में मदद करती हैं। इस लेख में हम देखेंगे कि केरल लॉटरी की ड्रॉ तारीखें और शेड्यूल कैसे तय होते हैं, आधिकारिक घोषणाओं का महत्व क्या है और हर लॉटरी प्रतिभागी को और कौन-सी ज़रूरी बातें समझनी चाहिए।",
  ],
  whoDecides: {
    title: "1. केरल लॉटरी ड्रॉ की तारीखें कौन तय करता है?",
    paragraphs: [
      "केरल राज्य लॉटरी विभाग केरल सरकार के अधीन काम करता है और राज्य में लॉटरी गतिविधियों के आयोजन और प्रबंधन के लिए ज़िम्मेदार है। सरकार लॉटरी योजनाएं बनाती है, जबकि राज्य लॉटरी निदेशक (Director of State Lotteries) और विभाग हर ड्रॉ के आयोजन की प्रशासनिक व्यवस्था संभालते हैं।",
      "ड्रॉ शेड्यूल अधिसूचित लॉटरी योजना और संबंधित सरकारी नियमों के अनुसार तैयार किए जाते हैं। ड्रॉ की तारीख, समय, स्थल और इनाम ढांचे जैसी अहम जानकारी पहले से घोषित की जाती है।",
    ],
    callout:
      "संशोधित <b>केरल पेपर लॉटरी (विनियमन) नियम, 2005 (Kerala Paper Lotteries (Regulation) Rules, 2005)</b> ड्रॉ आयोजित करने का नियामक ढांचा देते हैं। 2024 के संशोधनों में साफ़ किया गया है कि ड्रॉ आधिकारिक राजपत्र में अधिसूचित योजना के अनुसार ही होने चाहिए।",
    outro: "यह प्रक्रिया सुनिश्चित करती है कि प्रतिभागी टिकट खरीदने से पहले आने वाले ड्रॉ की जानकारी पा सकें।",
  },
  weekly: {
    title: "2. केरल की साप्ताहिक लॉटरी का शेड्यूल कैसे तैयार होता है?",
    paragraph:
      "केरल साल भर अलग-अलग साप्ताहिक लॉटरी ड्रॉ आयोजित करता है। हर लॉटरी का अपना नाम, ड्रॉ नंबर और तय तारीख होती है। विभाग इन ड्रॉ को व्यवस्थित ढंग से आयोजित करने के लिए अपना कैलेंडर बनाता है, जिसमें अलग-अलग साप्ताहिक लॉटरी हफ़्ते के अलग-अलग दिनों में बांटी जाती हैं।",
    seriesIntro: "साप्ताहिक लॉटरी सीरीज़ में शामिल हैं:",
    outro:
      "हर लॉटरी अपने आधिकारिक रूप से घोषित शेड्यूल का पालन करती है। विभाग संबंधित जानकारी प्रकाशित करता है ताकि एजेंट, विक्रेता और प्रतिभागी सही ड्रॉ तारीख पहचान सकें। शेड्यूल से विभाग को टिकट छपाई, वितरण, बिक्री और प्रशासनिक व्यवस्था संभालने में भी मदद मिलती है। सभी सीरीज़ हमारी <lotteries>केरल लॉटरी सूची</lotteries> में देखें।",
  },
  factors: {
    title: "3. केरल लॉटरी ड्रॉ की तारीखों पर किन बातों का असर पड़ता है?",
    intro: "केरल लॉटरी शेड्यूल की तैयारी पर कई प्रशासनिक और परिचालन कारक असर डालते हैं।",
    items: [
      "<b>सरकारी अधिसूचनाएं:</b> लॉटरी योजनाएं और उनकी अहम शर्तें सरकार अधिसूचित करती है। ड्रॉ की तारीखें लागू स्वीकृत योजना के अनुसार होनी चाहिए।",
      "<b>प्रशासनिक सुविधा:</b> विभाग ड्रॉ के लिए ज़रूरी अधिकारियों, निर्णायकों, स्थलों और अन्य संसाधनों की उपलब्धता देखता है।",
      "<b>टिकट वितरण:</b> अधिकृत एजेंटों और विक्रेताओं के ज़रिए टिकट छापने और बांटने के लिए पर्याप्त समय देना ज़रूरी है।",
      "<b>जन संचार:</b> ड्रॉ की तारीखें पहले से घोषित होनी चाहिए ताकि प्रतिभागियों को सही जानकारी मिल सके।",
      "<b>खास लॉटरी आयोजन:</b> बम्पर लॉटरी और मौसमी खास ड्रॉ का शेड्यूल और व्यवस्था अलग हो सकती है।",
    ],
    outro: "ये कारक विभाग को साल भर व्यवस्थित लॉटरी कैलेंडर बनाए रखने में मदद करते हैं।",
  },
  advance: {
    title: "4. केरल लॉटरी ड्रॉ की तारीखें पहले से क्यों घोषित की जाती हैं?",
    paragraph:
      "पारदर्शिता बनाए रखने और प्रतिभागियों को योजना बनाने में मदद के लिए पहले से घोषणा ज़रूरी है। जब विभाग ड्रॉ की तारीखें पहले से प्रकाशित करता है, तो अधिकृत एजेंट और विक्रेता टिकट वितरण की व्यवस्था कर सकते हैं। प्रतिभागी भी सही लॉटरी पहचान सकते हैं और अलग-अलग ड्रॉ के बीच उलझन से बच सकते हैं।",
    detailsIntro: "आधिकारिक घोषणाओं में आम तौर पर ये ज़रूरी जानकारियां होती हैं:",
    details: [
      "लॉटरी का नाम और ड्रॉ नंबर",
      "तय ड्रॉ तारीख",
      "ड्रॉ का समय",
      "ड्रॉ स्थल",
      "इनाम ढांचा",
      "लॉटरी से जुड़ी अन्य शर्तें",
    ],
    outro:
      "केरल लॉटरी रिजल्ट आज खोजने वालों को ड्रॉ की जानकारी हमेशा विभाग की आधिकारिक घोषणाओं से पक्की करनी चाहिए। केरल लॉटरी रिजल्ट आज जैसे डिजिटल सूचना प्लेटफ़ॉर्म भी पाठकों को लॉटरी अपडेट, ड्रॉ शेड्यूल और रिजल्ट की जानकारी देने में मदद कर सकते हैं। फिर भी, ड्रॉ की तारीखों और विजेता नंबरों की पुष्टि का प्रामाणिक स्रोत आधिकारिक केरल राज्य लॉटरी विभाग ही है।",
  },
  venue: {
    title: "5. केरल लॉटरी ड्रॉ कहां आयोजित होते हैं?",
    paragraphs: [
      "केरल लॉटरी ड्रॉ केरल राज्य के भीतर आधिकारिक रूप से तय स्थलों पर आयोजित होते हैं। तिरुवनंतपुरम ड्रॉ का नियमित स्थान है, और गोर्की भवन विभाग द्वारा इस्तेमाल किए जाने वाले स्थलों में से एक है।",
      "ड्रॉ एक अध्यक्ष समेत कम से कम तीन सदस्यों वाले निर्णायक पैनल की निगरानी में होता है। निदेशक या कोई अधिकृत अधिकारी प्रक्रिया का संचालन और निगरानी करता है। संशोधित नियमों के तहत ड्रॉ का समय निदेशक तय करते हैं और पहले से घोषित करते हैं। ये व्यवस्थाएं सुनिश्चित करती हैं कि प्रक्रिया तय नियमों के अनुसार हो।",
    ],
  },
  postponed: {
    title: "6. क्या केरल लॉटरी ड्रॉ की तारीखें बदली या टाली जा सकती हैं?",
    paragraphs: [
      "हां। कुछ परिस्थितियों में आधिकारिक रूप से घोषित लॉटरी ड्रॉ टाला या रद्द किया जा सकता है। अप्रत्याशित प्रशासनिक समस्याएं, परिचालन कठिनाइयां और अन्य असाधारण परिस्थितियां तय तारीख पर असर डाल सकती हैं।",
      "केरल पेपर लॉटरी विनियमन नियमों में 2024 के संशोधनों के तहत निदेशक को ड्रॉ टालने का अधिकार है और उन्हें सरकार को सूचित करना होता है। असाधारण परिस्थितियों में सरकार घोषित लॉटरी योजना या ड्रॉ को रद्द भी कर सकती है। ड्रॉ टलने पर नई तारीख उचित आधिकारिक घोषणाओं के ज़रिए बताई जानी चाहिए।",
    ],
    callout:
      "पहले प्रकाशित शेड्यूल पर पूरी तरह निर्भर न रहें। किसी खास ड्रॉ का हवाला देने से पहले हमेशा ताज़ा अपडेट देखें।",
  },
  checkOnline: {
    title: "7. केरल लॉटरी ड्रॉ शेड्यूल ऑनलाइन कैसे देखें?",
    paragraphs: [
      "डिजिटल प्लेटफ़ॉर्म ने लॉटरी जानकारी पाना आसान बना दिया है। केवल छपी घोषणाओं पर निर्भर रहने के बजाय प्रतिभागी अब ऑनलाइन स्रोतों से ड्रॉ शेड्यूल और रिजल्ट अपडेट देख सकते हैं।",
      "आधिकारिक केरल राज्य लॉटरी विभाग की वेबसाइट लॉटरी योजनाओं, अधिसूचनाओं और रिजल्ट की जानकारी देती है। LOTIS (Lottery Information System) पोर्टल भी आने वाले ड्रॉ की तय तारीख, समय और स्थल समेत जानकारी देता है।",
      "केरल लॉटरी रिजल्ट आज भी केरल लॉटरी शेड्यूल और रिजल्ट पर जानकारीपूर्ण अपडेट प्रकाशित करता है, जिससे पाठक आने वाले ड्रॉ और अहम घोषणाएं समझ पाते हैं। फिर भी, फ़ैसले लेने से पहले उपयोगकर्ताओं को प्रकाशित जानकारी हमेशा विभाग की आधिकारिक अधिसूचनाओं से मिलानी चाहिए।",
    ],
  },
  lostTicket: {
    title: "8. केरल लॉटरी टिकट खो जाए तो क्या होता है?",
    paragraph:
      "केरल लॉटरी टिकट खोना मुश्किलें पैदा कर सकता है, ख़ासकर तब जब टिकट पर विजेता नंबर हो। इनाम का दावा करने के लिए आम तौर पर मूल टिकट ज़रूरी है। इसके बिना स्वामित्व साबित करना और इनाम दावा प्रक्रिया पूरी करना कठिन हो सकता है।",
    precautionsIntro: "लॉटरी प्रतिभागियों को ये सावधानियां बरतनी चाहिए:",
    precautions: [
      "लॉटरी टिकट सुरक्षित जगह पर रखें।",
      "टिकट को नुकसान पहुंचाने या उसमें बदलाव करने से बचें।",
      "अपने रिकॉर्ड के लिए लॉटरी का नाम, ड्रॉ नंबर और टिकट की जानकारी लिख लें।",
      "विजेता टिकट किसी अनजान व्यक्ति को न सौंपें।",
      "विभाग की आधिकारिक इनाम दावा शर्तों का पालन करें।",
    ],
    outro:
      "याद रखें कि फ़ोटो या फ़ोटोकॉपी अपने आप मूल टिकट के विकल्प के रूप में स्वीकार नहीं होती। और पढ़ें: <lostGuide>केरल लॉटरी टिकट खो जाए तो क्या होता है</lostGuide>।",
  },
  tax: {
    title: "9. केरल लॉटरी टैक्स: विजेताओं को TDS और टैक्स कटौती क्यों समझनी चाहिए",
    paragraph:
      "लॉटरी विजेताओं को इनाम का दावा करने से पहले अपनी टैक्स ज़िम्मेदारियां समझनी चाहिए। लॉटरी की जीत पर लागू भारतीय आयकर प्रावधानों के तहत, लागू सीमा से ज़्यादा की पात्र जीत पर आम तौर पर 30% टैक्स काटा जाता है। पहले की धारा 194B के तहत आने वाली जीत के लिए यह सीमा एक लेन-देन पर ₹10,000 थी।",
    callout:
      "<b>उदाहरण:</b> अगर किसी पात्र लॉटरी विजेता को ₹10 लाख का इनाम मिलता है, तो लागू अतिरिक्त टैक्स घटकों से पहले 30% की मूल टैक्स कटौती ₹3 लाख होगी।",
    pointsIntro: "विजेताओं को ये बातें समझनी चाहिए:",
    points: [
      "इनामी राशि के भुगतान से पहले टैक्स काटा जा सकता है।",
      "लागू टैक्स नियम संबंधित वित्त वर्ष और लेन-देन पर निर्भर करते हैं।",
      "विजेताओं को टैक्स कटौती के उचित दस्तावेज़ लेने चाहिए।",
      "लॉटरी की जीत आयकर रिटर्न में सही तरीके से दिखानी चाहिए।",
    ],
    outro:
      "टैक्स कटौती समझने से विजेता अपनी इनामी राशि बेहतर संभाल पाते हैं और अचानक आने वाली वित्तीय परेशानियों से बचते हैं। <taxGuide>केरल लॉटरी टैक्स और TDS</taxGuide> पर हमारी पूरी गाइड देखें।",
  },
  minimumAge: {
    title: "10. केरल लॉटरी टिकट खरीदने के लिए न्यूनतम उम्र क्यों है?",
    paragraphs: [
      "उम्र की पाबंदी और पात्रता की शर्तें ज़िम्मेदार लॉटरी भागीदारी के अहम पहलू हैं। लॉटरी में आर्थिक जोखिम होता है, और ये पाबंदियां युवाओं को वयस्क होने से पहले जुए से जुड़ी गतिविधियों में भाग लेने से बचाती हैं।",
      "प्रतिभागियों को लागू केरल राज्य लॉटरी नियमों और आधिकारिक पात्रता शर्तों का पालन करना चाहिए, और यह समझना चाहिए कि लॉटरी टिकट खरीदने से इनाम जीतने की गारंटी नहीं मिलती। वयस्कों को ज़िम्मेदारी से भाग लेना चाहिए, बेवजह खर्च से बचना चाहिए और घर के ज़रूरी खर्चों के लिए रखा पैसा कभी इस्तेमाल नहीं करना चाहिए। माता-पिता और अभिभावकों को भी परिवार के छोटे सदस्यों को आर्थिक ज़िम्मेदारी और जुए के जोखिमों के बारे में समझाना चाहिए। <ageGuide>केरल लॉटरी टिकट खरीदने की न्यूनतम उम्र</ageGuide> के बारे में और जानें।",
    ],
  },
  followOfficial: {
    title: "11. आधिकारिक केरल लॉटरी शेड्यूल का पालन करना क्यों ज़रूरी है?",
    paragraphs: [
      "आधिकारिक लॉटरी शेड्यूल का पालन करने से उलझन और गलत जानकारी से बचा जा सकता है। अलग-अलग लॉटरी के ड्रॉ नंबर और तारीखें अलग होती हैं। सही शेड्यूल देखने से विजेता नंबर जांचते समय सही ड्रॉ का हवाला दिया जाता है, और पुरानी घोषणाओं या अनौपचारिक जानकारी से होने वाली गलतफ़हमियां रुकती हैं।",
      "उदाहरण के लिए, केरल लॉटरी रिजल्ट आज खोजने वाले व्यक्ति को विजेता नंबर देखने से पहले लॉटरी का नाम, ड्रॉ नंबर और तारीख पक्की करनी चाहिए। केरल लॉटरी रिजल्ट आज उपयोगी लॉटरी जानकारी और शैक्षिक सामग्री साझा करके पाठकों की मदद करता है, लेकिन विभाग की आधिकारिक घोषणाओं को ही हमेशा अंतिम संदर्भ माना जाना चाहिए।",
    ],
  },
  conclusion: {
    title: "निष्कर्ष",
    paragraphs: [
      "केरल लॉटरी ड्रॉ की तारीखें और शेड्यूल केरल सरकार के अधीन एक व्यवस्थित प्रशासनिक प्रक्रिया से तय होते हैं। ड्रॉ कैलेंडर बनाते समय विभाग स्वीकृत लॉटरी योजनाओं, परिचालन व्यवस्था, टिकट वितरण और जन संचार को ध्यान में रखता है।",
      "पहले से घोषणा होने से लॉटरी एजेंट, विक्रेता और प्रतिभागी आने वाले ड्रॉ से अवगत रहते हैं। शेड्यूल आम तौर पर पहले से तय होते हैं, फिर भी असाधारण परिस्थितियों में ड्रॉ टल या रद्द हो सकते हैं। ज़िम्मेदार भागीदारी के लिए टिकट की सुरक्षा, टैक्स कटौती और पात्रता शर्तें समझना भी उतना ही ज़रूरी है।",
      "चाहे आप आने वाले ड्रॉ की तारीखें देख रहे हों या <home>केरल लॉटरी रिजल्ट आज</home> खोज रहे हों, हमेशा सटीक जानकारी पर भरोसा करें और अहम घोषणाएं आधिकारिक सरकारी स्रोतों से पक्की करें।",
    ],
  },
};

const te: DrawScheduleCopy = {
  lead: "భారతదేశంలో బాగా తెలిసిన ప్రభుత్వ లాటరీ వ్యవస్థల్లో కేరళ రాష్ట్ర లాటరీలు (Kerala State Lotteries) ఒకటి. 1967లో స్థాపించబడిన ఈ శాఖ, ప్రభుత్వ ఆదాయాన్ని సృష్టించడానికి, రాష్ట్రవ్యాప్తంగా ప్రజలకు ఉపాధి అవకాశాలు కల్పించడానికి నియంత్రిత లాటరీ వ్యవస్థను ప్రవేశపెట్టింది. ప్రతి సంవత్సరం వేలాది మంది వివిధ లాటరీ డ్రాలలో పాల్గొంటారు, కాబట్టి డ్రా తేదీలు, షెడ్యూళ్లు టికెట్ కొనుగోలుదారులకు ముఖ్యమైన సమాచారం.",
  intro: [
    "తాజా విజేత నంబర్లు, బహుమతి వివరాలు, రాబోయే డ్రా ప్రకటనల కోసం చాలామంది క్రమం తప్పకుండా <home>కేరళ లాటరీ ఫలితం ఈరోజు</home> వెతుకుతారు. కానీ ఈ డ్రా తేదీలను ఎలా ఎంచుకుంటారు, షెడ్యూళ్లు సిద్ధం చేసే బాధ్యత ఎవరిది, నిర్ణీత డ్రాను వాయిదా వేయాల్సి వస్తే ఏమవుతుంది అనేది అందరికీ తెలియదు.",
    "లాటరీ డ్రాలను నిర్వహించేటప్పుడు కేరళ రాష్ట్ర లాటరీల శాఖ (Kerala State Lotteries Department) స్థిరపడిన నిబంధనలు, పరిపాలనా విధానాలను పాటిస్తుంది. ఇవి లాటరీ వ్యవస్థలో పారదర్శకత, స్థిరత్వం, ప్రజా విశ్వాసాన్ని కాపాడతాయి. కేరళ లాటరీ డ్రా తేదీలు, షెడ్యూళ్లు ఎలా నిర్ణయిస్తారు, అధికారిక ప్రకటనల ప్రాముఖ్యత, ప్రతి లాటరీ పాల్గొనేవారు తెలుసుకోవాల్సిన ఇతర ముఖ్య సమాచారాన్ని ఈ వ్యాసంలో చూద్దాం.",
  ],
  whoDecides: {
    title: "1. కేరళ లాటరీ డ్రా తేదీలను ఎవరు నిర్ణయిస్తారు?",
    paragraphs: [
      "కేరళ రాష్ట్ర లాటరీల శాఖ కేరళ ప్రభుత్వం కింద పనిచేస్తుంది, రాష్ట్రంలో లాటరీ కార్యకలాపాలను నిర్వహించే బాధ్యత దానిదే. ప్రభుత్వం లాటరీ పథకాలను రూపొందిస్తుంది; ఒక్కో డ్రా నిర్వహణకు పరిపాలనా ఏర్పాట్లను రాష్ట్ర లాటరీల డైరెక్టర్ (Director of State Lotteries), శాఖ చూసుకుంటారు.",
      "నోటిఫై చేసిన లాటరీ పథకం, సంబంధిత ప్రభుత్వ నిబంధనల ప్రకారం డ్రా షెడ్యూళ్లు సిద్ధమవుతాయి. డ్రా తేదీ, సమయం, వేదిక, బహుమతి నిర్మాణం వంటి ముఖ్య వివరాలను ముందుగానే ప్రకటిస్తారు.",
    ],
    callout:
      "సవరించిన <b>కేరళ పేపర్ లాటరీల (నియంత్రణ) నిబంధనలు, 2005 (Kerala Paper Lotteries (Regulation) Rules, 2005)</b> డ్రాల నిర్వహణకు నియంత్రణ చట్రాన్ని అందిస్తాయి. అధికారిక గెజిట్‌లో నోటిఫై చేసిన పథకం ప్రకారమే డ్రాలు జరగాలని 2024 సవరణలు స్పష్టం చేస్తున్నాయి.",
    outro: "టికెట్లు కొనే ముందు రాబోయే డ్రాల సమాచారం పాల్గొనేవారికి అందుబాటులో ఉండేలా ఈ ప్రక్రియ చూస్తుంది.",
  },
  weekly: {
    title: "2. కేరళ వారపు లాటరీ షెడ్యూళ్లు ఎలా సిద్ధమవుతాయి?",
    paragraph:
      "కేరళ ఏడాది పొడవునా వివిధ వారపు లాటరీ డ్రాలను నిర్వహిస్తుంది. ప్రతి లాటరీకి సొంత పేరు, డ్రా నంబర్, నిర్ణీత తేదీ ఉంటాయి. ఈ డ్రాలను క్రమబద్ధంగా నిర్వహించడానికి శాఖ తన క్యాలెండర్‌ను సిద్ధం చేస్తుంది; వివిధ వారపు లాటరీలను వారంలోని వేర్వేరు రోజులకు పంచుతుంది.",
    seriesIntro: "వారపు లాటరీ సిరీస్‌లు:",
    outro:
      "ప్రతి లాటరీ అధికారికంగా ప్రకటించిన షెడ్యూల్‌ను అనుసరిస్తుంది. ఏజెంట్లు, విక్రేతలు, పాల్గొనేవారు సరైన డ్రా తేదీని గుర్తించేలా శాఖ సంబంధిత వివరాలను ప్రచురిస్తుంది. టికెట్ ముద్రణ, పంపిణీ, అమ్మకాలు, పరిపాలనా ఏర్పాట్లను నిర్వహించడానికీ షెడ్యూల్ శాఖకు సహాయపడుతుంది. అన్ని సిరీస్‌లను మా <lotteries>కేరళ లాటరీల జాబితాలో</lotteries> చూడవచ్చు.",
  },
  factors: {
    title: "3. కేరళ లాటరీ డ్రా తేదీలను ఏ అంశాలు ప్రభావితం చేస్తాయి?",
    intro: "కేరళ లాటరీ షెడ్యూళ్ల తయారీని అనేక పరిపాలనా, నిర్వహణ అంశాలు ప్రభావితం చేస్తాయి.",
    items: [
      "<b>ప్రభుత్వ నోటిఫికేషన్లు:</b> లాటరీ పథకాలు, వాటి ముఖ్య షరతులను ప్రభుత్వం నోటిఫై చేస్తుంది. డ్రా తేదీలు వర్తించే ఆమోదిత పథకాన్ని అనుసరించాలి.",
      "<b>పరిపాలనా సౌలభ్యం:</b> డ్రా నిర్వహణకు అవసరమైన అధికారులు, న్యాయనిర్ణేతలు, వేదికలు, ఇతర వనరుల లభ్యతను శాఖ పరిగణిస్తుంది.",
      "<b>టికెట్ పంపిణీ:</b> అధీకృత ఏజెంట్లు, విక్రేతల ద్వారా టికెట్లు ముద్రించి పంపిణీ చేయడానికి తగినంత సమయం ఇవ్వాలి.",
      "<b>ప్రజా సమాచారం:</b> పాల్గొనేవారికి ఖచ్చితమైన సమాచారం అందేలా డ్రా తేదీలను ముందుగానే ప్రకటించాలి.",
      "<b>ప్రత్యేక లాటరీ కార్యక్రమాలు:</b> బంపర్ లాటరీలు, సీజనల్ ప్రత్యేక డ్రాలకు వేరే షెడ్యూళ్లు, ఏర్పాట్లు ఉండవచ్చు.",
    ],
    outro: "ఈ అంశాలు ఏడాది పొడవునా క్రమబద్ధమైన లాటరీ క్యాలెండర్‌ను నిర్వహించడానికి శాఖకు సహాయపడతాయి.",
  },
  advance: {
    title: "4. కేరళ లాటరీ డ్రా తేదీలను ముందుగానే ఎందుకు ప్రకటిస్తారు?",
    paragraph:
      "పారదర్శకతను కాపాడటానికి, పాల్గొనేవారు ప్రణాళిక వేసుకోవడానికి ముందస్తు ప్రకటనలు ముఖ్యం. శాఖ డ్రా తేదీలను ముందుగా ప్రచురించినప్పుడు అధీకృత ఏజెంట్లు, విక్రేతలు టికెట్ పంపిణీని ఏర్పాటు చేసుకోవచ్చు. పాల్గొనేవారు కూడా సరైన లాటరీని గుర్తించి, వేర్వేరు డ్రాల మధ్య గందరగోళాన్ని నివారించవచ్చు.",
    detailsIntro: "అధికారిక ప్రకటనలు సాధారణంగా అందించే ముఖ్య సమాచారం:",
    details: [
      "లాటరీ పేరు, డ్రా నంబర్",
      "నిర్ణీత డ్రా తేదీ",
      "డ్రా సమయం",
      "డ్రా వేదిక",
      "బహుమతి నిర్మాణం",
      "ఇతర సంబంధిత లాటరీ షరతులు",
    ],
    outro:
      "కేరళ లాటరీ ఫలితం ఈరోజు కోసం వెతికేవారు డ్రా వివరాలను ఎప్పుడూ శాఖ అధికారిక ప్రకటనల ద్వారా ధృవీకరించుకోవాలి. లాటరీ అప్‌డేట్‌లు, డ్రా షెడ్యూళ్లు, ఫలితాల సమాచారం తెలుసుకోవడానికి కేరళ లాటరీ ఫలితం ఈరోజు వంటి డిజిటల్ సమాచార వేదికలు కూడా సహాయపడతాయి. అయితే, డ్రా తేదీలు, విజేత నంబర్లను నిర్ధారించడానికి ప్రామాణిక మూలం అధికారిక కేరళ రాష్ట్ర లాటరీల శాఖే.",
  },
  venue: {
    title: "5. కేరళ లాటరీ డ్రాలు ఎక్కడ జరుగుతాయి?",
    paragraphs: [
      "కేరళ లాటరీ డ్రాలు కేరళ రాష్ట్రంలో అధికారికంగా నిర్దేశించిన వేదికల్లో జరుగుతాయి. తిరువనంతపురం డ్రాలకు సాధారణ వేదిక; శాఖ ఉపయోగించే వేదికల్లో గోర్కీ భవన్ ఒకటి.",
      "ఒక ఛైర్మన్‌తో సహా కనీసం ముగ్గురు సభ్యులున్న న్యాయనిర్ణేతల ప్యానెల్ పర్యవేక్షణలో డ్రా జరుగుతుంది. డైరెక్టర్ లేదా అధీకృత అధికారి ప్రక్రియను నిర్వహించి పర్యవేక్షిస్తారు. సవరించిన నిబంధనల ప్రకారం డ్రా సమయాన్ని డైరెక్టర్ నిర్ణయించి ముందుగానే ప్రకటిస్తారు. నిర్దేశిత విధానాలు పాటించబడేలా ఈ ఏర్పాట్లు సహాయపడతాయి.",
    ],
  },
  postponed: {
    title: "6. కేరళ లాటరీ డ్రా తేదీలను మార్చవచ్చా లేదా వాయిదా వేయవచ్చా?",
    paragraphs: [
      "అవును. కొన్ని పరిస్థితుల్లో అధికారికంగా ప్రకటించిన లాటరీ డ్రాను వాయిదా వేయవచ్చు లేదా రద్దు చేయవచ్చు. ఊహించని పరిపాలనా సమస్యలు, నిర్వహణ ఇబ్బందులు, ఇతర అసాధారణ పరిస్థితులు నిర్ణీత తేదీని ప్రభావితం చేయవచ్చు.",
      "కేరళ పేపర్ లాటరీల నియంత్రణ నిబంధనలకు 2024 సవరణల ప్రకారం, డ్రాను వాయిదా వేసే అధికారం డైరెక్టర్‌కు ఉంది; ఆయన ప్రభుత్వానికి తెలియజేయాలి. అసాధారణ పరిస్థితుల్లో ప్రకటించిన లాటరీ పథకాన్ని లేదా డ్రాను ప్రభుత్వం కూడా రద్దు చేయవచ్చు. డ్రా వాయిదా పడినప్పుడు, సవరించిన తేదీని తగిన అధికారిక ప్రకటనల ద్వారా తెలియజేయాలి.",
    ],
    callout:
      "గతంలో ప్రచురించిన షెడ్యూళ్లపై మాత్రమే ఆధారపడవద్దు. ఒక నిర్దిష్ట డ్రాను ప్రస్తావించే ముందు ఎప్పుడూ తాజా అప్‌డేట్‌లు చూడండి.",
  },
  checkOnline: {
    title: "7. కేరళ లాటరీ డ్రా షెడ్యూళ్లను ఆన్‌లైన్‌లో ఎలా చూడాలి?",
    paragraphs: [
      "డిజిటల్ వేదికలు లాటరీ సమాచారాన్ని పొందడం సులభం చేశాయి. ముద్రిత ప్రకటనలపై మాత్రమే ఆధారపడకుండా, పాల్గొనేవారు ఇప్పుడు ఆన్‌లైన్ మూలాల ద్వారా డ్రా షెడ్యూళ్లు, ఫలితాల అప్‌డేట్‌లు చూడవచ్చు.",
      "అధికారిక కేరళ రాష్ట్ర లాటరీల శాఖ వెబ్‌సైట్ లాటరీ పథకాలు, నోటిఫికేషన్లు, ఫలితాల సమాచారాన్ని అందిస్తుంది. నిర్ణీత తేదీలు, సమయాలు, వేదికలతో సహా రాబోయే డ్రాల సమాచారాన్ని LOTIS (Lottery Information System) పోర్టల్ కూడా అందిస్తుంది.",
      "కేరళ లాటరీ షెడ్యూళ్లు, ఫలితాలపై సమాచార అప్‌డేట్‌లను కేరళ లాటరీ ఫలితం ఈరోజు కూడా ప్రచురిస్తుంది; రాబోయే డ్రాలు, ముఖ్య ప్రకటనలను అర్థం చేసుకోవడానికి ఇది పాఠకులకు సహాయపడుతుంది. అయితే, నిర్ణయాలు తీసుకునే ముందు ప్రచురించిన సమాచారాన్ని శాఖ అధికారిక నోటిఫికేషన్లతో ఎప్పుడూ సరిపోల్చాలి.",
    ],
  },
  lostTicket: {
    title: "8. మీ కేరళ లాటరీ టికెట్ పోతే ఏమవుతుంది?",
    paragraph:
      "కేరళ లాటరీ టికెట్ పోవడం, ముఖ్యంగా దానికి బహుమతి వచ్చి ఉంటే, ఇబ్బందులు తెస్తుంది. బహుమతి క్లెయిమ్ చేయడానికి సాధారణంగా అసలు టికెట్ తప్పనిసరి. అది లేకుండా యాజమాన్యాన్ని ధృవీకరించడం, బహుమతి క్లెయిమ్ ప్రక్రియను పూర్తి చేయడం కష్టమవుతుంది.",
    precautionsIntro: "లాటరీలో పాల్గొనేవారు పాటించాల్సిన కొన్ని జాగ్రత్తలు:",
    precautions: [
      "లాటరీ టికెట్లను సురక్షితమైన చోట ఉంచండి.",
      "టికెట్‌ను పాడుచేయడం లేదా మార్చడం చేయవద్దు.",
      "మీ సొంత రికార్డు కోసం లాటరీ పేరు, డ్రా నంబర్, టికెట్ వివరాలను రాసి పెట్టుకోండి.",
      "విజేత టికెట్‌ను తెలియని వ్యక్తులకు ఇవ్వవద్దు.",
      "శాఖ అధికారిక బహుమతి క్లెయిమ్ నిబంధనలను పాటించండి.",
    ],
    outro:
      "ఫోటో లేదా ఫోటోకాపీని అసలు టికెట్‌కు ప్రత్యామ్నాయంగా ఆటోమేటిక్‌గా అంగీకరించరని గుర్తుంచుకోండి. <lostGuide>మీ కేరళ లాటరీ టికెట్ పోతే ఏమవుతుంది</lostGuide> అనే వ్యాసంలో మరింత చదవండి.",
  },
  tax: {
    title: "9. కేరళ లాటరీ పన్ను: విజేతలు TDS, పన్ను మినహాయింపులను ఎందుకు అర్థం చేసుకోవాలి",
    paragraph:
      "బహుమతి క్లెయిమ్ చేసే ముందు లాటరీ విజేతలు తమ పన్ను బాధ్యతలను అర్థం చేసుకోవాలి. లాటరీ గెలుపులకు వర్తించే భారత ఆదాయపు పన్ను నిబంధనల ప్రకారం, వర్తించే పరిమితిని మించిన అర్హత గల గెలుపులపై సాధారణంగా 30% పన్ను మినహాయిస్తారు. గతంలోని సెక్షన్ 194B కింద వచ్చే గెలుపులకు ఒక్కో లావాదేవీకి ₹10,000 పరిమితి ఉండేది.",
    callout:
      "<b>ఉదాహరణ:</b> అర్హత గల లాటరీ విజేతకు ₹10 లక్షల బహుమతి వస్తే, వర్తించే అదనపు పన్ను భాగాలను లెక్కించక ముందు 30% ప్రాథమిక పన్ను మినహాయింపు ₹3 లక్షలు అవుతుంది.",
    pointsIntro: "విజేతలు అర్థం చేసుకోవాల్సిన అంశాలు:",
    points: [
      "బహుమతి డబ్బు చెల్లించే ముందే పన్ను మినహాయించవచ్చు.",
      "వర్తించే పన్ను నిబంధనలు సంబంధిత ఆర్థిక సంవత్సరం, లావాదేవీపై ఆధారపడి ఉంటాయి.",
      "విజేతలు తగిన పన్ను మినహాయింపు పత్రాలను పొందాలి.",
      "లాటరీ గెలుపులను ఆదాయపు పన్ను రిటర్న్‌లో సరిగ్గా చూపాలి.",
    ],
    outro:
      "పన్ను మినహాయింపులను అర్థం చేసుకోవడం వల్ల విజేతలు బహుమతి డబ్బును సరిగ్గా నిర్వహించుకోగలరు, ఊహించని ఆర్థిక సమస్యలను నివారించగలరు. <taxGuide>కేరళ లాటరీ పన్ను, TDS</taxGuide> పై మా పూర్తి గైడ్ చూడండి.",
  },
  minimumAge: {
    title: "10. కేరళ లాటరీ టికెట్ కొనడానికి కనీస వయస్సు ఎందుకు?",
    paragraphs: [
      "వయస్సు పరిమితులు, అర్హత షరతులు బాధ్యతాయుత లాటరీ భాగస్వామ్యంలో ముఖ్యమైన అంశాలు. లాటరీలో ఆర్థిక ప్రమాదం ఉంటుంది; యుక్తవయస్సు రాకముందే యువత జూదానికి సంబంధించిన కార్యకలాపాల్లో పాల్గొనకుండా ఈ పరిమితులు కాపాడతాయి.",
      "పాల్గొనేవారు వర్తించే కేరళ రాష్ట్ర లాటరీల నిబంధనలు, అధికారిక అర్హత షరతులను పాటించాలి; లాటరీ టికెట్ కొనడం బహుమతికి హామీ కాదని అర్థం చేసుకోవాలి. పెద్దలు బాధ్యతాయుతంగా పాల్గొనాలి, అనవసర ఖర్చు మానుకోవాలి, అత్యవసర గృహ ఖర్చుల కోసం దాచిన డబ్బును ఎప్పుడూ వాడకూడదు. తల్లిదండ్రులు, సంరక్షకులు కూడా కుటుంబంలోని చిన్నవారికి ఆర్థిక బాధ్యత, జూదం వల్ల కలిగే ప్రమాదాల గురించి అవగాహన కల్పించాలి. <ageGuide>కేరళ లాటరీ టికెట్ కొనడానికి కనీస వయస్సు</ageGuide> గురించి మరింత తెలుసుకోండి.",
    ],
  },
  followOfficial: {
    title: "11. అధికారిక కేరళ లాటరీ షెడ్యూల్‌ను అనుసరించడం ఎందుకు ముఖ్యం?",
    paragraphs: [
      "అధికారిక లాటరీ షెడ్యూల్‌ను అనుసరించడం గందరగోళం, తప్పుడు సమాచారాన్ని నివారిస్తుంది. వేర్వేరు లాటరీలకు వేర్వేరు డ్రా నంబర్లు, తేదీలు ఉంటాయి. సరైన షెడ్యూల్‌ను తనిఖీ చేస్తే విజేత నంబర్లను ధృవీకరించేటప్పుడు సరైన డ్రానే ప్రస్తావిస్తారు; పాత ప్రకటనలు లేదా అనధికార సమాచారం వల్ల వచ్చే అపార్థాలు నివారించబడతాయి.",
      "ఉదాహరణకు, కేరళ లాటరీ ఫలితం ఈరోజు కోసం వెతికే వ్యక్తి విజేత నంబర్లు చూసే ముందు లాటరీ పేరు, డ్రా నంబర్, తేదీని నిర్ధారించుకోవాలి. ఉపయోగకరమైన లాటరీ సమాచారం, విద్యా కంటెంట్‌ను పంచుకోవడం ద్వారా కేరళ లాటరీ ఫలితం ఈరోజు పాఠకులకు సహాయపడుతుంది, కానీ శాఖ అధికారిక ప్రకటనలనే ఎప్పుడూ తుది ప్రమాణంగా పరిగణించాలి.",
    ],
  },
  conclusion: {
    title: "ముగింపు",
    paragraphs: [
      "కేరళ లాటరీ డ్రా తేదీలు, షెడ్యూళ్లు కేరళ ప్రభుత్వం కింద ఒక క్రమబద్ధమైన పరిపాలనా ప్రక్రియ ద్వారా నిర్ణయించబడతాయి. డ్రా క్యాలెండర్ సిద్ధం చేసేటప్పుడు ఆమోదిత లాటరీ పథకాలు, నిర్వహణ ఏర్పాట్లు, టికెట్ పంపిణీ, ప్రజా సమాచారాన్ని శాఖ పరిగణిస్తుంది.",
      "ముందస్తు ప్రకటనలు లాటరీ ఏజెంట్లు, విక్రేతలు, పాల్గొనేవారు రాబోయే డ్రాల గురించి తెలుసుకోవడానికి సహాయపడతాయి. షెడ్యూళ్లు సాధారణంగా ముందుగానే ప్రణాళిక చేసినా, అసాధారణ పరిస్థితుల్లో వాయిదాలు లేదా రద్దులు జరగవచ్చు. బాధ్యతాయుత భాగస్వామ్యానికి టికెట్ భద్రత, పన్ను మినహాయింపులు, అర్హత షరతులను అర్థం చేసుకోవడం కూడా అంతే ముఖ్యం.",
      "మీరు రాబోయే డ్రా తేదీలు చూస్తున్నా లేదా <home>కేరళ లాటరీ ఫలితం ఈరోజు</home> కోసం వెతుకుతున్నా, ఎప్పుడూ ఖచ్చితమైన సమాచారంపై ఆధారపడండి, ముఖ్యమైన ప్రకటనలను అధికారిక ప్రభుత్వ మూలాల ద్వారా ధృవీకరించుకోండి.",
    ],
  },
};

const kn: DrawScheduleCopy = {
  lead: "ಭಾರತದ ಪ್ರಸಿದ್ಧ ಸರ್ಕಾರಿ ಲಾಟರಿ ವ್ಯವಸ್ಥೆಗಳಲ್ಲಿ ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ (Kerala State Lotteries) ಒಂದು. 1967ರಲ್ಲಿ ಸ್ಥಾಪಿತವಾದ ಈ ಇಲಾಖೆ, ಸರ್ಕಾರಿ ಆದಾಯ ಗಳಿಸಲು ಮತ್ತು ರಾಜ್ಯಾದ್ಯಂತ ಜನರಿಗೆ ಉದ್ಯೋಗಾವಕಾಶ ಸೃಷ್ಟಿಸಲು ನಿಯಂತ್ರಿತ ಲಾಟರಿ ವ್ಯವಸ್ಥೆಯನ್ನು ಪರಿಚಯಿಸಿತು. ಪ್ರತಿ ವರ್ಷ ಸಾವಿರಾರು ಜನರು ವಿವಿಧ ಲಾಟರಿ ಡ್ರಾಗಳಲ್ಲಿ ಭಾಗವಹಿಸುವುದರಿಂದ ಡ್ರಾ ದಿನಾಂಕಗಳು ಮತ್ತು ವೇಳಾಪಟ್ಟಿಗಳು ಟಿಕೆಟ್ ಖರೀದಿದಾರರಿಗೆ ಮುಖ್ಯ ಮಾಹಿತಿ.",
  intro: [
    "ಇತ್ತೀಚಿನ ವಿಜೇತ ಸಂಖ್ಯೆಗಳು, ಬಹುಮಾನ ವಿವರಗಳು ಮತ್ತು ಮುಂಬರುವ ಡ್ರಾ ಘೋಷಣೆಗಳಿಗಾಗಿ ಅನೇಕರು ನಿಯಮಿತವಾಗಿ <home>ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು</home> ಹುಡುಕುತ್ತಾರೆ. ಆದರೆ ಈ ಡ್ರಾ ದಿನಾಂಕಗಳನ್ನು ಹೇಗೆ ಆಯ್ಕೆ ಮಾಡಲಾಗುತ್ತದೆ, ವೇಳಾಪಟ್ಟಿ ಸಿದ್ಧಪಡಿಸುವ ಜವಾಬ್ದಾರಿ ಯಾರದು, ನಿಗದಿತ ಡ್ರಾ ಮುಂದೂಡಬೇಕಾದರೆ ಏನಾಗುತ್ತದೆ ಎಂಬುದು ಎಲ್ಲರಿಗೂ ತಿಳಿದಿಲ್ಲ.",
    "ಲಾಟರಿ ಡ್ರಾಗಳನ್ನು ಆಯೋಜಿಸುವಾಗ ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ಇಲಾಖೆ (Kerala State Lotteries Department) ಸ್ಥಾಪಿತ ನಿಯಮಗಳು ಮತ್ತು ಆಡಳಿತಾತ್ಮಕ ಕಾರ್ಯವಿಧಾನಗಳನ್ನು ಪಾಲಿಸುತ್ತದೆ. ಇವು ಲಾಟರಿ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಪಾರದರ್ಶಕತೆ, ಸ್ಥಿರತೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ವಿಶ್ವಾಸ ಕಾಪಾಡಲು ನೆರವಾಗುತ್ತವೆ. ಕೇರಳ ಲಾಟರಿ ಡ್ರಾ ದಿನಾಂಕಗಳು ಮತ್ತು ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಹೇಗೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ, ಅಧಿಕೃತ ಘೋಷಣೆಗಳ ಮಹತ್ವ ಮತ್ತು ಪ್ರತಿಯೊಬ್ಬ ಭಾಗವಹಿಸುವವರು ತಿಳಿಯಬೇಕಾದ ಇತರ ಮುಖ್ಯ ಮಾಹಿತಿಯನ್ನು ಈ ಲೇಖನದಲ್ಲಿ ನೋಡೋಣ.",
  ],
  whoDecides: {
    title: "1. ಕೇರಳ ಲಾಟರಿ ಡ್ರಾ ದಿನಾಂಕಗಳನ್ನು ಯಾರು ನಿರ್ಧರಿಸುತ್ತಾರೆ?",
    paragraphs: [
      "ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ಇಲಾಖೆ ಕೇರಳ ಸರ್ಕಾರದಡಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ರಾಜ್ಯದಲ್ಲಿ ಲಾಟರಿ ಚಟುವಟಿಕೆಗಳನ್ನು ಆಯೋಜಿಸುವ ಮತ್ತು ನಿರ್ವಹಿಸುವ ಜವಾಬ್ದಾರಿ ಹೊಂದಿದೆ. ಸರ್ಕಾರ ಲಾಟರಿ ಯೋಜನೆಗಳನ್ನು ರೂಪಿಸುತ್ತದೆ; ಪ್ರತಿ ಡ್ರಾ ನಡೆಸುವ ಆಡಳಿತಾತ್ಮಕ ವ್ಯವಸ್ಥೆಗಳನ್ನು ರಾಜ್ಯ ಲಾಟರಿ ನಿರ್ದೇಶಕರು (Director of State Lotteries) ಮತ್ತು ಇಲಾಖೆ ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ.",
      "ಅಧಿಸೂಚಿತ ಲಾಟರಿ ಯೋಜನೆ ಮತ್ತು ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ನಿಯಮಗಳ ಪ್ರಕಾರ ಡ್ರಾ ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತದೆ. ಡ್ರಾ ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ ಮತ್ತು ಬಹುಮಾನ ರಚನೆ ಸೇರಿದಂತೆ ಪ್ರಮುಖ ವಿವರಗಳನ್ನು ಮುಂಚಿತವಾಗಿ ಘೋಷಿಸಲಾಗುತ್ತದೆ.",
    ],
    callout:
      "ತಿದ್ದುಪಡಿಯಾದ <b>ಕೇರಳ ಪೇಪರ್ ಲಾಟರಿ (ನಿಯಂತ್ರಣ) ನಿಯಮಗಳು, 2005 (Kerala Paper Lotteries (Regulation) Rules, 2005)</b> ಡ್ರಾಗಳನ್ನು ನಡೆಸುವ ನಿಯಂತ್ರಣ ಚೌಕಟ್ಟನ್ನು ಒದಗಿಸುತ್ತವೆ. ಅಧಿಕೃತ ರಾಜ್ಯಪತ್ರದಲ್ಲಿ ಅಧಿಸೂಚಿಸಿದ ಯೋಜನೆಯಂತೆಯೇ ಡ್ರಾಗಳು ನಡೆಯಬೇಕು ಎಂದು 2024ರ ತಿದ್ದುಪಡಿಗಳು ಸ್ಪಷ್ಟಪಡಿಸುತ್ತವೆ.",
    outro: "ಟಿಕೆಟ್ ಖರೀದಿಸುವ ಮೊದಲು ಮುಂಬರುವ ಡ್ರಾಗಳ ಮಾಹಿತಿ ಭಾಗವಹಿಸುವವರಿಗೆ ಲಭ್ಯವಾಗುವುದನ್ನು ಈ ಪ್ರಕ್ರಿಯೆ ಖಚಿತಪಡಿಸುತ್ತದೆ.",
  },
  weekly: {
    title: "2. ಕೇರಳ ವಾರದ ಲಾಟರಿ ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಹೇಗೆ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತದೆ?",
    paragraph:
      "ವರ್ಷವಿಡೀ ಕೇರಳ ವಿವಿಧ ವಾರದ ಲಾಟರಿ ಡ್ರಾಗಳನ್ನು ನಡೆಸುತ್ತದೆ. ಪ್ರತಿ ಲಾಟರಿಗೂ ತನ್ನದೇ ಹೆಸರು, ಡ್ರಾ ಸಂಖ್ಯೆ ಮತ್ತು ನಿಗದಿತ ದಿನಾಂಕವಿದೆ. ಈ ಡ್ರಾಗಳನ್ನು ವ್ಯವಸ್ಥಿತವಾಗಿ ಆಯೋಜಿಸಲು ಇಲಾಖೆ ತನ್ನ ಕ್ಯಾಲೆಂಡರ್ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ; ವಿವಿಧ ವಾರದ ಲಾಟರಿಗಳನ್ನು ವಾರದ ಬೇರೆ ಬೇರೆ ದಿನಗಳಿಗೆ ಹಂಚಲಾಗುತ್ತದೆ.",
    seriesIntro: "ವಾರದ ಲಾಟರಿ ಸರಣಿಗಳು:",
    outro:
      "ಪ್ರತಿ ಲಾಟರಿಯೂ ಅಧಿಕೃತವಾಗಿ ಘೋಷಿತ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಅನುಸರಿಸುತ್ತದೆ. ಏಜೆಂಟರು, ಮಾರಾಟಗಾರರು ಮತ್ತು ಭಾಗವಹಿಸುವವರು ಸರಿಯಾದ ಡ್ರಾ ದಿನಾಂಕ ಗುರುತಿಸಲು ಇಲಾಖೆ ಸಂಬಂಧಿತ ವಿವರಗಳನ್ನು ಪ್ರಕಟಿಸುತ್ತದೆ. ಟಿಕೆಟ್ ಮುದ್ರಣ, ವಿತರಣೆ, ಮಾರಾಟ ಮತ್ತು ಆಡಳಿತಾತ್ಮಕ ವ್ಯವಸ್ಥೆಗಳನ್ನು ನಿರ್ವಹಿಸಲೂ ವೇಳಾಪಟ್ಟಿ ಇಲಾಖೆಗೆ ನೆರವಾಗುತ್ತದೆ. ಎಲ್ಲಾ ಸರಣಿಗಳನ್ನು ನಮ್ಮ <lotteries>ಕೇರಳ ಲಾಟರಿಗಳ ಪಟ್ಟಿಯಲ್ಲಿ</lotteries> ನೋಡಬಹುದು.",
  },
  factors: {
    title: "3. ಕೇರಳ ಲಾಟರಿ ಡ್ರಾ ದಿನಾಂಕಗಳ ಮೇಲೆ ಯಾವ ಅಂಶಗಳು ಪ್ರಭಾವ ಬೀರುತ್ತವೆ?",
    intro: "ಕೇರಳ ಲಾಟರಿ ವೇಳಾಪಟ್ಟಿಗಳ ಸಿದ್ಧತೆಯ ಮೇಲೆ ಹಲವು ಆಡಳಿತಾತ್ಮಕ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆಯ ಅಂಶಗಳು ಪ್ರಭಾವ ಬೀರುತ್ತವೆ.",
    items: [
      "<b>ಸರ್ಕಾರಿ ಅಧಿಸೂಚನೆಗಳು:</b> ಲಾಟರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಅವುಗಳ ಪ್ರಮುಖ ಷರತ್ತುಗಳನ್ನು ಸರ್ಕಾರ ಅಧಿಸೂಚಿಸುತ್ತದೆ. ಡ್ರಾ ದಿನಾಂಕಗಳು ಅನ್ವಯವಾಗುವ ಅನುಮೋದಿತ ಯೋಜನೆಯನ್ನು ಅನುಸರಿಸಬೇಕು.",
      "<b>ಆಡಳಿತಾತ್ಮಕ ಅನುಕೂಲ:</b> ಡ್ರಾ ನಡೆಸಲು ಬೇಕಾದ ಅಧಿಕಾರಿಗಳು, ತೀರ್ಪುಗಾರರು, ಸ್ಥಳಗಳು ಮತ್ತು ಇತರ ಸಂಪನ್ಮೂಲಗಳ ಲಭ್ಯತೆಯನ್ನು ಇಲಾಖೆ ಪರಿಗಣಿಸುತ್ತದೆ.",
      "<b>ಟಿಕೆಟ್ ವಿತರಣೆ:</b> ಅಧಿಕೃತ ಏಜೆಂಟರು ಮತ್ತು ಮಾರಾಟಗಾರರ ಮೂಲಕ ಟಿಕೆಟ್ ಮುದ್ರಿಸಿ ವಿತರಿಸಲು ಸಾಕಷ್ಟು ಸಮಯ ನೀಡಬೇಕು.",
      "<b>ಸಾರ್ವಜನಿಕ ಸಂವಹನ:</b> ಭಾಗವಹಿಸುವವರಿಗೆ ನಿಖರ ಮಾಹಿತಿ ಸಿಗುವಂತೆ ಡ್ರಾ ದಿನಾಂಕಗಳನ್ನು ಮುಂಚಿತವಾಗಿ ಘೋಷಿಸಬೇಕು.",
      "<b>ವಿಶೇಷ ಲಾಟರಿ ಕಾರ್ಯಕ್ರಮಗಳು:</b> ಬಂಪರ್ ಲಾಟರಿಗಳು ಮತ್ತು ಋತುಮಾನದ ವಿಶೇಷ ಡ್ರಾಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ವ್ಯವಸ್ಥೆಗಳು ಇರಬಹುದು.",
    ],
    outro: "ಈ ಅಂಶಗಳು ವರ್ಷವಿಡೀ ವ್ಯವಸ್ಥಿತ ಲಾಟರಿ ಕ್ಯಾಲೆಂಡರ್ ಕಾಪಾಡಲು ಇಲಾಖೆಗೆ ನೆರವಾಗುತ್ತವೆ.",
  },
  advance: {
    title: "4. ಕೇರಳ ಲಾಟರಿ ಡ್ರಾ ದಿನಾಂಕಗಳನ್ನು ಮುಂಚಿತವಾಗಿ ಏಕೆ ಘೋಷಿಸಲಾಗುತ್ತದೆ?",
    paragraph:
      "ಪಾರದರ್ಶಕತೆ ಕಾಪಾಡಲು ಮತ್ತು ಭಾಗವಹಿಸುವವರು ಯೋಜನೆ ರೂಪಿಸಲು ಮುಂಗಡ ಘೋಷಣೆಗಳು ಮುಖ್ಯ. ಇಲಾಖೆ ಡ್ರಾ ದಿನಾಂಕಗಳನ್ನು ಮುಂಚಿತವಾಗಿ ಪ್ರಕಟಿಸಿದಾಗ ಅಧಿಕೃತ ಏಜೆಂಟರು ಮತ್ತು ಮಾರಾಟಗಾರರು ಟಿಕೆಟ್ ವಿತರಣೆ ವ್ಯವಸ್ಥೆ ಮಾಡಬಹುದು. ಭಾಗವಹಿಸುವವರೂ ಸರಿಯಾದ ಲಾಟರಿಯನ್ನು ಗುರುತಿಸಿ ಬೇರೆ ಬೇರೆ ಡ್ರಾಗಳ ನಡುವಿನ ಗೊಂದಲ ತಪ್ಪಿಸಬಹುದು.",
    detailsIntro: "ಅಧಿಕೃತ ಘೋಷಣೆಗಳು ಸಾಮಾನ್ಯವಾಗಿ ನೀಡುವ ಅಗತ್ಯ ಮಾಹಿತಿ:",
    details: [
      "ಲಾಟರಿ ಹೆಸರು ಮತ್ತು ಡ್ರಾ ಸಂಖ್ಯೆ",
      "ನಿಗದಿತ ಡ್ರಾ ದಿನಾಂಕ",
      "ಡ್ರಾ ಸಮಯ",
      "ಡ್ರಾ ಸ್ಥಳ",
      "ಬಹುಮಾನ ರಚನೆ",
      "ಸಂಬಂಧಿತ ಇತರ ಲಾಟರಿ ಷರತ್ತುಗಳು",
    ],
    outro:
      "ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು ಹುಡುಕುವವರು ಡ್ರಾ ವಿವರಗಳನ್ನು ಯಾವಾಗಲೂ ಇಲಾಖೆಯ ಅಧಿಕೃತ ಘೋಷಣೆಗಳ ಮೂಲಕ ದೃಢಪಡಿಸಿಕೊಳ್ಳಬೇಕು. ಲಾಟರಿ ಅಪ್‌ಡೇಟ್‌ಗಳು, ಡ್ರಾ ವೇಳಾಪಟ್ಟಿಗಳು ಮತ್ತು ಫಲಿತಾಂಶ ಮಾಹಿತಿ ತಿಳಿಯಲು ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು ನಂತಹ ಡಿಜಿಟಲ್ ಮಾಹಿತಿ ವೇದಿಕೆಗಳೂ ನೆರವಾಗಬಹುದು. ಆದರೆ ಡ್ರಾ ದಿನಾಂಕಗಳು ಮತ್ತು ವಿಜೇತ ಸಂಖ್ಯೆಗಳನ್ನು ದೃಢಪಡಿಸುವ ಅಧಿಕೃತ ಮೂಲ ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ಇಲಾಖೆಯೇ.",
  },
  venue: {
    title: "5. ಕೇರಳ ಲಾಟರಿ ಡ್ರಾಗಳು ಎಲ್ಲಿ ನಡೆಯುತ್ತವೆ?",
    paragraphs: [
      "ಕೇರಳ ಲಾಟರಿ ಡ್ರಾಗಳು ಕೇರಳ ರಾಜ್ಯದೊಳಗೆ ಅಧಿಕೃತವಾಗಿ ಗೊತ್ತುಪಡಿಸಿದ ಸ್ಥಳಗಳಲ್ಲಿ ನಡೆಯುತ್ತವೆ. ತಿರುವನಂತಪುರಂ ಡ್ರಾಗಳ ನಿಯಮಿತ ಸ್ಥಳ; ಇಲಾಖೆ ಬಳಸುವ ಸ್ಥಳಗಳಲ್ಲಿ ಗೋರ್ಕಿ ಭವನವೂ ಒಂದು.",
      "ಒಬ್ಬ ಅಧ್ಯಕ್ಷರು ಸೇರಿದಂತೆ ಕನಿಷ್ಠ ಮೂವರು ಸದಸ್ಯರಿರುವ ತೀರ್ಪುಗಾರರ ಸಮಿತಿಯ ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿ ಡ್ರಾ ನಡೆಯುತ್ತದೆ. ನಿರ್ದೇಶಕರು ಅಥವಾ ಅಧಿಕೃತ ಅಧಿಕಾರಿ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಿರ್ವಹಿಸಿ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡುತ್ತಾರೆ. ತಿದ್ದುಪಡಿಯಾದ ನಿಯಮಗಳ ಪ್ರಕಾರ ಡ್ರಾ ಸಮಯವನ್ನು ನಿರ್ದೇಶಕರು ನಿರ್ಧರಿಸಿ ಮುಂಚಿತವಾಗಿ ಘೋಷಿಸುತ್ತಾರೆ. ನಿಗದಿತ ಕಾರ್ಯವಿಧಾನಗಳನ್ನು ಪಾಲಿಸಲಾಗುತ್ತಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಲು ಈ ವ್ಯವಸ್ಥೆಗಳು ನೆರವಾಗುತ್ತವೆ.",
    ],
  },
  postponed: {
    title: "6. ಕೇರಳ ಲಾಟರಿ ಡ್ರಾ ದಿನಾಂಕಗಳನ್ನು ಬದಲಿಸಬಹುದೇ ಅಥವಾ ಮುಂದೂಡಬಹುದೇ?",
    paragraphs: [
      "ಹೌದು. ಕೆಲವು ಸಂದರ್ಭಗಳಲ್ಲಿ ಅಧಿಕೃತವಾಗಿ ಘೋಷಿತ ಲಾಟರಿ ಡ್ರಾವನ್ನು ಮುಂದೂಡಬಹುದು ಅಥವಾ ರದ್ದುಗೊಳಿಸಬಹುದು. ಅನಿರೀಕ್ಷಿತ ಆಡಳಿತಾತ್ಮಕ ಸಮಸ್ಯೆಗಳು, ಕಾರ್ಯಾಚರಣೆಯ ತೊಂದರೆಗಳು ಮತ್ತು ಇತರ ಅಸಾಧಾರಣ ಸಂದರ್ಭಗಳು ನಿಗದಿತ ದಿನಾಂಕದ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಬಹುದು.",
      "ಕೇರಳ ಪೇಪರ್ ಲಾಟರಿ ನಿಯಂತ್ರಣ ನಿಯಮಗಳ 2024ರ ತಿದ್ದುಪಡಿಗಳ ಪ್ರಕಾರ ಡ್ರಾ ಮುಂದೂಡುವ ಅಧಿಕಾರ ನಿರ್ದೇಶಕರಿಗಿದೆ; ಅವರು ಸರ್ಕಾರಕ್ಕೆ ತಿಳಿಸಬೇಕು. ಅಸಾಧಾರಣ ಸಂದರ್ಭಗಳಲ್ಲಿ ಘೋಷಿತ ಲಾಟರಿ ಯೋಜನೆ ಅಥವಾ ಡ್ರಾವನ್ನು ಸರ್ಕಾರವೂ ರದ್ದುಗೊಳಿಸಬಹುದು. ಡ್ರಾ ಮುಂದೂಡಿದಾಗ ಪರಿಷ್ಕೃತ ದಿನಾಂಕವನ್ನು ಸೂಕ್ತ ಅಧಿಕೃತ ಘೋಷಣೆಗಳ ಮೂಲಕ ತಿಳಿಸಬೇಕು.",
    ],
    callout:
      "ಹಿಂದೆ ಪ್ರಕಟಿಸಿದ ವೇಳಾಪಟ್ಟಿಗಳನ್ನೇ ಸಂಪೂರ್ಣವಾಗಿ ಅವಲಂಬಿಸಬೇಡಿ. ನಿರ್ದಿಷ್ಟ ಡ್ರಾವನ್ನು ಉಲ್ಲೇಖಿಸುವ ಮೊದಲು ಯಾವಾಗಲೂ ಇತ್ತೀಚಿನ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
  },
  checkOnline: {
    title: "7. ಕೇರಳ ಲಾಟರಿ ಡ್ರಾ ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹೇಗೆ ನೋಡುವುದು?",
    paragraphs: [
      "ಡಿಜಿಟಲ್ ವೇದಿಕೆಗಳು ಲಾಟರಿ ಮಾಹಿತಿ ಪಡೆಯುವುದನ್ನು ಸುಲಭಗೊಳಿಸಿವೆ. ಮುದ್ರಿತ ಘೋಷಣೆಗಳನ್ನೇ ಸಂಪೂರ್ಣವಾಗಿ ಅವಲಂಬಿಸುವ ಬದಲು ಭಾಗವಹಿಸುವವರು ಈಗ ಆನ್‌ಲೈನ್ ಮೂಲಗಳ ಮೂಲಕ ಡ್ರಾ ವೇಳಾಪಟ್ಟಿಗಳು ಮತ್ತು ಫಲಿತಾಂಶ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ನೋಡಬಹುದು.",
      "ಅಧಿಕೃತ ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ಇಲಾಖೆ ವೆಬ್‌ಸೈಟ್ ಲಾಟರಿ ಯೋಜನೆಗಳು, ಅಧಿಸೂಚನೆಗಳು ಮತ್ತು ಫಲಿತಾಂಶಗಳ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ. ನಿಗದಿತ ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಸ್ಥಳ ಸೇರಿದಂತೆ ಮುಂಬರುವ ಡ್ರಾಗಳ ಮಾಹಿತಿಯನ್ನು LOTIS (Lottery Information System) ಪೋರ್ಟಲ್ ಕೂಡ ನೀಡುತ್ತದೆ.",
      "ಕೇರಳ ಲಾಟರಿ ವೇಳಾಪಟ್ಟಿಗಳು ಮತ್ತು ಫಲಿತಾಂಶಗಳ ಕುರಿತು ಮಾಹಿತಿಪೂರ್ಣ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು ಕೂಡ ಪ್ರಕಟಿಸುತ್ತದೆ; ಮುಂಬರುವ ಡ್ರಾಗಳು ಮತ್ತು ಪ್ರಮುಖ ಘೋಷಣೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಇದು ಓದುಗರಿಗೆ ನೆರವಾಗುತ್ತದೆ. ಆದರೆ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಪ್ರಕಟಿತ ಮಾಹಿತಿಯನ್ನು ಇಲಾಖೆಯ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಗಳೊಂದಿಗೆ ಯಾವಾಗಲೂ ಹೋಲಿಸಬೇಕು.",
    ],
  },
  lostTicket: {
    title: "8. ನಿಮ್ಮ ಕೇರಳ ಲಾಟರಿ ಟಿಕೆಟ್ ಕಳೆದುಹೋದರೆ ಏನಾಗುತ್ತದೆ?",
    paragraph:
      "ಕೇರಳ ಲಾಟರಿ ಟಿಕೆಟ್ ಕಳೆದುಹೋಗುವುದು, ವಿಶೇಷವಾಗಿ ಅದಕ್ಕೆ ಬಹುಮಾನ ಬಂದಿದ್ದರೆ, ತೊಂದರೆ ಉಂಟುಮಾಡುತ್ತದೆ. ಬಹುಮಾನ ಕ್ಲೈಮ್ ಮಾಡಲು ಸಾಮಾನ್ಯವಾಗಿ ಮೂಲ ಟಿಕೆಟ್ ಅತ್ಯಗತ್ಯ. ಅದಿಲ್ಲದೆ ಮಾಲೀಕತ್ವ ದೃಢಪಡಿಸುವುದು ಮತ್ತು ಬಹುಮಾನ ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆ ಪೂರ್ಣಗೊಳಿಸುವುದು ಕಷ್ಟವಾಗಬಹುದು.",
    precautionsIntro: "ಲಾಟರಿ ಭಾಗವಹಿಸುವವರು ಪಾಲಿಸಬೇಕಾದ ಕೆಲವು ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು:",
    precautions: [
      "ಲಾಟರಿ ಟಿಕೆಟ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.",
      "ಟಿಕೆಟ್‌ಗೆ ಹಾನಿ ಮಾಡುವುದು ಅಥವಾ ಬದಲಾಯಿಸುವುದನ್ನು ತಪ್ಪಿಸಿ.",
      "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ದಾಖಲೆಗಾಗಿ ಲಾಟರಿ ಹೆಸರು, ಡ್ರಾ ಸಂಖ್ಯೆ ಮತ್ತು ಟಿಕೆಟ್ ವಿವರಗಳನ್ನು ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ.",
      "ವಿಜೇತ ಟಿಕೆಟ್ ಅನ್ನು ಅಪರಿಚಿತರಿಗೆ ಒಪ್ಪಿಸಬೇಡಿ.",
      "ಇಲಾಖೆಯ ಅಧಿಕೃತ ಬಹುಮಾನ ಕ್ಲೈಮ್ ಷರತ್ತುಗಳನ್ನು ಪಾಲಿಸಿ.",
    ],
    outro:
      "ಫೋಟೋ ಅಥವಾ ಫೋಟೋಕಾಪಿಯನ್ನು ಮೂಲ ಟಿಕೆಟ್‌ಗೆ ಪರ್ಯಾಯವಾಗಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸ್ವೀಕರಿಸಲಾಗುವುದಿಲ್ಲ ಎಂಬುದನ್ನು ನೆನಪಿಡಿ. <lostGuide>ನಿಮ್ಮ ಕೇರಳ ಲಾಟರಿ ಟಿಕೆಟ್ ಕಳೆದುಹೋದರೆ ಏನಾಗುತ್ತದೆ</lostGuide> ಎಂಬ ಲೇಖನದಲ್ಲಿ ಇನ್ನಷ್ಟು ಓದಿ.",
  },
  tax: {
    title: "9. ಕೇರಳ ಲಾಟರಿ ತೆರಿಗೆ: ವಿಜೇತರು TDS ಮತ್ತು ತೆರಿಗೆ ಕಡಿತವನ್ನು ಏಕೆ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬೇಕು",
    paragraph:
      "ಬಹುಮಾನ ಕ್ಲೈಮ್ ಮಾಡುವ ಮೊದಲು ಲಾಟರಿ ವಿಜೇತರು ತಮ್ಮ ತೆರಿಗೆ ಜವಾಬ್ದಾರಿಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬೇಕು. ಲಾಟರಿ ಗೆಲುವುಗಳಿಗೆ ಅನ್ವಯವಾಗುವ ಭಾರತೀಯ ಆದಾಯ ತೆರಿಗೆ ನಿಬಂಧನೆಗಳ ಪ್ರಕಾರ, ಅನ್ವಯವಾಗುವ ಮಿತಿ ಮೀರಿದ ಅರ್ಹ ಗೆಲುವುಗಳ ಮೇಲೆ ಸಾಮಾನ್ಯವಾಗಿ 30% ತೆರಿಗೆ ಕಡಿತ ಮಾಡಲಾಗುತ್ತದೆ. ಹಿಂದಿನ ಸೆಕ್ಷನ್ 194B ಅಡಿಯ ಗೆಲುವುಗಳಿಗೆ ಒಂದು ವಹಿವಾಟಿಗೆ ₹10,000 ಮಿತಿ ಇತ್ತು.",
    callout:
      "<b>ಉದಾಹರಣೆ:</b> ಅರ್ಹ ಲಾಟರಿ ವಿಜೇತರಿಗೆ ₹10 ಲಕ್ಷ ಬಹುಮಾನ ಬಂದರೆ, ಅನ್ವಯವಾಗುವ ಹೆಚ್ಚುವರಿ ತೆರಿಗೆ ಅಂಶಗಳನ್ನು ಲೆಕ್ಕಿಸುವ ಮೊದಲು 30% ಮೂಲ ತೆರಿಗೆ ಕಡಿತ ₹3 ಲಕ್ಷ ಆಗುತ್ತದೆ.",
    pointsIntro: "ವಿಜೇತರು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬೇಕಾದ ಅಂಶಗಳು:",
    points: [
      "ಬಹುಮಾನದ ಹಣ ಪಾವತಿಸುವ ಮೊದಲೇ ತೆರಿಗೆ ಕಡಿತ ಮಾಡಬಹುದು.",
      "ಅನ್ವಯವಾಗುವ ತೆರಿಗೆ ನಿಯಮಗಳು ಸಂಬಂಧಿತ ಹಣಕಾಸು ವರ್ಷ ಮತ್ತು ವಹಿವಾಟನ್ನು ಅವಲಂಬಿಸಿವೆ.",
      "ವಿಜೇತರು ಸೂಕ್ತ ತೆರಿಗೆ ಕಡಿತ ದಾಖಲೆಗಳನ್ನು ಪಡೆಯಬೇಕು.",
      "ಲಾಟರಿ ಗೆಲುವುಗಳನ್ನು ಆದಾಯ ತೆರಿಗೆ ರಿಟರ್ನ್‌ನಲ್ಲಿ ಸರಿಯಾಗಿ ತೋರಿಸಬೇಕು.",
    ],
    outro:
      "ತೆರಿಗೆ ಕಡಿತಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದರಿಂದ ವಿಜೇತರು ಬಹುಮಾನದ ಹಣವನ್ನು ಸರಿಯಾಗಿ ನಿರ್ವಹಿಸಿ ಅನಿರೀಕ್ಷಿತ ಆರ್ಥಿಕ ತೊಂದರೆಗಳನ್ನು ತಪ್ಪಿಸಬಹುದು. <taxGuide>ಕೇರಳ ಲಾಟರಿ ತೆರಿಗೆ ಮತ್ತು TDS</taxGuide> ಕುರಿತ ನಮ್ಮ ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ.",
  },
  minimumAge: {
    title: "10. ಕೇರಳ ಲಾಟರಿ ಟಿಕೆಟ್ ಖರೀದಿಸಲು ಕನಿಷ್ಠ ವಯಸ್ಸು ಏಕೆ?",
    paragraphs: [
      "ವಯಸ್ಸಿನ ಮಿತಿಗಳು ಮತ್ತು ಅರ್ಹತಾ ಷರತ್ತುಗಳು ಜವಾಬ್ದಾರಿಯುತ ಲಾಟರಿ ಭಾಗವಹಿಸುವಿಕೆಯ ಪ್ರಮುಖ ಅಂಶಗಳು. ಲಾಟರಿಯಲ್ಲಿ ಆರ್ಥಿಕ ಅಪಾಯವಿದೆ; ಪ್ರಾಪ್ತ ವಯಸ್ಸಿಗೆ ಮುನ್ನ ಯುವಜನರು ಜೂಜಿಗೆ ಸಂಬಂಧಿಸಿದ ಚಟುವಟಿಕೆಗಳಲ್ಲಿ ಭಾಗವಹಿಸದಂತೆ ಈ ನಿರ್ಬಂಧಗಳು ರಕ್ಷಿಸುತ್ತವೆ.",
      "ಭಾಗವಹಿಸುವವರು ಅನ್ವಯವಾಗುವ ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ನಿಯಮಗಳು ಮತ್ತು ಅಧಿಕೃತ ಅರ್ಹತಾ ಷರತ್ತುಗಳನ್ನು ಪಾಲಿಸಬೇಕು; ಲಾಟರಿ ಟಿಕೆಟ್ ಖರೀದಿಸುವುದು ಬಹುಮಾನಕ್ಕೆ ಖಾತರಿಯಲ್ಲ ಎಂದು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬೇಕು. ವಯಸ್ಕರು ಜವಾಬ್ದಾರಿಯಿಂದ ಭಾಗವಹಿಸಿ, ಅನಗತ್ಯ ಖರ್ಚು ತಪ್ಪಿಸಿ, ಅಗತ್ಯ ಮನೆಖರ್ಚಿಗೆ ಮೀಸಲಿಟ್ಟ ಹಣವನ್ನು ಎಂದಿಗೂ ಬಳಸಬಾರದು. ಪೋಷಕರು ಮತ್ತು ರಕ್ಷಕರು ಕುಟುಂಬದ ಕಿರಿಯ ಸದಸ್ಯರಿಗೆ ಆರ್ಥಿಕ ಜವಾಬ್ದಾರಿ ಮತ್ತು ಜೂಜಿನ ಅಪಾಯಗಳ ಬಗ್ಗೆ ತಿಳಿಸಬೇಕು. <ageGuide>ಕೇರಳ ಲಾಟರಿ ಟಿಕೆಟ್ ಖರೀದಿಸಲು ಕನಿಷ್ಠ ವಯಸ್ಸು</ageGuide> ಕುರಿತು ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ.",
    ],
  },
  followOfficial: {
    title: "11. ಅಧಿಕೃತ ಕೇರಳ ಲಾಟರಿ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಅನುಸರಿಸುವುದು ಏಕೆ ಮುಖ್ಯ?",
    paragraphs: [
      "ಅಧಿಕೃತ ಲಾಟರಿ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಅನುಸರಿಸುವುದರಿಂದ ಗೊಂದಲ ಮತ್ತು ತಪ್ಪು ಮಾಹಿತಿಯನ್ನು ತಪ್ಪಿಸಬಹುದು. ಬೇರೆ ಬೇರೆ ಲಾಟರಿಗಳಿಗೆ ಬೇರೆ ಬೇರೆ ಡ್ರಾ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ದಿನಾಂಕಗಳಿವೆ. ಸರಿಯಾದ ವೇಳಾಪಟ್ಟಿ ಪರಿಶೀಲಿಸುವುದರಿಂದ ವಿಜೇತ ಸಂಖ್ಯೆಗಳನ್ನು ದೃಢಪಡಿಸುವಾಗ ಸರಿಯಾದ ಡ್ರಾವನ್ನೇ ಉಲ್ಲೇಖಿಸಲಾಗುತ್ತದೆ; ಹಳೆಯ ಘೋಷಣೆಗಳು ಅಥವಾ ಅನಧಿಕೃತ ಮಾಹಿತಿಯಿಂದಾಗುವ ತಪ್ಪು ತಿಳುವಳಿಕೆಗಳೂ ತಪ್ಪುತ್ತವೆ.",
      "ಉದಾಹರಣೆಗೆ, ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು ಹುಡುಕುವವರು ವಿಜೇತ ಸಂಖ್ಯೆಗಳನ್ನು ನೋಡುವ ಮೊದಲು ಲಾಟರಿ ಹೆಸರು, ಡ್ರಾ ಸಂಖ್ಯೆ ಮತ್ತು ದಿನಾಂಕವನ್ನು ದೃಢಪಡಿಸಿಕೊಳ್ಳಬೇಕು. ಉಪಯುಕ್ತ ಲಾಟರಿ ಮಾಹಿತಿ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ವಿಷಯ ಹಂಚಿಕೊಳ್ಳುವ ಮೂಲಕ ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು ಓದುಗರಿಗೆ ನೆರವಾಗುತ್ತದೆ, ಆದರೆ ಇಲಾಖೆಯ ಅಧಿಕೃತ ಘೋಷಣೆಗಳನ್ನೇ ಯಾವಾಗಲೂ ಅಂತಿಮ ಉಲ್ಲೇಖವಾಗಿ ಪರಿಗಣಿಸಬೇಕು.",
    ],
  },
  conclusion: {
    title: "ಸಮಾರೋಪ",
    paragraphs: [
      "ಕೇರಳ ಲಾಟರಿ ಡ್ರಾ ದಿನಾಂಕಗಳು ಮತ್ತು ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಕೇರಳ ಸರ್ಕಾರದಡಿಯ ವ್ಯವಸ್ಥಿತ ಆಡಳಿತಾತ್ಮಕ ಪ್ರಕ್ರಿಯೆಯ ಮೂಲಕ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ. ಡ್ರಾ ಕ್ಯಾಲೆಂಡರ್ ಸಿದ್ಧಪಡಿಸುವಾಗ ಇಲಾಖೆ ಅನುಮೋದಿತ ಲಾಟರಿ ಯೋಜನೆಗಳು, ಕಾರ್ಯಾಚರಣೆಯ ವ್ಯವಸ್ಥೆಗಳು, ಟಿಕೆಟ್ ವಿತರಣೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸಂವಹನವನ್ನು ಪರಿಗಣಿಸುತ್ತದೆ.",
      "ಮುಂಗಡ ಘೋಷಣೆಗಳು ಲಾಟರಿ ಏಜೆಂಟರು, ಮಾರಾಟಗಾರರು ಮತ್ತು ಭಾಗವಹಿಸುವವರಿಗೆ ಮುಂಬರುವ ಡ್ರಾಗಳ ಬಗ್ಗೆ ತಿಳಿದಿರಲು ನೆರವಾಗುತ್ತವೆ. ವೇಳಾಪಟ್ಟಿಗಳನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಮುಂಚಿತವಾಗಿ ಯೋಜಿಸಲಾಗುತ್ತದೆಯಾದರೂ, ಅಸಾಧಾರಣ ಸಂದರ್ಭಗಳಲ್ಲಿ ಮುಂದೂಡಿಕೆ ಅಥವಾ ರದ್ದತಿ ಆಗಬಹುದು. ಜವಾಬ್ದಾರಿಯುತ ಭಾಗವಹಿಸುವಿಕೆಗೆ ಟಿಕೆಟ್ ಸುರಕ್ಷತೆ, ತೆರಿಗೆ ಕಡಿತ ಮತ್ತು ಅರ್ಹತಾ ಷರತ್ತುಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದೂ ಅಷ್ಟೇ ಮುಖ್ಯ.",
      "ನೀವು ಮುಂಬರುವ ಡ್ರಾ ದಿನಾಂಕಗಳನ್ನು ನೋಡುತ್ತಿರಲಿ ಅಥವಾ <home>ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು</home> ಹುಡುಕುತ್ತಿರಲಿ, ಯಾವಾಗಲೂ ನಿಖರ ಮಾಹಿತಿಯನ್ನೇ ಅವಲಂಬಿಸಿ ಮತ್ತು ಪ್ರಮುಖ ಘೋಷಣೆಗಳನ್ನು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಮೂಲಗಳ ಮೂಲಕ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.",
    ],
  },
};

const bn: DrawScheduleCopy = {
  lead: "ভারতের সুপরিচিত সরকারি লটারি ব্যবস্থাগুলির একটি হলো কেরালা রাজ্য লটারি (Kerala State Lotteries)। 1967 সালে প্রতিষ্ঠিত এই বিভাগ সরকারি রাজস্ব আয় এবং রাজ্য জুড়ে মানুষের কর্মসংস্থানের সুযোগ তৈরির জন্য একটি নিয়ন্ত্রিত লটারি ব্যবস্থা চালু করে। প্রতি বছর হাজার হাজার মানুষ বিভিন্ন লটারি ড্রয়ে অংশ নেন, তাই ড্রয়ের তারিখ ও সূচি টিকিট ক্রেতাদের কাছে গুরুত্বপূর্ণ তথ্য।",
  intro: [
    "সর্বশেষ বিজয়ী নম্বর, পুরস্কারের বিবরণ ও আসন্ন ড্রয়ের ঘোষণার জন্য অনেকে নিয়মিত <home>কেরালা লটারি রেজাল্ট আজ</home> খোঁজেন। কিন্তু এই ড্রয়ের তারিখ কীভাবে বেছে নেওয়া হয়, সূচি তৈরির দায়িত্ব কার, এবং নির্ধারিত ড্র পিছিয়ে দিতে হলে কী হয়, তা সবাই জানেন না।",
    "লটারি ড্র আয়োজনের সময় কেরালা রাজ্য লটারি বিভাগ (Kerala State Lotteries Department) প্রতিষ্ঠিত নিয়ম ও প্রশাসনিক পদ্ধতি মেনে চলে। এই পদ্ধতিগুলি লটারি ব্যবস্থায় স্বচ্ছতা, ধারাবাহিকতা ও জনসাধারণের আস্থা বজায় রাখতে সাহায্য করে। এই প্রবন্ধে আমরা দেখব কেরালা লটারির ড্রয়ের তারিখ ও সূচি কীভাবে ঠিক হয়, সরকারি ঘোষণার গুরুত্ব কী, এবং প্রত্যেক লটারি অংশগ্রহণকারীর আর কী কী জানা দরকার।",
  ],
  whoDecides: {
    title: "1. কেরালা লটারির ড্রয়ের তারিখ কে ঠিক করে?",
    paragraphs: [
      "কেরালা রাজ্য লটারি বিভাগ কেরালা সরকারের অধীনে কাজ করে এবং রাজ্যে লটারি কার্যক্রম আয়োজন ও পরিচালনার দায়িত্বে রয়েছে। সরকার লটারি প্রকল্প তৈরি করে, আর প্রতিটি ড্র পরিচালনার প্রশাসনিক ব্যবস্থা দেখেন রাজ্য লটারি অধিকর্তা (Director of State Lotteries) ও বিভাগ।",
      "বিজ্ঞাপিত লটারি প্রকল্প ও সংশ্লিষ্ট সরকারি নিয়ম অনুযায়ী ড্রয়ের সূচি তৈরি হয়। ড্রয়ের তারিখ, সময়, স্থান ও পুরস্কার কাঠামোর মতো গুরুত্বপূর্ণ তথ্য আগেই ঘোষণা করা হয়।",
    ],
    callout:
      "সংশোধিত <b>কেরালা পেপার লটারি (নিয়ন্ত্রণ) বিধি, 2005 (Kerala Paper Lotteries (Regulation) Rules, 2005)</b> ড্র পরিচালনার নিয়ন্ত্রক কাঠামো দেয়। 2024 সালের সংশোধনীতে স্পষ্ট বলা হয়েছে যে ড্র অবশ্যই সরকারি গেজেটে বিজ্ঞাপিত প্রকল্প অনুযায়ী হতে হবে।",
    outro: "এই প্রক্রিয়া নিশ্চিত করে যে টিকিট কেনার আগেই অংশগ্রহণকারীরা আসন্ন ড্রয়ের তথ্য পান।",
  },
  weekly: {
    title: "2. কেরালার সাপ্তাহিক লটারির সূচি কীভাবে তৈরি হয়?",
    paragraph:
      "কেরালা সারা বছর বিভিন্ন সাপ্তাহিক লটারি ড্র আয়োজন করে। প্রতিটি লটারির নিজস্ব নাম, ড্র নম্বর ও নির্ধারিত তারিখ থাকে। এই ড্রগুলি সুশৃঙ্খলভাবে আয়োজনের জন্য বিভাগ তার ক্যালেন্ডার তৈরি করে, যেখানে বিভিন্ন সাপ্তাহিক লটারি সপ্তাহের বিভিন্ন দিনে ভাগ করা থাকে।",
    seriesIntro: "সাপ্তাহিক লটারি সিরিজগুলি হলো:",
    outro:
      "প্রতিটি লটারি তার সরকারিভাবে ঘোষিত সূচি মেনে চলে। এজেন্ট, বিক্রেতা ও অংশগ্রহণকারীরা যাতে সঠিক ড্রয়ের তারিখ চিনতে পারেন, সেজন্য বিভাগ সংশ্লিষ্ট তথ্য প্রকাশ করে। টিকিট ছাপা, বিতরণ, বিক্রি ও প্রশাসনিক ব্যবস্থা সামলাতেও সূচি বিভাগকে সাহায্য করে। সব সিরিজ দেখুন আমাদের <lotteries>কেরালা লটারি তালিকায়</lotteries>।",
  },
  factors: {
    title: "3. কেরালা লটারির ড্রয়ের তারিখে কোন বিষয়গুলি প্রভাব ফেলে?",
    intro: "কেরালা লটারির সূচি তৈরিতে বেশ কিছু প্রশাসনিক ও পরিচালনগত বিষয় প্রভাব ফেলে।",
    items: [
      "<b>সরকারি বিজ্ঞপ্তি:</b> লটারি প্রকল্প ও তার গুরুত্বপূর্ণ শর্ত সরকার বিজ্ঞাপিত করে। ড্রয়ের তারিখ প্রযোজ্য অনুমোদিত প্রকল্প অনুযায়ী হতে হবে।",
      "<b>প্রশাসনিক সুবিধা:</b> ড্র পরিচালনার জন্য প্রয়োজনীয় আধিকারিক, বিচারক, স্থান ও অন্যান্য সম্পদের প্রাপ্যতা বিভাগ বিবেচনা করে।",
      "<b>টিকিট বিতরণ:</b> অনুমোদিত এজেন্ট ও বিক্রেতাদের মাধ্যমে টিকিট ছাপা ও বিতরণের জন্য যথেষ্ট সময় দিতে হয়।",
      "<b>জনসংযোগ:</b> অংশগ্রহণকারীরা যাতে সঠিক তথ্য পান, সেজন্য ড্রয়ের তারিখ আগেই ঘোষণা করা উচিত।",
      "<b>বিশেষ লটারি অনুষ্ঠান:</b> বাম্পার লটারি ও মরসুমি বিশেষ ড্রয়ের আলাদা সূচি ও ব্যবস্থা থাকতে পারে।",
    ],
    outro: "এই বিষয়গুলি বিভাগকে সারা বছর একটি সুশৃঙ্খল লটারি ক্যালেন্ডার বজায় রাখতে সাহায্য করে।",
  },
  advance: {
    title: "4. কেরালা লটারির ড্রয়ের তারিখ কেন আগেই ঘোষণা করা হয়?",
    paragraph:
      "স্বচ্ছতা বজায় রাখতে এবং অংশগ্রহণকারীদের পরিকল্পনায় সাহায্য করতে আগাম ঘোষণা জরুরি। বিভাগ আগেই ড্রয়ের তারিখ প্রকাশ করলে অনুমোদিত এজেন্ট ও বিক্রেতারা টিকিট বিতরণের ব্যবস্থা করতে পারেন। অংশগ্রহণকারীরাও সঠিক লটারি চিনে বিভিন্ন ড্রয়ের মধ্যে বিভ্রান্তি এড়াতে পারেন।",
    detailsIntro: "সরকারি ঘোষণায় সাধারণত এই জরুরি তথ্যগুলি থাকে:",
    details: [
      "লটারির নাম ও ড্র নম্বর",
      "নির্ধারিত ড্রয়ের তারিখ",
      "ড্রয়ের সময়",
      "ড্রয়ের স্থান",
      "পুরস্কার কাঠামো",
      "লটারির অন্যান্য প্রাসঙ্গিক শর্ত",
    ],
    outro:
      "কেরালা লটারি রেজাল্ট আজ খোঁজার সময় ড্রয়ের বিবরণ সবসময় বিভাগের সরকারি ঘোষণা থেকে যাচাই করা উচিত। লটারির আপডেট, ড্রয়ের সূচি ও রেজাল্টের তথ্য জানতে কেরালা লটারি রেজাল্ট আজ-এর মতো ডিজিটাল তথ্য প্ল্যাটফর্মও সাহায্য করতে পারে। তবে ড্রয়ের তারিখ ও বিজয়ী নম্বর নিশ্চিত করার প্রামাণিক উৎস সরকারি কেরালা রাজ্য লটারি বিভাগই।",
  },
  venue: {
    title: "5. কেরালা লটারির ড্র কোথায় হয়?",
    paragraphs: [
      "কেরালা লটারির ড্র কেরালা রাজ্যের মধ্যে সরকারিভাবে নির্ধারিত স্থানে হয়। তিরুবনন্তপুরম ড্রয়ের নিয়মিত স্থান, এবং গোর্কি ভবন বিভাগের ব্যবহৃত স্থানগুলির একটি।",
      "একজন চেয়ারম্যানসহ অন্তত তিন সদস্যের বিচারক প্যানেলের তত্ত্বাবধানে ড্র হয়। অধিকর্তা বা কোনো অনুমোদিত আধিকারিক প্রক্রিয়াটি পরিচালনা ও তত্ত্বাবধান করেন। সংশোধিত বিধি অনুযায়ী ড্রয়ের সময় অধিকর্তা ঠিক করেন এবং আগেই ঘোষণা করেন। এই ব্যবস্থাগুলি নিশ্চিত করে যে প্রক্রিয়াটি নির্ধারিত পদ্ধতি মেনে চলে।",
    ],
  },
  postponed: {
    title: "6. কেরালা লটারির ড্রয়ের তারিখ কি বদলানো বা পিছিয়ে দেওয়া যায়?",
    paragraphs: [
      "হ্যাঁ। কিছু পরিস্থিতিতে সরকারিভাবে ঘোষিত লটারি ড্র পিছিয়ে দেওয়া বা বাতিল করা হতে পারে। অপ্রত্যাশিত প্রশাসনিক সমস্যা, পরিচালনগত অসুবিধা ও অন্যান্য ব্যতিক্রমী পরিস্থিতি নির্ধারিত তারিখে প্রভাব ফেলতে পারে।",
      "কেরালা পেপার লটারি নিয়ন্ত্রণ বিধির 2024 সালের সংশোধনী অনুযায়ী অধিকর্তা ড্র পিছিয়ে দিতে পারেন এবং তাঁকে সরকারকে জানাতে হয়। ব্যতিক্রমী পরিস্থিতিতে সরকারও ঘোষিত লটারি প্রকল্প বা ড্র বাতিল করতে পারে। ড্র পিছিয়ে গেলে নতুন তারিখ যথাযথ সরকারি ঘোষণার মাধ্যমে জানাতে হবে।",
    ],
    callout:
      "আগে প্রকাশিত সূচির উপর পুরোপুরি নির্ভর করবেন না। কোনো নির্দিষ্ট ড্রয়ের কথা বলার আগে সবসময় সর্বশেষ আপডেট দেখে নিন।",
  },
  checkOnline: {
    title: "7. কেরালা লটারির ড্রয়ের সূচি অনলাইনে কীভাবে দেখবেন?",
    paragraphs: [
      "ডিজিটাল প্ল্যাটফর্ম লটারির তথ্য পাওয়া সহজ করেছে। কেবল ছাপা ঘোষণার উপর নির্ভর না করে অংশগ্রহণকারীরা এখন অনলাইন উৎস থেকে ড্রয়ের সূচি ও রেজাল্টের আপডেট দেখতে পারেন।",
      "সরকারি কেরালা রাজ্য লটারি বিভাগের ওয়েবসাইটে লটারি প্রকল্প, বিজ্ঞপ্তি ও রেজাল্টের তথ্য পাওয়া যায়। LOTIS (Lottery Information System) পোর্টালও নির্ধারিত তারিখ, সময় ও স্থানসহ আসন্ন ড্রয়ের তথ্য দেয়।",
      "কেরালা লটারি রেজাল্ট আজও কেরালা লটারির সূচি ও রেজাল্ট নিয়ে তথ্যমূলক আপডেট প্রকাশ করে, যা পাঠকদের আসন্ন ড্র ও গুরুত্বপূর্ণ ঘোষণা বুঝতে সাহায্য করে। তবে সিদ্ধান্ত নেওয়ার আগে প্রকাশিত তথ্য সবসময় বিভাগের সরকারি বিজ্ঞপ্তির সঙ্গে মিলিয়ে দেখা উচিত।",
    ],
  },
  lostTicket: {
    title: "8. কেরালা লটারির টিকিট হারিয়ে গেলে কী হয়?",
    paragraph:
      "কেরালা লটারির টিকিট হারানো সমস্যা তৈরি করতে পারে, বিশেষ করে টিকিটে বিজয়ী নম্বর থাকলে। পুরস্কার দাবি করতে সাধারণত আসল টিকিট অপরিহার্য। এটি ছাড়া মালিকানা প্রমাণ ও পুরস্কার দাবির প্রক্রিয়া শেষ করা কঠিন হয়ে পড়ে।",
    precautionsIntro: "লটারি অংশগ্রহণকারীদের এই সতর্কতাগুলি মেনে চলা উচিত:",
    precautions: [
      "লটারির টিকিট নিরাপদ জায়গায় রাখুন।",
      "টিকিট নষ্ট করা বা তাতে পরিবর্তন করা এড়িয়ে চলুন।",
      "নিজের রেকর্ডের জন্য লটারির নাম, ড্র নম্বর ও টিকিটের বিবরণ লিখে রাখুন।",
      "বিজয়ী টিকিট অচেনা কারও হাতে দেবেন না।",
      "বিভাগের সরকারি পুরস্কার দাবির শর্ত মেনে চলুন।",
    ],
    outro:
      "মনে রাখবেন, ছবি বা ফটোকপি আসল টিকিটের বিকল্প হিসেবে আপনা-আপনি গৃহীত হয় না। আরও পড়ুন: <lostGuide>কেরালা লটারির টিকিট হারিয়ে গেলে কী হয়</lostGuide>।",
  },
  tax: {
    title: "9. কেরালা লটারি কর: বিজয়ীদের কেন TDS ও কর কর্তন বোঝা উচিত",
    paragraph:
      "পুরস্কার দাবি করার আগে লটারি বিজয়ীদের নিজের কর-দায়িত্ব বোঝা উচিত। লটারির জয়ে প্রযোজ্য ভারতীয় আয়কর বিধান অনুযায়ী, প্রযোজ্য সীমার বেশি যোগ্য জয়ে সাধারণত 30% কর কাটা হয়। আগের ধারা 194B-এর আওতায় থাকা জয়ের ক্ষেত্রে সীমা ছিল প্রতি লেনদেনে ₹10,000।",
    callout:
      "<b>উদাহরণ:</b> কোনো যোগ্য লটারি বিজয়ী ₹10 লাখ পুরস্কার পেলে, প্রযোজ্য অতিরিক্ত কর উপাদান ধরার আগে 30% হারে মূল কর কর্তন হবে ₹3 লাখ।",
    pointsIntro: "বিজয়ীদের যা বোঝা উচিত:",
    points: [
      "পুরস্কারের টাকা দেওয়ার আগেই কর কাটা হতে পারে।",
      "প্রযোজ্য কর নিয়ম সংশ্লিষ্ট আর্থিক বছর ও লেনদেনের উপর নির্ভর করে।",
      "বিজয়ীদের যথাযথ কর কর্তনের নথি সংগ্রহ করা উচিত।",
      "লটারির জয় আয়কর রিটার্নে সঠিকভাবে দেখাতে হবে।",
    ],
    outro:
      "কর কর্তন বুঝলে বিজয়ীরা পুরস্কারের টাকা ভালোভাবে সামলাতে এবং অপ্রত্যাশিত আর্থিক জটিলতা এড়াতে পারেন। দেখুন আমাদের সম্পূর্ণ গাইড: <taxGuide>কেরালা লটারি কর ও TDS</taxGuide>।",
  },
  minimumAge: {
    title: "10. কেরালা লটারি টিকিট কেনার ন্যূনতম বয়স কেন আছে?",
    paragraphs: [
      "বয়সসীমা ও যোগ্যতার শর্ত দায়িত্বশীল লটারি অংশগ্রহণের গুরুত্বপূর্ণ দিক। লটারিতে আর্থিক ঝুঁকি থাকে, আর এই বিধিনিষেধ অল্পবয়সীদের প্রাপ্তবয়স্ক হওয়ার আগে জুয়া-সংক্রান্ত কাজে অংশ নেওয়া থেকে রক্ষা করে।",
      "অংশগ্রহণকারীদের প্রযোজ্য কেরালা রাজ্য লটারি নিয়ম ও সরকারি যোগ্যতার শর্ত মানা উচিত, এবং বোঝা উচিত যে লটারি টিকিট কিনলে পুরস্কার জেতার নিশ্চয়তা নেই। প্রাপ্তবয়স্কদের দায়িত্বের সঙ্গে অংশ নেওয়া, অপ্রয়োজনীয় খরচ এড়ানো এবং সংসারের জরুরি খরচের টাকা কখনও ব্যবহার না করা উচিত। বাবা-মা ও অভিভাবকদেরও পরিবারের ছোটদের আর্থিক দায়িত্ব ও জুয়ার ঝুঁকি সম্পর্কে বোঝানো উচিত। আরও জানুন: <ageGuide>কেরালা লটারি টিকিট কেনার ন্যূনতম বয়স</ageGuide>।",
    ],
  },
  followOfficial: {
    title: "11. সরকারি কেরালা লটারি সূচি মেনে চলা কেন জরুরি?",
    paragraphs: [
      "সরকারি লটারি সূচি মেনে চললে বিভ্রান্তি ও ভুল তথ্য এড়ানো যায়। বিভিন্ন লটারির ড্র নম্বর ও তারিখ আলাদা। সঠিক সূচি দেখলে বিজয়ী নম্বর যাচাইয়ের সময় সঠিক ড্রয়ের কথাই বলা হয়, এবং পুরোনো ঘোষণা বা বেসরকারি তথ্য থেকে তৈরি ভুল বোঝাবুঝি এড়ানো যায়।",
      "উদাহরণস্বরূপ, কেরালা লটারি রেজাল্ট আজ খোঁজার সময় বিজয়ী নম্বর দেখার আগে লটারির নাম, ড্র নম্বর ও তারিখ যাচাই করা উচিত। কেরালা লটারি রেজাল্ট আজ দরকারি লটারি তথ্য ও শিক্ষামূলক কনটেন্ট শেয়ার করে পাঠকদের সাহায্য করে, তবে বিভাগের সরকারি ঘোষণাকেই সবসময় চূড়ান্ত সূত্র হিসেবে ধরা উচিত।",
    ],
  },
  conclusion: {
    title: "উপসংহার",
    paragraphs: [
      "কেরালা লটারির ড্রয়ের তারিখ ও সূচি কেরালা সরকারের অধীনে একটি সুশৃঙ্খল প্রশাসনিক প্রক্রিয়ায় ঠিক হয়। ড্রয়ের ক্যালেন্ডার তৈরির সময় বিভাগ অনুমোদিত লটারি প্রকল্প, পরিচালন ব্যবস্থা, টিকিট বিতরণ ও জনসংযোগ বিবেচনা করে।",
      "আগাম ঘোষণা লটারি এজেন্ট, বিক্রেতা ও অংশগ্রহণকারীদের আসন্ন ড্র সম্পর্কে অবগত রাখে। সূচি সাধারণত আগে থেকে পরিকল্পিত হলেও ব্যতিক্রমী পরিস্থিতিতে ড্র পিছিয়ে বা বাতিল হতে পারে। দায়িত্বশীল অংশগ্রহণের জন্য টিকিটের নিরাপত্তা, কর কর্তন ও যোগ্যতার শর্ত বোঝাও সমান জরুরি।",
      "আপনি আসন্ন ড্রয়ের তারিখ দেখুন বা <home>কেরালা লটারি রেজাল্ট আজ</home> খুঁজুন, সবসময় নির্ভুল তথ্যের উপর ভরসা করুন এবং গুরুত্বপূর্ণ ঘোষণা সরকারি উৎস থেকে যাচাই করুন।",
    ],
  },
};

export const DRAW_SCHEDULE_COPY: Record<Locale, DrawScheduleCopy> = { en, ml, ta, hi, te, kn, bn };
