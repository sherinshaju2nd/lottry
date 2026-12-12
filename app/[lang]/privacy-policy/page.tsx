import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { LegalDocument, externalLink } from "../_legal/LegalDocument";
import { PRIVACY_POLICY_COPY } from "./privacyPolicy.copy";

const PATH = "/privacy-policy";
const LAST_UPDATED = "2026-11-14";

/** Link tags used in the policy text (same URLs in every language). */
const LINK_TAGS = {
  adsSettings: externalLink("https://adssettings.google.com/"),
  aboutAds: externalLink("https://www.aboutads.info/choices/"),
  partnerSites: externalLink("https://policies.google.com/technologies/partner-sites"),
  gaOptout: externalLink("https://tools.google.com/dlpage/gaoptout"),
  googlePrivacy: externalLink("https://policies.google.com/privacy"),
};

export const generateMetadata = async ({ params }: PageProps<"/[lang]/privacy-policy">): Promise<Metadata> => {
  const locale = await resolveLocale(params);
  const t = getT(locale, "legal");
  return buildPageMetadata({
    locale,
    path: PATH,
    title: t("privacyTitle"),
    description: t("privacyDescription"),
    twitter: { card: "summary" },
  });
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
