"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import CircularProgress from "@mui/material/CircularProgress";
import Tooltip from "@mui/material/Tooltip";
import Avatar from "@mui/material/Avatar";
import Slide from "@mui/material/Slide";
import type { TransitionProps } from "@mui/material/transitions";
import MicIcon from "@mui/icons-material/Mic";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import StopCircleRoundedIcon from "@mui/icons-material/StopCircleRounded";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import CalculateRoundedIcon from "@mui/icons-material/CalculateRounded";
import { streamAiChat, formatAiLatency } from "@/lib/aiChatClient";

import { useLocale, useT } from "@/lib/i18n/client";
import { intlLocale } from "@/lib/i18n/format";
import type { MessageKey } from "@/lib/i18n/messages";
import FormattedMessageText from "@/components/AiFormattedText";
import { AiGlowRim, AiOrb, phoneAssistantSx, type AiState } from "@/components/AiGlow";

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<unknown>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

interface Message {
  id: string;
  role: "user" | "model";
  text: string;
  /** Built-in assistant messages are translated at render time (from the message files). */
  i18nKey?: MessageKey<"ai">;
  timestamp: string;
  isVoice?: boolean;
  voiceDuration?: number;
  /** Time until the first words appeared (AI replies only). */
  latencyMs?: number;
  /** Served from the server's short-lived answer cache. */
  cached?: boolean;
}

/** Minimal Web Speech API surface (not in TypeScript's DOM lib). */
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

const getSpeechRecognition = (): SpeechRecognitionCtor | undefined => {
  if (typeof window === "undefined") return undefined;
  const w = window as Window & { SpeechRecognition?: SpeechRecognitionCtor; webkitSpeechRecognition?: SpeechRecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));

interface Suggestion {
  icon: React.ReactElement<{ sx?: object }>;
  label: MessageKey<"ai">;
  query: MessageKey<"ai">;
}

const CATEGORY_SUGGESTIONS: Suggestion[] = [
  { icon: <BoltRoundedIcon />, label: "chipSummary", query: "chipSummaryQ" },
  { icon: <EmojiEventsRoundedIcon />, label: "chipFirstPrize", query: "chipFirstPrizeQ" },
  { icon: <AccountBalanceWalletRoundedIcon />, label: "chipClaim", query: "chipClaimQ" },
  { icon: <CalendarMonthRoundedIcon />, label: "chipBumper", query: "chipBumperQ" },
  { icon: <CalculateRoundedIcon />, label: "chipTakeHome", query: "chipTakeHomeQ" },
  { icon: <InsightsRoundedIcon />, label: "chipHotDigits", query: "chipHotDigitsQ" },
  { icon: <HelpOutlineRoundedIcon />, label: "chipTax", query: "chipTaxQ" },
  { icon: <SearchRoundedIcon />, label: "chipCheckTicket", query: "chipCheckTicketQ" },
  { icon: <AccessTimeRoundedIcon />, label: "chipDrawTime", query: "chipDrawTimeQ" },
];

/** Speech recognition languages offered in the header toggle (Malayalam first: the main audience speaks it). */
type SpeechLang = "ml" | "en";
const SPEECH_LANGS: SpeechLang[] = ["ml", "en"];
const SPEECH_META: Record<SpeechLang, { bcp47: string; label: string; short: string; name: string }> = {
  ml: { bcp47: "ml-IN", label: "മലയാളം", short: "മല", name: "മലയാളം" },
  en: { bcp47: "en-IN", label: "EN", short: "EN", name: "English" },
};

const formatTimer = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

const SAMPLE_WAVE = [6, 12, 18, 10, 22, 14, 19, 9, 15, 23, 16, 11];
const LIVE_WAVE = [8, 16, 22, 12, 24, 18, 14, 20, 10, 24, 16, 12, 18, 8];

