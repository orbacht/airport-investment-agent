import type { DuckDBConnection } from '@duckdb/node-api';
import type { AirportMetrics } from './types.ts';

/** Last 12 months present in the BTS airport summary API, the route data and the on-time data. */
export const WINDOW = { from: '2025-09', to: '2026-08' } as const;
export const PRIOR_WINDOW = { from: '2024-09', to: '2025-08' } as const;

const DAYS_IN_WINDOW = 365;
/** BTS reports pounds. A short ton is 2,000 pounds. */
export const POUNDS_PER_TON = 2000;
const key = (month: string) => Number(month.replace('-', ''));
const within = (w: { from: string; to: string }) =>
  `year::INTEGER * 100 + month BETWEEN ${key(w.from)} AND ${key(w.to)}`;

/**
 * All tier 1 and tier 2 airports. Tier 3 is never scored.
 * Passengers and seats come from the BTS API, and nothing replaces them when the API has no row.
 * The API counts departures of cargo flights too, so departures come from the route file.
 */
const SQL = `
WITH traffic AS (
  SELECT airport AS code,
    sum(passengers) FILTER (${within(WINDOW)}) AS passengers,
    sum(seats) FILTER (${within(WINDOW)}) AS seats,
    sum(passengers) FILTER (${within(PRIOR_WINDOW)}) AS passengers_prior,
    sum(passengers) FILTER (year = 2019) AS passengers_2019
  FROM bts_airport_summary GROUP BY 1
), passenger_flights AS (
  SELECT origin AS code, sum(departures_performed) AS departures
  FROM routes_monthly_clean WHERE flight_type = 'passenger' AND ${within(WINDOW)} GROUP BY 1
), all_flights AS (
  SELECT origin AS code, sum(departures_performed) AS departures
  FROM routes_monthly_clean WHERE ${within(WINDOW)} GROUP BY 1
), cargo_out AS (
  SELECT origin AS code, sum(freight_lb + mail_lb) / ${POUNDS_PER_TON} AS tons
  FROM routes_monthly_clean WHERE ${within(WINDOW)} GROUP BY 1
), cargo_in AS (
  SELECT destination AS code, sum(freight_lb + mail_lb) / ${POUNDS_PER_TON} AS tons
  FROM routes_monthly_clean WHERE ${within(WINDOW)} GROUP BY 1
), ontime AS (
  SELECT airport AS code,
    sum(departures_with_delay_data) AS flights,
    100.0 * sum(departures_delayed_15) / nullif(sum(departures_with_delay_data), 0) AS late,
    1.0 * sum(taxi_out_minutes) / nullif(sum(departures_with_taxi_data), 0) AS taxi,
    100.0 * sum(arrival_delay_cause_nas_minutes) / nullif(sum(
      arrival_delay_cause_carrier_minutes + arrival_delay_cause_weather_minutes + arrival_delay_cause_nas_minutes
      + arrival_delay_cause_security_minutes + arrival_delay_cause_late_aircraft_minutes), 0) AS nas
  FROM ontime_monthly WHERE ${within(WINDOW)} GROUP BY 1
), rates AS (
  SELECT airport AS code, max(rate_high) FILTER (weather = 'instrument') AS instrument, max(document_year) AS year
  FROM capacity_profiles GROUP BY 1
), gaps AS (
  -- 'replaced' means other airlines report those flights now, so nothing is missing.
  SELECT airport AS code, sum(departures_last_reported) AS departures
  FROM coverage_gaps WHERE reason <> 'replaced' AND ${within(WINDOW)} GROUP BY 1
)
SELECT a.code, a.faa_code AS "faaCode", a.name, a.city, a.state, a.tier, a.hub_size AS "hubSize",
  t.passengers::DOUBLE AS passengers,
  t.passengers_2019::DOUBLE AS passengers2019,
  p.departures::DOUBLE AS "passengerDepartures",
  (100.0 * t.passengers / nullif(t.passengers_prior, 0) - 100)::DOUBLE AS "growthLastYearPct",
  (100.0 * t.passengers / nullif(t.passengers_2019, 0) - 100)::DOUBLE AS "growthSince2019Pct",
  (100.0 * t.passengers / nullif(t.seats, 0))::DOUBLE AS "loadFactorPct",
  o.late::DOUBLE AS "lateDeparturesPct",
  o.taxi::DOUBLE AS "taxiOutMinutes",
  o.nas::DOUBLE AS "nasDelaySharePct",
  least(100, 100.0 * o.flights / nullif(p.departures, 0))::DOUBLE AS "onTimeCoveragePct",
  (2.0 * f.departures / ${DAYS_IN_WINDOW})::DOUBLE AS "dailyOperations",
  a.runway_count AS "runwayCount",
  a.longest_runway_ft AS "longestRunwayFeet",
  co.tons::DOUBLE AS "cargoOutTons",
  ci.tons::DOUBLE AS "cargoInTons",
  r.instrument::INTEGER AS "instrumentRate",
  r.year::INTEGER AS "capacityProfileYear",
  coalesce(100.0 * g.departures / nullif(g.departures + f.departures, 0), 0)::DOUBLE AS "missingReportsPct"
FROM airports a
LEFT JOIN traffic t USING (code)
LEFT JOIN passenger_flights p USING (code)
LEFT JOIN all_flights f USING (code)
LEFT JOIN cargo_out co USING (code)
LEFT JOIN cargo_in ci USING (code)
LEFT JOIN ontime o USING (code)
LEFT JOIN rates r USING (code)
LEFT JOIN gaps g USING (code)
WHERE a.tier IN (1, 2)
ORDER BY a.code`;

export async function loadMetrics(db: DuckDBConnection): Promise<AirportMetrics[]> {
  const result = await db.runAndReadAll(SQL);
  return result.getRowObjects() as unknown as AirportMetrics[];
}
