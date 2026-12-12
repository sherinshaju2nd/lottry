import type { ReactNode } from "react";
import Link from "@/components/i18n/LocaleLink";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import EventIcon from "@mui/icons-material/Event";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import type { BlogDrawContext } from "@/data/blogs";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { formatIsoDate, formatMessage, formatNumber, formatWeekday, localizeAmountUnits } from "@/lib/i18n/format";
import { getT } from "@/lib/i18n/server";
import { renderRich } from "@/components/i18n/RichText";
import { POOJA_BUMPER_2026_COPY, type PoojaBumper2026Copy } from "./copy/PoojaBumper2026.copy";
import { LINK_STYLE } from "./GuideBlocks";

const BODY_SX = { color: "#334155", mb: 2 } as const;
const H2_SX = { fontWeight: 800, color: "#0B3C5D", mb: 2 } as const;

/** BR-112 prize chart. `tier` is the common-namespace prize name used outside English. */
const PRIZE_TABLE = [
  { tier: "prize1st", category: "First Prize", amount: "₹12,00,00,000 (12 Crore)", winners: 1 },
  { tier: "prize2nd", category: "Second Prize", amount: "₹50,00,000 (50 Lakh)", winners: 10 },
  { tier: "prize3rd", category: "Third Prize", amount: "₹5,00,000 (5 Lakh)", winners: 10 },
  { tier: "prize4th", category: "Fourth Prize", amount: "₹3,00,000 (3 Lakh)", winners: 5 },
  { tier: "prize5th", category: "Fifth Prize", amount: "₹2,00,000 (2 Lakh)", winners: 10 },
  { tier: "prizeConsolation", category: "Consolation Prize", amount: "₹1,00,000 (1 Lakh)", winners: 4 },
  { tier: "prize6th", category: "Sixth Prize", amount: "₹5,000", winners: 8_100 },
  { tier: "prize7th", category: "Seventh Prize", amount: "₹1,000", winners: 64_800 },
  { tier: "prize8th", category: "Eighth Prize", amount: "₹500", winners: 1_29_600 },
  { tier: "prize9th", category: "Ninth Prize", amount: "₹300", winners: 1_40_400 },
] as const;

/** Display values for the announced draw (from lotteries.draw_date via the blog page). */
interface DrawView {
  url: string;
  dateLong: string;
  dateShort: string;
  /** e.g. "Saturday, 28 November 2026" (falls back to dateLong when no date is announced) */
  dateWithWeekday: string;
  drawTime: string;
  isUpcoming: boolean;
}

/** English keeps the server-formatted dates; other languages format the ISO date themselves. */
const toDrawView = (draw: BlogDrawContext | null, locale: Locale, c: PoojaBumper2026Copy): DrawView => {
  const date = draw?.date ?? null;
  const isEnglish = locale === DEFAULT_LOCALE;
  const weekday = date
    ? isEnglish
      ? new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" })
      : formatWeekday(locale, date)
    : null;
  const dateLong = isEnglish ? (draw?.dateLong ?? c.dateFallback) : date ? formatIsoDate(locale, date) : c.dateFallback;
  const dateShort = isEnglish
    ? (draw?.dateShort ?? c.tba)
    : date
      ? formatIsoDate(locale, date, { day: "numeric", month: "short" })
      : c.tba;
  return {
    url: draw?.url ?? "/pooja-bumper",
    dateLong,
    dateShort,
    dateWithWeekday: weekday ? formatMessage(c.dateWithWeekday, { weekday, date: dateLong }) : dateLong,
    drawTime: draw?.drawTime ?? "2:00 PM",
    isUpcoming: draw?.isUpcoming ?? true,
  };
};

