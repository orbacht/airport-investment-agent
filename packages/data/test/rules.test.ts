import type { DuckDBConnection } from '@duckdb/node-api';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { connect, rows } from '../src/db.ts';
import { FLAG_ROWS_SQL, FLIGHT_TYPE_SQL, GAPS_SQL, ROUTES_SQL, TIER_SQL } from '../src/rules.ts';

let db: DuckDBConnection;

interface Row {
  carrier?: string;
  year?: number;
  month?: number;
  departures?: number;
  scheduled?: number;
  seats?: number;
  passengers?: number;
  freight?: number;
  mail?: number;
  distance?: number;
  origin?: number;
  dest?: number;
  type?: number;
  config?: number;
  cls?: string;
  source?: string;
}

/** Defaults describe a normal month: 30 flights on a 180-seat jet. */
async function add(...list: Row[]): Promise<void> {
  const values = list.map((r) => {
    const dep = r.departures ?? 30;
    const seats = r.seats ?? dep * 180;
    return `(${r.scheduled ?? dep}, ${dep}, ${seats}, ${r.passengers ?? Math.round(seats * 0.8)}, ${r.freight ?? 0}, ${r.mail ?? 0}, ${r.distance ?? 1000},
      '${r.carrier ?? 'XX'}', ${r.origin ?? 1}, ${r.dest ?? 2}, ${r.type ?? 838}, ${r.config ?? 1},
      ${r.year ?? 2026}, ${r.month ?? 1}, '${r.cls ?? 'F'}', '${r.source ?? 'DU'}')`;
  });
  await db.run(`INSERT INTO t100 VALUES ${values.join(',')}`);
}

async function months(list: [number, number][]): Promise<void> {
  await db.run(`INSERT INTO loaded_months VALUES ${list.map(([y, m]) => `(${y * 12 + m}, ${y}, ${m})`).join(',')}`);
}
const year = (y: number, last = 12): [number, number][] => Array.from({ length: last }, (_, i) => [y, i + 1]);

async function run(): Promise<void> {
  await db.run(FLAG_ROWS_SQL);
  await db.run(ROUTES_SQL);
  await db.run(GAPS_SQL);
}
const gaps = () =>
  rows<{ carrier: string; airport: string; year: number; month: number; reason: string }>(
    db, 'SELECT carrier, airport, year, month, reason FROM coverage_gaps ORDER BY ALL');

beforeEach(async () => {
  db = await connect();
  await db.run(`
    CREATE TYPE flight_type AS ENUM ('passenger', 'cargo', 'other');
    CREATE TYPE quality_flag AS ENUM ('ok', 'flagged');
    CREATE TABLE t100 (departures_scheduled DOUBLE, departures_performed DOUBLE, seats DOUBLE, passengers DOUBLE,
      freight DOUBLE, mail DOUBLE, distance DOUBLE, carrier VARCHAR, origin_id INTEGER, dest_id INTEGER, aircraft_type INTEGER,
      aircraft_config INTEGER, year INTEGER, month INTEGER, class VARCHAR, data_source VARCHAR);
    CREATE TABLE bts_airport (airport_id INTEGER, code VARCHAR, is_us BOOLEAN);
    INSERT INTO bts_airport VALUES (1, 'AAA', true), (2, 'BBB', false), (3, 'CCC', true);
    CREATE TABLE loaded_months (idx INTEGER, year INTEGER, month INTEGER);`);
});
afterEach(() => db.closeSync());

describe('flight type', () => {
  it.each([
    [1, 'F', 100, 'passenger'],
    [3, 'F', 100, 'passenger'],
    [1, 'L', 100, 'passenger'],
    [2, 'L', 0, 'cargo'],
    [2, 'F', 7, 'cargo'],
    [1, 'G', 9, 'cargo'],
    [3, 'P', 0, 'cargo'],
    [1, 'R', 0, 'cargo'],
    [1, 'F', 0, 'other'],
  ])('configuration %i, class %s, %i seats is %s', async (config, cls, seats, expected) => {
    const [row] = await rows<{ t: string }>(
      db, `SELECT ${FLIGHT_TYPE_SQL} AS t FROM (SELECT ${config} AS aircraft_config, '${cls}' AS class, ${seats} AS seats)`);
    expect(row?.t).toBe(expected);
  });
});

