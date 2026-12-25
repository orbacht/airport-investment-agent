import { type Diagnosis, diagnose, OPERATING_HOURS, THRESHOLDS } from './diagnose.ts';
import type { AirportMetrics } from './types.ts';

export interface Assumptions {
  /** Extra passenger flights that depart each day. Each one also adds an arrival. */
  dailyDepartures: number;
  seatsPerFlight: number;
  loadFactorPct: number;
}

/**
 * overLimit and nearLimit: compared with a yearly passenger limit. rule: an official rule limits flights.
 * overRunway, tight and fits: compared with the poor-weather runway rate. unknown: no FAA rate.
 */
export type Verdict = 'overLimit' | 'nearLimit' | 'rule' | 'overRunway' | 'tight' | 'fits' | 'unknown';

export interface Simulation {
  addedPassengers: number;
  addedPassengersPct: number | null;
  runwayUse: {
    nowPct: number;
    thenPct: number;
    /** Extra daily departures before use reaches the threshold that counts as a runway limit. */
    roomForDepartures: number;
  } | null;
  /** Use of a yearly passenger limit, where one exists. */
  limitUse: { nowPct: number; thenPct: number } | null;
  verdict: Verdict;
  diagnosis: Diagnosis;
}

const DAYS = 365;

/** Starting values: the airport's own average flight in the data period. Null when it is unknown. */
export function currentFlight(a: AirportMetrics): Assumptions | null {
  if (!a.passengers || !a.passengerDepartures || !a.loadFactorPct) return null;
  return {
    dailyDepartures: a.passengerDepartures / DAYS,
    seatsPerFlight: a.passengers / (a.loadFactorPct / 100) / a.passengerDepartures,
    loadFactorPct: a.loadFactorPct,
  };
}

/**
 * What extra flights would mean, if airlines flew them. This is arithmetic on the user's
 * assumptions, not a forecast. It cannot say whether the terminal has room, because no source does.
 */
export function simulate(a: AirportMetrics, input: Assumptions): Simulation {
  const { dailyDepartures, seatsPerFlight, loadFactorPct } = input;
  if ([dailyDepartures, seatsPerFlight, loadFactorPct].some((v) => !Number.isFinite(v) || v < 0) || loadFactorPct > 100) {
    throw new RangeError('Assumptions must be zero or more, and flights cannot be more than 100% full.');
  }
  const diagnosis = diagnose(a);
  const addedPassengers = dailyDepartures * DAYS * seatsPerFlight * (loadFactorPct / 100);

  let runwayUse: Simulation['runwayUse'] = null;
  if (diagnosis.runwayUsePct !== null && a.instrumentRate) {
    const flightsPerPoint = (a.instrumentRate * OPERATING_HOURS) / 100;
    runwayUse = {
      nowPct: diagnosis.runwayUsePct,
      thenPct: diagnosis.runwayUsePct + (2 * dailyDepartures) / flightsPerPoint,
      roomForDepartures: Math.max(0, Math.floor(((THRESHOLDS.runwayUsePct - diagnosis.runwayUsePct) * flightsPerPoint) / 2)),
    };
  }

  // The limit counts arriving and departing passengers. We only count departing ones.
  const yearly = diagnosis.limit?.annualPassengers;
  const limitUse =
    yearly && a.passengers !== null
      ? { nowPct: (200 * a.passengers) / yearly, thenPct: (200 * (a.passengers + addedPassengers)) / yearly }
      : null;

  let verdict: Verdict;
  if (limitUse && limitUse.thenPct > 100) verdict = 'overLimit';
  else if (diagnosis.limit && !yearly) verdict = 'rule';
  else if (runwayUse && runwayUse.thenPct > 100) verdict = 'overRunway';
  else if (limitUse && limitUse.thenPct >= THRESHOLDS.limitUsePct) verdict = 'nearLimit';
  else if (!runwayUse) verdict = 'unknown';
  else verdict = runwayUse.thenPct >= THRESHOLDS.runwayUsePct ? 'tight' : 'fits';

  return {
    addedPassengers,
    addedPassengersPct: a.passengers ? (100 * addedPassengers) / a.passengers : null,
    runwayUse,
    limitUse,
    verdict,
    diagnosis,
  };
}
