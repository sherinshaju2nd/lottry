"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import CircularProgress from "@mui/material/CircularProgress";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import StopCircleRoundedIcon from "@mui/icons-material/StopCircleRounded";
import QuestionAnswerRoundedIcon from "@mui/icons-material/QuestionAnswerRounded";

import { streamAiChat, formatAiLatency } from "@/lib/aiChatClient";
import FormattedMessageText from "@/components/AiFormattedText";

export type Bilingual = { en: string; ml: string };

export interface QuickAskQuery {
  id: string;
  emoji: string;
  label: Bilingual;
  /** Sent to Gemini when there is no instant answer. */
  prompt: Bilingual;
  /** Answers straight from data already on screen: no network, no wait. */
  instant?: (isMl: boolean) => string;
}

export interface QuickAskSection {
  /** DOM id of the section to scroll to. */
  id: string;
  emoji: string;
  label: Bilingual;
  /** Runs before scrolling, e.g. to switch to the tab that holds the section. */
  beforeJump?: () => void;
}

interface Props {
  lang: "en" | "ml";
  title: Bilingual;
  subtitle: Bilingual;
  /** Compact text of the on-screen data the AI answers from. */
  context: string;
  queries: QuickAskQuery[];
  sections?: QuickAskSection[];
  sectionsTitle?: Bilingual;
  /** Extra instruction appended to every AI question (e.g. "statistics only, no picks"). */
  promptSuffix?: string;
  id?: string;
}

interface Answer {
  question: string;
  text: string;
  status: "streaming" | "done" | "error";
  source: "instant" | "ai" | "cache";
  latencyMs?: number;
}

const SCROLL_OFFSET_PX = 90;

/**
 * Default-question panel: one tap answers either instantly from the page's own data or by
 * streaming a short Gemini answer grounded on `context`. Remount it (via `key`) when the data changes.
 */
