import type { Locale } from "@/lib/i18n/config";

/**
 * Body text of the "how-to-claim-kerala-lottery-prize" guide (components/blog/ClaimPrizeGuideContent.tsx).
 * Rich tags: <b>…</b> bold, <home>…</home> link to the results home page.
 */
const en = {
  lead: "Winning a Kerala lottery can be an exciting experience, but knowing what to do after winning is just as important as checking your ticket. Whether you have won a small prize or a major amount, you need to follow the correct procedure to receive your prize safely. This guide explains how to claim Kerala lottery, what documents you may need, where to submit your winning ticket, and what you should know about the claim deadline.",
  intro:
    "Before starting the claim process, make sure your ticket details match the official draw results. If you regularly check <home>Kerala lottery results today</home>, always compare your ticket number with the official result information before taking further steps.",
  afterWinning: {
    title: "What to Do After Winning a Kerala Lottery",
    body: "The first step after discovering a winning ticket is to keep the original ticket safe. Avoid folding, damaging, writing unnecessary information on it, or exposing it to moisture. The physical ticket is important when making a claim.",
    checkTitle: "🔍 Check the following ticket details carefully:",
    checks: [
      "<b>Lottery name and draw number:</b> Ensure it matches today's draw notification.",
      "<b>Date of the draw:</b> Verify the exact printed date on the ticket front.",
      "<b>Ticket number:</b> Full alphabetical series and six-digit number.",
      "<b>Prize category:</b> 1st Prize, 2nd, 3rd, Consolation, etc.",
      "<b>Serial or series details:</b> Security code and barcode area.",
      "<b>Printed information on the ticket:</b> Unaltered official Government stamp.",
    ],
    verify:
      "You should also verify the winning number against the official result notification. If you found your number through Kerala lottery results today, verify it through an official source before assuming that the ticket has won.",
  },
  general: {
    title: "How to Claim Kerala Lottery",
    body: "Understanding how to claim Kerala lottery prizes depends on the value and category of the prize. Smaller prizes may have a simpler claim procedure, while larger prizes require additional verification and documentation.",
    steps: [
      { title: "Verify the winning ticket", desc: "Compare against official Gazette publication." },
      { title: "Keep the original ticket safely", desc: "Do not fold, staple, or smudge barcode/ink." },
      { title: "Prepare the required documents", desc: "PAN, Aadhaar/ID, bank passbook, photos." },
      { title: "Complete the necessary claim forms", desc: "Fill official Form VIII / claim receipt." },
      { title: "Submit to the appropriate authority", desc: "Agency, District Lottery Office, or Directorate." },
      { title: "Complete identity and ticket verification", desc: "Forensic and serial checks." },
      { title: "Wait for prize amount processing", desc: "Direct bank transfer after TDS deduction." },
    ],
    tip: "💡 Always follow the latest instructions issued by the Kerala State Lotteries authorities because claim procedures and requirements can change.",
  },
  process: {
    title: "Kerala Lottery Prize Claim Process",
    paragraphs: [
      "The kerala lottery prize claim process generally begins with confirming that the ticket is genuine and belongs to the person submitting the claim. The original winning ticket may need to be presented along with identification and other required documents.",
      "For higher-value prizes, additional verification may be required before the prize is released. Therefore, winners should avoid handing their original ticket to unknown individuals or unofficial agents.",
      "The kerala lottery prize claim process may also involve completing a claim application and providing bank-related information where required. Make sure that the name and other details on your documents are accurate and consistent.",
      "If you are unsure about any part of the kerala lottery prize claim process, contact the relevant official lottery office or authority rather than relying only on information from unofficial websites.",
    ],
  },
  documents: {
    title: "Kerala Lottery Claim Documents",
    body: "One of the most important parts of claiming a prize is preparing the correct kerala lottery claim documents. The exact documents can depend on the prize amount and current rules.",
    items: [
      { label: "Original Winning Ticket", desc: "Signed with your name and address on the reverse side." },
      { label: "Valid Identity Proof", desc: "Aadhaar Card, Voter ID, Passport, or Driving License." },
      { label: "PAN Card", desc: "Mandatory for tax deduction (TDS) under Section 194B." },
      { label: "Bank Account Details", desc: "Cancelled cheque or copy of front page of bank passbook." },
      { label: "Passport-Size Photographs", desc: "2 attested photographs (by Gazetted Officer or Notary)." },
      { label: "Completed Claim Form", desc: "Available at district lottery offices and online." },
    ],
    note: "Make sure your documents are clear and valid. Before submitting anything, check the latest official instructions because requirements can vary depending on the prize category.",
  },
  prizeMoney: {
    title: "How to Claim Kerala Lottery Prize Money",
    paragraphs: [
      "Many winners want to know how to claim Kerala lottery prize money without making mistakes. The most important thing is to follow the official procedure and submit your documents within the applicable period.",
      "For larger prizes, the winning ticket and supporting documents may undergo verification before payment is approved. The prize may then be transferred through the prescribed payment method (direct RTGS/NEFT to the winner's verified bank account).",
    ],
    warningTitle: "Security Warning",
    warning:
      "Do not share sensitive information such as bank details, OTPs, passwords, or copies of identity documents with unknown people claiming that they can process your prize. Lottery winners should deal only with authorized channels.",
  },
  where: {
    title: "Where to Claim Kerala Lottery Prize",
    body: "Knowing where to claim Kerala lottery prize is essential because different prize categories may have different submission procedures.",
    tableTitle: "Authorized Submission Centers by Prize Amount",
    tiers: [
      { amount: "Prizes up to ₹5,000", desc: "Any authorized Kerala Lottery retail agent or agency ticket stall across the state." },
      { amount: "Prizes from ₹5,001 up to ₹1,00,000", desc: "District Lottery Offices (DLO) or Sub-Treasuries across the 14 districts of Kerala." },
      {
        amount: "Prizes above ₹1,00,000 & Bumper 1st Prizes",
        desc: "Directorate of Kerala State Lotteries, Vikas Bhavan, Thiruvananthapuram, or submitted via authorized Nationalized/Scheduled Banks.",
      },
    ],
    note: "Before travelling to an office, check the current official instructions regarding claim location, office working hours, required documents, claim forms, verification requirements, and submission deadline.",
  },
  deadline: {
    title: "Kerala Lottery Prize Claim Deadline",
    body: "Winners should pay close attention to the kerala lottery prize claim deadline. A winning ticket should not simply be kept aside for an extended period after the draw.",
    limitTitle: "Official 30-Day Limit",
    limitText:
      "Winning tickets must normally be surrendered within <b>90 days</b> from the date of draw. (The limit was raised from 30 to 90 days by the 2024 amendment to the Kerala Paper Lotteries Rules; a late claim of ₹1 lakh or more within a further 60 days may still be paid at the Government's discretion.)",
    note: "Keep your winning ticket safely from the day of the draw and begin the claim process as soon as possible. Waiting until the last moment can create unnecessary problems if you need additional documents or verification.",
  },
  safely: {
    title: "How to Claim Kerala Lottery Safely",
    body: "When learning how to claim Kerala lottery, safety should be one of your priorities. Lottery winners can sometimes become targets for scams, fake agents, or people asking for advance payments.",
    rulesTitle: "Safety Rules to Follow:",
    rules: [
      '<b>Never pay an unknown person</b> to "release" your prize. Official TDS is automatically deducted.',
      "<b>Do not share OTPs</b> or online banking passwords with anyone.",
      "<b>Do not send your original ticket</b> to an unofficial person or courier service.",
      "<b>Verify lottery information</b> through official sources and Kerala Government Gazette.",
      "<b>Keep copies of important documents</b> submitted during the claim.",
      "<b>Ask the lottery authority</b> directly if you are uncertain about any requirement.",
    ],
  },
  verification: {
    title: "What Happens During Ticket Verification?",
    paragraphs: [
      "Ticket verification is an important part of the claim procedure. The lottery authority may check the ticket details against official draw records and verify whether the ticket is genuine.",
      "The ticket may be examined for details such as the lottery name, draw number, series, ticket number, and other printed information. Identity and supporting documents may also be checked.",
      "This is why winners should protect the original ticket and avoid making unnecessary changes to it.",
    ],
  },
  categories: {
    title: "How to Claim Kerala Lottery for Different Prize Categories",
    paragraphs: [
      "The process can vary according to the prize category. A small prize may have a simpler procedure than a major prize. Higher-value winnings generally involve additional documentation and verification.",
      "Regardless of the prize amount, winners should start by confirming their ticket and checking the applicable official instructions.",
      "If you are researching how to claim Kerala lottery, remember that information found on third-party websites may become outdated. Always verify important requirements, deadlines, and submission instructions with the responsible authority.",
    ],
  },
  checklist: {
    title: "Final Checklist Before Claiming Your Prize",
    body: "Before submitting your claim, make sure you have:",
    items: [
      "<b>Original winning ticket</b> with back signature and address",
      "<b>Valid identification documents</b> (Aadhaar / Voter ID / Passport)",
      "<b>PAN card</b> (copy for TDS records)",
      "<b>Required bank details</b> (IFSC & Account Number verification)",
      "<b>Completed claim form</b> (duly signed)",
      "<b>Supporting documents</b> requested by the authority",
      "<b>Verified the current claim deadline</b> (within 90 days)",
      "<b>Confirmed the correct claim location</b> for your prize amount",
    ],
    closing:
      "Knowing how to claim Kerala lottery correctly can make the process easier and help you avoid unnecessary delays. Most importantly, rely on official instructions when dealing with your winning ticket, documents, deadlines, and prize payment.",
    finalNote:
      "If you regularly check <home>Kerala lottery results today</home>, remember that finding a winning number is only the first step. After confirming the result, protect your ticket and follow the appropriate official claim procedure to receive your prize.",
  },
};

export type ClaimPrizeCopy = typeof en;

