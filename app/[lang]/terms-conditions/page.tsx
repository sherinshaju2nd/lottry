import type { Metadata } from "next";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { LegalDocument, legacyLegalMetadata } from "../_legal/LegalDocument";
import { TERMS_CONDITIONS_COPY } from "./termsConditions.copy";

const PATH = "/terms-conditions";
const LAST_UPDATED = "2026-11-14";

/** Page metadata. */
const EN_METADATA = legacyLegalMetadata({
  path: PATH,
  title: "Terms & Conditions",
  description:
    "Read the Terms and Conditions for Kerala Lottery Result Today, including informational service disclaimers, user eligibility, and usage guidelines.",
  socialDescription: "Read the Terms and Conditions for Kerala Lottery Result Today.",
});

export const generateMetadata = async (): Promise<Metadata> => {
  return EN_METADATA;
};

const TermsConditionsPage = async ({ params }: PageProps<"/[lang]/terms-conditions">) => {
  const locale = await resolveLocale(params);
  const t = getT(locale, "legal");
  return (
    <LegalDocument
      locale={locale}
      path={PATH}
      title={t("termsTitle")}
      updated={LAST_UPDATED}
      copy={TERMS_CONDITIONS_COPY[locale]}
    />
  );
};

export default TermsConditionsPage;
