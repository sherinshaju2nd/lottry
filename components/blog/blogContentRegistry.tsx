import type { ReactNode } from "react";
import type { BlogRenderContext } from "@/data/blogs";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";

/** Data an article body renders with, plus the page language (each body holds its own translations). */
export type BlogBodyContext = BlogRenderContext & { locale: Locale };
import AgentCommissionGuideContent from "./AgentCommissionGuideContent";
import BankSurrenderGuideContent from "./BankSurrenderGuideContent";
import ClaimDocumentsGuideContent from "./ClaimDocumentsGuideContent";
import ClaimPrizeGuideContent from "./ClaimPrizeGuideContent";
import FakeTicketGuideContent from "./FakeTicketGuideContent";
import LostTicketGuideContent from "./LostTicketGuideContent";
import LotteryTaxGuideContent from "./LotteryTaxGuideContent";
import MinimumAgeGuideContent from "./MinimumAgeGuideContent";
import OnlineSalesIllegalGuideContent from "./OnlineSalesIllegalGuideContent";
import PoojaBumper2026GuideContent from "./PoojaBumper2026GuideContent";
import SocialImpactGuideContent from "./SocialImpactGuideContent";
import DrawScheduleGuideContent from "./DrawScheduleGuideContent";
import DigitalPlatformsGuideContent from "./DigitalPlatformsGuideContent";
import ResponsibleSharingGuideContent from "./ResponsibleSharingGuideContent";
import BumperDrawsGuideContent from "./BumperDrawsGuideContent";
import HistoricalRecordsGuideContent from "./HistoricalRecordsGuideContent";
import TicketPrintingGuideContent from "./TicketPrintingGuideContent";
import InformationSharingGuideContent from "./InformationSharingGuideContent";

/** Maps a blog slug (from data/blogs.ts) to its article body. */
const BLOG_CONTENT: Record<string, (ctx: BlogBodyContext) => ReactNode> = {
  "importance-of-responsible-lottery-information-sharing": ({ locale }) => <InformationSharingGuideContent locale={locale} />,
  "why-government-lottery-tickets-follow-standardised-printing": ({ locale }) => <TicketPrintingGuideContent locale={locale} />,
  "how-historical-kerala-lottery-records-are-preserved": ({ locale }) => <HistoricalRecordsGuideContent locale={locale} />,
  "how-kerala-lottery-draw-dates-are-decided": ({ locale }) => <DrawScheduleGuideContent locale={locale} />,
  "how-digital-platforms-help-access-lottery-information": ({ locale }) => <DigitalPlatformsGuideContent locale={locale} />,
  "responsible-online-lottery-information-sharing": ({ locale }) => <ResponsibleSharingGuideContent locale={locale} />,
  "why-kerala-lottery-bumper-draws-attract-attention": ({ locale }) => <BumperDrawsGuideContent locale={locale} />,
  "kerala-lottery-agent-commission-on-winning-tickets": ({ locale }) => <AgentCommissionGuideContent locale={locale} />,
  "kerala-lottery-social-impact-karunya-benevolent-fund": ({ locale }) => <SocialImpactGuideContent locale={locale} />,
  "minimum-age-to-buy-kerala-lottery-ticket": ({ locale }) => <MinimumAgeGuideContent locale={locale} />,
  "kerala-lottery-tax-deduction-on-winnings": ({ locale }) => <LotteryTaxGuideContent locale={locale} />,
  "how-to-claim-kerala-lottery-prize": ({ locale }) => <ClaimPrizeGuideContent locale={locale} />,
  "pooja-bumper-lottery-2026": ({ draw, locale }) => <PoojaBumper2026GuideContent draw={draw} locale={locale} />,
  "what-happens-if-you-lose-kerala-lottery-ticket": ({ locale }) => <LostTicketGuideContent locale={locale} />,
  "how-to-find-fake-kerala-lottery-tickets": ({ recentDraws, locale }) => <FakeTicketGuideContent recentDraws={recentDraws} locale={locale} />,
  "documents-required-to-claim-kerala-lottery-prize": ({ recentDraws, locale }) => (
    <ClaimDocumentsGuideContent recentDraws={recentDraws} locale={locale} />
  ),
  "surrender-kerala-lottery-winning-ticket-through-bank": ({ recentDraws, locale }) => (
    <BankSurrenderGuideContent recentDraws={recentDraws} locale={locale} />
  ),
  "why-online-kerala-lottery-ticket-sales-are-illegal": ({ recentDraws, locale }) => (
    <OnlineSalesIllegalGuideContent recentDraws={recentDraws} locale={locale} />
  ),
};

/** Article body in the page language. Render it on the server and pass it to the client layout. */
export const renderBlogContent = (
  slug: string,
  ctx: BlogBodyContext = { draw: null, recentDraws: [], locale: DEFAULT_LOCALE },
): ReactNode => {
  const render = BLOG_CONTENT[slug];
  if (!render) {
    console.error(`[blog] No article body registered for slug "${slug}"`);
    return null;
  }
  return render(ctx);
};