const ml: ClaimPrizeCopy = {
  lead: "കേരള ലോട്ടറി അടിക്കുന്നത് വലിയ സന്തോഷമാണ്. പക്ഷേ ടിക്കറ്റ് പരിശോധിക്കുന്നതുപോലെ തന്നെ പ്രധാനമാണ് സമ്മാനം കിട്ടിയ ശേഷം എന്തു ചെയ്യണമെന്ന് അറിയുന്നതും. ചെറിയ സമ്മാനമായാലും വലിയ തുകയായാലും, സമ്മാനം സുരക്ഷിതമായി ലഭിക്കാൻ ശരിയായ നടപടിക്രമം പാലിക്കണം. കേരള ലോട്ടറി സമ്മാനം എങ്ങനെ ക്ലെയിം ചെയ്യാം, ഏതൊക്കെ രേഖകൾ വേണം, വിജയിച്ച ടിക്കറ്റ് എവിടെ സമർപ്പിക്കണം, ക്ലെയിം സമയപരിധിയെക്കുറിച്ച് എന്തൊക്കെ അറിയണം എന്നിവ ഈ ഗൈഡ് വിശദീകരിക്കുന്നു.",
  intro:
    "ക്ലെയിം നടപടി തുടങ്ങുന്നതിനു മുമ്പ് നിങ്ങളുടെ ടിക്കറ്റ് വിവരങ്ങൾ ഔദ്യോഗിക നറുക്കെടുപ്പ് ഫലവുമായി ഒത്തുപോകുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. നിങ്ങൾ പതിവായി <home>കേരള ലോട്ടറി ഫലം ഇന്ന്</home> നോക്കുന്നയാളാണെങ്കിൽ, തുടർനടപടികൾക്കു മുമ്പ് ടിക്കറ്റ് നമ്പർ എപ്പോഴും ഔദ്യോഗിക ഫലവിവരവുമായി ഒത്തുനോക്കുക.",
  afterWinning: {
    title: "കേരള ലോട്ടറി അടിച്ചാൽ ആദ്യം എന്തു ചെയ്യണം",
    body: "വിജയിച്ച ടിക്കറ്റ് കണ്ടെത്തിയാൽ ആദ്യം ചെയ്യേണ്ടത് ഒറിജിനൽ ടിക്കറ്റ് സുരക്ഷിതമായി സൂക്ഷിക്കുകയാണ്. ടിക്കറ്റ് മടക്കുകയോ കേടുവരുത്തുകയോ അനാവശ്യമായി എന്തെങ്കിലും എഴുതുകയോ നനവ് തട്ടാൻ അനുവദിക്കുകയോ ചെയ്യരുത്. ക്ലെയിം ചെയ്യുമ്പോൾ ഈ ഒറിജിനൽ ടിക്കറ്റ് നിർണായകമാണ്.",
    checkTitle: "🔍 താഴെ പറയുന്ന ടിക്കറ്റ് വിവരങ്ങൾ ശ്രദ്ധയോടെ പരിശോധിക്കുക:",
    checks: [
      "<b>ലോട്ടറിയുടെ പേരും നറുക്കെടുപ്പ് നമ്പറും:</b> ഇന്നത്തെ നറുക്കെടുപ്പ് വിജ്ഞാപനവുമായി ഒത്തുപോകുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക.",
      "<b>നറുക്കെടുപ്പ് തീയതി:</b> ടിക്കറ്റിന്റെ മുൻവശത്ത് അച്ചടിച്ച തീയതി കൃത്യമായി പരിശോധിക്കുക.",
      "<b>ടിക്കറ്റ് നമ്പർ:</b> പൂർണ്ണ അക്ഷര സീരീസും ആറക്ക നമ്പറും.",
      "<b>സമ്മാന വിഭാഗം:</b> ഒന്നാം സമ്മാനം, രണ്ടാം, മൂന്നാം, സമാശ്വാസ സമ്മാനം തുടങ്ങിയവ.",
      "<b>സീരിയൽ അല്ലെങ്കിൽ സീരീസ് വിവരങ്ങൾ:</b> സുരക്ഷാ കോഡും ബാർകോഡ് ഭാഗവും.",
      "<b>ടിക്കറ്റിൽ അച്ചടിച്ച വിവരങ്ങൾ:</b> മാറ്റം വരുത്താത്ത ഔദ്യോഗിക സർക്കാർ മുദ്ര.",
    ],
    verify:
      "വിജയിച്ച നമ്പർ ഔദ്യോഗിക ഫല വിജ്ഞാപനവുമായും ഒത്തുനോക്കണം. കേരള ലോട്ടറി ഫലം ഇന്ന് വഴിയാണ് നിങ്ങളുടെ നമ്പർ കണ്ടതെങ്കിൽ, ടിക്കറ്റിന് സമ്മാനമുണ്ടെന്ന് ഉറപ്പിക്കുന്നതിനു മുമ്പ് ഒരു ഔദ്യോഗിക സ്രോതസ്സിലൂടെ അത് സ്ഥിരീകരിക്കുക.",
  },
  general: {
    title: "കേരള ലോട്ടറി സമ്മാനം എങ്ങനെ ക്ലെയിം ചെയ്യാം",
    body: "കേരള ലോട്ടറി സമ്മാനം ക്ലെയിം ചെയ്യുന്ന രീതി സമ്മാനത്തുകയെയും സമ്മാന വിഭാഗത്തെയും ആശ്രയിച്ചിരിക്കുന്നു. ചെറിയ സമ്മാനങ്ങൾക്ക് ലളിതമായ നടപടിക്രമമായിരിക്കും; വലിയ സമ്മാനങ്ങൾക്ക് കൂടുതൽ പരിശോധനയും രേഖകളും വേണം.",
    steps: [
      { title: "വിജയിച്ച ടിക്കറ്റ് സ്ഥിരീകരിക്കുക", desc: "ഔദ്യോഗിക ഗസറ്റ് പ്രസിദ്ധീകരണവുമായി ഒത്തുനോക്കുക." },
      { title: "ഒറിജിനൽ ടിക്കറ്റ് സുരക്ഷിതമായി സൂക്ഷിക്കുക", desc: "മടക്കുകയോ സ്റ്റേപ്പിൾ ചെയ്യുകയോ ബാർകോഡ്/മഷി മായ്ക്കുകയോ ചെയ്യരുത്." },
      { title: "ആവശ്യമായ രേഖകൾ തയ്യാറാക്കുക", desc: "PAN, ആധാർ/തിരിച്ചറിയൽ രേഖ, ബാങ്ക് പാസ്ബുക്ക്, ഫോട്ടോകൾ." },
      { title: "ആവശ്യമായ ക്ലെയിം ഫോമുകൾ പൂരിപ്പിക്കുക", desc: "ഔദ്യോഗിക Form VIII / ക്ലെയിം രസീത് പൂരിപ്പിക്കുക." },
      { title: "ബന്ധപ്പെട്ട അധികാരിക്ക് സമർപ്പിക്കുക", desc: "ഏജൻസി, ജില്ലാ ലോട്ടറി ഓഫീസ്, അല്ലെങ്കിൽ ഡയറക്ടറേറ്റ്." },
      { title: "തിരിച്ചറിയൽ, ടിക്കറ്റ് പരിശോധന പൂർത്തിയാക്കുക", desc: "ഫോറൻസിക്, സീരിയൽ പരിശോധനകൾ." },
      { title: "സമ്മാനത്തുകയുടെ നടപടികൾക്കായി കാത്തിരിക്കുക", desc: "TDS കിഴിച്ച ശേഷം നേരിട്ട് ബാങ്ക് അക്കൗണ്ടിലേക്ക്." },
    ],
    tip: "💡 ക്ലെയിം നടപടികളും നിബന്ധനകളും മാറാം. അതിനാൽ കേരള സംസ്ഥാന ഭാഗ്യക്കുറി വകുപ്പ് (Kerala State Lotteries) പുറപ്പെടുവിക്കുന്ന ഏറ്റവും പുതിയ നിർദ്ദേശങ്ങൾ എപ്പോഴും പാലിക്കുക.",
  },
  process: {
    title: "കേരള ലോട്ടറി സമ്മാന ക്ലെയിം നടപടിക്രമം",
    paragraphs: [
      "ടിക്കറ്റ് യഥാർത്ഥമാണെന്നും ക്ലെയിം സമർപ്പിക്കുന്ന വ്യക്തിയുടേതാണെന്നും ഉറപ്പാക്കുന്നതോടെയാണ് സാധാരണ കേരള ലോട്ടറി സമ്മാന ക്ലെയിം നടപടി തുടങ്ങുന്നത്. തിരിച്ചറിയൽ രേഖയും മറ്റ് ആവശ്യമായ രേഖകളും സഹിതം ഒറിജിനൽ വിജയ ടിക്കറ്റ് ഹാജരാക്കേണ്ടി വരാം.",
      "ഉയർന്ന തുകയുള്ള സമ്മാനങ്ങൾക്ക്, തുക അനുവദിക്കുന്നതിനു മുമ്പ് കൂടുതൽ പരിശോധന വേണ്ടിവരാം. അതിനാൽ ഒറിജിനൽ ടിക്കറ്റ് അപരിചിതർക്കോ അനൗദ്യോഗിക ഏജന്റുമാർക്കോ കൈമാറരുത്.",
      "ആവശ്യമെങ്കിൽ ക്ലെയിം അപേക്ഷ പൂരിപ്പിക്കലും ബാങ്ക് വിവരങ്ങൾ നൽകലും ഈ നടപടിയുടെ ഭാഗമാകാം. നിങ്ങളുടെ രേഖകളിലെ പേരും മറ്റ് വിവരങ്ങളും കൃത്യവും പരസ്പരം ഒത്തുപോകുന്നതുമാണെന്ന് ഉറപ്പാക്കുക.",
      "ക്ലെയിം നടപടിയുടെ ഏതെങ്കിലും ഭാഗത്തെക്കുറിച്ച് സംശയമുണ്ടെങ്കിൽ, അനൗദ്യോഗിക വെബ്സൈറ്റുകളിലെ വിവരങ്ങളെ മാത്രം ആശ്രയിക്കാതെ ബന്ധപ്പെട്ട ഔദ്യോഗിക ലോട്ടറി ഓഫീസുമായോ അധികാരിയുമായോ ബന്ധപ്പെടുക.",
    ],
  },
  documents: {
    title: "കേരള ലോട്ടറി ക്ലെയിമിന് വേണ്ട രേഖകൾ",
    body: "സമ്മാനം ക്ലെയിം ചെയ്യുന്നതിലെ ഏറ്റവും പ്രധാന ഭാഗങ്ങളിലൊന്ന് ശരിയായ ക്ലെയിം രേഖകൾ തയ്യാറാക്കുകയാണ്. കൃത്യമായ രേഖകൾ സമ്മാനത്തുകയെയും നിലവിലെ ചട്ടങ്ങളെയും ആശ്രയിച്ചിരിക്കും.",
    items: [
      { label: "ഒറിജിനൽ വിജയ ടിക്കറ്റ്", desc: "പിൻവശത്ത് നിങ്ങളുടെ പേരും വിലാസവും എഴുതി ഒപ്പിട്ടത്." },
      { label: "സാധുവായ തിരിച്ചറിയൽ രേഖ", desc: "ആധാർ കാർഡ്, വോട്ടർ ഐഡി, പാസ്പോർട്ട്, അല്ലെങ്കിൽ ഡ്രൈവിംഗ് ലൈസൻസ്." },
      { label: "PAN കാർഡ്", desc: "Section 194B പ്രകാരമുള്ള നികുതി കിഴിവിന് (TDS) നിർബന്ധം." },
      { label: "ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങൾ", desc: "റദ്ദാക്കിയ ചെക്ക് അല്ലെങ്കിൽ ബാങ്ക് പാസ്ബുക്കിന്റെ മുൻപേജിന്റെ പകർപ്പ്." },
      { label: "പാസ്പോർട്ട് സൈസ് ഫോട്ടോകൾ", desc: "സാക്ഷ്യപ്പെടുത്തിയ 2 ഫോട്ടോകൾ (ഗസറ്റഡ് ഓഫീസറോ നോട്ടറിയോ)." },
      { label: "പൂരിപ്പിച്ച ക്ലെയിം ഫോം", desc: "ജില്ലാ ലോട്ടറി ഓഫീസുകളിലും ഓൺലൈനിലും ലഭ്യമാണ്." },
    ],
    note: "നിങ്ങളുടെ രേഖകൾ വ്യക്തവും സാധുവുമാണെന്ന് ഉറപ്പാക്കുക. സമ്മാന വിഭാഗമനുസരിച്ച് നിബന്ധനകൾ മാറാമെന്നതിനാൽ, എന്തെങ്കിലും സമർപ്പിക്കുന്നതിനു മുമ്പ് ഏറ്റവും പുതിയ ഔദ്യോഗിക നിർദ്ദേശങ്ങൾ പരിശോധിക്കുക.",
  },
  prizeMoney: {
    title: "കേരള ലോട്ടറി സമ്മാനത്തുക എങ്ങനെ ക്ലെയിം ചെയ്യാം",
    paragraphs: [
      "തെറ്റുകളില്ലാതെ സമ്മാനത്തുക എങ്ങനെ ക്ലെയിം ചെയ്യാമെന്ന് പല വിജയികളും അറിയാൻ ആഗ്രഹിക്കുന്നു. ഔദ്യോഗിക നടപടിക്രമം പാലിക്കുകയും നിശ്ചിത കാലയളവിനുള്ളിൽ രേഖകൾ സമർപ്പിക്കുകയും ചെയ്യുക എന്നതാണ് ഏറ്റവും പ്രധാനം.",
      "വലിയ സമ്മാനങ്ങൾക്ക്, പണം അനുവദിക്കുന്നതിനു മുമ്പ് വിജയ ടിക്കറ്റും അനുബന്ധ രേഖകളും പരിശോധിച്ചേക്കാം. തുടർന്ന് നിശ്ചിത രീതിയിൽ (വിജയിയുടെ പരിശോധിച്ച ബാങ്ക് അക്കൗണ്ടിലേക്ക് നേരിട്ട് RTGS/NEFT വഴി) സമ്മാനത്തുക കൈമാറും.",
    ],
    warningTitle: "സുരക്ഷാ മുന്നറിയിപ്പ്",
    warning:
      "നിങ്ങളുടെ സമ്മാനം ശരിയാക്കിത്തരാമെന്ന് അവകാശപ്പെടുന്ന അപരിചിതരുമായി ബാങ്ക് വിവരങ്ങൾ, OTP, പാസ്വേഡുകൾ, തിരിച്ചറിയൽ രേഖകളുടെ പകർപ്പുകൾ തുടങ്ങിയ സ്വകാര്യ വിവരങ്ങൾ പങ്കിടരുത്. ലോട്ടറി വിജയികൾ അംഗീകൃത വഴികളിലൂടെ മാത്രം ഇടപെടുക.",
  },
  where: {
    title: "കേരള ലോട്ടറി സമ്മാനം എവിടെ ക്ലെയിം ചെയ്യാം",
    body: "ഓരോ സമ്മാന വിഭാഗത്തിനും സമർപ്പിക്കൽ രീതി വ്യത്യസ്തമാകാം. അതിനാൽ സമ്മാനം എവിടെ ക്ലെയിം ചെയ്യണമെന്ന് അറിയേണ്ടത് അത്യാവശ്യമാണ്.",
    tableTitle: "സമ്മാനത്തുക അനുസരിച്ചുള്ള അംഗീകൃത സമർപ്പണ കേന്ദ്രങ്ങൾ",
    tiers: [
      { amount: "₹5,000 വരെയുള്ള സമ്മാനങ്ങൾ", desc: "സംസ്ഥാനത്തെ ഏതെങ്കിലും അംഗീകൃത കേരള ലോട്ടറി റീട്ടെയിൽ ഏജന്റ് അല്ലെങ്കിൽ ഏജൻസി ടിക്കറ്റ് സ്റ്റാൾ." },
      { amount: "₹5,001 മുതൽ ₹1,00,000 വരെയുള്ള സമ്മാനങ്ങൾ", desc: "കേരളത്തിലെ 14 ജില്ലകളിലെയും ജില്ലാ ലോട്ടറി ഓഫീസുകൾ (DLO) അല്ലെങ്കിൽ സബ് ട്രഷറികൾ." },
      {
        amount: "₹1,00,000-ൽ കൂടുതലുള്ള സമ്മാനങ്ങളും ബംപർ ഒന്നാം സമ്മാനങ്ങളും",
        desc: "തിരുവനന്തപുരം വികാസ് ഭവനിലെ കേരള സംസ്ഥാന ഭാഗ്യക്കുറി ഡയറക്ടറേറ്റ് (Directorate of Kerala State Lotteries), അല്ലെങ്കിൽ അംഗീകൃത ദേശസാൽകൃത/ഷെഡ്യൂൾഡ് ബാങ്കുകൾ വഴി.",
      },
    ],
    note: "ഓഫീസിലേക്ക് പോകുന്നതിനു മുമ്പ്, ക്ലെയിം ചെയ്യേണ്ട സ്ഥലം, ഓഫീസ് പ്രവർത്തന സമയം, ആവശ്യമായ രേഖകൾ, ക്ലെയിം ഫോമുകൾ, പരിശോധനാ നിബന്ധനകൾ, സമർപ്പിക്കേണ്ട അവസാന തീയതി എന്നിവയെക്കുറിച്ചുള്ള നിലവിലെ ഔദ്യോഗിക നിർദ്ദേശങ്ങൾ പരിശോധിക്കുക.",
  },
  deadline: {
    title: "കേരള ലോട്ടറി സമ്മാന ക്ലെയിം സമയപരിധി",
    body: "സമ്മാനം ക്ലെയിം ചെയ്യാനുള്ള സമയപരിധി വിജയികൾ പ്രത്യേകം ശ്രദ്ധിക്കണം. നറുക്കെടുപ്പിനു ശേഷം വിജയ ടിക്കറ്റ് ദീർഘകാലം മാറ്റിവയ്ക്കരുത്.",
    limitTitle: "ഔദ്യോഗിക സമയപരിധി: 90 ദിവസം",
    limitText:
      "വിജയ ടിക്കറ്റുകൾ സാധാരണയായി നറുക്കെടുപ്പ് തീയതി മുതൽ <b>90 ദിവസത്തിനുള്ളിൽ</b> സമർപ്പിക്കണം. (കേരള പേപ്പർ ലോട്ടറി ചട്ടങ്ങളുടെ (Kerala Paper Lotteries Rules) 2024-ലെ ഭേദഗതിയിലൂടെ ഈ പരിധി 30-ൽ നിന്ന് 90 ദിവസമായി ഉയർത്തി; ₹1 ലക്ഷമോ അതിൽ കൂടുതലോ ഉള്ള സമ്മാനത്തിന് തുടർന്നുള്ള 60 ദിവസത്തിനുള്ളിൽ വൈകി നൽകുന്ന ക്ലെയിം സർക്കാരിന്റെ വിവേചനാധികാരപ്രകാരം ഇപ്പോഴും അനുവദിച്ചേക്കാം.)",
    note: "നറുക്കെടുപ്പ് ദിവസം മുതൽ വിജയ ടിക്കറ്റ് സുരക്ഷിതമായി സൂക്ഷിച്ച് എത്രയും വേഗം ക്ലെയിം നടപടി തുടങ്ങുക. അധിക രേഖകളോ പരിശോധനയോ വേണ്ടിവന്നാൽ, അവസാന നിമിഷം വരെ കാത്തിരിക്കുന്നത് അനാവശ്യ പ്രശ്നങ്ങൾ ഉണ്ടാക്കും.",
  },
  safely: {
    title: "കേരള ലോട്ടറി സമ്മാനം സുരക്ഷിതമായി എങ്ങനെ ക്ലെയിം ചെയ്യാം",
    body: "സമ്മാനം ക്ലെയിം ചെയ്യുമ്പോൾ സുരക്ഷയ്ക്ക് മുൻഗണന നൽകണം. ലോട്ടറി വിജയികൾ ചിലപ്പോൾ തട്ടിപ്പുകാരുടെയും വ്യാജ ഏജന്റുമാരുടെയും മുൻകൂർ പണം ആവശ്യപ്പെടുന്നവരുടെയും ലക്ഷ്യമാകാറുണ്ട്.",
    rulesTitle: "പാലിക്കേണ്ട സുരക്ഷാ നിയമങ്ങൾ:",
    rules: [
      'സമ്മാനം "റിലീസ് ചെയ്യാൻ" <b>ഒരിക്കലും അപരിചിതർക്ക് പണം നൽകരുത്</b>. ഔദ്യോഗിക TDS സ്വയമേവ കിഴിക്കപ്പെടും.',
      "<b>OTP-കളോ</b> ഓൺലൈൻ ബാങ്കിംഗ് പാസ്വേഡുകളോ <b>ആരുമായും പങ്കിടരുത്</b>.",
      "<b>ഒറിജിനൽ ടിക്കറ്റ്</b> അനൗദ്യോഗിക വ്യക്തികൾക്കോ കൊറിയർ സേവനത്തിലൂടെയോ <b>അയക്കരുത്</b>.",
      "ഔദ്യോഗിക സ്രോതസ്സുകളിലൂടെയും കേരള സർക്കാർ ഗസറ്റിലൂടെയും <b>ലോട്ടറി വിവരങ്ങൾ സ്ഥിരീകരിക്കുക</b>.",
      "ക്ലെയിം സമയത്ത് സമർപ്പിച്ച <b>പ്രധാന രേഖകളുടെ പകർപ്പുകൾ സൂക്ഷിക്കുക</b>.",
      "ഏതെങ്കിലും നിബന്ധനയെക്കുറിച്ച് സംശയമുണ്ടെങ്കിൽ <b>ലോട്ടറി അധികാരികളോട് നേരിട്ട് ചോദിക്കുക</b>.",
    ],
  },
  verification: {
    title: "ടിക്കറ്റ് പരിശോധനയിൽ എന്താണ് നടക്കുന്നത്?",
    paragraphs: [
      "ക്ലെയിം നടപടിയുടെ പ്രധാന ഭാഗമാണ് ടിക്കറ്റ് പരിശോധന. ലോട്ടറി അധികാരികൾ ടിക്കറ്റ് വിവരങ്ങൾ ഔദ്യോഗിക നറുക്കെടുപ്പ് രേഖകളുമായി ഒത്തുനോക്കുകയും ടിക്കറ്റ് യഥാർത്ഥമാണോ എന്ന് പരിശോധിക്കുകയും ചെയ്തേക്കാം.",
      "ലോട്ടറിയുടെ പേര്, നറുക്കെടുപ്പ് നമ്പർ, സീരീസ്, ടിക്കറ്റ് നമ്പർ, മറ്റ് അച്ചടിച്ച വിവരങ്ങൾ എന്നിവ പരിശോധിച്ചേക്കാം. തിരിച്ചറിയൽ രേഖകളും അനുബന്ധ രേഖകളും പരിശോധിച്ചേക്കാം.",
      "അതുകൊണ്ടാണ് വിജയികൾ ഒറിജിനൽ ടിക്കറ്റ് സംരക്ഷിക്കുകയും അതിൽ അനാവശ്യ മാറ്റങ്ങൾ വരുത്താതിരിക്കുകയും ചെയ്യേണ്ടത്.",
    ],
  },
  categories: {
    title: "വിവിധ സമ്മാന വിഭാഗങ്ങൾക്ക് എങ്ങനെ ക്ലെയിം ചെയ്യാം",
    paragraphs: [
      "സമ്മാന വിഭാഗമനുസരിച്ച് നടപടിക്രമം വ്യത്യാസപ്പെടാം. വലിയ സമ്മാനത്തേക്കാൾ ലളിതമായിരിക്കും ചെറിയ സമ്മാനത്തിന്റെ നടപടി. ഉയർന്ന തുകയുള്ള സമ്മാനങ്ങൾക്ക് സാധാരണയായി കൂടുതൽ രേഖകളും പരിശോധനയും വേണം.",
      "സമ്മാനത്തുക എത്രയായാലും, ആദ്യം ടിക്കറ്റ് സ്ഥിരീകരിക്കുകയും ബാധകമായ ഔദ്യോഗിക നിർദ്ദേശങ്ങൾ പരിശോധിക്കുകയും ചെയ്യുക.",
      "മറ്റ് വെബ്സൈറ്റുകളിലെ വിവരങ്ങൾ കാലഹരണപ്പെട്ടേക്കാം എന്ന് ഓർക്കുക. പ്രധാന നിബന്ധനകൾ, സമയപരിധികൾ, സമർപ്പണ നിർദ്ദേശങ്ങൾ എന്നിവ എപ്പോഴും ബന്ധപ്പെട്ട അധികാരിയുമായി സ്ഥിരീകരിക്കുക.",
    ],
  },
  checklist: {
    title: "സമ്മാനം ക്ലെയിം ചെയ്യുന്നതിനു മുമ്പുള്ള അവസാന ചെക്ക്‌ലിസ്റ്റ്",
    body: "ക്ലെയിം സമർപ്പിക്കുന്നതിനു മുമ്പ് ഇവയെല്ലാം ഉണ്ടെന്ന് ഉറപ്പാക്കുക:",
    items: [
      "പിൻവശത്ത് ഒപ്പും വിലാസവുമുള്ള <b>ഒറിജിനൽ വിജയ ടിക്കറ്റ്</b>",
      "<b>സാധുവായ തിരിച്ചറിയൽ രേഖകൾ</b> (ആധാർ / വോട്ടർ ഐഡി / പാസ്പോർട്ട്)",
      "<b>PAN കാർഡ്</b> (TDS രേഖകൾക്കായി പകർപ്പ്)",
      "<b>ആവശ്യമായ ബാങ്ക് വിവരങ്ങൾ</b> (IFSC, അക്കൗണ്ട് നമ്പർ പരിശോധന)",
      "<b>പൂരിപ്പിച്ച ക്ലെയിം ഫോം</b> (ശരിയായി ഒപ്പിട്ടത്)",
      "അധികാരികൾ ആവശ്യപ്പെടുന്ന <b>അനുബന്ധ രേഖകൾ</b>",
      "<b>നിലവിലെ ക്ലെയിം സമയപരിധി പരിശോധിച്ചു</b> (90 ദിവസത്തിനുള്ളിൽ)",
      "നിങ്ങളുടെ സമ്മാനത്തുകയ്ക്ക് <b>ശരിയായ ക്ലെയിം സ്ഥലം ഉറപ്പാക്കി</b>",
    ],
    closing:
      "കേരള ലോട്ടറി സമ്മാനം ശരിയായി എങ്ങനെ ക്ലെയിം ചെയ്യാമെന്ന് അറിയുന്നത് നടപടി എളുപ്പമാക്കുകയും അനാവശ്യ കാലതാമസം ഒഴിവാക്കുകയും ചെയ്യും. ഏറ്റവും പ്രധാനം, വിജയ ടിക്കറ്റ്, രേഖകൾ, സമയപരിധി, സമ്മാനത്തുക എന്നിവയുടെ കാര്യത്തിൽ ഔദ്യോഗിക നിർദ്ദേശങ്ങളെ മാത്രം ആശ്രയിക്കുക എന്നതാണ്.",
    finalNote:
      "നിങ്ങൾ പതിവായി <home>കേരള ലോട്ടറി ഫലം ഇന്ന്</home> നോക്കുന്നുണ്ടെങ്കിൽ, വിജയ നമ്പർ കണ്ടെത്തുന്നത് ആദ്യപടി മാത്രമാണെന്ന് ഓർക്കുക. ഫലം സ്ഥിരീകരിച്ച ശേഷം ടിക്കറ്റ് സംരക്ഷിച്ച് സമ്മാനം ലഭിക്കാനുള്ള ശരിയായ ഔദ്യോഗിക ക്ലെയിം നടപടി പിന്തുടരുക.",
  },
};

