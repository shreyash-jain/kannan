// The farm map on /stay — Anneli's "Map View of Kanaan" (WhatsApp,
// 2026-12-09, "Please add to Website"), drawn in code rather than pasted in
// as a picture, so it stays sharp on a phone and the totals in its corner
// are summed from the room list below it and cannot drift.
//
// Coordinates are in the map's own 726 × 480 space, traced off her PDF.
// North is up. It is a schematic drawn from aerial photos, not to scale.
//
// Anneli's notes on the same day, all carried here:
//   - Room 8 shows its 8 pax on the map.
//   - Total pax in the corner, with rooms kept separate from camping.
//   - Rooms with single beds: an asterisk saying they can be made up as a
//     king at extra cost.
//   - Camping is 20 pax, up to 40 when the ground opens for an event.

import { site } from "@/lib/site";

export type MapCategory =
  | "lodge"
  | "twin"
  | "dorm"
  | "camping"
  | "communal"
  | "other"
  | "water";

/** The legend, in the order it reads, with each category's colours. */
export const mapCategories: {
  id: MapCategory;
  label: string;
  fill: string;
  ink: string;
}[] = [
  // Named as Anneli's PDF names them.
  { id: "lodge", label: "Premium rooms", fill: "#2f5a3b", ink: "#faf7f2" },
  { id: "twin", label: "Twin rooms", fill: "#d9a03f", ink: "#2b2010" },
  { id: "dorm", label: "Dorm", fill: "#b5533c", ink: "#faf7f2" },
  { id: "camping", label: "Camping", fill: "#a9c78c", ink: "#283f2b" },
  { id: "communal", label: "Communal areas", fill: "#ecdcab", ink: "#4a3f2a" },
  { id: "other", label: "Other buildings", fill: "#cfcac1", ink: "#45403a" },
  { id: "water", label: "Water", fill: "#79b9d8", ink: "#173b4d" },
];

type Box = { x: number; y: number; w: number; h: number };

export type MapRoom = Box & {
  number: number;
  /** Where it is, as the room finder says it. */
  where: string;
  sleeps: number;
  /** Set where the room takes more with a different bed set-up. */
  sleepsMax?: number;
  beds: string;
  /** Two singles that can be made up as a king, at extra cost. */
  kingOnRequest?: boolean;
  /** Straight-line metres from reception; 0 is at reception itself. */
  distanceM: number;
  category: "lodge" | "twin" | "dorm";
};

export const mapRooms: MapRoom[] = [
  { number: 1, where: "Next to reception", sleeps: 4, sleepsMax: 8, beds: "1 double and 2 single, or up to 2 double and 3–4 single", distanceM: 0, category: "lodge", x: 482, y: 362, w: 47, h: 55 },
  { number: 3, where: "Block H", sleeps: 2, beds: "2 single", kingOnRequest: true, distanceM: 30, category: "lodge", x: 504, y: 222, w: 49, h: 47 },
  { number: 4, where: "Block I", sleeps: 4, beds: "1 double, 2 single", distanceM: 40, category: "lodge", x: 567, y: 221, w: 56, h: 48 },
  { number: 5, where: "Block H", sleeps: 4, sleepsMax: 5, beds: "1 double and 2–3 single", distanceM: 30, category: "lodge", x: 452, y: 174, w: 101, h: 44 },
  { number: 6, where: "Block H", sleeps: 3, beds: "3 single", distanceM: 30, category: "lodge", x: 452, y: 222, w: 49, h: 47 },
  { number: 8, where: "Wooden house", sleeps: 8, beds: "Dorm beds", distanceM: 75, category: "dorm", x: 528, y: 17, w: 103, h: 62 },
  { number: 9, where: "Block I", sleeps: 6, beds: "2 double, 2 single", distanceM: 40, category: "lodge", x: 626, y: 221, w: 56, h: 48 },
  { number: 10, where: "Block B", sleeps: 2, beds: "1 double", distanceM: 45, category: "lodge", x: 374, y: 129, w: 44, h: 47 },
  { number: 11, where: "Block B", sleeps: 2, beds: "1 double", distanceM: 45, category: "lodge", x: 351, y: 74, w: 44, h: 48 },
  { number: 12, where: "Block B", sleeps: 2, beds: "1 double", distanceM: 45, category: "lodge", x: 396, y: 74, w: 44, h: 48 },
  { number: 14, where: "Block B", sleeps: 2, beds: "2 single", kingOnRequest: true, distanceM: 45, category: "twin", x: 303, y: 74, w: 44, h: 48 },
  { number: 15, where: "Block B", sleeps: 2, beds: "1 double", distanceM: 45, category: "twin", x: 258, y: 74, w: 44, h: 48 },
  { number: 16, where: "Block B", sleeps: 2, beds: "2 single", kingOnRequest: true, distanceM: 45, category: "twin", x: 212, y: 74, w: 44, h: 48 },
  { number: 17, where: "Block G", sleeps: 2, beds: "2 single", kingOnRequest: true, distanceM: 35, category: "twin", x: 258, y: 213, w: 44, h: 49 },
  { number: 18, where: "Block G", sleeps: 2, beds: "2 single", kingOnRequest: true, distanceM: 35, category: "twin", x: 303, y: 213, w: 44, h: 49 },
  { number: 19, where: "Block G", sleeps: 2, beds: "2 single", kingOnRequest: true, distanceM: 35, category: "twin", x: 348, y: 213, w: 44, h: 49 },
  { number: 20, where: "Block G", sleeps: 2, beds: "2 single", kingOnRequest: true, distanceM: 35, category: "twin", x: 393, y: 213, w: 44, h: 49 },
  { number: 21, where: "Block G", sleeps: 3, beds: "3 single, or 1 double and 1 single", distanceM: 35, category: "lodge", x: 212, y: 213, w: 44, h: 49 },
];

