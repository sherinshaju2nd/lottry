"use client";

import React, { useMemo } from "react";

import AiQuickAskPanel, { type QuickAskQuery, type QuickAskSection } from "@/components/AiQuickAskPanel";

type CountEntry = [string, number];

export interface AnalyticsNumberStats {
  hot4: CountEntry[];
  hot2: CountEntry[];
  cold2: CountEntry[];
  singleDigitMap: Record<number, number>;
  totalPrizesCounted: number;
}

export interface AnalyticsDistrictStats {
  ranked: Array<{ name: string; count: number }>;
  totalJackpotDraws: number;
}

export type AnalyticsTab = "hot-picks" | "lucky-locations";

interface Props {
  lang: "en" | "ml";
  /** Human label of the selected time window, e.g. "last 90 draws". */
  horizonLabel: string;
  drawsCount: number;
  numberStats: AnalyticsNumberStats;
  districtStats: AnalyticsDistrictStats;
  onShowTab: (tab: AnalyticsTab) => void;
}

/** Section ids set in app/analytics/page.tsx. */
export const ANALYTICS_SECTION_IDS = {
  explorer: "analytics-explorer",
  hot4: "analytics-hot4",
  pairs: "analytics-pairs",
  lastDigit: "analytics-last-digit",
  districts: "analytics-districts",
} as const;

// This page is historical statistics only: the AI must explain, never pick numbers.
const STATS_ONLY_RULE =
  "This is a historical statistics page: explain the numbers, do not recommend numbers to buy or predict results.";

const pct = (part: number, total: number) => (total > 0 ? `${((part / total) * 100).toFixed(1)}%` : "0%");

const digitEntries = (map: Record<number, number>) =>
  Object.entries(map).map(([digit, count]) => ({ digit: Number(digit), count }));

const buildContext = ({ horizonLabel, drawsCount, numberStats, districtStats }: Props): string => {
  const { hot4, hot2, cold2, singleDigitMap, totalPrizesCounted } = numberStats;
  return [
    `Kerala lottery historical statistics, ${horizonLabel}: ${drawsCount} draws, ${totalPrizesCounted} prize numbers (1st–9th prize, last digits).`,
    `Most frequent 4-digit endings: ${hot4.map(([n, c]) => `${n}×${c}`).join(", ")}`,
    `Most frequent 2-digit endings: ${hot2.map(([n, c]) => `${n}×${c}`).join(", ")}`,
    `Least frequent 2-digit endings: ${cold2.map(([n, c]) => `${n}×${c}`).join(", ")}`,
    `Last-digit counts (0–9): ${digitEntries(singleDigitMap).map(({ digit, count }) => `${digit}=${count}`).join(", ")}`,
    `1st-prize wins by district (${districtStats.totalJackpotDraws} draws with a location): ${districtStats.ranked
      .filter((d) => d.count > 0)
      .slice(0, 8)
      .map((d) => `${d.name}=${d.count}`)
      .join(", ")}`,
    STATS_ONLY_RULE,
  ].join("\n");
};

