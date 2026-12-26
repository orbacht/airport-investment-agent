import type { DuckDBConnection } from '@duckdb/node-api';
import { T100_LAST } from './config.ts';
import { rows } from './db.ts';
import { ontimeMonths, t100Months } from './sources.ts';

export type Row = Record<string, string | number | boolean | null>;

/** `sql` returns the offending rows, so an empty result means the check passes. */
export interface Check {
  name: string;
  /** `error` fails the command. `warn` is printed for review. */
  level: 'error' | 'warn';
  sql: string;
}
export interface CheckResult extends Check {
  count: number;
  sample: Row[];
}

export const KEY_AIRPORTS = ['LAX', 'SNA', 'SFO', 'ANC', 'BOS'];
export const NEW_ENGLAND = ['CT', 'MA', 'ME', 'NH', 'RI', 'VT'];

const values = (list: string[]) => list.map((v) => `('${v}')`).join(', ');
const ym = (m: { year: number; month: number }) => m.year * 100 + m.month;
/** The last 12 months present in both route and on-time data. */
export const WINDOW = { start: ym(t100Months.at(-12)!), end: ym(T100_LAST) };
export const WINDOW_SQL = `year::INT * 100 + month BETWEEN ${WINDOW.start} AND ${WINDOW.end}`;

