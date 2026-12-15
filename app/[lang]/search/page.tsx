import { renderRich } from "@/components/i18n/RichText";
import { AdContainer, DisplayAd } from "@/components/ads/Ads";
import Link from "@/components/i18n/LocaleLink";
import { I18nProvider } from "@/lib/i18n/client";
import { SEARCH_FAQ_KEYS } from "@/lib/i18n/messages/search";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import SearchClient from "./SearchClient";

/** Fills {name} placeholders in a translated sentence with elements (bold words, links). */

const LINK_CLASS = "font-semibold text-sky-800 underline";

export default async function SearchPage({ params }: { params: Promise<{ lang: string }> }) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "search");

  return (
    <I18nProvider messages={getMessages(locale, ["search"])}>
      <div className="ticket-checker-shell">
        <SearchClient />
      </div>

      {/* Static SSR Instructional Guide & Visible FAQ (separated by 150px ad-safe margin) */}
      <section
        aria-labelledby="search-guide-heading"
        className="mx-auto mb-12 max-w-4xl px-4 text-slate-800 sm:px-6"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="search-guide-heading" className="mb-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
            {t("guideTitle")}
          </h2>
          <p className="mb-4 leading-relaxed text-slate-700">{t("guideIntro")}</p>

          <h3 className="mb-2 mt-6 text-lg font-bold text-slate-900">{t("guideTicketTitle")}</h3>
          <p className="mb-4 leading-relaxed text-slate-700">
            {renderRich(t("guideTicketText"), { values: {
              single: <strong>{t("singleSearch")}</strong>,
              batch: <strong>{t("batchSearch")}</strong>,
              example: <code>PG 989670</code>,
              filter: <strong>{t("drawDateFilter")}</strong>,
              check: <strong>{t("checkStatus")}</strong>,
            } })}
          </p>

          <h3 className="mb-2 mt-6 text-lg font-bold text-slate-900">{t("guideScanTitle")}</h3>
          <p className="mb-4 leading-relaxed text-slate-700">
            {renderRich(t("guideScanText"), { values: { scan: <strong>{t("scanButton")}</strong> } })}
          </p>

          <h3 className="mb-2 mt-6 text-lg font-bold text-slate-900">{t("guideSafetyTitle")}</h3>
          <p className="mb-4 leading-relaxed text-slate-700">
            {renderRich(t("guideSafetyText"), { values: {
              informational: <strong>{t("informationalTools")}</strong>,
              gazette: (
                <a
                  href="https://statelottery.kerala.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className={LINK_CLASS}
                >
                  statelottery.kerala.gov.in
                </a>
              ),
            } })}{" "}
            {renderRich(t("guideSafetyText2"), { values: {
              claim: (
                <Link href="/claim" className={LINK_CLASS}>
                  {t("claimLinkText")}
                </Link>
              ),
              disclaimer: (
                <Link href="/disclaimer" className={LINK_CLASS}>
                  {t("disclaimerLinkText")}
                </Link>
              ),
            } })}
          </p>

          <hr className="my-6 border-slate-200" />

          <h3 className="mb-4 text-lg font-bold text-slate-900">{t("faqTitle")}</h3>
          <div className="space-y-4">
            {SEARCH_FAQ_KEYS.map(([question, answer]) => (
              <div key={question} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h4 className="font-bold text-slate-900">{t(question)}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{t(answer)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Only below the guide & FAQ: never next to the ticket checker or scanner */}
      <AdContainer>
        <DisplayAd variant="horizontal" />
      </AdContainer>
    </I18nProvider>
  );
}