const ta: ClaimPrizeCopy = {
  lead: "கேரளா லாட்டரியில் பரிசு வெல்வது மகிழ்ச்சியான அனுபவம். ஆனால் டிக்கெட்டைச் சரிபார்ப்பது போலவே, வென்ற பிறகு என்ன செய்ய வேண்டும் என்று தெரிந்துகொள்வதும் முக்கியம். சிறிய பரிசோ பெரிய தொகையோ, பரிசைப் பாதுகாப்பாகப் பெற சரியான நடைமுறையைப் பின்பற்ற வேண்டும். கேரளா லாட்டரி பரிசை எப்படிக் கோருவது, எந்த ஆவணங்கள் தேவைப்படலாம், வென்ற டிக்கெட்டை எங்கே சமர்ப்பிப்பது, கோரல் காலக்கெடு பற்றி என்ன தெரிந்துகொள்ள வேண்டும் என்பதை இந்த வழிகாட்டி விளக்குகிறது.",
  intro:
    "கோரல் நடைமுறையைத் தொடங்கும் முன், உங்கள் டிக்கெட் விவரங்கள் அதிகாரப்பூர்வ குலுக்கல் முடிவுகளுடன் பொருந்துகின்றனவா என்பதை உறுதிசெய்யுங்கள். நீங்கள் தொடர்ந்து <home>கேரளா லாட்டரி ரிசல்ட் இன்று</home> பார்ப்பவராக இருந்தால், அடுத்த நடவடிக்கைக்கு முன் உங்கள் டிக்கெட் எண்ணை எப்போதும் அதிகாரப்பூர்வ முடிவுத் தகவலுடன் ஒப்பிடுங்கள்.",
  afterWinning: {
    title: "கேரளா லாட்டரியில் வென்ற பிறகு என்ன செய்ய வேண்டும்",
    body: "வென்ற டிக்கெட்டைக் கண்டறிந்த பிறகு முதல் படி, அசல் டிக்கெட்டைப் பாதுகாப்பாக வைத்திருப்பது. அதை மடிக்கவோ, சேதப்படுத்தவோ, தேவையற்ற தகவல்களை எழுதவோ, ஈரத்தில் படவோ விடாதீர்கள். பரிசைக் கோரும்போது இந்த அசல் டிக்கெட் மிக முக்கியம்.",
    checkTitle: "🔍 பின்வரும் டிக்கெட் விவரங்களைக் கவனமாகச் சரிபாருங்கள்:",
    checks: [
      "<b>லாட்டரி பெயரும் குலுக்கல் எண்ணும்:</b> இன்றைய குலுக்கல் அறிவிப்புடன் பொருந்துகிறதா என உறுதிசெய்யுங்கள்.",
      "<b>குலுக்கல் தேதி:</b> டிக்கெட்டின் முன்பக்கத்தில் அச்சிடப்பட்ட தேதியைச் சரியாகச் சரிபாருங்கள்.",
      "<b>டிக்கெட் எண்:</b> முழு எழுத்துத் தொடரும் ஆறு இலக்க எண்ணும்.",
      "<b>பரிசு வகை:</b> 1வது பரிசு, 2வது, 3வது, ஆறுதல் பரிசு போன்றவை.",
      "<b>சீரியல் அல்லது தொடர் விவரங்கள்:</b> பாதுகாப்புக் குறியீடும் பார்கோடு பகுதியும்.",
      "<b>டிக்கெட்டில் அச்சிடப்பட்ட தகவல்:</b> மாற்றப்படாத அதிகாரப்பூர்வ அரசு முத்திரை.",
    ],
    verify:
      "வென்ற எண்ணை அதிகாரப்பூர்வ முடிவு அறிவிப்புடனும் சரிபார்க்க வேண்டும். கேரளா லாட்டரி ரிசல்ட் இன்று மூலம் உங்கள் எண்ணைக் கண்டறிந்திருந்தால், டிக்கெட் வென்றுவிட்டது என்று முடிவு செய்வதற்கு முன் அதை ஒரு அதிகாரப்பூர்வ மூலத்தில் உறுதிசெய்யுங்கள்.",
  },
  general: {
    title: "கேரளா லாட்டரி பரிசை எப்படிக் கோருவது",
    body: "கேரளா லாட்டரி பரிசைக் கோரும் முறை, பரிசின் மதிப்பையும் வகையையும் பொறுத்தது. சிறிய பரிசுகளுக்கு எளிய நடைமுறை இருக்கலாம்; பெரிய பரிசுகளுக்குக் கூடுதல் சரிபார்ப்பும் ஆவணங்களும் தேவை.",
    steps: [
      { title: "வென்ற டிக்கெட்டைச் சரிபாருங்கள்", desc: "அதிகாரப்பூர்வ அரசிதழ் (Gazette) வெளியீட்டுடன் ஒப்பிடுங்கள்." },
      { title: "அசல் டிக்கெட்டைப் பாதுகாப்பாக வையுங்கள்", desc: "மடிக்கவோ, ஸ்டேபிள் செய்யவோ, பார்கோடு/மையைக் கலைக்கவோ வேண்டாம்." },
      { title: "தேவையான ஆவணங்களைத் தயார் செய்யுங்கள்", desc: "PAN, ஆதார்/அடையாள அட்டை, வங்கிப் பாஸ்புக், புகைப்படங்கள்." },
      { title: "தேவையான கோரல் படிவங்களை நிரப்புங்கள்", desc: "அதிகாரப்பூர்வ Form VIII / கோரல் ரசீதை நிரப்புங்கள்." },
      { title: "உரிய அதிகாரியிடம் சமர்ப்பியுங்கள்", desc: "ஏஜென்சி, மாவட்ட லாட்டரி அலுவலகம், அல்லது இயக்குநரகம்." },
      { title: "அடையாள மற்றும் டிக்கெட் சரிபார்ப்பை முடியுங்கள்", desc: "தடயவியல் மற்றும் சீரியல் சோதனைகள்." },
      { title: "பரிசுத் தொகை செயலாக்கத்திற்குக் காத்திருங்கள்", desc: "TDS பிடித்தம் செய்த பிறகு நேரடியாக வங்கிக் கணக்கிற்கு." },
    ],
    tip: "💡 கோரல் நடைமுறைகளும் தேவைகளும் மாறக்கூடும் என்பதால், கேரள மாநில லாட்டரி (Kerala State Lotteries) அதிகாரிகள் வெளியிடும் சமீபத்திய அறிவுறுத்தல்களை எப்போதும் பின்பற்றுங்கள்.",
  },
  process: {
    title: "கேரளா லாட்டரி பரிசு கோரல் நடைமுறை",
    paragraphs: [
      "டிக்கெட் உண்மையானது என்பதையும், கோரலைச் சமர்ப்பிக்கும் நபருக்கு அது சொந்தமானது என்பதையும் உறுதிசெய்வதில்தான் பொதுவாக கேரளா லாட்டரி பரிசு கோரல் நடைமுறை தொடங்குகிறது. அடையாளச் சான்று மற்றும் பிற தேவையான ஆவணங்களுடன் அசல் வென்ற டிக்கெட்டைக் காட்ட வேண்டியிருக்கலாம்.",
      "அதிக மதிப்புள்ள பரிசுகளுக்கு, பரிசு வழங்கப்படும் முன் கூடுதல் சரிபார்ப்பு தேவைப்படலாம். எனவே, வென்றவர்கள் தங்கள் அசல் டிக்கெட்டை அறிமுகமில்லாதவர்களிடமோ அதிகாரப்பூர்வமற்ற ஏஜென்ட்களிடமோ ஒப்படைக்கக் கூடாது.",
      "தேவைப்படும் இடங்களில் கோரல் விண்ணப்பத்தை நிரப்புவதும் வங்கி தொடர்பான தகவல்களை வழங்குவதும் இந்த நடைமுறையில் அடங்கலாம். உங்கள் ஆவணங்களில் உள்ள பெயரும் பிற விவரங்களும் சரியாகவும் ஒன்றோடொன்று பொருந்தியும் இருப்பதை உறுதிசெய்யுங்கள்.",
      "கோரல் நடைமுறையின் எந்தப் பகுதி பற்றியாவது சந்தேகம் இருந்தால், அதிகாரப்பூர்வமற்ற இணையதளங்களின் தகவலை மட்டும் நம்பாமல், உரிய அதிகாரப்பூர்வ லாட்டரி அலுவலகத்தையோ அதிகாரியையோ தொடர்புகொள்ளுங்கள்.",
    ],
  },
  documents: {
    title: "கேரளா லாட்டரி கோரல் ஆவணங்கள்",
    body: "பரிசைக் கோருவதில் மிக முக்கியமான பகுதிகளில் ஒன்று சரியான கோரல் ஆவணங்களைத் தயார் செய்வது. சரியான ஆவணங்கள் பரிசுத் தொகையையும் தற்போதைய விதிகளையும் பொறுத்து மாறலாம்.",
    items: [
      { label: "அசல் வென்ற டிக்கெட்", desc: "பின்பக்கத்தில் உங்கள் பெயர், முகவரியுடன் கையொப்பமிடப்பட்டது." },
      { label: "செல்லுபடியான அடையாளச் சான்று", desc: "ஆதார் அட்டை, வாக்காளர் அடையாள அட்டை, பாஸ்போர்ட், அல்லது ஓட்டுநர் உரிமம்." },
      { label: "PAN அட்டை", desc: "Section 194B-இன் கீழ் வரி பிடித்தத்திற்கு (TDS) கட்டாயம்." },
      { label: "வங்கிக் கணக்கு விவரங்கள்", desc: "ரத்து செய்யப்பட்ட காசோலை அல்லது வங்கிப் பாஸ்புக்கின் முதல் பக்க நகல்." },
      { label: "பாஸ்போர்ட் அளவு புகைப்படங்கள்", desc: "சான்றொப்பமிட்ட 2 புகைப்படங்கள் (அரசிதழ் பதிவு பெற்ற அலுவலர் அல்லது நோட்டரி)." },
      { label: "நிரப்பிய கோரல் படிவம்", desc: "மாவட்ட லாட்டரி அலுவலகங்களிலும் ஆன்லைனிலும் கிடைக்கும்." },
    ],
    note: "உங்கள் ஆவணங்கள் தெளிவாகவும் செல்லுபடியாகவும் இருப்பதை உறுதிசெய்யுங்கள். பரிசு வகையைப் பொறுத்துத் தேவைகள் மாறலாம் என்பதால், எதையும் சமர்ப்பிக்கும் முன் சமீபத்திய அதிகாரப்பூர்வ அறிவுறுத்தல்களைச் சரிபாருங்கள்.",
  },
  prizeMoney: {
    title: "கேரளா லாட்டரி பரிசுத் தொகையை எப்படிக் கோருவது",
    paragraphs: [
      "தவறு இல்லாமல் பரிசுத் தொகையை எப்படிக் கோருவது என்று பல வெற்றியாளர்கள் அறிய விரும்புகிறார்கள். அதிகாரப்பூர்வ நடைமுறையைப் பின்பற்றி, உரிய காலத்திற்குள் ஆவணங்களைச் சமர்ப்பிப்பதுதான் மிக முக்கியம்.",
      "பெரிய பரிசுகளுக்கு, பணம் வழங்க ஒப்புதல் அளிக்கும் முன் வென்ற டிக்கெட்டும் துணை ஆவணங்களும் சரிபார்க்கப்படலாம். அதன் பிறகு பரிசு நிர்ணயிக்கப்பட்ட முறையில் (வெற்றியாளரின் சரிபார்க்கப்பட்ட வங்கிக் கணக்கிற்கு நேரடி RTGS/NEFT) அனுப்பப்படலாம்.",
    ],
    warningTitle: "பாதுகாப்பு எச்சரிக்கை",
    warning:
      "உங்கள் பரிசைப் பெற்றுத் தருவதாகக் கூறும் அறிமுகமில்லாதவர்களிடம் வங்கி விவரங்கள், OTP, கடவுச்சொற்கள், அடையாள ஆவண நகல்கள் போன்ற முக்கியத் தகவல்களைப் பகிராதீர்கள். லாட்டரி வெற்றியாளர்கள் அங்கீகரிக்கப்பட்ட வழிகளில் மட்டுமே செயல்பட வேண்டும்.",
  },
  where: {
    title: "கேரளா லாட்டரி பரிசை எங்கே கோருவது",
    body: "பரிசு வகைகளுக்கு ஏற்ப சமர்ப்பிக்கும் நடைமுறை வேறுபடலாம் என்பதால், பரிசை எங்கே கோர வேண்டும் என்று தெரிந்துகொள்வது அவசியம்.",
    tableTitle: "பரிசுத் தொகைக்கு ஏற்ப அங்கீகரிக்கப்பட்ட சமர்ப்பிப்பு மையங்கள்",
    tiers: [
      { amount: "₹5,000 வரையிலான பரிசுகள்", desc: "மாநிலம் முழுவதும் உள்ள எந்த அங்கீகரிக்கப்பட்ட கேரளா லாட்டரி சில்லறை ஏஜென்ட் அல்லது ஏஜென்சி டிக்கெட் கடையிலும்." },
      { amount: "₹5,001 முதல் ₹1,00,000 வரையிலான பரிசுகள்", desc: "கேரளாவின் 14 மாவட்டங்களிலும் உள்ள மாவட்ட லாட்டரி அலுவலகங்கள் (DLO) அல்லது துணைக் கருவூலங்கள் (Sub-Treasuries)." },
      {
        amount: "₹1,00,000-க்கு மேற்பட்ட பரிசுகளும் பம்பர் 1வது பரிசுகளும்",
        desc: "திருவனந்தபுரம் விகாஸ் பவனில் உள்ள கேரள மாநில லாட்டரி இயக்குநரகம் (Directorate of Kerala State Lotteries), அல்லது அங்கீகரிக்கப்பட்ட தேசியமயமாக்கப்பட்ட/ஷெட்யூல்டு வங்கிகள் மூலம்.",
      },
    ],
    note: "அலுவலகத்திற்குச் செல்லும் முன், கோரும் இடம், அலுவலக நேரம், தேவையான ஆவணங்கள், கோரல் படிவங்கள், சரிபார்ப்புத் தேவைகள், சமர்ப்பிக்கும் காலக்கெடு பற்றிய தற்போதைய அதிகாரப்பூர்வ அறிவுறுத்தல்களைச் சரிபாருங்கள்.",
  },
  deadline: {
    title: "கேரளா லாட்டரி பரிசு கோரல் காலக்கெடு",
    body: "வெற்றியாளர்கள் பரிசு கோரல் காலக்கெடுவைக் கவனமாகக் கவனிக்க வேண்டும். குலுக்கலுக்குப் பிறகு வென்ற டிக்கெட்டை நீண்ட காலம் ஒதுக்கி வைக்கக் கூடாது.",
    limitTitle: "அதிகாரப்பூர்வ கால வரம்பு: 90 நாட்கள்",
    limitText:
      "வென்ற டிக்கெட்டுகளைப் பொதுவாகக் குலுக்கல் தேதியிலிருந்து <b>90 நாட்களுக்குள்</b> ஒப்படைக்க வேண்டும். (கேரள காகித லாட்டரி விதிகளின் (Kerala Paper Lotteries Rules) 2024 திருத்தத்தால் இந்த வரம்பு 30-லிருந்து 90 நாட்களாக உயர்த்தப்பட்டது; ₹1 லட்சம் அல்லது அதற்கு மேற்பட்ட பரிசுக்கு அடுத்த 60 நாட்களுக்குள் தாமதமாகச் செய்யப்படும் கோரலுக்கு அரசின் விருப்பப்படி இன்னும் பணம் வழங்கப்படலாம்.)",
    note: "குலுக்கல் நாளிலிருந்தே வென்ற டிக்கெட்டைப் பாதுகாப்பாக வைத்து, கூடிய விரைவில் கோரல் நடைமுறையைத் தொடங்குங்கள். கூடுதல் ஆவணங்களோ சரிபார்ப்போ தேவைப்பட்டால், கடைசி நேரம் வரை காத்திருப்பது தேவையற்ற சிக்கல்களை உருவாக்கும்.",
  },
  safely: {
    title: "கேரளா லாட்டரி பரிசைப் பாதுகாப்பாகக் கோருவது எப்படி",
    body: "பரிசைக் கோரும்போது பாதுகாப்பு உங்கள் முன்னுரிமைகளில் ஒன்றாக இருக்க வேண்டும். லாட்டரி வெற்றியாளர்கள் சில சமயம் மோசடிகள், போலி ஏஜென்ட்கள், முன்பணம் கேட்பவர்கள் ஆகியோரின் இலக்காகிறார்கள்.",
    rulesTitle: "பின்பற்ற வேண்டிய பாதுகாப்பு விதிகள்:",
    rules: [
      'உங்கள் பரிசை "விடுவிக்க" <b>அறிமுகமில்லாத யாருக்கும் ஒருபோதும் பணம் கொடுக்காதீர்கள்</b>. அதிகாரப்பூர்வ TDS தானாகவே பிடித்தம் செய்யப்படும்.',
      "<b>OTP-களையோ</b> ஆன்லைன் வங்கிக் கடவுச்சொற்களையோ <b>யாருடனும் பகிராதீர்கள்</b>.",
      "<b>உங்கள் அசல் டிக்கெட்டை</b> அதிகாரப்பூர்வமற்ற நபருக்கோ கூரியர் சேவை மூலமோ <b>அனுப்பாதீர்கள்</b>.",
      "அதிகாரப்பூர்வ மூலங்கள் மற்றும் கேரள அரசு அரசிதழ் மூலம் <b>லாட்டரி தகவலை உறுதிசெய்யுங்கள்</b>.",
      "கோரலின்போது சமர்ப்பித்த <b>முக்கிய ஆவணங்களின் நகல்களை வைத்திருங்கள்</b>.",
      "எந்தத் தேவை பற்றியாவது சந்தேகம் இருந்தால் <b>லாட்டரி அதிகாரியிடம் நேரடியாகக் கேளுங்கள்</b>.",
    ],
  },
  verification: {
    title: "டிக்கெட் சரிபார்ப்பின்போது என்ன நடக்கும்?",
    paragraphs: [
      "டிக்கெட் சரிபார்ப்பு கோரல் நடைமுறையின் முக்கியப் பகுதி. லாட்டரி அதிகாரிகள் டிக்கெட் விவரங்களை அதிகாரப்பூர்வ குலுக்கல் பதிவுகளுடன் ஒப்பிட்டு, டிக்கெட் உண்மையானதா என்பதைச் சரிபார்க்கலாம்.",
      "லாட்டரி பெயர், குலுக்கல் எண், தொடர், டிக்கெட் எண், பிற அச்சிடப்பட்ட தகவல்கள் போன்ற விவரங்களுக்காக டிக்கெட் ஆய்வு செய்யப்படலாம். அடையாள மற்றும் துணை ஆவணங்களும் சரிபார்க்கப்படலாம்.",
      "அதனால்தான் வெற்றியாளர்கள் அசல் டிக்கெட்டைப் பாதுகாத்து, அதில் தேவையற்ற மாற்றங்கள் செய்யாமல் இருக்க வேண்டும்.",
    ],
  },
  categories: {
    title: "வெவ்வேறு பரிசு வகைகளுக்கு கேரளா லாட்டரி பரிசை எப்படிக் கோருவது",
    paragraphs: [
      "பரிசு வகைக்கு ஏற்ப நடைமுறை மாறுபடலாம். பெரிய பரிசைவிடச் சிறிய பரிசுக்கு எளிய நடைமுறை இருக்கலாம். அதிக மதிப்புள்ள பரிசுகளுக்குப் பொதுவாகக் கூடுதல் ஆவணங்களும் சரிபார்ப்பும் தேவை.",
      "பரிசுத் தொகை எதுவாக இருந்தாலும், வெற்றியாளர்கள் முதலில் தங்கள் டிக்கெட்டை உறுதிசெய்து, பொருந்தும் அதிகாரப்பூர்வ அறிவுறுத்தல்களைச் சரிபார்க்க வேண்டும்.",
      "மூன்றாம் தரப்பு இணையதளங்களில் உள்ள தகவல்கள் காலாவதியாகலாம் என்பதை நினைவில் கொள்ளுங்கள். முக்கியத் தேவைகள், காலக்கெடுக்கள், சமர்ப்பிப்பு அறிவுறுத்தல்களை எப்போதும் பொறுப்பான அதிகாரியிடம் உறுதிசெய்யுங்கள்.",
    ],
  },
  checklist: {
    title: "பரிசைக் கோரும் முன் இறுதிச் சரிபார்ப்புப் பட்டியல்",
    body: "உங்கள் கோரலைச் சமர்ப்பிக்கும் முன், இவை அனைத்தும் உங்களிடம் உள்ளதா என உறுதிசெய்யுங்கள்:",
    items: [
      "பின்பக்கத்தில் கையொப்பமும் முகவரியும் உள்ள <b>அசல் வென்ற டிக்கெட்</b>",
      "<b>செல்லுபடியான அடையாள ஆவணங்கள்</b> (ஆதார் / வாக்காளர் அட்டை / பாஸ்போர்ட்)",
      "<b>PAN அட்டை</b> (TDS பதிவுகளுக்கான நகல்)",
      "<b>தேவையான வங்கி விவரங்கள்</b> (IFSC மற்றும் கணக்கு எண் சரிபார்ப்பு)",
      "<b>நிரப்பிய கோரல் படிவம்</b> (முறையாகக் கையொப்பமிட்டது)",
      "அதிகாரிகள் கேட்கும் <b>துணை ஆவணங்கள்</b>",
      "<b>தற்போதைய கோரல் காலக்கெடுவைச் சரிபார்த்தது</b> (90 நாட்களுக்குள்)",
      "உங்கள் பரிசுத் தொகைக்கான <b>சரியான கோரல் இடத்தை உறுதிசெய்தது</b>",
    ],
    closing:
      "கேரளா லாட்டரி பரிசைச் சரியாக எப்படிக் கோருவது என்று தெரிந்துகொள்வது நடைமுறையை எளிதாக்கி, தேவையற்ற தாமதங்களைத் தவிர்க்க உதவும். மிக முக்கியமாக, உங்கள் வென்ற டிக்கெட், ஆவணங்கள், காலக்கெடுக்கள், பரிசுத் தொகை ஆகியவற்றைக் கையாளும்போது அதிகாரப்பூர்வ அறிவுறுத்தல்களையே நம்புங்கள்.",
    finalNote:
      "நீங்கள் தொடர்ந்து <home>கேரளா லாட்டரி ரிசல்ட் இன்று</home> பார்த்தால், வென்ற எண்ணைக் கண்டறிவது முதல் படி மட்டுமே என்பதை நினைவில் கொள்ளுங்கள். முடிவை உறுதிசெய்த பிறகு, உங்கள் டிக்கெட்டைப் பாதுகாத்து, பரிசைப் பெற உரிய அதிகாரப்பூர்வ கோரல் நடைமுறையைப் பின்பற்றுங்கள்.",
  },
};