describe('low seats per departure', () => {
  const flags = () => rows<{ carrier: string; quality_flag: string }>(
    db, 'SELECT DISTINCT carrier, quality_flag::VARCHAR AS quality_flag FROM routes_monthly ORDER BY ALL');

  it('flags departures that the seat count cannot support', async () => {
    await add({}, { month: 2 }, { month: 3 }, { carrier: 'BAD', departures: 2900, seats: 10150 });
    await run();
    expect(await flags()).toEqual([
      { carrier: 'BAD', quality_flag: 'flagged' },
      { carrier: 'XX', quality_flag: 'ok' },
    ]);
  });

  it('keeps a real launch with a large jump in departures', async () => {
    await add({ departures: 5 }, { month: 2, departures: 900 }, { month: 3, departures: 950 });
    await run();
    expect(await flags()).toEqual([{ carrier: 'XX', quality_flag: 'ok' }]);
  });

  it('ignores small aircraft and rows with few departures', async () => {
    await add(
      { type: 35, seats: 180 }, { type: 35, seats: 180, month: 2 }, { type: 35, seats: 20, month: 3 },
      {}, { month: 2 }, { month: 3, departures: 6, seats: 100 },
    );
    await run();
    expect(await flags()).toEqual([{ carrier: 'XX', quality_flag: 'ok' }]);
  });

  it('records every flagged row as a coverage gap at the US airport only', async () => {
    await months(year(2026, 3));
    await add({}, { month: 2 }, { month: 3 }, { carrier: 'BAD', departures: 2900, seats: 10150, month: 3 });
    await run();
    expect(await gaps()).toEqual([{ carrier: 'BAD', airport: 'AAA', year: 2026, month: 3, reason: 'flagged_row' }]);
  });
});

describe('routes', () => {
  it('adds up aircraft types, drops rows without departures and keeps one row per key', async () => {
    await add({}, { type: 612, departures: 10, seats: 1000, passengers: 900 }, { departures: 0, seats: 0, month: 2 });
    await run();
    const out = await rows(db, 'SELECT month, departures_performed, seats, passengers FROM routes_monthly');
    expect(out).toEqual([{ month: 1, departures_performed: 40, seats: 6400, passengers: 5220 }]);
  });

  it('adds up freight and mail separately', async () => {
    await add({ freight: 1000, mail: 50 }, { type: 612, freight: 500 });
    await run();
    expect(await rows(db, 'SELECT freight_lb, mail_lb FROM routes_monthly')).toEqual([{ freight_lb: 1500, mail_lb: 50 }]);
  });

  it('stores missing schedules and distances as NULL, not zero', async () => {
    await add({ source: 'IF', scheduled: 0, distance: 0 });
    await run();
    expect(await rows(db, 'SELECT departures_scheduled, distance FROM routes_monthly'))
      .toEqual([{ departures_scheduled: null, distance: null }]);
  });
});

describe('coverage gaps', () => {
  const fly = (carrier: string, list: [number, number][]) => add(...list.map(([y, m]) => ({ carrier, year: y, month: m })));

  it('finds a single missing month between reported months', async () => {
    await months(year(2026, 9));
    await fly('XX', year(2026, 9).filter(([, m]) => m !== 6));
    await run();
    expect(await gaps()).toEqual([{ carrier: 'XX', airport: 'AAA', year: 2026, month: 6, reason: 'interior' }]);
  });

  it('labels silence that runs to the last month as trailing', async () => {
    await months(year(2026, 9));
    await fly('XX', year(2026, 7));
    await fly('YY', year(2026, 9));
    await run();
    expect((await gaps()).map((g) => [g.carrier, g.month, g.reason])).toEqual([['XX', 8, 'trailing'], ['XX', 9, 'trailing']]);
  });

  it('labels silence as replaced when another carrier takes over the routes', async () => {
    await months(year(2026, 9));
    await fly('OLD', year(2026, 7));
    // The first month alone falls short of the threshold; the whole period does not.
    await add({ carrier: 'NEW', month: 8, departures: 22 }, { carrier: 'NEW', month: 9, departures: 34 });
    await run();
    expect((await gaps()).map((g) => [g.carrier, g.month, g.reason])).toEqual([['OLD', 8, 'replaced'], ['OLD', 9, 'replaced']]);
  });

  it('treats the same silence in another year as seasonal', async () => {
    const all = [...year(2024), ...year(2025), ...year(2026, 9)];
    await months(all);
    await fly('XX', all.filter(([, m]) => m !== 2));
    await run();
    expect(await gaps()).toEqual([]);
  });

  it('does not report a dropped airport while the carrier still reports', async () => {
    await months(year(2026, 9));
    await fly('XX', year(2026, 9));
    await add(...year(2026, 4).map(([y, m]) => ({ carrier: 'XX', year: y, month: m, origin: 3 })));
    await run();
    expect(await gaps()).toEqual([]);
  });

  it('never treats the unloaded years as a gap', async () => {
    const all = [...year(2019), ...year(2022)];
    await months(all);
    await fly('XX', all);
    await fly('OLD', year(2019));
    await run();
    expect(await gaps()).toEqual([]);
  });

  it('ignores carriers that fly only occasionally', async () => {
    await months(year(2026, 9));
    await add(...[1, 2, 3, 5, 6].map((month) => ({ month, departures: 4 })));
    await run();
    expect(await gaps()).toEqual([]);
  });
});

describe('tier', () => {
  it.each([['P', 1], ['CS', 2], ['GA', 3], ['R', 3], [null, null]])('service level %s is tier %s', async (level, tier) => {
    const [row] = await rows<{ t: number | null }>(
      db, `SELECT ${TIER_SQL} AS t FROM (SELECT ${level ? `'${level}'` : 'NULL::VARCHAR'} AS service_level)`);
    expect(row?.t).toBe(tier);
  });
});
