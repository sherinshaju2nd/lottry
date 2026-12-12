import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { getBlogPath } from "@/data/blogs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { BODY_SX, Callout, InlineLink, Lead, P, Section, StepList } from "./GuideBlocks";
import { LOST_TICKET_COPY } from "./copy/LostTicket.copy";

const CLAIM_GUIDE_PATH = getBlogPath("how-to-claim-kerala-lottery-prize");
/** Only the first proof in the comparison (the original ticket) is accepted for a claim. */
const ACCEPTED_PROOF_INDEX = 0;

const RICH_TAGS = {
  result: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  claim: (children: ReactNode) => <InlineLink href={CLAIM_GUIDE_PATH}>{children}</InlineLink>,
};

const rich = (text: string) => renderRich(text, { tags: RICH_TAGS });

const LostTicketGuideContent = ({ locale }: { locale: Locale }) => {
  const c = LOST_TICKET_COPY[locale];
  return (
    <>
      <Lead>{c.lead}</Lead>
      <P>{c.questions}</P>
      <Typography sx={{ ...BODY_SX, mb: 4 }}>{c.introOutro}</Typography>

      <Section id="what-happens" title={c.whatHappens.title}>
        {c.whatHappens.paragraphs.map((text) => (
          <P key={text}>{text}</P>
        ))}
        <Callout tone="warning">{c.whatHappens.warning}</Callout>
        <P>{rich(c.whatHappens.closing)}</P>
      </Section>

      <Section id="can-you-still-claim" title={c.canStillClaim.title}>
        {c.canStillClaim.paragraphs.map((text) => (
          <P key={text}>{text}</P>
        ))}
      </Section>

      <Section id="what-to-do" title={c.whatToDo.title}>
        <Typography sx={{ ...BODY_SX, mb: 3 }}>{c.whatToDo.intro}</Typography>
        <StepList steps={c.whatToDo.steps} />
        <Typography sx={{ ...BODY_SX, mt: 3 }}>{c.whatToDo.closing}</Typography>
      </Section>

      <Section id="claim-without-ticket" title={c.withoutTicket.title}>
        {c.withoutTicket.paragraphs.map((text) => (
          <P key={text}>{text}</P>
        ))}
        <Callout tone="warning">{c.withoutTicket.warning}</Callout>
      </Section>

      <Section id="photocopy" title={c.photocopy.title}>
        {c.photocopy.paragraphs.map((text) => (
          <P key={text}>{text}</P>
        ))}
        <Typography sx={{ ...BODY_SX, mb: 3 }}>{c.photocopy.closing}</Typography>
        <Paper elevation={0} sx={{ borderRadius: "14px", border: "1.5px solid #E2E8F0", overflow: "hidden" }}>
          {c.photocopy.proofs.map(({ item, note }, index) => {
            const accepted = index === ACCEPTED_PROOF_INDEX;
            return (
              <Box
                key={item}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  px: 2.5,
                  py: 1.75,
                  bgcolor: accepted ? "#F0FDF4" : "#FFFFFF",
                  borderTop: index === 0 ? "none" : "1px solid #F1F5F9",
                }}
              >
                {accepted ? <CheckCircleIcon sx={{ color: "#16A34A" }} /> : <CancelIcon sx={{ color: "#DC2626" }} />}
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: "0.95rem", color: "#0F172A" }}>{item}</Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: "#64748B" }}>{note}</Typography>
                </Box>
              </Box>
            );
          })}
        </Paper>
      </Section>

      <Section id="claim-rules" title={c.claimRules.title}>
        <Typography sx={{ ...BODY_SX, mb: 3 }}>{c.claimRules.intro}</Typography>
        <Grid container spacing={2}>
          {c.claimRules.rules.map(({ label, text }) => (
            <Grid key={label} size={{ xs: 12, sm: 6 }}>
              <Paper elevation={0} sx={{ p: 2.25, height: "100%", borderRadius: "12px", bgcolor: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                <Typography sx={{ fontWeight: 800, color: "#0B3C5D", fontSize: "0.95rem", mb: 0.5 }}>{label}</Typography>
                <Typography sx={{ fontSize: "0.9rem", color: "#475569", lineHeight: 1.65 }}>{text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        <Callout tone="info">{rich(c.claimRules.note)}</Callout>
      </Section>

      <Section id="protect-ticket" title={c.protect.title}>
        <Typography sx={{ ...BODY_SX, mb: 3 }}>{c.protect.intro}</Typography>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: 1.25 }}>
          {c.protect.tips.map(({ title, text }) => (
            <Box component="li" key={title} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
              <CheckCircleIcon sx={{ color: "#16A34A", fontSize: 22, mt: 0.25 }} />
              <Typography sx={{ color: "#334155", lineHeight: 1.7 }}>
                <strong>{title}:</strong> {text}
              </Typography>
            </Box>
          ))}
        </Box>
        <Callout tone="info">{c.protect.note}</Callout>
      </Section>

      <Section id="conclusion" title={c.conclusion.title}>
        {c.conclusion.paragraphs.map((text) => (
          <P key={text}>{text}</P>
        ))}
      </Section>
    </>
  );
};

export default LostTicketGuideContent;
