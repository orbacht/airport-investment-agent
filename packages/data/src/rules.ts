/**
 * Data rules, written as SQL so the unit tests run exactly what the build runs.
 * No rule may name a carrier or an airport.
 */

/**
 * Flight type from the official BTS code tables:
 * configuration 2 is freight; classes G, P and R are all-cargo services.
 */
export const FLIGHT_TYPE_SQL = `
  CASE
    WHEN aircraft_config = 2 OR class IN ('G', 'P', 'R') THEN 'cargo'
    WHEN seats > 0 THEN 'passenger'
    ELSE 'other'
  END`;

/**
 * A row is flagged when its seats per departure are far below the normal value for the
 * same aircraft type. Either departures are overstated, or flights operated without
 * passengers are mixed in (as some airlines did in 2022). In both cases departures and
 * seats do not describe the same flights. The two minimums keep very small aircraft and
 * single charter flights out of the rule, because their seat counts vary naturally.
 */
export const SEATS_RULE = {
  maxShareOfMedian: 0.25,
  minMedianSeats: 50,
  minDepartures: 20,
} as const;

export const LOW_SEATS_REASON = 'low_seats_per_departure';

/** Needs table `t100` (one row per BTS record). Creates `t100_flagged`. */
export const FLAG_ROWS_SQL = `
  CREATE OR REPLACE TABLE t100_flagged AS
  WITH typed AS (
    SELECT *, ${FLIGHT_TYPE_SQL} AS flight_type FROM t100 WHERE departures_performed > 0
  ),
  medians AS (
    SELECT aircraft_type, median(seats / departures_performed) AS median_seats
    FROM typed
    WHERE flight_type = 'passenger' AND aircraft_config = 1
    GROUP BY aircraft_type
  )
  SELECT typed.*, median_seats,
    coalesce(
      flight_type = 'passenger'
      AND aircraft_config = 1
      AND departures_performed >= ${SEATS_RULE.minDepartures}
      AND median_seats >= ${SEATS_RULE.minMedianSeats}
      AND seats / departures_performed < ${SEATS_RULE.maxShareOfMedian} * median_seats,
      false) AS flagged
  FROM typed LEFT JOIN medians USING (aircraft_type)`;

/**
 * Creates `routes_monthly`. If any record behind a row is flagged, the whole row is
 * flagged. Foreign carriers do not report scheduled departures (BTS writes 0), so
 * their value is NULL rather than zero.
 */
export const ROUTES_SQL = `
  CREATE OR REPLACE TABLE routes_monthly AS
  SELECT
    o.code AS origin,
    d.code AS destination,
    year::SMALLINT AS year,
    month::TINYINT AS month,
    carrier,
    flight_type::flight_type AS flight_type,
    sum(CASE WHEN data_source IN ('IF', 'DF') THEN NULL ELSE departures_scheduled END)::INTEGER
      AS departures_scheduled,
    sum(departures_performed)::INTEGER AS departures_performed,
    sum(seats)::INTEGER AS seats,
    sum(passengers)::INTEGER AS passengers,
    sum(freight)::INTEGER AS freight_lb,
    sum(mail)::INTEGER AS mail_lb,
    nullif(max(distance), 0)::INTEGER AS distance,
    CASE WHEN bool_or(flagged) THEN 'flagged' ELSE 'ok' END::quality_flag AS quality_flag,
    CASE WHEN bool_or(flagged) THEN '${LOW_SEATS_REASON}' END AS quality_reason
  FROM t100_flagged
  JOIN bts_airport o ON o.airport_id = origin_id
  JOIN bts_airport d ON d.airport_id = dest_id
  GROUP BY ALL
  ORDER BY origin, destination, carrier, flight_type, year, month`;

export const CLEAN_VIEW_SQL = `
  CREATE OR REPLACE VIEW routes_monthly_clean AS
  SELECT * EXCLUDE (quality_flag, quality_reason) FROM routes_monthly WHERE quality_flag = 'ok'`;

