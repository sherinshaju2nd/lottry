import type { Metadata } from "next";
import { DisplayAd, MultiplexAd } from "@/components/ads/Ads";
import { renderRich } from "@/components/i18n/RichText";
import Link from "@/components/i18n/LocaleLink";
import TaxCalculator from "@/components/TaxCalculator";
import { I18nProvider } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { localizedUrl } from "@/lib/i18n/paths";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { computeLotteryPayout, formatRupees, formatRupeesInWords, type TaxRegime } from "@/lib/lotteryTax";

/** "Kerala lottery tax calculator": prize money after commission, TDS, surcharge and cess. */
export const revalidate = 86400;

const PAGE_PATH = "/kerala-lottery-tax-calculator";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getT(locale, "taxCalculator");
  return buildPageMetadata({
    locale,
    path: PAGE_PATH,
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
  });
}

const WORKED_EXAMPLES = [
  { prize: 1_00_00_000, labelKey: "example1Label" },
  { prize: 25_00_00_000, labelKey: "example2Label" },
  { prize: 30_00_00_000, labelKey: "example3Label" },
] as const;
const REGIMES: ReadonlyArray<TaxRegime> = ["new", "old"];

const cellStyle = { padding: "8px 10px", borderBottom: "1px solid #E2E8F0", verticalAlign: "top", textAlign: "left" } as const;
const headNumStyle = { ...cellStyle, textAlign: "right" } as const;
const numStyle = { ...headNumStyle, whiteSpace: "nowrap" } as const;
const H2_STYLE = { fontSize: "1.2rem", fontWeight: 800, color: "#0B3C5D", margin: "24px 0 8px" } as const;
const LINK_STYLE = { color: "#0B3C5D", fontWeight: 700 } as const;

/** Fills {name} placeholders in a translated sentence with elements (bold amounts, links). */

const HOW_STEPS = [
  ["how1Label", "how1Text"],
  ["how2Label", "how2Text"],
  ["how3Label", "how3Text"],
  ["how4Label", "how4Text"],
  ["how5Label", "how5Text"],
] as const;

