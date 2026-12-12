import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ALL_LOTTERIES, getLotteryUrl } from "@/lib/supabase";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/server";

// Legacy /lottery/{code} URLs: proxy.ts 308-redirects them, so this only names the canonical target.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; code: string }>;
}): Promise<Metadata> {
  const { lang, code: rawCode } = await params;
  const locale = await resolveLocale({ lang });
  const code = rawCode.toUpperCase();
  const lotteryName = ALL_LOTTERIES.find((l) => l.code === code)?.name ?? code;

  return buildPageMetadata({
    locale,
    path: getLotteryUrl(code),
    title: `${lotteryName} Results & Info | Kerala State Lottery Result Today`,
    description: `Check the latest kl lottery results, previous draw records, and draw schedule for the ${lotteryName} lottery. Fast live kerala jackpot result updates.`,
    robots: { index: false, follow: true },
  });
}

export default function LotteryCodeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
