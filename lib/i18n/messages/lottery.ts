import { defineMessages } from "../define";

/**
 * Lottery hub pages (/karunya, /thiruvonam-bumper …): metadata, JSON-LD and the
 * LotteryDetailsClient UI. Prize tiers, dates and lottery names come from common / format /
 * lotteryNames; the long editorial copy comes from lib/i18n/editorial.ts.
 */
export const lottery = defineMessages({
  en: {
    // Metadata (server)
    metaTitle: "{name} Lottery Result Today {drawCode} ({date})",
    metaTitleFirstPrize: "{title}: 1st Prize {ticket}",
    metaTitleNoDate: "{name} Lottery Result Today ({code}) - Official Draw",
    metaTitleUpcoming: "{name} {code} Result: Draw {date}, 1st Prize {jackpot}, Ticket {price}",
    metaDescription:
      "{name} ({nameMl}) lottery result today {drawCode} ({date}): 1st prize {jackpot}, ticket {price}. Winning numbers, previous results and Result PDF. {schedule} at Gorky Bhavan.",
    metaDescriptionNoDate:
      "{name} ({nameMl}) lottery result today: 1st prize {jackpot}, ticket {price}. Winning numbers, previous results and Result PDF. {schedule} at Gorky Bhavan.",
    metaDescriptionUpcoming:
      "{name} {code} ({nameMl}) draw on {date} at {time}: 1st prize {jackpot}, ticket price {price}. Prize structure, previous winners and the live result here on draw day.",
    scheduleWeekly: "Drawn every {day} at {time}",
    scheduleBumper: "Draw at {time}",
    scheduleBumperOn: "Draw on {date} at {time}",
    notFoundTitle: "Lottery Not Found - Kerala Lottery Results Today",
    notFoundDescription: "The requested lottery category could not be found.",
    ogImageAlt: "{name} ({code}) Lottery Result Today - Kerala State Lotteries",
    // JSON-LD (server)
    breadcrumbLottery: "{name} Lottery Result",
    schemaName: "{name} ({code}) Lottery Results Archive",
    schemaDescriptionWeekly:
      "Independent results archive for the Kerala State {name} ({nameMl}) weekly lottery, drawn every {day} at {time}. First prize {jackpot}; ticket price {price}.",
    schemaDescriptionBumper:
      "Independent results archive for the Kerala State {name} ({nameMl}) bumper lottery, drawn on its announced date at {time}. First prize {jackpot}; ticket price {price}.",
    // Page header
    breadcrumbLabel: "Breadcrumb",
    resultTodaySuffix: "Lottery Result Today",
    h1Fallback: "{name} Lottery Result Today: {date} {nameMl} ({code})",
    codeChip: "Code: {code}",
    drawDayChip: "Draw Day: {day}",
    confirmedDrawChip: "Confirmed Draw: {date}",
    drawDay: "Draw Day",
    venue: "Venue",
    venueShort: "Gorky Bhavan, TVM",
    logoAlt: "{name} Lottery Official Logo ({day}) - Kerala State Lottery Results Today",
    bumperDay: "Bumper ({when})",
    viewToggleLabel: "Results view",
    tableView: "Table View",
    gridView: "Grid View",
    // Upcoming draw banner
    drawsToday: "DRAWS TODAY",
    drawAnnounced: "DRAW ANNOUNCED: {date}",
    governmentBumper: "GOVERNMENT BUMPER",
    daysToDrawOne: "1 Day to Draw",
    daysToDrawMany: "{count} Days to Draw",
    nextScheduledDraw: "Next Scheduled Draw: {date}",
    viewDrawDetails: "View Draw Details →",
    nextDrawCaption: "Next Draw",
    nextDrawTitle: "{name} {code} on {date}, 3:00 PM",
    nextDrawLink: "Countdown & Prize Structure ({date}) →",
    // Latest draw banner
    latestDraw: "LATEST DRAW",
    lastEdition: "LAST EDITION",
    drawNumberChip: "Draw No. {code}",
    pastWinnersHeading: "{name} Winners: First Prize Every Year",
    pastWinnersIntro: "First-prize ticket and winning district for every {name} draw since {year}. Always confirm a result in the official Kerala Government Gazette.",
    colDrawNo: "Draw No.",
    colDrawDate: "Draw Date",
    colFirstTicket: "1st Prize Ticket",
    colDistrict: "District",
    eventName: "{name} {code} Draw",
    official: "OFFICIAL",
    pending: "Pending",
    pendingUpper: "PENDING",
    kerala: "Kerala",
    notAvailable: "N/A",
    // Results list
    searchPlaceholder: "Search draw date (YYYY-MM-DD), code (e.g. BT-72), or winning ticket...",
    searchLabel: "Search draw results",
    showingResults: "Showing {count} draw results",
    noResultsTitle: "No Draw Results Found",
    noResultsQuery: "No results matched your search query \"{query}\".",
    noResultsIndexed: "No historical draws are currently indexed for this lottery.",
    drawCodeAndName: "Draw Code & Name",
    firstPrizeTicket: "1st Prize Ticket",
    action: "Action",
    firstPrizeWinningTicket: "1st Prize Winning Ticket",
    viewFullBreakdown: "View Full Breakdown →",
    rowsPerPage: "Rows per page:",
    displayedRows: "{from}–{to} of {count}",
    pageFirst: "Go to first page",
    pageLast: "Go to last page",
    pageNext: "Go to next page",
    pagePrevious: "Go to previous page",
    // Editorial card
    stateResultsParagraph:
      "The {link} are officially announced after each scheduled lottery draw conducted by the Kerala State Lotteries Department. The results contain the winning numbers and relevant prize information for each lottery.",
    stateResultsLink: "Kerala State Lotteries Results",
    prizeCategory: "Prize Category",
    prizeAmount: "Prize Amount",
    activeSeries: "Active Series Combinations:",
    nextBumperResults: "{name} results and updates",
    nextBumperFallback: "Next bumper",
    bumperCalendar: "Full Kerala bumper calendar",
    faqHeading: "Frequently Asked Questions ({name} Results)",
    faqIntro: "Common questions answered regarding {name} ({code}) draws, prize claim policies, and winning number verification:",
    // Draw index and cross links
    indexLabel: "{name} Draw Results Index",
    indexHeading: "All {name} Historical Draw Results Index",
    indexIntro: "Browse all indexed {name} ({code}) draw dates and verify 1st prize winning ticket numbers:",
    indexFirst: "1st: {ticket}",
    otherLabel: "Other Kerala State Lotteries",
    otherHeading: "Other Kerala State Weekly & Bumper Lotteries",
    otherIntro: "Explore other official weekly lotteries and bumper seasonal jackpot draws:",
    bumperLotteries: "Bumper Lotteries:",
    // Labels written in Title Case on the English page (common has sentence case)
    drawTimeLabel: "Draw Time",
    ticketPriceLabel: "Ticket Price",
    viewFullResult: "View Full Result",
    drawDateHeader: "Draw Date",
    viewResults: "View Results",
  },
});