const getQuickFacts = ({ dateLong, drawTime }: DrawView, c: PoojaBumper2026Copy, units: { crore: string; lakh: string }, locale: Locale) => [
  { label: c.facts.lottery, value: c.lotteryName },
  { label: c.facts.drawDate, value: dateLong },
  { label: c.facts.drawTime, value: formatMessage(c.timeIst, { time: drawTime }) },
  { label: c.facts.firstPrize, value: localizeAmountUnits(locale, "₹12 Crore", units) },
  { label: c.facts.ticketPrice, value: "₹300" },
  { label: c.facts.series, value: "JA, JB, JC, JD, JE" },
  { label: c.facts.totalPrize, value: "₹39,11,20,000" },
];

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <Box component="section" id={id} aria-labelledby={`${id}-heading`} sx={{ scrollMarginTop: 100, mb: 5 }}>
    <Typography id={`${id}-heading`} variant="h4" component="h2" sx={H2_SX}>
      {title}
    </Typography>
    {children}
  </Box>
);

const CheckList = ({ items }: { items: string[] }) => (
  <Box component="ul" sx={{ m: 0, mb: 2.5, pl: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 1 }}>
    {items.map((item) => (
      <Box component="li" key={item} sx={{ display: "flex", gap: 1.2, alignItems: "flex-start", color: "#334155" }}>
        <CheckCircleIcon sx={{ color: "#16A34A", fontSize: 20, mt: 0.4, flexShrink: 0 }} />
        <span>{item}</span>
      </Box>
    ))}
  </Box>
);

const OrderedSteps = ({ items }: { items: string[] }) => (
  <Box component="ol" sx={{ m: 0, mb: 2.5, pl: 3, display: "flex", flexDirection: "column", gap: 1, color: "#334155" }}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </Box>
);

const DrawPageCta = ({ view, c }: { view: DrawView; c: PoojaBumper2026Copy }) => (
  <Paper
    elevation={0}
    sx={{
      p: { xs: 2.5, sm: 3 },
      my: 3,
      borderRadius: "16px",
      background: "linear-gradient(135deg, #7C2D12 0%, #EA580C 100%)",
      color: "#FFFFFF",
      display: "flex",
      flexDirection: { xs: "column", sm: "row" },
      alignItems: { sm: "center" },
      justifyContent: "space-between",
      gap: 2,
    }}
  >
    <Box>
      <Typography sx={{ fontWeight: 900, fontSize: "1.05rem", display: "flex", alignItems: "center", gap: 1 }}>
        <EventIcon sx={{ fontSize: 20 }} /> {formatMessage(c.cta.title, { date: view.dateLong })}
      </Typography>
      <Typography sx={{ fontSize: "0.88rem", color: "#FFEDD5" }}>
        {view.isUpcoming ? formatMessage(c.cta.upcoming, { time: view.drawTime }) : c.cta.past}
      </Typography>
    </Box>
    <Button
      component={Link}
      href={view.url}
      variant="contained"
      sx={{
        bgcolor: "#FDE68A",
        color: "#7C2D12",
        fontWeight: 900,
        textTransform: "none",
        borderRadius: "10px",
        flexShrink: 0,
        "&:hover": { bgcolor: "#FCD34D" },
      }}
    >
      {view.isUpcoming ? c.cta.live : c.cta.view}
    </Button>
  </Paper>
);

