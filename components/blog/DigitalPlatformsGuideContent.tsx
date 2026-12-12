import type { ReactNode } from "react";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { Callout, CheckList, InlineLink, Lead, P, Section } from "./GuideBlocks";
import { DIGITAL_PLATFORMS_COPY } from "./copy/DigitalPlatforms.copy";

const RICH_TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  age: (children: ReactNode) => <InlineLink href={getBlogPath("minimum-age-to-buy-kerala-lottery-ticket")}>{children}</InlineLink>,
  lost: (children: ReactNode) => <InlineLink href={getBlogPath("what-happens-if-you-lose-kerala-lottery-ticket")}>{children}</InlineLink>,
  tax: (children: ReactNode) => <InlineLink href={getBlogPath("kerala-lottery-tax-deduction-on-winnings")}>{children}</InlineLink>,
  app: (children: ReactNode) => <InlineLink href="/kerala-lottery-app">{children}</InlineLink>,
};

const DigitalPlatformsGuideContent = ({ locale }: { locale: Locale }) => {
  const c = DIGITAL_PLATFORMS_COPY[locale];
  const rich = (text: string) => renderRich(text, { tags: RICH_TAGS });

  return (
    <>
      <Lead>{c.lead}</Lead>
      <P>{rich(c.intro)}</P>
      <P>{c.intro2}</P>

      <Section id="easy-access" title={c.accessTitle}>
        <P>{c.access1}</P>
        <P>{c.access2}</P>
        <P>{c.access3}</P>
      </Section>

      <Section id="faster-availability" title={c.fasterTitle}>
        <P>{c.faster1}</P>
        <Callout tone="warning">{c.fasterCallout}</Callout>
        <P>{c.faster2}</P>
      </Section>

      <Section id="rules" title={c.rulesTitle}>
        <P>{c.rules1}</P>
        <P>{rich(c.rules2)}</P>
        <P>{c.rules3}</P>
      </Section>

      <Section id="ticket-safety" title={c.safetyTitle}>
        <P>{c.safety1}</P>
        <P>{rich(c.safety2)}</P>
        <Callout tone="info">{c.safetyCallout}</Callout>
      </Section>

      <Section id="tax" title={c.taxTitle}>
        <P>{c.tax1}</P>
        <P>{rich(c.tax2)}</P>
      </Section>

      <Section id="mobile" title={c.mobileTitle}>
        <P>{c.mobile1}</P>
        <P>{rich(c.mobile2)}</P>
      </Section>

      <Section id="search-engines" title={c.searchTitle}>
        <P>{c.search1}</P>
        <P>{c.search2}</P>
      </Section>

      <Section id="responsible-participation" title={c.responsibleTitle}>
        <P>{c.responsible1}</P>
        <P>{c.responsible2}</P>
      </Section>

      <Section id="reliable-websites" title={c.reliableTitle}>
        <P>{c.reliable1}</P>
        <CheckList items={c.reliableTraits} />
        <P>{c.reliable2}</P>
      </Section>

      <Section id="conclusion" title={c.conclusionTitle}>
        <P>{c.conclusion1}</P>
        <P>{c.conclusion2}</P>
      </Section>
    </>
  );
};

export default DigitalPlatformsGuideContent;
