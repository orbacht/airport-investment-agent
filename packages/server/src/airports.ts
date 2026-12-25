import { DuckDBInstance, type DuckDBConnection } from '@duckdb/node-api';
import { type ComponentScores, scoreComponents } from '@airport-agent/scoring';
import { loadMetrics, WINDOW } from '@airport-agent/scoring/metrics';

export interface Airport {
  code: string;
  name: string;
  city: string | null;
  state: string | null;
  isUs: boolean;
  tier: 1 | 2 | 3 | null;
  serviceLevel: string | null;
  lat: number | null;
  lon: number | null;
}

export interface DistanceRow {
  flightType: 'passenger' | 'cargo' | 'other';
  distance: number | null;
  departures: number;
}

export interface RouteRow {
  destination: string;
  city: string | null;
  passengers: number;
  seats: number;
  departures: number;
}

/** Everything the side panel needs, so it can rank and simulate without more requests. */
export interface PanelData {
  period: { from: string; to: string };
  airports: (ComponentScores & { lat: number | null; lon: number | null })[];
  relievers: { code: string; name: string; lat: number; lon: number }[];
}

export interface SnapshotInfo {
  routesThrough: string;
  airports: number;
}

const inWindow = `year::INTEGER * 100 + month BETWEEN ${WINDOW.from.replace('-', '')} AND ${WINDOW.to.replace('-', '')}`;

/** All data access for the tools. Every query is fixed here; the model only supplies checked values. */
export class AirportData {
  readonly scored: readonly ComponentScores[];
  readonly info: SnapshotInfo;
  readonly #db: DuckDBConnection;
  readonly #airports: ReadonlyMap<string, Airport>;
  readonly #aliases: ReadonlyMap<string, string>;

  private constructor(
    db: DuckDBConnection,
    scored: ComponentScores[],
    info: SnapshotInfo,
    airports: Map<string, Airport>,
    aliases: Map<string, string>,
  ) {
    this.#db = db;
    this.scored = scored;
    this.info = info;
    this.#airports = airports;
    this.#aliases = aliases;
  }

  static async open(file: string): Promise<AirportData> {
    const db = await (await DuckDBInstance.create(file, { access_mode: 'READ_ONLY' })).connect();
    const airports = (await rows(
      db,
      `SELECT code, name, city, state, is_us AS "isUs", tier, service_level AS "serviceLevel", lat, lon FROM airports`,
    )) as unknown as Airport[];
    // Later rows win, so the most recent BTS use of a code beats older ones.
    const aliases = (await rows(
      db,
      `SELECT code, airport FROM airport_codes ORDER BY code_system = 'bts', last_seen NULLS FIRST, airport`,
    )) as { code: string; airport: string }[];
    const [through] = (await rows(
      db,
      `SELECT strftime(max(make_date(year, month, 1)), '%Y-%m') AS month FROM routes_monthly_clean`,
    )) as { month: string }[];
    const scored = scoreComponents(await loadMetrics(db));
    return new AirportData(
      db,
      scored,
      { routesThrough: through?.month ?? 'unknown', airports: scored.length },
      new Map(airports.map((a) => [a.code, a])),
      new Map(aliases.map((a) => [a.code, a.airport])),
    );
  }

  /** Accepts a current code, an older BTS code such as PBI, or an FAA code. */
  byCode(code: string): Airport | undefined {
    const key = code.trim().toUpperCase();
    return this.#airports.get(key) ?? this.#airports.get(this.#aliases.get(key) ?? '');
  }

  score(code: string): ComponentScores | undefined {
    return this.scored.find((s) => s.metrics.code === code);
  }

