import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { LegalDocument } from "../_legal/LegalDocument";
import { DISCLAIMER_COPY } from "./disclaimer.copy";

const PATH = "/disclaimer";
const LAST_UPDATED = "2026-11-14";

export const generateMetadata = async ({ params }: PageProps<"/[lang]/disclaimer">): Promise<Metadata> => {
  const locale = await resolveLocale(params);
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
