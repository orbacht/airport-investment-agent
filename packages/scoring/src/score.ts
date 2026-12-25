import type { AirportMetrics, Confidence } from './types.ts';

export const COMPONENTS = ['growth', 'loadFactor', 'congestion', 'scale'] as const;
export type Component = (typeof COMPONENTS)[number];
export type Weights = Record<Component, number>;

/** Judgment calls, not derived values. */
export const DEFAULT_WEIGHTS: Readonly<Weights> = { growth: 30, loadFactor: 25, congestion: 25, scale: 20 };

export interface ComponentScores {
  metrics: AirportMetrics;
  /** 0 to 100, or null when the data is missing. */
  components: Record<Component, number | null>;
  confidence: Confidence;
  confidenceReasons: string[];
}

export interface ScoredAirport extends ComponentScores {
  /** 0 to 100. Measures opportunity, not profit. Null when there is too little data. */
  score: number | null;
  /** Lowest and highest possible score, if the missing components were 0 or 100. */
  scoreRange: { low: number; high: number } | null;
}

export interface RankedAirport extends ScoredAirport {
  score: number;
  rank: number;
}

/**
 * Turns measured values into component scores. Each value becomes its position among all tier 1
 * airports: 80 means higher than about 80% of them. Outliers therefore cannot dominate a score.
 */
export function scoreComponents(airports: readonly AirportMetrics[]): ComponentScores[] {
  const peers = airports.filter((a) => a.tier === 1);
  const position = (field: keyof AirportMetrics) => {
    const sorted = peers
      .map((a) => a[field])
      .filter((v): v is number => typeof v === 'number')
      .sort((a, b) => a - b);
    return (a: AirportMetrics) => percentile(sorted, a[field] as number | null);
  };
  const lastYear = position('growthLastYearPct');
  const since2019 = position('growthSince2019Pct');
  const loadFactor = position('loadFactorPct');
  const late = position('lateDeparturesPct');
  const taxi = position('taxiOutMinutes');
  const passengers = position('passengers');

  return airports.map((a) => ({
    metrics: a,
    components: {
      growth: average(lastYear(a), since2019(a)),
      loadFactor: loadFactor(a),
      congestion: average(late(a), taxi(a)),
      scale: passengers(a),
    },
    ...confidence(a),
  }));
}

/** Weighted average. Missing components are left out and the other weights are scaled up. */
export function applyWeights(airport: ComponentScores, weights: Weights = DEFAULT_WEIGHTS): ScoredAirport {
  const total = checkWeights(weights);
  let sum = 0;
  let known = 0;
  for (const c of COMPONENTS) {
    const value = airport.components[c];
    if (value === null) continue;
    sum += value * weights[c];
    known += weights[c];
  }
  // With less than half of the weight known, a score would mostly be a guess.
  if (known * 2 < total) return { ...airport, score: null, scoreRange: null };
  return {
    ...airport,
    score: round1(sum / known),
    scoreRange: { low: round1(sum / total), high: round1((sum + 100 * (total - known)) / total) },
  };
}

/** Highest score first. Equal scores share a rank and are listed by code. Airports without a score are left out. */
export function rankAirports(airports: readonly ComponentScores[], weights: Weights = DEFAULT_WEIGHTS): RankedAirport[] {
  const scored = airports
    .map((a) => applyWeights(a, weights))
    .filter((a): a is ScoredAirport & { score: number } => a.score !== null)
    .sort((a, b) => b.score - a.score || (a.metrics.code < b.metrics.code ? -1 : 1));
  const scores = scored.map((a) => a.score);
  return scored.map((a) => ({ ...a, rank: scores.indexOf(a.score) + 1 }));
}

export interface RankStability {
  code: string;
  rank: number;
  bestRank: number;
  worstRank: number;
}

/** Ranks again after moving each weight up and down by 10 points, and with equal weights. */
export function rankStability(airports: readonly ComponentScores[], weights: Weights = DEFAULT_WEIGHTS): RankStability[] {
  const total = checkWeights(weights);
  const base = Object.fromEntries(COMPONENTS.map((c) => [c, (weights[c] * 100) / total])) as Weights;
  const variants: Weights[] = [{ growth: 25, loadFactor: 25, congestion: 25, scale: 25 }];
  for (const c of COMPONENTS) {
    for (const change of [-10, 10]) {
      const target = Math.min(100, Math.max(0, base[c] + change));
      const others = 100 - base[c];
      if (others === 0) continue;
      variants.push(
        Object.fromEntries(COMPONENTS.map((k) => [k, k === c ? target : (base[k] * (100 - target)) / others])) as Weights,
      );
    }
  }
  const runs = variants.map((v) => new Map(rankAirports(airports, v).map((a) => [a.metrics.code, a.rank])));
  return rankAirports(airports, weights).map(({ metrics: { code }, rank }) => {
    const ranks = [rank, ...runs.flatMap((run) => run.get(code) ?? [])];
    return { code, rank, bestRank: Math.min(...ranks), worstRank: Math.max(...ranks) };
  });
}

function checkWeights(weights: Weights): number {
  const values = COMPONENTS.map((c) => weights[c]);
  if (values.some((v) => !Number.isFinite(v) || v < 0)) throw new RangeError('Weights must be zero or more.');
  const total = values.reduce((a, b) => a + b, 0);
  if (total === 0) throw new RangeError('At least one weight must be above zero.');
  return total;
}

function confidence(a: AirportMetrics): Pick<ComponentScores, 'confidence' | 'confidenceReasons'> {
  const severe: string[] = [];
  const minor: string[] = [];
  if (a.tier === 2) severe.push('Fewer than 10,000 boardings a year, so small changes move the score a lot.');
  if (a.passengers === null) severe.push('No route data.');
  if (a.lateDeparturesPct === null) severe.push('No on-time data, so congestion is not scored.');
  else if ((a.onTimeCoveragePct ?? 0) < 50) minor.push('On-time data covers less than half of the passenger flights.');
  if (a.tier === 1 && a.hubSize === 'nonhub') minor.push('Small airport, so one airline can change the figures.');
  if (a.growthSince2019Pct === null) minor.push('No 2019 baseline.');
  if (a.missingReportsPct > 2) minor.push('Some airlines have missing reports, so totals are understated.');
  const level = severe.length > 0 || minor.length > 1 ? 'low' : minor.length === 1 ? 'medium' : 'high';
  return { confidence: level, confidenceReasons: [...severe, ...minor] };
}

/** Share of the sorted values below the given value. Ties count half. */
function percentile(sorted: readonly number[], value: number | null): number | null {
  if (value === null || sorted.length === 0) return null;
  let below = 0;
  let equal = 0;
  for (const v of sorted) {
    if (v < value) below++;
    else if (v === value) equal++;
    else break;
  }
  return (100 * (below + equal / 2)) / sorted.length;
}

function average(...values: (number | null)[]): number | null {
  const known = values.filter((v): v is number => v !== null);
  return known.length === 0 ? null : known.reduce((a, b) => a + b, 0) / known.length;
}

const round1 = (n: number) => Math.round(n * 10) / 10;
