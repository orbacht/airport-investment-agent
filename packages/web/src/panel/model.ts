import {
  type Assumptions, type Bottleneck, COMPONENTS, type Component, type ComponentScores, currentFlight, DEFAULT_WEIGHTS, diagnose, rankAirports, type RankedAirport,
  REGIONS, type Simulation, THRESHOLDS, type Weights,
} from '@airport-agent/scoring';
import type { PanelData } from '@airport-agent/server/airports';
import { number, oneDecimal } from '../shared.tsx';

export type { PanelData };
export type PanelAirport = PanelData['airports'][number];

export interface Filters {
  /** "all", a region name, or a state code. */
  area: string;
  minPassengers: number;
}

export interface Row {
  airport: RankedAirport;
  position: number;
  /** Places gained against the default weights, within the same selection. */
  moved: number;
  limit: Bottleneck;
}

export const WEIGHT_LABELS: Record<Component, string> = {
  growth: 'Growth',
  loadFactor: 'Load factor',
  congestion: 'Congestion',
  scale: 'Scale',
};

export const hasWeight = (w: Weights) => COMPONENTS.some((c) => w[c] > 0);
export const isDefault = (w: Weights) => COMPONENTS.every((c) => w[c] === DEFAULT_WEIGHTS[c]);

export const regionStates = (area: string): readonly string[] | undefined => (REGIONS as Record<string, readonly string[]>)[area];

export function states(airports: readonly PanelAirport[]): string[] {
  return [...new Set(airports.flatMap((a) => a.metrics.state ?? []))].sort();
}

/**
 * Re-ranks in the browser with the same code the server uses. An airport has no score when the
 * weights rest mostly on data it lacks, and those are counted so that none disappears silently.
 */
export function rankRows(airports: readonly PanelAirport[], weights: Weights, filters: Filters): { rows: Row[]; unranked: number } {
  if (!hasWeight(weights)) return { rows: [], unranked: 0 };
  const region = regionStates(filters.area);
  const wanted = (a: ComponentScores) =>
    (filters.area === 'all' || (region ? region.includes(a.metrics.state ?? '') : a.metrics.state === filters.area)) &&
    (a.metrics.passengers ?? 0) >= filters.minPassengers;
  const selection = airports.filter(wanted);
  const ranked = rankAirports(selection, weights);
  const kept = new Set(ranked.map((a) => a.metrics.code));
  const before = new Map(rankAirports(selection).filter((a) => kept.has(a.metrics.code)).map((a, i) => [a.metrics.code, i + 1]));
  const rows = ranked.map((airport, i) => ({
    airport,
    position: i + 1,
    moved: (before.get(airport.metrics.code) ?? i + 1) - (i + 1),
    limit: diagnose(airport.metrics).bottleneck,
  }));
  return { rows, unranked: selection.length - ranked.length };
}

const weightText = (w: Weights) => COMPONENTS.map((c) => `${WEIGHT_LABELS[c].toLowerCase()} ${w[c]}`).join(', ');

function selectionText({ area, minPassengers }: Filters): string {
  const where = area === 'all' ? 'US airports' : regionStates(area) ? `airports in ${area}` : `airports in the state ${area}`;
  return `${where}${minPassengers > 0 ? ` with at least ${number.format(minPassengers)} departing passengers` : ''}`;
}

/** The chat message that starts an Excel report of the panel's ranking. The agent then asks which data to include. */
export const reportQuestion = (weights: Weights, filters: Filters) =>
  `I want an Excel report for all ${selectionText(filters)}.${isDefault(weights) ? '' : ` Use these weights: ${weightText(weights)}.`}`;

/** The chat message that repeats the panel's ranking, so the agent can explain it. */
export const rankingQuestion = (weights: Weights, filters: Filters) =>
  `Rank ${selectionText(filters)}.${isDefault(weights) ? '' : ` Use these weights: ${weightText(weights)}.`} Which ones stand out, and what limits them?`;

export const label = ({ metrics: m }: PanelAirport) => [m.code, m.city, m.state].filter(Boolean).join(', ');

/** Finds an airport from a finished entry: a code, or else the largest airport whose code, name or city contains the text. */
export function findAirport(airports: readonly PanelAirport[], text: string): PanelAirport | undefined {
  const wanted = text.trim().toLowerCase();
  if (!wanted) return undefined;
  const exact = airports.find((a) => a.metrics.code.toLowerCase() === wanted || label(a).toLowerCase() === wanted);
  return exact ?? airports
    .filter((a) => `${label(a)} ${a.metrics.name}`.toLowerCase().includes(wanted))
    .sort((a, b) => (b.metrics.passengers ?? 0) - (a.metrics.passengers ?? 0))[0];
}

export interface Fields {
  dailyDepartures: number;
  seatsPerFlight: number;
  loadFactorPct: number;
}

/** Starting values are the airport's own averages. The number of flights is only an example. */
export function startingFields(airport: PanelAirport): Fields | null {
  const flight: Assumptions | null = currentFlight(airport.metrics);
  if (!flight) return null;
  return {
    dailyDepartures: Math.max(1, Math.min(10, Math.round(flight.dailyDepartures * 0.1))),
    seatsPerFlight: Math.round(flight.seatsPerFlight),
    // Small reporting errors can put a load factor just above 100%.
    loadFactorPct: Math.min(100, Math.round(flight.loadFactorPct)),
  };
}

export function verdictText(s: Simulation): { title: string; text: string } {
  switch (s.verdict) {
    case 'overLimit':
      return { title: 'Not allowed today', text: 'These flights would pass the yearly passenger limit. The limit would have to change first.' };
    case 'nearLimit':
      return { title: 'Allowed, but close to the legal limit', text: 'Little growth is left under the yearly passenger limit, whatever is built.' };
    case 'rule':
      return { title: 'An official rule limits flights here', text: 'Construction alone does not allow more flights. The rule would have to leave room or change.' };
    case 'overRunway':
      return { title: 'Too many for the runways', text: 'Average use would pass the full poor-weather runway rate.' };
    case 'tight':
      return { title: 'Runways would be tight', text: `Average use would be ${THRESHOLDS.runwayUsePct}% or more, the level we treat as a possible runway limit.` };
    case 'fits':
      return { title: 'Runways have room', text: `Average use would stay below ${THRESHOLDS.runwayUsePct}%. This does not check gates or terminal space.` };
    case 'unknown':
      return { title: 'Runway room is unknown', text: 'The FAA publishes no runway rate for this airport, so we cannot check if the flights fit.' };
  }
}

export const points = (now: number, then: number) => `${oneDecimal.format(now)}% to ${oneDecimal.format(then)}%`;
