"use client";

import React, { useMemo, useState } from "react";
import { Box, Typography, Button, IconButton, Paper, Tabs, Tab, Collapse } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import TagIcon from "@mui/icons-material/Tag";
import DescriptionIcon from "@mui/icons-material/Description";
import TitleIcon from "@mui/icons-material/Title";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { getLotteryMalayalamName } from "@/lib/lotteryVideoGenerator";
import { getLotterySlug } from "@/lib/supabase";
import { useT } from "@/lib/i18n/client";
import { SITE_URL } from "@/lib/i18n/config";

/** The draw fields this box reads (StructuredDrawResult and the image generator's shape both fit). */
export interface SocialPostDraw {
  draw_date?: string;
  draw_name?: string;
  draw_code?: string;
  lottery_code?: string;
  first?: { ticket?: string; location?: string; agent?: string };
  prizes?: { amounts?: Record<string, string> };
}

export interface SocialPostLottery {
  name?: string;
  name_ml?: string;
  code?: string;
  jackpot?: string;
  slug?: string;
}

export interface SocialPostMetadataBoxProps {
  drawResult?: SocialPostDraw | null;
  lotteryInfo?: SocialPostLottery | null;
  /** Kept for callers; the post always links to the canonical site URL. */
  siteUrl?: string;
  mediaType?: "video" | "image";
}

type CopyKey = "all" | "tab0" | "title" | "desc" | "tags";

const contentBoxSx = {
  bgcolor: "#030A14",
  borderRadius: "10px",
  border: "1px solid rgba(255, 255, 255, 0.08)",
} as const;

const monoBoxSx = {
  ...contentBoxSx,
  p: 1.8,
  fontFamily: "monospace",
  fontSize: "0.82rem",
  whiteSpace: "pre-wrap",
  lineHeight: 1.6,
  maxHeight: 220,
  overflowY: "auto",
} as const;

/**
 * Ready-to-paste social media title, description and hashtags for a draw. The post itself stays
 * English + Malayalam (it is channel content, like the generated images); the UI is translated.
 */