export const CHECKS: Check[] = [
  {
    name: 'No duplicate route keys',
    level: 'error',
    sql: `SELECT origin, destination, year, month, carrier, flight_type::VARCHAR AS flight_type, count(*)::INT AS copies
      FROM routes_monthly GROUP BY ALL HAVING count(*) > 1`,
  },
  {
    name: 'No duplicate on-time keys',
    level: 'error',
    sql: 'SELECT airport, year, month, count(*)::INT AS copies FROM ontime_monthly GROUP BY ALL HAVING count(*) > 1',
  },
  { name: 'No duplicate airport codes', level: 'error', sql: 'SELECT code, count(*)::INT AS copies FROM airports GROUP BY ALL HAVING count(*) > 1' },
  {
    name: 'No FAA code linked to two airports',
    level: 'error',
    sql: 'SELECT faa_code, count(*)::INT AS copies FROM airports WHERE faa_code IS NOT NULL GROUP BY ALL HAVING count(*) > 1',
  },
  {
    name: 'No negative route values',
    level: 'error',
    sql: `SELECT origin, destination, year, month, carrier FROM routes_monthly
      WHERE departures_performed <= 0 OR seats < 0 OR passengers < 0 OR departures_scheduled < 0 OR distance <= 0 OR freight_lb < 0 OR mail_lb < 0`,
  },
  {
    name: 'No impossible on-time values',
    level: 'error',
    sql: `SELECT airport, year, month FROM ontime_monthly
      WHERE flights_scheduled <= 0 OR flights_cancelled > flights_scheduled OR taxi_out_minutes < 0
        OR departure_delay_minutes < 0 OR departures_delayed_15 > departures_with_delay_data
        OR arrivals_delayed_15 > arrivals_with_delay_data
        OR least(arrival_delay_cause_carrier_minutes, arrival_delay_cause_weather_minutes, arrival_delay_cause_nas_minutes,
                 arrival_delay_cause_security_minutes, arrival_delay_cause_late_aircraft_minutes) < 0`,
  },
  {
    name: 'Every code in routes, on-time, gaps and capacity exists in airports',
    level: 'error',
    sql: `SELECT source, code FROM (
        SELECT 'routes' AS source, origin AS code FROM routes_monthly UNION SELECT 'routes', destination FROM routes_monthly
        UNION SELECT 'ontime', airport FROM ontime_monthly UNION SELECT 'gaps', airport FROM coverage_gaps
        UNION SELECT 'capacity', airport FROM capacity_profiles
      ) WHERE code NOT IN (SELECT code FROM airports)`,
  },
  {
    name: 'Every route has a cargo weight, and runway lengths are positive and agree with the airport',
    level: 'error',
    sql: `SELECT 'weight' AS problem, origin AS airport FROM routes_monthly WHERE freight_lb IS NULL OR mail_lb IS NULL
      UNION ALL SELECT 'length', airport FROM runways WHERE length_ft IS NULL OR length_ft <= 0
      UNION ALL SELECT 'summary', a.code FROM airports a LEFT JOIN (
          SELECT airport, count(*) AS n, max(length_ft) AS longest FROM runways GROUP BY 1) r ON r.airport = a.code
        WHERE a.runway_count IS DISTINCT FROM r.n OR a.longest_runway_ft IS DISTINCT FROM r.longest`,
  },
  {
    name: 'Every route carrier has a name',
    level: 'error',
    sql: 'SELECT DISTINCT carrier FROM routes_monthly WHERE carrier NOT IN (SELECT carrier FROM carriers WHERE name IS NOT NULL)',
  },
  {
    name: 'Every expected month is loaded',
    level: 'error',
    sql: `SELECT 'routes' AS source, m FROM (VALUES ${t100Months.map((m) => `(${ym(m)})`).join(',')}) t(m)
        WHERE m NOT IN (SELECT DISTINCT year::INT * 100 + month FROM routes_monthly)
      UNION ALL
      SELECT 'api', m FROM (VALUES ${t100Months.map((m) => `(${ym(m)})`).join(',')}) t(m)
        WHERE m NOT IN (SELECT DISTINCT year::INT * 100 + month FROM bts_airport_summary)
      UNION ALL
      SELECT 'ontime', m FROM (VALUES ${ontimeMonths.map((m) => `(${ym(m)})`).join(',')}) t(m)
        WHERE m NOT IN (SELECT DISTINCT year::INT * 100 + month FROM ontime_monthly)`,
  },
  {
    name: 'Clean view leaves out every flagged row, and each has a reason and a gap entry',
    level: 'error',
    sql: `SELECT 'in clean view' AS problem, origin, destination, year, month, carrier
        FROM routes_monthly r SEMI JOIN routes_monthly_clean c USING (origin, destination, year, month, carrier, flight_type)
        WHERE quality_flag = 'flagged'
      UNION ALL SELECT 'no reason', origin, destination, year, month, carrier FROM routes_monthly
        WHERE (quality_flag = 'flagged') <> (quality_reason IS NOT NULL)
      UNION ALL SELECT 'no gap entry', origin, destination, year, month, carrier FROM routes_monthly r
        WHERE quality_flag = 'flagged' AND NOT EXISTS (
          SELECT 1 FROM coverage_gaps g WHERE g.carrier = r.carrier AND g.year = r.year AND g.month = r.month
            AND g.airport IN (r.origin, r.destination))`,
  },
  {
    name: `Key airports (${KEY_AIRPORTS.join(', ')}) have routes and on-time data for all 12 comparison months`,
    level: 'error',
    sql: `SELECT k.code,
        (SELECT count(DISTINCT month) FROM routes_monthly_clean WHERE origin = k.code AND ${WINDOW_SQL})::INT AS route_months,
        (SELECT count(DISTINCT month) FROM ontime_monthly WHERE airport = k.code AND flights_scheduled > 0 AND ${WINDOW_SQL})::INT AS ontime_months
      FROM (VALUES ${values(KEY_AIRPORTS)}) k(code) LEFT JOIN airports a USING (code)
      WHERE route_months < 12 OR ontime_months < 12 OR a.tier IS NULL OR a.lat IS NULL OR a.boardings IS NULL OR a.runway_count IS NULL`,
  },
  {
    name: 'Every New England state has a tier 1 airport with routes in all 12 comparison months',
    level: 'error',
    sql: `SELECT state FROM (VALUES ${values(NEW_ENGLAND)}) s(state) WHERE state NOT IN (
        SELECT a.state FROM airports a JOIN routes_monthly_clean r ON r.origin = a.code
        WHERE a.tier = 1 AND ${WINDOW_SQL} GROUP BY a.state, a.code HAVING count(DISTINCT month) = 12)`,
  },
  {
    name: 'Tier 1 and 2 airports have name, state, coordinates and boardings',
    level: 'error',
    sql: `SELECT code, name, state FROM airports WHERE tier IN (1, 2)
      AND (name IS NULL OR state IS NULL OR lat IS NULL OR lon IS NULL OR boardings IS NULL)`,
  },
  {
    name: 'Tier 1 and 2 airports have FAA coordinates',
    level: 'error',
    sql: `SELECT code, name, state, coordinate_source FROM airports WHERE tier IN (1, 2) AND coordinate_source IS DISTINCT FROM 'FAA'`,
  },
  {
    name: 'Tier agrees with 2025 boardings',
    level: 'error',
    sql: `SELECT code, tier, boardings FROM airports
      WHERE (tier = 1 AND boardings <= 10000) OR (tier = 2 AND (boardings < 2500 OR boardings > 10000))`,
  },
  {
    name: 'Passengers above seats',
    level: 'warn',
    sql: `SELECT origin, destination, year, month, carrier, seats, passengers FROM routes_monthly
      WHERE flight_type = 'passenger' AND passengers > seats ORDER BY passengers - seats DESC`,
  },
  {
    // The limit is our judgment, a little above what the largest common freighters carry.
    name: 'More than 310,000 pounds of cargo per departure',
    level: 'warn',
    sql: `SELECT origin, destination, year, month, carrier, departures_performed, freight_lb + mail_lb AS pounds FROM routes_monthly
      WHERE freight_lb + mail_lb > 310000.0 * departures_performed ORDER BY (freight_lb + mail_lb) / departures_performed DESC`,
  },
  {
    name: 'Tier 1 and 2 airports without routes in the comparison months',
    level: 'warn',
    sql: `SELECT code, name, state, tier, boardings FROM airports WHERE tier IN (1, 2)
      AND code NOT IN (SELECT origin FROM routes_monthly_clean WHERE ${WINDOW_SQL}) ORDER BY boardings DESC`,
  },
  {
    name: 'Tier 1 airports without on-time data in the comparison months',
    level: 'warn',
    sql: `SELECT code, name, state, boardings FROM airports WHERE tier = 1
      AND code NOT IN (SELECT airport FROM ontime_monthly WHERE flights_scheduled > 0 AND ${WINDOW_SQL}) ORDER BY boardings DESC`,
  },
  {
    name: 'Tier 1 and 2 airports without a runway count',
    level: 'warn',
    sql: 'SELECT code, name, state FROM airports WHERE tier IN (1, 2) AND runway_count IS NULL',
  },
  {
    name: 'US airports with 2026 passengers but no FAA link',
    level: 'warn',
    sql: `SELECT a.code, a.city, a.state, sum(passengers)::INT AS passengers FROM airports a JOIN routes_monthly r ON r.origin = a.code
      WHERE a.is_us AND a.faa_code IS NULL AND year = ${T100_LAST.year} GROUP BY ALL HAVING sum(passengers) > 0 ORDER BY passengers DESC`,
  },
  {
    name: 'US airports with an FAA code but no FAA coordinates',
    level: 'warn',
    sql: `SELECT code, faa_code, name, state, tier, coordinate_source FROM airports
      WHERE is_us AND faa_code IS NOT NULL AND coordinate_source IS DISTINCT FROM 'FAA' ORDER BY code`,
  },
  {
    name: 'Foreign airports without coordinates',
    level: 'warn',
    sql: `SELECT a.code, a.city, a.country, sum(passengers)::INT AS passengers FROM airports a JOIN routes_monthly r ON r.origin = a.code
      WHERE NOT a.is_us AND a.lat IS NULL GROUP BY ALL ORDER BY passengers DESC`,
  },
  {
    name: 'No route or API month after the last month of the period',
    level: 'error',
    sql: `SELECT DISTINCT 'routes' AS source, year, month FROM routes_monthly WHERE year::INT * 100 + month > ${ym(T100_LAST)}
      UNION SELECT 'api', year, month FROM bts_airport_summary WHERE year::INT * 100 + month > ${ym(T100_LAST)}`,
  },
  {
    // The API also counts passengers and seats on flights that our rules class as cargo. That explains
    // every airport listed in the December 2026 snapshot. An airport without API data is listed too.
    name: 'Scored airports whose API passengers or seats differ from the route file by more than 2%, or are missing',
    level: 'warn',
    sql: `WITH file AS (
        SELECT origin AS code, sum(passengers)::INT AS passengers, sum(seats)::INT AS seats FROM routes_monthly_clean
        WHERE flight_type = 'passenger' AND ${WINDOW_SQL} GROUP BY 1
      ), api AS (
        SELECT airport AS code, sum(passengers)::INT AS passengers, sum(seats)::INT AS seats FROM bts_airport_summary
        WHERE ${WINDOW_SQL} GROUP BY 1
      ), cargo AS (
        SELECT origin AS code, sum(passengers)::INT AS passengers, sum(seats)::INT AS seats FROM routes_monthly_clean
        WHERE flight_type = 'cargo' AND ${WINDOW_SQL} GROUP BY 1
      )
      SELECT a.code, file.passengers AS file_passengers, api.passengers AS api_passengers, file.seats AS file_seats, api.seats AS api_seats,
        cargo.passengers AS passengers_on_cargo_flights, cargo.seats AS seats_on_cargo_flights
      FROM airports a JOIN file USING (code) LEFT JOIN api USING (code) LEFT JOIN cargo USING (code)
      WHERE a.tier IN (1, 2) AND (api.code IS NULL OR abs(api.passengers - file.passengers) > 0.02 * file.passengers
        OR abs(api.seats - file.seats) > 0.02 * file.seats)
      ORDER BY a.code`,
  },
  {
    name: 'Airport months that differ from the BTS API by more than 1% and 10 departures',
    level: 'warn',
    sql: `SELECT s.airport, s.year, s.month, f.departures AS file_departures, s.departures AS api_departures
      FROM bts_airport_summary s LEFT JOIN (
        SELECT origin AS airport, year, month, sum(departures_performed)::INT AS departures FROM routes_monthly GROUP BY ALL
      ) f USING (airport, year, month)
      WHERE abs(coalesce(f.departures, 0) - s.departures) > greatest(10, 0.01 * s.departures)
      ORDER BY abs(coalesce(f.departures, 0) - s.departures) DESC`,
  },
];

