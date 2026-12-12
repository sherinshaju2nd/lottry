import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { Callout, CheckList, InlineLink, Lead, P, Section } from "./GuideBlocks";
import { SOCIAL_IMPACT_COPY } from "./copy/SocialImpact.copy";

/** Card colours for the CAG figures (receipts, expenditure, net), in the order of the copy's cagFigures. */
const CAG_COLORS = ["#0E7490", "#B45309", "#15803D"] as const;

const RICH_TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  agent: (children: ReactNode) => <InlineLink href={getBlogPath("kerala-lottery-agent-commission-on-winning-tickets")}>{children}</InlineLink>,
  karunya: (children: ReactNode) => <InlineLink href="/karunya">{children}</InlineLink>,
  karunyaPlus: (children: ReactNode) => <InlineLink href="/karunyaplus">{children}</InlineLink>,
  age: (children: ReactNode) => <InlineLink href={getBlogPath("minimum-age-to-buy-kerala-lottery-ticket")}>{children}</InlineLink>,
  online: (children: ReactNode) => <InlineLink href={getBlogPath("why-online-kerala-lottery-ticket-sales-are-illegal")}>{children}</InlineLink>,
  tax: (children: ReactNode) => <InlineLink href={getBlogPath("kerala-lottery-tax-deduction-on-winnings")}>{children}</InlineLink>,
};

const SocialImpactGuideContent = ({ locale }: { locale: Locale }) => {
  const c = SOCIAL_IMPACT_COPY[locale];
  const rich = (text: string) => renderRich(text, { tags: RICH_TAGS });

  return (
    <>
      <Lead>{c.lead}</Lead>

      <Section id="quick-answer" title={c.quickTitle}>
        <Callout tone="info">{rich(c.quickCallout)}</Callout>
      </Section>

      <Section id="public-welfare" title={c.welfareTitle}>
        <P>{rich(c.welfareText)}</P>
        <CheckList items={c.welfareAreas} />
      </Section>

      <Section id="karunya-fund" title={c.kbfTitle}>
        <P>{c.kbfText}</P>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
          {c.kbfConditions.map((condition) => (
            <Box key={condition} sx={{ px: 1.75, py: 0.75, borderRadius: "999px", bgcolor: "#FFF1F2", border: "1px solid #FECDD3", color: "#9F1239", fontWeight: 700, fontSize: "0.88rem" }}>
              {condition}
            </Box>
          ))}
        </Box>
        <P>{rich(c.kbfAfter)}</P>
      </Section>

      <Section id="medical-expenses" title={c.medicalTitle}>
        <P>{c.medicalText}</P>
      </Section>

      <Section id="employment" title={c.employmentTitle}>
        <P>{c.employmentIntro}</P>
        <CheckList items={c.jobs} />
        <P>{c.employmentAfter}</P>
      </Section>

      <Section id="revenue" title={c.revenueTitle}>
        <P>{c.revenueText}</P>
        <CheckList items={c.publicSpending} />
        <P>{c.cagIntro}</P>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          {c.cagFigures.map(({ label, value }, index) => (
            <Grid key={label} size={{ xs: 12, sm: 4 }}>
              <Paper elevation={0} sx={{ p: 2.25, textAlign: "center", borderRadius: "12px", border: "1.5px solid #E2E8F0", height: "100%" }}>
                <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#64748B" }}>{label}</Typography>
                <Typography sx={{ fontSize: "1.35rem", fontWeight: 900, color: CAG_COLORS[index] ?? CAG_COLORS[0] }}>{value}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        <P>{c.revenueAfter}</P>
      </Section>

      <Section id="weaker-sections" title={c.weakerTitle}>
        <P>{c.weakerText}</P>
      </Section>

      <Section id="responsible-play" title={c.responsibleTitle}>
        <P>{c.responsibleText}</P>
        <CheckList items={c.precautions} />
        <P>{rich(c.responsibleAfter)}</P>
      </Section>

      <Section id="transparency" title={c.transparencyTitle}>
        <P>{c.transparencyText}</P>
      </Section>

      <Section id="wider-importance" title={c.widerTitle}>
        <P>{rich(c.widerText)}</P>
      </Section>

      <Section id="conclusion" title={c.conclusionTitle}>
        <P>{rich(c.conclusionText)}</P>
      </Section>
    </>
  );
};

export default SocialImpactGuideContent;