/** The room-type page each colour on the map belongs to. */
export const roomTypeLink: Record<MapRoom["category"], { href: string; label: string }> = {
  lodge: { href: "/stay/lodge", label: "the Lodge Rooms" },
  twin: { href: "/stay/twin-room", label: "the Twin Rooms" },
  dorm: { href: "/stay/wooden-house", label: "the Backpackers Room" },
};

/** "2 pax", or "4–8 pax" where the room stretches. */
export function paxLabel(room: Pick<MapRoom, "sleeps" | "sleepsMax">): string {
  return room.sleepsMax ? `${room.sleeps}–${room.sleepsMax} pax` : `${room.sleeps} pax`;
}

/** Everything under a roof, summed from the rooms so it cannot drift. */
export const roomTotals = {
  pax: mapRooms.reduce((n, r) => n + r.sleeps, 0),
  max: mapRooms.reduce((n, r) => n + (r.sleepsMax ?? r.sleeps), 0),
};

// Anneli, 2026-12-09: "Camping 20 pax, max 40 pax (in case of events)...
// the total lodge pax should be separate from camping".
export const campingPax = {
  standard: site.capacity.campingPeopleStandard,
  events: site.capacity.campingPeople,
};

/** The blocks the rooms sit in, drawn as dashed outlines. */
export const mapBlocks: (Box & { label?: string; distanceM?: number })[] = [
  { label: "Block B", distanceM: 45, x: 208, y: 70, w: 236, h: 109 },
  { label: "Block G", distanceM: 35, x: 208, y: 209, w: 233, h: 57 },
  { label: "Block H", distanceM: 30, x: 448, y: 170, w: 109, h: 139 },
  { label: "Block I", distanceM: 40, x: 563, y: 217, w: 123, h: 56 },
  { x: 316, y: 358, w: 217, h: 63 },
];

/** Everything on the map that is not a room. */
export const mapPlaces: (Box & {
  id: string;
  category: Exclude<MapCategory, "lodge" | "twin" | "dorm">;
  lines?: string[];
  fill?: string;
  shape?: "circle";
})[] = [
  { id: "camping", category: "camping", x: 21, y: 102, w: 180, h: 225 },
  { id: "events", category: "communal", lines: ["Events", "≈95 m"], x: 39, y: 32, w: 118, h: 60 },
  { id: "kids", category: "communal", lines: ["Kids", "play"], fill: "#f2c14e", x: 144, y: 112, w: 53, h: 42 },
  { id: "braai", category: "communal", lines: ["Braai", "≈60 m"], x: 460, y: 23, w: 64, h: 48 },
  { id: "entertainment", category: "communal", lines: ["Entertainment"], x: 452, y: 273, w: 101, h: 33 },
  { id: "covered-roof", category: "other", lines: ["Covered roof"], fill: "#e4dfd6", x: 212, y: 125, w: 134, h: 27 },
  { id: "wc-east", category: "other", lines: ["WC"], x: 165, y: 226, w: 31, h: 23 },
  { id: "wc-west", category: "other", lines: ["WC"], x: 25, y: 246, w: 33, h: 23 },
  { id: "reception", category: "other", lines: ["Reception", "0 m"], fill: "#8b8273", x: 319, y: 362, w: 160, h: 55 },
  { id: "shed-1", category: "other", x: 528, y: 87, w: 24, h: 22 },
  { id: "shed-2", category: "other", x: 563, y: 87, w: 36, h: 32 },
  { id: "shed-3", category: "other", x: 627, y: 155, w: 26, h: 16 },
  { id: "shed-4", category: "other", x: 255, y: 373, w: 34, h: 34 },
  { id: "shed-5", category: "other", x: 404, y: 448, w: 45, h: 20 },
  { id: "pool", category: "water", lines: ["Pool", "≈25 m"], x: 550, y: 362, w: 60, h: 55 },
  { id: "reservoir", category: "water", shape: "circle", x: 639, y: 91, w: 36, h: 36 },
];

/** "How far from reception" — straight-line, about. Paths add a little. */
export const mapDistances: { label: string; distanceM: number }[] = [
  { label: "Pool", distanceM: 25 },
  { label: "Block H", distanceM: 30 },
  { label: "Block G", distanceM: 35 },
  { label: "Block I", distanceM: 40 },
  { label: "Block B", distanceM: 45 },
  { label: "Braai area", distanceM: 60 },
  { label: "Camping", distanceM: 65 },
  { label: "Dorm (Room 8)", distanceM: 75 },
  { label: "Events venue", distanceM: 95 },
];
