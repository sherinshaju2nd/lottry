import type { ReactNode } from "react";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { Callout, CheckList, InlineLink, Lead, P, Section, StepList } from "./GuideBlocks";
import { RESPONSIBLE_SHARING_COPY } from "./copy/ResponsibleSharing.copy";

const blogLink = (slug: string) => {
  const BlogLink = (children: ReactNode) => <InlineLink href={getBlogPath(slug)}>{children}</InlineLink>;
  return BlogLink;
};

const LINK_TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  socialGuide: blogLink("kerala-lottery-social-impact-karunya-benevolent-fund"),
  agentGuide: blogLink("kerala-lottery-agent-commission-on-winning-tickets"),
  docsGuide: blogLink("documents-required-to-claim-kerala-lottery-prize"),
  fakeGuide: blogLink("how-to-find-fake-kerala-lottery-tickets"),
};

const rich = (text: string) => renderRich(text, { tags: LINK_TAGS });
const paragraphs = (items: string[]) => items.map((text) => <P key={text}>{rich(text)}</P>);

const ResponsibleSharingGuideContent = ({ locale }: { locale: Locale }) => {
  const c = RESPONSIBLE_SHARING_COPY[locale];

  return (
    <>
      <Lead>{c.lead}</Lead>
      {paragraphs(c.intro)}

      <Section id="why-it-matters" title={c.whyItMatters.title}>
        <P>{c.whyItMatters.intro}</P>
        <CheckList items={c.whyItMatters.practices.map(rich)} />
        <P>{c.whyItMatters.outro}</P>
      </Section>

      <Section id="digital-platforms" title={c.digitalPlatforms.title}>
        <P>{c.digitalPlatforms.intro}</P>
        <CheckList items={c.digitalPlatforms.benefits.map(rich)} />
        <Callout tone="warning">{c.digitalPlatforms.callout}</Callout>
      </Section>

      <Section id="accurate-results" title={c.accurateResults.title}>
        {paragraphs(c.accurateResults.paragraphs)}
        <Callout tone="danger">{c.accurateResults.callout}</Callout>
      </Section>

      <Section id="social-impact" title={c.socialImpact.title}>
        {paragraphs(c.socialImpact.paragraphs)}
      </Section>

      <Section id="agent-commission" title={c.agentCommission.title}>
        {paragraphs(c.agentCommission.paragraphs)}
      </Section>

      <Section id="claim-documents" title={c.claimDocuments.title}>
        <P>{c.claimDocuments.intro}</P>
        <StepList steps={c.claimDocuments.documents} />
        <P>{c.claimDocuments.outro}</P>
        <Callout tone="info">{rich(c.claimDocuments.callout)}</Callout>
      </Section>

      <Section id="risks" title={c.risks.title}>
        <P>{c.risks.intro}</P>
        <CheckList items={c.risks.items.map(rich)} tone="bad" />
        <P>{rich(c.risks.outro)}</P>
      </Section>

      <Section id="promote-awareness" title={c.promoteAwareness.title}>
        <P>{c.promoteAwareness.intro}</P>
        <CheckList items={c.promoteAwareness.items.map(rich)} />
      </Section>

      <Section id="future" title={c.future.title}>
        {paragraphs(c.future.paragraphs)}
      </Section>

      <Section id="conclusion" title={c.conclusion.title}>
        {paragraphs(c.conclusion.paragraphs)}
      </Section>
    </>
  );
};

export default ResponsibleSharingGuideContent;
