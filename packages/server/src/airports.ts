import { DuckDBInstance, type DuckDBConnection } from '@duckdb/node-api';
import { type ComponentScores, scoreComponents } from '@airport-agent/scoring';
import { grantsByAirport, type TerminalGrant } from './grants.ts';
import { loadMetrics, POUNDS_PER_TON, PRIOR_WINDOW, WINDOW } from '@airport-agent/scoring/metrics';

export interface Airport {
  code: string;
  /** The FAA code. It can differ from the BTS code. */
  faaCode: string | null;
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

/** Late departures in the last six months of the period and in the same months a year earlier. */
export interface DelayChange {
  recentLatePct: number;
  yearBeforeLatePct: number;
  changePoints: number;
  /** The change is large enough to question whether the congestion score will last. */
  unusual: boolean;
}

export interface RouteRow {
  distance: number | null;
  cargoTons: number;
  destination: string;
  city: string | null;
  isUs: boolean;
  passengers: number;
  seats: number;
  departures: number;
}

/** Short tons of freight and mail. */
export interface Cargo {
  outTons: number;
  inTons: number;
  mailTons: number;
  cargoFlightTons: number;
  passengerFlightTons: number;
  internationalTons: number;
  lastYearTons: number;
  tons2019: number;
}

/** One calendar year or the comparison period of on-time data. */
export interface Punctuality {
  period: string;
  lateDeparturesPct: number | null;
  lateArrivalsPct: number | null;
  cancelledPct: number | null;
}

/** Shares of the delay minutes of flights that arrived 15 or more minutes late. */
export interface DelayCauses {
  airlinePct: number | null;
  severeWeatherPct: number | null;
  airTrafficSystemPct: number | null;
  securityPct: number | null;
  lateIncomingAircraftPct: number | null;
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

/** So that a search for "Burlington, Vermont" works. The FAA data holds only two-letter codes. */
const STATES: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia',
  FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine',
  MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada',
  NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon',
  PA: 'Pennsylvania', PR: 'Puerto Rico', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont',
  VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming', GU: 'Guam', VI: 'Virgin Islands', AS: 'American Samoa', MP: 'Northern Mariana Islands',
};

/** Names people use that are in no airport name, city or state. */
const NICKNAMES: Record<string, readonly string[]> = {
  nyc: ['JFK', 'EWR', 'LGA'],
  'new york city': ['JFK', 'EWR', 'LGA'],
  'washington dc': ['DCA', 'IAD', 'BWI'],
  'bay area': ['SFO', 'OAK', 'SJC'],
  'silicon valley': ['SJC'],
  maui: ['OGG', 'JHM', 'HNM'],
};
const SHORT_WORDS: Record<string, string> = { saint: 'st', ft: 'fort', mt: 'mount' };

/** Lower-case words without punctuation, so that "O'Hare" equals "OHare" and "Saint Louis" equals "St. Louis". */
const searchWords = (text: string) =>
  text.toLowerCase().replace(/['’]/g, '').split(/[^a-z0-9]+/).filter(Boolean).map((w) => SHORT_WORDS[w] ?? w);

const within = (w: { from: string; to: string }) => `year::INTEGER * 100 + month BETWEEN ${w.from.replace('-', '')} AND ${w.to.replace('-', '')}`;
const inWindow = within(WINDOW);

export const RECENT_MONTHS = { from: '2026-03', to: '2026-08' } as const;
export const YEAR_BEFORE_MONTHS = { from: '2025-03', to: '2025-08' } as const;
/** Judgment calls: a change of 5 percentage points, with enough flights in both periods to trust it. */
export const UNUSUAL_POINTS = 5;
const MIN_DELAY_FLIGHTS = 1000;

async function loadDelayChanges(db: DuckDBConnection): Promise<Map<string, DelayChange>> {
  const share = (w: { from: string; to: string }) =>
    `(100 * sum(departures_delayed_15) FILTER (${within(w)}) / sum(departures_with_delay_data) FILTER (${within(w)}))::DOUBLE`;
  const enough = (w: { from: string; to: string }) => `sum(departures_with_delay_data) FILTER (${within(w)}) >= ${MIN_DELAY_FLIGHTS}`;
  const found = (await rows(
    db,
    `SELECT airport, ${share(RECENT_MONTHS)} AS recent, ${share(YEAR_BEFORE_MONTHS)} AS before
     FROM ontime_monthly GROUP BY 1 HAVING ${enough(RECENT_MONTHS)} AND ${enough(YEAR_BEFORE_MONTHS)}`,
  )) as { airport: string; recent: number; before: number }[];
  return new Map(found.map(({ airport, recent, before }) => [
    airport,
    { recentLatePct: recent, yearBeforeLatePct: before, changePoints: recent - before, unusual: Math.abs(recent - before) >= UNUSUAL_POINTS },
  ]));
}

/** All data access for the tools. Every query is fixed here; the model only supplies checked values. */
export class AirportData {
  readonly scored: readonly ComponentScores[];
  readonly info: SnapshotInfo;
  /** Airports with too few flights with delay data are absent. */
  readonly delayChanges: ReadonlyMap<string, DelayChange>;
  /** Airports without an FAA terminal grant from 2022 to 2026 are absent. */
  readonly terminalGrants: ReadonlyMap<string, TerminalGrant[]>;
  readonly #db: DuckDBConnection;
  readonly #airports: ReadonlyMap<string, Airport>;
  readonly #aliases: ReadonlyMap<string, string>;

  private constructor(
    db: DuckDBConnection,
    scored: ComponentScores[],
    info: SnapshotInfo,
    airports: Map<string, Airport>,
    aliases: Map<string, string>,
    delayChanges: Map<string, DelayChange>,
  ) {
    this.#db = db;
    this.scored = scored;
    this.info = info;
    this.#airports = airports;
    this.#aliases = aliases;
    this.delayChanges = delayChanges;
    this.terminalGrants = grantsByAirport(airports.values(), (code) => this.byCode(code));
  }

  static async open(file: string): Promise<AirportData> {
    const db = await (await DuckDBInstance.create(file, { access_mode: 'READ_ONLY' })).connect();
    const airports = (await rows(
      db,
      `SELECT code, faa_code AS "faaCode", name, city, state, is_us AS "isUs", tier, service_level AS "serviceLevel", lat, lon FROM airports`,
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
      await loadDelayChanges(db),
    );
  }

  /** Accepts a current code, an older BTS code such as PBI, an FAA code, or the international form KBOS for BOS. */
  byCode(code: string): Airport | undefined {
    const key = code.trim().toUpperCase();
    const found = this.#airports.get(key) ?? this.#airports.get(this.#aliases.get(key) ?? '');
    if (found || !/^K[A-Z]{3}$/.test(key)) return found;
    const short = this.byCode(key.slice(1));
    return short?.isUs ? short : undefined;
  }

  score(code: string): ComponentScores | undefined {
    return this.scored.find((s) => s.metrics.code === code);
  }

  /** Every word must appear in the code, name, city or state. Scored airports come first, largest first. */
  search(text: string, limit: number): Airport[] {
    const words = searchWords(text);
    if (words.length === 0) return [];
    const nickname = NICKNAMES[words.filter((w) => w !== 'airport' && w !== 'airports').join(' ')];
    if (nickname) return nickname.flatMap((code) => this.byCode(code) ?? []).slice(0, limit);
    const size = new Map(this.scored.map((s) => [s.metrics.code, s.metrics.passengers ?? 0]));
    return [...this.#airports.values()]
      .filter((a) => {
        const text = searchWords(`${a.code} ${a.name} ${a.city ?? ''} ${a.state ?? ''} ${STATES[a.state ?? ''] ?? ''}`).join(' ');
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

  async routes(code: string, flights: 'passenger' | 'cargo' = 'passenger'): Promise<RouteRow[]> {
    return (await rows(
      this.#db,
      `SELECT r.destination, a.city, a.is_us AS "isUs", sum(r.passengers)::DOUBLE AS passengers, sum(r.seats)::DOUBLE AS seats,
         sum(r.departures_performed)::DOUBLE AS departures,
         max(r.distance)::DOUBLE AS distance, (sum(r.freight_lb::DOUBLE + r.mail_lb) / ${POUNDS_PER_TON})::DOUBLE AS "cargoTons"
       FROM routes_monthly_clean r LEFT JOIN airports a ON a.code = r.destination
       WHERE r.origin = $code AND r.flight_type::VARCHAR = $flights AND ${inWindow}
       GROUP BY 1, 2, 3 ORDER BY ${flights === 'cargo' ? 'departures' : 'passengers'} DESC, 1`,
      { code, flights },
    )) as unknown as RouteRow[];
  }

  /** From the same API as the score, so the months add up to the airport's total. */
  async months(code: string): Promise<{ month: string; passengers: number; seats: number }[]> {
    return (await rows(
      this.#db,
      `SELECT strftime(make_date(year, month, 1), '%Y-%m') AS month, sum(passengers)::DOUBLE AS passengers, sum(seats)::DOUBLE AS seats
       FROM bts_airport_summary WHERE airport = $code AND ${inWindow}
       GROUP BY 1 ORDER BY 1`,
      { code },
    )) as { month: string; passengers: number; seats: number }[];
  }

  async runways(code: string): Promise<{ runway: string; lengthFeet: number }[]> {
    return (await rows(
      this.#db,
      `SELECT runway, length_ft AS "lengthFeet" FROM runways WHERE airport = $code ORDER BY length_ft DESC, runway`,
      { code },
    )) as { runway: string; lengthFeet: number }[];
  }

  /** Cargo on departing and arriving flights, or undefined when there were no flights in the period. */
  async cargo(code: string): Promise<Cargo | undefined> {
    const tons = (where: string) => `coalesce(sum(pounds) FILTER (${where}), 0)::DOUBLE / ${POUNDS_PER_TON}`;
    const [row] = await rows(
      this.#db,
      `WITH moves AS (
         SELECT 'out' AS way, destination AS other, year, month, flight_type, freight_lb + mail_lb AS pounds, mail_lb FROM routes_monthly_clean WHERE origin = $code
         UNION ALL
         SELECT 'in', origin, year, month, flight_type, freight_lb + mail_lb, mail_lb FROM routes_monthly_clean WHERE destination = $code
       )
       SELECT ${tons(`way = 'out' AND ${inWindow}`)} AS "outTons", ${tons(`way = 'in' AND ${inWindow}`)} AS "inTons",
         coalesce(sum(mail_lb) FILTER (${inWindow}), 0)::DOUBLE / ${POUNDS_PER_TON} AS "mailTons",
         ${tons(`flight_type = 'cargo' AND ${inWindow}`)} AS "cargoFlightTons", ${tons(`flight_type = 'passenger' AND ${inWindow}`)} AS "passengerFlightTons",
         ${tons(`NOT a.is_us AND ${inWindow}`)} AS "internationalTons",
         ${tons(within(PRIOR_WINDOW))} AS "lastYearTons", ${tons('year = 2019')} AS "tons2019"
       FROM moves JOIN airports a ON a.code = moves.other HAVING count(*) FILTER (${inWindow}) > 0`,
      { code },
    );
    return row as unknown as Cargo | undefined;
  }

  /** Largest airlines by cargo in both directions, and largest destinations by departing cargo. */
  async cargoLeaders(code: string, limit: number): Promise<{ airlines: { airline: string; tons: number }[]; destinations: { destination: string; city: string | null; tons: number }[] }> {
    const total = `sum(r.freight_lb + r.mail_lb)::DOUBLE / ${POUNDS_PER_TON}`;
    const [airlines, destinations] = await Promise.all([
      rows(this.#db, `SELECT * FROM (
          SELECT coalesce(c.name, r.carrier) AS airline, sum(r.pounds)::DOUBLE / ${POUNDS_PER_TON} AS tons FROM (
            SELECT carrier, freight_lb + mail_lb AS pounds FROM routes_monthly_clean WHERE origin = $code AND ${inWindow}
            UNION ALL SELECT carrier, freight_lb + mail_lb FROM routes_monthly_clean WHERE destination = $code AND ${inWindow}
          ) r LEFT JOIN carriers c USING (carrier) GROUP BY 1
        ) WHERE tons > 0 ORDER BY tons DESC, airline LIMIT ${limit}`, { code }),
      rows(this.#db, `SELECT r.destination, a.city, ${total} AS tons FROM routes_monthly_clean r LEFT JOIN airports a ON a.code = r.destination
        WHERE r.origin = $code AND ${inWindow} GROUP BY 1, 2 HAVING ${total} > 0 ORDER BY tons DESC, 1 LIMIT ${limit}`, { code }),
    ]);
    return { airlines, destinations } as unknown as Awaited<ReturnType<AirportData['cargoLeaders']>>;
  }

  async airlines(code: string): Promise<{ airline: string; passengers: number; departures: number }[]> {
    return (await rows(
      this.#db,
      `SELECT coalesce(c.name, r.carrier) AS airline, sum(r.passengers)::DOUBLE AS passengers, sum(r.departures_performed)::DOUBLE AS departures
       FROM routes_monthly_clean r LEFT JOIN carriers c USING (carrier)
       WHERE r.origin = $code AND r.flight_type = 'passenger' AND ${inWindow}
       GROUP BY 1 ORDER BY passengers DESC, 1`,
      { code },
    )) as { airline: string; passengers: number; departures: number }[];
  }

  async international(code: string): Promise<{ passengers: number; seats: number; departures: number; abroad: number } | undefined> {
    const [row] = await rows(
      this.#db,
      `SELECT sum(r.passengers)::DOUBLE AS passengers, sum(r.seats)::DOUBLE AS seats, sum(r.departures_performed)::DOUBLE AS departures,
         coalesce(sum(r.passengers) FILTER (NOT a.is_us), 0)::DOUBLE AS abroad
       FROM routes_monthly_clean r JOIN airports a ON a.code = r.destination
       WHERE r.origin = $code AND r.flight_type = 'passenger' AND ${inWindow} HAVING count(*) > 0`,
      { code },
    );
    return row as Awaited<ReturnType<AirportData['international']>>;
  }

  /** The comparison period first, then 2019 and later full years. Empty when no large US airline reports for the airport. */
  async punctuality(code: string): Promise<Punctuality[]> {
    const measures = `100.0 * sum(departures_delayed_15) / nullif(sum(departures_with_delay_data), 0) AS "lateDeparturesPct",
      100.0 * sum(arrivals_delayed_15) / nullif(sum(arrivals_with_delay_data), 0) AS "lateArrivalsPct",
      100.0 * sum(flights_cancelled) / nullif(sum(flights_scheduled), 0) AS "cancelledPct"`;
    return (await rows(
      this.#db,
      `SELECT * FROM (
         SELECT '${WINDOW.from} to ${WINDOW.to}' AS period, ${measures}, 0 AS place FROM ontime_monthly WHERE airport = $code AND ${inWindow} HAVING count(*) > 0
         UNION ALL
         SELECT year::VARCHAR, ${measures}, year FROM ontime_monthly
         WHERE airport = $code AND year IN (SELECT year FROM ontime_monthly GROUP BY 1 HAVING count(DISTINCT month) = 12) GROUP BY year
       ) ORDER BY place`,
      { code },
    )) as unknown as Punctuality[];
  }

  async delayCauses(code: string): Promise<DelayCauses | undefined> {
    const causes = { airlinePct: 'carrier', severeWeatherPct: 'weather', airTrafficSystemPct: 'nas', securityPct: 'security', lateIncomingAircraftPct: 'late_aircraft' };
    const minutes = Object.values(causes).map((c) => `sum(arrival_delay_cause_${c}_minutes)`);
    const [row] = await rows(
      this.#db,
      `SELECT ${Object.keys(causes).map((name, i) => `100.0 * ${minutes[i]} / nullif(${minutes.join(' + ')}, 0) AS "${name}"`).join(', ')}
       FROM ontime_monthly WHERE airport = $code AND ${inWindow} HAVING count(*) > 0`,
      { code },
    );
    return row as unknown as DelayCauses | undefined;
  }

  /** Full calendar years only. */
  async years(code: string): Promise<{ year: number; passengers: number }[]> {
    return (await rows(
      this.#db,
      `SELECT year::INTEGER AS year, sum(passengers)::DOUBLE AS passengers FROM bts_airport_summary
       WHERE airport = $code
         AND year IN (SELECT year FROM bts_airport_summary GROUP BY 1 HAVING count(DISTINCT month) = 12)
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
