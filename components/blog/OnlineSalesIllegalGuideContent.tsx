import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import type { BlogRecentDraw } from "@/data/blogs";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import RecentDrawsAnalysis from "./RecentDrawsAnalysis";
import { Callout, CheckList, InlineLink, Lead, P, Section, StepList } from "./GuideBlocks";
import { ONLINE_SALES_ILLEGAL_COPY } from "./copy/OnlineSalesIllegal.copy";

const RICH_TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  fake: (children: ReactNode) => <InlineLink href={getBlogPath("how-to-find-fake-kerala-lottery-tickets")}>{children}</InlineLink>,
  bank: (children: ReactNode) => (
    <InlineLink href={getBlogPath("surrender-kerala-lottery-winning-ticket-through-bank")}>{children}</InlineLink>
  ),
  docs: (children: ReactNode) => <InlineLink href={getBlogPath("documents-required-to-claim-kerala-lottery-prize")}>{children}</InlineLink>,
  agent: (children: ReactNode) => <InlineLink href={getBlogPath("kerala-lottery-agent-commission-on-winning-tickets")}>{children}</InlineLink>,
};

const OnlineSalesIllegalGuideContent = ({ recentDraws, locale }: { recentDraws: BlogRecentDraw[]; locale: Locale }) => {
  const c = ONLINE_SALES_ILLEGAL_COPY[locale];
  const rich = (text: string) => renderRich(text, { tags: RICH_TAGS });
  const allowedVsNot = [
    ...c.allowed.map((text) => ({ allowed: true, text })),
    ...c.notAllowed.map((text) => ({ allowed: false, text })),
  ];

  return (
    <>
      <Lead>{c.lead}</Lead>
      <P>{c.intro}</P>

      <Section id="why-prohibited" title={c.whyTitle}>
        <P>{c.whyText}</P>
        <Callout tone="warning">{c.whyCallout}</Callout>
        <P>{c.reasonsIntro}</P>
        <CheckList items={c.reasons} />
      </Section>

      <Section id="department-stand" title={c.departmentTitle}>
        <P>{c.departmentText}</P>
        <P>{rich(c.departmentResults)}</P>
      </Section>

      <Section id="risks" title={c.risksTitle}>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          {c.risks.map(({ title, text }) => (
            <Grid key={title} size={{ xs: 12, sm: 6 }}>
              <Paper elevation={0} sx={{ p: 2.25, height: "100%", borderRadius: "12px", bgcolor: "#FEF2F2", border: "1px solid #FECACA" }}>
                <Typography sx={{ fontWeight: 800, color: "#991B1B", fontSize: "0.95rem", mb: 0.5 }}>{title}</Typography>
                <Typography sx={{ fontSize: "0.9rem", color: "#475569", lineHeight: 1.65 }}>{text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        <P>{c.risksAfter}</P>
      </Section>

      <Section id="official-distribution" title={c.distributionTitle}>
        <P>{c.distributionText}</P>
        <CheckList items={c.ticketDetails} />
        <P>{rich(c.distributionAfter)}</P>
      </Section>

      <Section id="fake-ads" title={c.adsTitle}>
        <P>{c.adsText}</P>
        <CheckList items={c.adWarnings} tone="bad" />
        <P>{c.adsAfter}</P>
      </Section>

      <Section id="results-vs-buying" title={c.resultsTitle}>
        <P>{c.resultsText}</P>
        <Paper elevation={0} sx={{ borderRadius: "14px", border: "1.5px solid #E2E8F0", overflow: "hidden", mb: 2 }}>
          {allowedVsNot.map(({ allowed, text }, index) => (
            <Box
              key={text}
              sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2.5, py: 1.5, bgcolor: allowed ? "#F0FDF4" : "#FFFFFF", borderTop: index === 0 ? "none" : "1px solid #F1F5F9" }}
            >
              {allowed ? <CheckCircleIcon sx={{ color: "#16A34A", flexShrink: 0 }} /> : <CancelIcon sx={{ color: "#DC2626", flexShrink: 0 }} />}
              <Typography sx={{ fontWeight: 700, fontSize: "0.93rem", color: "#0F172A", minWidth: 0, overflowWrap: "anywhere" }}>{text}</Typography>
            </Box>
          ))}
        </Paper>
        <RecentDrawsAnalysis draws={recentDraws} variant="verify" title={c.recentTitle} intro={c.recentIntro} locale={locale} />
      </Section>

      <Section id="claim-prize" title={c.claimTitle}>
        <P>{c.claimText}</P>
        <StepList steps={c.claimSteps} />
        <Callout tone="info">{rich(c.claimCallout)}</Callout>
      </Section>

      <Section id="claim-documents" title={c.docsTitle}>
        <P>{c.docsText}</P>
        <CheckList items={c.claimDocs} />
        <P>{rich(c.docsAfter)}</P>
      </Section>

      <Section id="report" title={c.reportTitle}>
        <CheckList items={c.report} />
        <P>{c.reportAfter}</P>
      </Section>

      <Section id="conclusion" title={c.conclusionTitle}>
        <P>{c.conclusion1}</P>
        <P>{rich(c.conclusion2)}</P>
      </Section>
    </>
  );
};

export default OnlineSalesIllegalGuideContent;
