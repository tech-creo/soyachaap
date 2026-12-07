// ─────────────────────────────────────────────────────────────
//  Edit these before going live.
// ─────────────────────────────────────────────────────────────

/**
 * Every click on the page leads here.
 * This is the restaurant's own ordering site (thesoyachaapco.in/onlineorder redirects here).
 * NOTE (Dec 2026): it currently shows a blank template. Make sure it is live before launch,
 * or temporarily point this at ZOMATO_URL / SWIGGY_URL below.
 */
export const ORDER_URL = "https://order.thesoyachaapco.com";

/**
 * WhatsApp: country code + number, digits only (no +, spaces or dashes).
 * e.g. "919876543210" for +91 98765 43210
 */
// Restaurant phone listed on Zomato. Confirm it is on WhatsApp.
export const WHATSAPP_NUMBER = "918296509493";
/** Pre-filled message when the chat opens */
export const WHATSAPP_MESSAGE = "Hi! I'd like to place an order with The Soya Chaap Co.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/** Open the order site in a new tab? Same tab converts better on mobile. */
export const OPEN_IN_NEW_TAB = false;

/**
 * Why order direct. Shown right above the order button.
 * Split points with " · ". Confirm these with the restaurant before going live.
 */
export const ORDER_BENEFITS = ["Free delivery above ₹699", "No app markup"];

/** One line of proof, shown under/next to the order button.
 *  If they have a strong rating, swap in e.g. "4.6★ on Google · 1,200+ reviews". */
export const PROOF = "Estd 2021 · 5 years in Arekere";

export const BRAND = {
  name: "The Soya Chaap Co.",
  location: "Arekere · Bannerghatta Road",
  city: "Bengaluru",
};

// ─────────────────────────────────────────────────────────────
//  Footer: contact, location, socials (from Zomato, Swiggy and their website)
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
  phoneDisplay: "+91 82965 09493",
  phoneHref: "tel:+918296509493",
  /** Leave "" to hide (none listed publicly) */
  email: "",
  address: ["No. 1, Raghavendra Layout", "Kothanur Main Road, Arakere", "Opp. Aaradhana School, Bannerghatta Road", "Bengaluru 560076"],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Soya+Chaap+Co.+Raghavendra+Layout+Arakere+Bannerghatta+Road+Bengaluru",
  hours: ["Open all 7 days", "12 Noon to 11 PM"],
  extras: ["Garden seating", "Vegan & Jain options", "Parking available"],
};

/** Leave a link as "" to hide it. */
export const SOCIAL = {
  instagram: "https://www.instagram.com/_thesoyachaapco/",
  facebook: "https://www.facebook.com/theSoyaChaapCo/",
  youtube: "",
  zomato: "https://www.zomato.com/bangalore/the-soya-chaap-co-bannerghatta-road-bangalore",
  swiggy: "https://www.swiggy.com/menu/465982",
};
export const ZOMATO_URL = SOCIAL.zomato;
export const SWIGGY_URL = SOCIAL.swiggy;

// ─────────────────────────────────────────────────────────────
//  Reviews: paste REAL reviews only (copy from Google / Zomato).
//  The section shows these cards plus a button to the Google reviews page.
// ─────────────────────────────────────────────────────────────

/** Rating sticker next to the headline. 5000+ = Google + Zomato + Swiggy ratings combined. */
export const HERO_RATING = { rating: "4.3", count: "5000+" };

/** Public ratings (checked Dec 2026). Update now and then. */
export const RATINGS = [
  { platform: "Google", rating: "4.3", count: "500+ reviews" },
  { platform: "Zomato", rating: "4.3", count: "3,700+ ratings" },
  { platform: "Swiggy", rating: "4.1", count: "1,600+ ratings" },
];
/** Link to the Google reviews page (Maps → Reviews → Share) */
export const GOOGLE_REVIEWS_URL = CONTACT.mapsUrl;

export type Review = { name: string; text: string; source: string; stars?: number; dish?: string };

/** Real guest reviews, short excerpts. Source noted on each card. */
export const REVIEWS: Review[] = [
  {
    name: "Swathi Patel",
    text: "A fantastic pure veg spot in South Bangalore, this place is an absolute winner.",
    source: "District",
    stars: 5,
  },
  {
    name: "Roshan Joshi",
    text: "The chaap was definitely one of my favourites.",
    source: "Zomato",
    stars: 5,
    dish: "Tandoori Soya Chaap · Afghani Chaap",
  },
  {
    name: "Karthick Chandrasekar",
    text: "The owners personally called and asked for my preferences. Shows that they care.",
    source: "Guest review",
    dish: "Vegan Chaap",
  },
];

/** House favourites, from the restaurant's own website */
export const SIGNATURES = [
  "Banjara Chaap",
  "Afghani Soya Chaap Tikka",
  "Tandoori Malai Mushroom",
  "Dahi Ke Sholey",
  "Charcoal Chaap Biryani",
  "Vegan Soya Chaap",
  "Tandoori Kulcha Meal",
];
