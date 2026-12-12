import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { getBlogPath } from "@/data/blogs";
import { getLotteryUrl } from "@/lib/lotterySlugs";
import type { Locale } from "@/lib/i18n/config";
import { renderRich } from "@/components/i18n/RichText";
import { Callout, CheckList, InlineLink, Lead, P, Section, StepList } from "./GuideBlocks";
import { BUMPER_DRAWS_COPY } from "./copy/BumperDraws.copy";

const LINK_TAGS = {
  home: (children: ReactNode) => <InlineLink href="/">{children}</InlineLink>,
  poojaResult: (children: ReactNode) => <InlineLink href={getLotteryUrl("PB")}>{children}</InlineLink>,
  poojaGuide: (children: ReactNode) => <InlineLink href={getBlogPath("pooja-bumper-lottery-2026")}>{children}</InlineLink>,
  bankGuide: (children: ReactNode) => (
    <InlineLink href={getBlogPath("surrender-kerala-lottery-winning-ticket-through-bank")}>{children}</InlineLink>
  ),
  ageGuide: (children: ReactNode) => <InlineLink href={getBlogPath("minimum-age-to-buy-kerala-lottery-ticket")}>{children}</InlineLink>,
  onlineGuide: (children: ReactNode) => (
    <InlineLink href={getBlogPath("why-online-kerala-lottery-ticket-sales-are-illegal")}>{children}</InlineLink>
  ),
};

const rich = (text: string) => renderRich(text, { tags: LINK_TAGS });

const H3_SX = { fontWeight: 800, fontSize: "1.1rem", color: "#0F172A", mb: 1.5 } as const;
const NOTE_SX = { fontSize: "0.82rem", color: "#64748B", mb: 3 } as const;
const cellSx = { px: 2, py: 1.25, fontSize: "0.92rem", borderTop: "1px solid #F1F5F9" } as const;

/** Two-column table; scrolls sideways inside its card if a translated row is wider than the screen. */
const InfoTable = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <Paper elevation={0} sx={{ borderRadius: "14px", border: "1.5px solid #E2E8F0", overflowX: "auto", mb: 1.5 }}>
    <Box component="table" sx={{ width: "100%", borderCollapse: "collapse" }}>
      <Box component="thead" sx={{ bgcolor: "#0B3C5D" }}>
        <tr>
          {head.map((label) => (
            <Box component="th" key={label} scope="col" sx={{ px: 2, py: 1.25, textAlign: "left", color: "#FFFFFF", fontSize: "0.85rem", fontWeight: 800 }}>
              {label}
            </Box>
          ))}
        </tr>
      </Box>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <Box component="td" sx={{ ...cellSx, color: "#475569" }}>{label}</Box>
            <Box component="td" sx={{ ...cellSx, fontWeight: 700, color: "#0F172A" }}>{value}</Box>
          </tr>
        ))}
      </tbody>
    </Box>
  </Paper>
);

const Paragraphs = ({ items }: { items: string[] }) => (
  <>
    {items.map((text) => (
      <P key={text}>{rich(text)}</P>
    ))}
  </>
);

const BumperDrawsGuideContent = ({ locale }: { locale: Locale }) => {
  const c = BUMPER_DRAWS_COPY[locale];
  const { pooja, surrender, minimumAge } = c;

  return (
    <>
      <Lead>{c.lead}</Lead>
      <Paragraphs items={c.intro} />

      <Section id="prize-structures" title={c.prizeStructures.title}>
        <Paragraphs items={c.prizeStructures.paragraphs} />
        <Callout tone="warning">{c.prizeStructures.callout}</Callout>
      </Section>

      <Section id="special-occasions" title={c.specialOccasions.title}>
        <Paragraphs items={c.specialOccasions.paragraphs} />
      </Section>

      <Section id="large-prizes" title={c.largePrizes.title}>
        <Paragraphs items={c.largePrizes.paragraphs} />
      </Section>

      <Section id="pooja-bumper-2026" title={pooja.title}>
        <P>{pooja.intro}</P>
        <Typography component="h3" sx={H3_SX}>
          {pooja.detailsHeading}
        </Typography>
        <InfoTable head={pooja.detailsHead} rows={pooja.details} />
        <Typography sx={NOTE_SX}>{pooja.detailsNote}</Typography>

        <Typography component="h3" sx={H3_SX}>
          {pooja.prizesHeading}
        </Typography>
        <InfoTable head={pooja.prizesHead} rows={pooja.prizes} />
        <Typography sx={NOTE_SX}>{pooja.prizesNote}</Typography>

        <Typography component="h3" sx={H3_SX}>
          {pooja.checkHeading}
        </Typography>
        <P>{pooja.checkIntro}</P>
        <StepList steps={pooja.checkSteps.map((title) => ({ title, desc: "" }))} />
        <P>{rich(pooja.links)}</P>
      </Section>

      <Section id="surrender-through-bank" title={surrender.title}>
        <P>{surrender.intro}</P>
        <Typography component="h3" sx={H3_SX}>
          {surrender.stepsHeading}
        </Typography>
        <StepList
          steps={surrender.steps.map(({ title, desc }) => ({ title, desc: desc ?? <CheckList items={surrender.documents} /> }))}
        />
        <P>{rich(surrender.note)}</P>
        <Typography component="h3" sx={H3_SX}>
          {surrender.whyHeading}
        </Typography>
        <P>{surrender.why}</P>
      </Section>

      <Section id="minimum-age" title={minimumAge.title}>
        <P>{minimumAge.intro}</P>
        <CheckList items={minimumAge.reasons.map(rich)} />
        <P>{rich(minimumAge.outro)}</P>
      </Section>

      <Section id="digital-platforms" title={c.digitalPlatforms.title}>
        <Paragraphs items={c.digitalPlatforms.paragraphs} />
      </Section>

      <Section id="responsible-participation" title={c.responsible.title}>
        <P>{c.responsible.paragraph}</P>
        <Callout tone="danger">{rich(c.responsible.callout)}</Callout>
      </Section>

      <Section id="conclusion" title={c.conclusion.title}>
        <Paragraphs items={c.conclusion.paragraphs} />
      </Section>
    </>
  );
};

export default BumperDrawsGuideContent;