const buildQueries = ({ drawsCount, numberStats, districtStats }: Props): QuickAskQuery[] => {
  const { hot4, hot2, cold2, singleDigitMap, totalPrizesCounted } = numberStats;
  const digits = digitEntries(singleDigitMap).sort((a, b) => b.count - a.count);
  const digitTotal = digits.reduce((sum, { count }) => sum + count, 0);

  return [
    {
      id: "hot4",
      emoji: "🔥",
      label: { en: "Most common 4-digit endings", ml: "കൂടുതൽ വന്ന 4 അക്കങ്ങൾ" },
      prompt: { en: "", ml: "" },
      instant: (isMl) =>
        [
          isMl
            ? `${drawsCount} നറുക്കെടുപ്പുകളിൽ ഏറ്റവും കൂടുതൽ വന്ന അവസാന 4 അക്കങ്ങൾ:`
            : `Most frequent 4-digit endings across ${drawsCount} draws:`,
          ...hot4.slice(0, 5).map(([n, c]) => `- **${n}** → ${c} ${isMl ? "തവണ" : c === 1 ? "time" : "times"}`),
          isMl
            ? `ആകെ ${totalPrizesCounted} സമ്മാന നമ്പറുകൾ പരിശോധിച്ചു.`
            : `Out of ${totalPrizesCounted} prize numbers counted.`,
        ].join("\n"),
    },
    {
      id: "pairs",
      emoji: "🔢",
      label: { en: "Hot & cold 2-digit pairs", ml: "2 അക്ക ജോഡികൾ" },
      prompt: { en: "", ml: "" },
      instant: (isMl) =>
        [
          isMl ? "**കൂടുതൽ വന്നവ:**" : "**Most frequent:**",
          `- ${hot2.slice(0, 5).map(([n, c]) => `**${n}** (${c})`).join(", ")}`,
          isMl ? "**കുറവ് വന്നവ:**" : "**Least frequent:**",
          `- ${cold2.slice(0, 5).map(([n, c]) => `**${n}** (${c})`).join(", ")}`,
        ].join("\n"),
    },
    {
      id: "last-digit",
      emoji: "📊",
      label: { en: "Last-digit (0–9) spread", ml: "അവസാന അക്കം (0–9)" },
      prompt: { en: "", ml: "" },
      instant: (isMl) => {
        const top = digits[0];
        const bottom = digits.at(-1);
        return [
          isMl ? `${digitTotal} അവസാന അക്കങ്ങളുടെ വിതരണം:` : `Spread of ${digitTotal} last digits:`,
          top ? `- ${isMl ? "ഏറ്റവും കൂടുതൽ" : "Most"}: **${top.digit}** → ${top.count} (${pct(top.count, digitTotal)})` : "",
          bottom ? `- ${isMl ? "ഏറ്റവും കുറവ്" : "Least"}: **${bottom.digit}** → ${bottom.count} (${pct(bottom.count, digitTotal)})` : "",
          isMl
            ? "- തികച്ചും ക്രമരഹിതമെങ്കിൽ ഓരോ അക്കവും ഏകദേശം 10% വരും."
            : "- With purely random draws each digit lands near 10%.",
        ]
          .filter(Boolean)
          .join("\n");
      },
    },
    {
      id: "districts",
      emoji: "📍",
      label: { en: "Top winning districts", ml: "കൂടുതൽ ജയിച്ച ജില്ലകൾ" },
      prompt: { en: "", ml: "" },
      instant: (isMl) => {
        const top = districtStats.ranked.filter((d) => d.count > 0).slice(0, 3);
        if (top.length === 0) return isMl ? "ഈ കാലയളവിൽ ജില്ലാ വിവരങ്ങൾ ലഭ്യമല്ല." : "No district data in this time window.";
        return [
          isMl
            ? `${districtStats.totalJackpotDraws} ഒന്നാം സമ്മാനങ്ങളിൽ:`
            : `Out of ${districtStats.totalJackpotDraws} 1st prizes with a location:`,
          ...top.map((d, i) => `${i + 1}. **${d.name}** → ${d.count} (${pct(d.count, districtStats.totalJackpotDraws)})`),
          isMl
            ? "കൂടുതൽ ടിക്കറ്റ് വിൽക്കുന്ന ജില്ലകളിൽ കൂടുതൽ വിജയികൾ ഉണ്ടാകുന്നത് സ്വാഭാവികം."
            : "Districts that sell more tickets naturally produce more winners.",
        ].join("\n");
      },
    },
    {
      id: "summary",
      emoji: "📝",
      label: { en: "3-line summary", ml: "3 വരി സംഗ്രഹം" },
      prompt: { en: "Summarize these statistics in 3 short lines.", ml: "ഈ സ്ഥിതിവിവരക്കണക്കുകൾ 3 ചെറിയ വരികളിൽ സംഗ്രഹിക്കൂ." },
    },
    {
      id: "random",
      emoji: "📈",
      label: { en: "Is any digit unusual?", ml: "എന്തെങ്കിലും അസാധാരണമുണ്ടോ?" },
      prompt: {
        en: "Looking at the last-digit counts and endings, is anything unusually frequent, or is it within normal random variation? Explain simply.",
        ml: "അവസാന അക്കങ്ങളിലും എൻഡിങ്ങുകളിലും എന്തെങ്കിലും അസാധാരണമായി കൂടുതലാണോ, അതോ സാധാരണ ക്രമരഹിത വ്യതിയാനമാണോ? ലളിതമായി വിശദീകരിക്കൂ.",
      },
    },
    {
      id: "odds",
      emoji: "🎲",
      label: { en: "Do past numbers change my odds?", ml: "മുൻ ഫലങ്ങൾ സാധ്യത മാറ്റുമോ?" },
      prompt: {
        en: "Do these past frequencies change my chances of winning the next draw? Explain honestly with the odds of matching a 4-digit ending.",
        ml: "ഈ മുൻകാല ആവൃത്തികൾ അടുത്ത നറുക്കെടുപ്പിൽ ജയിക്കാനുള്ള സാധ്യത മാറ്റുമോ? 4 അക്ക എൻഡിങ് ഒത്തുവരാനുള്ള സാധ്യതയോടെ സത്യസന്ധമായി വിശദീകരിക്കൂ.",
      },
    },
    {
      id: "translate",
      emoji: "🗣️",
      label: { en: "Explain in Malayalam", ml: "Explain in English" },
      prompt: {
        en: "Explain the key points of these statistics in simple Malayalam.",
        ml: "Explain the key points of these statistics in simple English.",
      },
    },
  ];
};

