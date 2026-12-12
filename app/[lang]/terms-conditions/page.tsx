import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { LegalDocument } from "../_legal/LegalDocument";
import { TERMS_CONDITIONS_COPY } from "./termsConditions.copy";

const PATH = "/terms-conditions";
const LAST_UPDATED = "2026-11-14";

export const generateMetadata = async ({ params }: PageProps<"/[lang]/terms-conditions">): Promise<Metadata> => {
  const locale = await resolveLocale(params);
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
