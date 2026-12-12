import type { ReactNode } from "react";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { Callout, CheckList, InlineLink, Lead, P, Section, StepList } from "./GuideBlocks";
import { TICKET_PRINTING_COPY } from "./copy/TicketPrinting.copy";

const blogLink = (slug: string) => {
  const BlogLink = (children: ReactNode) => <InlineLink href={getBlogPath(slug)}>{children}</InlineLink>;
  return BlogLink;
};

const LINK_TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  search: (children: ReactNode) => <InlineLink href="/search">{children}</InlineLink>,
  fakeGuide: blogLink("how-to-find-fake-kerala-lottery-tickets"),
  lostGuide: blogLink("what-happens-if-you-lose-kerala-lottery-ticket"),
  claimGuide: blogLink("how-to-claim-kerala-lottery-prize"),
  docsGuide: blogLink("documents-required-to-claim-kerala-lottery-prize"),
  taxGuide: blogLink("kerala-lottery-tax-deduction-on-winnings"),
  ageGuide: blogLink("minimum-age-to-buy-kerala-lottery-ticket"),
  onlineGuide: blogLink("why-online-kerala-lottery-ticket-sales-are-illegal"),
};

const rich = (text: string) => renderRich(text, { tags: LINK_TAGS });
const paragraphs = (items: string[]) => items.map((text) => <P key={text}>{rich(text)}</P>);

const TicketPrintingGuideContent = ({ locale }: { locale: Locale }) => {
  const c = TICKET_PRINTING_COPY[locale];
  const { whatIs, security, original, identify } = c;

  return (
    <>
      <Lead>{c.lead}</Lead>
      {paragraphs(c.intro)}

      <Section id="what-is-standardised" title={whatIs.title}>
        <P>{whatIs.paragraph}</P>
        <P>{whatIs.detailsIntro}</P>
        <CheckList items={whatIs.details} />
        <P>{whatIs.outro}</P>
      </Section>

      <Section id="why-needed" title={c.whyNeeded.title}>
        {paragraphs(c.whyNeeded.paragraphs)}
      </Section>

      <Section id="prevent-fakes" title={c.preventFakes.title}>
        {paragraphs(c.preventFakes.paragraphs)}
      </Section>

      <Section id="security-features" title={security.title}>
        <P>{security.intro}</P>
        <CheckList items={security.features} />
        <P>{security.paragraph}</P>
        <Callout tone="warning">{security.callout}</Callout>
      </Section>

      <Section id="numbers-series" title={c.numbersSeries.title}>
        {paragraphs(c.numbersSeries.paragraphs)}
      </Section>

      <Section id="original-ticket" title={original.title}>
        {paragraphs(original.paragraphs)}
        <Callout tone="info">{original.callout}</Callout>
        <P>{original.outro}</P>
      </Section>

      <Section id="prize-claim" title={c.prizeClaim.title}>
        {paragraphs(c.prizeClaim.paragraphs)}
      </Section>

      <Section id="tax" title={c.tax.title}>
        {paragraphs(c.tax.paragraphs)}
      </Section>

      <Section id="minimum-age" title={c.minimumAge.title}>
        {paragraphs(c.minimumAge.paragraphs)}
      </Section>

      <Section id="identify-genuine" title={identify.title}>
        <P>{identify.intro}</P>
        <StepList steps={identify.steps} />
        <P>{rich(identify.outro)}</P>
      </Section>

      <Section id="reliable-websites" title={c.reliableWebsites.title}>
        {paragraphs(c.reliableWebsites.paragraphs)}
      </Section>

      <Section id="conclusion" title={c.conclusion.title}>
        {paragraphs(c.conclusion.paragraphs)}
      </Section>
    </>
  );
};

export default TicketPrintingGuideContent;
