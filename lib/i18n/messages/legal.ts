import { defineMessages } from "../define";

/**
 * Legal pages (/privacy-policy, /terms-conditions, /disclaimer): titles, meta descriptions and
 * the shared labels. The long page texts are server-only copy modules next to each page
 * (app/[lang]/<page>/*.copy.ts), rendered by app/[lang]/_legal/LegalDocument.tsx.
 */
export const legal = defineMessages({
  en: {
    lastUpdated: "Last Updated: {date}",
    privacyTitle: "Privacy Policy",
    termsTitle: "Terms & Conditions",
    disclaimerTitle: "Disclaimer",
  },
});