const PoojaBumper2026GuideContent = ({ draw, locale }: { draw: BlogDrawContext | null; locale: Locale }) => {
  const c = POOJA_BUMPER_2026_COPY[locale];
  const tc = getT(locale, "common");
  const units = { crore: tc("crore"), lakh: tc("lakh") };
  const isEnglish = locale === DEFAULT_LOCALE;
  const view = toDrawView(draw, locale, c);
  const linkTo = (href: string, style: object = LINK_STYLE) => {
    const renderLink = (children: ReactNode) => (
      <Link href={href} style={style}>
        {children}
      </Link>
    );
    return renderLink;
  };
  const rich = (text: string) =>
    renderRich(text, {
      tags: {
        draw: linkTo(view.url),
        drawAmber: linkTo(view.url, { ...LINK_STYLE, color: "#92400E" }),
        history: linkTo("/pooja-bumper"),
        home: linkTo("/"),
        search: linkTo("/search"),
        tax: linkTo("/kerala-lottery-tax-deduction-on-winnings"),
        claim: linkTo("/how-to-claim-kerala-lottery-prize"),
        official: (children) => (
          <a href="https://statelottery.kerala.gov.in" target="_blank" rel="noopener noreferrer" style={LINK_STYLE}>
            {children}
          </a>
        ),
      },
      values: { date: view.dateLong, time: view.drawTime },
    });

  return (
    <>
      {/* Introduction */}
      <Typography sx={{ fontSize: { xs: "1.05rem", sm: "1.12rem" }, color: "#1E293B", mb: 3, lineHeight: 1.8 }}>
        {rich(c.intro1)}
      </Typography>
      <Typography sx={{ ...BODY_SX, mb: 4 }}>{rich(c.intro2)}</Typography>

      {/* Quick answer block (AEO: concise, extractable facts) */}
      <Section id="quick-answer" title={c.quickTitle}>
        <Typography sx={BODY_SX}>{rich(c.quickAnswer)}</Typography>
        <Paper variant="outlined" sx={{ borderRadius: "14px", overflow: "hidden", border: "1.5px solid #FED7AA" }}>
          <Box component="dl" sx={{ m: 0, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
            {getQuickFacts(view, c, units, locale).map(({ label, value }) => (
              <Box key={label} sx={{ p: 1.8, borderBottom: "1px solid #FFEDD5", bgcolor: "#FFF7ED" }}>
                <Typography component="dt" sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#9A3412", textTransform: "uppercase" }}>
                  {label}
                </Typography>
                <Typography component="dd" sx={{ m: 0, fontWeight: 800, color: "#0F172A" }}>
                  {value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Paper>
        <DrawPageCta view={view} c={c} />
      </Section>

      <Section id="what-is-pooja-bumper" title={c.whatTitle}>
        <Typography sx={BODY_SX}>{c.what1}</Typography>
        <Typography sx={BODY_SX}>{c.what2}</Typography>
        <Typography sx={{ color: "#334155" }}>{rich(c.what3)}</Typography>
      </Section>

      <Section id="ticket-price-prizes" title={c.pricesTitle}>
        <Typography sx={BODY_SX}>{rich(c.prices1)}</Typography>
        <Typography sx={BODY_SX}>{c.prices2}</Typography>

        <Paper variant="outlined" sx={{ borderRadius: "14px", overflowX: "auto", mb: 3 }}>
          <Box
            component="table"
            sx={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "0.92rem",
              "& th, & td": { p: 1.5, textAlign: "left", borderBottom: "1px solid #E2E8F0" },
              "& thead th": { bgcolor: "#0B3C5D", color: "#FFFFFF", fontWeight: 800 },
              "& tbody tr:nth-of-type(even)": { bgcolor: "#F8FAFC" },
              "& tbody tr:first-of-type": { bgcolor: "#FFFBEB", fontWeight: 800 },
            }}
          >
            <caption style={{ captionSide: "bottom", padding: 10, fontSize: "0.8rem", color: "#64748B" }}>{c.tableCaption}</caption>
            <thead>
              <tr>
                {c.tableHeads.map((head) => (
                  <th key={head} scope="col">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRIZE_TABLE.map(({ tier, category, amount, winners }) => (
                <tr key={tier}>
                  <th scope="row" style={{ fontWeight: 700 }}>
                    {isEnglish ? category : tc(tier)}
                  </th>
                  <td>{localizeAmountUnits(locale, amount, units)}</td>
                  <td>{formatNumber(locale, winners)}</td>
                </tr>
              ))}
            </tbody>
          </Box>
        </Paper>

        <Typography sx={BODY_SX}>{c.prices3}</Typography>
        <Typography sx={BODY_SX}>{c.prices4}</Typography>
        <Typography sx={{ color: "#334155" }}>{c.prices5}</Typography>
      </Section>

      <Section id="check-results" title={c.checkTitle}>
        <Typography sx={BODY_SX}>{c.check1}</Typography>
        <OrderedSteps items={c.checkSteps.map((step) => formatMessage(step, { date: view.dateLong }))} />
        <Typography sx={BODY_SX}>{rich(c.check2)}</Typography>
        <Typography sx={{ color: "#334155" }}>{rich(c.check3)}</Typography>
      </Section>

      <Section id="draw-date-time" title={c.drawTitle}>
        <Paper elevation={0} sx={{ p: 2.5, mb: 2.5, borderRadius: "14px", bgcolor: "#FFFBEB", border: "1.5px solid #FDE68A" }}>
          <Typography sx={{ fontWeight: 800, color: "#92400E", display: "flex", alignItems: "center", gap: 1 }}>
            <EmojiEventsIcon sx={{ color: "#D97706" }} /> {formatMessage(c.drawBox, { date: view.dateWithWeekday, time: view.drawTime })}
          </Typography>
          <Typography variant="body2" sx={{ color: "#78350F", mt: 0.5 }}>
            {rich(c.drawBoxNote)}
          </Typography>
        </Paper>
        <Typography sx={BODY_SX}>{c.draw1}</Typography>
        <Typography sx={BODY_SX}>{c.draw2}</Typography>
        <Typography sx={BODY_SX}>{c.draw3}</Typography>
        <Typography sx={{ color: "#334155" }}>{c.draw4}</Typography>
      </Section>

      <Section id="buy-tickets" title={c.buyTitle}>
        <Typography sx={BODY_SX}>{c.buy1}</Typography>
        <CheckList items={c.buyList} />
        <Typography sx={{ color: "#334155" }}>{c.buy2}</Typography>
      </Section>

      <Section id="first-prize-tax" title={c.taxTitle}>
        <Typography sx={BODY_SX}>{c.tax1}</Typography>
        <Typography sx={BODY_SX}>{rich(c.tax2)}</Typography>
        <CheckList items={c.taxList} />
        <Typography sx={{ color: "#334155" }}>{rich(c.tax3)}</Typography>
      </Section>

      <Section id="claim-prize" title={c.claimTitle}>
        <Typography sx={BODY_SX}>{c.claim1}</Typography>
        <OrderedSteps items={c.claimSteps} />
        <Typography sx={{ color: "#334155" }}>{rich(c.claim2)}</Typography>
      </Section>

      <Section id="rules" title={c.rulesTitle}>
        <Typography sx={BODY_SX}>{c.rules1}</Typography>
        <CheckList items={c.rulesList} />
        <Typography sx={{ color: "#334155" }}>{c.rules2}</Typography>
      </Section>

      <Section id="official-results" title={c.officialTitle}>
        <Typography sx={BODY_SX}>{rich(c.official1)}</Typography>
        <Typography sx={BODY_SX}>{rich(c.official2)}</Typography>
        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: "14px", bgcolor: "#FEF2F2", border: "1.5px solid #FECACA" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <WarningAmberIcon sx={{ color: "#DC2626" }} />
            <Typography sx={{ fontWeight: 800, color: "#991B1B" }}>{c.warnTitle}</Typography>
          </Box>
          <Typography variant="body2" sx={{ color: "#7F1D1D" }}>
            {c.warnText}
          </Typography>
        </Paper>
      </Section>

      <Section id="conclusion" title={c.conclusionTitle}>
        <Typography sx={BODY_SX}>{c.conclusion1}</Typography>
        <Typography sx={BODY_SX}>{rich(c.conclusion2)}</Typography>
        <Grid container spacing={1.5} sx={{ mt: 1 }}>
          {[
            { href: view.url, label: formatMessage(c.buttons.drawResult, { date: view.dateShort }) },
            { href: "/pooja-bumper", label: c.buttons.all },
            { href: "/search", label: c.buttons.checkTicket },
          ].map(({ href, label }) => (
            <Grid key={href} size={{ xs: 12, sm: 4 }}>
              <Button
                component={Link}
                href={href}
                fullWidth
                variant="outlined"
                sx={{ textTransform: "none", fontWeight: 800, borderRadius: "10px", color: "#0B3C5D", borderColor: "#CBD5E1" }}
              >
                {label}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Section>
    </>
  );
};

export default PoojaBumper2026GuideContent;
