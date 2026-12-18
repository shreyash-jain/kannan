export const site = {
  name: "Kanaan Guest Farm",
  shortName: "Kanaan",
  tagline:
    "A family-run guest farm in the beautiful heart of Hazyview, 30–45 minutes from Kruger's Phabeni gate.",
  description:
    "Family-managed accommodation and a wedding and gatherings venue in the beautiful heart of Hazyview, Mpumalanga. Self-catering lodge rooms, twin rooms, backpacker beds and peaceful campsites under forty-year-old mango trees, with the world-famous Kruger National Park just 48 minutes from Kruger Mpumalanga International Airport. Genuine South African hospitality, from R250 per person sharing.",
  url: "https://kanaanguestfarm.com",
  locale: "en_ZA",
  region: "Mpumalanga, South Africa",
  address: {
    street: "R40",
    city: "Hazyview",
    region: "Mpumalanga",
    postalCode: "1242",
    country: "South Africa",
    countryCode: "ZA",
  },
  // Approximate Hazyview coordinates — refine with exact farm GPS when Anneli confirms.
  geo: { lat: -25.0461, lng: 31.1264 },
  // Anneli's Google listing for the lift service, and the pin the map on
  // /transfers drops. It was filed under "Simba Transfers" and was renamed to
  // "Kanaan Transfers" in November 2026 — same listing, same Google place id,
  // new name on the front of it.
  //
  // Held as the canonical maps.google.com address rather than the
  // maps.app.goo.gl short link Anneli sends out. A shortener is one more hop
  // and it is a hop that can be taken away: Reliance in India answers DNS for
  // goo.gl with an address nothing is listening on, so the link simply times
  // out for anyone on that network. These forms are the identical destination
  // with nothing standing in front of it.
  //
  // The cid is that same listing addressed by number, which is what the embed
  // takes. A name search can drift onto a neighbouring pin as listings change;
  // a cid cannot. Resolved and verified 2026-11-16.
  transfersListing: {
    url: "https://www.google.com/maps/place/Kanaan+Transfers/data=!4m2!3m1!1s0x642d35c34bbda477:0x12267c230699437c",
    cid: "1307869231674114940",
    // Read off the listing itself, so these are exact. Deliberately not merged
    // into `geo` above: that one stands for the farm as a place to sleep and
    // feeds the lodging schema, this one is where the lift service is pinned.
    lat: -25.0516866,
    lng: 31.1289384,
  },
  contact: {
    phonePrimary: "+27637943880",
    phonePrimaryDisplay: "+27 63 794 3880",
    phoneSecondary: "+27829302211",
    phoneSecondaryDisplay: "+27 82 930 2211",
    whatsapp: "+27637943880",
    whatsappDisplay: "+27 63 794 3880",
    // The number on the Meta business-verification form. It must appear on
    // the site verbatim so the reviewer can match it; the two above do not.
    whatsappVerification: "+27642116345",
    whatsappVerificationDisplay: "+27 64 211 6345",
    // Transfers and airport pick-ups. Same digits as the verification number
    // above — one handset, two jobs — but named for what it is used for, so
    // changing the lift number later does not touch the Meta line.
    whatsappRide: "+27642116345",
    whatsappRideDisplay: "+27 64 211 6345",
    email: "bookings@kanaanguestfarm.com",
  },
  // Legal operator. Rendered in the footer of every page so Meta's reviewer
  // can cross-check trading name, registered name, CIPC number and the
  // address on the Mbombela statement against the verification form.
  operator: {
    legalName: "Simba Ventures (Pty) Ltd",
    registrationNumber: "2024/504677/07",
    registeredAddress: "Glencairn 8/4 RE, White River, 1240, Mpumalanga, South Africa",
  },
  social: {
    instagram: "https://www.instagram.com/kanaan_guest_farm/",
    instagramHandle: "@kanaan_guest_farm",
    facebook: "https://www.facebook.com/p/Kanaan-Guest-Farm-61577922861160/",
    bookingDotCom: "",
  },
  policies: {
    checkIn: "14:00 – 22:00",
    checkOut: "05:00 – 10:00",
    quietHours: "After 23:00",
  },
  hosts: ["Anneli", "Matthew"],
  ownedSince: "August 2025",
  // Travel distances anchor trust — brief: "Numbers anchor trust"
  distances: {
    kmiaMinutes: 48, // Kruger Mpumalanga International Airport
    krugerGateMinutesMin: 30,
    krugerGateMinutesMax: 45,
  },
  // Owner confirmed 2026-05-11 (Anneli):
  //   - R250 per person SHARING per night (pps) — well below regional avg
  //   - Breakfast & dinner are SET MENUS, on request
  //   - No halaal option
  pricing: {
    // Anneli, 2026-10-03: a single-night surcharge. fromZAR stays the
    // longer-stay rate, so every "from R250" claim on the site is still true.
    fromZAR: 250, // 2+ nights, per person sharing per night (pps)
    singleNightZAR: 275, // one night only, pps
    // Marketing (Shreyash), 2026-09-11: "School groups prices from R180 per
    // learner". Read as per learner per night, consistent with fromZAR.
    schoolGroupFromZAR: 180,
    // Marketing, 2026-10-22: camping is priced per pitch, not per person —
    // R250 a night for two people, R180 for one. Pensioner and long-stay
    // discounts exist but have no published figure; say "ask us".
    campingTwoZAR: 250,
    campingSoloZAR: 180,
    currency: "ZAR",
    currencySymbol: "R",
    unit: "per person sharing, per night",
    unitShort: "pps/night",
    breakfastIncluded: false,
    positioningNote: "well below the regional average",
  },
  meals: {
    breakfast: {
      pricePerPersonZAR: 60,
      type: "continental",
      style: "Set menu",
      onRequest: true,
    },
    dinner: {
      onRequest: true,
      style: "Set menu — local Lowveld dishes and braai",
    },
    halaal: false,
  },
  // Kanaan Transfers — the lift service, booked on WhatsApp. Facts confirmed
  // against the published cab guide (/blog/cab-in-hazyview, 2026-10-20).
  transfers: {
    name: "Kanaan Transfers",
    fromZAR: 50, // shortest town trips; every fare is quoted before booking
    radiusKm: 50, // standard coverage around Hazyview
    seats: 4, // one vehicle, four passengers
    // Corrected 2026-11-17 against a live Google Maps route (Hazyview to
    // KMIA terminal: 53km, 46min, fastest route) — the old 62km figure had
    // no cited source. Still just outside the standard radius either way.
    kmiaKm: 53,
    cashFree: true, // card on file, charged after the trip
  },
  capacity: {
    // Anneli's room finder, 2026-12-09 (the farm map on /stay): the rooms
    // sleep 54, or 59 with rooms 1 and 5 at full stretch. Keep it equal to
    // roomTotals.pax in src/data/farmMap.ts.
    sleepingTotal: 54,
    backpackersBeds: 8,
    campsitePitches: 10,
    // Anneli, 2026-12-09: "Camping 20 pax, max 40 pax (in case of events)".
    // campingPeople is the event maximum, which is what the copy means by it
    // ("when the camping ground opens for a wedding ... up to N"). Was 80.
    campingPeople: 40,
    campingPeopleStandard: 20,
    wedding: {
      indoor: 60,
      withMarquee: 100,
      withCamping: 150,
    },
  },
  keywords: [
    "lodges near Kruger National Park",
    "accommodation near Kruger Mpumalanga airport",
    "Hazyview accommodation",
    "affordable Kruger lodges",
    "Kruger budget accommodation",
    "backpackers Lowveld",
    "Hazyview camping",
    "Lowveld wedding venues",
    "affordable wedding venues Mpumalanga",
    "Kruger wedding venue",
    "family-run guesthouse Mpumalanga",
  ],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/stay", label: "Stay" },
  { href: "/camping", label: "Camping" },
  { href: "/transfers", label: "Transfers" },
  { href: "/packages", label: "Packages" },
  { href: "/group-functions", label: "Group Functions" },
  { href: "/the-land", label: "The Land" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Journal & Guides" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * The header menu, condensed to six items with dropdowns.
 *
 * The flat `nav` above grew to eleven links and started overflowing the bar on
 * a 13" laptop — the trailing items simply vanished, and they were the ones
 * that earn bookings. Grouping keeps every page one hover away without making
 * the reader scan eleven things to find one.
 *
 * `nav` is deliberately left alone: the footer still lists every page, which
 * is what both a lost visitor and a crawler want.
 */
export type HeaderNavItem = {
  href: string;
  label: string;
  /** Renders the rooms panel rather than a plain list. */
  rooms?: boolean;
  children?: { href: string; label: string; blurb: string }[];
};

export const headerNav: HeaderNavItem[] = [
  {
    href: "/our-story",
    label: "Our Story",
    children: [
      {
        href: "/our-story",
        label: "Our Story",
        blurb: "Anneli and Matthew, and how the farm came to be ours.",
      },
      {
        href: "/the-land",
        label: "The Land",
        blurb: "Kruger, the Panorama Route and everything a day trip away.",
      },
      {
        href: "/gallery",
        label: "Gallery",
        blurb: "The whole farm, photographed exactly as it is.",
      },
    ],
  },
  { href: "/stay", label: "Stay", rooms: true },
  {
    href: "/packages",
    label: "Experiences",
    children: [
      {
        href: "/packages",
        label: "Packages",
        blurb: "Multi-day stays with the days already planned out.",
      },
      {
        href: "/group-functions",
        label: "Group Functions",
        blurb: "Schools, churches, teams and year-end celebrations.",
      },
    ],
  },
  { href: "/transfers", label: "Transfers" },
  { href: "/blog", label: "Journal & Guides" },
  { href: "/contact", label: "Contact" },
];

// Pre-filled WhatsApp messages per page — brief Section 8.
// Use whatsappLink(pageKey) to build the URL.
export const whatsappMessages = {
  home: "Hi Anneli and Matthew, I just visited your website and would love to know more about Kanaan.",
  stay: "Hi Anneli and Matthew, I'd love to enquire about a stay at Kanaan.",
  packages:
    "Hi Anneli and Matthew, I would like to enquire about a multi-day package at Kanaan.",
  groupFunctions:
    "Hi Anneli and Matthew, I would like to enquire about bringing a group to Kanaan.",
  camping: "Hi Anneli and Matthew, I'd love to enquire about camping at Kanaan.",
  ourStory: "Hi Anneli and Matthew, I just read your story — I'd love to know more about Kanaan.",
  theLand:
    "Hi Anneli and Matthew, I'd love to know more about visiting Kruger and the Lowveld from your farm.",
  blog: "Hi Anneli and Matthew, I just read your journal — I'd love to come and see Kanaan for myself.",
  contact: "Hi Anneli and Matthew, I'd love to make an enquiry about Kanaan.",
  transfers:
    "Hi, I would like to book a ride with Kanaan Transfers. Could you let me know the fare?",
} as const;

// The lift goes to a different handset from bookings, so it gets its own link
// rather than a key in whatsappMessages above.
export const rideMessage =
  "Hi, I would love to book a ride to Kanaan Guest Farm. Could you let me know the fare and whether you are free?";

export type WhatsAppKey = keyof typeof whatsappMessages;

export function whatsappLink(key: WhatsAppKey = "home"): string {
  const number = site.contact.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(whatsappMessages[key]);
  return `https://wa.me/${number}?text=${text}`;
}

export function whatsappRideLink(): string {
  const number = site.contact.whatsappRide.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(rideMessage)}`;
}

// A WhatsApp link with a message we compose on the spot — used by /rooms so
// each room asks about itself by name ("...about the Twin Rooms").
export function whatsappAbout(subject: string): string {
  const number = site.contact.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(
    `Hi Anneli and Matthew, I'd love to enquire about ${subject} at Kanaan.`,
  );
  return `https://wa.me/${number}?text=${text}`;
}
