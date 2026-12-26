import path from 'node:path';
import { DuckDBInstance } from '@duckdb/node-api';
import { beforeAll, describe, expect, it } from 'vitest';
import { diagnose } from '../src/diagnose.ts';
import { OPERATING_LIMITS } from '../src/limits.ts';
import { loadMetrics, WINDOW } from '../src/metrics.ts';
import { type ComponentScores, rankAirports, scoreComponents } from '../src/score.ts';
import type { AirportMetrics } from '../src/types.ts';

/** Checks the real snapshot, so a data or rule change that alters a key conclusion is noticed. */
let metrics: AirportMetrics[];
let scored: ComponentScores[];
let query: (sql: string) => Promise<unknown>;
const get = (code: string) => {
  const found = metrics.find((m) => m.code === code);
  if (!found) throw new Error(`${code} is missing`);
  return found;
};

beforeAll(async () => {
  const file = path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb');
  const db = await (await DuckDBInstance.create(file, { access_mode: 'READ_ONLY' })).connect();
  metrics = await loadMetrics(db);
  scored = scoreComponents(metrics);
  query = async (sql) => (await db.runAndReadAll(sql)).getRows()[0]?.[0];
});

describe('real data', () => {
  it('covers every tier 1 and tier 2 airport once, and nothing else', async () => {
    expect(BigInt(metrics.length)).toBe(await query('SELECT count(*) FROM airports WHERE tier IN (1, 2)'));
    expect(new Set(metrics.map((m) => m.code)).size).toBe(metrics.length);
  });

  it('uses the last 12 months that all three sources share', async () => {
    const last = `SELECT strftime(least(
      (SELECT max(make_date(year, month, 1)) FROM routes_monthly_clean),
      (SELECT max(make_date(year, month, 1)) FROM bts_airport_summary),
      (SELECT max(make_date(year, month, 1)) FROM ontime_monthly)), '%Y-%m')`;
    expect(await query(last)).toBe(WINDOW.to);
  });

  it('matches a separate count of San Francisco passengers', async () => {
    const sql = `SELECT sum(passengers)::DOUBLE FROM bts_airport_summary WHERE airport = 'SFO'
      AND make_date(year, month, 1) BETWEEN DATE '2025-09-01' AND DATE '2026-08-01'`;
    expect(get('SFO').passengers).toBe(await query(sql));
  });

  it('keeps every score between 0 and 100', () => {
    for (const a of rankAirports(scored)) {
      expect(a.score).toBeGreaterThanOrEqual(0);
      expect(a.score).toBeLessThanOrEqual(100);
    }
  });

  it('has an airport for every official limit', () => {
    for (const limit of OPERATING_LIMITS) expect(get(limit.code).passengers).toBeGreaterThan(0);
  });

  it('reads New Haven as unscored for congestion, not as zero', () => {
    const hvn = scored.find((s) => s.metrics.code === 'HVN');
    expect(hvn?.components.congestion).toBeNull();
    expect(hvn?.confidence).toBe('low');
  });

  it.each([
    ['SNA', 'regulation'],
    ['SFO', 'runway'],
    ['BOS', 'runway'],
    ['LAX', 'demand'],
    ['MCO', 'terminal'],
  ])('diagnoses %s as %s', (code, bottleneck) => {
    expect(diagnose(get(code)).bottleneck).toBe(bottleneck);
  });
});
