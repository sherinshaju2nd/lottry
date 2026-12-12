import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ALL_LOTTERIES, getLotteryUrl } from "@/lib/supabase";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/server";

// Legacy /lottery/{code}/{date} URLs: proxy.ts 308-redirects them, so this only names the canonical target.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; code: string; date: string }>;
}): Promise<Metadata> {
  const { lang, code: rawCode, date } = await params;
  const locale = await resolveLocale({ lang });
  const code = rawCode.toUpperCase();
  const lotteryName = ALL_LOTTERIES.find((l) => l.code === code)?.name ?? code;

  return buildPageMetadata({
    locale,
    path: getLotteryUrl(code, date),
    title: `${lotteryName} Result on ${date} | Kerala State Lottery Result Today`,
    description: `Check kerala lottery result today result live! winning numbers for the ${lotteryName} draw on ${date}. Check the 1st prize kerala jackpot result, 2nd prize, and full kl lottery results list fast and easy.`,
    robots: { index: false, follow: true },
  });
}

export default function LotteryDateLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