/** Default questions + section navigator for the /analytics statistics page. */
export default function AnalyticsAiQuickAsk(props: Props) {
  const { lang, onShowTab } = props;
  const context = useMemo(() => buildContext(props), [props]);
  const queries = useMemo(() => buildQueries(props), [props]);

  const sections = useMemo<QuickAskSection[]>(() => {
    const onTrends = () => onShowTab("hot-picks");
    return [
      { id: ANALYTICS_SECTION_IDS.explorer, emoji: "🔍", label: { en: "Number explorer", ml: "നമ്പർ പരിശോധന" }, beforeJump: onTrends },
      { id: ANALYTICS_SECTION_IDS.hot4, emoji: "🔥", label: { en: "Hot 4-digit endings", ml: "4 അക്ക എൻഡിങ്" }, beforeJump: onTrends },
      { id: ANALYTICS_SECTION_IDS.pairs, emoji: "🔢", label: { en: "2-digit pairs", ml: "2 അക്ക ജോഡി" }, beforeJump: onTrends },
      { id: ANALYTICS_SECTION_IDS.lastDigit, emoji: "📊", label: { en: "Last-digit chart", ml: "അവസാന അക്ക ചാർട്ട്" }, beforeJump: onTrends },
      { id: ANALYTICS_SECTION_IDS.districts, emoji: "📍", label: { en: "District leaderboard", ml: "ജില്ലാ പട്ടിക" }, beforeJump: () => onShowTab("lucky-locations") },
    ];
  }, [onShowTab]);

  return (
    <AiQuickAskPanel
      id="analytics-quick-ask"
      lang={lang}
      title={{ en: "Ask about these statistics", ml: "ഈ കണക്കുകളെക്കുറിച്ച് ചോദിക്കൂ" }}
      subtitle={{
        en: "Tap a question. ⚡ ones answer instantly from this page; the rest stream from Gemini in about a second.",
        ml: "ഒരു ചോദ്യം ടാപ്പ് ചെയ്യൂ. ⚡ ഉള്ളവ ഈ പേജിൽ നിന്ന് ഉടൻ ഉത്തരം നൽകും; മറ്റുള്ളവ AI തത്സമയം എഴുതും.",
      }}
      context={context}
      queries={queries}
      sections={sections}
      promptSuffix={STATS_ONLY_RULE}
    />
  );
}
