"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import {
  campingPax,
  mapBlocks,
  mapCategories,
  mapDistances,
  mapPlaces,
  mapRooms,
  paxLabel,
  roomTotals,
  roomTypeLink,
  type MapCategory,
  type MapRoom,
} from "@/data/farmMap";

const W = 726;
const H = 480;
const colour = Object.fromEntries(mapCategories.map((c) => [c.id, c])) as Record<
  MapCategory,
  (typeof mapCategories)[number]
>;

/**
 * Anneli's map of the farm, with the room finder underneath it. Tap a room on
 * the map, or its number in the table, and everything else fades back so the
 * one you are after stands out. The legend chips do the same for a whole kind
 * of place — every twin room, say, or everywhere there is water.
 *
 * On a phone the map keeps a readable size and scrolls sideways rather than
 * shrinking its room numbers to nothing.
 */
export function FarmMap() {
  const [selected, setSelected] = useState<number | null>(null);
  const [active, setActive] = useState<MapCategory[]>([]);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const room = mapRooms.find((r) => r.number === selected) ?? null;

  function faded(category: MapCategory, number?: number) {
    if (selected !== null) return number !== selected;
    return active.length > 0 && !active.includes(category);
  }

  function toggleCategory(id: MapCategory) {
    setSelected(null);
    setActive((on) => (on.includes(id) ? on.filter((c) => c !== id) : [...on, id]));
  }

  // From the table: pick the room, bring the map into view and, on a phone
  // where the map scrolls sideways, slide the room to the middle.
  function findOnMap(r: MapRoom) {
    setSelected(r.number);
    const scroller = scrollerRef.current;
    const svg = svgRef.current;
    if (!scroller || !svg) return;
    const scale = svg.getBoundingClientRect().width / W;
    scroller.scrollTo({
      left: (r.x + r.w / 2) * scale - scroller.clientWidth / 2,
      behavior: "smooth",
    });
    scroller.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Show on the map">
        {mapCategories.map((c) => {
          const on = active.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggleCategory(c.id)}
              aria-pressed={on}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-sm transition-colors",
                on
                  ? "bg-forest-deep text-bone"
                  : "border border-ink/12 bg-bone text-ink/80 hover:border-ochre hover:text-ochre",
              )}
            >
              <span
                aria-hidden
                className="h-3 w-3 flex-none rounded-[3px] ring-1 ring-black/10"
                style={{ background: c.fill }}
              />
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div>
          <div
            ref={scrollerRef}
            className="scroll-mt-28 overflow-x-auto rounded-2xl ring-1 ring-black/5"
          >
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className="block w-full min-w-[640px] font-sans select-none"
              role="group"
              aria-label="Map of Kanaan Guest Farm. North is up; distances are measured from reception."
            >
              <rect width={W} height={H} fill="#e5eddf" />

              {mapPlaces.map((p) => (
                <Place key={p.id} place={p} faded={faded(p.category)} />
              ))}

              {mapBlocks.map((b) => (
                <g key={`${b.x}-${b.y}`} aria-hidden>
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx={6}
                    fill="none"
                    stroke="#45403a"
                    strokeOpacity={0.55}
                    strokeDasharray="4 3"
                  />
                  {b.label && (
                    <text x={b.x + 4} y={b.y - 6} fontSize={10.5} fontWeight={600} fill="#1f1a17">
                      {b.label} · ≈{b.distanceM} m
                    </text>
                  )}
                </g>
              ))}

              {/* Reception is where every distance is measured from. */}
              <circle cx={391} cy={363} r={8} fill="#d23b2b" stroke="#faf7f2" strokeWidth={2.5} aria-hidden />

              {mapRooms.map((r) => (
                <RoomTile
                  key={r.number}
                  room={r}
                  selected={selected === r.number}
                  faded={faded(r.category, r.number)}
                  onPick={() => setSelected(selected === r.number ? null : r.number)}
                />
              ))}

              <TotalPax />

              <g aria-hidden fill="#1f1a17">
                <path d="M30 426 V402 M23 410 L30 401 L37 410" stroke="#1f1a17" strokeWidth={1.8} fill="none" />
                <text x={30} y={443} fontSize={11} fontWeight={600} textAnchor="middle">
                  N
                </text>
                <text x={W - 18} y={H - 14} fontSize={10} textAnchor="end" fillOpacity={0.7}>
                  Schematic, not to scale
                </text>
              </g>
            </svg>
          </div>

          <div aria-live="polite" className="mt-3 min-h-12 text-sm text-ink/80">
            {room ? (
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-base text-forest-deep">Room {room.number}</span>
                <span>
                  {room.where} · sleeps {room.sleeps}
                  {room.sleepsMax ? `, up to ${room.sleepsMax}` : ""} · {room.beds}
                  {room.kingOnRequest ? "*" : ""} ·{" "}
                  {room.distanceM ? `≈${room.distanceM} m from reception` : "at reception"}
                </span>
                <Link
                  href={roomTypeLink[room.category].href}
                  className="font-medium text-ochre underline decoration-ochre/50 underline-offset-4 hover:text-ochre-deep"
                >
                  See {roomTypeLink[room.category].label}
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="cursor-pointer text-muted underline underline-offset-4 hover:text-ink"
                >
                  Show every room
                </button>
              </p>
            ) : (
              <p className="text-muted">
                Tap a room on the map, or its number in the room finder below.
                On a phone, swipe the map sideways to see all of it.
              </p>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl text-forest-deep">How far from reception</h3>
          <p className="mt-1 text-sm text-muted">Straight-line distance, about. Paths add a little.</p>
          <dl className="mt-4 divide-y divide-black/8 text-sm">
            {mapDistances.map((d) => (
              <div key={d.label} className="flex justify-between gap-4 py-2">
                <dt className="text-ink/80">{d.label}</dt>
                <dd className="tabular-nums text-ink">≈{d.distanceM} m</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            The furthest spot, the events venue, is about 95 m away — a minute
            or two on foot. From the events venue to Block B is 53 m.
          </p>
        </div>
      </div>

      <h3 className="mt-12 font-display text-2xl text-forest-deep">Room finder</h3>
      <p className="mt-1 text-sm text-muted">Tap a room number to find it on the map.</p>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-black/10 text-ink">
              <th scope="col" className="py-2.5 pr-4 font-medium">Room</th>
              <th scope="col" className="py-2.5 pr-4 font-medium">Where</th>
              <th scope="col" className="py-2.5 pr-4 font-medium">Sleeps</th>
              <th scope="col" className="py-2.5 pr-4 font-medium">Beds</th>
              <th scope="col" className="py-2.5 text-right font-medium">From reception</th>
            </tr>
          </thead>
          <tbody>
            {mapRooms.map((r) => (
              <tr
                key={r.number}
                className={cn(
                  "border-b border-black/8 align-top transition-colors",
                  selected === r.number && "bg-sand/70",
                )}
              >
                <th scope="row" className="py-2.5 pr-4 font-normal">
                  <button
                    type="button"
                    onClick={() => findOnMap(r)}
                    aria-label={`Show room ${r.number} on the map`}
                    className="inline-flex cursor-pointer items-center gap-2 font-display text-lg text-forest-deep hover:text-ochre"
                  >
                    <span
                      aria-hidden
                      className="h-2.5 w-2.5 rounded-[3px]"
                      style={{ background: colour[r.category].fill }}
                    />
                    {r.number}
                  </button>
                </th>
                <td className="py-2.5 pr-4 text-ink/80">{r.where}</td>
                <td className="py-2.5 pr-4 text-ink/80">
                  {r.sleeps}
                  {r.sleepsMax ? `, up to ${r.sleepsMax}` : ""}
                </td>
                <td className="py-2.5 pr-4 text-ink/80">
                  {r.beds}
                  {r.kingOnRequest && <span className="text-ochre">*</span>}
                </td>
                <td className="py-2.5 text-right tabular-nums text-ink/80">
                  {r.distanceM ? `≈${r.distanceM} m` : "At reception"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-ink/80">
        <span className="text-ochre">*</span> The two single beds can be made up
        as one king bed, at an extra cost. Just ask when you book.
      </p>
      <p className="mt-2 text-sm text-muted">
        North is up. The map is a schematic drawn from aerial photos, not to
        scale. WC marks the communal bathrooms for campers.
      </p>
    </div>
  );
}

function RoomTile({
  room,
  selected,
  faded,
  onPick,
}: {
  room: MapRoom;
  selected: boolean;
  faded: boolean;
  onPick: () => void;
}) {
  const c = colour[room.category];
  const cx = room.x + room.w / 2;
  const isDorm = room.category === "dorm";

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`Room ${room.number}, ${room.where}, ${paxLabel(room)}`}
      onClick={onPick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPick();
        }
      }}
      className="cursor-pointer outline-none transition-opacity duration-300 [&:focus-visible>rect]:stroke-[#1f1a17] [&:focus-visible>rect]:stroke-[2.5]"
      style={{ opacity: faded ? 0.22 : 1 }}
    >
      <rect
        x={room.x}
        y={room.y}
        width={room.w}
        height={room.h}
        rx={5}
        fill={c.fill}
        stroke={selected ? "#1f1a17" : "none"}
        strokeWidth={selected ? 3 : 0}
      />
      {isDorm ? (
        <g fill={c.ink} textAnchor="middle" aria-hidden>
          <text x={cx} y={room.y + 20} fontSize={13} fontWeight={600}>
            Room {room.number}
          </text>
          <text x={cx} y={room.y + 36} fontSize={11} fontWeight={600}>
            {paxLabel(room)}
          </text>
          <text x={cx} y={room.y + 51} fontSize={9.5} fillOpacity={0.9}>
            Dorm · ≈{room.distanceM} m
          </text>
        </g>
      ) : (
        <g fill={c.ink} textAnchor="middle" aria-hidden>
          <text x={cx} y={room.y + room.h / 2 - 1} fontSize={15} fontWeight={600}>
            {room.number}
          </text>
          <text x={cx} y={room.y + room.h / 2 + 13} fontSize={9.5} fillOpacity={0.9}>
            {paxLabel(room)}
          </text>
        </g>
      )}
    </g>
  );
}

function Place({
  place: p,
  faded,
}: {
  place: (typeof mapPlaces)[number];
  faded: boolean;
}) {
  const c = colour[p.category];
  const fill = p.fill ?? c.fill;
  const ink = p.id === "reception" ? "#faf7f2" : c.ink;
  const cx = p.x + p.w / 2;

  return (
    <g aria-hidden className="transition-opacity duration-300" style={{ opacity: faded ? 0.22 : 1 }}>
      {p.shape === "circle" ? (
        <>
          <circle cx={cx} cy={p.y + p.h / 2} r={p.w / 2} fill={fill} />
          <text x={cx} y={p.y + p.h + 15} fontSize={10} textAnchor="middle" fill="#1f1a17">
            Reservoir
          </text>
        </>
      ) : (
        <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={5} fill={fill} />
      )}

      {p.id === "camping" ? (
        <g textAnchor="middle" fill={c.ink}>
          <text x={100} y={188} fontSize={13} fontWeight={600}>
            Camping
          </text>
          <text x={100} y={203} fontSize={10}>
            ≈65 m
          </text>
          <text x={100} y={224} fontSize={11.5} fontWeight={600}>
            {campingPax.standard} pax
          </text>
          <text x={100} y={238} fontSize={9.5}>
            up to {campingPax.events} for events
          </text>
        </g>
      ) : (
        p.lines && (
          <g textAnchor="middle" fill={ink}>
            {p.lines.map((line, i) => (
              <text
                key={line}
                x={cx}
                y={p.y + p.h / 2 + (i - (p.lines!.length - 1) / 2) * 14 + 4}
                fontSize={i === 0 ? 11 : 9.5}
                fontWeight={i === 0 ? 600 : 400}
              >
                {line}
              </text>
            ))}
          </g>
        )
      )}
    </g>
  );
}

/** Anneli: "in the corner add total pax" — rooms and camping kept apart. */
function TotalPax() {
  const x = 58;
  const y = 345;
  return (
    <g aria-label={`Total pax: rooms ${roomTotals.pax}, up to ${roomTotals.max}; camping ${campingPax.standard}, up to ${campingPax.events} for events`} role="img">
      <rect x={x} y={y} width={180} height={114} rx={8} fill="#faf7f2" stroke="#1f1a17" strokeOpacity={0.12} />
      <text x={x + 14} y={y + 19} fontSize={9.5} fontWeight={600} letterSpacing={1.6} fill="#c97b3a">
        TOTAL PAX
      </text>

      <text x={x + 14} y={y + 42} fontSize={12} fontWeight={600} fill="#283f2b">
        Rooms
      </text>
      <text x={x + 166} y={y + 44} fontSize={20} fontWeight={700} textAnchor="end" fill="#283f2b">
        {roomTotals.pax}
      </text>
      <text x={x + 14} y={y + 57} fontSize={9.5} fill="#6b6358">
        up to {roomTotals.max} in all
      </text>

      <line x1={x + 14} x2={x + 166} y1={y + 67} y2={y + 67} stroke="#1f1a17" strokeOpacity={0.12} />

      <text x={x + 14} y={y + 88} fontSize={12} fontWeight={600} fill="#283f2b">
        Camping
      </text>
      <text x={x + 166} y={y + 90} fontSize={20} fontWeight={700} textAnchor="end" fill="#283f2b">
        {campingPax.standard}
      </text>
      <text x={x + 14} y={y + 103} fontSize={9.5} fill="#6b6358">
        up to {campingPax.events} for events
      </text>
    </g>
  );
}
