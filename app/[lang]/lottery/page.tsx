import { redirect } from "next/navigation";
import { localizePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/server";

export default async function LotteryRootPage({ params }: { params: Promise<{ lang: string }> }) {
  const locale = await resolveLocale(params);
  redirect(localizePath(locale, "/lotteries"));
}