  /** Every word must appear in the code, name, city or state. Scored airports come first, largest first. */
  search(text: string, limit: number): Airport[] {
    const words = text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    if (words.length === 0) return [];
    const size = new Map(this.scored.map((s) => [s.metrics.code, s.metrics.passengers ?? 0]));
    return [...this.#airports.values()]
      .filter((a) => {
        const text = `${a.code} ${a.name} ${a.city ?? ''} ${a.state ?? ''}`.toLowerCase();
        return a.isUs && words.every((w) => text.includes(w));
      })
      .sort((a, b) => (size.get(b.code) ?? -1) - (size.get(a.code) ?? -1) || a.code.localeCompare(b.code))
      .slice(0, limit);
  }

  panel(): PanelData {
    return {
      period: WINDOW,
      airports: this.scored.map((s) => {
        const airport = this.#airports.get(s.metrics.code);
        return { ...s, lat: airport?.lat ?? null, lon: airport?.lon ?? null };
      }),
      relievers: [...this.#airports.values()].flatMap(({ code, name, lat, lon, serviceLevel }) =>
        serviceLevel === 'R' && lat !== null && lon !== null ? [{ code, name, lat, lon }] : [],
      ),
    };
  }

  /** FAA-designated reliever airports within the given distance, nearest first. */
  relievers(from: Airport, miles: number): (Airport & { miles: number })[] {
    return [...this.#airports.values()]
      .filter((a) => a.serviceLevel === 'R' && a.code !== from.code)
      .map((a) => ({ ...a, miles: distanceMiles(from, a) }))
      .filter((a) => a.miles <= miles)
      .sort((a, b) => a.miles - b.miles);
  }

  async distances(code: string): Promise<DistanceRow[]> {
    return (await rows(
      this.#db,
      `SELECT flight_type::VARCHAR AS "flightType", distance, sum(departures_performed)::DOUBLE AS departures
       FROM routes_monthly_clean WHERE origin = $code AND ${inWindow} GROUP BY 1, 2`,
      { code },
    )) as unknown as DistanceRow[];
  }

  async routes(code: string): Promise<RouteRow[]> {
    return (await rows(
      this.#db,
      `SELECT r.destination, a.city, sum(r.passengers)::DOUBLE AS passengers, sum(r.seats)::DOUBLE AS seats,
         sum(r.departures_performed)::DOUBLE AS departures
       FROM routes_monthly_clean r LEFT JOIN airports a ON a.code = r.destination
       WHERE r.origin = $code AND r.flight_type = 'passenger' AND ${inWindow}
       GROUP BY 1, 2 ORDER BY passengers DESC, 1`,
      { code },
    )) as unknown as RouteRow[];
  }

  async months(code: string): Promise<{ month: string; passengers: number; seats: number }[]> {
    return (await rows(
      this.#db,
      `SELECT strftime(make_date(year, month, 1), '%Y-%m') AS month, sum(passengers)::DOUBLE AS passengers, sum(seats)::DOUBLE AS seats
       FROM routes_monthly_clean WHERE origin = $code AND flight_type = 'passenger' AND ${inWindow}
       GROUP BY 1 ORDER BY 1`,
      { code },
    )) as { month: string; passengers: number; seats: number }[];
  }

  /** Full calendar years only. */
  async years(code: string): Promise<{ year: number; passengers: number }[]> {
    return (await rows(
      this.#db,
      `SELECT year::INTEGER AS year, sum(passengers)::DOUBLE AS passengers FROM routes_monthly_clean
       WHERE origin = $code AND flight_type = 'passenger'
         AND year IN (SELECT year FROM routes_monthly_clean GROUP BY 1 HAVING count(DISTINCT month) = 12)
       GROUP BY 1 ORDER BY 1`,
      { code },
    )) as { year: number; passengers: number }[];
  }

  close(): void {
    this.#db.closeSync();
  }
}

async function rows(db: DuckDBConnection, sql: string, values: Record<string, string> = {}) {
  return (await db.runAndReadAll(sql, values)).getRowObjects();
}

function distanceMiles(a: Airport, b: Airport): number {
  if (a.lat === null || a.lon === null || b.lat === null || b.lon === null) return Number.POSITIVE_INFINITY;
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lon - a.lon) * rad) / 2) ** 2;
  return 2 * 3958.8 * Math.asin(Math.sqrt(h));
}
