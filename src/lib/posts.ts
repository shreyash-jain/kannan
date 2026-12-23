import type { Post } from "@/components/BlogPostList";
import { img, wedding } from "@/lib/images";
import { pro } from "@/data/proPhotos";

/**
 * The single source of truth for every blog post on the site.
 *
 * Three things read this list, and they must never disagree:
 *   1. /blog            — the card grid (src/app/blog/page.tsx)
 *   2. /sitemap.xml     — what gets submitted to Google (src/app/sitemap.ts)
 *   3. /admin           — joins GA4 page paths back to real titles
 *
 * It used to live inline in the blog index, with the sitemap keeping its own
 * hand-typed copy of the paths. That drifted — a post shipped without its
 * sitemap line and went unsubmitted. Add a post here and all three follow.
 */
export const posts: Post[] = [
  // ----- Stories: the six-part founder narrative ----------------------
  {
    n: 1,
    chapter: "The Discovery",
    title: "How we found Kanaan",
    category: "story",
    status: "live",
    href: "/blog/the-discovery",
    image: img.hosts.src,
    imageAlt: img.hosts.alt,
    datePublished: "2026-05-22",
    readingMinutes: 6,
    excerpt:
      "A vineyard in Argentina that did not work out. A birthday at the waterfall. An old man catching us snooping on land that turned out to be his. Anneli on how she and Matthew found Kanaan.",
  },
  {
    n: 2,
    chapter: "The Promise",
    title: "The promise we made ourselves",
    category: "story",
    status: "live",
    href: "/blog/the-promise",
    image: img.gateSign.src,
    imageAlt: img.gateSign.alt,
    datePublished: "2026-05-31",
    readingMinutes: 5,
    excerpt:
      "We took the keys in August 2025, read every review the farm had ever received, and started rebuilding Kanaan the slow, honest way — water, WiFi, the gate, the rooms, one thing at a time.",
  },
  {
    n: 3,
    chapter: "The Land",
    title:
      "Africa: a family holiday at Kanaan Guest Farm in the beautiful heart of Hazyview",
    category: "story",
    status: "live",
    href: "/blog/africa",
    image: img.campingTents.src,
    imageAlt: img.campingTents.alt,
    datePublished: "2026-05-12",
    readingMinutes: 7,
    excerpt:
      "Africa is a place where your heart beats a little faster. An invitation to a warm family holiday based at Kanaan — Kruger, Sabie, Graskop and the wonders of the Lowveld.",
  },
  {
    n: 4,
    chapter: "The Welcome",
    title: "The welcome at Kanaan",
    category: "story",
    status: "live",
    href: "/blog/the-welcome",
    image: img.veranda.src,
    imageAlt: img.veranda.alt,
    datePublished: "2026-05-31",
    readingMinutes: 6,
    excerpt:
      "What a stay at Kanaan actually feels like — the dust road in, the room you arrive to, the morning at the breakfast table, the long afternoon under the mango trees and the honest line about the kind of traveller the farm was built for.",
  },
  {
    n: 6,
    chapter: "The Future",
    title: "What we are building next at Kanaan",
    category: "story",
    status: "live",
    href: "/blog/the-future",
    image: img.macGrove.src,
    imageAlt: img.macGrove.alt,
    datePublished: "2026-05-22",
    readingMinutes: 5,
    excerpt:
      "A year of renovations later, Anneli on what is coming next — multi-day Kruger packages, the new wooden-house backpackers, affordable weddings, on-request meals, hiking and cycling trails, and a longer ecotourism vision for the wider farm.",
  },

  // ----- Guides: practical, search-friendly cornerstones --------------
  {
    chapter: "Kruger",
    title: "Kruger from Hazyview: a first-timer's guide",
    category: "guide",
    status: "live",
    href: "/blog/kruger-from-hazyview",
    image: img.kruger.src,
    imageAlt: img.kruger.alt,
    datePublished: "2026-06-08",
    readingMinutes: 7,
    excerpt:
      "Phabeni vs Numbi vs Paul Kruger gates, opening times by season, and the half-day plan that gets you back to Kanaan for lunch. The Kruger guide we wish we had on our first visit.",
  },
  {
    chapter: "Panorama Route",
    title:
      "The Panorama Route from Hazyview: God's Window, the Blyde Canyon and the loop that works",
    category: "guide",
    status: "live",
    href: "/blog/panorama-route-from-hazyview",
    image: img.panoramaGodsWindow.src,
    imageAlt: img.panoramaGodsWindow.alt,
    datePublished: "2026-06-15",
    readingMinutes: 9,
    excerpt:
      "God's Window, the Blyde River Canyon, a string of waterfalls and a gorge lift into the rainforest — the whole Panorama Route begins about forty minutes from our gate. The half-day loop, the full-day loop, and why a clear winter morning is the one to do it on.",
  },
  {
    chapter: "Seasonal Almanac",
    title: "When to visit Kruger & Hazyview: a month-by-month almanac",
    category: "guide",
    status: "live",
    href: "/blog/when-to-visit-kruger-hazyview-month-by-month",
    image: img.lowveldGreenSeason.src,
    imageAlt: img.lowveldGreenSeason.alt,
    datePublished: "2026-06-18",
    readingMinutes: 11,
    excerpt:
      "There is no bad month in the Lowveld — only different kinds of good. An honest, base-centric walk through all twelve: what the weather, the wildlife, the Panorama views and the crowds are really like from Hazyview each month — and how to find the one that's yours, away from the two crowded peaks.",
  },
  {
    chapter: "Family & Kids",
    title: "Hazyview & Kruger with kids: a family guide",
    category: "guide",
    status: "live",
    href: "/blog/things-to-do-with-kids-hazyview-kruger",
    image: img.familyKrugerKidsHero.src,
    imageAlt: img.familyKrugerKidsHero.alt,
    datePublished: "2026-06-20",
    readingMinutes: 12,
    excerpt:
      "Big Five mornings, a glass lift into a rainforest, zip-lines, reptile parks and a pool to come home to. The things to do with kids around Hazyview, Kruger and the Panorama Route — and how to pace a family week so nobody melts down before lunch.",
  },
  {
    chapter: "Planning your budget",
    title: "What a Kruger & Lowveld week really costs in 2026",
    category: "guide",
    status: "live",
    href: "/blog/cost-of-a-kruger-lowveld-week-2026",
    image: img.lowveldWeekCostHero.src,
    imageAlt: img.lowveldWeekCostHero.alt,
    datePublished: "2026-06-22",
    readingMinutes: 11,
    excerpt:
      "Every real 2026 number, laid out plainly — Kruger gate fees by tier, the Wild Card break-even, activity prices, flights, fuel and food, and three worked weekly budgets. The honest case for basing at Kanaan from R250 per person sharing and day-tripping into all of it.",
  },
  {
    chapter: "The Farm's Story",
    title: "Under the mango trees",
    category: "guide",
    status: "live",
    href: "/blog/under-the-mango-trees",
    image: img.underMangoTreesHero.src,
    imageAlt: img.underMangoTreesHero.alt,
    datePublished: "2026-07-07",
    readingMinutes: 7,
    excerpt:
      "Someone planted these trees forty years ago knowing they would never sit in their shade. This year, a couple got married under them. The origin story of Kanaan, told through the grove that shades it — and how Anneli and Matthew came to be its keepers.",
  },
  {
    chapter: "The dawn drive",
    title: "First Light: an early-morning Kruger safari",
    category: "guide",
    status: "live",
    href: "/blog/early-morning-kruger-safari-from-hazyview",
    image: img.krugerDawnDriveHero.src,
    imageAlt: img.krugerDawnDriveHero.alt,
    datePublished: "2026-07-07",
    readingMinutes: 9,
    excerpt:
      "4:47am, the kettle, the cold, the gate. A minute-by-minute account of the single best morning of any Kruger trip — the dawn drive through Phabeni — and why you can only catch it when you sleep 30 minutes from the gate.",
  },
  {
    chapter: "Things to do",
    title: "Things to do around Hazyview",
    category: "guide",
    status: "live",
    href: "/blog/things-to-do-around-hazyview",
    image: img.panoramaGodsWindow.src,
    imageAlt: img.panoramaGodsWindow.alt,
    datePublished: "2026-07-15",
    readingMinutes: 11,
    excerpt:
      "Kruger, the Panorama Route and Sabie's waterfalls all within an hour of the gate — plus sanctuaries, zip-lines, quad biking, rafting and a toboggan run. The whole menu, and a five-day plan that fits it in without anyone melting down.",
  },
  {
    chapter: "Things to do · the shortlist",
    title: "7 best things to do in Hazyview: explore the area from Kanaan",
    category: "guide",
    status: "live",
    href: "/blog/things-to-do-in-hazyview",
    image: img.hazyviewThingsToDoHero.src,
    imageAlt: img.hazyviewThingsToDoHero.alt,
    datePublished: "2026-07-27",
    readingMinutes: 7,
    excerpt:
      "The seven we would actually send you to — Kruger, the Panorama Route, God's Window, Bourke's Luck Potholes, the Sabie waterfalls, the hills behind the farm, and one afternoon with nothing planned at all. The short first-timer's shortlist, every one of them a day trip from the same bed.",
  },
  {
    chapter: "Where to stay",
    title:
      "Accommodation near Kruger National Park: where to stay, and why Hazyview works",
    category: "guide",
    status: "live",
    href: "/blog/accommodation-near-kruger-national-park",
    image: img.stayNearKrugerArrival.src,
    imageAlt: img.stayNearKrugerArrival.alt,
    datePublished: "2026-07-27",
    readingMinutes: 7,
    excerpt:
      "In-park rest camps, or a room just outside the gate? What each one is really like, why Hazyview sits between Kruger and the escarpment, and the four ways to stay on a working guest farm — lodge rooms, twin rooms, a backpacker dorm and camping under forty-year-old mango trees. From R250 per person sharing.",
  },
  {
    chapter: "Food & Drink",
    title:
      "Where to eat around Hazyview — an honest food guide",
    category: "guide",
    status: "live",
    href: "/blog/where-to-eat-around-hazyview",
    image: img.hazyviewFoodHero.src,
    imageAlt: img.hazyviewFoodHero.alt,
    datePublished: "2026-07-16",
    readingMinutes: 8,
    excerpt:
      "An honest, price-graded guide to eating around Hazyview near Kruger: the Perry's Bridge cluster (Kuka Café, Pioneer's Butcher & Grill, Topolino's), Red Litchi Farm Café, fine dining at Summerfields, the familiar mall chains — and how to eat brilliantly on the farm itself, from a braai under the mango trees to our on-request meals.",
  },
  {
    chapter: "Family Stays",
    title:
      "Family accommodation near Kruger National Park: a farm stay that works with kids",
    category: "guide",
    status: "live",
    href: "/blog/family-accommodation-near-kruger-national-park",
    image: img.familySafariHero.src,
    imageAlt: img.familySafariHero.alt,
    datePublished: "2026-07-27",
    readingMinutes: 8,
    excerpt:
      "Planning a family safari near Kruger National Park? An honest guide to whether Kruger is good for kids, why a farm stay beats a hotel room, and the self-catering family accommodation at Kanaan Guest Farm in Hazyview — 30–45 minutes from the gates, from R250 per person sharing.",
  },
  {
    chapter: "Kruger Guide",
    title:
      "The ultimate Kruger National Park travel guide: Big 5, safari tips & where to stay",
    category: "guide",
    status: "live",
    href: "/blog/ultimate-kruger-national-park-travel-guide",
    image: img.krugerGuideHero.src,
    imageAlt: img.krugerGuideHero.alt,
    datePublished: "2026-07-27",
    readingMinutes: 8,
    excerpt:
      "A complete Kruger National Park travel guide — what to expect from a Big 5 safari, how many days to spend, self-drive vs guided safari, Kruger's own sunrise and sunset drives (and why you have to book them at the gate), what to pack, and where to stay near Hazyview from R250 per person sharing.",
  },
  {
    chapter: "School Groups",
    title:
      "Affordable School Trip Lowveld: Smart Accommodation, Catering & Excursion Choices That Stretch Every Rand",
    category: "guide",
    status: "live",
    href: "/blog/affordable-school-trip-lowveld",
    image: img.campingAvenueWide.src,
    imageAlt: img.campingAvenueWide.alt,
    datePublished: "2026-09-11",
    readingMinutes: 5,
    excerpt:
      "What a Kruger school excursion really costs per learner, why SANParks counts a twelve-year-old as an adult, how budget school accommodation is actually priced, what makes group catering work — and a five-step way to build the budget in order.",
  },
  {
    chapter: "Celebrations",
    title:
      "Best Venues for Milestone Birthday Parties Near Kruger National Park",
    category: "guide",
    status: "live",
    href: "/blog/milestone-birthday-venues-kruger-national-park",
    image: img.venueCovered.src,
    imageAlt: img.venueCovered.alt,
    datePublished: "2026-09-15",
    readingMinutes: 6,
    excerpt:
      "Where a fortieth, sixtieth or eightieth actually works in the Lowveld. Five areas near Kruger — Hazyview, the Sabi Sand, Hoedspruit, Marloth Park and White River — honestly compared on beds and price, from R250 to R29,600 a night, and why, once the guest list passes twenty, the bed decides the birthday.",
  },
  {
    chapter: "Contractor & group stays",
    title:
      "Discounted accommodation for contractors in Hazyview: Kanaan Guest Farm offers reduced group rates for teams booking longer stays near Kruger",
    category: "guide",
    status: "live",
    href: "/blog/discounted-contractor-accommodation-hazyview",
    image: pro(5873).src,
    imageAlt: "Whitewashed self-catering lodge rooms under a flowering bougainvillea at Kanaan Guest Farm — discounted contractor accommodation in Hazyview.",
    datePublished: "2026-09-21",
    readingMinutes: 8,
    excerpt:
      "For the site agent who needs beds for eight by Monday: reduced group rates for teams booking longer stays, quoted per booking on top of R250 per person sharing. Self-catering lodge rooms, twin rooms, an 8-bed wooden house and powered campsites on a fenced farm with a motorised gate, free Wi-Fi, free parking and laundry on request — 48 minutes from Kruger's airport.",
  },
  {
    chapter: "Work crews",
    title:
      "Contractor accommodation in Hazyview: affordable self-catering rooms near Kruger, with secure parking, Wi-Fi and group rates for work crews",
    category: "guide",
    status: "live",
    href: "/blog/contractor-accommodation-hazyview",
    image: pro(5782).src,
    imageAlt: "A row of numbered lodge room doors under a shaded walkway at Kanaan Guest Farm — contractor accommodation in Hazyview.",
    datePublished: "2026-09-21",
    readingMinutes: 5,
    excerpt:
      "For the site agent who needs beds for eight by Monday: self-catering lodge rooms, twin rooms from R250 per person sharing, an 8-bed wooden house and powered campsites on a fenced farm with a motorised gate, free Wi-Fi and free parking. One day's drive from Gauteng — 394 km from Johannesburg, 372 from Pretoria — and about an hour from Nelspruit or Acornhoek. Group and long-stay bookings quoted individually.",
  },
  {
    chapter: "Christmas & festive season",
    title:
      "Planning Your Lowveld Christmas Family Vacation: A Complete Hazyview Guide",
    category: "guide",
    status: "live",
    href: "/blog/hazyview-christmas-family-vacation",
    image: img.hazyviewChristmasKrugerDawn.src,
    imageAlt: img.hazyviewChristmasKrugerDawn.alt,
    datePublished: "2026-10-05",
    readingMinutes: 7,
    excerpt:
      "December in Hazyview is hot, green and stormy, and Kruger caps day visitors at every gate over the holidays. Here's how we'd plan a family Christmas: December weather, the festive gate-booking rule, the Panorama Route, a five-day itinerary, a packing list and how many nights you need.",
  },
  {
    chapter: "Johannesburg to Kruger",
    title:
      "Why Hazyview Is an Ideal Stop Between Johannesburg and Kruger National Park",
    category: "guide",
    status: "live",
    href: "/blog/johannesburg-to-kruger-national-park-hazyview",
    image: img.jhbKrugerEscarpment.src,
    imageAlt: img.jhbKrugerEscarpment.alt,
    datePublished: "2026-10-05",
    readingMinutes: 6,
    excerpt:
      "Johannesburg to Hazyview is 394 km, about 4½ hours on the N4. Why we'd stop the night before your first game drive: the route and tolls, the three Kruger gates, a four-day plan and the best time of year.",
  },
  {
    chapter: "Group functions",
    title:
      "Year-End Functions in Hazyview: How to Plan the Perfect Celebration",
    category: "guide",
    status: "live",
    href: "/blog/year-end-functions-hazyview",
    image: img.venueCovered.src,
    imageAlt: img.venueCovered.alt,
    datePublished: "2026-10-24",
    readingMinutes: 8,
    excerpt:
      "Beds before seats, who drives home, and a roof for the Lowveld rain. A practical guide to planning a year-end function in Hazyview: venue, budget, activities, a sample day and a planning countdown, from the family who run Kanaan.",
  },
  {
    chapter: "Camping",
    title:
      "Camping in the Lowveld: The Ultimate Guide to Camping Near Kruger National Park",
    category: "guide",
    status: "live",
    href: "/blog/camping-near-kruger-national-park",
    image: img.campingAvenueWide.src,
    imageAlt: img.campingAvenueWide.alt,
    datePublished: "2026-10-17",
    readingMinutes: 6,
    excerpt:
      "Camping inside Kruger or just outside it? Kruger campsite prices on top of the daily park fee, a worked cost example for South African and international couples, and why a pitch on the doorstep in Hazyview usually costs less.",
  },
  {
    chapter: "Camping",
    title:
      "Forget Expensive Resorts: Affordable Camping Experiences Near Kruger National Park",
    category: "guide",
    status: "live",
    href: "/blog/affordable-camping-near-kruger-national-park",
    image: img.campingAvenue.src,
    imageAlt: img.campingAvenue.alt,
    datePublished: "2026-12-18",
    readingMinutes: 5,
    excerpt:
      "Most of a Kruger holiday happens outside your room, so what is a resort charging you for? What a camping pitch in Hazyview gives you from R250 a night, where camping is the worse choice, and when to book a room instead.",
  },
  {
    chapter: "Camping",
    title:
      "One Weekend, Endless Memories: Planning the Perfect Family Camping Escape in Hazyview",
    category: "guide",
    status: "live",
    href: "/blog/family-camping-weekend-hazyview",
    image: img.campingAvenueWide.src,
    imageAlt: img.campingAvenueWide.alt,
    datePublished: "2026-12-21",
    readingMinutes: 6,
    excerpt:
      "A Friday-to-Sunday family camping plan in Hazyview: when to arrive, a Saturday morning in Kruger, the afternoon at the pool, what to pack for children, and when a room is the better choice.",
  },
  {
    chapter: "Getting Around",
    title: "Need a Cab in Hazyview? Here's the Easiest Way to Get Around",
    category: "guide",
    status: "live",
    href: "/blog/cab-in-hazyview",
    image: img.cabHazyviewRoadHero.src,
    imageAlt: img.cabHazyviewRoadHero.alt,
    datePublished: "2026-10-20",
    readingMinutes: 4,
    excerpt:
      "There's no Uber or Bolt in Hazyview. An honest, practical guide to how a local Hazyview taxi service actually works — how to book a reliable cab in minutes, what shapes the fare, and the airport transfers, day trips and town errands it's genuinely good for.",
  },
  {
    chapter: "Perry's Bridge",
    title:
      "Perry's Bridge Market Hazyview: A Complete Guide to Local Crafts, Food & Shopping",
    category: "guide",
    status: "live",
    href: "/blog/perrys-bridge-market-hazyview",
    image: img.perrysBridgeCuriosHero.src,
    imageAlt: img.perrysBridgeCuriosHero.alt,
    datePublished: "2026-10-19",
    readingMinutes: 7,
    excerpt:
      "Ten minutes from our gate: Perry's Bridge Trading Post and its Saturday craft market. What to buy, where to eat, the reptile park and Skyway Trails, the hours worth checking, and how to fit it around Kruger.",
  },
  {
    chapter: "Guest farms near Kruger",
    title: "Best Guest Farms Near Kruger National Park for a Safari Holiday",
    category: "guide",
    status: "live",
    href: "/blog/best-guest-farms-near-kruger-national-park",
    image: img.lowveldViewReal.src,
    imageAlt: img.lowveldViewReal.alt,
    datePublished: "2026-10-17",
    readingMinutes: 6,
    excerpt:
      "Five things to check before you book a guest farm near Kruger, how Kanaan in Hazyview measures up, a guest farm against a rest camp inside the park, how many nights to stay and a four-day itinerary.",
  },
  {
    chapter: "Getting Around",
    title:
      "No Uber in the Lowveld? How to Get Around Hazyview Without Your Own Car",
    category: "guide",
    status: "live",
    href: "/blog/getting-around-hazyview-without-a-car",
    image: img.lowveldPanorama.src,
    imageAlt: img.lowveldPanorama.alt,
    datePublished: "2026-11-03",
    readingMinutes: 6,
    excerpt:
      "How to do a Hazyview and Kruger week without hiring a car: the airport transfer, the five ways to get around that actually work, three ways into Kruger, and what to look for in accommodation when you aren't driving.",
  },
  {
    title:
      "Early-Morning Kruger Game Drive From Hazyview: Reach the Gate Before Sunrise With Kanaan Transfers",
    chapter: "Getting Around",
    category: "guide",
    status: "live",
    href: "/blog/early-morning-kruger-game-drive-hazyview",
    image: img.lowveldPanorama.src,
    imageAlt: img.lowveldPanorama.alt,
    datePublished: "2026-11-11",
    readingMinutes: 5,
    excerpt:
      "No Uber in Hazyview, and the Kruger gate opens at 05:30. Gate times by season, when to leave the farm, and how to book a dawn lift to Phabeni.",
  },
  {
    chapter: "Getting Around",
    title:
      "Hazyview Airport Transfer: Book Your Kanaan Transfers Pickup Before You Land at KMIA",
    category: "guide",
    status: "live",
    href: "/blog/hazyview-airport-transfer-kmia",
    image: img.cabHazyviewAirportPickup.src,
    imageAlt: img.cabHazyviewAirportPickup.alt,
    datePublished: "2026-11-16",
    readingMinutes: 7,
    excerpt:
      "Landing at KMIA? Exactly what to send Kanaan Transfers before you fly — flight number, passengers, luggage — what happens the moment you land, and what to do if your flight changes.",
  },
  {
    chapter: "Why Hazyview",
    title: "5 Reasons to Add Hazyview to Your South Africa Bucket List",
    category: "guide",
    status: "live",
    href: "/blog/5-reasons-to-visit-hazyview-south-africa",
    image: img.hazyviewThingsToDoHero.src,
    imageAlt: img.hazyviewThingsToDoHero.alt,
    datePublished: "2026-11-19",
    readingMinutes: 6,
    excerpt:
      "Most itineraries treat Hazyview as a drive-through on the way to Kruger. The Kruger gates, the Panorama Route, the Sabie waterfalls and a genuine adventure day all sit within about forty-five minutes — here's why it deserves its own days, and a good place to stay while you explore them.",
  },
  {
    chapter: "Family celebrations",
    title: "Planning a Kids' Birthday Party in Hazyview? Bring It to the Farm for a Weekend",
    category: "guide",
    status: "live",
    href: "/blog/kids-birthday-party-hazyview",
    image: img.poolReal.src,
    imageAlt: img.poolReal.alt,
    datePublished: "2026-11-23",
    readingMinutes: 6,
    excerpt:
      "Skip the function room and the balloon-arch delivery fee. A pool with a play structure, an entertainment room, a mango grove and a covered venue — how a kids' birthday actually works at Kanaan, what it costs in real 2026 rand, and the honest safety notes nobody puts on a brochure.",
  },
  {
    chapter: "Getting Around",
    title:
      "Airport Transfers in Hazyview: A Complete Guide for Travellers Visiting Kruger National Park",
    category: "guide",
    status: "live",
    href: "/blog/airport-transfers-hazyview-kruger",
    image: img.cabHazyviewRoadHero.src,
    imageAlt: img.cabHazyviewRoadHero.alt,
    datePublished: "2026-11-25",
    readingMinutes: 8,
    excerpt:
      "Private transfer company, Kanaan Transfers, or local minibus taxi? An honest, priced comparison of every way to get from KMIA to Hazyview — plus the Kruger gates and the Panorama Route once you've landed.",
  },
  {
    chapter: "Families & Groups",
    title:
      "Beyond the Safari: Why Hazyview Is Perfect for Family Holidays, Group Trips and Outdoor Experiences",
    category: "guide",
    status: "live",
    href: "/blog/beyond-the-safari-hazyview-family-group-holidays",
    image: img.lowveldViewReal.src,
    imageAlt: img.lowveldViewReal.alt,
    datePublished: "2026-12-07",
    readingMinutes: 7,
    excerpt:
      "Not everyone in your car wants to be up before five. How to plan a Hazyview holiday for a family or group: when to go into Kruger, what to do on the days you don't, and where everyone sleeps.",
  },
  {
    chapter: "Celebrations",
    title:
      "Planning a Destination Celebration in the Lowveld? Discover the Charm of Farm-Style Events",
    category: "guide",
    status: "live",
    href: "/blog/destination-celebrations-lowveld-farm-events",
    image: pro(6052).src,
    imageAlt: pro(6052).alt,
    datePublished: "2026-12-09",
    readingMinutes: 6,
    excerpt:
      "A celebration on a farm is really a weekend. What the covered venue seats, who sleeps where, the house rules we would rather you heard now, and a Friday-to-Sunday plan for a destination celebration in the Lowveld.",
  },
  {
    chapter: "Planning",
    title:
      "From Airport to Adventure: How to Plan a Seamless Kruger Holiday Starting in Hazyview",
    category: "guide",
    status: "live",
    href: "/blog/kruger-holiday-starting-in-hazyview",
    image: img.lowveldPanorama.src,
    imageAlt: img.lowveldPanorama.alt,
    datePublished: "2026-12-22",
    readingMinutes: 6,
    excerpt:
      "Plan around two clocks: your landing time and the gate closing time. Flights into KMIA, a slow arrival day, gate hours, 2026/27 park fees and a four-day Kruger itinerary from Hazyview.",
  },
  {
    chapter: "Getting Around",
    title:
      "Rental Car, No Stress: Your Complete Guide to Airport Pickups and Local Transfers in Hazyview",
    category: "guide",
    status: "live",
    href: "/blog/rental-car-airport-pickups-hazyview",
    image: img.lowveldPanorama.src,
    imageAlt: img.lowveldPanorama.alt,
    datePublished: "2026-12-22",
    readingMinutes: 6,
    excerpt:
      "Hire a car at Kruger Mpumalanga Airport or book a transfer? What to have ready at the desk, the drive to Hazyview, taking a rental into Kruger and getting local lifts.",
  },
];

/** A post that has actually shipped — narrowed so `href` is guaranteed. */
export type LivePost = Extract<Post, { status: "live" }>;

/** Only the posts that are live. Everything indexable derives from this. */
export const livePosts: LivePost[] = posts.filter(
  (p): p is LivePost => p.status === "live",
);

/**
 * Look a post up by URL path, for joining GA4 `pagePath` rows back to real
 * titles. GA reports paths with and without a trailing slash, and sometimes
 * with a query string attached, so normalise before matching.
 */
export function postByPath(path: string): LivePost | undefined {
  const clean = path.split("?")[0].replace(/\/+$/, "") || "/";
  return livePosts.find((p) => p.href === clean);
}
