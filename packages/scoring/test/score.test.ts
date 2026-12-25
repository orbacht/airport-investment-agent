import { describe, expect, it } from 'vitest';
import { applyWeights, type ComponentScores, DEFAULT_WEIGHTS, rankAirports, rankStability, scoreComponents } from '../src/score.ts';
import { airport } from './fixtures.ts';

const parts = (code: string, growth: number | null, loadFactor: number | null, congestion: number | null, scale: number | null): ComponentScores => ({
  metrics: airport({ code }),
  components: { growth, loadFactor, congestion, scale },
  confidence: 'high',
  confidenceReasons: [],
});

describe('component scores', () => {
  it('uses the position among tier 1 airports, with ties at the middle', () => {
    const scored = scoreComponents([1, 2, 2, 4].map((passengers, i) => airport({ code: `A${i}`, passengers })));
    expect(scored.map((s) => s.components.scale)).toEqual([12.5, 50, 50, 87.5]);
  });

  it('does not let tier 2 airports change the scale', () => {
    const tier1 = [airport({ code: 'A', passengers: 10 }), airport({ code: 'B', passengers: 20 })];
    const alone = scoreComponents(tier1);
    const mixed = scoreComponents([...tier1, airport({ code: 'C', tier: 2, passengers: 1 })]);
    expect(mixed.slice(0, 2).map((s) => s.components)).toEqual(alone.map((s) => s.components));
    expect(mixed[2]?.components.scale).toBe(0);
  });

  it('keeps missing data as missing', () => {
    const [scored] = scoreComponents([airport({ lateDeparturesPct: null, taxiOutMinutes: null })]);
    expect(scored?.components.congestion).toBeNull();
    expect(scored?.confidence).toBe('low');
    expect(scored?.confidenceReasons.join()).toContain('No on-time data');
  });

  it('lowers confidence one step for one weakness and two for more', () => {
    const level = (over: object) => scoreComponents([airport(over)])[0]?.confidence;
    expect(level({})).toBe('high');
    expect(level({ missingReportsPct: 5 })).toBe('medium');
    expect(level({ missingReportsPct: 5, onTimeCoveragePct: 30 })).toBe('low');
    expect(level({ tier: 2 })).toBe('low');
  });
});

describe('weights', () => {
  it('computes the weighted average by hand', () => {
    // 0.30 * 80 + 0.25 * 60 + 0.25 * 40 + 0.20 * 20 = 53
    expect(applyWeights(parts('A', 80, 60, 40, 20)).score).toBe(53);
    expect(applyWeights(parts('A', 80, 60, 40, 20)).scoreRange).toEqual({ low: 53, high: 53 });
  });

  it('scales up the other weights when a component is missing, and shows the range', () => {
    // Known part: 24 + 15 + 4 = 43 of 75 points of weight.
    const scored = applyWeights(parts('A', 80, 60, null, 20));
    expect(scored.score).toBe(57.3);
    expect(scored.scoreRange).toEqual({ low: 43, high: 68 });
  });

  it('gives no score when less than half of the weight is known', () => {
    expect(applyWeights(parts('A', 80, null, null, null)).score).toBeNull();
    expect(rankAirports([parts('A', null, null, null, null)])).toEqual([]);
  });

  it('depends on the ratio of the weights only', () => {
    const a = parts('A', 80, 60, 40, 20);
    const doubled = { growth: 60, loadFactor: 50, congestion: 50, scale: 40 };
    expect(applyWeights(a, doubled).score).toBe(applyWeights(a, DEFAULT_WEIGHTS).score);
  });

  it.each([
    { growth: -1, loadFactor: 1, congestion: 1, scale: 1 },
    { growth: 0, loadFactor: 0, congestion: 0, scale: 0 },
    { growth: Number.NaN, loadFactor: 1, congestion: 1, scale: 1 },
  ])('rejects invalid weights %o', (weights) => {
    expect(() => applyWeights(parts('A', 1, 1, 1, 1), weights)).toThrow(RangeError);
  });
});

describe('ranking', () => {
  it('sorts by score, shares ranks on ties and ignores input order', () => {
    const list = [parts('C', 50, 50, 50, 50), parts('A', 90, 90, 90, 90), parts('B', 50, 50, 50, 50), parts('D', 10, 10, 10, 10)];
    const view = (l: ComponentScores[]) => rankAirports(l).map((a) => [a.metrics.code, a.rank]);
    expect(view(list)).toEqual([['A', 1], ['B', 2], ['C', 2], ['D', 4]]);
    expect(view([...list].reverse())).toEqual(view(list));
  });

  it('shows how far a rank moves when the weights change', () => {
    const stable = rankStability([parts('A', 90, 90, 90, 90), parts('B', 100, 30, 30, 30), parts('C', 30, 45, 60, 60)]);
    expect(stable[0]).toEqual({ code: 'A', rank: 1, bestRank: 1, worstRank: 1 });
    expect(stable[1]).toEqual({ code: 'B', rank: 2, bestRank: 2, worstRank: 3 });
  });

  it('handles a single weight of 100', () => {
    const only = { growth: 100, loadFactor: 0, congestion: 0, scale: 0 };
    expect(rankStability([parts('A', 90, 1, 1, 1), parts('B', 10, 1, 1, 1)], only)[0]).toMatchObject({ code: 'A', rank: 1 });
  });
});
