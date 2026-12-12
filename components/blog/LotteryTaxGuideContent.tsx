import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { formatNumber } from "@/lib/i18n/format";
import { renderRich } from "@/components/i18n/RichText";
import { LOTTERY_TAX_COPY } from "./copy/LotteryTax.copy";
import { Callout, CheckList, InlineLink, Lead, P, Section } from "./GuideBlocks";

const TAX_RATE = 0.3;

/** Illustrative prize amounts for the 30% table (in rupees). */
const EXAMPLE_PRIZES = [100_000, 500_000, 1_000_000, 5_000_000];

/** "₹1,00,000" with Indian grouping and Western digits in every language. */
const formatInr = (locale: Locale, amount: number): string => `₹${formatNumber(locale, amount)}`;

const getTaxRows = (locale: Locale) =>
  EXAMPLE_PRIZES.map((prize) => {
    const tax = Math.round(prize * TAX_RATE);
    return { prize: formatInr(locale, prize), tax: formatInr(locale, tax), remaining: formatInr(locale, prize - tax) };
  });

/** Inline links used inside the translated sentences. */
const linkTo = (href: string) => {
  const renderLink = (children: ReactNode) => <InlineLink href={href}>{children}</InlineLink>;
  return renderLink;
};
const RICH = {
  tags: {
    commission: linkTo(getBlogPath("kerala-lottery-agent-commission-on-winning-tickets")),
    documents: linkTo(getBlogPath("documents-required-to-claim-kerala-lottery-prize")),
    claim: linkTo(getBlogPath("how-to-claim-kerala-lottery-prize")),
    bank: linkTo(getBlogPath("surrender-kerala-lottery-winning-ticket-through-bank")),
    home: linkTo("/"),
  },
};

const cellSx = { px: 2, py: 1.25, fontSize: "0.92rem", borderTop: "1px solid #F1F5F9" } as const;

const LotteryTaxGuideContent = ({ locale }: { locale: Locale }) => {
  const c = LOTTERY_TAX_COPY[locale];
  const rich = (text: string) => renderRich(text, RICH);
  return (
    <>
      <Lead>{c.lead}</Lead>

      <Section id="quick-answer" title={c.quickTitle}>
        <Callout tone="info">{rich(c.quickAnswer)}</Callout>
      </Section>

      <Section id="tax-on-winnings" title={c.taxTitle}>
        <P>{c.taxP}</P>
        <P>{c.taxP2}</P>
        <CheckList items={c.understand} />
      </Section>

      <Section id="actual-amount" title={c.actualTitle}>
        <P>{c.actualP}</P>
        <Paper elevation={0} sx={{ borderRadius: "14px", border: "1.5px solid #E2E8F0", overflowX: "auto", mb: 1.5 }}>
          <Box component="table" sx={{ width: "100%", borderCollapse: "collapse" }}>
            <Box component="thead" sx={{ bgcolor: "#0B3C5D" }}>
              <tr>
                {c.tableHeads.map((head) => (
                  <Box component="th" key={head} scope="col" sx={{ px: 2, py: 1.25, textAlign: "left", color: "#FFFFFF", fontSize: "0.85rem", fontWeight: 800 }}>
                    {head}
                  </Box>
                ))}
              </tr>
            </Box>
            <tbody>
              {getTaxRows(locale).map(({ prize, tax, remaining }) => (
                <tr key={prize}>
                  <Box component="td" sx={{ ...cellSx, fontWeight: 700 }}>{prize}</Box>
                  <Box component="td" sx={{ ...cellSx, color: "#DC2626" }}>{tax}</Box>
                  <Box component="td" sx={{ ...cellSx, color: "#15803D", fontWeight: 700 }}>{remaining}</Box>
                </tr>
              ))}
            </tbody>
          </Box>
        </Paper>
        <Typography sx={{ fontSize: "0.82rem", color: "#64748B", mb: 2.5 }}>{c.tableNote}</Typography>
        <P>{rich(c.actualP2)}</P>
      </Section>

      <Section id="tds" title={c.tdsTitle}>
        <P>{rich(c.tdsP)}</P>
      </Section>

      <Section id="check-details" title={c.checkTitle}>
        <P>{c.checkP}</P>
        <CheckList items={c.checkDetails} />
        <P>{c.checkP2}</P>
      </Section>

      <Section id="documents" title={c.documentsTitle}>
        <CheckList items={c.documents} />
        <P>{c.documentsP}</P>
      </Section>

      <Section id="dont-spend" title={c.spendTitle}>
        <P>{c.spendP}</P>
        <CheckList items={c.beforeSpending} />
        <Callout tone="warning">{c.spendWarning}</Callout>
      </Section>

      <Section id="tax-vs-expenses" title={c.expensesTitle}>
        <P>{c.expensesP}</P>
      </Section>

      <Section id="professional-advice" title={c.adviceTitle}>
        <P>{c.adviceP}</P>
        <CheckList items={c.adviser} />
        <P>{c.adviceP2}</P>
      </Section>

      <Section id="planning" title={c.planningTitle}>
        <P>{c.planningP}</P>
        <P>{rich(c.planningP2)}</P>
      </Section>

      <Section id="conclusion" title={c.conclusionTitle}>
        <P>{rich(c.conclusionP)}</P>
      </Section>
    </>
  );
};

export default LotteryTaxGuideContent;
