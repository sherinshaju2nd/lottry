"use client";

import React, { useMemo } from "react";

import { useLocale, useT } from "@/lib/i18n/client";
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
  /** @deprecated The page locale is used; kept so existing callers still compile. */
  lang?: string;
  /** Human label of the selected time window, e.g. "last 90 draws". */
  horizonLabel: string;
  drawsCount: number;
  numberStats: AnalyticsNumberStats;
  districtStats: AnalyticsDistrictStats;
  onShowTab: (tab: AnalyticsTab) => void;
}

type AiT = ReturnType<typeof useT<"ai">>;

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

/** English context for the AI only (never shown). */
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

const buildQueries = ({ drawsCount, numberStats, districtStats }: Props, t: AiT, isEnglish: boolean): QuickAskQuery[] => {
  const { hot4, hot2, cold2, singleDigitMap, totalPrizesCounted } = numberStats;
  const digits = digitEntries(singleDigitMap).sort((a, b) => b.count - a.count);
  const digitTotal = digits.reduce((sum, { count }) => sum + count, 0);
  const times = (count: number) => t(count === 1 ? "timesOne" : "timesMany", { count });
  const pairList = (entries: CountEntry[]) => `- ${entries.slice(0, 5).map(([n, c]) => `**${n}** (${c})`).join(", ")}`;

  return [
    {
      id: "hot4",
      emoji: "🔥",
      label: t("qHot4"),
      prompt: "",
      instant: () =>
        [
          t("hot4Intro", { count: drawsCount }),
          ...hot4.slice(0, 5).map(([n, c]) => `- **${n}** → ${times(c)}`),
          t("prizeNumbersCounted", { count: totalPrizesCounted }),
        ].join("\n"),
    },
    {
      id: "pairs",
      emoji: "🔢",
      label: t("qPairs"),
      prompt: "",
      instant: () =>
        [`**${t("mostFrequent")}**`, pairList(hot2), `**${t("leastFrequent")}**`, pairList(cold2)].join("\n"),
    },
    {
      id: "last-digit",
      emoji: "📊",
      label: t("qLastDigit"),
      prompt: "",
      instant: () => {
        const [top] = digits;
        const bottom = digits.at(-1);
        return [
          t("lastDigitIntro", { count: digitTotal }),
          top ? `- ${t("most")}: **${top.digit}** → ${top.count} (${pct(top.count, digitTotal)})` : "",
          bottom ? `- ${t("least")}: **${bottom.digit}** → ${bottom.count} (${pct(bottom.count, digitTotal)})` : "",
          `- ${t("randomNote")}`,
        ]
          .filter(Boolean)
          .join("\n");
      },
    },
    {
      id: "districts",
      emoji: "📍",
      label: t("qDistricts"),
      prompt: "",
      instant: () => {
        const top = districtStats.ranked.filter((d) => d.count > 0).slice(0, 3);
        if (top.length === 0) return t("noDistrictData");
        return [
          t("districtIntro", { count: districtStats.totalJackpotDraws }),
          ...top.map((d, i) => `${i + 1}. **${d.name}** → ${d.count} (${pct(d.count, districtStats.totalJackpotDraws)})`),
          t("districtNote"),
        ].join("\n");
      },
    },
    {
      id: "summary",
      emoji: "📝",
      label: t("qSummary"),
      prompt: "Summarize these statistics in 3 short lines.",
    },
    {
      id: "random",
      emoji: "📈",
      label: t("qUnusual"),
      prompt:
        "Looking at the last-digit counts and endings, is anything unusually frequent, or is it within normal random variation? Explain simply.",
    },
    {
      id: "odds",
      emoji: "🎲",
      label: t("qOdds"),
      prompt:
        "Do these past frequencies change my chances of winning the next draw? Explain honestly with the odds of matching a 4-digit ending.",
    },
    {
      id: "translate",
      emoji: "🗣️",
      label: t("qTranslate"),
      // English pages offer Malayalam; every other language offers English.
      prompt: `Explain the key points of these statistics in simple ${isEnglish ? "Malayalam" : "English"}.`,
      answerIn: isEnglish ? "Malayalam" : "English",
    },
  ];
};

/** Default questions + section navigator for the /analytics statistics page. */
export default function AnalyticsAiQuickAsk(props: Props) {
  const { onShowTab } = props;
  const t = useT("ai");
  const isEnglish = useLocale() === "en";
  const context = useMemo(() => buildContext(props), [props]);
  const queries = useMemo(() => buildQueries(props, t, isEnglish), [props, t, isEnglish]);

  const sections = useMemo<QuickAskSection[]>(() => {
    const onTrends = () => onShowTab("hot-picks");
    return [
      { id: ANALYTICS_SECTION_IDS.explorer, emoji: "🔍", label: t("secExplorer"), beforeJump: onTrends },
      { id: ANALYTICS_SECTION_IDS.hot4, emoji: "🔥", label: t("secHot4"), beforeJump: onTrends },
      { id: ANALYTICS_SECTION_IDS.pairs, emoji: "🔢", label: t("secPairs"), beforeJump: onTrends },
      { id: ANALYTICS_SECTION_IDS.lastDigit, emoji: "📊", label: t("secLastDigit"), beforeJump: onTrends },
      { id: ANALYTICS_SECTION_IDS.districts, emoji: "📍", label: t("secDistricts"), beforeJump: () => onShowTab("lucky-locations") },
    ];
  }, [onShowTab, t]);

  return (
    <AiQuickAskPanel
      id="analytics-quick-ask"
      title={t("statsTitle")}
      subtitle={t("statsSubtitle")}
      context={context}
      queries={queries}
      sections={sections}
      promptSuffix={STATS_ONLY_RULE}
    />
  );
}
