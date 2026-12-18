import { defineMessages } from "../define";

/**
 * /chart, /chart/{year}, /chart/{year}/{month}. {period} is a year ("2026") or a month
 * ("December 2026", localized by formatIsoDate). District keys are `district` + the English
 * district name from lib/chartData.
 */
export const chart = defineMessages({
  en: {
    metaTitleYear: "Kerala Lottery Result Chart {year}: Month-Wise 1st Prize Winners",
    metaDescriptionYear:
      "Kerala lottery result chart {year}: month-wise table of every draw with date, draw code, 1st prize ticket and place. Old results and winners by district.",
    metaTitleMonth: "Kerala Lottery Result Chart {month}: All 1st Prize Winners",
    metaDescriptionMonth:
      "Kerala lottery result chart for {month}: {count} draws with date, lottery, draw code, 1st prize ticket and place, plus winners by district.",
    chartName: "Kerala Lottery Result Chart",
    h1: "Kerala Lottery Result Chart {period}",
    homeCrumb: "Kerala Lottery Result Today",
    chartCrumb: "Result Chart",
    breadcrumbLabel: "Breadcrumb",
    datasetDescription:
      "Month-wise Kerala lottery result chart for {period}: every draw with its date, lottery name, draw code, 1st prize winning ticket and selling place.",
    keywordChart: "Kerala lottery result chart",
    keywordOldResults: "Kerala lottery old results",
    keywordWinners: "Kerala lottery 1st prize winners",
    placeKerala: "Kerala, India",
    yearIntro:
      "{count} Kerala lottery draws have been published for {year} so far, month by month below (newest first). The latest is {draw}{winner}. Each row shows the date, day, lottery and draw code, the 1st prize ticket and the selling place; open a draw for the full winners list.",
    yearIntroWinner: ", whose 1st prize went to ticket {ticket}",
    yearIntroEmpty: "No Kerala lottery result for {year} has been published yet. Older results are listed by year below.",
    monthHeading: "Kerala lottery result chart {month}",
    tableCaption: "Kerala lottery results {period} (newest first)",
    earlierMonths: "Earlier months of {year}",
    monthIntroOne: "{count} Kerala lottery draw was held in {month}, from {from} to {to}.",
    monthIntroMany: "{count} Kerala lottery draws were held in {month}, from {from} to {to}.",
    monthIntroLatest:
      "The latest was {draw}{winner}. The table lists every draw with its 1st prize ticket; open a draw for the full winners list.",
    monthIntroWinner: ", won by ticket {ticket}",
    monthIntroEmpty:
      "No Kerala lottery result has been published for {month} yet. See today's result or the previous months below.",
    noResults: "No Kerala lottery results have been published for this period yet.",
    colDate: "Date",
    colDay: "Day",
    colLottery: "Lottery & draw code",
    colTicket: "1st prize ticket",
    colPlace: "Place",
    notPublished: "Not published",
    districtHeading: "1st prize winners by district – {period}",
    districtNone: "The selling place of the 1st prize ticket is not listed for the draws in this period.",
    districtNote:
      "Counted from the place of the selling agent printed with each 1st prize result. Draws without a listed place are not counted.",
    colDistrict: "District",
    colWinners: "1st prize winners",
    districtThiruvananthapuram: "Thiruvananthapuram",
    districtKollam: "Kollam",
    districtPathanamthitta: "Pathanamthitta",
    districtAlappuzha: "Alappuzha",
    districtKottayam: "Kottayam",
    districtIdukki: "Idukki",
    districtErnakulam: "Ernakulam",
    districtThrissur: "Thrissur",
    districtPalakkad: "Palakkad",
    districtMalappuram: "Malappuram",
    districtKozhikode: "Kozhikode",
    districtWayanad: "Wayanad",
    districtKannur: "Kannur",
    districtKasaragod: "Kasaragod",
    csvLink: "Download {month} chart (CSV)",
    yearNavLabel: "Result chart by year",
    oldResultsHeading: "Kerala lottery old results by year",
    monthNavLabel: "Result chart by month",
    otherMonths: "Other months",
    allMonthsOf: "All months of {year}",
    moreHeading: "Latest Kerala lottery results",
    moreToday: "Kerala lottery result today (live)",
    moreYesterday: "Kerala lottery result yesterday",
    moreChart: "Kerala lottery result chart (this year)",
    moreCheck: "Check your ticket number",
    disclaimer:
      "This chart is a record of past results only. Lottery draws are random, so past winning numbers say nothing about future draws. Always confirm a win against the official Kerala Government Gazette before claiming.",
  },
});
