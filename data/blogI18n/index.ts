/**
 * Registry of translated blog post metadata, one file per post (SERVER ONLY: holds every
 * language). Read through lib/i18n/blog.ts localizeBlogPost.
 */
import type { BlogTranslations } from "@/lib/i18n/blogTypes";
import { importanceOfResponsibleLotteryInformationSharing } from "./importance-of-responsible-lottery-information-sharing";
import { whyGovernmentLotteryTicketsFollowStandardisedPrinting } from "./why-government-lottery-tickets-follow-standardised-printing";
import { howHistoricalKeralaLotteryRecordsArePreserved } from "./how-historical-kerala-lottery-records-are-preserved";
import { howKeralaLotteryDrawDatesAreDecided } from "./how-kerala-lottery-draw-dates-are-decided";
import { howDigitalPlatformsHelpAccessLotteryInformation } from "./how-digital-platforms-help-access-lottery-information";
import { responsibleOnlineLotteryInformationSharing } from "./responsible-online-lottery-information-sharing";
import { whyKeralaLotteryBumperDrawsAttractAttention } from "./why-kerala-lottery-bumper-draws-attract-attention";
import { keralaLotteryTaxDeductionOnWinnings } from "./kerala-lottery-tax-deduction-on-winnings";
import { minimumAgeToBuyKeralaLotteryTicket } from "./minimum-age-to-buy-kerala-lottery-ticket";
import { keralaLotterySocialImpactKarunyaBenevolentFund } from "./kerala-lottery-social-impact-karunya-benevolent-fund";
import { keralaLotteryAgentCommissionOnWinningTickets } from "./kerala-lottery-agent-commission-on-winning-tickets";
import { howToFindFakeKeralaLotteryTickets } from "./how-to-find-fake-kerala-lottery-tickets";
import { documentsRequiredToClaimKeralaLotteryPrize } from "./documents-required-to-claim-kerala-lottery-prize";
import { surrenderKeralaLotteryWinningTicketThroughBank } from "./surrender-kerala-lottery-winning-ticket-through-bank";
import { whyOnlineKeralaLotteryTicketSalesAreIllegal } from "./why-online-kerala-lottery-ticket-sales-are-illegal";
import { whatHappensIfYouLoseKeralaLotteryTicket } from "./what-happens-if-you-lose-kerala-lottery-ticket";
import { poojaBumperLottery2026 } from "./pooja-bumper-lottery-2026";
import { howToClaimKeralaLotteryPrize } from "./how-to-claim-kerala-lottery-prize";

export const BLOG_TRANSLATIONS: Record<string, BlogTranslations> = {
  "importance-of-responsible-lottery-information-sharing": importanceOfResponsibleLotteryInformationSharing,
  "why-government-lottery-tickets-follow-standardised-printing": whyGovernmentLotteryTicketsFollowStandardisedPrinting,
  "how-historical-kerala-lottery-records-are-preserved": howHistoricalKeralaLotteryRecordsArePreserved,
  "how-kerala-lottery-draw-dates-are-decided": howKeralaLotteryDrawDatesAreDecided,
  "how-digital-platforms-help-access-lottery-information": howDigitalPlatformsHelpAccessLotteryInformation,
  "responsible-online-lottery-information-sharing": responsibleOnlineLotteryInformationSharing,
  "why-kerala-lottery-bumper-draws-attract-attention": whyKeralaLotteryBumperDrawsAttractAttention,
  "kerala-lottery-tax-deduction-on-winnings": keralaLotteryTaxDeductionOnWinnings,
  "minimum-age-to-buy-kerala-lottery-ticket": minimumAgeToBuyKeralaLotteryTicket,
  "kerala-lottery-social-impact-karunya-benevolent-fund": keralaLotterySocialImpactKarunyaBenevolentFund,
  "kerala-lottery-agent-commission-on-winning-tickets": keralaLotteryAgentCommissionOnWinningTickets,
  "how-to-find-fake-kerala-lottery-tickets": howToFindFakeKeralaLotteryTickets,
  "documents-required-to-claim-kerala-lottery-prize": documentsRequiredToClaimKeralaLotteryPrize,
  "surrender-kerala-lottery-winning-ticket-through-bank": surrenderKeralaLotteryWinningTicketThroughBank,
  "why-online-kerala-lottery-ticket-sales-are-illegal": whyOnlineKeralaLotteryTicketSalesAreIllegal,
  "what-happens-if-you-lose-kerala-lottery-ticket": whatHappensIfYouLoseKeralaLotteryTicket,
  "pooja-bumper-lottery-2026": poojaBumperLottery2026,
  "how-to-claim-kerala-lottery-prize": howToClaimKeralaLotteryPrize,
};