export default function AiQuickAskPanel({
  lang,
  title,
  subtitle,
  context,
  queries,
  sections = [],
  sectionsTitle = { en: "On this page", ml: "ഈ പേജിൽ" },
  promptSuffix = "",
  id,
}: Props) {
  const isMl = lang === "ml";
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [customQuestion, setCustomQuestion] = useState("");
  const [copied, setCopied] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const isStreaming = answer?.status === "streaming";

  useEffect(() => () => abortRef.current?.abort(), []);

  const askAi = useCallback(
    async (question: string, prompt: string) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      setAnswer({ question, text: "", status: "streaming", source: "ai" });

      try {
        const languageHint = isMl ? "Answer in Malayalam." : "Answer in English.";
        const { text, cached, firstTokenMs } = await streamAiChat({
          message: `${prompt}\n(${languageHint} Keep it short: max 5 bullet points. ${promptSuffix})`.trim(),
          analysisContext: context,
          signal: controller.signal,
          onText: (textSoFar) =>
            setAnswer((prev) => (prev && prev.question === question ? { ...prev, text: textSoFar } : prev)),
        });
        setAnswer({ question, text, status: "done", source: cached ? "cache" : "ai", latencyMs: firstTokenMs });
      } catch (err: unknown) {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : String(err);
        console.error("Quick-ask failed:", message);
        setAnswer({
          question,
          text: isMl ? `AI ഇപ്പോൾ തിരക്കിലാണ്. അല്പം കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.\n(${message})` : message,
          status: "error",
          source: "ai",
        });
      }
    },
    [context, isMl, promptSuffix],
  );

  const runQuickQuery = useCallback(
    (q: QuickAskQuery) => {
      setActiveId(q.id);
      const question = isMl ? q.label.ml : q.label.en;
      if (q.instant) {
        abortRef.current?.abort();
        setAnswer({ question, text: q.instant(isMl), status: "done", source: "instant", latencyMs: 0 });
        return;
      }
      void askAi(question, isMl ? q.prompt.ml : q.prompt.en);
    },
    [askAi, isMl],
  );

  const submitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const question = customQuestion.trim();
    if (!question || isStreaming) return;
    setActiveId(null);
    setCustomQuestion("");
    void askAi(question, question);
  };

  const stop = () => {
    abortRef.current?.abort();
    setAnswer((prev) => (prev ? { ...prev, status: "done" } : prev));
  };

  const copyAnswer = async () => {
    if (!answer?.text) return;
    try {
      await navigator.clipboard.writeText(answer.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err: unknown) {
      console.warn("Copy failed:", err instanceof Error ? err.message : String(err));
    }
  };

  const jumpTo = (section: QuickAskSection) => {
    const scroll = () => {
      const el = document.getElementById(section.id);
      if (!el) return;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET_PX, behavior: "smooth" });
    };
    if (section.beforeJump) {
      section.beforeJump();
      // Let the newly selected tab render before measuring its position.
      window.setTimeout(scroll, 80);
    } else {
      scroll();
    }
  };

  const badge =
    answer?.status === "done" && answer.source !== "ai"
      ? { text: isMl ? "തൽക്ഷണം" : "Instant", bg: "#ECFDF5", fg: "#047857" }
      : answer?.status === "done" && answer.latencyMs !== undefined
        ? { text: formatAiLatency(answer.latencyMs), bg: "#EFF6FF", fg: "#1D4ED8" }
        : null;

  return (
    <Paper
      id={id}
      elevation={0}
      component="section"
      aria-label={isMl ? title.ml : title.en}
      sx={{
        p: { xs: 2.5, md: 3.5 },
        bgcolor: "#FFFFFF",
        borderRadius: "20px",
        border: "1.5px solid #E2E8F0",
        boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
      }}
    >
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: "14px",
            bgcolor: "#E0F2FE",
            color: "#0369A1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <QuestionAnswerRoundedIcon sx={{ fontSize: 24 }} />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 900, color: "#0F172A", fontSize: "1.15rem", lineHeight: 1.2 }}>
            {isMl ? title.ml : title.en}
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748B", fontSize: "0.83rem", mt: 0.3 }}>
            {isMl ? subtitle.ml : subtitle.en}
          </Typography>
        </Box>
      </Box>

      {/* Default quick queries */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
        {queries.map((q) => {
          const active = activeId === q.id;
          return (
            <Chip
              key={q.id}
              clickable
              disabled={isStreaming && !active}
              onClick={() => runQuickQuery(q)}
              label={
                <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                  <span aria-hidden>{q.emoji}</span>
                  {isMl ? q.label.ml : q.label.en}
                  {q.instant && <BoltRoundedIcon sx={{ fontSize: 13, color: active ? "#FDE68A" : "#D97706" }} />}
                </Box>
              }
              sx={{
                height: 34,
                borderRadius: "17px",
                fontWeight: 700,
                fontSize: "0.8rem",
                bgcolor: active ? "#0B3C5D" : "#F8FAFC",
                color: active ? "#FFFFFF" : "#334155",
                border: `1px solid ${active ? "#0B3C5D" : "#E2E8F0"}`,
                transition: "all 0.18s ease",
                "&:hover": { bgcolor: active ? "#0B3C5D" : "#E0F2FE", borderColor: "#38BDF8" },
              }}
            />
          );
        })}
      </Box>

      {/* Custom question */}
      <Box component="form" onSubmit={submitCustom} sx={{ display: "flex", alignItems: "center", gap: 1, mb: answer || sections.length ? 2 : 0 }}>
        <TextField
          fullWidth
          size="small"
          value={customQuestion}
          onChange={(e) => setCustomQuestion(e.target.value)}
          placeholder={isMl ? "നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യൂ…" : "Type your own question about these numbers…"}
          slotProps={{ htmlInput: { maxLength: 300, "aria-label": isMl ? "ചോദ്യം" : "Question" } }}
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: "14px", bgcolor: "#F8FAFC" } }}
        />
        <IconButton
          type="submit"
          disabled={!customQuestion.trim() || isStreaming}
          aria-label={isMl ? "ചോദിക്കൂ" : "Ask"}
          sx={{
            bgcolor: "#0B3C5D",
            color: "#FFFFFF",
            width: 40,
            height: 40,
            "&:hover": { bgcolor: "#07263b" },
            "&.Mui-disabled": { bgcolor: "#CBD5E1", color: "#FFFFFF" },
          }}
        >
          <SendRoundedIcon sx={{ fontSize: 19 }} />
        </IconButton>
      </Box>

      {/* Answer card */}
      {answer && (
        <Box
          aria-live="polite"
          sx={{
            p: { xs: 1.8, sm: 2.2 },
            mb: sections.length ? 2.5 : 0,
            borderRadius: "16px",
            bgcolor: answer.status === "error" ? "#FEF2F2" : "#F8FAFC",
            border: `1px solid ${answer.status === "error" ? "#FECACA" : "#E2E8F0"}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, mb: 1 }}>
            <Typography sx={{ fontWeight: 800, fontSize: "0.82rem", color: "#0B3C5D" }}>{answer.question}</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, flexShrink: 0 }}>
              {badge && (
                <Box
                  component="span"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.2,
                    px: 0.8,
                    py: 0.2,
                    borderRadius: "8px",
                    bgcolor: badge.bg,
                    color: badge.fg,
                    fontSize: "0.68rem",
                    fontWeight: 800,
                  }}
                >
                  <BoltRoundedIcon sx={{ fontSize: 12 }} />
                  {badge.text}
                </Box>
              )}
              {isStreaming ? (
                <Tooltip title={isMl ? "നിർത്തുക" : "Stop"}>
                  <IconButton size="small" onClick={stop} aria-label={isMl ? "നിർത്തുക" : "Stop"} sx={{ color: "#DC2626" }}>
                    <StopCircleRoundedIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </Tooltip>
              ) : (
                <Tooltip title={copied ? (isMl ? "പകർത്തി!" : "Copied!") : isMl ? "പകർത്തുക" : "Copy"}>
                  <IconButton size="small" onClick={copyAnswer} aria-label={isMl ? "പകർത്തുക" : "Copy answer"} sx={{ color: copied ? "#10B981" : "#64748B" }}>
                    {copied ? <CheckRoundedIcon sx={{ fontSize: 17 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 16 }} />}
                  </IconButton>
                </Tooltip>
              )}
            </Box>
          </Box>

          {answer.text ? (
            <FormattedMessageText text={answer.text} isUser={false} />
          ) : (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#0B3C5D" }}>
              <CircularProgress size={14} sx={{ color: "#0B3C5D" }} />
              <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                {isMl ? "Gemini ചിന്തിക്കുന്നു…" : "Gemini is thinking…"}
              </Typography>
            </Box>
          )}
        </Box>
      )}

      {/* Feature list: each tile jumps to a section */}
      {sections.length > 0 && (
        <>
          <Typography sx={{ fontWeight: 800, fontSize: "0.74rem", color: "#64748B", letterSpacing: "0.04em", textTransform: "uppercase", mb: 1 }}>
            {isMl ? sectionsTitle.ml : sectionsTitle.en}
          </Typography>
          <Box
            component="nav"
            aria-label={isMl ? sectionsTitle.ml : sectionsTitle.en}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: `repeat(${Math.min(sections.length, 4)}, 1fr)`,
                md: `repeat(${Math.min(sections.length, 7)}, 1fr)`,
              },
              gap: 1,
            }}
          >
            {sections.map((section) => (
              <Box
                key={section.id}
                component="button"
                type="button"
                onClick={() => jumpTo(section)}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 0.4,
                  py: 1.1,
                  px: 0.5,
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  bgcolor: "#FFFFFF",
                  cursor: "pointer",
                  font: "inherit",
                  color: "#334155",
                  transition: "all 0.18s ease",
                  "&:hover": { bgcolor: "#F0F9FF", borderColor: "#7DD3FC", transform: "translateY(-1px)" },
                  "&:focus-visible": { outline: "2px solid #0284C7", outlineOffset: 2 },
                }}
              >
                <Box component="span" aria-hidden sx={{ fontSize: "1.15rem", lineHeight: 1 }}>
                  {section.emoji}
                </Box>
                <Box component="span" sx={{ fontSize: "0.72rem", fontWeight: 700, textAlign: "center", lineHeight: 1.2 }}>
                  {isMl ? section.label.ml : section.label.en}
                </Box>
              </Box>
            ))}
          </Box>
        </>
      )}
    </Paper>
  );
}
