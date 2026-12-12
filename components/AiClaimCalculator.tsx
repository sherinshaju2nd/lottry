"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import CalculateIcon from "@mui/icons-material/Calculate";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { calculateClaim, type ClaimOffice } from "@/lib/claimCalculator";
import { useT } from "@/lib/i18n/client";
import type { MessageKey } from "@/lib/i18n/messages";

/**
 * Prize claim calculator on /claim. Strings come from the "claim" namespace (keys "calc*"),
 * which the page passes in through an <I18nProvider>.
 */
type ClaimKey = MessageKey<"claim">;

const PRESET_AMOUNTS: readonly { labelKey: ClaimKey; value: number }[] = [
  { labelKey: "calcPresetOnam", value: 300000000 },
  { labelKey: "calcPresetXmas", value: 250000000 },
  { labelKey: "calcPresetWeekly", value: 10000000 },
  { labelKey: "calcPreset2ndA", value: 3000000 },
  { labelKey: "calcPreset2ndB", value: 2500000 },
  { labelKey: "calcPreset3rd", value: 500000 },
  { labelKey: "calcPreset4th", value: 5000 },
];

const OFFICE_TEXT: Record<ClaimOffice, { titleKey: ClaimKey; descKey: ClaimKey }> = {
  agent: { titleKey: "calcOfficeAgent", descKey: "calcOfficeAgentDesc" },
  district_office: { titleKey: "calcOfficeDistrict", descKey: "calcOfficeDistrictDesc" },
  directorate: { titleKey: "calcOfficeDirectorate", descKey: "calcOfficeDirectorateDesc" },
};

const DOCS = [
  { id: "ticket", labelKey: "calcDocTicket" },
  { id: "pan", labelKey: "calcDocPan" },
  { id: "aadhaar", labelKey: "calcDocAadhaar" },
  { id: "photo", labelKey: "calcDocPhoto" },
  { id: "stamp", labelKey: "calcDocStamp" },
  { id: "bank", labelKey: "calcDocBank" },
] as const satisfies readonly { id: string; labelKey: ClaimKey }[];

type DocId = (typeof DOCS)[number]["id"];

const INITIAL_DOCS: Record<DocId, boolean> = {
  ticket: true,
  pan: false,
  aadhaar: false,
  photo: false,
  stamp: false,
  bank: false,
};

// Rupee amounts keep the en-IN lakh/crore grouping and "₹" prefix in every language.
const inrFormatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const formatINR = (value: number): string => inrFormatter.format(value);

/** Label on the left, amount on the right; long translated labels wrap, amounts never do. */
const AmountRow = ({ label, value, color, mb = 1.5 }: { label: string; value: string; color: string; mb?: number }) => (
  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 2, mb }}>
    <Typography variant="body2" sx={{ color, minWidth: 0 }}>
      {label}
    </Typography>
    <Typography variant="body2" sx={{ fontWeight: 700, color, flexShrink: 0, whiteSpace: "nowrap" }}>
      {value}
    </Typography>
  </Box>
);

export default function AiClaimCalculator() {
  const t = useT("claim");
  const [amount, setAmount] = useState<number>(10000000);
  const [checkedDocs, setCheckedDocs] = useState<Record<DocId, boolean>>(INITIAL_DOCS);

  // 10% agent commission first, then 30% TDS (s.194B) on the remainder; same rules as the mobile app.
  const {
    grossPrize,
    agentCommission,
    tds: tdsAmount,
    netAmount: netInHand,
    claimOffice,
  } = calculateClaim(amount ?? 0);
  const { titleKey, descKey } = OFFICE_TEXT[claimOffice];

  const toggleDoc = (id: DocId) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, md: 4 },
        borderRadius: "20px",
        border: "1px solid #E2E8F0",
        bgcolor: "#FFFFFF",
        boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
        mb: 4,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <CalculateIcon sx={{ color: "#0B3C5D", fontSize: 32, flexShrink: 0 }} />
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 800, color: "#0B3C5D" }}>
            {t("calcTitle")}
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748B" }}>
            {t("calcSubtitle")}
          </Typography>
        </Box>
      </Box>

      {/* Preset Quick Chips: labels wrap instead of being cut off with an ellipsis. */}
      <Box role="group" aria-label={t("calcPresetsLabel")} sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
        {PRESET_AMOUNTS.map(({ labelKey, value }) => (
          <Chip
            key={value}
            label={t(labelKey)}
            onClick={() => setAmount(value)}
            color={amount === value ? "primary" : "default"}
            variant={amount === value ? "filled" : "outlined"}
            aria-pressed={amount === value}
            sx={{
              fontWeight: 700,
              cursor: "pointer",
              height: "auto",
              maxWidth: "100%",
              "& .MuiChip-label": { whiteSpace: "normal", py: 0.75, overflowWrap: "anywhere" },
            }}
          />
        ))}
      </Box>

      <Grid container spacing={3}>
        {/* Left Column: Input & Breakdown */}
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label={t("calcAmountLabel")}
            type="number"
            fullWidth
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            variant="outlined"
            sx={{ mb: 3 }}
          />

          <Paper elevation={0} sx={{ p: 2.5, bgcolor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "14px" }}>
            <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 800, color: "#1E293B", mb: 2 }}>
              {t("calcBreakdownTitle")}
            </Typography>

            <AmountRow label={t("calcGross")} value={formatINR(grossPrize)} color="#1E293B" />
            <AmountRow label={t("calcCommission")} value={`- ${formatINR(agentCommission)}`} color="#D97706" />
            <AmountRow label={t("calcTds")} value={`- ${formatINR(tdsAmount)}`} color="#DC2626" mb={2} />

            <Box
              sx={{
                pt: 2,
                borderTop: "2px solid #E2E8F0",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                columnGap: 2,
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#065F46", minWidth: 0 }}>
                {t("calcNet")}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 900, color: "#059669", whiteSpace: "nowrap" }}>
                {formatINR(netInHand)}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Right Column: Claim Destination & Document Checklist */}
        <Grid size={{ xs: 12, md: 6 }}>
          {/* Claim Destination Card */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              bgcolor: "#EFF6FF",
              border: "1px solid #BFDBFE",
              borderRadius: "14px",
              mb: 3,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <LocationOnIcon sx={{ color: "#2563EB", flexShrink: 0 }} />
              <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 800, color: "#1E40AF" }}>
                {t("calcWhereTitle")}
              </Typography>
            </Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#0B3C5D", mb: 0.5 }}>
              {t(titleKey)}
            </Typography>
            <Typography variant="caption" sx={{ color: "#3B82F6", display: "block" }}>
              {t(descKey)}
            </Typography>
          </Paper>

          {/* KYC Document Checklist */}
          <Paper elevation={0} sx={{ p: 2.5, bgcolor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "14px" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <AssignmentTurnedInIcon sx={{ color: "#059669", flexShrink: 0 }} />
              <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 800, color: "#1E293B" }}>
                {t("calcChecklistTitle")}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              {DOCS.map(({ id, labelKey }) => (
                <FormControlLabel
                  key={id}
                  sx={{ alignItems: "flex-start", mr: 0 }}
                  control={<Checkbox checked={checkedDocs[id]} onChange={() => toggleDoc(id)} size="small" />}
                  label={
                    <Typography variant="body2" sx={{ pt: 0.9 }}>
                      {t(labelKey)}
                    </Typography>
                  }
                />
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Paper>
  );
}
