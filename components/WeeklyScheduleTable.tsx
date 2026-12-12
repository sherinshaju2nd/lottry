"use client";

import Link from "@/components/i18n/LocaleLink";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { HIDE_ON_MOBILE_CELL, MIN_TAP_SIZE } from "@/lib/responsiveSx";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatWeekday } from "@/lib/i18n/format";
import { getLotteryName } from "@/lib/i18n/lotteryNames";

/** dayDate: any date on that weekday (the week of 5 Jan 2026), for the localized weekday name. */
const WEEKLY_SCHEDULE = [
  { name: "BHAGYATHARA", dayDate: "2026-01-05", code: "BT", slug: "bhagyathara" },
  { name: "STHREE-SAKTHI", dayDate: "2026-01-06", code: "SS", slug: "sthreesakthi" },
  { name: "DHANALEKSHMI", dayDate: "2026-01-07", code: "DL", slug: "dhanalekshmi" },
  { name: "KARUNYA PLUS", dayDate: "2026-01-08", code: "KN", slug: "karunyaplus" },
  { name: "SUVARNA KERALAM", dayDate: "2026-01-09", code: "SK", slug: "suvarnakeralam" },
  { name: "KARUNYA", dayDate: "2026-01-10", code: "KR", slug: "karunya" },
  { name: "SAMRUDHI", dayDate: "2026-01-11", code: "SM", slug: "samrudhi" },
] as const;

const WEEKLY_TICKET_PRICE = "₹50";

/** Uppercase only in English (globals.css resets it for other scripts). */
const headCellSx = {
  fontWeight: 800,
  color: "#0B3C5D",
  py: 1.8,
  fontSize: "0.85rem",
  lineHeight: 1.3,
  textTransform: "uppercase",
} as const;

/**
 * Weekly draw schedule table used on both home layouts.
 * On phones the prize / price / action columns (identical for every row) are hidden
 * and summarised in a footer line, so the table fits without sideways scrolling.
 */
const WeeklyScheduleTable = () => {
  const locale = useLocale();
  const t = useT("widgets");
  const tc = useT("common");
  const weeklyPrize = `₹1 ${tc("crore")}`;
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: "18px",
        border: "1px solid #E2E8F0",
        overflow: "hidden",
        mb: 2.5,
        boxShadow: "0 4px 18px rgba(11, 60, 93, 0.04)",
      }}
    >
      <TableContainer>
        <Table size="medium">
          <TableHead sx={{ bgcolor: "#F8FAFC" }}>
            <TableRow>
              <TableCell sx={headCellSx}>{t("scheduleColLottery")}</TableCell>
              <TableCell sx={headCellSx}>{t("scheduleColDay")}</TableCell>
              <TableCell sx={headCellSx}>{t("scheduleColCode")}</TableCell>
              <TableCell sx={{ ...headCellSx, ...HIDE_ON_MOBILE_CELL }}>{t("scheduleColJackpot")}</TableCell>
              <TableCell sx={{ ...headCellSx, ...HIDE_ON_MOBILE_CELL }}>{t("scheduleColPrice")}</TableCell>
              <TableCell sx={{ ...headCellSx, ...HIDE_ON_MOBILE_CELL, textAlign: "right" }}>{t("scheduleColAction")}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {WEEKLY_SCHEDULE.map(({ name, dayDate, code, slug }, idx) => (
              <TableRow
                key={code}
                sx={{
                  bgcolor: idx % 2 === 1 ? "#FAFCFF" : "#FFFFFF",
                  transition: "background-color 0.15s ease",
                  "&:hover": { bgcolor: "#F0F7FF" },
                }}
              >
                <TableCell sx={{ fontWeight: 800, py: { xs: 0.5, sm: 1.8 } }}>
                  <Link
                    href={`/${slug}`}
                    style={{
                      color: "#0B3C5D",
                      textDecoration: "none",
                      fontWeight: 800,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      minHeight: MIN_TAP_SIZE,
                    }}
                  >
                    {locale === "en" ? name : getLotteryName(locale, code, name)}
                    <ArrowForwardIcon sx={{ fontSize: 15, color: "#2563EB" }} />
                  </Link>
                </TableCell>
                <TableCell sx={{ color: "#334155", fontWeight: 600 }}>{formatWeekday(locale, dayDate)}</TableCell>
                <TableCell>
                  <Chip
                    label={code}
                    size="small"
                    sx={{
                      fontWeight: 800,
                      bgcolor: "#EFF6FF",
                      color: "#1D4ED8",
                      borderRadius: "8px",
                      border: "1px solid #BFDBFE",
                    }}
                  />
                </TableCell>
                <TableCell sx={HIDE_ON_MOBILE_CELL}>
                  <Chip
                    label={weeklyPrize}
                    size="small"
                    icon={
                      <EmojiEventsIcon
                        sx={{ fontSize: "14px !important", color: "#15803D !important" }}
                      />
                    }
                    sx={{
                      fontWeight: 800,
                      bgcolor: "#DCFCE7",
                      color: "#15803D",
                      borderRadius: "8px",
                      border: "1px solid #86EFAC",
                    }}
                  />
                </TableCell>
                <TableCell sx={{ ...HIDE_ON_MOBILE_CELL, color: "#475569", fontWeight: 700 }}>
                  {WEEKLY_TICKET_PRICE}
                </TableCell>
                <TableCell sx={{ ...HIDE_ON_MOBILE_CELL, textAlign: "right" }}>
                  <Button
                    component={Link}
                    href={`/${slug}`}
                    size="small"
                    variant="outlined"
                    sx={{
                      textTransform: "none",
                      borderRadius: "8px",
                      fontWeight: 700,
                      fontSize: "0.78rem",
                      py: 0.4,
                      px: 1.4,
                      borderColor: "#CBD5E1",
                      color: "#0B3C5D",
                      "&:hover": { borderColor: "#0B3C5D", bgcolor: "rgba(11, 60, 93, 0.04)" },
                    }}
                  >
                    {tc("viewResult")}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Typography
        sx={{
          display: { xs: "block", sm: "none" },
          px: 2,
          py: 1.25,
          fontSize: "0.8rem",
          color: "#475569",
          fontWeight: 600,
          borderTop: "1px solid #E2E8F0",
          bgcolor: "#F8FAFC",
        }}
      >
        {t("scheduleFooter", { prize: weeklyPrize, price: WEEKLY_TICKET_PRICE })}
      </Typography>
    </Paper>
  );
};

export default WeeklyScheduleTable;
