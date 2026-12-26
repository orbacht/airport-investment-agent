import { WINDOW } from '@airport-agent/scoring/metrics';
import type { DistanceRow } from './airports.ts';

/** Period, sources and caveats that go with every result, in the chat and in the Excel report. */
export const PERIOD = `${WINDOW.from} to ${WINDOW.to}`;
export const MONTHS_IN_PERIOD = 12;
/** Below this many departing passengers an airport is called small. */
export const SMALL_AIRPORT = 1_000_000;

/** With fewer passengers in 2019, growth since then is a huge percentage that says nothing, so it is not listed. */
export const MIN_2019_PASSENGERS = 10_000;

export type Source = { name: string; url: string };

export const SOURCES = {
  traffic: { name: 'BTS T-100 airport summary (public API)', url: 'https://data.bts.gov/d/r495-tyji' },
  routes: { name: 'BTS T-100 Segment (All Carriers)', url: 'https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FMG&QO_fu146_anzr=Nv4%20Pn44vr45' },
  onTime: { name: 'BTS Airline On-Time Performance', url: 'https://www.transtats.bts.gov/Tables.asp?QO_VQ=EFD' },
  locations: { name: 'FAA airport locations (NTAD, public API)', url: 'https://geodata.bts.gov/datasets/usdot::aviation-facilities/about' },
  runways: { name: 'FAA runway data (NTAD, public API)', url: 'https://doi.org/10.21949/1529077' },
  faa: { name: 'FAA NPIAS 2027-2031, Appendix A', url: 'https://www.faa.gov/airports/planning_capacity/npias/2027/NPIAS-2027-2031-App-A.xlsx' },
  capacity: { name: 'FAA Airport Capacity Profiles', url: 'https://www.faa.gov/airports/planning_capacity/profiles' },
  grants: { name: 'FAA Airport Terminal Program grants, 2022 to 2026', url: 'https://www.faa.gov/iija/airport-terminals' },
  gates: { name: 'Gate counts, © OpenStreetMap contributors (ODbL)', url: 'https://www.openstreetmap.org/copyright' },
  live: { name: 'FAA National Airspace System Status (live, public API)', url: 'https://nasstatus.faa.gov/' },
} as const;

/** The Excel report holds no positions, no distances between airports, no terminal grants and no live data. */
export const REPORT_SOURCES: Source[] = Object.values(SOURCES).filter((s) => s !== SOURCES.locations && s !== SOURCES.grants && s !== SOURCES.live);

/** For questions about where the data comes from. The links are in the sources on the card. */
export const PUBLIC_APIS = [
  { name: SOURCES.traffic.name, gives: 'Passengers and seats of each airport by month: growth, seats filled and size', called: 'When the data is built' },
  { name: SOURCES.locations.name, gives: 'Coordinates of US airports', called: 'When the data is built' },
  { name: SOURCES.runways.name, gives: 'Number and length of runways', called: 'When the data is built' },
  { name: SOURCES.gates.name, gives: 'Number of gates, from a map that volunteers edit', called: 'When the gate table is built' },
  { name: SOURCES.live.name, gives: 'Current delays and closure notices', called: 'Live, during the chat' },
];
export const OFFICIAL_FILES = {
  why: 'Downloaded files, because we found no suitable public API for this data.',
  files: [
    { name: SOURCES.routes.name, gives: 'Routes, airlines, flights, distances and cargo' },
    { name: SOURCES.onTime.name, gives: 'Delays, cancellations and taxi-out time' },
    { name: SOURCES.faa.name, gives: 'Airport categories' },
    { name: SOURCES.capacity.name, gives: 'Hourly runway rates' },
    { name: SOURCES.grants.name, gives: 'Terminal projects that the FAA helped to pay for' },
  ],
};

