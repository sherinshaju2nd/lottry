import type { Locale } from "@/lib/i18n/config";

/**
 * Body text of the "what-happens-if-you-lose-kerala-lottery-ticket" guide (components/blog/LostTicketGuideContent.tsx).
 * Rich tags: <result>…</result> link to the results home page, <claim>…</claim> link to the prize claim guide.
 * `photocopy.proofs[0]` is the only accepted proof (the original ticket).
 */
const en = {
  lead: "Winning a Kerala lottery prize can be an exciting moment. However, losing your ticket after purchasing it can create a serious problem, especially if the ticket has a winning number. Many people keep their lottery tickets in their wallets, pockets or bags. Sometimes, they forget where they placed them or accidentally throw them away.",
  questions:
    "But what happens if you lose your ticket before claiming the prize? Can you still receive the winning amount? Is a photocopy enough to prove that you purchased the ticket?",
  introOutro:
    "If you are facing this situation, it is important to understand the rules before taking any action. Here is what you should know about lost tickets, prize claims and the steps you can take to protect yourself.",
  whatHappens: {
    title: "What Happens If You Lose Your Kerala Lottery Ticket?",
    paragraphs: [
      "If you lose your winning ticket, claiming the prize becomes very difficult. The original physical ticket is an important requirement for the Kerala lottery prize claim process. The lottery department checks the original ticket to confirm its details and verify that it is genuine.",
      "According to the Kerala Paper Lotteries (Regulation) Rules, 2005, the original winning ticket must be surrendered to the concerned lottery office. The ticket is also checked against official records before the prize money is released.",
    ],
    warning:
      "Simply knowing the winning number is not enough. You must present the original ticket to complete the claim process.",
    closing:
      "For this reason, always keep your ticket in a safe place after purchasing it. Losing it can put your prize at risk, even if you have checked the <result>Kerala lottery result</result> and confirmed that the number has won.",
  },
  canStillClaim: {
    title: "Lost Kerala Lottery Ticket: Can You Still Claim the Prize?",
    paragraphs: [
      "One of the most common questions among lottery buyers is whether they can receive the prize after losing their ticket.",
      "Unfortunately, there is no standard replacement procedure for a lost Kerala lottery ticket under the published prize claim rules. The department requires the original winning ticket as proof of the claim.",
      "For example, imagine that you purchased a ticket for a weekly Kerala lottery draw. After checking the result, you discover that your number has won a prize. However, you cannot find the ticket anywhere. Even if you remember the ticket number, series and draw date, these details do not replace the original ticket.",
      "If you are in this situation, contact the nearest District Lottery Office immediately. Explain what happened and provide any information you have. The officials can guide you on the available procedures, but you should not assume that the prize will be approved without the original ticket.",
    ],
  },
  whatToDo: {
    title: "What to Do If Lottery Ticket Is Lost?",
    intro: "If your ticket is missing, do not panic. Take the following steps as soon as possible.",
    steps: [
      {
        title: "Search for the ticket carefully",
        desc: "Check your wallet, handbag, clothes, vehicle and other places where you usually keep important documents. Sometimes the ticket is misplaced rather than permanently lost.",
      },
      {
        title: "Check your ticket details",
        desc: "If you have a photograph or note of the ticket, check the lottery name, draw number, series and ticket number. These details help you explain the situation to the officials.",
      },
      {
        title: "Contact the lottery office",
        desc: "Visit or contact your nearest District Lottery Office. Explain when and where you bought the ticket and when you noticed it was missing. Ask whether any official procedure applies.",
      },
      {
        title: "Report theft if necessary",
        desc: "If you believe the ticket was stolen, consider filing a police complaint and keep a copy. A complaint does not automatically replace the original ticket or guarantee prize payment.",
      },
      {
        title: "Keep all available proof",
        desc: "Save photographs, purchase-related messages and other records. They can support your explanation, but they are not a substitute for the original ticket.",
      },
    ],
    closing: "Taking these steps quickly can help you understand your options and avoid further problems.",
  },
  withoutTicket: {
    title: "Can I Claim Kerala Lottery Prize Without Ticket?",
    paragraphs: [
      "Generally, you cannot complete a Kerala lottery prize claim without submitting the original winning ticket.",
      "The lottery department needs to verify the ticket before approving payment. It checks the ticket details and security features to confirm that the claim is genuine.",
      "Even if you have memorised the winning number or downloaded the official result PDF, these details alone cannot establish ownership of the physical ticket.",
    ],
    warning:
      "If the ticket is permanently lost, contact the lottery department for official guidance. Do not depend on unofficial promises from agents or other people who claim they can arrange payment without the original ticket.",
  },
  photocopy: {
    title: "Can I Claim Lottery Prize With a Photocopy?",
    paragraphs: [
      "A photocopy can be useful, but it cannot replace the original winning ticket.",
      "Under the prize claim requirements, a photocopy of both sides of the ticket is included among the supporting documents for certain claims. However, the original ticket must also be surrendered. For example, if you have a winning ticket worth a large amount, you may need to submit the original ticket along with a photocopy, identity documents, photographs and the prescribed claim receipt.",
    ],
    closing:
      "A photocopy helps the officials keep a record of the ticket. It does not give you the same right to claim the prize as the original. The same applies to a mobile photograph or screenshot.",
    proofs: [
      { item: "Original physical ticket", note: "Required for every prize claim" },
      { item: "Photocopy (both sides)", note: "Supporting document only, alongside the original" },
      { item: "Mobile photo or screenshot", note: "Helps you remember details, does not guarantee payment" },
      { item: "Remembered number or result PDF", note: "Cannot establish ownership of the ticket" },
      { item: "Police complaint copy", note: "Useful record if stolen, not a replacement" },
    ],
  },
  claimRules: {
    title: "Kerala Lottery Prize Claim Rules You Should Know",
    intro: "Before claiming a prize, every winner should understand the basic requirements.",
    rules: [
      { label: "Original ticket", text: "The original winning ticket must be submitted to the concerned authority." },
      { label: "Ticket condition", text: "The ticket should be genuine and in acceptable condition. Tampered or mutilated tickets may be rejected." },
      { label: "Signature", text: "Write your name, address and signature on the reverse side of the ticket as required." },
      { label: "Identity proof", text: "Keep the necessary identity documents ready." },
      { label: "Photocopy", text: "A copy of both sides of the ticket may be required as a supporting document." },
      {
        label: "Claim deadline",
        text: "Prize claims are required within 90 days of the draw (since the 2024 rules amendment). Certain delayed claims may be considered under the applicable rules with the approval of authorised officials.",
      },
    ],
    note: "The exact documents and claim requirements can depend on the prize amount and the current official rules. Always confirm the latest instructions with the Kerala State Lotteries Department before submitting a claim. See our <claim>complete Kerala lottery prize claim guide</claim> for documents, offices and deadlines.",
  },
  protect: {
    title: "How to Protect Your Kerala Lottery Original Ticket",
    intro: "Taking a few simple precautions can prevent many problems in the future.",
    tips: [
      { title: "Keep it in a safe place", text: "Avoid open areas, loose pockets or places where it can easily fall out." },
      { title: "Take a photograph", text: "Capture clear pictures of both sides after purchase and store them securely." },
      { title: "Write your details", text: "Follow the department's instructions for your name, address and signature on the back." },
      { title: "Avoid folding or damage", text: "Keep the ticket flat and away from water, heat and direct sunlight." },
      { title: "Check the result carefully", text: "Compare your ticket details with the official result once it is announced." },
    ],
    note: "Taking a photograph is only a safety measure. It does not replace the original ticket when claiming a prize.",
  },
  conclusion: {
    title: "Conclusion",
    paragraphs: [
      "Losing a winning ticket can be a stressful experience. The most important thing to remember is that the original ticket is required for claiming a Kerala lottery prize. A photocopy, screenshot or remembered ticket number cannot normally replace it.",
      "If your ticket goes missing, search carefully, collect any available details and contact the nearest District Lottery Office for guidance. Most importantly, make it a habit to store every ticket safely after purchasing it.",
      "A little care can help you avoid unnecessary problems when checking results and claiming your prize.",
    ],
  },
};

export type LostTicketCopy = typeof en;

export const LOST_TICKET_COPY: Record<Locale, LostTicketCopy> = { en };
