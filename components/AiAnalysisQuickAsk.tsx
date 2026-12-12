"use client";

import React, { useMemo } from "react";

import type { LotteryAiPatternAnalysis } from "@/lib/gemini";
import { useLocale, useT } from "@/lib/i18n/client";
import AiQuickAskPanel, { type QuickAskQuery, type QuickAskSection } from "@/components/AiQuickAskPanel";

interface Props {
  analysis: LotteryAiPatternAnalysis;
  /** @deprecated The page locale is used; kept so existing callers still compile. */
  lang?: string;
}

type AiT = ReturnType<typeof useT<"ai">>;

const hotList = (a: LotteryAiPatternAnalysis) => a.hot_digits?.overall ?? [];

const bold = (value: string | number | undefined) => `**${value ?? "-"}**`;

/** Default questions; instant ones answer from the report, the rest go to Gemini (English prompts). */
const buildQueries = (a: LotteryAiPatternAnalysis, t: AiT, isEnglish: boolean): QuickAskQuery[] => [
  {
    id: "hot",
    emoji: "🔥",
    label: t("qHot"),
    prompt: "Which digits are hottest?",
    instant: () => {
      const pos = a.hot_digits?.positional;
      return [
        t("hotIntro", { count: a.sample_draws_count }),
        ...hotList(a)
          .slice(0, 4)
          .map(({ digit, frequency_pct }) => `- **${digit}** → ${frequency_pct}%`),
        pos
          ? `- ${t("byPosition", {
              p1: bold(pos.first_pos?.[0]),
              p2: bold(pos.second_pos?.[0]),
              p3: bold(pos.third_pos?.[0]),
              p4: bold(pos.last_pos?.[0]),
            })}`
          : "",
      ]
        .filter(Boolean)
        .join("\n");
    },
  },
  {
    id: "cold",
    emoji: "❄️",
    label: t("qCold"),
    prompt: "Which digits are cold?",
    instant: () =>
      [
        t("coldIntro"),
        ...[...hotList(a)]
          .sort((x, y) => x.frequency_pct - y.frequency_pct)
          .slice(0, 3)
          .map(({ digit, frequency_pct }) => `- **${digit}** → ${frequency_pct}%`),
        t("coldNote"),
      ].join("\n"),
  },
  {
    id: "sum",
    emoji: "⚖️",
    label: t("qSum"),
    prompt: "What sum range and even/odd mix is common?",
    instant: () => {
      const h = a.high_value_analysis;
      return [
        t("balanceIntro"),
        `- ${t("sumRange")}: ${bold(h?.recommended_sum_range)}`,
        `- ${t("evenOdd")}: ${bold(h?.even_odd_ratio)}`,
        `- ${t("highLow")}: ${bold(h?.high_low_ratio)}`,
        h?.insight ? `- ${h.insight}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    },
  },
  {
    id: "top5",
    emoji: "🏆",
    label: t("qTop5"),
    prompt: "From this report, pick the 5 strongest 4-digit numbers and give one short reason each.",
  },
  {
    id: "prize26",
    emoji: "🎯",
    label: t("qPrize26"),
    prompt: "Explain the 2nd and 6th prize patterns in this report simply, with example endings.",
  },
  {
    id: "doubles",
    emoji: "🔁",
    label: t("qDoubles"),
    prompt: "Explain the double / mirror number patterns in this report in plain words.",
  },
  {
    id: "summary",
    emoji: "📝",
    label: t("qSummary"),
    prompt: "Summarize this report in 3 short lines.",
  },
  {
    id: "translate",
    emoji: "🗣️",
    label: t("qTranslate"),
    // English pages offer Malayalam; every other language offers English.
    prompt: `Explain the key findings of this report in simple ${isEnglish ? "Malayalam" : "English"}.`,
    answerIn: isEnglish ? "Malayalam" : "English",
  },
];

/** Report sections the user can jump to (ids are set in AiLotteryPatternPredictor). */
const buildSections = (t: AiT): QuickAskSection[] => [
  { id: "ai-report-summary", emoji: "📊", label: t("secSummary") },
  { id: "ai-report-candidates", emoji: "🏆", label: t("secTop15") },
  { id: "ai-report-hot-digits", emoji: "🔥", label: t("secHotDigits") },
  { id: "ai-report-doubles", emoji: "🔁", label: t("secDoubles") },
  { id: "ai-report-strategy", emoji: "🎯", label: t("secStrategy") },
  { id: "ai-report-sum-range", emoji: "⚖️", label: t("secSumParity") },
  { id: "ai-report-history", emoji: "📜", label: t("secHistory") },
];

/** Compact text version of the report for grounding follow-up questions (English, for the AI only). */
const buildAnalysisContext = (a: LotteryAiPatternAnalysis): string =>
  [
    `Lottery: ${a.lottery_name} (${a.lottery_code}), ${a.sample_draws_count} draws analysed.`,
    `Summary: ${a.summary}`,
    `Digit frequency %: ${hotList(a).map(({ digit, frequency_pct }) => `${digit}=${frequency_pct}`).join(", ")}`,
    `Top digits by position: ${JSON.stringify(a.hot_digits?.positional ?? {})}`,
    `Double patterns: ${(a.double_patterns ?? []).map((d) => `${d.pattern} [${d.recommended_examples?.join(" ")}] ${d.historical_frequency}`).join("; ")}`,
    `Sum/parity: ${a.high_value_analysis?.recommended_sum_range}; ${a.high_value_analysis?.even_odd_ratio}; ${a.high_value_analysis?.high_low_ratio}`,
    `2nd prize strategies: ${(a.prize_focus_patterns?.second_prize_strategies ?? []).join(" | ")}`,
    `6th prize strategies: ${(a.prize_focus_patterns?.sixth_prize_strategies ?? []).join(" | ")}`,
    `Key patterns: ${(a.prize_focus_patterns?.key_patterns ?? []).map((k) => `${k.title}: ${k.predicted_numbers?.join(" ")}`).join("; ")}`,
    `Top candidates: ${(a.top_predicted_numbers ?? []).map((n) => `${n.number} (${n.category}, ${n.confidence_score})`).join(", ")}`,
    "Reminder: draws are independent random events; frame everything as past statistics.",
  ].join("\n");

/** Default questions + section navigator for the AI pattern report (AiLotteryPatternPredictor). */
export default function AiAnalysisQuickAsk({ analysis }: Props) {
  const t = useT("ai");
  const isEnglish = useLocale() === "en";
  const context = useMemo(() => buildAnalysisContext(analysis), [analysis]);
  const queries = useMemo(() => buildQueries(analysis, t, isEnglish), [analysis, t, isEnglish]);
  const sections = useMemo(() => buildSections(t), [t]);

  return (
    <AiQuickAskPanel
      id="ai-report-quick-ask"
      title={t("reportTitle")}
      subtitle={t("reportSubtitle")}
      context={context}
      queries={queries}
      sections={sections}
      sectionsTitle={t("inThisReport")}
    />
  );
}
