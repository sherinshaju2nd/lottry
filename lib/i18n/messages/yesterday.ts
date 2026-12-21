import { defineMessages } from "../define";

/** /kerala-lottery-result-yesterday. Prize tiers, "and", "result", "{count} numbers" come from common. */
export const yesterday = defineMessages({
  en: {
    metaTitle: "Kerala Lottery Result Yesterday {date}",
    metaDescription:
      "Kerala lottery result yesterday ({date}): {draw}{winner}. Full winners list from 1st to 9th prize, consolation prize and result PDF.",
    metaDescriptionWinner: " 1st prize {amount} won by {ticket}",
    metaDescriptionNoDraw:
      "Kerala lottery result yesterday ({date}): full winners list from 1st to 9th prize, consolation prize and result PDF.",
    pageName: "Kerala Lottery Result Yesterday",
    homeCrumb: "Kerala Lottery Result Today",
    breadcrumbLabel: "Breadcrumb",
    h1: "Kerala Lottery Result Yesterday ({date})",
    latestDraw: "Latest draw: {date}",
    firstPrizeAmount: "1st prize ({amount})",
    soldAt: "Sold at",
    introYesterday: "Yesterday's ({date}) Kerala lottery was {draws}.",
    introNoDraw:
      "There was no Kerala lottery draw yesterday ({yesterday}). The latest result is {draw} from {date}.",
    introWinner: "The 1st prize of {amount} went to ticket {ticket}.",
    verifyNote: "Always confirm a win against the official Kerala Government Gazette before claiming.",
    notAvailable: "The previous result is not available right now. See {link}.",
    todayResultLink: "today's Kerala lottery result",
    resultPageLink: "{draw} result page with PDF",
    checkTicket: "Check your ticket number",
    winnersHeading: "{draw} result {date}: full winners list",
    prizeListPending: "The rest of the prize list has not been published yet.",
    todayHeading: "Kerala lottery result today",
    todayText: "Today's draw is live from 3 PM (bumper draws from 2 PM).",
    todayLink: "Kerala lottery result today live",
    tomorrowLink: "Kerala lottery result tomorrow",
    previousHeading: "Previous Kerala lottery results",
    chartLink: "Kerala lottery result chart",
    /** Screen-reader suffix of a previous-result link (lowercase in English). */
    resultSr: "result",
  },
});
