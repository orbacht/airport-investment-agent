import path from 'node:path';
import { DuckDBInstance, type DuckDBConnection } from '@duckdb/node-api';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { loadMetrics } from '../src/metrics.ts';
import { scoreComponents } from '../src/score.ts';

/** Each test changes a copy of the real tables, to prove which source feeds which measure. */
let db: DuckDBConnection;
const SNAPSHOT = path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb').replaceAll("'", "''");
const sfo = async () => {
  const found = scoreComponents(await loadMetrics(db)).find((s) => s.metrics.code === 'SFO');
  if (!found) throw new Error('SFO is missing');
  return found;
};

beforeEach(async () => {
  db = await (await DuckDBInstance.create(':memory:')).connect();
  await db.run(`ATTACH '${SNAPSHOT}' AS snap (READ_ONLY)`);
  for (const t of ['airports', 'bts_airport_summary', 'routes_monthly_clean', 'ontime_monthly', 'capacity_profiles', 'coverage_gaps']) {
    await db.run(`CREATE TABLE ${t} AS SELECT * FROM snap.${t}`);
  }
});
afterEach(() => db.closeSync());

it('takes growth, load factor and scale from the API', async () => {
  const before = await sfo();
  await db.run("UPDATE bts_airport_summary SET passengers = passengers / 2 WHERE airport = 'SFO' AND year::INT * 100 + month BETWEEN 202509 AND 202608");
  const after = await sfo();
  expect(after.metrics.passengers).toBeCloseTo((before.metrics.passengers ?? 0) / 2, -2);
  for (const part of ['growth', 'loadFactor', 'scale'] as const) {
    expect(after.components[part], part).toBeLessThan(before.components[part] ?? 0);
  }
  expect(after.components.congestion).toBe(before.components.congestion);
});

it('does not use passengers or seats from the route file, but still takes departures from it', async () => {
  const before = await sfo();
  await db.run("UPDATE routes_monthly_clean SET passengers = 1, seats = 2 WHERE origin = 'SFO'");
  expect(await sfo()).toEqual(before);
  await db.run("DELETE FROM routes_monthly_clean WHERE origin = 'SFO' AND month = 7");
  expect((await sfo()).metrics.passengerDepartures).toBeLessThan(before.metrics.passengerDepartures ?? 0);
});

it('leaves an airport without API data empty instead of using the file', async () => {
  await db.run("DELETE FROM bts_airport_summary WHERE airport = 'SFO'");
  const { metrics, components } = await sfo();
  expect(metrics).toMatchObject({ passengers: null, passengers2019: null, growthLastYearPct: null, growthSince2019Pct: null, loadFactorPct: null });
  expect(components).toMatchObject({ growth: null, loadFactor: null, scale: null });
  expect(metrics.passengerDepartures).toBeGreaterThan(0);
});