export const GAP_RULE = {
  /** Average monthly departures the carrier needs before a silence is suspicious. */
  minMonthlyDepartures: 20,
  /** Longer interior silences look like suspended service, not late filing. */
  maxInteriorMonths: 3,
  /** A trailing silence is "replaced" when the carrier flew at least this share of its routes... */
  minShareOfRoutes: 0.4,
  /** ...and other carriers then took over at least this share of its departures. */
  minReplacedShare: 0.8,
} as const;

/**
 * Creates `coverage_gaps`. BTS reporting is per carrier, so a gap is a month in which a
 * regular carrier has no records at all. A carrier that only dropped one airport is not
 * a gap. Reasons:
 *   interior    - records exist before and after the silence
 *   trailing    - silence runs to the last loaded month; service may have ended
 *   replaced    - trailing, but other carriers now fly those routes, as after a merger
 *   flagged_row - records exist but were excluded as errors
 * Silence in the same calendar month of a neighbouring year is treated as seasonal.
 * Needs `t100_flagged`, `bts_airport`, `routes_monthly` and `loaded_months(idx, year, month)`,
 * where idx is year * 12 + month.
 */
export const GAPS_SQL = `
  CREATE OR REPLACE TABLE coverage_gaps AS
  WITH activity AS (
    SELECT carrier, year * 12 + month AS idx, sum(departures_performed) AS departures
    FROM t100_flagged GROUP BY ALL
  ),
  steps AS (
    SELECT carrier, idx,
      lead(idx) OVER (PARTITION BY carrier ORDER BY idx) AS next_idx,
      avg(departures) OVER (PARTITION BY carrier ORDER BY idx ROWS 5 PRECEDING) AS recent_departures,
      count(*) OVER (PARTITION BY carrier ORDER BY idx ROWS 5 PRECEDING) AS recent_months
    FROM activity
  ),
  silences AS (
    SELECT s.carrier, s.idx AS last_idx, s.next_idx, m.idx, m.year, m.month,
      CASE WHEN s.next_idx IS NULL THEN 'trailing' ELSE 'interior' END AS reason
    FROM steps s
    JOIN loaded_months m ON m.idx > s.idx AND m.idx < coalesce(s.next_idx, 1000000)
    WHERE s.recent_departures >= ${GAP_RULE.minMonthlyDepartures}
      AND s.recent_months >= 3
      -- The month right after the last record must be loaded, so 2020-2021 is never a gap.
      AND EXISTS (SELECT 1 FROM loaded_months n WHERE n.idx = s.idx + 1)
      AND (s.next_idx IS NULL OR s.next_idx - s.idx - 1 <= ${GAP_RULE.maxInteriorMonths})
      AND (s.next_idx IS NOT NULL OR (SELECT max(idx) FROM loaded_months) - s.idx <= 12)
  ),
  suspicious AS (
    SELECT * FROM silences x
    WHERE NOT EXISTS (
      SELECT 1 FROM (VALUES (-12), (12)) AS v(shift)
      JOIN loaded_months m ON m.idx = x.idx + v.shift
      WHERE NOT EXISTS (SELECT 1 FROM activity a WHERE a.carrier = x.carrier AND a.idx = m.idx)
        AND EXISTS (SELECT 1 FROM activity a WHERE a.carrier = x.carrier AND a.idx < m.idx)
        AND EXISTS (SELECT 1 FROM activity a WHERE a.carrier = x.carrier AND a.idx > m.idx)
    )
  ),
  route_totals AS (
    SELECT year * 12 + month AS idx, origin_id, dest_id, sum(departures_performed) AS departures
    FROM t100_flagged GROUP BY ALL
  ),
  carrier_routes AS (
    SELECT carrier, year * 12 + month AS idx, origin_id, dest_id, sum(departures_performed) AS departures
    FROM t100_flagged GROUP BY ALL
  ),
  -- Judged over the whole silence, so one short month cannot change the label.
  replaced AS (
    SELECT s.carrier
    FROM suspicious s
    JOIN carrier_routes r ON r.carrier = s.carrier AND r.idx = s.last_idx
    JOIN route_totals b ON b.idx = r.idx AND b.origin_id = r.origin_id AND b.dest_id = r.dest_id
    LEFT JOIN route_totals a ON a.idx = s.idx AND a.origin_id = r.origin_id AND a.dest_id = r.dest_id
    WHERE s.reason = 'trailing'
    GROUP BY s.carrier
    HAVING sum(r.departures) >= ${GAP_RULE.minShareOfRoutes} * sum(b.departures)
      AND coalesce(sum(a.departures), 0) - (sum(b.departures) - sum(r.departures))
        >= ${GAP_RULE.minReplacedShare} * sum(r.departures)
  ),
  served AS (
    SELECT carrier, year * 12 + month AS idx, b.code AS airport,
      sum(departures_performed) AS departures
    FROM t100_flagged JOIN bts_airport b ON b.airport_id = origin_id
    WHERE b.is_us
    GROUP BY ALL
  )
  SELECT s.carrier, v.airport, s.year::SMALLINT AS year, s.month::TINYINT AS month,
    CASE WHEN s.reason = 'trailing' AND s.carrier IN (SELECT carrier FROM replaced)
      THEN 'replaced' ELSE s.reason END AS reason,
    v.departures::INTEGER AS departures_last_reported
  FROM suspicious s JOIN served v ON v.carrier = s.carrier AND v.idx = s.last_idx
  UNION ALL
  SELECT DISTINCT r.carrier, b.code, r.year, r.month, 'flagged_row', NULL::INTEGER
  FROM routes_monthly r JOIN bts_airport b ON b.is_us AND b.code IN (r.origin, r.destination)
  WHERE r.quality_flag = 'flagged'
  ORDER BY ALL`;

