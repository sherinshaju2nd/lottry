import type { ReactNode } from "react";
import type { BlogRecentDraw } from "@/data/blogs";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import RecentDrawsAnalysis from "./RecentDrawsAnalysis";
import { FAKE_TICKET_COPY } from "./copy/FakeTicket.copy";
import { Callout, CheckList, InlineLink, Lead, P, Section, StepList } from "./GuideBlocks";

/** Inline links used inside the translated sentences (see the copy module). */
const TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  online: (children: ReactNode) => <InlineLink href={getBlogPath("why-online-kerala-lottery-ticket-sales-are-illegal")}>{children}</InlineLink>,
  documents: (children: ReactNode) => <InlineLink href={getBlogPath("documents-required-to-claim-kerala-lottery-prize")}>{children}</InlineLink>,
};
const rich = (text: string) => renderRich(text, { tags: TAGS });

const FakeTicketGuideContent = ({ recentDraws, locale }: { recentDraws: BlogRecentDraw[]; locale: Locale }) => {
  const c = FAKE_TICKET_COPY[locale];
  const { printing, number, alterations, drawDetails, physical, sellers, compare, winningNumber, suspect, tips, conclusion } = c;

  return (
    <>
      <Lead>{rich(c.lead)}</Lead>
      {c.intro.map((text) => (
        <P key={text}>{text}</P>
      ))}

      <Section id="printing-quality" title={printing.title}>
        <P>{printing.intro}</P>
        <CheckList items={printing.items} />
        <Callout tone="info">{printing.callout}</Callout>
      </Section>

      <Section id="ticket-number" title={number.title}>
        <P>{number.intro}</P>
        <CheckList items={number.items} tone="bad" />
        <P>{number.outro}</P>
      </Section>

      <Section id="alterations" title={alterations.title}>
        <P>{alterations.intro}</P>
        <CheckList items={alterations.items} tone="bad" />
        <Callout tone="warning">{alterations.callout}</Callout>
      </Section>

      <Section id="draw-details" title={drawDetails.title}>
        <P>{drawDetails.intro}</P>
        <CheckList items={drawDetails.items} tone="bad" />
        <RecentDrawsAnalysis
          draws={recentDraws}
          variant="verify"
          title={drawDetails.analysisTitle}
          intro={drawDetails.analysisIntro}
          locale={locale}
        />
      </Section>

      <Section id="physical-condition" title={physical.title}>
        <P>{physical.intro}</P>
        <CheckList items={physical.items} tone="bad" />
        <P>{physical.outro}</P>
      </Section>

      <Section id="unknown-sellers" title={sellers.title}>
        <P>{sellers.intro}</P>
        <CheckList items={sellers.items} tone="bad" />
        <P>{rich(sellers.outro)}</P>
      </Section>

      <Section id="compare-genuine" title={compare.title}>
        <P>{compare.intro}</P>
        <CheckList items={compare.items} />
        <P>{compare.outro}</P>
      </Section>

      <Section id="winning-number" title={winningNumber.title}>
        <P>{winningNumber.intro}</P>
        <StepList steps={winningNumber.steps} />
      </Section>

      <Section id="suspect-fake" title={suspect.title}>
        <P>{suspect.intro}</P>
        <CheckList items={suspect.items} />
        <Callout tone="danger">{suspect.callout}</Callout>
      </Section>

      <Section id="tips" title={tips.title}>
        <CheckList items={tips.items} />
        <P>{rich(tips.outro)}</P>
      </Section>

      <Section id="conclusion" title={conclusion.title}>
        {conclusion.paragraphs.map((text) => (
          <P key={text}>{rich(text)}</P>
        ))}
      </Section>
    </>
  );
};

export default FakeTicketGuideContent;
