import path from 'node:path';
import { DuckDBInstance } from '@duckdb/node-api';
import { beforeAll, describe, expect, it } from 'vitest';
import { countGates, median } from '../src/buildGates.ts';
import { diagnose } from '../src/diagnose.ts';
import table from '../src/gates.json' with { type: 'json' };
import { bestCount, busiestTime, GATE_MARGIN, gateUse, MIN_PARKED_COVERAGE_PCT, PUBLISHED_GATES } from '../src/gates.ts';
import { loadMetrics } from '../src/metrics.ts';
import type { AirportMetrics } from '../src/types.ts';

const at = (ref?: string) => ({ lat: 0, lon: 0, tags: (ref === undefined ? {} : { ref }) as Record<string, string> });

async function realMetrics(): Promise<AirportMetrics[]> {
  const file = path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb');
  return loadMetrics(await (await DuckDBInstance.create(file, { access_mode: 'READ_ONLY' })).connect());
}

describe('counting gates', () => {
  it('counts gate numbers, not doors or map points', () => {
    expect(countGates([at('C8'), at('C8A'), at('C8B'), at('Gate C9'), at('C9'), at()])).toBe(2);
    expect(countGates([at('1;2'), at('3')])).toBe(3);
    expect(countGates([at('A'), at('B')])).toBe(2);
  });

  it('moves the map count into the published range', () => {
    const range = { low: 10, high: 15, basis: '', url: '' };
    expect([bestCount(26, range), bestCount(12, range), bestCount(3, range), bestCount(7, null)]).toEqual([15, 12, 10, 7]);
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 2, 3])).toBe(2.5);
  });
});

describe('gate use of real airports', () => {
  let metrics: AirportMetrics[];
  const use = (code: string) => gateUse(metrics.find((m) => m.code === code)!);
  beforeAll(async () => { metrics = await realMetrics(); });

  it('compares with middle values that fit the current snapshot', () => {
    for (const size of ['large', 'medium', 'small'] as const) {
      const group = metrics.filter((m) => m.hubSize === size).flatMap((m) => gateUse(m) ?? []);
      expect(Math.round(median(group.map((g) => g.passengersPerGate)))).toBe(table.middle[size].passengersPerGate);
      expect(median(group.map((g) => g.departuresPerGatePerDay)).toFixed(2)).toBe(table.middle[size].departuresPerGatePerDay.toFixed(2));
    }
  });

  it('finds busy and quiet gates', () => {
    for (const code of ['AUS', 'BNA', 'CHS', 'HVN', 'JAX', 'RDU']) expect([code, use(code)?.level]).toEqual([code, 'busy']);
    for (const code of ['ATW', 'CID', 'IAD', 'LBB', 'MDT', 'MSO', 'ORF', 'ROC', 'SYR']) expect([code, use(code)?.level]).toEqual([code, 'quiet']);
  });

  it('gives no level where the counts lead to different results', () => {
    // The map has 26 gates at Des Moines and 2 at Jackson Hole. In reality there are about 13 and 11.
    for (const code of ['DSM', 'JAC', 'MEM']) expect([code, use(code)?.level]).toEqual([code, null]);
    expect(use('DSM')?.gates).toBe(13);
    expect(diagnose(metrics.find((m) => m.code === 'JAC')!).evidence.join(' ')).toContain('lead to different results');
    expect(use('FAT')).toBeNull();
  });

  it('has a published count for every hub where the map alone would change the confidence', () => {
    const missing = metrics.filter((m) => {
      const d = diagnose(m);
      const g = gateUse(m);
      if (d.bottleneck !== 'terminal' || !g?.middle || PUBLISHED_GATES[m.code]) return false;
      const ratios = [g.passengersPerGate / g.middle.passengersPerGate, g.departuresPerGatePerDay / g.middle.departuresPerGatePerDay];
      return d.confidence === 'medium' ? Math.max(...ratios) <= 1 - GATE_MARGIN : Math.min(...ratios) >= 1 + GATE_MARGIN;
    });
    expect(missing.map((m) => m.code)).toEqual([]);
  });
});

describe('aircraft parked at the busiest time', () => {
  let metrics: AirportMetrics[];
  const metric = (code: string) => metrics.find((m) => m.code === code)!;
  beforeAll(async () => { metrics = await realMetrics(); });

  it('compares the typical peak with the gate count', () => {
    expect(busiestTime(metric('AUS'))).toEqual({ aircraftParked: 23, shareOfGatesPct: 68 });
  });

  it('never shows more aircraft than gates, and only hubs with enough flights in the delay data', () => {
    const shown = metrics.filter((m) => busiestTime(m));
    expect(shown.length).toBe(81);
    for (const m of shown) {
      expect(busiestTime(m)!.shareOfGatesPct).toBeLessThanOrEqual(100);
      expect(m.onTimeCoveragePct).toBeGreaterThanOrEqual(MIN_PARKED_COVERAGE_PCT);
      expect(m.hubSize).toMatch(/large|medium|small/);
    }
  });

  it('is null at JFK, where many foreign airlines are missing from the delay data', () => {
    expect(busiestTime(metric('JFK'))).toBeNull();
    expect(busiestTime({ ...metric('AUS'), onTimeCoveragePct: null })).toBeNull();
  });
});
