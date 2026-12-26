import table from './gates.json' with { type: 'json' };
import parked from './parked.json' with { type: 'json' };
import type { AirportMetrics } from './types.ts';

/**
 * How busy the gates of an airport are, against airports of the same size class.
 *
 * Counts come from OpenStreetMap (gates.json, written by buildGates.ts), because no official source
 * lists the gates of all airports. The map can be outdated or incomplete, so gate use may change the
 * confidence in a terminal limit only where a published count supports the same result.
 */
export interface PublishedGates {
  /** The same number twice, or a range where sources differ. */
  low: number;
  high: number;
  basis: string;
  url: string;
}

const same = (count: number, basis: string, url: string): PublishedGates => ({ low: count, high: count, basis, url });

/** Looked up by hand on 26 December 2026, for airports where the gates could change the confidence or where the map looked wrong. */
export const PUBLISHED_GATES: Readonly<Record<string, PublishedGates>> = {
  ATW: same(10, 'FAA grant list for 2024', 'https://www.faa.gov/sites/faa.gov/files/2024-02/FY2024_ATP_Approved_Selections_rev.pdf'),
  AUS: same(34, 'Airport guide', 'https://airportmaphq.com/austin-airport-map-terminal.html'),
  BNA: same(53, 'Airport guide', 'https://www.airportallinfo.com/bna-airport/'),
  CAE: { low: 10, high: 15, basis: 'Airport guide with two different counts', url: 'https://www.ifly.com/airports/columbia-metropolitian-airport' },
  CHS: same(18, 'Wikipedia, 8 and 10 gates in two concourses', 'https://en.wikipedia.org/wiki/Charleston_International_Airport'),
  // Read only as an excerpt in a search result, because the site refused our requests. The map shows 13 too.
  CID: same(13, 'Local newspaper', 'https://www.thegazette.com/?p=395284'),
  DSM: { low: 12, high: 13, basis: 'Builder of the new terminal and trade press', url: 'https://www.weitz.com/?p=9323' },
  EYW: same(8, 'Trade press', 'https://airwaysmag.com/new-post/key-west-airport-concourse-glass-jet-bridges'),
  GRR: { low: 22, high: 23, basis: 'Airport website and Wikipedia', url: 'https://flyford.org/elevate/project-highlights/' },
  HVN: same(3, 'FAA decision of 2023: a new terminal with 4 gates adds 1', 'https://flytweed.com/wp-content/uploads/2026/02/HVN-Runway-Ext-and-Terminal-FONSI-ROD-signed-21DEC2023.pdf'),
  IAD: { low: 126, high: 135, basis: 'Airport website and airport guide', url: 'https://flydulles.com/about-dulles-international' },
  IAH: same(130, 'Trade press', 'https://exhibitcitynews.com/?p=56146'),
  ICT: same(12, 'City tourism office', 'https://www.visitwichita.com/visitor-info/transportation/air-travel/'),
  JAC: same(11, 'Wikipedia', 'https://en.wikipedia.org/wiki/Jackson_Hole_Airport'),
  JAX: same(20, 'Wikipedia', 'https://en.wikipedia.org/wiki/Jacksonville_International_Airport'),
  LBB: { low: 9, high: 12, basis: 'Airport guides that differ', url: 'https://airport.flights/airport/lbb' },
  LEX: same(10, 'Terminal plan of the airport', 'https://www.bluegrassairport.com/wp-content/uploads/2026/03/Compressed-for-Web-LEX-TAP-REPORT-20251217_FINAL.pdf'),
  MDT: same(12, 'Airport website', 'https://www.flyhia.com/?p=125'),
  MEM: same(23, 'Local television news', 'https://www.actionnews5.com/2022/02/15/modernized-concourse-b-opens-memphis-international-airport/'),
  MSN: same(16, 'Wikipedia', 'https://en.wikipedia.org/wiki/Dane_County_Regional_Airport'),
  MSO: { low: 7, high: 8, basis: 'Local news', url: 'https://missoulacurrent.com/missoula-airport-concourse-3/' },
  ORF: { low: 24, high: 27, basis: 'Our count from gate numbers on Wikipedia, because some gates are closed', url: 'https://en.wikipedia.org/wiki/Norfolk_International_Airport' },
  RDU: same(45, 'Wikipedia', 'https://en.wikipedia.org/wiki/Raleigh%E2%80%93Durham_International_Airport'),
  ROC: same(21, 'Airport website', 'https://www.rocairport.com/info'),
  RSW: { low: 27, high: 28, basis: 'Wikipedia, which gives both counts', url: 'https://en.wikipedia.org/wiki/Southwest_Florida_International_Airport' },
  SYR: { low: 22, high: 23, basis: 'Our count from gate numbers on the airport website', url: 'https://syrairport.org/?p=1262' },
  TPA: { low: 58, high: 59, basis: 'Fact sheet of the airport and an airport directory', url: 'https://www.tampaairport.com/sites/default/files/2026-06/tpa_facts.pdf' },
  VPS: same(14, 'Airport website and Wikipedia', 'https://en.wikipedia.org/wiki/Destin%E2%80%93Fort_Walton_Beach_Airport'),
};