const hi: ClaimPrizeCopy = {
  lead: "केरल लॉटरी जीतना एक रोमांचक अनुभव हो सकता है, लेकिन जीतने के बाद क्या करना है, यह जानना भी उतना ही ज़रूरी है जितना टिकट जाँचना। चाहे आपने छोटा इनाम जीता हो या बड़ी रकम, इनाम सुरक्षित रूप से पाने के लिए आपको सही प्रक्रिया अपनानी होगी। यह गाइड बताती है कि केरल लॉटरी का इनाम कैसे क्लेम करें, किन दस्तावेज़ों की ज़रूरत पड़ सकती है, जीता हुआ टिकट कहाँ जमा करें और क्लेम की समय-सीमा के बारे में क्या जानना चाहिए।",
  intro:
    "क्लेम प्रक्रिया शुरू करने से पहले पक्का कर लें कि आपके टिकट का विवरण आधिकारिक ड्रॉ नतीजों से मेल खाता है। अगर आप नियमित रूप से <home>केरल लॉटरी रिजल्ट आज</home> देखते हैं, तो आगे कोई कदम उठाने से पहले अपने टिकट नंबर को हमेशा आधिकारिक नतीजे की जानकारी से मिलाएँ।",
  afterWinning: {
    title: "केरल लॉटरी जीतने के बाद क्या करें",
    body: "जीता हुआ टिकट मिलने के बाद पहला कदम है असली टिकट को सुरक्षित रखना। उसे मोड़ें नहीं, खराब न करें, उस पर बेवजह कुछ न लिखें और उसे नमी से बचाएँ। क्लेम करते समय यही असली टिकट सबसे अहम होता है।",
    checkTitle: "🔍 टिकट की ये जानकारियाँ ध्यान से जाँचें:",
    checks: [
      "<b>लॉटरी का नाम और ड्रॉ नंबर:</b> पक्का करें कि यह आज के ड्रॉ की अधिसूचना से मेल खाता है।",
      "<b>ड्रॉ की तारीख:</b> टिकट के सामने छपी तारीख ठीक से जाँचें।",
      "<b>टिकट नंबर:</b> पूरी अक्षर सीरीज़ और छह अंकों का नंबर।",
      "<b>इनाम की श्रेणी:</b> पहला इनाम, दूसरा, तीसरा, सांत्वना इनाम आदि।",
      "<b>सीरियल या सीरीज़ विवरण:</b> सुरक्षा कोड और बारकोड वाला हिस्सा।",
      "<b>टिकट पर छपी जानकारी:</b> बिना बदलाव वाली आधिकारिक सरकारी मुहर।",
    ],
    verify:
      "जीता हुआ नंबर आधिकारिक नतीजे की अधिसूचना से भी मिलाना चाहिए। अगर आपको अपना नंबर केरल लॉटरी रिजल्ट आज के ज़रिए मिला है, तो यह मानने से पहले कि टिकट जीता है, किसी आधिकारिक स्रोत से उसकी पुष्टि करें।",
  },
  general: {
    title: "केरल लॉटरी का इनाम कैसे क्लेम करें",
    body: "केरल लॉटरी का इनाम क्लेम करने का तरीका इनाम की रकम और श्रेणी पर निर्भर करता है। छोटे इनामों की प्रक्रिया आसान हो सकती है, जबकि बड़े इनामों के लिए ज़्यादा जाँच और दस्तावेज़ चाहिए।",
    steps: [
      { title: "जीते हुए टिकट की पुष्टि करें", desc: "आधिकारिक गज़ट प्रकाशन से मिलान करें।" },
      { title: "असली टिकट सुरक्षित रखें", desc: "टिकट को मोड़ें नहीं, स्टेपल न करें, बारकोड/स्याही न फैलाएँ।" },
      { title: "ज़रूरी दस्तावेज़ तैयार करें", desc: "PAN, आधार/पहचान पत्र, बैंक पासबुक, फ़ोटो।" },
      { title: "ज़रूरी क्लेम फ़ॉर्म भरें", desc: "आधिकारिक Form VIII / क्लेम रसीद भरें।" },
      { title: "सही अधिकारी के पास जमा करें", desc: "एजेंसी, ज़िला लॉटरी कार्यालय या निदेशालय।" },
      { title: "पहचान और टिकट की जाँच पूरी करें", desc: "फ़ॉरेंसिक और सीरियल जाँच।" },
      { title: "इनाम की रकम की प्रक्रिया का इंतज़ार करें", desc: "TDS कटने के बाद सीधे बैंक खाते में ट्रांसफ़र।" },
    ],
    tip: "💡 क्लेम की प्रक्रिया और शर्तें बदल सकती हैं, इसलिए केरल राज्य लॉटरी (Kerala State Lotteries) अधिकारियों के ताज़ा निर्देशों का हमेशा पालन करें।",
  },
  process: {
    title: "केरल लॉटरी इनाम क्लेम प्रक्रिया",
    paragraphs: [
      "केरल लॉटरी इनाम क्लेम प्रक्रिया आमतौर पर यह पक्का करने से शुरू होती है कि टिकट असली है और क्लेम करने वाले व्यक्ति का ही है। पहचान पत्र और दूसरे ज़रूरी दस्तावेज़ों के साथ असली जीता हुआ टिकट दिखाना पड़ सकता है।",
      "ज़्यादा रकम वाले इनामों में, इनाम जारी होने से पहले अतिरिक्त जाँच की ज़रूरत पड़ सकती है। इसलिए विजेताओं को अपना असली टिकट अनजान लोगों या अनधिकृत एजेंटों को नहीं देना चाहिए।",
      "ज़रूरत होने पर इस प्रक्रिया में क्लेम आवेदन भरना और बैंक से जुड़ी जानकारी देना भी शामिल हो सकता है। पक्का करें कि आपके दस्तावेज़ों पर नाम और बाकी विवरण सही हों और आपस में मेल खाते हों।",
      "अगर क्लेम प्रक्रिया के किसी भी हिस्से को लेकर आपको संदेह है, तो सिर्फ़ अनौपचारिक वेबसाइटों की जानकारी पर भरोसा करने के बजाय संबंधित आधिकारिक लॉटरी कार्यालय या अधिकारी से संपर्क करें।",
    ],
  },
  documents: {
    title: "केरल लॉटरी क्लेम के दस्तावेज़",
    body: "इनाम क्लेम करने का सबसे अहम हिस्सा है सही क्लेम दस्तावेज़ तैयार करना। सटीक दस्तावेज़ इनाम की रकम और मौजूदा नियमों पर निर्भर कर सकते हैं।",
    items: [
      { label: "असली जीता हुआ टिकट", desc: "पीछे की तरफ़ आपके नाम और पते के साथ हस्ताक्षर किया हुआ।" },
      { label: "मान्य पहचान प्रमाण", desc: "आधार कार्ड, वोटर ID, पासपोर्ट या ड्राइविंग लाइसेंस।" },
      { label: "PAN कार्ड", desc: "Section 194B के तहत टैक्स कटौती (TDS) के लिए अनिवार्य।" },
      { label: "बैंक खाते का विवरण", desc: "रद्द किया हुआ चेक या बैंक पासबुक के पहले पन्ने की कॉपी।" },
      { label: "पासपोर्ट साइज़ फ़ोटो", desc: "2 सत्यापित फ़ोटो (गज़टेड अधिकारी या नोटरी द्वारा)।" },
      { label: "भरा हुआ क्लेम फ़ॉर्म", desc: "ज़िला लॉटरी कार्यालयों में और ऑनलाइन उपलब्ध।" },
    ],
    note: "पक्का करें कि आपके दस्तावेज़ साफ़ और मान्य हों। इनाम की श्रेणी के हिसाब से शर्तें बदल सकती हैं, इसलिए कुछ भी जमा करने से पहले ताज़ा आधिकारिक निर्देश देख लें।",
  },
  prizeMoney: {
    title: "केरल लॉटरी की इनामी रकम कैसे क्लेम करें",
    paragraphs: [
      "कई विजेता जानना चाहते हैं कि बिना गलती के इनामी रकम कैसे क्लेम करें। सबसे ज़रूरी बात है आधिकारिक प्रक्रिया का पालन करना और तय समय के भीतर दस्तावेज़ जमा करना।",
      "बड़े इनामों में भुगतान मंज़ूर होने से पहले जीते हुए टिकट और सहायक दस्तावेज़ों की जाँच हो सकती है। इसके बाद इनाम तय भुगतान तरीके से (विजेता के सत्यापित बैंक खाते में सीधे RTGS/NEFT से) भेजा जा सकता है।",
    ],
    warningTitle: "सुरक्षा चेतावनी",
    warning:
      "जो अनजान लोग आपका इनाम दिलाने का दावा करें, उनके साथ बैंक विवरण, OTP, पासवर्ड या पहचान दस्तावेज़ों की कॉपी जैसी संवेदनशील जानकारी साझा न करें। लॉटरी विजेताओं को सिर्फ़ अधिकृत माध्यमों से ही लेन-देन करना चाहिए।",
  },
  where: {
    title: "केरल लॉटरी का इनाम कहाँ क्लेम करें",
    body: "अलग-अलग इनाम श्रेणियों के लिए जमा करने की प्रक्रिया अलग हो सकती है, इसलिए यह जानना ज़रूरी है कि इनाम कहाँ क्लेम करना है।",
    tableTitle: "इनाम की रकम के हिसाब से अधिकृत जमा केंद्र",
    tiers: [
      { amount: "₹5,000 तक के इनाम", desc: "राज्य भर में कोई भी अधिकृत केरल लॉटरी रिटेल एजेंट या एजेंसी टिकट स्टॉल।" },
      { amount: "₹5,001 से ₹1,00,000 तक के इनाम", desc: "केरल के 14 ज़िलों में ज़िला लॉटरी कार्यालय (DLO) या उप-कोषागार (Sub-Treasuries)।" },
      {
        amount: "₹1,00,000 से ज़्यादा के इनाम और बंपर पहले इनाम",
        desc: "विकास भवन, तिरुवनंतपुरम स्थित केरल राज्य लॉटरी निदेशालय (Directorate of Kerala State Lotteries), या अधिकृत राष्ट्रीयकृत/अनुसूचित बैंकों के ज़रिए।",
      },
    ],
    note: "किसी कार्यालय जाने से पहले क्लेम की जगह, कार्यालय का समय, ज़रूरी दस्तावेज़, क्लेम फ़ॉर्म, जाँच की शर्तें और जमा करने की अंतिम तारीख के बारे में मौजूदा आधिकारिक निर्देश ज़रूर देखें।",
  },
  deadline: {
    title: "केरल लॉटरी इनाम क्लेम की समय-सीमा",
    body: "विजेताओं को इनाम क्लेम की समय-सीमा पर पूरा ध्यान देना चाहिए। ड्रॉ के बाद जीते हुए टिकट को लंबे समय तक यूँ ही नहीं रखना चाहिए।",
    limitTitle: "आधिकारिक समय-सीमा: 90 दिन",
    limitText:
      "जीते हुए टिकट आमतौर पर ड्रॉ की तारीख से <b>90 दिनों के भीतर</b> जमा करने होते हैं। (केरल पेपर लॉटरी नियमों (Kerala Paper Lotteries Rules) में 2024 के संशोधन से यह सीमा 30 से बढ़ाकर 90 दिन की गई; ₹1 लाख या उससे ज़्यादा के इनाम का अगले 60 दिनों के भीतर देर से किया गया क्लेम सरकार के विवेक पर अब भी भुगतान किया जा सकता है।)",
    note: "ड्रॉ के दिन से ही जीते हुए टिकट को सुरक्षित रखें और जितनी जल्दी हो सके क्लेम प्रक्रिया शुरू करें। अगर अतिरिक्त दस्तावेज़ या जाँच की ज़रूरत पड़े, तो आखिरी पल तक इंतज़ार करना बेवजह की परेशानी खड़ी कर सकता है।",
  },
  safely: {
    title: "केरल लॉटरी का इनाम सुरक्षित तरीके से कैसे क्लेम करें",
    body: "इनाम क्लेम करते समय सुरक्षा आपकी प्राथमिकता होनी चाहिए। लॉटरी विजेता कभी-कभी धोखाधड़ी, नकली एजेंटों या एडवांस पैसे माँगने वालों का निशाना बन जाते हैं।",
    rulesTitle: "इन सुरक्षा नियमों का पालन करें:",
    rules: [
      'इनाम "रिलीज़" कराने के लिए <b>किसी अनजान व्यक्ति को कभी पैसे न दें</b>। आधिकारिक TDS अपने-आप कट जाता है।',
      "<b>OTP</b> या ऑनलाइन बैंकिंग पासवर्ड <b>किसी के साथ साझा न करें</b>।",
      "<b>अपना असली टिकट</b> किसी अनधिकृत व्यक्ति या कूरियर सेवा से <b>न भेजें</b>।",
      "आधिकारिक स्रोतों और केरल सरकार के गज़ट से <b>लॉटरी की जानकारी की पुष्टि करें</b>।",
      "क्लेम के दौरान जमा किए गए <b>ज़रूरी दस्तावेज़ों की कॉपी रखें</b>।",
      "किसी भी शर्त को लेकर संदेह हो तो <b>सीधे लॉटरी अधिकारी से पूछें</b>।",
    ],
  },
  verification: {
    title: "टिकट की जाँच के दौरान क्या होता है?",
    paragraphs: [
      "टिकट की जाँच क्लेम प्रक्रिया का अहम हिस्सा है। लॉटरी अधिकारी टिकट के विवरण को आधिकारिक ड्रॉ रिकॉर्ड से मिला सकते हैं और जाँच सकते हैं कि टिकट असली है या नहीं।",
      "टिकट पर लॉटरी का नाम, ड्रॉ नंबर, सीरीज़, टिकट नंबर और दूसरी छपी जानकारियाँ जाँची जा सकती हैं। पहचान और सहायक दस्तावेज़ भी जाँचे जा सकते हैं।",
      "इसीलिए विजेताओं को असली टिकट की हिफ़ाज़त करनी चाहिए और उसमें कोई बेवजह बदलाव नहीं करना चाहिए।",
    ],
  },
  categories: {
    title: "अलग-अलग इनाम श्रेणियों में केरल लॉटरी का इनाम कैसे क्लेम करें",
    paragraphs: [
      "इनाम की श्रेणी के हिसाब से प्रक्रिया बदल सकती है। छोटे इनाम की प्रक्रिया बड़े इनाम से आसान हो सकती है। ज़्यादा रकम वाले इनामों में आमतौर पर अतिरिक्त दस्तावेज़ और जाँच शामिल होती है।",
      "इनाम की रकम चाहे जो हो, विजेताओं को पहले अपने टिकट की पुष्टि करनी चाहिए और लागू आधिकारिक निर्देश देखने चाहिए।",
      "याद रखें कि तीसरे पक्ष की वेबसाइटों पर मिली जानकारी पुरानी हो सकती है। ज़रूरी शर्तें, समय-सीमा और जमा करने के निर्देश हमेशा ज़िम्मेदार अधिकारी से पक्के करें।",
    ],
  },
  checklist: {
    title: "इनाम क्लेम करने से पहले आखिरी चेकलिस्ट",
    body: "क्लेम जमा करने से पहले पक्का करें कि आपके पास ये सब है:",
    items: [
      "पीछे हस्ताक्षर और पते वाला <b>असली जीता हुआ टिकट</b>",
      "<b>मान्य पहचान दस्तावेज़</b> (आधार / वोटर ID / पासपोर्ट)",
      "<b>PAN कार्ड</b> (TDS रिकॉर्ड के लिए कॉपी)",
      "<b>ज़रूरी बैंक विवरण</b> (IFSC और खाता नंबर की पुष्टि)",
      "<b>भरा हुआ क्लेम फ़ॉर्म</b> (विधिवत हस्ताक्षरित)",
      "अधिकारियों द्वारा माँगे गए <b>सहायक दस्तावेज़</b>",
      "<b>मौजूदा क्लेम समय-सीमा जाँच ली</b> (90 दिनों के भीतर)",
      "अपनी इनामी रकम के लिए <b>सही क्लेम स्थान पक्का कर लिया</b>",
    ],
    closing:
      "केरल लॉटरी का इनाम सही तरीके से क्लेम करना जानने से प्रक्रिया आसान होती है और बेवजह की देरी से बचा जा सकता है। सबसे ज़रूरी बात, जीते हुए टिकट, दस्तावेज़ों, समय-सीमा और इनाम के भुगतान से जुड़े मामलों में सिर्फ़ आधिकारिक निर्देशों पर भरोसा करें।",
    finalNote:
      "अगर आप नियमित रूप से <home>केरल लॉटरी रिजल्ट आज</home> देखते हैं, तो याद रखें कि जीता हुआ नंबर ढूँढना सिर्फ़ पहला कदम है। नतीजे की पुष्टि के बाद अपने टिकट की हिफ़ाज़त करें और इनाम पाने के लिए सही आधिकारिक क्लेम प्रक्रिया अपनाएँ।",
  },
};

