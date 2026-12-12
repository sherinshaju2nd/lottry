import type { ReactNode } from "react";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { renderRich } from "@/components/i18n/RichText";
import { Callout, CheckList, InlineLink, Lead, P, Section } from "./GuideBlocks";
import { DRAW_SCHEDULE_COPY } from "./copy/DrawSchedule.copy";

/** The seven weekly series, in the order the article lists them. */
const WEEKLY_SERIES_CODES = ["SM", "BT", "SS", "DL", "KN", "SK", "KR"];

const blogLink = (slug: string) => {
  const BlogLink = (children: ReactNode) => <InlineLink href={getBlogPath(slug)}>{children}</InlineLink>;
  return BlogLink;
};

const LINK_TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  lotteries: (children: ReactNode) => <InlineLink href="/lotteries">{children}</InlineLink>,
  lostGuide: blogLink("what-happens-if-you-lose-kerala-lottery-ticket"),
  taxGuide: blogLink("kerala-lottery-tax-deduction-on-winnings"),
  ageGuide: blogLink("minimum-age-to-buy-kerala-lottery-ticket"),
};

const rich = (text: string) => renderRich(text, { tags: LINK_TAGS });
const paragraphs = (items: string[]) => items.map((text) => <P key={text}>{rich(text)}</P>);

const DrawScheduleGuideContent = ({ locale }: { locale: Locale }) => {
  const c = DRAW_SCHEDULE_COPY[locale];
  const { whoDecides, weekly, factors, advance, lostTicket, tax } = c;

  return (
    <>
      <Lead>{c.lead}</Lead>
      {paragraphs(c.intro)}

      <Section id="who-decides" title={whoDecides.title}>
        {paragraphs(whoDecides.paragraphs)}
        <Callout tone="info">{rich(whoDecides.callout)}</Callout>
        <P>{whoDecides.outro}</P>
      </Section>

      <Section id="weekly-schedules" title={weekly.title}>
        <P>{weekly.paragraph}</P>
        <P>{weekly.seriesIntro}</P>
        <CheckList items={WEEKLY_SERIES_CODES.map((code) => getLotteryName(locale, code))} />
        <P>{rich(weekly.outro)}</P>
      </Section>

      <Section id="factors" title={factors.title}>
        <P>{factors.intro}</P>
        <CheckList items={factors.items.map(rich)} />
        <P>{factors.outro}</P>
      </Section>

      <Section id="announced-in-advance" title={advance.title}>
        <P>{advance.paragraph}</P>
        <P>{advance.detailsIntro}</P>
        <CheckList items={advance.details} />
        <P>{advance.outro}</P>
      </Section>

      <Section id="venue" title={c.venue.title}>
        {paragraphs(c.venue.paragraphs)}
      </Section>

      <Section id="postponed" title={c.postponed.title}>
        {paragraphs(c.postponed.paragraphs)}
        <Callout tone="warning">{c.postponed.callout}</Callout>
      </Section>

      <Section id="check-online" title={c.checkOnline.title}>
        {paragraphs(c.checkOnline.paragraphs)}
      </Section>

      <Section id="lost-ticket" title={lostTicket.title}>
        <P>{lostTicket.paragraph}</P>
        <P>{lostTicket.precautionsIntro}</P>
        <CheckList items={lostTicket.precautions} />
        <P>{rich(lostTicket.outro)}</P>
      </Section>

      <Section id="tax" title={tax.title}>
        <P>{tax.paragraph}</P>
        <Callout tone="info">{rich(tax.callout)}</Callout>
        <P>{tax.pointsIntro}</P>
        <CheckList items={tax.points} />
        <P>{rich(tax.outro)}</P>
      </Section>

      <Section id="minimum-age" title={c.minimumAge.title}>
        {paragraphs(c.minimumAge.paragraphs)}
      </Section>

      <Section id="follow-official" title={c.followOfficial.title}>
        {paragraphs(c.followOfficial.paragraphs)}
      </Section>

      <Section id="conclusion" title={c.conclusion.title}>
        {paragraphs(c.conclusion.paragraphs)}
      </Section>
    </>
  );
};

export default DrawScheduleGuideContent;
