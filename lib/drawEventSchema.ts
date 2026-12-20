/**
 * Shared schema.org pieces for the Kerala lottery draw Event JSON-LD (homepage LiveBlogPosting,
 * lottery pages and draw-date pages). The draw is held at Gorky Bhavan by the Directorate,
 * which both organizes and conducts it (Google's Event rich result asks for performer and offers).
 */

const DIRECTORATE = {
  "@type": "Organization",
  name: "Directorate of Kerala State Lotteries",
  url: "https://statelottery.kerala.gov.in",
} as const;

export const DRAW_EVENT_LOCATION = {
  "@type": "Place",
  name: "Gorky Bhavan",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Bakery Junction",
    addressLocality: "Thiruvananthapuram",
    addressRegion: "Kerala",
    postalCode: "695014",
    addressCountry: "IN",
  },
} as const;

export const DRAW_EVENT_ORGANIZER = DIRECTORATE;
export const DRAW_EVENT_PERFORMER = DIRECTORATE;

/** "₹50" / "Rs. 50" → "50"; "" when the price has no number. */
export const toNumericPrice = (price?: string | null): string =>
  (price ?? "").replace(/[^0-9.]/g, "");

/** Ticket Offer for the draw Event, or null when the price is unknown. */
export const buildDrawTicketOffer = (
  price: string | null | undefined,
  url: string,
  validFrom?: string,
): Record<string, string> | null => {
  const numeric = toNumericPrice(price);
  if (!numeric) return null;
  return {
    "@type": "Offer",
    price: numeric,
    priceCurrency: "INR",
    availability: "https://schema.org/InStoreOnly",
    url,
    ...(validFrom && { validFrom }),
  };
};