/** A judgment call: both measures must be at least this far from the middle of the size class. */
export const GATE_MARGIN = 0.1;

export interface GateUse {
  /** Our best count: the map count, moved into the published range where there is one. */
  gates: number;
  mapped: number;
  published: PublishedGates | null;
  passengersPerGate: number;
  departuresPerGatePerDay: number;
  /** The middle airport of the same size class. Null for airports smaller than a small hub. */
  middle: { passengersPerGate: number; departuresPerGatePerDay: number } | null;
  /** Null when the counts disagree, no published count confirms the map, or there is no size class to compare with. */
  level: 'busy' | 'typical' | 'quiet' | null;
}

const MAPPED: Readonly<Record<string, number>> = table.mapped;
const MIDDLE: Readonly<Record<string, NonNullable<GateUse['middle']>>> = table.middle;

export function bestCount(mapped: number, published: PublishedGates | null | undefined): number {
  return published ? Math.min(Math.max(mapped, published.low), published.high) : mapped;
}

/** Null when the map shows no gates or the airport has no passenger figures. */
export function gateUse(a: Pick<AirportMetrics, 'code' | 'hubSize' | 'passengers' | 'passengerDepartures'>): GateUse | null {
  const mapped = MAPPED[a.code];
  if (!mapped || a.passengers === null || a.passengerDepartures === null) return null;
  const { passengers, passengerDepartures } = a;
  const published = PUBLISHED_GATES[a.code] ?? null;
  const middle = MIDDLE[a.hubSize ?? ''] ?? null;
  const per = (gates: number) => ({ passengersPerGate: passengers / gates, departuresPerGatePerDay: passengerDepartures / 365 / gates });

  let level: GateUse['level'] = null;
  if (published && middle) {
    const levels = new Set([mapped, published.low, published.high].map((n) => compare(per(n), middle)));
    level = levels.size === 1 ? [...levels][0]! : null;
  }
  const gates = bestCount(mapped, published);
  return { gates, mapped, published, ...per(gates), middle, level };
}

/** Below this share of flights in the delay data, a count of parked aircraft would miss too many. A judgment call. */
export const MIN_PARKED_COVERAGE_PCT = 80;

export interface BusiestTime {
  /** The most aircraft parked at the same time, on the middle day of the period. */
  aircraftParked: number;
  shareOfGatesPct: number;
}

const PARKED: Readonly<Record<string, number>> = parked.typical;

/**
 * Aircraft parked at the busiest time of a typical day, against the gate count (parked.json, written by
 * parked.ts in the data package). Context only: it never changes a score, a rank, a limit or a confidence.
 * Null at airports smaller than a small hub, where too few flights have delay data, or where more aircraft
 * than gates show that the two sources do not fit together.
 */
export function busiestTime(a: Parameters<typeof gateUse>[0] & Pick<AirportMetrics, 'onTimeCoveragePct'>): BusiestTime | null {
  const use = gateUse(a);
  const aircraftParked = PARKED[a.code];
  if (!use?.middle || !aircraftParked || (a.onTimeCoveragePct ?? 0) < MIN_PARKED_COVERAGE_PCT || aircraftParked > use.gates) return null;
  return { aircraftParked, shareOfGatesPct: Math.round((100 * aircraftParked) / use.gates) };
}

function compare(own: NonNullable<GateUse['middle']>, middle: NonNullable<GateUse['middle']>): 'busy' | 'typical' | 'quiet' {
  const ratios = [own.passengersPerGate / middle.passengersPerGate, own.departuresPerGatePerDay / middle.departuresPerGatePerDay];
  if (Math.min(...ratios) >= 1 + GATE_MARGIN) return 'busy';
  if (Math.max(...ratios) <= 1 - GATE_MARGIN) return 'quiet';
  return 'typical';
}
