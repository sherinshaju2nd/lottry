"use client";

import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ClearIcon from "@mui/icons-material/Clear";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatIsoDate } from "@/lib/i18n/format";

/** 4–10 Jan 2026 runs Sunday to Saturday: used for the localized weekday headers. */
const WEEK_DATES = ["2026-01-04", "2026-01-05", "2026-01-06", "2026-01-07", "2026-01-08", "2026-01-09", "2026-01-10"];

interface ModernDatePickerProps {
  value: string; // YYYY-MM-DD or ""
  onChange: (dateStr: string) => void;
  /** Field label. Defaults to the translated "Select draw date". */
  label?: string;
  publishedDates?: string[]; // List of YYYY-MM-DD dates with draw results
}

export default function ModernDatePicker({
  value,
  onChange,
  label,
  publishedDates = [],
}: ModernDatePickerProps) {
  const locale = useLocale();
  const t = useT("widgets");
  const tc = useT("common");
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  // Calendar navigation state
  const initialDate = value ? new Date(value) : new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  const open = Boolean(anchorEl);

  const handleClickField = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelectDate = (dateStr: string) => {
    onChange(dateStr);
    handleClose();
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
  };

  // Quick helper dates
  const todayObj = new Date();
  const todayStr = todayObj.toISOString().split("T")[0];

  const yesterdayObj = new Date();
  yesterdayObj.setDate(yesterdayObj.getDate() - 1);
  const yesterdayStr = yesterdayObj.toISOString().split("T")[0];


  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  // Build calendar matrix
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const calendarCells: Array<{ day: number | null; dateStr: string }> = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarCells.push({ day: null, dateStr: "" });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const monthFormatted = String(viewMonth + 1).padStart(2, "0");
    const dayFormatted = String(d).padStart(2, "0");
    const dateStr = `${viewYear}-${monthFormatted}-${dayFormatted}`;
    calendarCells.push({ day: d, dateStr });
  }

  const formatDisplay = (dStr: string) =>
    dStr ? formatIsoDate(locale, dStr, { day: "2-digit", month: "short", year: "numeric" }) : "";

  const monthLabel = formatIsoDate(locale, `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-01`, {
    month: "long",
    year: "numeric",
  });
  // Short weekday names fit 36 px cells in English; other scripts use the narrow form.
  const weekdayStyle = locale === "en" ? "short" : "narrow";
  const weekdayNames = WEEK_DATES.map((iso) => formatIsoDate(locale, iso, { weekday: weekdayStyle }));

  return (
    <Box sx={{ width: "100%" }}>
      <TextField
        onClick={handleClickField}
        label={label ?? t("dpLabel")}
        value={formatDisplay(value)}
        placeholder={t("dpAllDates")}
        fullWidth
        variant="outlined"
        slotProps={{
          input: {
            readOnly: true,
            sx: {
              height: 47,
              borderRadius: "12px",
              fontSize: "0.95rem",
            },
            startAdornment: <CalendarMonthIcon sx={{ color: "#0B3C5D", mr: 1, cursor: "pointer" }} />,
            endAdornment: value ? (
              <IconButton size="small" onClick={handleClear} aria-label={t("dpClearAria")} sx={{ color: "#6B7280" }}>
                <ClearIcon fontSize="small" />
              </IconButton>
            ) : null,
          },
        }}
        sx={{
          cursor: "pointer",
          "& .MuiOutlinedInput-root": {
            height: 47,
            borderRadius: "12px",
            bgcolor: "#FFFFFF",
            cursor: "pointer",
            "&:hover fieldset": { borderColor: "#0B3C5D" },
            "&.Mui-focused fieldset": { borderColor: "#0B3C5D" },
          },
        }}
      />

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          paper: {
            sx: {
              width: 330,
              maxWidth: "calc(100vw - 24px)",
              borderRadius: "16px",
              boxShadow: "0 12px 32px rgba(0,0,0,0.12)",
              overflow: "hidden",
              border: "1px solid #E5E7EB",
              mt: 1,
            },
          },
        }}
      >
        {/* Header Bar */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #0B3C5D 0%, #0F2C59 100%)",
            color: "#FFFFFF",
            p: 2.5,
          }}
        >
          <Typography variant="caption" sx={{ opacity: 0.8, textTransform: "uppercase", fontWeight: 700, letterSpacing: 0.5 }}>
            {label ?? t("dpLabel")}
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 900, mt: 0.5 }}>
            {value ? formatDisplay(value) : t("dpAllDates")}
          </Typography>
        </Box>

        {/* Quick Shortcut Buttons */}
        <Box sx={{ p: 1.5, bgcolor: "#F9FAFB", display: "flex", gap: 1, flexWrap: "wrap", borderBottom: "1px solid #E5E7EB" }}>
          <Chip
            label={`⚡ ${tc("today")}`}
            size="small"
            onClick={() => handleSelectDate(todayStr)}
            sx={{
              bgcolor: value === todayStr ? "#0B3C5D" : "#FFFFFF",
              color: value === todayStr ? "#FFFFFF" : "#374151",
              fontWeight: 700,
              border: "1px solid #E5E7EB",
              cursor: "pointer",
              "&:hover": { bgcolor: "#EBF5FF", color: "#0B3C5D" },
            }}
          />
          <Chip
            label={`⏮ ${tc("yesterday")}`}
            size="small"
            onClick={() => handleSelectDate(yesterdayStr)}
            sx={{
              bgcolor: value === yesterdayStr ? "#0B3C5D" : "#FFFFFF",
              color: value === yesterdayStr ? "#FFFFFF" : "#374151",
              fontWeight: 700,
              border: "1px solid #E5E7EB",
              cursor: "pointer",
              "&:hover": { bgcolor: "#EBF5FF", color: "#0B3C5D" },
            }}
          />
          <Chip
            label={t("dpAllShort")}
            size="small"
            onClick={() => handleSelectDate("")}
            sx={{
              bgcolor: !value ? "#0B3C5D" : "#FFFFFF",
              color: !value ? "#FFFFFF" : "#374151",
              fontWeight: 700,
              border: "1px solid #E5E7EB",
              cursor: "pointer",
              "&:hover": { bgcolor: "#EBF5FF", color: "#0B3C5D" },
            }}
          />
        </Box>



        {/* Calendar Navigation Controls */}
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <IconButton size="small" onClick={handlePrevMonth} aria-label={t("dpPrevMonth")} sx={{ border: "1px solid #E5E7EB" }}>
              <ChevronLeftIcon fontSize="small" />
            </IconButton>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#111827" }}>
              {monthLabel}
            </Typography>
            <IconButton size="small" onClick={handleNextMonth} aria-label={t("dpNextMonth")} sx={{ border: "1px solid #E5E7EB" }}>
              <ChevronRightIcon fontSize="small" />
            </IconButton>
          </Box>

          {/* Days Header */}
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 0.5, mb: 1, textAlign: "center" }}>
            {weekdayNames.map((dayName, idx) => (
              <Typography
                key={WEEK_DATES[idx]}
                variant="caption"
                sx={{
                  color: "#9CA3AF",
                  fontWeight: 800,
                  width: "100%",
                  maxWidth: 40,
                  minHeight: 24,
                  mx: "auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.75rem",
                  lineHeight: 1.1,
                }}
              >
                {dayName}
              </Typography>
            ))}
          </Box>

          {/* Days Grid */}
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 0.5, textAlign: "center" }}>
            {calendarCells.map((cell, idx) => {
              if (!cell.day) {
                return <Box key={idx} sx={{ width: 36, height: 36, mx: "auto" }} />;
              }

              const isSelected = value === cell.dateStr;
              const hasDraw = publishedDates.includes(cell.dateStr);

              return (
                <Box
                  key={cell.dateStr}
                  onClick={() => handleSelectDate(cell.dateStr)}
                  sx={{
                    width: 36,
                    height: 36,
                    mx: "auto",
                    aspectRatio: "1/1",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    fontSize: "0.825rem",
                    fontWeight: isSelected || hasDraw ? 800 : 500,
                    bgcolor: isSelected ? "#0B3C5D" : hasDraw ? "#EBF5FF" : "transparent",
                    color: isSelected ? "#FFFFFF" : hasDraw ? "#0B3C5D" : "#374151",
                    border: hasDraw && !isSelected ? "1px solid #BFDBFE" : "1px solid transparent",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    position: "relative",
                    "&:hover": {
                      bgcolor: isSelected ? "#0B3C5D" : "#F3F4F6",
                    },
                  }}
                >
                  {cell.day}
                  {hasDraw && !isSelected && (
                    <Box
                      sx={{
                        width: 4,
                        height: 4,
                        borderRadius: "50%",
                        bgcolor: "#0B3C5D",
                        position: "absolute",
                        bottom: 3,
                        left: "50%",
                        transform: "translateX(-50%)",
                      }}
                    />
                  )}
                </Box>
              );
            })}
          </Box>

          <Divider sx={{ my: 2 }} />

          <Button
            size="small"
            fullWidth
            onClick={() => handleSelectDate("")}
            sx={{ color: "#6B7280", fontWeight: 700 }}
          >
            {t("dpClear")}
          </Button>
        </Box>
      </Popover>
    </Box>
  );
}
