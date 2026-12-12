import Link from "@/components/i18n/LocaleLink";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import InsightsIcon from "@mui/icons-material/Insights";
import type { BlogRecentDraw } from "@/data/blogs";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { formatIsoDate } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";
import { getT, type Translator } from "@/lib/i18n/server";

/**
 * Data panel inside guide bodies (server component: it reads translations with getT, so never
 * import it from a "use client" file). Labels follow `locale`; English output is unchanged.
 */

type Variant = "verify" | "deadline";

interface Props {
  draws: BlogRecentDraw[];
  /** "verify": winning numbers to check a ticket against. "deadline": 90-day surrender dates. */
  variant: Variant;
  /** Already in the page language. */
  title: string;
  intro: string;
  /** Page language of the table labels, dates and lottery names (default English). */
  locale?: Locale;
}

/** A draw with its name and dates in the page language (English keeps the stored strings). */
interface LocalizedDraw extends BlogRecentDraw {
  displayName: string;
  displayDate: string;
  displayDeadline: string;
}

const HEAD_SX = { fontWeight: 800, color: "#0B3C5D", fontSize: "0.8rem", bgcolor: "#F1F5F9" } as const;
const CELL_SX = { fontSize: "0.86rem", color: "#334155", whiteSpace: "nowrap" } as const;

const localizeDraw = (locale: Locale, draw: BlogRecentDraw): LocalizedDraw =>
  locale === DEFAULT_LOCALE
    ? { ...draw, displayName: draw.name, displayDate: draw.dateLong, displayDeadline: draw.claimDeadlineLong }
    : {
        ...draw,
        displayName: getLotteryName(locale, draw.code, draw.name),
        displayDate: formatIsoDate(locale, draw.date),
        displayDeadline: formatIsoDate(locale, draw.claimDeadline),
      };

const deadlineChip = (t: Translator<"blog">, daysLeft: number) => {
  if (daysLeft < 0) return { label: t("rdExpired"), bg: "#FEE2E2", color: "#991B1B" };
  const label = t("rdDaysLeft", { count: daysLeft });
  return daysLeft <= 30 ? { label, bg: "#FEF3C7", color: "#92400E" } : { label, bg: "#DCFCE7", color: "#166534" };
};

/** Summary line computed from the draws, so the "analysis" always matches the table. */
const buildInsight = (t: Translator<"blog">, draws: LocalizedDraw[], variant: Variant): string => {
  const [latest] = draws;
  const oldest = draws[draws.length - 1];
  const lotteries = new Set(draws.map(({ name }) => name)).size;
  if (variant === "verify") {
    const places = new Set(draws.map(({ location }) => location).filter(Boolean)).size;
    return t("rdInsightVerify", { count: draws.length, from: oldest.displayDate, to: latest.displayDate, lotteries, places });
  }
  return t("rdInsightDeadline", {
    oldestName: oldest.displayName,
    oldestCode: oldest.code,
    oldestDate: oldest.displayDate,
    oldestDeadline: oldest.displayDeadline,
    latestName: latest.displayName,
    latestCode: latest.code,
    latestDate: latest.displayDate,
    latestDeadline: latest.displayDeadline,
  });
};

const RecentDrawsAnalysis = ({ draws, variant, title, intro, locale = DEFAULT_LOCALE }: Props) => {
  if (draws.length === 0) return null;
  const t = getT(locale, "blog");
  const tc = getT(locale, "common");
  const isDeadline = variant === "deadline";
  const rows = draws.map((draw) => localizeDraw(locale, draw));
  // Short English headers stay on one line; longer translated ones may wrap.
  const headSx = locale === DEFAULT_LOCALE ? { ...HEAD_SX, whiteSpace: "nowrap" } : { ...HEAD_SX, minWidth: 96 };

  return (
    <Paper
      component="aside"
      aria-label={title}
      elevation={0}
      sx={{ my: 4, borderRadius: "16px", border: "1.5px solid #BFDBFE", overflow: "hidden", bgcolor: "#FFFFFF" }}
    >
      <Box sx={{ p: { xs: 2, sm: 2.5 }, bgcolor: "#EFF6FF", borderBottom: "1px solid #BFDBFE" }}>
        <Typography component="h3" sx={{ fontWeight: 900, color: "#1E3A8A", fontSize: "1.05rem", display: "flex", alignItems: "center", gap: 1 }}>
          <InsightsIcon sx={{ color: "#2563EB", flexShrink: 0 }} /> {title}
        </Typography>
        <Typography sx={{ color: "#1E3A8A", fontSize: "0.88rem", mt: 0.75, lineHeight: 1.6 }}>{intro}</Typography>
      </Box>
      <Box sx={{ overflowX: "auto" }}>
        <Table size="small" aria-label={title}>
          <TableHead>
            <TableRow>
              <TableCell sx={headSx}>{tc("drawDate")}</TableCell>
              <TableCell sx={headSx}>{tc("lottery")}</TableCell>
              <TableCell sx={headSx}>{t("rdFirstTicket")}</TableCell>
              <TableCell sx={headSx}>{t(isDeadline ? "rdSurrenderBy" : "rdSoldAt")}</TableCell>
              {isDeadline && <TableCell sx={headSx}>{t("rdStatus")}</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(({ code, date, displayName, displayDate, displayDeadline, firstTicket, location, url, daysLeft }) => {
              const chip = deadlineChip(t, daysLeft);
              return (
                <TableRow key={`${code}-${date}`} hover>
                  <TableCell sx={CELL_SX}>
                    <time dateTime={date}>{displayDate}</time>
                  </TableCell>
                  <TableCell sx={CELL_SX}>
                    <Link href={url} style={{ color: "#0B3C5D", fontWeight: 700 }}>
                      {displayName} {code}
                    </Link>
                  </TableCell>
                  <TableCell sx={{ ...CELL_SX, fontFamily: "monospace", fontWeight: 800, color: "#B91C1C", fontSize: "0.92rem" }}>
                    {firstTicket || "—"}
                  </TableCell>
                  <TableCell sx={CELL_SX}>{isDeadline ? displayDeadline : location || "—"}</TableCell>
                  {isDeadline && (
                    <TableCell sx={CELL_SX}>
                      <Chip size="small" label={chip.label} sx={{ bgcolor: chip.bg, color: chip.color, fontWeight: 800 }} />
                    </TableCell>
                  )}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
      <Typography sx={{ p: { xs: 2, sm: 2.5 }, fontSize: "0.85rem", color: "#475569", lineHeight: 1.6, borderTop: "1px solid #E2E8F0" }}>
        <strong>{t("rdAnalysis")}</strong> {buildInsight(t, rows, variant)}
      </Typography>
    </Paper>
  );
};

export default RecentDrawsAnalysis;
