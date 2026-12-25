import { WINDOW } from '@airport-agent/scoring/metrics';
import type { DistanceRow } from './airports.ts';

/** Period, sources and caveats that go with every result, in the chat and in the Excel report. */
export const PERIOD = `${WINDOW.from} to ${WINDOW.to}`;

export type Source = { name: string; url: string };

export const SOURCES = {
  routes: { name: 'BTS T-100 Segment (All Carriers)', url: 'https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FMG&QO_fu146_anzr=Nv4%20Pn44vr45' },
  onTime: { name: 'BTS Airline On-Time Performance', url: 'https://www.transtats.bts.gov/Tables.asp?QO_VQ=EFD' },
  faa: { name: 'FAA NPIAS 2027-2031, Appendix A', url: 'https://www.faa.gov/airports/planning_capacity/npias/2027/NPIAS-2027-2031-App-A.xlsx' },
  capacity: { name: 'FAA Airport Capacity Profiles', url: 'https://www.faa.gov/airports/planning_capacity/profiles' },
} as const;

export const CAVEATS = {
  method:
    'Score parts run from 0 to 100 and show the position among primary US airports. Growth compares passengers with the year before and with 2019. Congestion combines departures 15 or more minutes late with average taxi-out time.',
  screening: 'The score measures opportunity, not profit. This is screening, not investment advice.',
  terminal: 'No source has gate or terminal data, so a terminal limit is inferred and never proven.',
  onTime: 'Delay data covers domestic flights of the larger US airlines only.',
  shutdown: 'The FAA ordered temporary flight cuts at 40 busy airports from 7 to 17 November 2025, inside this period.',
  gaps: 'Some airlines have missing reports, so totals at this airport are understated.',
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

export const FLIGHT_GROUPS = {
  passenger: ['passenger'],
  cargo: ['cargo'],
  all: ['passenger', 'cargo', 'other'],
} as const satisfies Record<string, readonly DistanceRow['flightType'][]>;
