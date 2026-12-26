import { describe, expect, it } from 'vitest';
import { diagnose } from '../src/diagnose.ts';
import { airport } from './fixtures.ts';

const kind = (over: Parameters<typeof airport>[0]) => {
  const d = diagnose(airport(over));
  return `${d.bottleneck}/${d.confidence}`;
};

describe('diagnose', () => {
  it('infers a terminal limit by elimination, never with high confidence', () => {
    expect(kind({})).toBe('terminal/medium');
    expect(kind({ instrumentRate: null, capacityProfileYear: null })).toBe('terminal/low');
    expect(diagnose(airport()).evidence.join(' ')).toContain('this is an inference');
  });

  it('puts a legal passenger limit first, only when traffic is close to it', () => {
    // 5.5 million departing passengers is 11 million in total, or 88% of the SNA limit.
    expect(kind({ code: 'SNA', passengers: 5_500_000 })).toBe('regulation/high');
    expect(kind({ code: 'SNA', passengers: 3_000_000 })).toBe('terminal/medium');
  });

  it('treats an FAA flight limit as a runway limit', () => {
    expect(kind({ code: 'LGA' })).toBe('runway/high');
  });

  it('needs busy runways and a delay signal together', () => {
    const busy = { dailyOperations: 0.8 * 60 * 16 };
    expect(kind(busy)).toBe('terminal/medium');
    expect(kind({ ...busy, taxiOutMinutes: 22 })).toBe('runway/medium');
    expect(kind({ ...busy, taxiOutMinutes: 22, nasDelaySharePct: 35 })).toBe('runway/high');
    expect(kind({ taxiOutMinutes: 22, nasDelaySharePct: 35 })).toBe('terminal/medium');
  });

  it('has only low confidence in a runway limit without an FAA rate', () => {
    expect(kind({ instrumentRate: null, taxiOutMinutes: 22, nasDelaySharePct: 35, dailyOperations: 400 })).toBe('runway/low');
  });

  it('advises against building when traffic shrank or flights are not full', () => {
    expect(kind({ growthSince2019Pct: -20, growthLastYearPct: -2, loadFactorPct: 72 })).toBe('demand/high');
    expect(kind({ growthSince2019Pct: -20, growthLastYearPct: -2 })).toBe('demand/medium');
    expect(kind({ loadFactorPct: 50 })).toBe('demand/medium');
  });

  it('says unclear when signals are mixed or data is missing', () => {
    expect(kind({ growthSince2019Pct: 2 })).toBe('unclear/low');
    expect(kind({ growthSince2019Pct: null })).toBe('unclear/low');
    expect(kind({ passengers: null, loadFactorPct: null, growthLastYearPct: null })).toBe('unclear/low');
  });
});

describe('runways without an FAA rate', () => {
  const none = { instrumentRate: null, capacityProfileYear: null };

  it('rules them out at a quiet airport, and says why', () => {
    expect(kind({ ...none, dailyOperations: 10 * 16 })).toBe('terminal/medium');
    expect(kind({ ...none, dailyOperations: 11 * 16 })).toBe('terminal/low');
    expect(diagnose(airport({ ...none, dailyOperations: 48 })).evidence.join(' ')).toContain('averages 3.0 flights an hour');
  });

  it('keeps low confidence for very small airports and without delay data', () => {
    expect(kind({ ...none, dailyOperations: 48, hubSize: 'nonhub' })).toBe('terminal/low');
    expect(kind({ ...none, dailyOperations: 48, taxiOutMinutes: null })).toBe('terminal/low');
    expect(kind({ ...none, dailyOperations: null })).toBe('terminal/low');
  });
});
