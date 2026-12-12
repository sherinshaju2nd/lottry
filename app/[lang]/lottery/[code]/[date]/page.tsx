import { redirect } from "next/navigation";
import { getLotteryUrl } from "@/lib/supabase";
import { localizePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/server";

interface PageProps {
  params: Promise<{ lang: string; code: string; date: string }>;
}

export default async function LegacyLotteryDateRedirect({ params }: PageProps) {
  const { lang, code, date } = await params;
  const locale = await resolveLocale({ lang });
  redirect(localizePath(locale, getLotteryUrl(code, date)));
}
