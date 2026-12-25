import { describe, expect, it } from 'vitest';
import { currentFlight, simulate } from '../src/index.ts';
import { airport } from './fixtures.ts';

const extra = { dailyDepartures: 10, seatsPerFlight: 100, loadFactorPct: 80 };

describe('simulate', () => {
  it('adds passengers from flights, seats and load factor', () => {
    const s = simulate(airport({ passengers: 2_920_000 }), extra);
    expect(s.addedPassengers).toBe(292_000);
    expect(s.addedPassengersPct).toBeCloseTo(10);
  });

  it('counts each departure as a takeoff and a landing on the runways', () => {
    // 480 flights over 16 hours at 60 an hour is 50%. 20 more flights add 2.08 points.
    const s = simulate(airport({ dailyOperations: 480, instrumentRate: 60 }), extra);
    expect(s.runwayUse?.nowPct).toBeCloseTo(50);
    expect(s.runwayUse?.thenPct).toBeCloseTo(52.08, 2);
    expect(s.runwayUse?.roomForDepartures).toBe(96);
    expect(s.verdict).toBe('fits');
    expect(simulate(airport({ dailyOperations: 480, instrumentRate: 60 }), { ...extra, dailyDepartures: 96 }).verdict).toBe('tight');
    expect(simulate(airport({ dailyOperations: 480, instrumentRate: 60 }), { ...extra, dailyDepartures: 300 }).verdict).toBe('overRunway');
  });

  it('does not guess when there is no FAA runway rate', () => {
    const s = simulate(airport({ instrumentRate: null }), extra);
    expect(s.runwayUse).toBeNull();
    expect(s.verdict).toBe('unknown');
  });

  it('puts official limits before runways', () => {
    const sna = airport({ code: 'SNA', passengers: 5_500_000 });
    expect(simulate(sna, extra).verdict).toBe('nearLimit');
    expect(simulate({ ...sna, passengers: 3_000_000 }, extra).verdict).toBe('fits');
    const over = simulate(sna, { ...extra, dailyDepartures: 40 });
    expect(over.limitUse?.nowPct).toBeCloseTo(90.16, 1);
    expect(over.verdict).toBe('overLimit');
    expect(simulate(airport({ code: 'DCA' }), extra).verdict).toBe('rule');
  });

  it('starts from the average flight, and refuses impossible input', () => {
    const flight = currentFlight(airport({ passengers: 730_000, passengerDepartures: 7300, loadFactorPct: 80 }));
    expect(flight).toEqual({ dailyDepartures: 20, seatsPerFlight: 125, loadFactorPct: 80 });
    expect(currentFlight(airport({ passengers: null }))).toBeNull();
    expect(() => simulate(airport(), { ...extra, loadFactorPct: 101 })).toThrow(RangeError);
    expect(() => simulate(airport(), { ...extra, dailyDepartures: Number.NaN })).toThrow(RangeError);
  });
});