export default async function KeralaLotteryTaxCalculatorPage({ params }: PageProps) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "taxCalculator");
  const seo = getT(locale, "seo");
  const units = { crore: t("unitCrore"), lakh: t("unitLakh") };
  const inWords = (amount: number) => formatRupeesInWords(amount, units);

  const pageUrl = localizedUrl(locale, PAGE_PATH);
  const homeUrl = localizedUrl(locale, "/");
  const siteName = seo("siteName");
  const [oneCrore] = WORKED_EXAMPLES;
  const oneCroreNew = computeLotteryPayout({ prize: oneCrore.prize, regime: "new" });

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      // English keeps the JSON-LD of the original page (no @id).
      ...(locale === DEFAULT_LOCALE ? {} : { "@id": `${pageUrl}#webapp` }),
      name: t("appName"),
      url: pageUrl,
      description: t("metaDescription"),
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      inLanguage: LOCALE_META[locale].bcp47,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      publisher: {
        "@type": "Organization",
        ...(locale === DEFAULT_LOCALE ? {} : { "@id": `${SITE_URL}/#organization` }),
        name: siteName,
        url: SITE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteName, item: homeUrl },
        { "@type": "ListItem", position: 2, name: t("appName"), item: pageUrl },
      ],
    },
  ];

  return (
    <I18nProvider messages={getMessages(locale, ["taxCalculator"])}>
      <article style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px 48px", color: "#1E293B", lineHeight: 1.6 }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", marginBottom: 8 }}>
          <Link href="/" style={{ color: "#0B3C5D" }}>{siteName}</Link> › {t("breadcrumbCurrent")}
        </nav>

        <h1 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#0B3C5D", margin: "0 0 8px" }}>{t("h1")}</h1>
        <p style={{ margin: "0 0 8px" }}>
          {renderRich(t("intro"), { values: {
            net: <strong>{formatRupees(oneCroreNew.net)}</strong>,
            netWords: inWords(oneCroreNew.net),
            paid: formatRupees(oneCroreNew.paidAfterTds),
          } })}
        </p>
        <p style={{ margin: 0 }}>{t("introCta")}</p>

        <TaxCalculator />

        <section>
          <h2 style={H2_STYLE}>{t("examplesTitle")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
              <thead>
                <tr style={{ background: "#0B3C5D", color: "#FFFFFF" }}>
                  <th scope="col" style={cellStyle}>{t("colPrize")}</th>
                  <th scope="col" style={cellStyle}>{t("colRegime")}</th>
                  <th scope="col" style={headNumStyle}>{t("colCommission")}</th>
                  <th scope="col" style={headNumStyle}>{t("colTds")}</th>
                  <th scope="col" style={headNumStyle}>{t("colSurcharge")}</th>
                  <th scope="col" style={headNumStyle}>{t("colCess")}</th>
                  <th scope="col" style={headNumStyle}>{t("colNet")}</th>
                </tr>
              </thead>
              <tbody>
                {WORKED_EXAMPLES.flatMap(({ prize, labelKey }) =>
                  REGIMES.map((regime) => {
                    const { commission, tds, surcharge, surchargeRate, cess, net } = computeLotteryPayout({ prize, regime });
                    return (
                      <tr key={`${prize}-${regime}`}>
                        <th scope="row" style={{ ...cellStyle, fontWeight: 700, minWidth: 140 }}>{t(labelKey)}</th>
                        <td style={cellStyle}>{regime === "new" ? t("regimeNew") : t("regimeOld")}</td>
                        <td style={numStyle}>{formatRupees(commission)}</td>
                        <td style={numStyle}>{formatRupees(tds)}</td>
                        <td style={numStyle}>
                          {formatRupees(surcharge)} ({Math.round(surchargeRate * 100)}%)
                        </td>
                        <td style={numStyle}>{formatRupees(cess)}</td>
                        <td style={{ ...numStyle, fontWeight: 800, color: "#047857" }}>
                          {formatRupees(net)} ({inWords(net)})
                        </td>
                      </tr>
                    );
                  }),
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* After the worked examples, well away from the calculator inputs */}
        <DisplayAd variant="horizontal" />

        <section>
          <h2 style={H2_STYLE}>{t("howTitle")}</h2>
          <ol style={{ margin: 0, paddingLeft: 20 }}>
            {HOW_STEPS.map(([labelKey, textKey]) => (
              <li key={labelKey}>
                <strong>{t(labelKey)}</strong> {t(textKey)}
              </li>
            ))}
          </ol>
          <p style={{ margin: "10px 0 0" }}>{t("howAssumption")}</p>
        </section>

        <section
          style={{ marginTop: 24, padding: 14, borderRadius: 10, background: "#FFFBEB", border: "1px solid #FCD34D" }}
          aria-label={t("disclaimerAria")}
        >
          <p style={{ margin: 0 }}>
            <strong>{t("disclaimerStrong")}</strong> {t("disclaimerText")}
          </p>
        </section>

        <section>
          <h2 style={H2_STYLE}>{t("claimTitle")}</h2>
          <p style={{ margin: 0 }}>
            {renderRich(t("claimText"), { values: {
              claimLink: (
                <Link href="/claim" style={LINK_STYLE}>
                  {t("claimLinkText")}
                </Link>
              ),
              homeLink: (
                <Link href="/" style={LINK_STYLE}>
                  {t("homeLinkText")}
                </Link>
              ),
              chartLink: (
                <Link href="/chart" style={LINK_STYLE}>
                  {t("chartLinkText")}
                </Link>
              ),
            } })}
          </p>
        </section>

        <MultiplexAd />
      </article>
    </I18nProvider>
  );
}
