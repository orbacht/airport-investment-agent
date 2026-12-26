import { GATE_MARGIN, type GateUse, gateUse } from './gates.ts';
import { OPERATING_LIMITS, type OperatingLimit } from './limits.ts';
import type { AirportMetrics, Confidence } from './types.ts';

export type Bottleneck = 'regulation' | 'runway' | 'demand' | 'terminal' | 'unclear';

/** Judgment calls. Each one is shown to the user as part of the evidence. */
export const THRESHOLDS = {
  /** Share of an official passenger limit that counts as close to it. */
  limitUsePct: 85,
  /** Average use of the poor-weather runway rate over a 16-hour day. */
  runwayUsePct: 70,
  /** Flights per runway per hour, for airports without an FAA capacity profile. */
  flightsPerRunwayHour: 10,
  /**
   * Flights per hour at the whole airport. Up to here the runways are taken as not the limit, even without an FAA rate.
   * The lowest poor-weather rate in the FAA profiles is more than four times as high.
   */
  quietFlightsPerHour: 10,
  taxiOutMinutes: 20,
  nasDelaySharePct: 30,
  /** Passengers against 2019. Below this the airport has already handled much more. */
  belowBaselinePct: -10,
  weakLoadFactorPct: 65,
  strongLoadFactorPct: 75,
  /** Growth needed to call demand strong: since 2019, and no sharp drop in the last year. */
  growthSince2019Pct: 5,
  steadyGrowthPct: -3,
} as const;

export const OPERATING_HOURS = 16;
/** Poor-weather flights per hour on the one runway of San Diego, from its FAA profile. Used for comparison in the evidence. */
export const SINGLE_RUNWAY_RATE = 48;

export interface Diagnosis {
  code: string;
  bottleneck: Bottleneck;
  /** What construction can be expected to do. */
  meaning: string;
  confidence: Confidence;
  evidence: string[];
  limit: OperatingLimit | null;
  runwayUsePct: number | null;
}

const MEANING: Record<Bottleneck, string> = {
  regulation: 'A legal limit restricts growth. Construction alone will not add passengers.',
  runway: 'Runways or airspace limit growth. A new terminal alone would add few flights.',
  demand: 'Traffic is well below its 2019 level or flights are not full, so the data does not support building more capacity now.',
  terminal: 'Demand is strong and no runway or legal limit was found, so the terminal or gates are the likely limit.',
  unclear: 'The data does not point to one clear limit.',
};

/**
 * Infers what limits growth. The first matching rule wins, from the limit that money cannot fix to
 * the one it can. No source shows how full a terminal is, so "terminal" is reached by elimination and
 * never has high confidence. Gate use can only raise or lower the confidence, not the result.
 */
