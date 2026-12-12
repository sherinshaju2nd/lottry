import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import type { BlogRecentDraw } from "@/data/blogs";
import { getBlogPath } from "@/data/blogs";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import RecentDrawsAnalysis from "./RecentDrawsAnalysis";
import { BANK_SURRENDER_COPY } from "./copy/BankSurrender.copy";
import { Callout, CheckList, InlineLink, Lead, P, Section, StepList } from "./GuideBlocks";

/** Inline links used inside the translated sentences (see the copy module). */
const TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  checklist: (children: ReactNode) => <InlineLink href={getBlogPath("documents-required-to-claim-kerala-lottery-prize")}>{children}</InlineLink>,
  tds: (children: ReactNode) => <InlineLink href={getBlogPath("kerala-lottery-tax-deduction-on-winnings")}>{children}</InlineLink>,
  fake: (children: ReactNode) => <InlineLink href={getBlogPath("how-to-find-fake-kerala-lottery-tickets")}>{children}</InlineLink>,
};
const rich = (text: string) => renderRich(text, { tags: TAGS });

/** Bank names run longer in Indic scripts (single long words), so give them a wider cell. */
const bankCellSize = (locale: Locale) => (locale === DEFAULT_LOCALE ? { xs: 6, sm: 3 } : { xs: 12, sm: 6 });

const BankSurrenderGuideContent = ({ recentDraws, locale }: { recentDraws: BlogRecentDraw[]; locale: Locale }) => {
  const c = BANK_SURRENDER_COPY[locale];
  const { verify, eligibleBank, documents, formV, reverseSide, submit, verification, receiveMoney, deadline, safety, conclusion } = c;

  return (
    <>
      <Lead>{c.lead}</Lead>
      <P>{c.intro}</P>

      <Section id="verify-ticket" title={verify.title}>
        <P>{verify.intro}</P>
        <CheckList items={verify.items} />
        <P>{rich(verify.outro)}</P>
      </Section>

      <Section id="eligible-bank" title={eligibleBank.title}>
        <P>{eligibleBank.intro}</P>
        <Grid container spacing={1.5} sx={{ mb: 2.5 }}>
          {eligibleBank.banks.map((bank) => (
            <Grid key={bank} size={bankCellSize(locale)}>
              <Paper elevation={0} sx={{ p: 1.75, height: "100%", textAlign: "center", borderRadius: "12px", bgcolor: "#EEF2FF", border: "1px solid #C7D2FE" }}>
                <Typography sx={{ fontWeight: 800, color: "#312E81", fontSize: "0.9rem" }}>{bank}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        <Callout tone="info">{eligibleBank.callout}</Callout>
      </Section>

      <Section id="documents" title={documents.title}>
        <P>{rich(documents.intro)}</P>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          {documents.cards.map(({ label, text }, index) => (
            <Grid key={label} size={{ xs: 12, sm: 6 }}>
              <Paper elevation={0} sx={{ p: 2.25, height: "100%", borderRadius: "12px", bgcolor: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                <Typography sx={{ fontWeight: 800, color: "#0B3C5D", fontSize: "0.95rem", mb: 0.5 }}>
                  {index + 1}. {label}
                </Typography>
                <Typography sx={{ fontSize: "0.9rem", color: "#475569", lineHeight: 1.65 }}>{text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        <P>{documents.outro}</P>
      </Section>

      <Section id="form-v" title={formV.title}>
        <P>{formV.intro}</P>
        <CheckList items={formV.items} />
        <Callout tone="warning">{formV.callout}</Callout>
      </Section>

      <Section id="reverse-side" title={reverseSide.title}>
        {reverseSide.paragraphs.map((text) => (
          <P key={text}>{text}</P>
        ))}
      </Section>

      <Section id="submit-at-bank" title={submit.title}>
        <P>{submit.intro}</P>
        <StepList steps={submit.steps} />
        <Callout tone="info">{submit.callout}</Callout>
      </Section>

      <Section id="verification" title={verification.title}>
        <P>{verification.intro}</P>
        <CheckList items={verification.items} />
        <P>{verification.outro}</P>
      </Section>

      <Section id="receive-money" title={receiveMoney.title}>
        {receiveMoney.paragraphs.map((text) => (
          <P key={text}>{rich(text)}</P>
        ))}
      </Section>

      <Section id="deadline" title={deadline.title}>
        <P>{deadline.intro}</P>
        <Grid container spacing={1.5} sx={{ mb: 2 }}>
          {deadline.facts.map(({ value, label }) => (
            <Grid key={value} size={{ xs: 12, sm: 4 }}>
              <Box sx={{ p: 2, height: "100%", borderRadius: "12px", bgcolor: "#FEF2F2", border: "1px solid #FECACA", textAlign: "center" }}>
                <Typography sx={{ fontWeight: 900, fontSize: "1.5rem", color: "#B91C1C" }}>{value}</Typography>
                <Typography sx={{ fontSize: "0.85rem", color: "#7F1D1D", lineHeight: 1.5 }}>{label}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <P>{deadline.outro}</P>
        <RecentDrawsAnalysis
          draws={recentDraws}
          variant="deadline"
          title={deadline.analysisTitle}
          intro={deadline.analysisIntro}
          locale={locale}
        />
      </Section>

      <Section id="safety" title={safety.title}>
        <CheckList items={safety.items} />
        <P>{rich(safety.outro)}</P>
      </Section>

      <Section id="conclusion" title={conclusion.title}>
        {conclusion.paragraphs.map((text) => (
          <P key={text}>{text}</P>
        ))}
      </Section>
    </>
  );
};

export default BankSurrenderGuideContent;
