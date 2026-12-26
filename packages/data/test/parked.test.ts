import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { DuckDBConnection } from '@duckdb/node-api';
import { connect } from '../src/db.ts';
import { typicalPeaks } from '../src/parked.ts';

/** day, tail, origin, dest, departure, arrival and planned departure, with times as BTS writes them. */
type Flight = [string, string, number, number, number, number, number?];

describe('aircraft parked at the busiest time', () => {
  let db: DuckDBConnection;
  beforeEach(async () => { db = await connect(); });
  afterEach(() => db.closeSync());

  async function peakAt(airport: number, flights: Flight[]) {
    const values = flights.map(([day, tail, origin, dest, dep, arr, planned = dep]) => `(DATE '${day}', '${tail}', ${origin}, ${dest}, ${dep}, ${arr}, ${planned})`);
    await db.run(`CREATE TABLE flights AS SELECT * FROM (VALUES ${values.join(', ')}) t(day, tail, origin, dest, dep, arr, planned)`);
    return (await typicalPeaks(db)).find((p) => p.airport_id === airport)?.typical;
  }

  it('counts aircraft that are parked at the same time', async () => {
    expect(await peakAt(2, [
      ['2026-07-01', 'A', 1, 2, 800, 900], ['2026-07-01', 'A', 2, 1, 1000, 1100],
      ['2026-07-01', 'B', 3, 2, 830, 930], ['2026-07-01', 'B', 2, 3, 1010, 1110],
      ['2026-07-01', 'C', 3, 2, 1200, 1300], ['2026-07-01', 'C', 2, 3, 1400, 1500],
    ])).toBe(2);
  });

  it('counts only the last hour of a long stay', async () => {
    expect(await peakAt(2, [
      ['2026-07-01', 'A', 1, 2, 800, 900], ['2026-07-01', 'A', 2, 1, 1800, 1900],
      ['2026-07-01', 'B', 3, 2, 1000, 1100], ['2026-07-01', 'B', 2, 3, 1200, 1300],
    ])).toBe(1);
  });

  it('handles a stay over midnight and a late flight that leaves the next day', async () => {
    expect(await peakAt(2, [
      ['2026-07-01', 'A', 1, 2, 2200, 2300], ['2026-07-01', 'A', 2, 1, 30, 130, 2355],
      ['2026-07-01', 'B', 3, 2, 2230, 2310], ['2026-07-02', 'B', 2, 3, 45, 200],
    ])).toBe(2);
  });

  it('leaves out an aircraft whose next flight starts somewhere else', async () => {
    expect(await peakAt(2, [['2026-07-01', 'A', 1, 2, 800, 900], ['2026-07-01', 'A', 3, 1, 1000, 1100]])).toBeUndefined();
  });
});