export function diagnose(a: AirportMetrics): Diagnosis {
  const T = THRESHOLDS;
  const limit = OPERATING_LIMITS.find((l) => l.code === a.code) ?? null;
  const flightsPerHour = a.dailyOperations === null ? null : a.dailyOperations / OPERATING_HOURS;
  const runwayUsePct = flightsPerHour === null || !a.instrumentRate ? null : (100 * flightsPerHour) / a.instrumentRate;
  const perRunway = flightsPerHour === null || !a.runwayCount ? null : flightsPerHour / a.runwayCount;
  const quiet = flightsPerHour !== null && flightsPerHour <= T.quietFlightsPerHour;
  const evidence: string[] = [];
  const result = (bottleneck: Bottleneck, confidence: Confidence): Diagnosis => ({
    code: a.code,
    bottleneck,
    meaning: MEANING[bottleneck],
    confidence,
    evidence,
    limit,
    runwayUsePct,
  });

  if (limit) evidence.push(limit.summary);

  // 1. A legal limit that current traffic is close to.
  if (limit?.annualPassengers && a.passengers !== null) {
    // The limit counts arriving and departing passengers. We only count departing ones.
    const usePct = (200 * a.passengers) / limit.annualPassengers;
    evidence.push(`By this tool's own estimate, not an airport figure, traffic is at ${usePct.toFixed(0)}% of that limit. The limit counts arrivals too, so departing passengers are counted twice.`);
    if (usePct >= T.limitUsePct) return result('regulation', 'high');
  }

  // 2. Runways or airspace.
  if (runwayUsePct !== null) {
    evidence.push(
      `Flights use about ${runwayUsePct.toFixed(0)}% of the poor-weather runway rate, averaged over ${OPERATING_HOURS} hours (FAA profile from ${a.capacityProfileYear}).`,
    );
  } else if (perRunway !== null) {
    evidence.push(
      `No FAA runway rate is available. Traffic averages ${perRunway.toFixed(1)} flights per runway per hour over ${OPERATING_HOURS} hours.`,
    );
    if (quiet) {
      evidence.push(
        `The whole airport averages ${flightsPerHour!.toFixed(1)} flights an hour. San Diego has a poor-weather rate of ${SINGLE_RUNWAY_RATE} an hour on 1 runway, so runways are unlikely to be the limit here. Private and military flights are not counted.`,
      );
    }
  }
  if (a.taxiOutMinutes !== null) evidence.push(`Average taxi-out time is ${a.taxiOutMinutes.toFixed(1)} minutes.`);
  if (a.nasDelaySharePct !== null) {
    evidence.push(`Air traffic system causes make up ${a.nasDelaySharePct.toFixed(0)}% of late-arrival minutes.`);
  }
  const longTaxi = (a.taxiOutMinutes ?? 0) >= T.taxiOutMinutes;
  const systemDelay = (a.nasDelaySharePct ?? 0) >= T.nasDelaySharePct;
  if (limit?.kind === 'federal') return result('runway', 'high');
  if (runwayUsePct !== null && runwayUsePct >= T.runwayUsePct && (longTaxi || systemDelay)) {
    return result('runway', longTaxi && systemDelay ? 'high' : 'medium');
  }
  if (runwayUsePct === null && (perRunway ?? 0) >= T.flightsPerRunwayHour && longTaxi && systemDelay) {
    return result('runway', 'low');
  }

  // 3. Demand.
  if (a.growthSince2019Pct !== null) evidence.push(`Passengers changed ${signed(a.growthSince2019Pct)} since 2019.`);
  if (a.growthLastYearPct !== null) evidence.push(`Passengers changed ${signed(a.growthLastYearPct)} in the last year.`);
  if (a.loadFactorPct !== null) evidence.push(`Flights were ${a.loadFactorPct.toFixed(1)}% full.`);
  if (a.passengers === null || a.loadFactorPct === null || a.growthLastYearPct === null) return result('unclear', 'low');

  const solid = a.hubSize !== null && a.hubSize !== 'nonhub' && a.missingReportsPct <= 2;
  const since2019 = a.growthSince2019Pct;
  if (since2019 !== null && since2019 <= T.belowBaselinePct && a.growthLastYearPct < 0) {
    // Full flights at a shrinking airport can also mean that airlines moved seats elsewhere.
    return result('demand', solid && a.loadFactorPct < T.strongLoadFactorPct ? 'high' : 'medium');
  }
  if (a.loadFactorPct < T.weakLoadFactorPct) return result('demand', solid ? 'medium' : 'low');

  // 4. Terminal or gates, by elimination.
  const growing = since2019 !== null && since2019 >= T.growthSince2019Pct && a.growthLastYearPct >= T.steadyGrowthPct;
  if (growing && a.loadFactorPct >= T.strongLoadFactorPct) {
    const gates = gateUse(a);
    if (gates) evidence.push(gateEvidence(gates, a.hubSize));
    evidence.push('We have no data on how crowded the terminal is, so this is an inference. A terminal study would need to confirm it.');
    if (gates?.level === 'quiet') return result('terminal', 'low');
    const runwaysRuledOut = a.taxiOutMinutes !== null && (runwayUsePct !== null || quiet);
    return result('terminal', solid && (runwaysRuledOut || gates?.level === 'busy') ? 'medium' : 'low');
  }
  return result('unclear', 'low');
}

function gateEvidence(g: GateUse, hubSize: string | null): string {
  const figures = (x: NonNullable<GateUse['middle']>) =>
    `${(Math.round(x.passengersPerGate / 1000) * 1000).toLocaleString('en-US')} departing passengers a year and ${x.departuresPerGatePerDay.toFixed(1)} departures a day per gate`;
  const own = `The airport has about ${g.gates} gates, with ${figures(g)}.`;
  if (!g.middle) return `${own} The count is from OpenStreetMap. Airports this small are not compared, because one missing gate changes the result.`;
  const middle = `The middle ${hubSize} hub has ${figures(g.middle)}.`;
  if (!g.published) return `${own} ${middle} The count is from OpenStreetMap only, so it does not change the confidence.`;
  if (g.level === null) return `${own} ${middle} The map and the published count lead to different results, so gate use does not change the confidence.`;
  if (g.level === 'busy') return `${own} ${middle} Both are at least ${GATE_MARGIN * 100}% higher here, so busy gates support a terminal limit.`;
  if (g.level === 'quiet') return `${own} ${middle} Both are at least ${GATE_MARGIN * 100}% lower here, so the gates do not look full. This lowers the confidence in a terminal limit.`;
  return `${own} ${middle} This is no clear sign for or against a terminal limit.`;
}

const signed = (n: number) => `${n > 0 ? '+' : ''}${n.toFixed(1)}%`;
