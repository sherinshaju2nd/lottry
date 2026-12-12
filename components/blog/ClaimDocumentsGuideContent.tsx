import type { ReactNode } from "react";
import type { BlogRecentDraw } from "@/data/blogs";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import RecentDrawsAnalysis from "./RecentDrawsAnalysis";
import { Callout, CheckList, InlineLink, Lead, P, Section, StepList } from "./GuideBlocks";
import { CLAIM_DOCUMENTS_COPY } from "./copy/ClaimDocuments.copy";

/** Inline links used inside the copy: <tag>…</tag> → guide or page. */
const LINK_TARGETS: Record<string, string> = {
  lost: getBlogPath("what-happens-if-you-lose-kerala-lottery-ticket"),
  tax: getBlogPath("kerala-lottery-tax-deduction-on-winnings"),
  bank: getBlogPath("surrender-kerala-lottery-winning-ticket-through-bank"),
  home: "/",
};

const RICH_TAGS = Object.fromEntries(
  Object.entries(LINK_TARGETS).map(([tag, href]) => [tag, (children: ReactNode) => <InlineLink href={href}>{children}</InlineLink>]),
);

const rich = (text: string) => renderRich(text, { tags: RICH_TAGS });

const ClaimDocumentsGuideContent = ({ recentDraws, locale }: { recentDraws: BlogRecentDraw[]; locale: Locale }) => {
  const c = CLAIM_DOCUMENTS_COPY[locale];
  return (
    <>
      <Lead>{c.lead}</Lead>
      <P>{c.intro}</P>

      <Section id="original-ticket" title={c.ticket.title}>
        <P>{c.ticket.intro}</P>
        <CheckList items={c.ticket.checks} />
        <Callout tone="warning">{rich(c.ticket.warning)}</Callout>
      </Section>

      <Section id="identity-proof" title={c.identity.title}>
        <P>{c.identity.intro}</P>
        <CheckList items={c.identity.docs} />
        <P>{c.identity.note}</P>
      </Section>

      <Section id="photographs" title={c.photographs.title}>
        <P>{c.photographs.text}</P>
      </Section>

      <Section id="pan-card" title={c.pan.title}>
        <P>{c.pan.intro}</P>
        <CheckList items={c.pan.checks} />
        <P>{rich(c.pan.note)}</P>
      </Section>

      <Section id="bank-details" title={c.bank.title}>
        <P>{c.bank.intro}</P>
        <CheckList items={c.bank.docs} />
        <Callout tone="danger">{c.bank.warning}</Callout>
      </Section>

      <Section id="claim-form" title={c.claimForm.title}>
        <P>{c.claimForm.intro}</P>
        <CheckList items={c.claimForm.fields} />
        <P>{c.claimForm.note}</P>
      </Section>

      <Section id="address-proof" title={c.address.title}>
        <P>{c.address.text}</P>
      </Section>

      <Section id="self-attested" title={c.selfAttested.title}>
        <P>{c.selfAttested.intro}</P>
        <CheckList items={c.selfAttested.order} />
        <P>{c.selfAttested.note}</P>
      </Section>

      <Section id="how-to-submit" title={c.submit.title}>
        <StepList steps={c.submit.steps} />
        <P>{rich(c.submit.bank)}</P>
        <RecentDrawsAnalysis
          draws={recentDraws}
          variant="deadline"
          title={c.submit.deadlinesTitle}
          intro={c.submit.deadlinesIntro}
          locale={locale}
        />
      </Section>

      <Section id="remember" title={c.remember.title}>
        <CheckList items={c.remember.items} />
        <P>{c.remember.note}</P>
      </Section>

      <Section id="conclusion" title={c.conclusion.title}>
        <P>{c.conclusion.summary}</P>
        <P>{rich(c.conclusion.prepare)}</P>
        <P>
          <strong>{c.conclusion.closing}</strong>
        </P>
      </Section>
    </>
  );
};

export default ClaimDocumentsGuideContent;