export const CAVEATS = {
  live: 'This is the situation at one moment. It never changes a score, a rank or a growth limit, because one day does not show lasting congestion.',
  liveScope: 'The FAA lists traffic programs and larger delays only. Single late flights are not shown.',
  liveNotices: 'The FAA lists these notices under "Airport Closures", but many close the airport to some aircraft only, such as unscheduled private flights. Read the notice text.',
  method:
    'Score parts run from 0 to 100 and show the position among primary US airports. Growth compares passengers with the year before and with 2019. Congestion combines departures 15 or more minutes late with average taxi-out time.',
  screening: 'The score measures opportunity, not profit. This is screening, not investment advice.',
  terminal: 'We have no data on how crowded a terminal is. We point to the terminal when demand is strong and we found no runway or legal limit, so this is inferred and never proven.',
  gates: 'Gate counts are approximate. They come from OpenStreetMap, a map that volunteers edit, and we correct them where we found a published count. Averages per gate hide busy hours and the size of aircraft. Aircraft parked at the busiest time come from the reported domestic flights of the larger US airlines, so other flights are missing, and an aircraft can also park away from a gate. Gate use can change the confidence in a terminal limit, but never the score, the rank or the limit itself.',
  grants: 'A grant shows that the FAA supported terminal work. The list does not say whether the work is finished, and it does not prove that the terminal limits growth. Airports can also build with other money, so an airport without a grant may have a project too. Grants never change the score or the confidence.',
  onTime: 'Delay data covers domestic flights of the larger US airlines only.',
  shutdown: 'The FAA ordered temporary flight cuts at 40 busy airports from 7 to 17 November 2025, inside this period.',
  gaps: 'Some airlines have missing reports, so totals at this airport are understated.',
  operating: 'Passengers belong to the airline that flew the plane, so regional partners of a large airline appear under their own names.',
  baseline2019: `Airports with fewer than ${MIN_2019_PASSENGERS.toLocaleString('en-US')} departing passengers in 2019 are left out of this list, because growth from almost nothing gives a huge percentage with no meaning. The cutoff is our judgment.`,
  below2019: 'Fewer passengers than in 2019 is a sign against large unmet demand, although limits on flights can also hold traffic down.',
  causes: 'Delay causes are shares of delay minutes, for flights that arrived 15 or more minutes late. Severe weather is separate from ordinary bad weather, which counts under the air traffic system.',
  destinations: 'A destination counts when it had at least 52 flights in the period, about one a week.',
  cargo: 'Cargo is freight and mail in short tons of 2,000 pounds, on cargo and passenger flights. It is counted on every flight, so cargo that stays on a plane during a fuel stop counts as both arriving and departing. This matters most at Anchorage.',
  cargoRoutes: 'Cargo is freight and mail in short tons of 2,000 pounds. Only cargo flights are listed here, although passenger flights carry cargo too.',
  cargoList: 'Only airports with regular airline service are listed, so airports used mainly by cargo airlines can be missing.',
  runwayLength: 'Runway length is the physical length in feet, from FAA data of November 2026. Water landing lanes are included. The usable length can be shorter, and the length alone does not show which aircraft can use a runway.',
  segments: 'Passengers are counted on each flight, including those who connect.',
} as const;

export const round = (n: number | null, digits = 1): number | null => (n === null ? null : Number(n.toFixed(digits)));
export const share = (part: number, whole: number) => (whole > 0 ? round((100 * part) / whole) : null);
export const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

/** Share of departures longer than each distance, for some flight types. */
export function longerThan(rows: readonly DistanceRow[], types: readonly DistanceRow['flightType'][], cutoffs: readonly number[]) {
  const chosen = rows.filter((r) => types.includes(r.flightType));
  const total = sum(chosen.map((r) => r.departures));
  return {
    departures: total,
    departuresWithUnknownDistance: sum(chosen.filter((r) => r.distance === null).map((r) => r.departures)),
    shares: cutoffs.map((miles) => {
      const longer = sum(chosen.filter((r) => (r.distance ?? 0) > miles).map((r) => r.departures));
      return { overMiles: miles, departures: longer, percent: share(longer, total) };
    }),
  };
}

/** One flight a week over the period. Fewer flights are charters or one-offs, not a regular destination. */
export const REGULAR_FLIGHTS = 52;

export const FLIGHT_GROUPS = {
  passenger: ['passenger'],
  cargo: ['cargo'],
  all: ['passenger', 'cargo', 'other'],
} as const satisfies Record<string, readonly DistanceRow['flightType'][]>;
