import type { ReactNode } from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { Callout, CheckList, InlineLink, Lead, P, Section, StepList } from "./GuideBlocks";
import { AGENT_COMMISSION_COPY } from "./copy/AgentCommission.copy";

/** Inline links used inside the copy: <tag>…</tag> → guide or page. */
const LINK_TARGETS: Record<string, string> = {
  tax: getBlogPath("kerala-lottery-tax-deduction-on-winnings"),
  claim: getBlogPath("how-to-claim-kerala-lottery-prize"),
  docs: getBlogPath("documents-required-to-claim-kerala-lottery-prize"),
  online: getBlogPath("why-online-kerala-lottery-ticket-sales-are-illegal"),
  fake: getBlogPath("how-to-find-fake-kerala-lottery-tickets"),
  age: getBlogPath("minimum-age-to-buy-kerala-lottery-ticket"),
  impact: getBlogPath("kerala-lottery-social-impact-karunya-benevolent-fund"),
  home: "/",
};

const RICH_TAGS = Object.fromEntries(
  Object.entries(LINK_TARGETS).map(([tag, href]) => [tag, (children: ReactNode) => <InlineLink href={href}>{children}</InlineLink>]),
);

const rich = (text: string) => renderRich(text, { tags: RICH_TAGS });

const AgentCommissionGuideContent = ({ locale }: { locale: Locale }) => {
  const c = AGENT_COMMISSION_COPY[locale];
  return (
    <>
      <Lead>{c.lead}</Lead>

      <Section id="quick-answer" title={c.quickAnswer.title}>
        <Callout tone="info">{rich(c.quickAnswer.text)}</Callout>
      </Section>

      <Section id="who-are-agents" title={c.whoAre.title}>
        <P>{c.whoAre.intro}</P>
        <CheckList items={c.whoAre.locations} />
        <P>{c.whoAre.closing}</P>
      </Section>

      <Section id="sales-commission" title={c.salesCommission.title}>
        {c.salesCommission.paragraphs.map((text) => (
          <P key={text}>{text}</P>
        ))}
      </Section>

      <Section id="winning-commission" title={c.winningCommission.title}>
        <P>{c.winningCommission.intro}</P>
        <P>{rich(c.winningCommission.deduction)}</P>
      </Section>

      <Section id="how-it-works" title={c.howItWorks.title}>
        <P>{c.howItWorks.intro}</P>
        <StepList steps={c.howItWorks.steps} />
        <Callout tone="warning">{c.howItWorks.warning}</Callout>
      </Section>

      <Section id="why-agent-matters" title={c.whyAgent.title}>
        <P>{c.whyAgent.intro}</P>
        <CheckList items={c.whyAgent.help} />
        <P>{rich(c.whyAgent.closing)}</P>
      </Section>

      <Section id="agent-income" title={c.income.title}>
        <P>{c.income.intro}</P>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          {c.income.factors.map(({ title, text }) => (
            <Grid key={title} size={{ xs: 12, sm: 6 }}>
              <Paper elevation={0} sx={{ p: 2.25, height: "100%", borderRadius: "12px", bgcolor: "#F0FDF4", border: "1px solid #BBF7D0" }}>
                <Typography sx={{ fontWeight: 800, color: "#14532D", fontSize: "0.95rem", mb: 0.5 }}>{title}</Typography>
                <Typography sx={{ fontSize: "0.9rem", color: "#475569", lineHeight: 1.65 }}>{text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        <P>{c.income.closing}</P>
      </Section>

      <Section id="prize-categories" title={c.prizeCategories.title}>
        <P>{c.prizeCategories.intro}</P>
        <CheckList items={c.prizeCategories.rules} />
        <P>{c.prizeCategories.closing}</P>
      </Section>

      <Section id="support-agents" title={c.support.title}>
        <P>{c.support.intro}</P>
        <CheckList items={c.support.tips} />
        <P>{rich(c.support.closing)}</P>
      </Section>

      <Section id="responsibilities" title={c.responsibilities.title}>
        <CheckList items={c.responsibilities.items} />
        <P>{rich(c.responsibilities.closing)}</P>
      </Section>

      <Section id="conclusion" title={c.conclusion.title}>
        <P>{c.conclusion.summary}</P>
        <P>{rich(c.conclusion.impact)}</P>
      </Section>
    </>
  );
};

export default AgentCommissionGuideContent;