export default function AiVoiceAssistantModal() {
  const locale = useLocale();
  const t = useT("ai");
  const tc = useT("common");

  const timeNow = useCallback(
    () => new Date().toLocaleTimeString(intlLocale(locale), { hour: "2-digit", minute: "2-digit" }),
    [locale],
  );

  const [open, setOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState("");
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: "initial", role: "model", text: "", i18nKey: "greeting", timestamp: timeNow() },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  // True between sending and the first streamed words; the reply bubble takes over after that.
  const [awaitingFirstToken, setAwaitingFirstToken] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  // The user's own pick in the header toggle; null = default (Malayalam).
  const [chosenSpeech, setChosenSpeech] = useState<SpeechLang | null>(null);
  const [wasVoiceInput, setWasVoiceInput] = useState(false);

  const speechLocales = SPEECH_LANGS;
  const speechLocale = chosenSpeech && speechLocales.includes(chosenSpeech) ? chosenSpeech : speechLocales[0];
  const selectedLang = SPEECH_META[speechLocale].bcp47;

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  /** Latest sendMessage, so speech callbacks created earlier never send with stale state. */
  const sendMessageRef = useRef<(text: string, isVoice: boolean) => void>(() => undefined);

  const messageText = (m: Message) => (m.i18nKey ? t(m.i18nKey) : m.text);

  const stopAudio = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setPlayingMessageId(null);
    }
  }, []);

  const speakText = useCallback(
    (text: string, msgId?: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      stopAudio();
      const utterance = new SpeechSynthesisUtterance(text.replace(/[*#_`]/g, "").trim());
      utterance.lang = selectedLang;
      utterance.rate = 0.95;
      utterance.pitch = 1.0;

      if (msgId) setPlayingMessageId(msgId);

      utterance.onend = () => setPlayingMessageId(null);
      utterance.onerror = () => setPlayingMessageId(null);
      window.speechSynthesis.speak(utterance);
    },
    [selectedLang, stopAudio]
  );

  const stopListening = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    try {
      recognitionRef.current?.stop();
    } catch (err: unknown) {
      // stop() throws when recognition already ended; nothing else to clean up.
      console.warn("[AiVoiceAssistant] recognition stop:", errorText(err));
    }
    setIsListening(false);
    setRecordingSeconds(0);
  }, []);

  const startListening = useCallback(() => {
    stopAudio();
    if (!recognitionRef.current) {
      const SpeechRecognition = getSpeechRecognition();
      if (!SpeechRecognition) {
        setMessages((prev) => [
          ...prev,
          { id: `unsupported-${Date.now()}`, role: "model", text: "", i18nKey: "voiceUnsupported", timestamp: timeNow() },
        ]);
        return;
      }
      recognitionRef.current = new SpeechRecognition();
    }

    const recognition = recognitionRef.current;
    try {
      recognition.lang = selectedLang;
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        setRecordingSeconds(0);
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
          setRecordingSeconds((prev) => prev + 1);
        }, 1000);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript ?? "";
        if (transcript) {
          setInputMsg(transcript);
          setWasVoiceInput(true);
          sendMessageRef.current(transcript, true);
        }
        stopListening();
      };

      recognition.onerror = (event) => {
        console.warn("[AiVoiceAssistant] speech recognition error:", event.error ?? "unknown");
        stopListening();
      };

      recognition.onend = () => stopListening();

      recognition.start();
      setIsListening(true);
    } catch (err: unknown) {
      console.warn("[AiVoiceAssistant] recognition start failed:", errorText(err));
      stopListening();
    }
  }, [selectedLang, stopAudio, stopListening, timeNow]);

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  // Listen for global custom events to open assistant and start voice directly
  useEffect(() => {
    const handleGlobalTrigger = (e: Event) => {
      setOpen(true);
      if ((e as CustomEvent<{ startListening?: boolean } | undefined>).detail?.startListening) {
        setTimeout(startListening, 350);
      }
    };

    window.addEventListener("open-ai-voice-assistant", handleGlobalTrigger);
    return () => window.removeEventListener("open-ai-voice-assistant", handleGlobalTrigger);
  }, [startListening]);

  // Keep the newest message in view.
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 150);
    return () => clearTimeout(timer);
  }, [open, messages, isLoading]);

  const sendMessage = async (textToSend?: string, isVoice: boolean = false) => {
    const text = (textToSend ?? inputMsg).trim();
    if (!text || isLoading) return;

    stopListening();
    stopAudio();

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      text,
      timestamp: timeNow(),
      isVoice,
      voiceDuration: isVoice ? recordingSeconds || 3 : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMsg("");
    setIsLoading(true);
    setAwaitingFirstToken(true);

    const botMsgId = `bot-${Date.now()}`;
    const upsertBot = (patch: Partial<Message>) =>
      setMessages((prev) =>
        prev.some((m) => m.id === botMsgId)
          ? prev.map((m) => (m.id === botMsgId ? { ...m, ...patch } : m))
          : [...prev, { id: botMsgId, role: "model", text: "", timestamp: timeNow(), ...patch }],
      );

    try {
      const { text: reply, cached, firstTokenMs } = await streamAiChat({
        message: text,
        history: messages
          .filter((m) => m.id !== "initial" && !m.i18nKey)
          .slice(-6)
          .map(({ role, text: turnText }) => ({ role, text: turnText })),
        onText: (textSoFar) => {
          setAwaitingFirstToken(false);
          upsertBot({ text: textSoFar });
        },
      });
      upsertBot({ text: reply, latencyMs: firstTokenMs, cached });

      // Auto-speak response if query was initiated via voice
      if (isVoice || wasVoiceInput) {
        speakText(reply, botMsgId);
        setWasVoiceInput(false);
      }
    } catch (err: unknown) {
      console.error("[AiVoiceAssistant] AI chat failed:", errorText(err));
      upsertBot({ text: `${t("connectionError")}\n\n${t("retryLater")}` });
    } finally {
      setIsLoading(false);
      setAwaitingFirstToken(false);
    }
  };

  useEffect(() => {
    sendMessageRef.current = (text, isVoice) => void sendMessage(text, isVoice);
  });

  const handleCopyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err: unknown) {
      console.warn("[AiVoiceAssistant] copy failed:", errorText(err));
    }
  };

  const handleClearHistory = () => {
    stopAudio();
    stopListening();
    setMessages([{ id: "initial", role: "model", text: "", i18nKey: "chatCleared", timestamp: timeNow() }]);
  };

  const handleCloseModal = () => {
    stopAudio();
    stopListening();
    setOpen(false);
  };

  const statusText = isListening ? t("statusListening") : playingMessageId ? t("statusSpeaking") : t("statusIdle");
  const aiState: AiState = isListening ? "listening" : isLoading ? "thinking" : "idle";

  return (
    <>
      {/* Floating launcher, desktop only: phones open the assistant from the header (AiHeaderButton) */}
      <Tooltip title={t("launcherTooltip")} placement="left" arrow>
        <Box
          onClick={() => setOpen(true)}
          onKeyDown={(e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen(true);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={t("launcherAria")}
          sx={{
            position: "fixed",
            bottom: 32,
            right: 28,
            // Below MUI Drawer (1200) so the side menu covers it
            zIndex: 1150,
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            justifyContent: "center",
            gap: 1.5,
            maxWidth: 280,
            bgcolor: "#0B3C5D",
            background: "linear-gradient(135deg, #0B3C5D 0%, #172554 50%, #0F172A 100%)",
            color: "#FFFFFF",
            p: "10px 20px",
            borderRadius: "50px",
            boxShadow: "0 10px 30px rgba(11, 60, 93, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.2) inset",
            cursor: "pointer",
            // No backdrop blur: the background is opaque, and blur on a fixed element repaints every scroll frame.
            transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.2s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-3px) scale(1.03)",
              boxShadow: "0 14px 40px rgba(11, 60, 93, 0.65), 0 0 18px rgba(245, 158, 11, 0.45)",
            },
          }}
        >
          {/* Glowing AI Icon with pulsing status dot */}
          <Box sx={{ position: "relative", display: "flex", alignItems: "center", flexShrink: 0 }}>
            <AutoAwesomeIcon
              sx={{
                color: "#FBBF24",
                fontSize: 24,
                filter: "drop-shadow(0 0 8px rgba(251, 191, 36, 0.65))",
                animation: "spin 12s linear infinite",
                "@media (prefers-reduced-motion: reduce)": { animation: "none" },
                "@keyframes spin": {
                  "0%": { transform: "rotate(0deg)" },
                  "100%": { transform: "rotate(360deg)" },
                },
              }}
            />
            <Box
              sx={{
                position: "absolute",
                top: -2,
                right: -2,
                width: 8,
                height: 8,
                bgcolor: "#10B981",
                borderRadius: "50%",
                boxShadow: "0 0 8px #10B981",
              }}
            />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: "0.85rem",
                lineHeight: 1.25,
                color: "#FFFFFF",
                letterSpacing: "-0.01em",
              }}
            >
              {t("launcherTitle")}
            </Typography>
            <Typography
              sx={{
                fontSize: "0.68rem",
                color: "#93C5FD",
                fontWeight: 700,
              }}
            >
              {t("launcherSubtitle")}
            </Typography>
          </Box>
        </Box>
      </Tooltip>

      {/* Voice Assistant Modal / Mobile Bottom Sheet */}
      <Dialog
        open={open}
        onClose={handleCloseModal}
        slots={{ transition: Transition }}
        maxWidth="sm"
        fullWidth
        scroll="paper"
        aria-labelledby="ai-voice-assistant-title"
        slotProps={{
          backdrop: {
            sx: {
              bgcolor: "rgba(15, 23, 42, 0.65)",
              // Blurring the whole page is slow on budget phones
              backdropFilter: { xs: "none", md: "blur(6px)" },
            },
          },
          paper: {
            sx: [{
              m: { xs: 0, sm: 2 },
              position: { xs: "fixed", sm: "relative" },
              bottom: { xs: 0, sm: "auto" },
              width: "100%",
              maxWidth: { xs: "100%", sm: 560 },
              height: { xs: "92dvh", sm: "84vh" },
              maxHeight: { xs: "92dvh", sm: 740 },
              borderRadius: { xs: "24px 24px 0 0", sm: "24px" },
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              bgcolor: "#F8FAFC",
              boxShadow: "0 25px 60px -15px rgba(11, 60, 93, 0.4), 0 0 0 1px rgba(255,255,255,0.1)",
              border: "1px solid rgba(226, 232, 240, 0.8)",
            }, phoneAssistantSx],
          },
        }}
      >
        <AiGlowRim state={aiState} />
        {/* Mobile Drag Indicator + Top Header */}
        <DialogTitle
          component="div"
          className="ai-header"
          sx={{
            p: 0,
            bgcolor: "#0B3C5D",
            background: "linear-gradient(135deg, #07263b 0%, #0B3C5D 50%, #0F172A 100%)",
            color: "#FFFFFF",
            boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
            zIndex: 10,
            position: "relative",
          }}
        >
          {/* Mobile Bottom Sheet Pull Pill */}
          <Box
            sx={{
              display: { xs: "flex", sm: "none" },
              justifyContent: "center",
              pt: 1,
              pb: 0.4,
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 4,
                bgcolor: "rgba(255, 255, 255, 0.35)",
                borderRadius: "3px",
              }}
            />
          </Box>

          <Box
            sx={{
              px: { xs: 1.5, sm: 2.5 },
              py: { xs: 1.5, sm: 1.8 },
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            {/* AI Avatar & Title */}
            <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, sm: 1.5 }, minWidth: 0 }}>
              <AiOrb state={aiState} size={36} className="ai-header-orb" sx={{ display: { xs: "block", md: "none" } }} />
              <Avatar
                className="ai-desktop-only"
                sx={{
                  bgcolor: isListening ? "#DC2626" : "rgba(255, 255, 255, 0.12)",
                  border: isListening ? "2px solid #FEF08A" : "1.5px solid rgba(251, 191, 36, 0.6)",
                  boxShadow: isListening
                    ? "0 0 16px rgba(220, 38, 38, 0.8)"
                    : "0 0 14px rgba(251, 191, 36, 0.25)",
                  width: { xs: 36, sm: 42 },
                  height: { xs: 36, sm: 42 },
                  flexShrink: 0,
                  transition: "all 0.3s",
                }}
              >
                {isListening ? (
                  <MicIcon sx={{ color: "#FFF", fontSize: { xs: 20, sm: 22 } }} />
                ) : (
                  <AutoAwesomeIcon sx={{ color: "#FBBF24", fontSize: { xs: 19, sm: 21 } }} />
                )}
              </Avatar>

              <Box sx={{ minWidth: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, flexWrap: "wrap" }}>
                  <Typography
                    id="ai-voice-assistant-title"
                    className="ai-title"
                    variant="subtitle1"
                    component="h2"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "0.92rem", sm: "1.02rem" },
                      letterSpacing: "-0.01em",
                      lineHeight: 1.25,
                      color: "#FFFFFF",
                    }}
                  >
                    {t("assistantTitle")}
                  </Typography>
                  <Chip
                    icon={<BoltRoundedIcon sx={{ fontSize: "12px !important", color: "#FDE68A !important" }} />}
                    className="ai-desktop-only"
                    label={t("geminiFast")}
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: "0.62rem",
                      fontWeight: 800,
                      bgcolor: "rgba(251, 191, 36, 0.18)",
                      color: "#FDE68A",
                      border: "1px solid rgba(251, 191, 36, 0.45)",
                    }}
                  />
                </Box>
                <Typography
                  variant="caption"
                  className="ai-status"
                  aria-live="polite"
                  sx={{
                    color: isListening ? "#FCA5A5" : "#93C5FD",
                    display: "flex",
                    alignItems: "center",
                    gap: 0.6,
                    fontWeight: 600,
                    fontSize: "0.72rem",
                    lineHeight: 1.3,
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      width: 6,
                      height: 6,
                      bgcolor: isListening ? "#EF4444" : "#34D399",
                      borderRadius: "50%",
                      display: "inline-block",
                      flexShrink: 0,
                      boxShadow: isListening ? "0 0 8px #EF4444" : "0 0 6px #34D399",
                    }}
                  />
                  {statusText}
                </Typography>
              </Box>
            </Box>

            {/* Language Toggle & Actions */}
            <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.25, sm: 0.8 }, flexShrink: 0 }}>
              {/* Segmented speech-language switch */}
              <Box
                role="group"
                aria-label={t("speechLanguage")}
                sx={{
                  display: "flex",
                  bgcolor: "rgba(255,255,255,0.12)",
                  borderRadius: "16px",
                  p: "2px",
                  border: "1px solid rgba(255,255,255,0.18)",
                }}
              >
                {speechLocales.map((option) => {
                  const active = option === speechLocale;
                  return (
                    <Button
                      key={option}
                      size="small"
                      className="ai-lang"
                      lang={option}
                      aria-pressed={active}
                      aria-label={SPEECH_META[option].name}
                      onClick={() => setChosenSpeech(option)}
                      sx={{
                        minWidth: "auto",
                        px: { xs: 0.9, sm: 1.2 },
                        py: 0.2,
                        fontSize: "0.68rem",
                        fontWeight: 800,
                        borderRadius: "14px",
                        textTransform: "none",
                        color: active ? "#0F172A" : "rgba(255,255,255,0.75)",
                        bgcolor: active ? "#FBBF24" : "transparent",
                        boxShadow: active ? "0 1px 4px rgba(0,0,0,0.2)" : "none",
                        "&:hover": {
                          bgcolor: active ? "#FBBF24" : "rgba(255,255,255,0.1)",
                        },
                      }}
                    >
                      {/* Phones: short label, so the title fits on one line */}
                      <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>{SPEECH_META[option].label}</Box>
                      <Box component="span" aria-hidden sx={{ display: { xs: "inline", sm: "none" } }}>{SPEECH_META[option].short}</Box>
                    </Button>
                  );
                })}
              </Box>

              <Tooltip title={t("clearChat")}>
                <IconButton
                  onClick={handleClearHistory}
                  size="small"
                  aria-label={t("clearChat")}
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    p: 0.7,
                    "&:hover": { color: "#FFF", bgcolor: "rgba(255,255,255,0.1)" },
                  }}
                >
                  <DeleteOutlineRoundedIcon sx={{ fontSize: 19 }} />
                </IconButton>
              </Tooltip>

              <IconButton
                onClick={handleCloseModal}
                size="small"
                aria-label={tc("close")}
                sx={{
                  color: "rgba(255,255,255,0.9)",
                  p: 0.7,
                  "&:hover": { color: "#FFF", bgcolor: "rgba(255,255,255,0.1)" },
                }}
              >
                <CloseRoundedIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>
          </Box>
        </DialogTitle>

        {/* Quick Suggestion Chips (Horizontal Swipeable Row) */}
        {!isListening && (
          <Box
            className="ai-chips"
            sx={{
              bgcolor: "#FFFFFF",
              borderBottom: "1px solid #E2E8F0",
              py: 1,
              px: { xs: 1.5, sm: 2 },
              display: "flex",
              alignItems: "center",
              gap: 1,
              overflowX: "auto",
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
            }}
          >
            {CATEGORY_SUGGESTIONS.map((item) => (
              <Chip
                key={item.label}
                icon={React.cloneElement(item.icon, {
                  sx: { fontSize: 15, color: "#0B3C5D !important" },
                })}
                label={t(item.label)}
                size="small"
                onClick={() => {
                  const query = t(item.query);
                  setInputMsg(query);
                  void sendMessage(query);
                }}
                sx={{
                  bgcolor: "#F1F5F9",
                  border: "1px solid #E2E8F0",
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  color: "#334155",
                  cursor: "pointer",
                  py: 1.7,
                  px: 0.5,
                  borderRadius: "20px",
                  flexShrink: 0,
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    bgcolor: "#E0F2FE",
                    borderColor: "#38BDF8",
                    color: "#0369A1",
                    transform: "translateY(-1px)",
                  },
                }}
              />
            ))}
          </Box>
        )}

        {/* Chat Messages Stream */}
        <DialogContent
          className="ai-chat"
          sx={{
            flex: 1,
            p: { xs: 1.5, sm: 2 },
            bgcolor: "#F8FAFC",
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
            overflowY: "auto",
          }}
        >
          {/* Phones, as in the app: the orb welcomes the user until the first question */}
          {messages.length <= 1 && !isListening && !isLoading && (
            <Box className="ai-hero" sx={{ display: { xs: "flex", md: "none" }, flexDirection: "column", alignItems: "center", textAlign: "center", gap: 0.75, pt: 2, pb: 1.5 }}>
              <AiOrb state="idle" size={132} />
              <Typography sx={{ mt: 1, color: "#FFFFFF", fontSize: 22, fontWeight: 900, letterSpacing: "-0.4px" }}>{t("heroTitle")}</Typography>
              <Typography sx={{ color: "#94A3B8", fontSize: 13, fontWeight: 600 }}>{t("heroSub")}</Typography>
            </Box>
          )}

          {/* Active Listening Animated Banner */}
          {isListening && (
            <Paper
              elevation={0}
              className="ai-desktop-only"
              sx={{
                p: { xs: 1.5, sm: 2 },
                bgcolor: "#FEF2F2",
                border: "1.5px solid #F87171",
                borderRadius: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
                boxShadow: "0 4px 16px rgba(220, 38, 38, 0.1)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    bgcolor: "#DC2626",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: "0 0 12px rgba(220, 38, 38, 0.5)",
                    animation: "pulse 1.2s infinite",
                  }}
                >
                  <MicIcon sx={{ color: "#FFFFFF", fontSize: 20 }} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 800, color: "#991B1B", fontSize: "0.85rem", lineHeight: 1.3 }}
                  >
                    {t("statusListening")}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "#B91C1C", fontWeight: 600, fontSize: "0.72rem" }}
                  >
                    {t("listeningHint", { language: SPEECH_META[speechLocale].name, time: formatTimer(recordingSeconds) })}
                  </Typography>
                </Box>
              </Box>

              <Button
                size="small"
                onClick={stopListening}
                variant="contained"
                sx={{
                  bgcolor: "#DC2626",
                  color: "#FFF",
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  textTransform: "none",
                  borderRadius: "10px",
                  boxShadow: "none",
                  px: 1.8,
                  flexShrink: 0,
                  "&:hover": { bgcolor: "#B91C1C" },
                }}
              >
                {t("stop")}
              </Button>
            </Paper>
          )}

          {/* Messages Stream */}
          {messages.map((m) => {
            const isUser = m.role === "user";
            const text = messageText(m);
            const isPlaying = playingMessageId === m.id;
            return (
              <Box
                key={m.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: isUser ? "flex-end" : "flex-start",
                  gap: 0.4,
                }}
              >
                <Paper
                  elevation={0}
                  className={isUser ? "ai-user" : "ai-bot"}
                  sx={{
                    p: { xs: "12px 14px", sm: "14px 18px" },
                    borderRadius: isUser ? "20px 20px 4px 20px" : "20px 20px 20px 4px",
                    bgcolor: isUser ? "#0B3C5D" : "#FFFFFF",
                    background: isUser ? "linear-gradient(135deg, #0B3C5D 0%, #1E3A8A 100%)" : "#FFFFFF",
                    color: isUser ? "#FFFFFF" : "#1E293B",
                    border: isUser ? "none" : "1px solid #E2E8F0",
                    maxWidth: { xs: "92%", sm: "85%" },
                    boxShadow: isUser ? "0 4px 14px rgba(11, 60, 93, 0.25)" : "0 2px 10px rgba(0,0,0,0.04)",
                    position: "relative",
                    overflowWrap: "break-word",
                  }}
                >
                  {/* Voice Note Header if initiated via voice */}
                  {m.isVoice && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                        pb: 0.8,
                        borderBottom: "1px solid rgba(255,255,255,0.15)",
                      }}
                    >
                      <Box
                        sx={{
                          width: 24,
                          height: 24,
                          borderRadius: "50%",
                          bgcolor: "rgba(251, 191, 36, 0.25)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <MicIcon sx={{ color: "#FDE68A", fontSize: 15 }} />
                      </Box>
                      <Box aria-hidden sx={{ display: "flex", alignItems: "center", gap: "2px", height: 16 }}>
                        {SAMPLE_WAVE.map((h, i) => (
                          <Box
                            key={i}
                            sx={{
                              width: 2.5,
                              height: h * 0.7,
                              bgcolor: "#93C5FD",
                              borderRadius: 1,
                            }}
                          />
                        ))}
                      </Box>
                      <Typography
                        sx={{
                          fontSize: "0.68rem",
                          fontWeight: 800,
                          color: "#93C5FD",
                          ml: "auto",
                        }}
                      >
                        {m.voiceDuration ? t("voiceSeconds", { seconds: m.voiceDuration }) : t("voice")}
                      </Typography>
                    </Box>
                  )}

                  {/* Formatted Message Body */}
                  <FormattedMessageText text={text} isUser={isUser} />

                  {/* Footer with Timestamp and Action Buttons */}
                  <Box
                    className="ai-meta"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mt: 1,
                      pt: 0.6,
                      borderTop: isUser ? "1px solid rgba(255,255,255,0.1)" : "1px solid #F1F5F9",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                      <Typography
                        variant="caption"
                        sx={{
                          color: isUser ? "#93C5FD" : "#94A3B8",
                          fontSize: "0.66rem",
                          fontWeight: 600,
                        }}
                      >
                        {m.timestamp}
                      </Typography>
                      {m.role === "model" && m.latencyMs !== undefined && (
                        <Tooltip title={m.cached ? t("instantTooltip") : t("latencyTooltip")}>
                          <Box
                            component="span"
                            sx={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 0.2,
                              px: 0.7,
                              py: 0.1,
                              borderRadius: "8px",
                              bgcolor: m.cached ? "#ECFDF5" : "#EFF6FF",
                              color: m.cached ? "#047857" : "#1D4ED8",
                              fontSize: "0.62rem",
                              fontWeight: 800,
                            }}
                          >
                            <BoltRoundedIcon sx={{ fontSize: 11 }} />
                            {m.cached ? t("instant") : formatAiLatency(m.latencyMs)}
                          </Box>
                        </Tooltip>
                      )}
                    </Box>

                    {/* AI Message Action Buttons */}
                    {m.role === "model" && (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Tooltip title={isPlaying ? t("stopSpeaking") : t("listenAloud")}>
                          <IconButton
                            size="small"
                            aria-label={isPlaying ? t("stopSpeaking") : t("listenAloud")}
                            onClick={() => (isPlaying ? stopAudio() : speakText(text, m.id))}
                            sx={{
                              color: isPlaying ? "#DC2626" : "#64748B",
                              p: 0.5,
                              "&:hover": { color: "#0B3C5D", bgcolor: "#EFF6FF" },
                            }}
                          >
                            {isPlaying ? (
                              <StopCircleRoundedIcon sx={{ fontSize: 18, color: "#DC2626" }} />
                            ) : (
                              <VolumeUpRoundedIcon sx={{ fontSize: 18 }} />
                            )}
                          </IconButton>
                        </Tooltip>

                        <Tooltip title={copiedId === m.id ? tc("copied") : t("copyMessage")}>
                          <IconButton
                            size="small"
                            aria-label={t("copyMessage")}
                            onClick={() => void handleCopyText(text, m.id)}
                            sx={{
                              color: copiedId === m.id ? "#10B981" : "#64748B",
                              p: 0.5,
                              "&:hover": { color: "#0B3C5D", bgcolor: "#EFF6FF" },
                            }}
                          >
                            {copiedId === m.id ? (
                              <CheckRoundedIcon sx={{ fontSize: 17, color: "#10B981" }} />
                            ) : (
                              <ContentCopyRoundedIcon sx={{ fontSize: 16 }} />
                            )}
                          </IconButton>
                        </Tooltip>
                      </Box>
                    )}
                  </Box>
                </Paper>
              </Box>
            );
          })}

          {/* Phones: the orb reacts while the user speaks */}
          {isListening && (
            <Box sx={{ display: { xs: "flex", md: "none" }, flexDirection: "column", alignItems: "center", gap: 1.25, py: 2 }}>
              <AiOrb state="listening" size={110} />
              <Typography sx={{ color: "#C7D2FE", fontSize: 14, fontWeight: 800 }}>{t("statusListening")}</Typography>
            </Box>
          )}

          {/* Thinking Animation */}
          {isLoading && awaitingFirstToken && (
            <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center", gap: 1.25, p: 1 }}>
              <AiOrb state="thinking" size={30} />
              <Typography sx={{ color: "#A5B4FC", fontSize: 12.5, fontWeight: 700 }}>{t("thinking")}</Typography>
            </Box>
          )}
          {isLoading && awaitingFirstToken && (
            <Box className="ai-desktop-only" sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 0.5 }}>
              <Paper
                elevation={0}
                sx={{
                  p: "10px 16px",
                  borderRadius: "18px 18px 18px 4px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                }}
              >
                <CircularProgress size={15} sx={{ color: "#0B3C5D" }} />
                <Typography variant="caption" sx={{ color: "#0B3C5D", fontWeight: 700, fontSize: "0.78rem" }}>
                  {t("thinking")}
                </Typography>
              </Paper>
            </Box>
          )}
          <div ref={messagesEndRef} />
        </DialogContent>

        {/* Voice & Text Input Dock */}
        <Paper
          elevation={0}
          component="form"
          className="ai-dock"
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage();
          }}
          sx={{
            p: { xs: 1.2, sm: 1.5 },
            bgcolor: "#FFFFFF",
            borderTop: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {isListening ? (
            /* WhatsApp-style Active Voice Dock */
            <Box
              className="ai-recording"
              sx={{
                width: "100%",
                height: 48,
                bgcolor: "#FEF2F2",
                borderRadius: "28px",
                border: "1.5px solid #F87171",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                px: 1.2,
              }}
            >
              {/* Trash/Cancel Button */}
              <Tooltip title={t("cancelRecording")}>
                <IconButton
                  size="small"
                  onClick={stopListening}
                  aria-label={t("cancelRecording")}
                  sx={{
                    bgcolor: "#FEE2E2",
                    color: "#DC2626",
                    "&:hover": { bgcolor: "#FECACA" },
                  }}
                >
                  <DeleteOutlineRoundedIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </Tooltip>

              {/* Pulsing Timer */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                <Box
                  sx={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    bgcolor: "#DC2626",
                    boxShadow: "0 0 8px #DC2626",
                    animation: "pulse 1s infinite",
                  }}
                />
                <Typography sx={{ color: "#DC2626", fontWeight: 800, fontSize: "0.85rem", letterSpacing: 0.5 }}>
                  {formatTimer(recordingSeconds)}
                </Typography>
              </Box>

              {/* Animated Waveform Equalizer */}
              <Box aria-hidden sx={{ display: "flex", alignItems: "center", gap: "3px", height: 22, mx: 1, overflow: "hidden" }}>
                {LIVE_WAVE.map((h, i) => (
                  <Box
                    key={i}
                    sx={{
                      width: 2.5,
                      height: h,
                      bgcolor: "#DC2626",
                      borderRadius: 1,
                      flexShrink: 0,
                      animation: `pulse ${0.35 + (i % 5) * 0.12}s ease-in-out infinite alternate`,
                    }}
                  />
                ))}
              </Box>

              {/* Done/Send Button */}
              <Tooltip title={t("sendVoice")}>
                <IconButton
                  size="small"
                  onClick={stopListening}
                  aria-label={t("sendVoice")}
                  sx={{
                    bgcolor: "#16A34A",
                    color: "#FFFFFF",
                    boxShadow: "0 2px 8px rgba(22, 163, 74, 0.3)",
                    "&:hover": { bgcolor: "#15803D" },
                  }}
                >
                  <SendRoundedIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            </Box>
          ) : (
            /* Normal Input Bar with Mic */
            <>
              <TextField
                fullWidth
                size="small"
                placeholder={t("inputPlaceholder")}
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                disabled={isLoading}
                variant="outlined"
                slotProps={{
                  htmlInput: { "aria-label": t("question") },
                  input: {
                    sx: {
                      borderRadius: "26px",
                      bgcolor: "#F8FAFC",
                      fontSize: { xs: "0.82rem", sm: "0.88rem" },
                      "& fieldset": { borderColor: "#E2E8F0" },
                      "&:hover fieldset": { borderColor: "#94A3B8" },
                      "&.Mui-focused fieldset": { borderColor: "#0B3C5D" },
                    },
                  },
                }}
              />

              {inputMsg.trim().length > 0 ? (
                <IconButton
                  type="submit"
                  className="ai-send"
                  disabled={isLoading}
                  aria-label={t("send")}
                  sx={{
                    width: 42,
                    height: 42,
                    bgcolor: "#0B3C5D",
                    color: "#FFFFFF",
                    borderRadius: "50%",
                    boxShadow: "0 4px 12px rgba(11, 60, 93, 0.25)",
                    transition: "all 0.2s",
                    flexShrink: 0,
                    "&:hover": { bgcolor: "#07263b", transform: "scale(1.05)" },
                  }}
                >
                  <SendRoundedIcon sx={{ fontSize: 18 }} />
                </IconButton>
              ) : (
                <Tooltip title={t("tapToSpeak")}>
                  <IconButton
                    onClick={toggleListening}
                    className="ai-mic"
                    aria-label={t("tapToSpeak")}
                    sx={{
                      width: 42,
                      height: 42,
                      bgcolor: "#DC2626",
                      color: "#FFFFFF",
                      borderRadius: "50%",
                      boxShadow: "0 4px 14px rgba(220, 38, 38, 0.35)",
                      transition: "all 0.2s",
                      flexShrink: 0,
                      "&:hover": { bgcolor: "#B91C1C", transform: "scale(1.05)" },
                    }}
                  >
                    <MicIcon sx={{ fontSize: 20 }} />
                  </IconButton>
                </Tooltip>
              )}
            </>
          )}
        </Paper>
      </Dialog>
    </>
  );
}