const te: ClaimPrizeCopy = {
  lead: "కేరళ లాటరీ గెలవడం ఆనందకరమైన అనుభవం. కానీ టికెట్ తనిఖీ చేయడం ఎంత ముఖ్యమో, గెలిచిన తర్వాత ఏం చేయాలో తెలుసుకోవడం కూడా అంతే ముఖ్యం. చిన్న బహుమతి అయినా, పెద్ద మొత్తం అయినా, బహుమతిని సురక్షితంగా పొందడానికి సరైన విధానాన్ని పాటించాలి. కేరళ లాటరీ బహుమతిని ఎలా క్లెయిమ్ చేయాలి, ఏ పత్రాలు అవసరం కావచ్చు, గెలిచిన టికెట్‌ను ఎక్కడ సమర్పించాలి, క్లెయిమ్ గడువు గురించి ఏం తెలుసుకోవాలి అనే విషయాలను ఈ గైడ్ వివరిస్తుంది.",
  intro:
    "క్లెయిమ్ ప్రక్రియ ప్రారంభించే ముందు, మీ టికెట్ వివరాలు అధికారిక డ్రా ఫలితాలతో సరిపోలుతున్నాయని నిర్ధారించుకోండి. మీరు తరచుగా <home>కేరళ లాటరీ ఫలితం ఈరోజు</home> చూస్తుంటే, తదుపరి చర్యలు తీసుకునే ముందు మీ టికెట్ నంబర్‌ను ఎల్లప్పుడూ అధికారిక ఫలిత సమాచారంతో పోల్చండి.",
  afterWinning: {
    title: "కేరళ లాటరీ గెలిచిన తర్వాత ఏం చేయాలి",
    body: "గెలిచిన టికెట్‌ను గుర్తించిన తర్వాత మొదటి అడుగు అసలు టికెట్‌ను సురక్షితంగా ఉంచడం. దాన్ని మడవడం, పాడుచేయడం, అనవసరంగా ఏదైనా రాయడం లేదా తేమకు గురిచేయడం చేయకండి. క్లెయిమ్ చేసేటప్పుడు ఈ అసలు టికెట్ చాలా ముఖ్యం.",
    checkTitle: "🔍 కింది టికెట్ వివరాలను జాగ్రత్తగా తనిఖీ చేయండి:",
    checks: [
      "<b>లాటరీ పేరు, డ్రా నంబర్:</b> ఈరోజు డ్రా ప్రకటనతో సరిపోలుతుందో లేదో నిర్ధారించుకోండి.",
      "<b>డ్రా తేదీ:</b> టికెట్ ముందువైపు ముద్రించిన తేదీని సరిగ్గా తనిఖీ చేయండి.",
      "<b>టికెట్ నంబర్:</b> పూర్తి అక్షర సిరీస్, ఆరు అంకెల నంబర్.",
      "<b>బహుమతి విభాగం:</b> 1వ బహుమతి, 2వ, 3వ, ఓదార్పు బహుమతి మొదలైనవి.",
      "<b>సీరియల్ లేదా సిరీస్ వివరాలు:</b> భద్రతా కోడ్, బార్‌కోడ్ భాగం.",
      "<b>టికెట్‌పై ముద్రించిన సమాచారం:</b> మార్పు చేయని అధికారిక ప్రభుత్వ ముద్ర.",
    ],
    verify:
      "గెలిచిన నంబర్‌ను అధికారిక ఫలిత ప్రకటనతో కూడా సరిచూడాలి. కేరళ లాటరీ ఫలితం ఈరోజు ద్వారా మీ నంబర్ కనుగొన్నట్లయితే, టికెట్ గెలిచిందని భావించే ముందు దాన్ని అధికారిక మూలం ద్వారా నిర్ధారించుకోండి.",
  },
  general: {
    title: "కేరళ లాటరీ బహుమతిని ఎలా క్లెయిమ్ చేయాలి",
    body: "కేరళ లాటరీ బహుమతిని క్లెయిమ్ చేసే విధానం బహుమతి విలువ, విభాగంపై ఆధారపడి ఉంటుంది. చిన్న బహుమతులకు సులభమైన విధానం ఉండవచ్చు; పెద్ద బహుమతులకు అదనపు తనిఖీ, పత్రాలు అవసరం.",
    steps: [
      { title: "గెలిచిన టికెట్‌ను నిర్ధారించుకోండి", desc: "అధికారిక గెజిట్ ప్రచురణతో పోల్చండి." },
      { title: "అసలు టికెట్‌ను సురక్షితంగా ఉంచండి", desc: "మడవకండి, స్టేపుల్ చేయకండి, బార్‌కోడ్/ఇంక్ చెరగనివ్వకండి." },
      { title: "అవసరమైన పత్రాలు సిద్ధం చేయండి", desc: "PAN, ఆధార్/గుర్తింపు కార్డు, బ్యాంక్ పాస్‌బుక్, ఫోటోలు." },
      { title: "అవసరమైన క్లెయిమ్ ఫారాలు పూరించండి", desc: "అధికారిక Form VIII / క్లెయిమ్ రసీదు పూరించండి." },
      { title: "సరైన అధికారికి సమర్పించండి", desc: "ఏజెన్సీ, జిల్లా లాటరీ కార్యాలయం లేదా డైరెక్టరేట్." },
      { title: "గుర్తింపు, టికెట్ తనిఖీ పూర్తి చేయండి", desc: "ఫోరెన్సిక్, సీరియల్ తనిఖీలు." },
      { title: "బహుమతి మొత్తం ప్రాసెసింగ్ కోసం వేచి ఉండండి", desc: "TDS మినహాయించిన తర్వాత నేరుగా బ్యాంక్ ఖాతాకు." },
    ],
    tip: "💡 క్లెయిమ్ విధానాలు, నిబంధనలు మారవచ్చు. కాబట్టి కేరళ రాష్ట్ర లాటరీల (Kerala State Lotteries) అధికారులు జారీ చేసే తాజా సూచనలను ఎల్లప్పుడూ పాటించండి.",
  },
  process: {
    title: "కేరళ లాటరీ బహుమతి క్లెయిమ్ ప్రక్రియ",
    paragraphs: [
      "టికెట్ నిజమైనదని, క్లెయిమ్ సమర్పించే వ్యక్తికే అది చెందుతుందని నిర్ధారించడంతో సాధారణంగా కేరళ లాటరీ బహుమతి క్లెయిమ్ ప్రక్రియ మొదలవుతుంది. గుర్తింపు, ఇతర అవసరమైన పత్రాలతో పాటు అసలు గెలిచిన టికెట్‌ను చూపించాల్సి రావచ్చు.",
      "ఎక్కువ విలువైన బహుమతులకు, బహుమతి విడుదల చేసే ముందు అదనపు తనిఖీ అవసరం కావచ్చు. కాబట్టి విజేతలు తమ అసలు టికెట్‌ను తెలియని వ్యక్తులకు లేదా అనధికార ఏజెంట్లకు ఇవ్వకూడదు.",
      "అవసరమైన చోట క్లెయిమ్ దరఖాస్తు పూరించడం, బ్యాంక్ సంబంధిత సమాచారం ఇవ్వడం కూడా ఈ ప్రక్రియలో భాగం కావచ్చు. మీ పత్రాలపై పేరు, ఇతర వివరాలు సరిగ్గా, ఒకదానితో ఒకటి సరిపోలేలా ఉన్నాయని నిర్ధారించుకోండి.",
      "క్లెయిమ్ ప్రక్రియలో ఏ భాగం గురించైనా సందేహం ఉంటే, అనధికార వెబ్‌సైట్ల సమాచారంపై మాత్రమే ఆధారపడకుండా సంబంధిత అధికారిక లాటరీ కార్యాలయాన్ని లేదా అధికారిని సంప్రదించండి.",
    ],
  },
  documents: {
    title: "కేరళ లాటరీ క్లెయిమ్ పత్రాలు",
    body: "బహుమతి క్లెయిమ్ చేయడంలో అత్యంత ముఖ్యమైన భాగాల్లో ఒకటి సరైన క్లెయిమ్ పత్రాలను సిద్ధం చేయడం. ఖచ్చితమైన పత్రాలు బహుమతి మొత్తం, ప్రస్తుత నిబంధనలపై ఆధారపడి ఉండవచ్చు.",
    items: [
      { label: "అసలు గెలిచిన టికెట్", desc: "వెనుకవైపు మీ పేరు, చిరునామాతో సంతకం చేసినది." },
      { label: "చెల్లుబాటయ్యే గుర్తింపు రుజువు", desc: "ఆధార్ కార్డు, ఓటర్ ID, పాస్‌పోర్ట్ లేదా డ్రైవింగ్ లైసెన్స్." },
      { label: "PAN కార్డు", desc: "Section 194B కింద పన్ను మినహాయింపు (TDS) కోసం తప్పనిసరి." },
      { label: "బ్యాంక్ ఖాతా వివరాలు", desc: "రద్దు చేసిన చెక్కు లేదా బ్యాంక్ పాస్‌బుక్ మొదటి పేజీ కాపీ." },
      { label: "పాస్‌పోర్ట్ సైజు ఫోటోలు", desc: "ధృవీకరించిన 2 ఫోటోలు (గెజిటెడ్ అధికారి లేదా నోటరీ ద్వారా)." },
      { label: "పూరించిన క్లెయిమ్ ఫారం", desc: "జిల్లా లాటరీ కార్యాలయాల్లో, ఆన్‌లైన్‌లో లభిస్తుంది." },
    ],
    note: "మీ పత్రాలు స్పష్టంగా, చెల్లుబాటయ్యేలా ఉన్నాయని నిర్ధారించుకోండి. బహుమతి విభాగాన్ని బట్టి నిబంధనలు మారవచ్చు కాబట్టి, ఏదైనా సమర్పించే ముందు తాజా అధికారిక సూచనలను తనిఖీ చేయండి.",
  },
  prizeMoney: {
    title: "కేరళ లాటరీ బహుమతి మొత్తాన్ని ఎలా క్లెయిమ్ చేయాలి",
    paragraphs: [
      "తప్పులు లేకుండా బహుమతి మొత్తాన్ని ఎలా క్లెయిమ్ చేయాలో చాలా మంది విజేతలు తెలుసుకోవాలనుకుంటారు. అధికారిక విధానాన్ని పాటించడం, నిర్ణీత కాలంలో పత్రాలు సమర్పించడం అత్యంత ముఖ్యం.",
      "పెద్ద బహుమతులకు, చెల్లింపు ఆమోదించే ముందు గెలిచిన టికెట్, సహాయక పత్రాలు తనిఖీకి లోనుకావచ్చు. ఆ తర్వాత బహుమతి నిర్ణీత చెల్లింపు పద్ధతిలో (విజేత ధృవీకరించిన బ్యాంక్ ఖాతాకు నేరుగా RTGS/NEFT) బదిలీ చేయబడవచ్చు.",
    ],
    warningTitle: "భద్రతా హెచ్చరిక",
    warning:
      "మీ బహుమతిని ప్రాసెస్ చేయగలమని చెప్పుకునే తెలియని వ్యక్తులతో బ్యాంక్ వివరాలు, OTPలు, పాస్‌వర్డ్‌లు, గుర్తింపు పత్రాల కాపీలు వంటి సున్నితమైన సమాచారాన్ని పంచుకోకండి. లాటరీ విజేతలు అధీకృత మార్గాల ద్వారా మాత్రమే వ్యవహరించాలి.",
  },
  where: {
    title: "కేరళ లాటరీ బహుమతిని ఎక్కడ క్లెయిమ్ చేయాలి",
    body: "వేర్వేరు బహుమతి విభాగాలకు సమర్పణ విధానాలు వేర్వేరుగా ఉండవచ్చు కాబట్టి, బహుమతిని ఎక్కడ క్లెయిమ్ చేయాలో తెలుసుకోవడం చాలా అవసరం.",
    tableTitle: "బహుమతి మొత్తం ప్రకారం అధీకృత సమర్పణ కేంద్రాలు",
    tiers: [
      { amount: "₹5,000 వరకు బహుమతులు", desc: "రాష్ట్రవ్యాప్తంగా ఏదైనా అధీకృత కేరళ లాటరీ రిటైల్ ఏజెంట్ లేదా ఏజెన్సీ టికెట్ స్టాల్." },
      { amount: "₹5,001 నుంచి ₹1,00,000 వరకు బహుమతులు", desc: "కేరళలోని 14 జిల్లాల్లోని జిల్లా లాటరీ కార్యాలయాలు (DLO) లేదా సబ్-ట్రెజరీలు." },
      {
        amount: "₹1,00,000 కంటే ఎక్కువ బహుమతులు & బంపర్ 1వ బహుమతులు",
        desc: "తిరువనంతపురం వికాస్ భవన్‌లోని కేరళ రాష్ట్ర లాటరీల డైరెక్టరేట్ (Directorate of Kerala State Lotteries), లేదా అధీకృత జాతీయీకృత/షెడ్యూల్డ్ బ్యాంకుల ద్వారా.",
      },
    ],
    note: "కార్యాలయానికి వెళ్లే ముందు, క్లెయిమ్ చేయాల్సిన ప్రదేశం, కార్యాలయ పని వేళలు, అవసరమైన పత్రాలు, క్లెయిమ్ ఫారాలు, తనిఖీ నిబంధనలు, సమర్పణ గడువు గురించి ప్రస్తుత అధికారిక సూచనలను తనిఖీ చేయండి.",
  },
  deadline: {
    title: "కేరళ లాటరీ బహుమతి క్లెయిమ్ గడువు",
    body: "విజేతలు బహుమతి క్లెయిమ్ గడువుపై ప్రత్యేక శ్రద్ధ పెట్టాలి. డ్రా తర్వాత గెలిచిన టికెట్‌ను ఎక్కువ కాలం పక్కన పెట్టకూడదు.",
    limitTitle: "అధికారిక గడువు: 90 రోజులు",
    limitText:
      "గెలిచిన టికెట్లను సాధారణంగా డ్రా తేదీ నుంచి <b>90 రోజుల్లోపు</b> సమర్పించాలి. (కేరళ పేపర్ లాటరీల నిబంధనలకు (Kerala Paper Lotteries Rules) 2024 సవరణతో ఈ పరిమితి 30 నుంచి 90 రోజులకు పెరిగింది; ₹1 లక్ష లేదా అంతకంటే ఎక్కువ బహుమతికి తదుపరి 60 రోజుల్లోపు ఆలస్యంగా చేసే క్లెయిమ్‌కు ప్రభుత్వ విచక్షణ మేరకు ఇప్పటికీ చెల్లింపు జరగవచ్చు.)",
    note: "డ్రా రోజు నుంచే గెలిచిన టికెట్‌ను సురక్షితంగా ఉంచి, వీలైనంత త్వరగా క్లెయిమ్ ప్రక్రియ ప్రారంభించండి. అదనపు పత్రాలు లేదా తనిఖీ అవసరమైతే, చివరి క్షణం వరకు వేచి ఉండటం అనవసర సమస్యలకు దారితీస్తుంది.",
  },
  safely: {
    title: "కేరళ లాటరీ బహుమతిని సురక్షితంగా ఎలా క్లెయిమ్ చేయాలి",
    body: "బహుమతి క్లెయిమ్ చేసేటప్పుడు భద్రత మీ ప్రాధాన్యతల్లో ఒకటిగా ఉండాలి. లాటరీ విజేతలు కొన్నిసార్లు మోసాలకు, నకిలీ ఏజెంట్లకు, ముందస్తు చెల్లింపులు అడిగేవారికి లక్ష్యంగా మారతారు.",
    rulesTitle: "పాటించాల్సిన భద్రతా నియమాలు:",
    rules: [
      'మీ బహుమతిని "విడుదల" చేయించడానికి <b>తెలియని వ్యక్తికి ఎప్పుడూ డబ్బు చెల్లించకండి</b>. అధికారిక TDS ఆటోమేటిక్‌గా మినహాయించబడుతుంది.',
      "<b>OTPలను</b> లేదా ఆన్‌లైన్ బ్యాంకింగ్ పాస్‌వర్డ్‌లను <b>ఎవరితోనూ పంచుకోకండి</b>.",
      "<b>మీ అసలు టికెట్‌ను</b> అనధికార వ్యక్తికి లేదా కొరియర్ సేవ ద్వారా <b>పంపకండి</b>.",
      "అధికారిక మూలాలు, కేరళ ప్రభుత్వ గెజిట్ ద్వారా <b>లాటరీ సమాచారాన్ని నిర్ధారించుకోండి</b>.",
      "క్లెయిమ్ సమయంలో సమర్పించిన <b>ముఖ్యమైన పత్రాల కాపీలను ఉంచుకోండి</b>.",
      "ఏదైనా నిబంధన గురించి సందేహం ఉంటే <b>లాటరీ అధికారిని నేరుగా అడగండి</b>.",
    ],
  },
  verification: {
    title: "టికెట్ తనిఖీ సమయంలో ఏం జరుగుతుంది?",
    paragraphs: [
      "టికెట్ తనిఖీ క్లెయిమ్ విధానంలో ముఖ్యమైన భాగం. లాటరీ అధికారులు టికెట్ వివరాలను అధికారిక డ్రా రికార్డులతో పోల్చి, టికెట్ నిజమైనదో కాదో తనిఖీ చేయవచ్చు.",
      "లాటరీ పేరు, డ్రా నంబర్, సిరీస్, టికెట్ నంబర్, ఇతర ముద్రిత సమాచారం వంటి వివరాల కోసం టికెట్‌ను పరిశీలించవచ్చు. గుర్తింపు, సహాయక పత్రాలను కూడా తనిఖీ చేయవచ్చు.",
      "అందుకే విజేతలు అసలు టికెట్‌ను కాపాడుకోవాలి, దానిలో అనవసర మార్పులు చేయకూడదు.",
    ],
  },
  categories: {
    title: "వేర్వేరు బహుమతి విభాగాలకు కేరళ లాటరీ బహుమతిని ఎలా క్లెయిమ్ చేయాలి",
    paragraphs: [
      "బహుమతి విభాగాన్ని బట్టి ప్రక్రియ మారవచ్చు. పెద్ద బహుమతి కంటే చిన్న బహుమతికి సులభమైన విధానం ఉండవచ్చు. ఎక్కువ విలువైన బహుమతులకు సాధారణంగా అదనపు పత్రాలు, తనిఖీ ఉంటాయి.",
      "బహుమతి మొత్తం ఎంతైనా, విజేతలు ముందుగా తమ టికెట్‌ను నిర్ధారించుకుని, వర్తించే అధికారిక సూచనలను తనిఖీ చేయాలి.",
      "మూడవ పక్ష వెబ్‌సైట్లలోని సమాచారం పాతబడిపోవచ్చని గుర్తుంచుకోండి. ముఖ్యమైన నిబంధనలు, గడువులు, సమర్పణ సూచనలను ఎల్లప్పుడూ బాధ్యత గల అధికారితో నిర్ధారించుకోండి.",
    ],
  },
  checklist: {
    title: "బహుమతి క్లెయిమ్ చేసే ముందు చివరి చెక్‌లిస్ట్",
    body: "మీ క్లెయిమ్ సమర్పించే ముందు, ఇవన్నీ మీ దగ్గర ఉన్నాయని నిర్ధారించుకోండి:",
    items: [
      "వెనుకవైపు సంతకం, చిరునామా ఉన్న <b>అసలు గెలిచిన టికెట్</b>",
      "<b>చెల్లుబాటయ్యే గుర్తింపు పత్రాలు</b> (ఆధార్ / ఓటర్ ID / పాస్‌పోర్ట్)",
      "<b>PAN కార్డు</b> (TDS రికార్డుల కోసం కాపీ)",
      "<b>అవసరమైన బ్యాంక్ వివరాలు</b> (IFSC & ఖాతా నంబర్ ధృవీకరణ)",
      "<b>పూరించిన క్లెయిమ్ ఫారం</b> (సక్రమంగా సంతకం చేసినది)",
      "అధికారులు అడిగిన <b>సహాయక పత్రాలు</b>",
      "<b>ప్రస్తుత క్లెయిమ్ గడువును తనిఖీ చేశారు</b> (90 రోజుల్లోపు)",
      "మీ బహుమతి మొత్తానికి <b>సరైన క్లెయిమ్ ప్రదేశాన్ని నిర్ధారించుకున్నారు</b>",
    ],
    closing:
      "కేరళ లాటరీ బహుమతిని సరిగ్గా ఎలా క్లెయిమ్ చేయాలో తెలుసుకోవడం ప్రక్రియను సులభతరం చేసి, అనవసర ఆలస్యాలను నివారించడంలో సహాయపడుతుంది. అన్నింటికంటే ముఖ్యంగా, మీ గెలిచిన టికెట్, పత్రాలు, గడువులు, బహుమతి చెల్లింపు విషయంలో అధికారిక సూచనలపైనే ఆధారపడండి.",
    finalNote:
      "మీరు తరచుగా <home>కేరళ లాటరీ ఫలితం ఈరోజు</home> చూస్తుంటే, గెలిచిన నంబర్ కనుగొనడం మొదటి అడుగు మాత్రమేనని గుర్తుంచుకోండి. ఫలితాన్ని నిర్ధారించుకున్న తర్వాత, మీ టికెట్‌ను కాపాడుకుని, బహుమతి పొందడానికి సరైన అధికారిక క్లెయిమ్ విధానాన్ని పాటించండి.",
  },
};