export default function SocialPostMetadataBox({ drawResult, lotteryInfo, mediaType = "video" }: SocialPostMetadataBoxProps) {
  const t = useT("widgets");
  const tc = useT("common");
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const [copyError, setCopyError] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const drawName = drawResult?.draw_name || lotteryInfo?.name || "Kerala State Lottery";
  const drawCode = drawResult?.draw_code || lotteryInfo?.code || "Official Draw";
  const drawDate =
    drawResult?.draw_date || new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  const rawCodeOrSlug = drawResult?.lottery_code || lotteryInfo?.code || lotteryInfo?.slug || "bhagyathara";
  const canonicalSlug = getLotterySlug(rawCodeOrSlug);
  const nameMl = getLotteryMalayalamName(canonicalSlug, drawName, lotteryInfo?.name_ml);

  const jackpotAmt = drawResult?.prizes?.amounts?.["1st"] || lotteryInfo?.jackpot || "₹1 CRORE";
  const firstTicket = drawResult?.first?.ticket?.trim() || "Announced at 3:00 PM";
  const location = drawResult?.first?.location;
  const agent = drawResult?.first?.agent;
  const resultUrl = `${SITE_URL}/${canonicalSlug}/${drawDate}`;

  // Hashtag-safe words
  const nameHashtag = drawName.replace(/[^a-zA-Z0-9]/g, "");
  const codeHashtag = drawCode.replace(/[^a-zA-Z0-9]/g, "");

  const postTitle = `Kerala Lottery ${drawName} (${drawCode}) Result Today ${drawDate} | ${nameMl} ലോട്ടറി ഫലം`;

  const postHashtags = useMemo(() => {
    const baseTags = [
      "#KeralaLottery",
      "#KeralaLotteryResult",
      `#${nameHashtag}`,
      `#${codeHashtag}`,
      "#LotteryResultToday",
      "#കേരളലോട്ടറി",
      "#ലോട്ടറിറിസൾട്ട്",
      "#കേരളഭാഗ്യക്കുറി",
      "#KeralaLotteryLive",
      "#LotteryJackpot",
      "#KeralaStateLotteries",
    ];
    const mediaTags =
      mediaType === "video"
        ? ["#Shorts", "#Reels", "#YouTubeShorts", "#ReelsViral", "#Trending"]
        : ["#InstagramPost", "#FacebookPost", "#LotteryToday", "#ViralPost"];
    return [...baseTags, ...mediaTags].join(" ");
  }, [nameHashtag, codeHashtag, mediaType]);

  const postDescription = useMemo(
    () =>
      [
        `🎉 Official Kerala State Lottery Result Today!`,
        `കേരള ഭാഗ്യക്കുറി ഇന്നത്തെ ഔദ്യോഗിക ഫലം.`,
        ``,
        `📌 Lottery: ${drawName} (${drawCode}) • ${nameMl}`,
        `🗓️ Draw Date: ${drawDate} (3:00 PM Draw)`,
        `🏆 1st Prize Grand Jackpot (${jackpotAmt}): ${firstTicket}`,
        ...(location ? [`📍 Drawn District: ${location}`] : []),
        ...(agent ? [`👤 Selling Agent: ${agent}`] : []),
        ``,
        `🛡️ Verify your ticket with the official Kerala Government Gazette before claiming.`,
        `സമ്മാനാർഹമായ ടിക്കറ്റുകൾ ഔദ്യോഗിക കേരള സർക്കാർ ഗസറ്റുമായി ഒത്തുനോക്കി 30 ദിവസത്തിനകം സമ്മാനം മാറേണ്ടതാണ്.`,
        ``,
        `🌐 Live Results & Ticket Checker:`,
        resultUrl,
        ``,
        postHashtags,
      ].join("\n"),
    [drawName, drawCode, nameMl, drawDate, jackpotAmt, firstTicket, location, agent, resultUrl, postHashtags],
  );

  const fullPostContent = `${postTitle}\n\n${postDescription}`;

  const copyToClipboard = async (text: string, key: CopyKey) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyError(false);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch (err: unknown) {
      console.error("[SocialPostMetadataBox] copy failed:", err instanceof Error ? err.message : String(err));
      setCopyError(true);
    }
  };

  const panels: {
    copyKey: CopyKey;
    label: string;
    labelColor: string;
    copyLabel: string;
    content: string;
    contentSx: Record<string, unknown>;
  }[] = [
    {
      copyKey: "tab0",
      label: t("socialFullContent"),
      labelColor: "#FDE047",
      copyLabel: t("copyContent"),
      content: fullPostContent,
      contentSx: { ...monoBoxSx, color: "#E2E8F0" },
    },
    {
      copyKey: "title",
      label: t("socialTitleLabel"),
      labelColor: "#38BDF8",
      copyLabel: t("copyTitle"),
      content: postTitle,
      contentSx: { ...contentBoxSx, p: 1.5, color: "#FFFFFF", fontSize: "0.9rem", fontWeight: 600, lineHeight: 1.5 },
    },
    {
      copyKey: "desc",
      label: t("socialDescLabel"),
      labelColor: "#38BDF8",
      copyLabel: t("copyDescription"),
      content: postDescription,
      contentSx: { ...monoBoxSx, color: "#CBD5E1" },
    },
    {
      copyKey: "tags",
      label: t("socialTagsLabel"),
      labelColor: "#38BDF8",
      copyLabel: t("copyTags"),
      content: postHashtags,
      contentSx: { ...contentBoxSx, p: 1.5, color: "#67E8F9", fontSize: "0.85rem", fontWeight: 600, lineHeight: 1.7 },
    },
  ];
  const panel = panels[activeTab] ?? panels[0];

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 2.5,
        bgcolor: "#0A182F",
        borderRadius: "16px",
        border: "1px solid rgba(56, 189, 248, 0.25)",
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
      }}
    >
      {/* Header bar */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1.5,
          background: "linear-gradient(90deg, #0B2548 0%, #0F325E 100%)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, minWidth: 0, flex: "1 1 240px" }}>
          <Box
            sx={{
              width: 34,
              height: 34,
              flexShrink: 0,
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "rgba(56, 189, 248, 0.15)",
              color: "#38BDF8",
            }}
          >
            <AutoAwesomeIcon sx={{ fontSize: 20 }} />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#FFFFFF", fontSize: "0.95rem", lineHeight: 1.3 }}>
              {t("socialCopyTitle")}
            </Typography>
            <Typography variant="caption" sx={{ color: "#94A3B8" }}>
              {t("socialCopySub")}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Button
            size="small"
            variant="contained"
            onClick={() => copyToClipboard(fullPostContent, "all")}
            startIcon={copiedKey === "all" ? <CheckIcon sx={{ fontSize: 16 }} /> : <ContentCopyIcon sx={{ fontSize: 16 }} />}
            sx={{
              bgcolor: copiedKey === "all" ? "#10B981" : "#0284C7",
              color: "#FFFFFF",
              fontWeight: 800,
              fontSize: "0.8rem",
              lineHeight: 1.25,
              textTransform: "none",
              borderRadius: "8px",
              px: 1.8,
              py: 0.6,
              "&:hover": { bgcolor: copiedKey === "all" ? "#059669" : "#0369A1" },
            }}
          >
            {copiedKey === "all" ? t("copiedAll") : t("copyFullPost")}
          </Button>

          <IconButton
            size="small"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-label={isExpanded ? tc("showLess") : tc("showMore")}
            aria-expanded={isExpanded}
            sx={{ color: "#94A3B8" }}
          >
            {isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </Box>
      </Box>

      {copyError && (
        <Typography role="alert" sx={{ px: 2, py: 1, color: "#FCA5A5", fontSize: "0.8rem", fontWeight: 600 }}>
          {t("copyFailed")}
        </Typography>
      )}

      {/* Expandable tabs and contents */}
      <Collapse in={isExpanded}>
        <Box sx={{ px: 2, pt: 1, bgcolor: "#061326" }}>
          <Tabs
            value={activeTab}
            onChange={(_, val: number) => setActiveTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              minHeight: 40,
              "& .MuiTab-root": {
                color: "#94A3B8",
                fontWeight: 700,
                fontSize: "0.82rem",
                textTransform: "none",
                minHeight: 40,
                py: 0.5,
                px: 1.8,
                "&.Mui-selected": { color: "#38BDF8" },
              },
              "& .MuiTabs-indicator": { backgroundColor: "#38BDF8", height: 3, borderRadius: 1.5 },
            }}
          >
            <Tab icon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />} iconPosition="start" label={t("tabAllInOne")} />
            <Tab icon={<TitleIcon sx={{ fontSize: 16 }} />} iconPosition="start" label={t("tabTitle")} />
            <Tab icon={<DescriptionIcon sx={{ fontSize: 16 }} />} iconPosition="start" label={t("tabDescription")} />
            <Tab icon={<TagIcon sx={{ fontSize: 16 }} />} iconPosition="start" label={t("tabHashtags")} />
          </Tabs>
        </Box>

        <Box sx={{ p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 1,
              mb: 1,
            }}
          >
            <Typography variant="caption" sx={{ color: panel.labelColor, fontWeight: 700, minWidth: 0 }}>
              {panel.label}
            </Typography>
            <Button
              size="small"
              onClick={() => copyToClipboard(panel.content, panel.copyKey)}
              startIcon={
                copiedKey === panel.copyKey ? <CheckIcon sx={{ fontSize: 14 }} /> : <ContentCopyIcon sx={{ fontSize: 14 }} />
              }
              sx={{
                color: copiedKey === panel.copyKey ? "#4ADE80" : "#38BDF8",
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "none",
              }}
            >
              {copiedKey === panel.copyKey ? tc("copied") : panel.copyLabel}
            </Button>
          </Box>
          <Box sx={panel.contentSx}>{panel.content}</Box>
        </Box>
      </Collapse>
    </Paper>
  );
}
