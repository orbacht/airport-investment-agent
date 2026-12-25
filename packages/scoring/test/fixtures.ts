import type { AirportMetrics } from '../src/types.ts';

/** A healthy, growing airport with room on its runways. */
export const airport = (over: Partial<AirportMetrics> = {}): AirportMetrics => ({
  code: 'AAA',
  faaCode: 'AAA',
  name: 'Test Airport',
  city: 'Test',
  state: 'TS',
  tier: 1,
  hubSize: 'medium',
  passengers: 3_000_000,
  passengerDepartures: 30_000,
  growthLastYearPct: 3,
  growthSince2019Pct: 15,
  loadFactorPct: 82,
  lateDeparturesPct: 20,
  taxiOutMinutes: 15,
  nasDelaySharePct: 15,
  onTimeCoveragePct: 90,
  dailyOperations: 320,
  runwayCount: 2,
  instrumentRate: 60,
  capacityProfileYear: 2018,
  missingReportsPct: 0,
  ...over,
});
