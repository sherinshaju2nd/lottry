"use client";

import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import SensorsIcon from "@mui/icons-material/Sensors";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import ClearIcon from "@mui/icons-material/Clear";
import { DRAW_STATUS_DISPLAY, isDrawStatus, type DrawStatus, type DrawStatusRecord } from "@/lib/drawStatus";

interface DrawStatusControlProps {
  date: string;
  lotteryCode: string;
}

const todayIST = (): string => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const formatTime = (iso?: string): string => {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
};

/**
 * Admin buttons that tell visitors where today's draw is: "Live" while prizes are being
 * published, then "Completed" once everything is out. Visitors see the status as a badge on the
 * homepage list and on the result pages, for that day only.
 */
const DrawStatusControl = ({ date, lotteryCode }: DrawStatusControlProps) => {
  const [record, setRecord] = useState<DrawStatusRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState<DrawStatus | "clear" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isToday = date === todayIST();
  const code = lotteryCode.toUpperCase();

  // The parent remounts this control (key) when the date or lottery changes, so this runs once.
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(`/api/admin/draw-status?date=${encodeURIComponent(date)}`, { cache: "no-store" });
        const json = (await res.json()) as { success?: boolean; list?: DrawStatusRecord[]; error?: string };
        if (!res.ok || !json.success) throw new Error(json.error ?? `HTTP ${res.status}`);
        if (!cancelled) setRecord(json.list?.find((r) => r.lottery_code?.toUpperCase() === code) ?? null);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error("[DrawStatusControl] load failed:", message);
        if (!cancelled) setError(`Could not load the draw status: ${message}`);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [date, code]);

  const save = async (status: DrawStatus | null) => {
    setSaving(status ?? "clear");
    setError(null);
    try {
      const res = await fetch("/api/admin/draw-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ draw_date: date, lottery_code: code, status }),
      });
      const json = (await res.json()) as { success?: boolean; data?: DrawStatusRecord | null; error?: string };
      if (!res.ok || !json.success) throw new Error(json.error ?? `HTTP ${res.status}`);
      setRecord(json.data ?? null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("[DrawStatusControl] save failed:", message);
      setError(`Status not saved: ${message}`);
    } finally {
      setSaving(null);
    }
  };

  const current = isDrawStatus(record?.status) ? record.status : null;
  const display = current ? DRAW_STATUS_DISPLAY[current] : null;
  const busy = isLoading || saving !== null;

  return (
    <Box
      sx={{
        mx: { xs: 2, sm: 2.5 },
        mb: { xs: 2, sm: 2.5 },
        p: 2,
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        bgcolor: display?.background ?? "#F8FAFC",
      }}
    >
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1.5 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: "#0F172A" }}>Result status shown to visitors</Typography>
          <Typography sx={{ fontSize: 13, color: display?.color ?? "#64748B", fontWeight: display ? 700 : 500 }}>
            {isLoading
              ? "Loading…"
              : display
                ? `${display.label}${record?.updated_at ? ` · set at ${formatTime(record.updated_at)}` : ""}`
                : "Not set: visitors see no status badge"}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          <Button
            size="small"
            variant={current === "live" ? "contained" : "outlined"}
            color="error"
            disabled={!isToday || busy || current === "live"}
            startIcon={saving === "live" ? <CircularProgress size={14} color="inherit" /> : <SensorsIcon />}
            onClick={() => save("live")}
            sx={{ fontWeight: 800, textTransform: "none" }}
          >
            In progress (Live)
          </Button>
          <Button
            size="small"
            variant={current === "completed" ? "contained" : "outlined"}
            color="success"
            disabled={!isToday || busy || current === "completed"}
            startIcon={saving === "completed" ? <CircularProgress size={14} color="inherit" /> : <TaskAltIcon />}
            onClick={() => save("completed")}
            sx={{ fontWeight: 800, textTransform: "none" }}
          >
            Completed
          </Button>
          {current && (
            <Button
              size="small"
              color="inherit"
              disabled={busy}
              startIcon={saving === "clear" ? <CircularProgress size={14} color="inherit" /> : <ClearIcon />}
              onClick={() => save(null)}
              sx={{ fontWeight: 700, textTransform: "none", color: "#64748B" }}
            >
              Clear
            </Button>
          )}
        </Box>
      </Box>
      {!isToday && (
        <Typography sx={{ mt: 1, fontSize: 12, color: "#64748B" }}>
          The status can only be set for today&apos;s draw ({todayIST()}). Visitors only see it on the day of the draw.
        </Typography>
      )}
      {error && (
        <Alert severity="error" sx={{ mt: 1.5, py: 0 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
    </Box>
  );
};

export default DrawStatusControl;
