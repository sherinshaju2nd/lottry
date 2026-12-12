import type { Metadata } from "next";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { LegalDocument, legacyLegalMetadata } from "../_legal/LegalDocument";
import { DISCLAIMER_COPY } from "./disclaimer.copy";

const PATH = "/disclaimer";
const LAST_UPDATED = "2026-11-14";

/** English metadata exactly as before the language work (only hreflang is added). */
const EN_METADATA = legacyLegalMetadata({
  path: PATH,
  title: "Disclaimer",
  description:
    "Read the Disclaimer for Kerala Lottery Result Today: an independent information website with no official affiliation to the Kerala State Lotteries Department. Always verify results with the official Kerala Government Gazette.",
});

export const generateMetadata = async ({ params }: PageProps<"/[lang]/disclaimer">): Promise<Metadata> => {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, PATH);
  const t = getT(locale, "legal");
  return buildPageMetadata({
    locale,
    path: PATH,
    title: t("disclaimerTitle"),
    description: t("disclaimerDescription"),
    twitter: { card: "summary" },
  });
};

const DisclaimerPage = async ({ params }: PageProps<"/[lang]/disclaimer">) => {
  const locale = await resolveLocale(params);
  const t = getT(locale, "legal");
  return (
    <LegalDocument
      locale={locale}
      path={PATH}
      title={t("disclaimerTitle")}
      updated={LAST_UPDATED}
      copy={DISCLAIMER_COPY[locale]}
      breadcrumb
    />
  );
};

export default DisclaimerPage;
