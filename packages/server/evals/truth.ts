/**
 * Correct answers for the question survey, worked out straight from the snapshot. It does not use
 * the agent's tools or the scoring package, so a mistake there shows up as a wrong answer here.
 */
import { DuckDBInstance } from '@duckdb/node-api';

export interface Truth {
  code: string;
  state: string;
  tier: number;
  hub: string | null;
  passengers: number | null;
  flights: number | null;
  loadFactor: number | null;
  growth: number | null;
  since2019: number | null;
  late: number | null;
  taxi: number | null;
  runways: number | null;
  longestRunway: number | null;
  /** Freight and mail in tons of 2,000 pounds, both directions. */
  cargo: number | null;
  score: number | null;
  rank: number | null;
}

const NOW = '(year::INTEGER * 100 + month BETWEEN 202509 AND 202608)';
const BEFORE = '(year::INTEGER * 100 + month BETWEEN 202409 AND 202508)';

const FACTS = `
SELECT a.code, a.state, a.tier::INTEGER AS tier, a.hub_size AS hub, a.runway_count::INTEGER AS runways,
  (SELECT max(length_ft)::DOUBLE FROM runways w WHERE w.airport = a.code) AS "longestRunway",
  -- A sightseeing or returned flight departs and arrives at the same airport, so its cargo counts in both directions.
  (SELECT sum((freight_lb::DOUBLE + mail_lb) * ((origin = a.code)::INTEGER + (destination = a.code)::INTEGER))
     * CASE WHEN bool_or(origin = a.code) AND bool_or(destination = a.code) THEN 1 END / 2000 FROM routes_monthly m
   WHERE a.code IN (m.origin, m.destination) AND quality_flag = 'ok' AND ${NOW}) AS cargo,
  r.passengers::DOUBLE AS passengers, f.flights::DOUBLE AS flights, (r.passengers / r.seats * 100)::DOUBLE AS "loadFactor",
  ((r.passengers - r.before) / nullif(r.before, 0) * 100)::DOUBLE AS growth,
  ((r.passengers - r.y2019) / nullif(r.y2019, 0) * 100)::DOUBLE AS "since2019",
  o.late::DOUBLE AS late, o.taxi::DOUBLE AS taxi
FROM airports a
LEFT JOIN (
  SELECT airport,
    sum(CASE WHEN ${NOW} THEN passengers END) AS passengers, nullif(sum(CASE WHEN ${NOW} THEN seats END), 0) AS seats,
    sum(CASE WHEN ${BEFORE} THEN passengers END) AS before, sum(CASE WHEN year = 2019 THEN passengers END) AS y2019
  FROM bts_airport_summary GROUP BY airport
) r ON r.airport = a.code
LEFT JOIN (
  SELECT origin, sum(departures_performed) AS flights FROM routes_monthly
  WHERE quality_flag = 'ok' AND flight_type = 'passenger' AND ${NOW} GROUP BY origin
) f ON f.origin = a.code
LEFT JOIN (
  SELECT airport, sum(departures_delayed_15) / nullif(sum(departures_with_delay_data), 0) * 100 AS late,
    sum(taxi_out_minutes) / nullif(sum(departures_with_taxi_data), 0) AS taxi
  FROM ontime_monthly WHERE ${NOW} GROUP BY airport
) o ON o.airport = a.code
WHERE a.tier <= 2`;

export class TruthTable {
  readonly rows: Truth[];
  readonly sql: (query: string) => Promise<Record<string, unknown>[]>;
  private constructor(rows: Truth[], sql: TruthTable['sql']) {
    this.rows = rows;
    this.sql = sql;
  }

  static async open(file: string): Promise<TruthTable> {
    const db = await (await DuckDBInstance.create(file, { access_mode: 'READ_ONLY' })).connect();
    const sql = async (query: string) => (await db.runAndReadAll(query)).getRowObjects() as Record<string, unknown>[];
    const rows = (await sql(FACTS)) as unknown as Truth[];
    addScores(rows);
    return new TruthTable(rows, sql);
  }

  of(code: string): Truth {
    const row = this.rows.find((r) => r.code === code);
    if (!row) throw new Error(`${code} is not in the snapshot`);
    return row;
  }

  /** Codes ordered by one value, highest first. */
  top(field: 'score' | 'passengers' | 'late' | 'taxi' | 'loadFactor' | 'growth' | 'since2019' | 'cargo' | 'longestRunway', count: number, where: (t: Truth) => boolean = () => true): string[] {
    return this.rows
      .filter((r) => r[field] !== null && where(r))
      .sort((a, b) => (b[field] ?? 0) - (a[field] ?? 0) || (a.code < b.code ? -1 : 1))
      .slice(0, count)
      .map((r) => r.code);
  }
}

/** The published formula: position among tier 1 airports, then weights 30, 25, 25 and 20. */
function addScores(rows: Truth[]): void {
  const position = (field: 'growth' | 'since2019' | 'loadFactor' | 'late' | 'taxi' | 'passengers', value: number | null) => {
    if (value === null) return null;
    const peers = rows.filter((r) => r.tier === 1 && r[field] !== null).map((r) => r[field] ?? 0);
    return ((peers.filter((p) => p < value).length + peers.filter((p) => p === value).length / 2) / peers.length) * 100;
  };
  const mean = (list: (number | null)[]) => {
    const known = list.filter((v) => v !== null);
    return known.length > 0 ? known.reduce((a, b) => a + b, 0) / known.length : null;
  };
  for (const r of rows) {
    const parts: [number | null, number][] = [
      [mean([position('growth', r.growth), position('since2019', r.since2019)]), 30],
      [position('loadFactor', r.loadFactor), 25],
      [mean([position('late', r.late), position('taxi', r.taxi)]), 25],
      [position('passengers', r.passengers), 20],
    ];
    const known = parts.filter(([v]) => v !== null);
    const weight = known.reduce((sum, [, w]) => sum + w, 0);
    r.score = weight >= 50 ? Math.round((known.reduce((sum, [v, w]) => sum + (v ?? 0) * w, 0) / weight) * 10) / 10 : null;
    r.rank = null;
  }
  for (const r of rows) if (r.score !== null) r.rank = rows.filter((o) => (o.score ?? -1) > (r.score ?? 0)).length + 1;
}
