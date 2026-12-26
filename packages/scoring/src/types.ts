export type Confidence = 'high' | 'medium' | 'low';

/** One airport's measured values. NULL means not available, never zero. */
export interface AirportMetrics {
  code: string;
  faaCode: string | null;
  name: string;
  city: string | null;
  state: string | null;
  tier: 1 | 2;
  hubSize: string | null;
  /** Departing passengers in the comparison window. */
  passengers: number | null;
  /** Passenger flights that departed in the comparison window. */
  passengerDepartures: number | null;
  /** Change against the 12 months before the window, as a percentage. */
  growthLastYearPct: number | null;
  /** Departing passengers in calendar year 2019. */
  passengers2019: number | null;
  /** Change against calendar year 2019, as a percentage. */
  growthSince2019Pct: number | null;
  loadFactorPct: number | null;
  /** Domestic flights of the larger US airlines only. */
  lateDeparturesPct: number | null;
  taxiOutMinutes: number | null;
  /** Share of late-arrival minutes that BTS assigns to the national aviation system. */
  nasDelaySharePct: number | null;
  /** Passenger departures that have on-time data, as a percentage. */
  onTimeCoveragePct: number | null;
  /** Average takeoffs and landings per day, all flight types. */
  dailyOperations: number | null;
  runwayCount: number | null;
  /** Physical length. Not used in the score. */
  longestRunwayFeet: number | null;
  /** Freight and mail in short tons over the comparison window. Not used in the score. */
  cargoOutTons: number | null;
  cargoInTons: number | null;
  /** Highest published hourly runway rate in poor weather, from the FAA profile. */
  instrumentRate: number | null;
  capacityProfileYear: number | null;
  /** Estimated departures missing because an airline did not report, as a percentage. */
  missingReportsPct: number;
}
