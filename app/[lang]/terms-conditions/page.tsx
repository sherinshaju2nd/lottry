import type { Metadata } from "next";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { LegalDocument, legacyLegalMetadata } from "../_legal/LegalDocument";
import { TERMS_CONDITIONS_COPY } from "./termsConditions.copy";

const PATH = "/terms-conditions";
const LAST_UPDATED = "2026-11-14";

/** English metadata exactly as before the language work (only hreflang is added). */
const EN_METADATA = legacyLegalMetadata({
  path: PATH,
  title: "Terms & Conditions",
  description:
    "Read the Terms and Conditions for Kerala Lottery Result Today, including informational service disclaimers, user eligibility, and usage guidelines.",
  socialDescription: "Read the Terms and Conditions for Kerala Lottery Result Today.",
});

export const generateMetadata = async ({ params }: PageProps<"/[lang]/terms-conditions">): Promise<Metadata> => {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, PATH);
  const t = getT(locale, "legal");
  return buildPageMetadata({
    locale,
    path: PATH,
    title: t("termsTitle"),
    description: t("termsDescription"),
    twitter: { card: "summary" },
  });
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
