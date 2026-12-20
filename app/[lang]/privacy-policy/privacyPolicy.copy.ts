/**
 * Privacy Policy text. Server only: imported by page.tsx alone.
 * Link tags: <adsSettings>, <aboutAds>, <partnerSites>, <gaOptout>, <googlePrivacy> (page.tsx).
 */
import type { Locale } from "@/lib/i18n/config";
import type { LegalCopy } from "../_legal/LegalDocument";

const en: LegalCopy = {
  intro: [
    'This Privacy Policy explains how Kerala Lottery Result Today ("we," "us," or "our") collects, uses and protects information when you use our website www.keralalotteryresultstoday.in and our mobile app (the "Service"). The Service is run by {founder} from {location}. By using the Service, you agree to the practices described here.',
  ],
  sections: [
    {
      heading: "Purpose of the Service",
      blocks: [
        "Kerala Lottery Result Today is an independent website that publishes Kerala State Lottery results and related guides for information only. We are not a lottery operator, we are not affiliated with the Kerala State Lotteries Department, and we do not sell tickets or handle prize claims.",
      ],
    },
    {
      heading: "Information We Collect",
      blocks: [
        [
          "<b>Automatically collected data:</b> IP address, device and browser type, operating system, app version, and usage data such as pages viewed, collected through cookies, server logs and similar technologies.",
          "<b>Information you provide:</b> for example your name and email address if you email us.",
          "<b>Data stored on your device:</b> ticket numbers you save to your watchlist and display preferences are kept in your browser's local storage and are not sent to our servers.",
          "<b>Advertising and analytics data:</b> collected by Google AdSense (website), Google AdMob (Android app) and Google Analytics as described in Sections 5 and 6. In the Android app this includes your device's Advertising ID.",
        ],
        "We do not collect payment details, government ID numbers, or lottery ticket purchase data.",
      ],
    },
    {
      heading: "How We Use Your Information",
      blocks: [
        [
          "Operate, maintain and improve the Service",
          "Show lottery results and, if you turn them on, result notifications",
          "Understand how the site is used so we can make it faster and easier to use",
          "Show advertisements that help keep the Service free",
          "Reply to your questions and correction requests",
          "Comply with legal obligations and prevent abuse",
        ],
      ],
    },
    {
      heading: "Cookies",
      blocks: [
        "Cookies are small text files stored on your device. We and our partners use them to remember your preferences, measure traffic, and serve and measure advertising. You can block or delete cookies in your browser settings; some features may then not work as expected.",
      ],
    },
    {
      id: "advertising",
      heading: "Advertising (Google AdSense and Google AdMob)",
      blocks: [
        "We use Google AdSense to show advertisements on this website. In connection with this:",
        [
          "Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.",
          "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.",
          "You may opt out of personalised advertising by visiting <adsSettings>Google Ads Settings</adsSettings>. You can also opt out of some third-party vendors' use of cookies for personalised advertising at <aboutAds>www.aboutads.info</aboutAds>.",
          "If you opt out, you will still see ads, but they will be less relevant to you. Ads may also be shown based on the page you are reading (contextual ads), which does not rely on your browsing history.",
          "Learn more about how Google uses information from sites that use its services at <partnerSites>How Google uses information from sites or apps that use our services</partnerSites>.",
        ],
        "<b>Advertising in our mobile app (Google AdMob):</b> our Android app shows banner ads from Google AdMob. In connection with this:",
        [
          "The Google Mobile Ads SDK collects and shares with Google your device's Advertising ID, your IP address (used for approximate location), device and app information, and ad interactions (such as ad views and taps), to show ads, measure them, limit repeated ads and prevent fraud.",
          "Where you have agreed to personalised ads, Google may use this data to show ads based on your interests. Otherwise only non-personalised ads are shown.",
          "You can reset or delete your Advertising ID, or opt out of personalised ads, in your Android device settings under <b>Settings → Google → Ads</b> (or <b>Settings → Privacy → Ads</b>, depending on your device).",
          "Learn more at <partnerSites>How Google uses information from sites or apps that use our services</partnerSites>.",
        ],
        "<b>Users in the EEA, UK, Switzerland and US states with privacy laws:</b> where required, the app asks for your choice before ads are requested, through a consent message provided by Google. You can change it at any time from <b>Ad privacy settings</b> in the app's side menu.",
        "<b>Visitors in the EEA, UK and Switzerland:</b> we ask for your consent before personalised ads or non-essential cookies are used, through a consent message provided by Google (a Google-certified consent management platform). You can change or withdraw your choice at any time from the privacy settings link shown with that message, or by clearing this site's cookies.",
        'Advertisers have no influence over our lottery results or articles. We never show or accept advertising for online lottery sales, betting, or "lucky number" services.',
      ],
    },
    {
      heading: "Analytics and Other Service Providers",
      blocks: [
        [
          "<b>Google Analytics and Google Tag Manager</b> measure how visitors use the site (for example, which pages are popular). Google Analytics uses cookies and processes data such as your approximate location and device. You can opt out with the <gaOptout>Google Analytics opt-out browser add-on</gaOptout>.",
          "<b>Supabase</b> stores our lottery results database. Emails you send us are handled by our email provider.",
          "<b>Vercel</b> hosts the website and keeps standard server logs (such as IP address and request time) for security and reliability.",
        ],
        "These providers process data under their own privacy policies. See <googlePrivacy>Google's Privacy Policy</googlePrivacy>.",
      ],
    },
    {
      heading: "Data Sharing and Disclosure",
      blocks: [
        "We do not sell your personal information. We share information only:",
        [
          "With the service providers listed above, so they can run the Service for us",
          "If required by law, regulation or legal process",
          "To protect our rights, our users or the public against fraud, security issues or misuse",
          "In connection with a business transfer, with notice to users where required",
        ],
      ],
    },
    {
      heading: "Data Retention and Security",
      blocks: [
        "We keep personal data only as long as needed for the purposes above or as required by law. Emails you send us are kept until your question is resolved and then deleted within 12 months. We use reasonable technical and organisational measures to protect information, but no method of transmission or storage is 100% secure.",
      ],
    },
    {
      heading: "Children's Privacy",
      blocks: [
        "The Service is not intended for anyone under 18 (or the legal age for lottery-related content where you live). We do not knowingly collect personal information from minors. If you believe a minor has given us information, contact us and we will delete it.",
      ],
    },
    {
      heading: "Your Rights",
      blocks: [
        "Depending on where you live, you may have the right to:",
        [
          "Access the personal data we hold about you",
          "Ask us to correct or delete your data",
          "Withdraw consent to cookies or personalised advertising (see Section 5)",
          "Object to or restrict certain processing",
          "Complain to your local data protection authority",
        ],
        "To use these rights, contact us at the email below. We reply within 30 days.",
      ],
    },
    {
      heading: "Changes to This Privacy Policy",
      blocks: [
        'We may update this policy from time to time. Changes are posted on this page with a new "Last Updated" date.',
      ],
    },
    {
      heading: "Contact Us",
      blocks: ["Questions about this Privacy Policy or your data:\n{founder}, {location}\nEmail: {email}"],
    },
  ],
};

export const PRIVACY_POLICY_COPY: Record<Locale, LegalCopy> = { en };
