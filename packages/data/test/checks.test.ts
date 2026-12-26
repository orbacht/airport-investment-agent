import { DuckDBInstance, type DuckDBConnection } from '@duckdb/node-api';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { CHECKS, runChecks, WINDOW } from '../src/checks.ts';
import { paths } from '../src/config.ts';
import { lit } from '../src/db.ts';
import { CLEAN_VIEW_SQL } from '../src/rules.ts';

/** Each test damages a small in-memory copy of the real snapshot. */
let db: DuckDBConnection;
const errors = CHECKS.filter((c) => c.level === 'error' && c.name !== 'Every expected month is loaded');
const failing = async () => (await runChecks(db, errors)).filter((r) => r.count > 0).map((r) => r.name);

beforeEach(async () => {
  db = await (await DuckDBInstance.create(':memory:')).connect();
  await db.run(`ATTACH ${lit(paths.snapshot)} AS snap (READ_ONLY)`);
  for (const t of ['airports', 'runways', 'carriers', 'coverage_gaps', 'capacity_profiles']) {
    await db.run(`CREATE TABLE ${t} AS SELECT * FROM snap.${t}`);
  }
  for (const t of ['routes_monthly', 'ontime_monthly']) {
    await db.run(`CREATE TABLE ${t} AS SELECT * FROM snap.${t} WHERE year::INT * 100 + month BETWEEN ${WINDOW.start} AND ${WINDOW.end}`);
  }
  await db.run(CLEAN_VIEW_SQL);
});
afterEach(() => db.closeSync());

it('covers 12 months in the comparison window', () => {
  expect(WINDOW).toEqual({ start: 202510, end: 202609 });
});

it('passes on the undamaged snapshot', async () => {
  expect(await failing()).toEqual([]);
});

it.each([
  ['a duplicate route', "INSERT INTO routes_monthly SELECT * FROM routes_monthly WHERE origin = 'LAX' LIMIT 1", 'No duplicate route keys'],
  ['negative passengers', "UPDATE routes_monthly SET passengers = -1 WHERE origin = 'LAX' AND destination = 'JFK' AND month = 5", 'No negative route values'],
  ['an unknown airport', "UPDATE routes_monthly SET destination = 'no such code' WHERE origin = 'LAX' AND destination = 'JFK'", 'Every code in routes'],
  ['a missing key airport month', "DELETE FROM routes_monthly WHERE origin = 'SNA' AND month = 3", 'Key airports'],
  ['an empty New England state', "DELETE FROM routes_monthly WHERE origin IN (SELECT code FROM airports WHERE state = 'VT')", 'Every New England state'],
  ['a flagged row without a gap entry', "DELETE FROM coverage_gaps WHERE reason = 'flagged_row'", 'Clean view leaves out'],
  ['a runway without a length', "UPDATE runways SET length_ft = 0 WHERE airport = 'LAX'", 'Every route has a cargo weight'],
  ['a wrong tier', "UPDATE airports SET tier = 2 WHERE code = 'BOS'", 'Tier agrees'],
])('fails on %s', async (_label, damage, expected) => {
  await db.run(damage);
  const names = await failing();
  expect(names.some((n) => n.startsWith(expected)), names.join(' | ')).toBe(true);
});