export async function runChecks(db: DuckDBConnection, checks = CHECKS): Promise<CheckResult[]> {
  const results: CheckResult[] = [];
  for (const check of checks) {
    const bad = await rows<Row>(db, check.sql);
    results.push({ ...check, count: bad.length, sample: bad.slice(0, 5) });
  }
  return results;
}

/** Tables shown for human review. They never fail the command. */
export const REPORTS: { title: string; sql: string }[] = [
  {
    title: 'Flagged rows',
    sql: `SELECT r.carrier, any_value(c.name) AS name, year, month, count(*)::INT AS "rows",
        sum(departures_performed)::INT AS departures, sum(seats)::INT AS seats
      FROM routes_monthly r LEFT JOIN carriers c USING (carrier) WHERE quality_flag = 'flagged'
      GROUP BY ALL ORDER BY year DESC, month DESC, r.carrier`,
  },
  {
    title: 'Coverage gaps by reason',
    sql: `SELECT reason, count(*)::INT AS "rows", count(DISTINCT carrier)::INT AS carriers,
        count(*) FILTER (WHERE ${WINDOW_SQL})::INT AS rows_in_comparison_months
      FROM coverage_gaps GROUP BY ALL ORDER BY reason`,
  },
  {
    title: 'Largest carrier gaps in the comparison months (by departures last reported)',
    sql: `WITH g AS (
        SELECT carrier, reason, year::INT * 100 + month AS ym, sum(departures_last_reported) AS departures, count(*) AS airports
        FROM coverage_gaps WHERE reason <> 'flagged_row' AND ${WINDOW_SQL} GROUP BY ALL)
      SELECT g.carrier, any_value(c.name) AS name, reason, string_agg(ym::VARCHAR, ' ' ORDER BY ym) AS missing,
        max(airports)::INT AS us_airports, max(departures)::INT AS monthly_departures
      FROM g LEFT JOIN carriers c USING (carrier) GROUP BY g.carrier, reason ORDER BY monthly_departures DESC LIMIT 20`,
  },
  {
    title: 'ANC departures: share over each distance (statute miles)',
    sql: `WITH base AS (
        SELECT '${T100_LAST.year} to month ${T100_LAST.month}' AS period, flight_type::VARCHAR AS flights, departures_performed AS d, distance FROM routes_monthly_clean
          WHERE origin = 'ANC' AND year = ${T100_LAST.year}
        UNION ALL
        SELECT '${WINDOW.start}-${WINDOW.end}', flight_type::VARCHAR, departures_performed, distance FROM routes_monthly_clean
          WHERE origin = 'ANC' AND ${WINDOW_SQL})
      SELECT period, coalesce(flights, 'all') AS flights, sum(d)::INT AS departures,
        round(100.0 * coalesce(sum(d) FILTER (WHERE distance > 2500), 0) / sum(d), 1)::DOUBLE AS pct_over_2500,
        round(100.0 * coalesce(sum(d) FILTER (WHERE distance > 3000), 0) / sum(d), 1)::DOUBLE AS pct_over_3000,
        round(100.0 * coalesce(sum(d) FILTER (WHERE distance > 3500), 0) / sum(d), 1)::DOUBLE AS pct_over_3500,
        coalesce(sum(d) FILTER (WHERE distance IS NULL), 0)::INT AS unknown_distance
      FROM base GROUP BY GROUPING SETS ((period, flights), (period)) ORDER BY period DESC, flights`,
  },
  {
    title: 'Key and New England airports, comparison months',
    sql: `SELECT a.code, a.state, a.tier, a.hub_size AS hub, a.runway_count AS runways, a.boardings,
        r.departures, r.passengers, o.flights AS ontime_flights, o.late AS pct_late_15
      FROM airports a
      LEFT JOIN (SELECT origin AS code, sum(departures_performed)::INT AS departures, sum(passengers)::INT AS passengers
        FROM routes_monthly_clean WHERE flight_type = 'passenger' AND ${WINDOW_SQL} GROUP BY 1) r USING (code)
      LEFT JOIN (SELECT airport AS code, sum(flights_scheduled)::INT AS flights,
          round(100.0 * sum(departures_delayed_15) / nullif(sum(departures_with_delay_data), 0), 1)::DOUBLE AS late
        FROM ontime_monthly WHERE ${WINDOW_SQL} GROUP BY 1) o USING (code)
      WHERE a.code IN (${KEY_AIRPORTS.map((c) => `'${c}'`).join(', ')})
        OR (a.tier IN (1, 2) AND a.state IN (${NEW_ENGLAND.map((s) => `'${s}'`).join(', ')}))
      ORDER BY a.boardings DESC`,
  },
];

