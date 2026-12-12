import type { ReactNode } from "react";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { MINIMUM_AGE_COPY } from "./copy/MinimumAge.copy";
import { Callout, CheckList, InlineLink, Lead, P, Section } from "./GuideBlocks";

/** Inline links used inside the translated sentences. */
const linkTo = (href: string) => {
  const renderLink = (children: ReactNode) => <InlineLink href={href}>{children}</InlineLink>;
  return renderLink;
};
const RICH = {
  tags: {
    commission: linkTo(getBlogPath("kerala-lottery-agent-commission-on-winning-tickets")),
    home: linkTo("/"),
    tax: linkTo(getBlogPath("kerala-lottery-tax-deduction-on-winnings")),
    fake: linkTo(getBlogPath("how-to-find-fake-kerala-lottery-tickets")),
    online: linkTo(getBlogPath("why-online-kerala-lottery-ticket-sales-are-illegal")),
  },
};

const MinimumAgeGuideContent = ({ locale }: { locale: Locale }) => {
  const c = MINIMUM_AGE_COPY[locale];
  const rich = (text: string) => renderRich(text, RICH);
  return (
    <>
      <Lead>{c.lead}</Lead>

      <Section id="quick-answer" title={c.quickTitle}>
        <Callout tone="warning">{rich(c.quickAnswer)}</Callout>
      </Section>

      <Section id="why-minimum-age" title={c.whyTitle}>
        <P>{c.whyP}</P>
        <CheckList items={c.purposes} />
      </Section>

      <Section id="financial-risks" title={c.financialTitle}>
        <P>{c.financialP}</P>
      </Section>

      <Section id="responsible-play" title={c.responsibleTitle}>
        <P>{c.responsibleP}</P>
        <CheckList items={c.responsible} />
      </Section>

      <Section id="agents-sellers" title={c.agentsTitle}>
        <P>{c.agentsP1}</P>
        <P>{rich(c.agentsP2)}</P>
      </Section>

      <Section id="parents" title={c.parentsTitle}>
        <P>{c.parentsP}</P>
        <CheckList items={c.parentFocus} />
      </Section>

      <Section id="results-vs-playing" title={c.resultsTitle}>
        <P>{rich(c.resultsP)}</P>
      </Section>

      <Section id="not-investment" title={c.notInvestTitle}>
        <P>{c.notInvestP}</P>
        <CheckList items={c.notFor} tone="bad" />
        <P>{rich(c.notInvestP2)}</P>
      </Section>

      <Section id="buy-responsibly" title={c.buyTitle}>
        <P>{c.buyP}</P>
        <CheckList items={c.beforeBuying} />
        <P>{rich(c.buyP2)}</P>
      </Section>

      <Section id="conclusion" title={c.conclusionTitle}>
        <P>{c.conclusionP}</P>
      </Section>
    </>
  );
};

export default MinimumAgeGuideContent;
