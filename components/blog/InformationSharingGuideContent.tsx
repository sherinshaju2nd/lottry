import type { ReactNode } from "react";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { INFORMATION_SHARING_COPY } from "./copy/InformationSharing.copy";
import { Callout, CheckList, InlineLink, Lead, P, Section } from "./GuideBlocks";

/** Inline links used inside the translated sentences (see the copy module). */
const TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  checker: (children: ReactNode) => <InlineLink href="/search">{children}</InlineLink>,
  online: (children: ReactNode) => <InlineLink href={getBlogPath("why-online-kerala-lottery-ticket-sales-are-illegal")}>{children}</InlineLink>,
  lost: (children: ReactNode) => <InlineLink href={getBlogPath("what-happens-if-you-lose-kerala-lottery-ticket")}>{children}</InlineLink>,
  tax: (children: ReactNode) => <InlineLink href={getBlogPath("kerala-lottery-tax-deduction-on-winnings")}>{children}</InlineLink>,
  age: (children: ReactNode) => <InlineLink href={getBlogPath("minimum-age-to-buy-kerala-lottery-ticket")}>{children}</InlineLink>,
  disclaimer: (children: ReactNode) => <InlineLink href="/disclaimer">{children}</InlineLink>,
};
const rich = (text: string) => renderRich(text, { tags: TAGS });
const paragraphs = (texts: string[]) => texts.map((text) => <P key={text}>{rich(text)}</P>);

const InformationSharingGuideContent = ({ locale }: { locale: Locale }) => {
  const c = INFORMATION_SHARING_COPY[locale];
  const {
    whyImportant,
    digitalPlatforms,
    verifyResults,
    fakeMessages,
    ticketSafety,
    lotteryTaxes,
    legalEligibility,
    transparency,
    reliableSources,
    publicTrust,
    conclusion,
  } = c;

  return (
    <>
      <Lead>{c.lead}</Lead>
      {paragraphs(c.intro)}

      <Section id="why-important" title={whyImportant.title}>
        {paragraphs(whyImportant.paragraphs)}
      </Section>

      <Section id="digital-platforms" title={digitalPlatforms.title}>
        {paragraphs(digitalPlatforms.paragraphs)}
      </Section>

      <Section id="verify-results" title={verifyResults.title}>
        {paragraphs(verifyResults.paragraphs)}
        <Callout tone="info">{rich(verifyResults.callout)}</Callout>
        <P>{verifyResults.outro}</P>
      </Section>

      <Section id="fake-messages" title={fakeMessages.title}>
        <P>{fakeMessages.intro}</P>
        <P>{fakeMessages.listIntro}</P>
        <CheckList items={fakeMessages.items} tone="bad" />
        {paragraphs(fakeMessages.paragraphs)}
      </Section>

      <Section id="ticket-safety" title={ticketSafety.title}>
        {paragraphs(ticketSafety.paragraphs)}
        <Callout tone="warning">{ticketSafety.callout}</Callout>
      </Section>

      <Section id="lottery-taxes" title={lotteryTaxes.title}>
        {paragraphs(lotteryTaxes.paragraphs)}
      </Section>

      <Section id="legal-eligibility" title={legalEligibility.title}>
        {paragraphs(legalEligibility.paragraphs)}
      </Section>

      <Section id="transparency" title={transparency.title}>
        {paragraphs(transparency.paragraphs)}
      </Section>

      <Section id="reliable-sources" title={reliableSources.title}>
        <P>{reliableSources.intro}</P>
        <CheckList items={reliableSources.items} />
        <P>{reliableSources.outro}</P>
      </Section>

      <Section id="public-trust" title={publicTrust.title}>
        {paragraphs(publicTrust.paragraphs)}
      </Section>

      <Section id="conclusion" title={conclusion.title}>
        {paragraphs(conclusion.paragraphs)}
      </Section>
    </>
  );
};

export default InformationSharingGuideContent;
