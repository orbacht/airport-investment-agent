import path from 'node:path';
import { DEFAULT_WEIGHTS } from '@airport-agent/scoring';
import { AirportData } from '@airport-agent/server/airports';
import { createTools, type ToolResult } from '@airport-agent/server/tools';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { findAirport, type PanelData, rankingQuestion, rankRows, startingFields } from '../src/panel/model.ts';

let data: AirportData;
let panel: PanelData;

beforeAll(async () => {
  data = await AirportData.open(path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb'));
  // The same round trip as the browser makes.
  panel = JSON.parse(JSON.stringify(data.panel())) as PanelData;
});
afterAll(() => data.close());

const newEngland = { area: 'New England', minPassengers: 0 };

describe('rankRows', () => {
  it('gives the same order and scores as the chat, also with other weights', async () => {
    const tool = createTools(data).rank_airports as unknown as {
      execute(input: unknown): Promise<ToolResult<{ airports: { code: string; score: number }[] }>>;
    };
    for (const weights of [DEFAULT_WEIGHTS, { growth: 10, loadFactor: 40, congestion: 20, scale: 60 }]) {
      const result = await tool.execute({ region: 'New England', weights, limit: 15 });
      if (!result.ok) throw new Error(result.reason);
      const { rows } = rankRows(panel.airports, weights, newEngland);
      expect(rows.slice(0, 15).map((r) => [r.airport.metrics.code, r.airport.score])).toEqual(
        result.data.airports.map((a) => [a.code, a.score]),
      );
    }
  });

  it('counts airports that the weights leave without a score', () => {
    const all = rankRows(panel.airports, DEFAULT_WEIGHTS, newEngland);
    const congestion = rankRows(panel.airports, { growth: 0, loadFactor: 0, congestion: 100, scale: 0 }, newEngland);
    expect(all.rows.every((r) => r.moved === 0)).toBe(true);
    expect(congestion.unranked).toBeGreaterThan(all.unranked);
    expect(congestion.rows.length + congestion.unranked).toBe(all.rows.length + all.unranked);
  });

  it('filters by size, and returns nothing without weights', () => {
    const { rows } = rankRows(panel.airports, DEFAULT_WEIGHTS, { area: 'MA', minPassengers: 1_000_000 });
    expect(rows.map((r) => r.airport.metrics.code)).toEqual(['BOS']);
    expect(rankRows(panel.airports, { growth: 0, loadFactor: 0, congestion: 0, scale: 0 }, newEngland).rows).toEqual([]);
  });
});

it('finds an airport by code, label or city, and does not guess', () => {
  const code = (text: string) => findAirport(panel.airports, text)?.metrics.code;
  expect(code('bos')).toBe('BOS');
  expect(code('Boston')).toBe('BOS');
  expect(code('SNA, Santa Ana, CA')).toBe('SNA');
  expect(code('zzzz')).toBeUndefined();
  expect(code('  ')).toBeUndefined();
});

it('writes the panel ranking as a chat question', () => {
  expect(rankingQuestion(DEFAULT_WEIGHTS, newEngland)).toBe('Rank airports in New England. Which ones stand out, and what limits them?');
  expect(rankingQuestion({ ...DEFAULT_WEIGHTS, congestion: 80 }, { area: 'all', minPassengers: 1_000_000 })).toBe(
    'Rank US airports with at least 1,000,000 departing passengers. Use these weights: growth 30, load factor 25, congestion 80, scale 20. Which ones stand out, and what limits them?',
  );
});

it('starts the what-if from the airport, or not at all without flights', () => {
  const sfo = findAirport(panel.airports, 'SFO');
  if (!sfo) throw new Error('SFO');
  expect(startingFields(sfo)).toMatchObject({ dailyDepartures: 10, loadFactorPct: 82 });
  expect(startingFields({ ...sfo, metrics: { ...sfo.metrics, passengers: null } })).toBeNull();
});