const kn: ClaimPrizeCopy = {
  lead: "ಕೇರಳ ಲಾಟರಿ ಗೆಲ್ಲುವುದು ರೋಮಾಂಚಕ ಅನುಭವ. ಆದರೆ ಟಿಕೆಟ್ ಪರಿಶೀಲಿಸುವಷ್ಟೇ ಗೆದ್ದ ನಂತರ ಏನು ಮಾಡಬೇಕು ಎಂದು ತಿಳಿಯುವುದೂ ಮುಖ್ಯ. ಸಣ್ಣ ಬಹುಮಾನವಾಗಲಿ ದೊಡ್ಡ ಮೊತ್ತವಾಗಲಿ, ಬಹುಮಾನವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಪಡೆಯಲು ಸರಿಯಾದ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಅನುಸರಿಸಬೇಕು. ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನವನ್ನು ಹೇಗೆ ಕ್ಲೈಮ್ ಮಾಡುವುದು, ಯಾವ ದಾಖಲೆಗಳು ಬೇಕಾಗಬಹುದು, ಗೆದ್ದ ಟಿಕೆಟ್ ಅನ್ನು ಎಲ್ಲಿ ಸಲ್ಲಿಸಬೇಕು ಮತ್ತು ಕ್ಲೈಮ್ ಗಡುವಿನ ಬಗ್ಗೆ ಏನು ತಿಳಿದಿರಬೇಕು ಎಂಬುದನ್ನು ಈ ಮಾರ್ಗದರ್ಶಿ ವಿವರಿಸುತ್ತದೆ.",
  intro:
    "ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆ ಆರಂಭಿಸುವ ಮೊದಲು, ನಿಮ್ಮ ಟಿಕೆಟ್ ವಿವರಗಳು ಅಧಿಕೃತ ಡ್ರಾ ಫಲಿತಾಂಶಗಳೊಂದಿಗೆ ಹೊಂದುತ್ತವೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ನೀವು ನಿಯಮಿತವಾಗಿ <home>ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು</home> ನೋಡುತ್ತಿದ್ದರೆ, ಮುಂದಿನ ಹೆಜ್ಜೆ ಇಡುವ ಮೊದಲು ನಿಮ್ಮ ಟಿಕೆಟ್ ಸಂಖ್ಯೆಯನ್ನು ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಫಲಿತಾಂಶ ಮಾಹಿತಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ.",
  afterWinning: {
    title: "ಕೇರಳ ಲಾಟರಿ ಗೆದ್ದ ನಂತರ ಏನು ಮಾಡಬೇಕು",
    body: "ಗೆದ್ದ ಟಿಕೆಟ್ ಪತ್ತೆಯಾದ ನಂತರ ಮೊದಲ ಹೆಜ್ಜೆ ಮೂಲ ಟಿಕೆಟ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡುವುದು. ಅದನ್ನು ಮಡಚಬೇಡಿ, ಹಾಳುಮಾಡಬೇಡಿ, ಅನಗತ್ಯವಾಗಿ ಏನನ್ನೂ ಬರೆಯಬೇಡಿ ಅಥವಾ ತೇವಕ್ಕೆ ಒಡ್ಡಬೇಡಿ. ಕ್ಲೈಮ್ ಮಾಡುವಾಗ ಈ ಮೂಲ ಟಿಕೆಟ್ ಬಹಳ ಮುಖ್ಯ.",
    checkTitle: "🔍 ಕೆಳಗಿನ ಟಿಕೆಟ್ ವಿವರಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ:",
    checks: [
      "<b>ಲಾಟರಿ ಹೆಸರು ಮತ್ತು ಡ್ರಾ ಸಂಖ್ಯೆ:</b> ಇಂದಿನ ಡ್ರಾ ಅಧಿಸೂಚನೆಯೊಂದಿಗೆ ಹೊಂದುತ್ತದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      "<b>ಡ್ರಾ ದಿನಾಂಕ:</b> ಟಿಕೆಟ್‌ನ ಮುಂಭಾಗದಲ್ಲಿ ಮುದ್ರಿಸಿದ ದಿನಾಂಕವನ್ನು ಸರಿಯಾಗಿ ಪರಿಶೀಲಿಸಿ.",
      "<b>ಟಿಕೆಟ್ ಸಂಖ್ಯೆ:</b> ಪೂರ್ಣ ಅಕ್ಷರ ಸರಣಿ ಮತ್ತು ಆರು ಅಂಕಿಯ ಸಂಖ್ಯೆ.",
      "<b>ಬಹುಮಾನ ವರ್ಗ:</b> 1ನೇ ಬಹುಮಾನ, 2ನೇ, 3ನೇ, ಸಮಾಧಾನಕರ ಬಹುಮಾನ ಇತ್ಯಾದಿ.",
      "<b>ಸೀರಿಯಲ್ ಅಥವಾ ಸರಣಿ ವಿವರಗಳು:</b> ಭದ್ರತಾ ಕೋಡ್ ಮತ್ತು ಬಾರ್‌ಕೋಡ್ ಭಾಗ.",
      "<b>ಟಿಕೆಟ್ ಮೇಲೆ ಮುದ್ರಿಸಿದ ಮಾಹಿತಿ:</b> ಬದಲಾಯಿಸದ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಮುದ್ರೆ.",
    ],
    verify:
      "ಗೆದ್ದ ಸಂಖ್ಯೆಯನ್ನು ಅಧಿಕೃತ ಫಲಿತಾಂಶ ಅಧಿಸೂಚನೆಯೊಂದಿಗೂ ಪರಿಶೀಲಿಸಬೇಕು. ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು ಮೂಲಕ ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕಂಡುಬಂದಿದ್ದರೆ, ಟಿಕೆಟ್ ಗೆದ್ದಿದೆ ಎಂದು ಭಾವಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ಮೂಲದ ಮೂಲಕ ಅದನ್ನು ದೃಢೀಕರಿಸಿ.",
  },
  general: {
    title: "ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನವನ್ನು ಹೇಗೆ ಕ್ಲೈಮ್ ಮಾಡುವುದು",
    body: "ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನವನ್ನು ಕ್ಲೈಮ್ ಮಾಡುವ ವಿಧಾನ ಬಹುಮಾನದ ಮೌಲ್ಯ ಮತ್ತು ವರ್ಗವನ್ನು ಅವಲಂಬಿಸಿದೆ. ಸಣ್ಣ ಬಹುಮಾನಗಳಿಗೆ ಸರಳ ಪ್ರಕ್ರಿಯೆ ಇರಬಹುದು; ದೊಡ್ಡ ಬಹುಮಾನಗಳಿಗೆ ಹೆಚ್ಚುವರಿ ಪರಿಶೀಲನೆ ಮತ್ತು ದಾಖಲೆಗಳು ಬೇಕು.",
    steps: [
      { title: "ಗೆದ್ದ ಟಿಕೆಟ್ ಅನ್ನು ದೃಢೀಕರಿಸಿ", desc: "ಅಧಿಕೃತ ಗೆಜೆಟ್ ಪ್ರಕಟಣೆಯೊಂದಿಗೆ ಹೋಲಿಸಿ." },
      { title: "ಮೂಲ ಟಿಕೆಟ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡಿ", desc: "ಮಡಚಬೇಡಿ, ಸ್ಟೇಪಲ್ ಮಾಡಬೇಡಿ, ಬಾರ್‌ಕೋಡ್/ಶಾಯಿ ಅಳಿಸಬೇಡಿ." },
      { title: "ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ", desc: "PAN, ಆಧಾರ್/ಗುರುತಿನ ಚೀಟಿ, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್, ಫೋಟೋಗಳು." },
      { title: "ಅಗತ್ಯ ಕ್ಲೈಮ್ ಫಾರ್ಮ್‌ಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ", desc: "ಅಧಿಕೃತ Form VIII / ಕ್ಲೈಮ್ ರಸೀದಿ ಭರ್ತಿ ಮಾಡಿ." },
      { title: "ಸೂಕ್ತ ಅಧಿಕಾರಿಗೆ ಸಲ್ಲಿಸಿ", desc: "ಏಜೆನ್ಸಿ, ಜಿಲ್ಲಾ ಲಾಟರಿ ಕಚೇರಿ ಅಥವಾ ನಿರ್ದೇಶನಾಲಯ." },
      { title: "ಗುರುತು ಮತ್ತು ಟಿಕೆಟ್ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ", desc: "ಫೊರೆನ್ಸಿಕ್ ಮತ್ತು ಸೀರಿಯಲ್ ತಪಾಸಣೆಗಳು." },
      { title: "ಬಹುಮಾನ ಮೊತ್ತದ ಪ್ರಕ್ರಿಯೆಗಾಗಿ ಕಾಯಿರಿ", desc: "TDS ಕಡಿತದ ನಂತರ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ." },
    ],
    tip: "💡 ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆಗಳು ಮತ್ತು ಷರತ್ತುಗಳು ಬದಲಾಗಬಹುದು. ಆದ್ದರಿಂದ ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ (Kerala State Lotteries) ಅಧಿಕಾರಿಗಳು ಹೊರಡಿಸುವ ಇತ್ತೀಚಿನ ಸೂಚನೆಗಳನ್ನು ಯಾವಾಗಲೂ ಪಾಲಿಸಿ.",
  },
  process: {
    title: "ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನ ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆ",
    paragraphs: [
      "ಟಿಕೆಟ್ ನಿಜವಾದದ್ದು ಮತ್ತು ಕ್ಲೈಮ್ ಸಲ್ಲಿಸುವ ವ್ಯಕ್ತಿಗೇ ಸೇರಿದ್ದು ಎಂದು ಖಚಿತಪಡಿಸುವುದರೊಂದಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನ ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆ ಆರಂಭವಾಗುತ್ತದೆ. ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಇತರ ಅಗತ್ಯ ದಾಖಲೆಗಳೊಂದಿಗೆ ಮೂಲ ಗೆದ್ದ ಟಿಕೆಟ್ ಅನ್ನು ಹಾಜರುಪಡಿಸಬೇಕಾಗಬಹುದು.",
      "ಹೆಚ್ಚು ಮೌಲ್ಯದ ಬಹುಮಾನಗಳಿಗೆ, ಬಹುಮಾನ ಬಿಡುಗಡೆ ಮಾಡುವ ಮೊದಲು ಹೆಚ್ಚುವರಿ ಪರಿಶೀಲನೆ ಬೇಕಾಗಬಹುದು. ಆದ್ದರಿಂದ ವಿಜೇತರು ತಮ್ಮ ಮೂಲ ಟಿಕೆಟ್ ಅನ್ನು ಅಪರಿಚಿತರಿಗೆ ಅಥವಾ ಅನಧಿಕೃತ ಏಜೆಂಟರಿಗೆ ಕೊಡಬಾರದು.",
      "ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಕ್ಲೈಮ್ ಅರ್ಜಿ ಭರ್ತಿ ಮಾಡುವುದು ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಂಬಂಧಿತ ಮಾಹಿತಿ ನೀಡುವುದು ಸಹ ಈ ಪ್ರಕ್ರಿಯೆಯ ಭಾಗವಾಗಬಹುದು. ನಿಮ್ಮ ದಾಖಲೆಗಳಲ್ಲಿನ ಹೆಸರು ಮತ್ತು ಇತರ ವಿವರಗಳು ನಿಖರವಾಗಿವೆ ಮತ್ತು ಪರಸ್ಪರ ಹೊಂದುತ್ತವೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      "ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆಯ ಯಾವುದೇ ಭಾಗದ ಬಗ್ಗೆ ಸಂದೇಹವಿದ್ದರೆ, ಅನಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನಂಬದೆ ಸಂಬಂಧಿತ ಅಧಿಕೃತ ಲಾಟರಿ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    ],
  },
  documents: {
    title: "ಕೇರಳ ಲಾಟರಿ ಕ್ಲೈಮ್ ದಾಖಲೆಗಳು",
    body: "ಬಹುಮಾನ ಕ್ಲೈಮ್ ಮಾಡುವುದರ ಅತ್ಯಂತ ಮುಖ್ಯ ಭಾಗಗಳಲ್ಲಿ ಒಂದು ಸರಿಯಾದ ಕ್ಲೈಮ್ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುವುದು. ನಿಖರ ದಾಖಲೆಗಳು ಬಹುಮಾನದ ಮೊತ್ತ ಮತ್ತು ಪ್ರಸ್ತುತ ನಿಯಮಗಳನ್ನು ಅವಲಂಬಿಸಿರಬಹುದು.",
    items: [
      { label: "ಮೂಲ ಗೆದ್ದ ಟಿಕೆಟ್", desc: "ಹಿಂಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ವಿಳಾಸದೊಂದಿಗೆ ಸಹಿ ಮಾಡಿದ್ದು." },
      { label: "ಮಾನ್ಯ ಗುರುತಿನ ಪುರಾವೆ", desc: "ಆಧಾರ್ ಕಾರ್ಡ್, ಮತದಾರರ ID, ಪಾಸ್‌ಪೋರ್ಟ್ ಅಥವಾ ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್." },
      { label: "PAN ಕಾರ್ಡ್", desc: "Section 194B ಅಡಿಯಲ್ಲಿ ತೆರಿಗೆ ಕಡಿತಕ್ಕೆ (TDS) ಕಡ್ಡಾಯ." },
      { label: "ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು", desc: "ರದ್ದುಪಡಿಸಿದ ಚೆಕ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್‌ನ ಮೊದಲ ಪುಟದ ಪ್ರತಿ." },
      { label: "ಪಾಸ್‌ಪೋರ್ಟ್ ಗಾತ್ರದ ಫೋಟೋಗಳು", desc: "ದೃಢೀಕರಿಸಿದ 2 ಫೋಟೋಗಳು (ಗೆಜೆಟೆಡ್ ಅಧಿಕಾರಿ ಅಥವಾ ನೋಟರಿಯಿಂದ)." },
      { label: "ಭರ್ತಿ ಮಾಡಿದ ಕ್ಲೈಮ್ ಫಾರ್ಮ್", desc: "ಜಿಲ್ಲಾ ಲಾಟರಿ ಕಚೇರಿಗಳಲ್ಲಿ ಮತ್ತು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯ." },
    ],
    note: "ನಿಮ್ಮ ದಾಖಲೆಗಳು ಸ್ಪಷ್ಟ ಮತ್ತು ಮಾನ್ಯವಾಗಿವೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಬಹುಮಾನ ವರ್ಗಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಷರತ್ತುಗಳು ಬದಲಾಗಬಹುದಾದ್ದರಿಂದ, ಏನನ್ನಾದರೂ ಸಲ್ಲಿಸುವ ಮೊದಲು ಇತ್ತೀಚಿನ ಅಧಿಕೃತ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
  },
  prizeMoney: {
    title: "ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನದ ಹಣವನ್ನು ಹೇಗೆ ಕ್ಲೈಮ್ ಮಾಡುವುದು",
    paragraphs: [
      "ತಪ್ಪುಗಳಿಲ್ಲದೆ ಬಹುಮಾನದ ಹಣವನ್ನು ಹೇಗೆ ಕ್ಲೈಮ್ ಮಾಡುವುದು ಎಂದು ಅನೇಕ ವಿಜೇತರು ತಿಳಿಯಲು ಬಯಸುತ್ತಾರೆ. ಅಧಿಕೃತ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಅನುಸರಿಸುವುದು ಮತ್ತು ನಿಗದಿತ ಅವಧಿಯೊಳಗೆ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸುವುದು ಅತ್ಯಂತ ಮುಖ್ಯ.",
      "ದೊಡ್ಡ ಬಹುಮಾನಗಳಿಗೆ, ಪಾವತಿ ಅನುಮೋದನೆಗೆ ಮೊದಲು ಗೆದ್ದ ಟಿಕೆಟ್ ಮತ್ತು ಪೂರಕ ದಾಖಲೆಗಳ ಪರಿಶೀಲನೆ ನಡೆಯಬಹುದು. ನಂತರ ಬಹುಮಾನವನ್ನು ನಿಗದಿತ ಪಾವತಿ ವಿಧಾನದ ಮೂಲಕ (ವಿಜೇತರ ಪರಿಶೀಲಿತ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ RTGS/NEFT) ವರ್ಗಾಯಿಸಬಹುದು.",
    ],
    warningTitle: "ಭದ್ರತಾ ಎಚ್ಚರಿಕೆ",
    warning:
      "ನಿಮ್ಮ ಬಹುಮಾನವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಬಲ್ಲೆವು ಎಂದು ಹೇಳಿಕೊಳ್ಳುವ ಅಪರಿಚಿತರೊಂದಿಗೆ ಬ್ಯಾಂಕ್ ವಿವರಗಳು, OTPಗಳು, ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಅಥವಾ ಗುರುತಿನ ದಾಖಲೆಗಳ ಪ್ರತಿಗಳಂತಹ ಸೂಕ್ಷ್ಮ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಲಾಟರಿ ವಿಜೇತರು ಅಧಿಕೃತ ಮಾರ್ಗಗಳ ಮೂಲಕ ಮಾತ್ರ ವ್ಯವಹರಿಸಬೇಕು.",
  },
  where: {
    title: "ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನವನ್ನು ಎಲ್ಲಿ ಕ್ಲೈಮ್ ಮಾಡಬೇಕು",
    body: "ಬೇರೆ ಬೇರೆ ಬಹುಮಾನ ವರ್ಗಗಳಿಗೆ ಸಲ್ಲಿಕೆ ಪ್ರಕ್ರಿಯೆ ಬೇರೆಯಾಗಿರಬಹುದಾದ್ದರಿಂದ, ಬಹುಮಾನವನ್ನು ಎಲ್ಲಿ ಕ್ಲೈಮ್ ಮಾಡಬೇಕು ಎಂದು ತಿಳಿಯುವುದು ಅತ್ಯಗತ್ಯ.",
    tableTitle: "ಬಹುಮಾನ ಮೊತ್ತದ ಪ್ರಕಾರ ಅಧಿಕೃತ ಸಲ್ಲಿಕೆ ಕೇಂದ್ರಗಳು",
    tiers: [
      { amount: "₹5,000 ವರೆಗಿನ ಬಹುಮಾನಗಳು", desc: "ರಾಜ್ಯದಾದ್ಯಂತ ಯಾವುದೇ ಅಧಿಕೃತ ಕೇರಳ ಲಾಟರಿ ಚಿಲ್ಲರೆ ಏಜೆಂಟ್ ಅಥವಾ ಏಜೆನ್ಸಿ ಟಿಕೆಟ್ ಸ್ಟಾಲ್." },
      { amount: "₹5,001 ರಿಂದ ₹1,00,000 ವರೆಗಿನ ಬಹುಮಾನಗಳು", desc: "ಕೇರಳದ 14 ಜಿಲ್ಲೆಗಳಲ್ಲಿನ ಜಿಲ್ಲಾ ಲಾಟರಿ ಕಚೇರಿಗಳು (DLO) ಅಥವಾ ಉಪ-ಖಜಾನೆಗಳು (Sub-Treasuries)." },
      {
        amount: "₹1,00,000 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಬಹುಮಾನಗಳು ಮತ್ತು ಬಂಪರ್ 1ನೇ ಬಹುಮಾನಗಳು",
        desc: "ತಿರುವನಂತಪುರದ ವಿಕಾಸ್ ಭವನದಲ್ಲಿರುವ ಕೇರಳ ರಾಜ್ಯ ಲಾಟರಿ ನಿರ್ದೇಶನಾಲಯ (Directorate of Kerala State Lotteries), ಅಥವಾ ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಕೃತ/ಶೆಡ್ಯೂಲ್ಡ್ ಬ್ಯಾಂಕುಗಳ ಮೂಲಕ.",
      },
    ],
    note: "ಕಚೇರಿಗೆ ಹೋಗುವ ಮೊದಲು, ಕ್ಲೈಮ್ ಸ್ಥಳ, ಕಚೇರಿ ಕೆಲಸದ ಸಮಯ, ಅಗತ್ಯ ದಾಖಲೆಗಳು, ಕ್ಲೈಮ್ ಫಾರ್ಮ್‌ಗಳು, ಪರಿಶೀಲನಾ ಷರತ್ತುಗಳು ಮತ್ತು ಸಲ್ಲಿಕೆ ಗಡುವಿನ ಬಗ್ಗೆ ಪ್ರಸ್ತುತ ಅಧಿಕೃತ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
  },
  deadline: {
    title: "ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನ ಕ್ಲೈಮ್ ಗಡುವು",
    body: "ವಿಜೇತರು ಬಹುಮಾನ ಕ್ಲೈಮ್ ಗಡುವಿನ ಬಗ್ಗೆ ವಿಶೇಷ ಗಮನ ಕೊಡಬೇಕು. ಡ್ರಾ ನಂತರ ಗೆದ್ದ ಟಿಕೆಟ್ ಅನ್ನು ದೀರ್ಘಕಾಲ ಹಾಗೆಯೇ ಇಟ್ಟುಕೊಳ್ಳಬಾರದು.",
    limitTitle: "ಅಧಿಕೃತ ಗಡುವು: 90 ದಿನಗಳು",
    limitText:
      "ಗೆದ್ದ ಟಿಕೆಟ್‌ಗಳನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಡ್ರಾ ದಿನಾಂಕದಿಂದ <b>90 ದಿನಗಳೊಳಗೆ</b> ಸಲ್ಲಿಸಬೇಕು. (ಕೇರಳ ಪೇಪರ್ ಲಾಟರಿ ನಿಯಮಗಳಿಗೆ (Kerala Paper Lotteries Rules) 2024 ರ ತಿದ್ದುಪಡಿಯಿಂದ ಈ ಮಿತಿಯನ್ನು 30 ರಿಂದ 90 ದಿನಗಳಿಗೆ ಹೆಚ್ಚಿಸಲಾಯಿತು; ₹1 ಲಕ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಬಹುಮಾನಕ್ಕೆ ಮುಂದಿನ 60 ದಿನಗಳೊಳಗೆ ತಡವಾಗಿ ಮಾಡಿದ ಕ್ಲೈಮ್‌ಗೆ ಸರ್ಕಾರದ ವಿವೇಚನೆಯಂತೆ ಈಗಲೂ ಪಾವತಿ ಮಾಡಬಹುದು.)",
    note: "ಡ್ರಾ ದಿನದಿಂದಲೇ ಗೆದ್ದ ಟಿಕೆಟ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟು, ಆದಷ್ಟು ಬೇಗ ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆ ಆರಂಭಿಸಿ. ಹೆಚ್ಚುವರಿ ದಾಖಲೆಗಳು ಅಥವಾ ಪರಿಶೀಲನೆ ಬೇಕಾದರೆ, ಕೊನೆಯ ಕ್ಷಣದವರೆಗೆ ಕಾಯುವುದು ಅನಗತ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ಉಂಟುಮಾಡಬಹುದು.",
  },
  safely: {
    title: "ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಹೇಗೆ ಕ್ಲೈಮ್ ಮಾಡುವುದು",
    body: "ಬಹುಮಾನ ಕ್ಲೈಮ್ ಮಾಡುವಾಗ ಸುರಕ್ಷತೆ ನಿಮ್ಮ ಆದ್ಯತೆಗಳಲ್ಲಿ ಒಂದಾಗಿರಬೇಕು. ಲಾಟರಿ ವಿಜೇತರು ಕೆಲವೊಮ್ಮೆ ವಂಚನೆಗಳು, ನಕಲಿ ಏಜೆಂಟರು ಅಥವಾ ಮುಂಗಡ ಹಣ ಕೇಳುವವರ ಗುರಿಯಾಗುತ್ತಾರೆ.",
    rulesTitle: "ಪಾಲಿಸಬೇಕಾದ ಸುರಕ್ಷತಾ ನಿಯಮಗಳು:",
    rules: [
      'ನಿಮ್ಮ ಬಹುಮಾನವನ್ನು "ಬಿಡುಗಡೆ" ಮಾಡಿಸಲು <b>ಅಪರಿಚಿತ ವ್ಯಕ್ತಿಗೆ ಎಂದಿಗೂ ಹಣ ಕೊಡಬೇಡಿ</b>. ಅಧಿಕೃತ TDS ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಡಿತವಾಗುತ್ತದೆ.',
      "<b>OTPಗಳನ್ನು</b> ಅಥವಾ ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು <b>ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ</b>.",
      "<b>ನಿಮ್ಮ ಮೂಲ ಟಿಕೆಟ್ ಅನ್ನು</b> ಅನಧಿಕೃತ ವ್ಯಕ್ತಿಗೆ ಅಥವಾ ಕೊರಿಯರ್ ಸೇವೆಯ ಮೂಲಕ <b>ಕಳುಹಿಸಬೇಡಿ</b>.",
      "ಅಧಿಕೃತ ಮೂಲಗಳು ಮತ್ತು ಕೇರಳ ಸರ್ಕಾರದ ಗೆಜೆಟ್ ಮೂಲಕ <b>ಲಾಟರಿ ಮಾಹಿತಿಯನ್ನು ದೃಢೀಕರಿಸಿ</b>.",
      "ಕ್ಲೈಮ್ ಸಮಯದಲ್ಲಿ ಸಲ್ಲಿಸಿದ <b>ಮುಖ್ಯ ದಾಖಲೆಗಳ ಪ್ರತಿಗಳನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ</b>.",
      "ಯಾವುದೇ ಷರತ್ತಿನ ಬಗ್ಗೆ ಸಂದೇಹವಿದ್ದರೆ <b>ಲಾಟರಿ ಅಧಿಕಾರಿಯನ್ನು ನೇರವಾಗಿ ಕೇಳಿ</b>.",
    ],
  },
  verification: {
    title: "ಟಿಕೆಟ್ ಪರಿಶೀಲನೆಯ ಸಮಯದಲ್ಲಿ ಏನಾಗುತ್ತದೆ?",
    paragraphs: [
      "ಟಿಕೆಟ್ ಪರಿಶೀಲನೆ ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆಯ ಮುಖ್ಯ ಭಾಗ. ಲಾಟರಿ ಅಧಿಕಾರಿಗಳು ಟಿಕೆಟ್ ವಿವರಗಳನ್ನು ಅಧಿಕೃತ ಡ್ರಾ ದಾಖಲೆಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ, ಟಿಕೆಟ್ ನಿಜವಾದದ್ದೇ ಎಂದು ಪರಿಶೀಲಿಸಬಹುದು.",
      "ಲಾಟರಿ ಹೆಸರು, ಡ್ರಾ ಸಂಖ್ಯೆ, ಸರಣಿ, ಟಿಕೆಟ್ ಸಂಖ್ಯೆ ಮತ್ತು ಇತರ ಮುದ್ರಿತ ಮಾಹಿತಿಗಾಗಿ ಟಿಕೆಟ್ ಅನ್ನು ಪರೀಕ್ಷಿಸಬಹುದು. ಗುರುತಿನ ಮತ್ತು ಪೂರಕ ದಾಖಲೆಗಳನ್ನೂ ಪರಿಶೀಲಿಸಬಹುದು.",
      "ಅದಕ್ಕಾಗಿಯೇ ವಿಜೇತರು ಮೂಲ ಟಿಕೆಟ್ ಅನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಬೇಕು ಮತ್ತು ಅದರಲ್ಲಿ ಅನಗತ್ಯ ಬದಲಾವಣೆ ಮಾಡಬಾರದು.",
    ],
  },
  categories: {
    title: "ಬೇರೆ ಬೇರೆ ಬಹುಮಾನ ವರ್ಗಗಳಿಗೆ ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನವನ್ನು ಹೇಗೆ ಕ್ಲೈಮ್ ಮಾಡುವುದು",
    paragraphs: [
      "ಬಹುಮಾನ ವರ್ಗಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಪ್ರಕ್ರಿಯೆ ಬದಲಾಗಬಹುದು. ದೊಡ್ಡ ಬಹುಮಾನಕ್ಕಿಂತ ಸಣ್ಣ ಬಹುಮಾನಕ್ಕೆ ಸರಳ ಪ್ರಕ್ರಿಯೆ ಇರಬಹುದು. ಹೆಚ್ಚು ಮೌಲ್ಯದ ಬಹುಮಾನಗಳಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚುವರಿ ದಾಖಲೆಗಳು ಮತ್ತು ಪರಿಶೀಲನೆ ಇರುತ್ತದೆ.",
      "ಬಹುಮಾನದ ಮೊತ್ತ ಎಷ್ಟೇ ಇರಲಿ, ವಿಜೇತರು ಮೊದಲು ತಮ್ಮ ಟಿಕೆಟ್ ಅನ್ನು ದೃಢೀಕರಿಸಿ, ಅನ್ವಯವಾಗುವ ಅಧಿಕೃತ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಬೇಕು.",
      "ಮೂರನೇ ವ್ಯಕ್ತಿಗಳ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿನ ಮಾಹಿತಿ ಹಳೆಯದಾಗಬಹುದು ಎಂಬುದನ್ನು ನೆನಪಿಡಿ. ಮುಖ್ಯ ಷರತ್ತುಗಳು, ಗಡುವುಗಳು ಮತ್ತು ಸಲ್ಲಿಕೆ ಸೂಚನೆಗಳನ್ನು ಯಾವಾಗಲೂ ಜವಾಬ್ದಾರಿಯುತ ಅಧಿಕಾರಿಯೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    ],
  },
  checklist: {
    title: "ಬಹುಮಾನ ಕ್ಲೈಮ್ ಮಾಡುವ ಮೊದಲು ಅಂತಿಮ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ",
    body: "ನಿಮ್ಮ ಕ್ಲೈಮ್ ಸಲ್ಲಿಸುವ ಮೊದಲು, ಇವೆಲ್ಲವೂ ನಿಮ್ಮ ಬಳಿ ಇವೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ:",
    items: [
      "ಹಿಂಭಾಗದಲ್ಲಿ ಸಹಿ ಮತ್ತು ವಿಳಾಸವಿರುವ <b>ಮೂಲ ಗೆದ್ದ ಟಿಕೆಟ್</b>",
      "<b>ಮಾನ್ಯ ಗುರುತಿನ ದಾಖಲೆಗಳು</b> (ಆಧಾರ್ / ಮತದಾರರ ID / ಪಾಸ್‌ಪೋರ್ಟ್)",
      "<b>PAN ಕಾರ್ಡ್</b> (TDS ದಾಖಲೆಗಳಿಗಾಗಿ ಪ್ರತಿ)",
      "<b>ಅಗತ್ಯ ಬ್ಯಾಂಕ್ ವಿವರಗಳು</b> (IFSC ಮತ್ತು ಖಾತೆ ಸಂಖ್ಯೆ ಪರಿಶೀಲನೆ)",
      "<b>ಭರ್ತಿ ಮಾಡಿದ ಕ್ಲೈಮ್ ಫಾರ್ಮ್</b> (ಸರಿಯಾಗಿ ಸಹಿ ಮಾಡಿದ್ದು)",
      "ಅಧಿಕಾರಿಗಳು ಕೇಳಿದ <b>ಪೂರಕ ದಾಖಲೆಗಳು</b>",
      "<b>ಪ್ರಸ್ತುತ ಕ್ಲೈಮ್ ಗಡುವನ್ನು ಪರಿಶೀಲಿಸಿದ್ದೀರಿ</b> (90 ದಿನಗಳೊಳಗೆ)",
      "ನಿಮ್ಮ ಬಹುಮಾನ ಮೊತ್ತಕ್ಕೆ <b>ಸರಿಯಾದ ಕ್ಲೈಮ್ ಸ್ಥಳವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಂಡಿದ್ದೀರಿ</b>",
    ],
    closing:
      "ಕೇರಳ ಲಾಟರಿ ಬಹುಮಾನವನ್ನು ಸರಿಯಾಗಿ ಹೇಗೆ ಕ್ಲೈಮ್ ಮಾಡುವುದು ಎಂದು ತಿಳಿದಿದ್ದರೆ ಪ್ರಕ್ರಿಯೆ ಸುಲಭವಾಗುತ್ತದೆ ಮತ್ತು ಅನಗತ್ಯ ವಿಳಂಬ ತಪ್ಪುತ್ತದೆ. ಎಲ್ಲಕ್ಕಿಂತ ಮುಖ್ಯವಾಗಿ, ನಿಮ್ಮ ಗೆದ್ದ ಟಿಕೆಟ್, ದಾಖಲೆಗಳು, ಗಡುವುಗಳು ಮತ್ತು ಬಹುಮಾನ ಪಾವತಿಯ ವಿಷಯದಲ್ಲಿ ಅಧಿಕೃತ ಸೂಚನೆಗಳನ್ನೇ ನಂಬಿ.",
    finalNote:
      "ನೀವು ನಿಯಮಿತವಾಗಿ <home>ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು</home> ನೋಡುತ್ತಿದ್ದರೆ, ಗೆದ್ದ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯುವುದು ಮೊದಲ ಹೆಜ್ಜೆ ಮಾತ್ರ ಎಂಬುದನ್ನು ನೆನಪಿಡಿ. ಫಲಿತಾಂಶ ದೃಢಪಟ್ಟ ನಂತರ, ನಿಮ್ಮ ಟಿಕೆಟ್ ಅನ್ನು ಕಾಪಾಡಿಕೊಂಡು ಬಹುಮಾನ ಪಡೆಯಲು ಸೂಕ್ತ ಅಧಿಕೃತ ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಅನುಸರಿಸಿ.",
  },
};

const bn: ClaimPrizeCopy = {
  lead: "কেরালা লটারি জেতা একটি রোমাঞ্চকর অভিজ্ঞতা, তবে টিকিট মেলানোর মতোই জেতার পরে কী করতে হবে তা জানাও সমান জরুরি। ছোট পুরস্কার হোক বা বড় অঙ্ক, পুরস্কার নিরাপদে পেতে সঠিক পদ্ধতি মেনে চলতে হবে। কেরালা লটারির পুরস্কার কীভাবে দাবি করবেন, কোন কোন নথি লাগতে পারে, জেতা টিকিট কোথায় জমা দেবেন এবং দাবির সময়সীমা নিয়ে কী জানা দরকার, এই গাইডে তা ব্যাখ্যা করা হয়েছে।",
  intro:
    "দাবির প্রক্রিয়া শুরু করার আগে নিশ্চিত হয়ে নিন যে আপনার টিকিটের বিবরণ সরকারি ড্র-এর ফলের সঙ্গে মিলছে। আপনি যদি নিয়মিত <home>কেরালা লটারি রেজাল্ট আজ</home> দেখেন, তবে পরের পদক্ষেপ নেওয়ার আগে সবসময় আপনার টিকিট নম্বর সরকারি ফলের তথ্যের সঙ্গে মিলিয়ে নিন।",
  afterWinning: {
    title: "কেরালা লটারি জেতার পরে কী করবেন",
    body: "জেতা টিকিট পাওয়ার পর প্রথম কাজ হলো আসল টিকিটটি নিরাপদে রাখা। টিকিট ভাঁজ করবেন না, নষ্ট করবেন না, অপ্রয়োজনে কিছু লিখবেন না বা আর্দ্রতার সংস্পর্শে আনবেন না। দাবি করার সময় এই আসল টিকিটটিই সবচেয়ে গুরুত্বপূর্ণ।",
    checkTitle: "🔍 টিকিটের নিচের বিবরণগুলো মন দিয়ে মিলিয়ে নিন:",
    checks: [
      "<b>লটারির নাম ও ড্র নম্বর:</b> আজকের ড্র-এর বিজ্ঞপ্তির সঙ্গে মিলছে কি না নিশ্চিত করুন।",
      "<b>ড্র-এর তারিখ:</b> টিকিটের সামনে ছাপা তারিখটি ঠিকভাবে মিলিয়ে নিন।",
      "<b>টিকিট নম্বর:</b> পুরো অক্ষর সিরিজ ও ছয় অঙ্কের নম্বর।",
      "<b>পুরস্কারের বিভাগ:</b> 1ম পুরস্কার, 2য়, 3য়, সান্ত্বনা পুরস্কার ইত্যাদি।",
      "<b>সিরিয়াল বা সিরিজের বিবরণ:</b> নিরাপত্তা কোড ও বারকোড অংশ।",
      "<b>টিকিটে ছাপা তথ্য:</b> অপরিবর্তিত সরকারি সিলমোহর।",
    ],
    verify:
      "জেতা নম্বরটি সরকারি ফল বিজ্ঞপ্তির সঙ্গেও মিলিয়ে নেওয়া উচিত। কেরালা লটারি রেজাল্ট আজ থেকে যদি আপনি নম্বরটি পেয়ে থাকেন, তবে টিকিট জিতেছে ধরে নেওয়ার আগে কোনো সরকারি সূত্র থেকে তা যাচাই করুন।",
  },
  general: {
    title: "কেরালা লটারির পুরস্কার কীভাবে দাবি করবেন",
    body: "কেরালা লটারির পুরস্কার দাবির পদ্ধতি পুরস্কারের মূল্য ও বিভাগের ওপর নির্ভর করে। ছোট পুরস্কারের প্রক্রিয়া সহজ হতে পারে, আর বড় পুরস্কারের জন্য বাড়তি যাচাই ও নথি লাগে।",
    steps: [
      { title: "জেতা টিকিট যাচাই করুন", desc: "সরকারি গেজেট প্রকাশনার সঙ্গে মিলিয়ে নিন।" },
      { title: "আসল টিকিট নিরাপদে রাখুন", desc: "ভাঁজ করবেন না, স্টেপল করবেন না, বারকোড/কালি নষ্ট করবেন না।" },
      { title: "প্রয়োজনীয় নথি তৈরি রাখুন", desc: "PAN, আধার/পরিচয়পত্র, ব্যাঙ্ক পাসবুক, ছবি।" },
      { title: "প্রয়োজনীয় দাবি ফর্ম পূরণ করুন", desc: "সরকারি Form VIII / দাবির রসিদ পূরণ করুন।" },
      { title: "যথাযথ কর্তৃপক্ষের কাছে জমা দিন", desc: "এজেন্সি, জেলা লটারি অফিস বা অধিদপ্তর।" },
      { title: "পরিচয় ও টিকিট যাচাই সম্পূর্ণ করুন", desc: "ফরেনসিক ও সিরিয়াল পরীক্ষা।" },
      { title: "পুরস্কারের অর্থ প্রক্রিয়ার জন্য অপেক্ষা করুন", desc: "TDS কাটার পরে সরাসরি ব্যাঙ্ক অ্যাকাউন্টে।" },
    ],
    tip: "💡 দাবির পদ্ধতি ও শর্ত বদলাতে পারে, তাই কেরালা রাজ্য লটারি (Kerala State Lotteries) কর্তৃপক্ষের জারি করা সর্বশেষ নির্দেশ সবসময় মেনে চলুন।",
  },
  process: {
    title: "কেরালা লটারির পুরস্কার দাবির প্রক্রিয়া",
    paragraphs: [
      "টিকিটটি আসল এবং দাবি জমাকারী ব্যক্তিরই, এটি নিশ্চিত করার মধ্য দিয়েই সাধারণত কেরালা লটারির পুরস্কার দাবির প্রক্রিয়া শুরু হয়। পরিচয়পত্র ও অন্যান্য প্রয়োজনীয় নথির সঙ্গে আসল জেতা টিকিট দেখাতে হতে পারে।",
      "বেশি মূল্যের পুরস্কারের ক্ষেত্রে পুরস্কার ছাড়ার আগে বাড়তি যাচাইয়ের প্রয়োজন হতে পারে। তাই বিজয়ীদের উচিত আসল টিকিট অচেনা লোক বা অননুমোদিত এজেন্টের হাতে না দেওয়া।",
      "প্রয়োজন হলে দাবির আবেদন পূরণ করা ও ব্যাঙ্ক-সংক্রান্ত তথ্য দেওয়াও এই প্রক্রিয়ার অংশ হতে পারে। আপনার নথিতে নাম ও অন্যান্য বিবরণ সঠিক ও পরস্পরের সঙ্গে সামঞ্জস্যপূর্ণ কি না নিশ্চিত করুন।",
      "দাবির প্রক্রিয়ার কোনো অংশ নিয়ে সন্দেহ থাকলে শুধু বেসরকারি ওয়েবসাইটের তথ্যের ওপর ভরসা না করে সংশ্লিষ্ট সরকারি লটারি অফিস বা কর্তৃপক্ষের সঙ্গে যোগাযোগ করুন।",
    ],
  },
  documents: {
    title: "কেরালা লটারির দাবির নথি",
    body: "পুরস্কার দাবির সবচেয়ে গুরুত্বপূর্ণ অংশগুলোর একটি হলো সঠিক দাবির নথি তৈরি রাখা। ঠিক কোন নথি লাগবে তা পুরস্কারের অঙ্ক ও বর্তমান নিয়মের ওপর নির্ভর করতে পারে।",
    items: [
      { label: "আসল জেতা টিকিট", desc: "পেছনে আপনার নাম ও ঠিকানা লিখে সই করা।" },
      { label: "বৈধ পরিচয়ের প্রমাণ", desc: "আধার কার্ড, ভোটার ID, পাসপোর্ট বা ড্রাইভিং লাইসেন্স।" },
      { label: "PAN কার্ড", desc: "Section 194B অনুযায়ী কর কর্তনের (TDS) জন্য বাধ্যতামূলক।" },
      { label: "ব্যাঙ্ক অ্যাকাউন্টের বিবরণ", desc: "বাতিল করা চেক বা ব্যাঙ্ক পাসবুকের প্রথম পাতার কপি।" },
      { label: "পাসপোর্ট সাইজের ছবি", desc: "প্রত্যয়িত 2টি ছবি (গেজেটেড অফিসার বা নোটারি দ্বারা)।" },
      { label: "পূরণ করা দাবি ফর্ম", desc: "জেলা লটারি অফিসে ও অনলাইনে পাওয়া যায়।" },
    ],
    note: "আপনার নথিগুলো স্পষ্ট ও বৈধ কি না নিশ্চিত করুন। পুরস্কারের বিভাগ অনুযায়ী শর্ত বদলাতে পারে, তাই কিছু জমা দেওয়ার আগে সর্বশেষ সরকারি নির্দেশ দেখে নিন।",
  },
  prizeMoney: {
    title: "কেরালা লটারির পুরস্কারের টাকা কীভাবে দাবি করবেন",
    paragraphs: [
      "ভুল না করে কীভাবে পুরস্কারের টাকা দাবি করা যায়, অনেক বিজয়ীই তা জানতে চান। সবচেয়ে জরুরি হলো সরকারি পদ্ধতি মেনে চলা এবং নির্ধারিত সময়ের মধ্যে নথি জমা দেওয়া।",
      "বড় পুরস্কারের ক্ষেত্রে অর্থ অনুমোদনের আগে জেতা টিকিট ও সহায়ক নথি যাচাই করা হতে পারে। এরপর নির্ধারিত পদ্ধতিতে (বিজয়ীর যাচাই করা ব্যাঙ্ক অ্যাকাউন্টে সরাসরি RTGS/NEFT) পুরস্কারের অর্থ পাঠানো হতে পারে।",
    ],
    warningTitle: "নিরাপত্তা সতর্কতা",
    warning:
      "যে অচেনা লোকেরা আপনার পুরস্কার পাইয়ে দেওয়ার দাবি করে, তাদের সঙ্গে ব্যাঙ্কের বিবরণ, OTP, পাসওয়ার্ড বা পরিচয়পত্রের কপির মতো সংবেদনশীল তথ্য শেয়ার করবেন না। লটারি বিজয়ীদের কেবল অনুমোদিত মাধ্যমেই লেনদেন করা উচিত।",
  },
  where: {
    title: "কেরালা লটারির পুরস্কার কোথায় দাবি করবেন",
    body: "বিভিন্ন পুরস্কার বিভাগের জন্য জমা দেওয়ার পদ্ধতি আলাদা হতে পারে, তাই পুরস্কার কোথায় দাবি করতে হবে তা জানা জরুরি।",
    tableTitle: "পুরস্কারের অঙ্ক অনুযায়ী অনুমোদিত জমা কেন্দ্র",
    tiers: [
      { amount: "₹5,000 পর্যন্ত পুরস্কার", desc: "রাজ্যের যেকোনো অনুমোদিত কেরালা লটারি খুচরা এজেন্ট বা এজেন্সির টিকিট স্টল।" },
      { amount: "₹5,001 থেকে ₹1,00,000 পর্যন্ত পুরস্কার", desc: "কেরালার 14টি জেলার জেলা লটারি অফিস (DLO) বা উপ-ট্রেজারি (Sub-Treasuries)।" },
      {
        amount: "₹1,00,000-এর বেশি পুরস্কার ও বাম্পারের 1ম পুরস্কার",
        desc: "তিরুবনন্তপুরমের বিকাশ ভবনে কেরালা রাজ্য লটারি অধিদপ্তর (Directorate of Kerala State Lotteries), অথবা অনুমোদিত রাষ্ট্রায়ত্ত/তফসিলি ব্যাঙ্কের মাধ্যমে।",
      },
    ],
    note: "কোনো অফিসে যাওয়ার আগে দাবির স্থান, অফিসের কাজের সময়, প্রয়োজনীয় নথি, দাবি ফর্ম, যাচাইয়ের শর্ত এবং জমার শেষ তারিখ সম্পর্কে বর্তমান সরকারি নির্দেশ দেখে নিন।",
  },
  deadline: {
    title: "কেরালা লটারির পুরস্কার দাবির সময়সীমা",
    body: "বিজয়ীদের পুরস্কার দাবির সময়সীমার দিকে বিশেষ নজর দেওয়া উচিত। ড্র-এর পরে জেতা টিকিট দীর্ঘ সময় ফেলে রাখা ঠিক নয়।",
    limitTitle: "সরকারি সময়সীমা: 90 দিন",
    limitText:
      "জেতা টিকিট সাধারণত ড্র-এর তারিখ থেকে <b>90 দিনের মধ্যে</b> জমা দিতে হয়। (কেরালা পেপার লটারি নিয়মাবলির (Kerala Paper Lotteries Rules) 2024 সালের সংশোধনীতে এই সীমা 30 থেকে বাড়িয়ে 90 দিন করা হয়েছে; ₹1 লাখ বা তার বেশি পুরস্কারের ক্ষেত্রে পরবর্তী 60 দিনের মধ্যে দেরিতে করা দাবি সরকারের বিবেচনায় এখনও প্রদান করা হতে পারে।)",
    note: "ড্র-এর দিন থেকেই জেতা টিকিট নিরাপদে রাখুন এবং যত তাড়াতাড়ি সম্ভব দাবির প্রক্রিয়া শুরু করুন। বাড়তি নথি বা যাচাইয়ের দরকার হলে শেষ মুহূর্ত পর্যন্ত অপেক্ষা করলে অযথা সমস্যা হতে পারে।",
  },
  safely: {
    title: "কেরালা লটারির পুরস্কার নিরাপদে কীভাবে দাবি করবেন",
    body: "পুরস্কার দাবির সময় নিরাপত্তাকে অগ্রাধিকার দিতে হবে। লটারি বিজয়ীরা কখনও কখনও প্রতারণা, ভুয়া এজেন্ট বা অগ্রিম টাকা চাওয়া লোকেদের লক্ষ্য হয়ে ওঠেন।",
    rulesTitle: "যে নিরাপত্তা নিয়মগুলো মানবেন:",
    rules: [
      'পুরস্কার "ছাড়ানোর" জন্য <b>কখনও কোনো অচেনা ব্যক্তিকে টাকা দেবেন না</b>। সরকারি TDS স্বয়ংক্রিয়ভাবে কাটা হয়।',
      "<b>OTP</b> বা অনলাইন ব্যাঙ্কিং পাসওয়ার্ড <b>কারও সঙ্গে শেয়ার করবেন না</b>।",
      "<b>আপনার আসল টিকিট</b> কোনো অননুমোদিত ব্যক্তিকে বা কুরিয়ার পরিষেবায় <b>পাঠাবেন না</b>।",
      "সরকারি সূত্র ও কেরালা সরকারের গেজেট থেকে <b>লটারির তথ্য যাচাই করুন</b>।",
      "দাবির সময় জমা দেওয়া <b>গুরুত্বপূর্ণ নথির কপি রেখে দিন</b>।",
      "কোনো শর্ত নিয়ে সন্দেহ থাকলে <b>সরাসরি লটারি কর্তৃপক্ষকে জিজ্ঞাসা করুন</b>।",
    ],
  },
  verification: {
    title: "টিকিট যাচাইয়ের সময় কী হয়?",
    paragraphs: [
      "টিকিট যাচাই দাবির প্রক্রিয়ার একটি গুরুত্বপূর্ণ অংশ। লটারি কর্তৃপক্ষ টিকিটের বিবরণ সরকারি ড্র-এর নথির সঙ্গে মিলিয়ে দেখতে পারে এবং টিকিটটি আসল কি না যাচাই করতে পারে।",
      "লটারির নাম, ড্র নম্বর, সিরিজ, টিকিট নম্বর ও অন্যান্য ছাপা তথ্যের জন্য টিকিট পরীক্ষা করা হতে পারে। পরিচয় ও সহায়ক নথিও যাচাই করা হতে পারে।",
      "এই কারণেই বিজয়ীদের আসল টিকিট সুরক্ষিত রাখা উচিত এবং তাতে অপ্রয়োজনীয় কোনো পরিবর্তন করা উচিত নয়।",
    ],
  },
  categories: {
    title: "বিভিন্ন পুরস্কার বিভাগে কেরালা লটারির পুরস্কার কীভাবে দাবি করবেন",
    paragraphs: [
      "পুরস্কারের বিভাগ অনুযায়ী প্রক্রিয়া আলাদা হতে পারে। বড় পুরস্কারের চেয়ে ছোট পুরস্কারের পদ্ধতি সহজ হতে পারে। বেশি মূল্যের পুরস্কারে সাধারণত বাড়তি নথি ও যাচাই লাগে।",
      "পুরস্কারের অঙ্ক যা-ই হোক, বিজয়ীদের প্রথমে টিকিট নিশ্চিত করা এবং প্রযোজ্য সরকারি নির্দেশ দেখে নেওয়া উচিত।",
      "মনে রাখবেন, তৃতীয় পক্ষের ওয়েবসাইটের তথ্য পুরোনো হয়ে যেতে পারে। গুরুত্বপূর্ণ শর্ত, সময়সীমা ও জমা দেওয়ার নির্দেশ সবসময় দায়িত্বপ্রাপ্ত কর্তৃপক্ষের কাছ থেকে নিশ্চিত করুন।",
    ],
  },
  checklist: {
    title: "পুরস্কার দাবির আগে শেষ চেকলিস্ট",
    body: "দাবি জমা দেওয়ার আগে নিশ্চিত করুন যে আপনার কাছে এগুলো আছে:",
    items: [
      "পেছনে সই ও ঠিকানা সহ <b>আসল জেতা টিকিট</b>",
      "<b>বৈধ পরিচয়পত্র</b> (আধার / ভোটার ID / পাসপোর্ট)",
      "<b>PAN কার্ড</b> (TDS রেকর্ডের জন্য কপি)",
      "<b>প্রয়োজনীয় ব্যাঙ্কের বিবরণ</b> (IFSC ও অ্যাকাউন্ট নম্বর যাচাই)",
      "<b>পূরণ করা দাবি ফর্ম</b> (যথাযথভাবে সই করা)",
      "কর্তৃপক্ষের চাওয়া <b>সহায়ক নথি</b>",
      "<b>বর্তমান দাবির সময়সীমা যাচাই করেছেন</b> (90 দিনের মধ্যে)",
      "আপনার পুরস্কারের অঙ্কের জন্য <b>সঠিক দাবির স্থান নিশ্চিত করেছেন</b>",
    ],
    closing:
      "কেরালা লটারির পুরস্কার সঠিকভাবে কীভাবে দাবি করতে হয় তা জানলে প্রক্রিয়া সহজ হয় এবং অযথা দেরি এড়ানো যায়। সবচেয়ে জরুরি কথা, জেতা টিকিট, নথি, সময়সীমা ও পুরস্কারের অর্থ নিয়ে কাজ করার সময় শুধু সরকারি নির্দেশের ওপরই ভরসা করুন।",
    finalNote:
      "আপনি যদি নিয়মিত <home>কেরালা লটারি রেজাল্ট আজ</home> দেখেন, তবে মনে রাখবেন জেতা নম্বর খুঁজে পাওয়া কেবল প্রথম ধাপ। ফল নিশ্চিত হওয়ার পর টিকিট সুরক্ষিত রাখুন এবং পুরস্কার পেতে যথাযথ সরকারি দাবির পদ্ধতি অনুসরণ করুন।",
  },
};

export const CLAIM_PRIZE_COPY: Record<Locale, ClaimPrizeCopy> = { en, ml, ta, hi, te, kn, bn };
