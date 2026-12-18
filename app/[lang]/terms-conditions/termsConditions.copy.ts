/**
 * Terms & Conditions text. Server only: imported by page.tsx alone.
 */
import type { Locale } from "@/lib/i18n/config";
import type { LegalCopy } from "../_legal/LegalDocument";

const en: LegalCopy = {
  intro: [
    'Welcome to Kerala Lottery Result Today ("we," "us," or "our"). These Terms and Conditions ("Terms") govern your access to and use of our website and mobile application (the "Service"). By accessing or using the Service, you agree to be bound by these Terms. If you do not agree, please do not use the Service.',
  ],
  sections: [
    {
      heading: "Informational Purpose Only",
      blocks: [
        "Our Service is provided solely for informational and educational purposes. We display Kerala state lottery draw results, schedule, and ticket lookup verification. We do not sell lottery tickets, facilitate ticket purchases, accept bets, or pay out prize claims.",
      ],
    },
    {
      heading: "Unofficial Service Disclaimer",
      blocks: [
        "Kerala Lottery Result Today is <b>not</b> affiliated with, endorsed by, or associated with the Government of Kerala, the Kerala State Lotteries Department, or any official government agency. All brand names, lottery names, and trademarks mentioned on this website belong to their respective owners.",
      ],
    },
    {
      heading: "Data Accuracy and Disclaimers",
      blocks: [
        "While we strive to publish draw results as quickly and accurately as possible, all results are subject to server issues, synchronization delays, typographical errors, or API feed outages.",
        {
          note: "⚠️ IMPORTANT: The results displayed on this Service must not be treated as final. You MUST verify winning tickets with the official Government Gazette published by the Kerala State Lotteries Department before discarding or claiming any prize. We assume no liability for errors or losses arising from incorrect data.",
        },
      ],
    },
    {
      heading: "User Eligibility (Age Restrictions)",
      blocks: [
        "You must be at least 18 years of age (or the legal minimum age in your jurisdiction) to use our Service. If you are under 18, you are strictly prohibited from using the Service. By using the Service, including checking tickets with our result checker, you confirm that you meet these age requirements.",
      ],
    },
    {
      heading: "Intellectual Property",
      blocks: [
        "The software, design, logos, layout, and custom checker code on our Service belong to us or our licensors and are protected by copyright, trademark, and other laws. You may use the Service only for personal, non-commercial use.",
      ],
    },
    {
      heading: "Limitation of Liability",
      blocks: [
        "To the maximum extent permitted by law, Kerala Lottery Result Today, its team, and developers shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from your use of or inability to use the Service, including any decisions made based on the displayed draw results.",
      ],
    },
    {
      heading: "Third-Party Links",
      blocks: [
        "The Service may contain links or ads to third-party websites or services. We do not monitor, endorse, or have control over these third parties, and we are not responsible for their content, terms, or privacy practices.",
      ],
    },
    {
      heading: "Changes to Terms",
      blocks: [
        'We reserve the right to modify these Terms at any time. Any changes will be posted on this page with an updated "Last Updated" date. Your continued use of the Service after changes are posted constitutes your acceptance of the new Terms.',
      ],
    },
    {
      heading: "Contact Us",
      blocks: ["If you have any questions about these Terms and Conditions, please contact us at:\nEmail: <b>{email}</b>"],
    },
  ],
  closing:
    "By using Kerala Lottery Result Today, you acknowledge that you have read, understood, and agree to these Terms and Conditions.",
};

export const TERMS_CONDITIONS_COPY: Record<Locale, LegalCopy> = { en };
