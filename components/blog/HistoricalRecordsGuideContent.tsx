import type { ReactNode } from "react";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { HISTORICAL_RECORDS_COPY } from "./copy/HistoricalRecords.copy";
import { Callout, CheckList, InlineLink, Lead, P, Section } from "./GuideBlocks";

/** Inline links used inside the translated sentences (see the copy module). */
const TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  lost: (children: ReactNode) => <InlineLink href={getBlogPath("what-happens-if-you-lose-kerala-lottery-ticket")}>{children}</InlineLink>,
  tax: (children: ReactNode) => <InlineLink href={getBlogPath("kerala-lottery-tax-deduction-on-winnings")}>{children}</InlineLink>,
  calc: (children: ReactNode) => <InlineLink href="/kerala-lottery-tax-calculator">{children}</InlineLink>,
  age: (children: ReactNode) => <InlineLink href={getBlogPath("minimum-age-to-buy-kerala-lottery-ticket")}>{children}</InlineLink>,
  archive: (children: ReactNode) => <InlineLink href="/lotteries">{children}</InlineLink>,
  yesterday: (children: ReactNode) => <InlineLink href="/kerala-lottery-result-yesterday">{children}</InlineLink>,
};
const rich = (text: string) => renderRich(text, { tags: TAGS });
const paragraphs = (texts: string[]) => texts.map((text) => <P key={text}>{rich(text)}</P>);

const HistoricalRecordsGuideContent = ({ locale }: { locale: Locale }) => {
  const c = HISTORICAL_RECORDS_COPY[locale];
  const {
    whyImportant,
    officialRecords,
    gazette,
    digital,
    accuracy,
    originalTickets,
    taxation,
    minimumAge,
    stateArchives,
    reliableWebsites,
    conclusion,
  } = c;

  return (
    <>
      <Lead>{c.lead}</Lead>
      {paragraphs(c.intro)}

      <Section id="why-important" title={whyImportant.title}>
        {paragraphs(whyImportant.paragraphs)}
      </Section>

      <Section id="official-records" title={officialRecords.title}>
        <P>{officialRecords.intro}</P>
        <P>{officialRecords.listIntro}</P>
        <CheckList items={officialRecords.items} />
        <P>{officialRecords.outro}</P>
      </Section>

      <Section id="gazette" title={gazette.title}>
        {paragraphs(gazette.paragraphs)}
      </Section>

      <Section id="digital-technology" title={digital.title}>
        {paragraphs(digital.paragraphs)}
        <P>{digital.listIntro}</P>
        <CheckList items={digital.items} />
        <P>{digital.outro}</P>
      </Section>

      <Section id="accuracy" title={accuracy.title}>
        {paragraphs(accuracy.paragraphs)}
        <Callout tone="warning">{accuracy.callout}</Callout>
      </Section>

      <Section id="original-tickets" title={originalTickets.title}>
        {paragraphs(originalTickets.paragraphs)}
        <Callout tone="info">{originalTickets.callout}</Callout>
        <P>{originalTickets.outro}</P>
      </Section>

      <Section id="taxation" title={taxation.title}>
        {paragraphs(taxation.paragraphs)}
      </Section>

      <Section id="minimum-age" title={minimumAge.title}>
        {paragraphs(minimumAge.paragraphs)}
      </Section>

      <Section id="state-archives" title={stateArchives.title}>
        {paragraphs(stateArchives.paragraphs)}
      </Section>

      <Section id="reliable-websites" title={reliableWebsites.title}>
        {paragraphs(reliableWebsites.paragraphs)}
      </Section>

      <Section id="conclusion" title={conclusion.title}>
        {paragraphs(conclusion.paragraphs)}
      </Section>
    </>
  );
};

export default HistoricalRecordsGuideContent;
