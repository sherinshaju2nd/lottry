import type { Metadata } from "next";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { LegalDocument, legacyLegalMetadata, externalLink } from "../_legal/LegalDocument";
import { PRIVACY_POLICY_COPY } from "./privacyPolicy.copy";

const PATH = "/privacy-policy";
const LAST_UPDATED = "2026-12-20";

/** Page metadata. */
const EN_METADATA = legacyLegalMetadata({
  path: PATH,
  title: "Privacy Policy",
  description:
    "Privacy Policy for Kerala Lottery Result Today: what data we collect, how Google AdSense and Google Analytics use cookies, how to opt out of personalised ads, and your rights.",
});

/** Link tags used in the policy text (same URLs). */
const LINK_TAGS = {
  adsSettings: externalLink("https://adssettings.google.com/"),
  aboutAds: externalLink("https://www.aboutads.info/choices/"),
  partnerSites: externalLink("https://policies.google.com/technologies/partner-sites"),
  gaOptout: externalLink("https://tools.google.com/dlpage/gaoptout"),
  googlePrivacy: externalLink("https://policies.google.com/privacy"),
};

export const generateMetadata = async (): Promise<Metadata> => {
  return EN_METADATA;
};

const PrivacyPolicyPage = async ({ params }: PageProps<"/[lang]/privacy-policy">) => {
  const locale = await resolveLocale(params);
  const t = getT(locale, "legal");
  return (
    <LegalDocument
      locale={locale}
      path={PATH}
      title={t("privacyTitle")}
      updated={LAST_UPDATED}
      copy={PRIVACY_POLICY_COPY[locale]}
      tags={LINK_TAGS}
    />
  );
};

export default PrivacyPolicyPage;