/**
 * BTS invents codes for some small airfields, and these can equal a real FAA code elsewhere
 * in the same state. A match made only on the FAA code is rejected when reported route
 * distances disagree with the matched coordinates by more than this many miles (median).
 */
export const MAX_DISTANCE_ERROR_MILES = 10;

/** Needs `t100`, `code_match` and `oa`. Returns matches that fail the distance check. */
export const DISTANCE_CHECK_SQL = `
  WITH pairs AS (
    SELECT DISTINCT origin_id AS id, dest_id AS other, distance FROM t100
    WHERE departures_performed > 0 AND distance > 0
    UNION
    SELECT DISTINCT dest_id, origin_id, distance FROM t100 WHERE departures_performed > 0 AND distance > 0
  ),
  located AS (SELECT m.airport_id, m.lid, m.method, o.lat, o.lon FROM code_match m JOIN oa o USING (lid)),
  errors AS (
    SELECT a.airport_id, a.lid, a.method,
      abs(p.distance - 3958.8 * 2 * asin(sqrt(
        pow(sin(radians(b.lat - a.lat) / 2), 2)
        + cos(radians(a.lat)) * cos(radians(b.lat)) * pow(sin(radians(b.lon - a.lon) / 2), 2)))) AS error
    FROM pairs p JOIN located a ON a.airport_id = p.id JOIN located b ON b.airport_id = p.other
  )
  SELECT airport_id AS id, lid, median(error) AS error FROM errors
  WHERE method = 'faa_code'
  GROUP BY ALL HAVING median(error) > ${MAX_DISTANCE_ERROR_MILES}`;

/** FAA service level decides the tier. Airports outside the national plan have none. */
export const TIER_SQL = `
  CASE service_level
    WHEN 'P' THEN 1
    WHEN 'CS' THEN 2
    WHEN 'GA' THEN 3
    WHEN 'R' THEN 3
  END`;
