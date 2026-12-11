"use client";

import React, { useMemo } from "react";

import type { LotteryAiPatternAnalysis } from "@/lib/gemini";
import AiQuickAskPanel, { type QuickAskQuery, type QuickAskSection } from "@/components/AiQuickAskPanel";

interface Props {
  analysis: LotteryAiPatternAnalysis;
  lang: "en" | "ml";
}

/** A quick query whose instant answer reads the AI pattern report. */
type AnalysisQuery = Omit<QuickAskQuery, "instant"> & {
  instant?: (a: LotteryAiPatternAnalysis, isMl: boolean) => string;
};

const hotList = (a: LotteryAiPatternAnalysis) => a.hot_digits?.overall ?? [];

const ANALYSIS_QUERIES: AnalysisQuery[] = [
  {
    id: "hot",
    emoji: "🔥",
    label: { en: "Hottest digits", ml: "കൂടുതൽ വരുന്ന അക്കങ്ങൾ" },
    prompt: { en: "Which digits are hottest?", ml: "ഏറ്റവും കൂടുതൽ വരുന്ന അക്കങ്ങൾ ഏതാണ്?" },
    instant: (a, isMl) => {
      const top = hotList(a).slice(0, 4);
      const pos = a.hot_digits?.positional;
      const lines = top.map(({ digit, frequency_pct }) => `- **${digit}** → ${frequency_pct}%`);
      const posLine = pos
        ? isMl
          ? `- സ്ഥാനക്രമം: 1st **${pos.first_pos?.[0] ?? "-"}**, 2nd **${pos.second_pos?.[0] ?? "-"}**, 3rd **${pos.third_pos?.[0] ?? "-"}**, 4th **${pos.last_pos?.[0] ?? "-"}**`
          : `- By position: 1st **${pos.first_pos?.[0] ?? "-"}**, 2nd **${pos.second_pos?.[0] ?? "-"}**, 3rd **${pos.third_pos?.[0] ?? "-"}**, 4th **${pos.last_pos?.[0] ?? "-"}**`
        : "";
      return [
        isMl
          ? `${a.sample_draws_count} നറുക്കെടുപ്പുകളിൽ ഏറ്റവും കൂടുതൽ വന്ന അക്കങ്ങൾ:`
          : `Most frequent digits across ${a.sample_draws_count} draws:`,
        ...lines,
        posLine,
      ]
        .filter(Boolean)
        .join("\n");
    },
  },
  {
    id: "cold",
    emoji: "❄️",
    label: { en: "Cold / rare digits", ml: "കുറവ് വരുന്ന അക്കങ്ങൾ" },
    prompt: { en: "Which digits are cold?", ml: "കുറവ് വരുന്ന അക്കങ്ങൾ ഏതാണ്?" },
    instant: (a, isMl) => {
      const cold = [...hotList(a)].sort((x, y) => x.frequency_pct - y.frequency_pct).slice(0, 3);
      return [
        isMl ? "ഏറ്റവും കുറവ് വന്ന അക്കങ്ങൾ:" : "Least frequent digits in this report:",
        ...cold.map(({ digit, frequency_pct }) => `- **${digit}** → ${frequency_pct}%`),
        isMl
          ? "ഓരോ നറുക്കെടുപ്പും സ്വതന്ത്രമാണ്; കുറവ് വന്ന അക്കം അടുത്ത തവണ വരണമെന്നില്ല."
          : "Each draw is independent, so a cold digit is not \"due\" to appear next.",
      ].join("\n");
    },
  },
  {
    id: "sum",
    emoji: "⚖️",
    label: { en: "Sum & even/odd mix", ml: "തുക & ഒറ്റ/ഇരട്ട" },
    prompt: { en: "What sum range and even/odd mix is common?", ml: "സാധാരണ തുകയും ഒറ്റ/ഇരട്ട അനുപാതവും?" },
    instant: (a, isMl) => {
      const h = a.high_value_analysis;
      return [
        isMl ? "ഈ റിപ്പോർട്ടിലെ ബാലൻസ്:" : "Balance in this report:",
        `- ${isMl ? "4 അക്ക തുക" : "4-digit sum range"}: **${h?.recommended_sum_range ?? "-"}**`,
        `- ${isMl ? "ഒറ്റ / ഇരട്ട" : "Even / odd"}: **${h?.even_odd_ratio ?? "-"}**`,
        `- ${isMl ? "ഉയർന്ന / താഴ്ന്ന" : "High / low"}: **${h?.high_low_ratio ?? "-"}**`,
        h?.insight ? `- ${h.insight}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    },
  },
  {
    id: "top5",
    emoji: "🏆",
    label: { en: "My top 5 picks", ml: "മികച്ച 5 നമ്പറുകൾ" },
    prompt: {
      en: "From this report, pick the 5 strongest 4-digit numbers and give one short reason each.",
      ml: "ഈ റിപ്പോർട്ടിൽ നിന്ന് ഏറ്റവും മികച്ച 5 നാലക്ക നമ്പറുകളും ഓരോന്നിന്റെയും ചെറിയ കാരണവും പറയൂ.",
    },
  },
  {
    id: "prize26",
    emoji: "🎯",
    label: { en: "2nd & 6th prize tips", ml: "2-ാം & 6-ാം സമ്മാനം" },
    prompt: {
      en: "Explain the 2nd and 6th prize patterns in this report simply, with example endings.",
      ml: "ഈ റിപ്പോർട്ടിലെ 2-ാം, 6-ാം സമ്മാന പാറ്റേണുകൾ ഉദാഹരണ നമ്പറുകളോടെ ലളിതമായി വിശദീകരിക്കൂ.",
    },
  },
  {
    id: "doubles",
    emoji: "🔁",
    label: { en: "Explain doubles", ml: "ഇരട്ട അക്ക പാറ്റേൺ" },
    prompt: {
      en: "Explain the double / mirror number patterns in this report in plain words.",
      ml: "ഈ റിപ്പോർട്ടിലെ ഇരട്ട / മിറർ നമ്പർ പാറ്റേണുകൾ ലളിതമായി വിശദീകരിക്കൂ.",
    },
  },
  {
    id: "summary",
    emoji: "📝",
    label: { en: "3-line summary", ml: "3 വരി സംഗ്രഹം" },
    prompt: { en: "Summarize this report in 3 short lines.", ml: "ഈ റിപ്പോർട്ട് 3 ചെറിയ വരികളിൽ സംഗ്രഹിക്കൂ." },
  },
  {
    id: "translate",
    emoji: "🗣️",
    label: { en: "Explain in Malayalam", ml: "Explain in English" },
    prompt: {
      en: "Explain the key findings of this report in simple Malayalam.",
      ml: "Explain the key findings of this report in simple English.",
    },
  },
];

/** Report sections the user can jump to (ids are set in AiLotteryPatternPredictor). */
const REPORT_SECTIONS: QuickAskSection[] = [
  { id: "ai-report-summary", emoji: "📊", label: { en: "Summary", ml: "സംഗ്രഹം" } },
  { id: "ai-report-candidates", emoji: "🏆", label: { en: "Top 15 numbers", ml: "15 നമ്പറുകൾ" } },
  { id: "ai-report-hot-digits", emoji: "🔥", label: { en: "Hot digits", ml: "ഹോട്ട് അക്കങ്ങൾ" } },
  { id: "ai-report-doubles", emoji: "🔁", label: { en: "Double patterns", ml: "ഇരട്ട പാറ്റേൺ" } },
  { id: "ai-report-strategy", emoji: "🎯", label: { en: "2nd/6th strategy", ml: "2/6 സ്ട്രാറ്റജി" } },
  { id: "ai-report-sum-range", emoji: "⚖️", label: { en: "Sum & parity", ml: "തുക & ഒറ്റ/ഇരട്ട" } },
  { id: "ai-report-history", emoji: "📜", label: { en: "Draw history", ml: "മുൻ ഫലങ്ങൾ" } },
];

/** Compact text version of the report for grounding follow-up questions. */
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
    `Top candidates: ${(a.top_predicted_numbers ?? []).map((t) => `${t.number} (${t.category}, ${t.confidence_score})`).join(", ")}`,
    "Reminder: draws are independent random events; frame everything as past statistics.",
  ].join("\n");

/** Default questions + section navigator for the AI pattern report (AiLotteryPatternPredictor). */
export default function AiAnalysisQuickAsk({ analysis, lang }: Props) {
  const context = useMemo(() => buildAnalysisContext(analysis), [analysis]);
  const queries = useMemo<QuickAskQuery[]>(
    () =>
      ANALYSIS_QUERIES.map(({ instant, ...q }) => ({
        ...q,
        ...(instant ? { instant: (isMl: boolean) => instant(analysis, isMl) } : {}),
      })),
    [analysis],
  );

  return (
    <AiQuickAskPanel
      id="ai-report-quick-ask"
      lang={lang}
      title={{ en: "Ask about this report", ml: "റിപ്പോർട്ടിനെക്കുറിച്ച് ചോദിക്കൂ" }}
      subtitle={{
        en: "Tap a question. ⚡ ones answer instantly from the report; the rest stream from Gemini in about a second.",
        ml: "ഒരു ചോദ്യം ടാപ്പ് ചെയ്യൂ. ⚡ ഉള്ളവ ഉടൻ ഉത്തരം നൽകും; മറ്റുള്ളവ AI തത്സമയം എഴുതും.",
      }}
      context={context}
      queries={queries}
      sections={REPORT_SECTIONS}
      sectionsTitle={{ en: "In this report", ml: "ഈ റിപ്പോർട്ടിൽ" }}
    />
  );
}
