import path from 'node:path';
import { SINGLE_RUNWAY_RATE, THRESHOLDS } from '@airport-agent/scoring';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AirportData } from '../src/airports.ts';
import { unverifiedNumbers } from '../src/numbers.ts';
import { createTools } from '../src/tools.ts';

let data: AirportData;
let run: (name: string, input: unknown) => Promise<any>;

beforeAll(async () => {
  data = await AirportData.open(path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb'));
  const tools = createTools(data) as unknown as Record<string, { inputSchema: { parse(v: unknown): unknown }; execute(v: unknown): Promise<unknown> }>;
  run = async (name, input) => {
    const t = tools[name];
    if (!t) throw new Error(name);
    return t.execute(t.inputSchema.parse(input));
  };
});
afterAll(() => data.close());

describe('the four example questions', () => {
  it.each([['South', 'MCO'], ['Midwest', 'ORD'], ['West', 'SAN'], ['Mid-Atlantic', 'EWR']])('ranks the %s with %s first', async (region, code) => {
    expect((await run('rank_airports', { region })).data.airports[0].code).toBe(code);
  });

  it('ranks New England only, and keeps the national rank', async () => {
    const r = await run('rank_airports', { region: 'New England' });
    expect(r.data.airports.map((a: { code: string }) => a.code).slice(0, 3)).toEqual(['BGR', 'BOS', 'HVN']);
    expect(r.data.airports[1]).toMatchObject({ rankInSelection: 2, rank: 21, limitedBy: 'runway' });
    expect(r.caveats.join()).toContain('never proven');
  });

  it('compares LAX and SNA congestion, with the SNA legal limit', async () => {
    const r = await run('compare_airports', { codes: ['LAX', 'sna'] });
    const [lax, sna] = r.data.airports;
    expect(lax).toMatchObject({ lateDeparturesPct: 20.6, averageTaxiOutMinutes: 18.2 });
    expect(sna).toMatchObject({ lateDeparturesPct: 20.6, averageTaxiOutMinutes: 16.1, limitedBy: 'regulation' });
    expect(sna.officialLimit.url).toContain('ocair.com');
  });

  it('splits Anchorage distances into passenger, cargo and all', async () => {
    const { data: d } = await run('flight_distances', { code: 'ANC' });
    const at3000 = (g: { shares: { overMiles: number; percent: number }[] }) => g.shares.find((s) => s.overMiles === 3000)?.percent;
    expect([at3000(d.passenger), at3000(d.cargo), at3000(d.all)]).toEqual([2.7, 51.7, 29.2]);
  });

  it('never claims to measure unmet demand at SFO', async () => {
    const r = await run('unmet_demand_signals', { code: 'SFO' });
    expect(r.data).toMatchObject({ unmetDemandIsMeasured: false, limitedBy: 'runway' });
    expect(r.data.growthSince2019Pct).toBe(-4.9);
    expect(r.caveats.join()).toContain('sign against large unmet demand');
    expect(r.data.fullRoutes).toBeGreaterThan(0);
    expect(r.data.fullRoutes).toBeLessThan(r.data.routesWithWeeklyService);
  });
});

describe('finding airports', () => {
  it('handles names, cities and old codes', async () => {
    expect((await run('find_airport', { query: 'Los Angeles' })).data[0].code).toBe('LAX');
    expect((await run('find_airport', { query: 'santa ana' })).data[0].code).toBe('SNA');
    expect((await run('airport_details', { code: 'PBI' })).data.code).toBe('DJT');
  });

  it.each([
    ['ZZZZ', 'not a US airport code'],
    ['LHR', 'outside the US'],
    ['WHP', 'Reliever airport'],
  ])('explains why %s is not scored', async (code, reason) => {
    const r = await run('airport_details', { code });
    expect(r.ok).toBe(false);
    expect(r.reason).toContain(reason);
  });

  it('fails the whole comparison when one code is unknown', async () => {
    expect((await run('compare_airports', { codes: ['SFO', 'ZZZZ'] })).ok).toBe(false);
  });
});

it.each([
  ['OHare', 'ORD'], ["O'Hare", 'ORD'], ['Saint Louis', 'STL'], ['St. Louis', 'STL'], ['Ft Lauderdale', 'FLL'], ['Maui', 'OGG'], ['NYC', 'JFK'], ['NYC airports', 'JFK'], ['Washington, DC', 'DCA'],
])('finds %s', async (query, code) => {
  expect((await run('find_airport', { query })).data[0].code).toBe(code);
});

it.each(['SEA', 'LGA', 'SAN'])('confirms the year 2019 in answers about %s', async (code) => {
  const results = [
    await run('unmet_demand_signals', { code }),
    await run('airport_details', { code }),
    await run('compare_airports', { codes: [code, 'ATL'] }),
  ];
  for (const r of results) expect(unverifiedNumbers('Passengers changed since 2019.', [r], '')).toEqual([]);
});

describe('ranking options', () => {
  it('lists up to 25 airports, and counts only those with a rank', async () => {
    const r = await run('rank_airports', { limit: 25 });
    expect(r.data.airports).toHaveLength(25);
    expect(r.data.airportsRanked).toBe(r.data.airportsMatching);
    expect((await run('airport_details', { code: 'SFO' })).data.airportsRanked).toBe(r.data.airportsRanked);
  });

  it('includes both when a region and states are given', async () => {
    const count = async (input: object) => (await run('rank_airports', input)).data.airportsMatching;
    expect(await count({ region: 'New England', states: ['NY'] })).toBe((await count({ region: 'New England' })) + (await count({ states: ['NY'] })));
    const r = await run('report_options', { region: 'New England', states: ['NY'] });
    expect(r.data.airportsText).toBe('all airports in New England, NY');
  });

  it('filters by size and limit type', async () => {
    const r = await run('rank_airports', { minDepartingPassengers: 5_000_000, limitedBy: 'terminal', limit: 15 });
    for (const a of r.data.airports) {
      expect(a.departingPassengers).toBeGreaterThanOrEqual(5_000_000);
      expect(a.limitedBy).toBe('terminal');
    }
  });

  it('gives the default weights only when others are used, so an answer can name both', async () => {
    const weights = { growth: 60, loadFactor: 25, congestion: 25, scale: 20 };
    const custom = await run('rank_airports', { weights, limit: 1 });
    expect(unverifiedNumbers('The growth weight went from 30 to 60.', [custom], '')).toEqual([]);
    expect((await run('compare_airports', { codes: ['BOS', 'JFK'], weights })).data.defaultWeights.growth).toBe(30);
    expect((await run('rank_airports', { limit: 1 })).data.defaultWeights).toBeUndefined();
  });

  it('applies custom weights and reports them', async () => {
    const weights = { growth: 0, loadFactor: 0, congestion: 0, scale: 100 };
    const r = await run('rank_airports', { weights, limit: 1 });
    expect(r.data).toMatchObject({ weights, airports: [{ code: 'ATL', rank: 1 }] });
  });

  it.each([
    ['rank_airports', { limit: 500 }],
    ['rank_airports', { weights: { growth: 0, loadFactor: 0, congestion: 0, scale: 0 } }],
    ['rank_airports', { states: ["CA'; DROP TABLE airports"] }],
    ['compare_airports', { codes: ['SFO'] }],
    ['flight_distances', { code: 'ANC', cutoffMiles: [-1] }],
  ])('rejects invalid input to %s: %o', async (name, input) => {
    await expect(run(name, input)).rejects.toThrow();
  });
});

it('lists relievers near a busy airport, nearest first', async () => {
  const { data: d } = await run('airport_details', { code: 'SFO' });
  const miles = d.nearbyRelievers.map((r: { miles: number }) => r.miles);
  expect(miles.length).toBeGreaterThan(0);
  expect(miles).toEqual([...miles].sort((a, b) => a - b));
  expect(Math.max(...miles)).toBeLessThanOrEqual(40);
  expect((await run('airport_details', { code: 'SFO' })).sources).toContainEqual(expect.objectContaining({ name: expect.stringContaining('FAA airport locations') }));
});

it('gives every successful result a period and sources', async () => {
  for (const [name, input] of [
    ['airport_details', { code: 'HVN' }],
    ['top_routes', { code: 'BOS' }],
    ['rank_airports', {}],
  ] as const) {
    const r = await run(name, input);
    expect(r).toMatchObject({ ok: true, period: '2025-09 to 2026-08' });
    expect(r.sources.length).toBeGreaterThan(0);
  }
});

it('gives airlines, regular destinations, punctuality and delay causes', async () => {
  const r = await run('airport_operations', { code: 'DAL' });
  expect(r.data.largestAirlines[0]).toMatchObject({ airline: 'Southwest Airlines Co.' });
  expect(r.data.passengersByMonth).toHaveLength(12);
  expect(r.data.punctuality.map((p: { period: string }) => p.period)).toEqual(['2025-09 to 2026-08', '2019', '2022', '2023', '2024', '2025']);
  const causes = Object.values(r.data.delayCauses as Record<string, number>);
  expect(causes.reduce((a, b) => a + b, 0)).toBeCloseTo(100, 0);
});

it('gives cargo in tons, and the parts agree with the total', async () => {
  const { data: d } = await run('airport_cargo', { code: 'MEM' });
  expect(d.largestAirlines[0].airline).toMatch(/Federal Express/);
  expect(Math.abs(d.departingTons + d.arrivingTons - d.totalTons)).toBeLessThanOrEqual(1);
  const sorted = await run('sort_airports', { measure: 'cargoTons' });
  expect(sorted.data.airports.slice(0, 3).map((a: { code: string }) => a.code)).toEqual(['ANC', 'SDF', 'MEM']);
  expect(sorted.data.airports[2].value).toBe(d.totalTons);
  expect(sorted.caveats.join()).toContain('fuel stop');
});

it('gives the length of every runway in feet', async () => {
  const { data: d } = await run('airport_details', { code: 'DEN' });
  expect(d.runwayLengths[0]).toEqual({ runway: '16R/34L', lengthFeet: 16000 });
  expect(d.runwayLengths).toHaveLength(d.runways);
  expect(d.longestRunwayFeet).toBe(16000);
});

it('leaves out one-off flights when it counts destinations, and keeps missing on-time data empty', async () => {
  const r = await run('airport_operations', { code: 'HVN' });
  expect(r.data.airlinesWithWeeklyFlights).toBe(2);
  expect(r.data.destinations).toBe((await run('top_routes', { code: 'HVN' })).data.destinations);
  expect(r.data.delayCauses).toBeNull();
});

it('sorts by one measured value, and leaves out airports without it', async () => {
  const taxi = await run('sort_airports', { measure: 'taxiOutMinutes', minDepartingPassengers: 5_000_000 });
  expect(taxi.data.airports[0].code).toBe('ORD');
  const smallest = await run('sort_airports', { measure: 'departingPassengers', order: 'lowest', limit: 3 });
  const values = smallest.data.airports.map((a: { value: number }) => a.value);
  expect(values).toEqual([...values].sort((a, b) => a - b));
  const since2019 = await run('sort_airports', { measure: 'growthSince2019', limit: 15 });
  expect(since2019.data.airports.map((a: { code: string }) => a.code)).not.toContain('BIH');
  expect(since2019.data.airports[0].value).toBeLessThan(2000);
  expect(since2019.caveats.join()).toContain('10,000');
  const late = await run('sort_airports', { measure: 'lateDepartures' });
  expect(late.data.airportsWithoutValue).toBeGreaterThan(50);
});

it('finds an airport by city and full state name', async () => {
  for (const [query, code] of [['Burlington, Vermont', 'BTV'], ['Portland Oregon', 'PDX'], ['Portland Maine', 'PWM'], ['Manchester New Hampshire', 'MHT']]) {
    expect((await run('find_airport', { query })).data[0].code).toBe(code);
  }
});

it('accepts the four-letter international form of a mainland code', async () => {
  expect((await run('airport_details', { code: 'KBOS' })).data.code).toBe('BOS');
  expect((await run('airport_details', { code: 'KQQQ' })).ok).toBe(false);
});

it('names the API as the source of passengers, growth and load factor', async () => {
  const api = expect.objectContaining({ name: expect.stringContaining('public API') });
  for (const [name, input] of [
    ['rank_airports', {}],
    ['airport_details', { code: 'SFO' }],
    ['compare_airports', { codes: ['SFO', 'BOS'] }],
    ['unmet_demand_signals', { code: 'SFO' }],
    ['airport_operations', { code: 'SFO' }],
    ['scoring_method', {}],
  ] as const) expect((await run(name, input)).sources, name).toContainEqual(api);
  for (const measure of ['departingPassengers', 'growthLastYear', 'growthSince2019', 'loadFactor']) {
    expect((await run('sort_airports', { measure })).sources, measure).toEqual([api]);
  }
  expect((await run('top_routes', { code: 'SFO' })).sources).not.toContainEqual(api);
});

it('gives months that add up to the airport total', async () => {
  const months = (await run('airport_operations', { code: 'MRI' })).data.passengersByMonth as { passengers: number }[];
  expect(months.reduce((total, m) => total + m.passengers, 0)).toBe((await run('airport_details', { code: 'MRI' })).data.departingPassengers);
});

describe('recent changes', () => {
  it('compares delays with the year before at every airport with enough flights', () => {
    expect(data.delayChanges.size).toBe(190);
    expect(data.delayChanges.get('DAL')).toMatchObject({ unusual: true, recentLatePct: expect.closeTo(39.0, 1), yearBeforeLatePct: expect.closeTo(30.3, 1) });
    expect(data.delayChanges.get('ATL')?.unusual).toBe(false);
  });

  it('warns about an unusual change without naming a cause, and stays silent at other airports', async () => {
    const at = async (code: string) => (await run('airport_details', { code })).caveats.join(' ');
    expect(await at('DAL')).toMatch(/Late departures at DAL went from 30.3%.*does not show why/);
    expect(await at('ATL')).not.toContain('Late departures at');
    expect((await run('rank_airports', { limit: 25 })).caveats.join(' ')).toMatch(/year earlier at: .*SFO/);
  });

  it('gives the official event at SFO with its source', async () => {
    for (const tool of ['airport_details', 'unmet_demand_signals', 'airport_operations']) {
      expect((await run(tool, { code: 'SFO' })).data.events[0]).toMatchObject({ from: '2026-03', url: expect.stringContaining('faa.gov') });
    }
    expect((await run('airport_details', { code: 'DAL' })).data.events).toEqual([]);
  });
});

describe('long routes', () => {
  it('lists passenger and cargo destinations beyond a distance, with the miles', async () => {
    const people = await run('top_routes', { code: 'ANC', overMiles: 3000 });
    expect(people.data.routes.length).toBeGreaterThan(0);
    expect(people.data.routes.every((r: { distanceMiles: number }) => r.distanceMiles > 3000)).toBe(true);
    const cargo = await run('top_routes', { code: 'ANC', overMiles: 3000, flights: 'cargo' });
    expect(cargo.data.routes[0]).toMatchObject({ passengers: null, cargoTons: expect.any(Number) });
    const longer = (await run('flight_distances', { code: 'ANC', cutoffMiles: [3000] })).data.cargo.shares[0].departures;
    const all = (await data.routes('ANC', 'cargo')).filter((r) => (r.distance ?? 0) > 3000).reduce((n, r) => n + r.departures, 0);
    expect(all).toBe(longer);
  });
});

it('names every public API and says when it is called', async () => {
  const { publicApis } = (await run('scoring_method', {})).data;
  expect(publicApis).toHaveLength(5);
  expect(publicApis.filter((a: { called: string }) => a.called.startsWith('Live'))).toHaveLength(1);
});

describe('terminal grants', () => {
  it('gives the projects of one airport in the words of the FAA', async () => {
    const r = await run('airport_details', { code: 'ATW' });
    expect(r.data.terminalGrants.projects.map((g: { year: number }) => g.year)).toEqual([2026, 2024]);
    expect(r.data.terminalGrants.projects[1].project).toContain('gate concourse expansion');
    expect(r.sources.map((s: { url: string }) => s.url)).toContain('https://www.faa.gov/iija/airport-terminals');
    expect(r.caveats.join(' ')).toContain('does not say whether the work is finished');
  });

  it('uses FAA codes, and only when the state matches', () => {
    // The lists use PBI for the airport that the data calls DJT.
    expect(data.terminalGrants.get('DJT')?.length).toBe(3);
    for (const s of data.scored) {
      for (const g of data.terminalGrants.get(s.metrics.code) ?? []) expect(g.amountUsd).toBeGreaterThan(0);
    }
  });

  it('shows them in a ranking only where the terminal is the likely limit', async () => {
    const { airports } = (await run('rank_airports', { limit: 15 })).data;
    expect(airports.find((a: { code: string }) => a.code === 'ATW').terminalGrants.count).toBe(2);
    expect(airports.find((a: { code: string }) => a.code === 'SFO').terminalGrants).toBeNull();
  });
});

it('compares quiet airports with the real single-runway rate and the lowest rate in the FAA profiles', () => {
  const rates = data.scored.flatMap((s) => s.metrics.instrumentRate ?? []);
  expect(data.score('SAN')?.metrics).toMatchObject({ runwayCount: 1, instrumentRate: SINGLE_RUNWAY_RATE });
  expect(Math.min(...rates)).toBeGreaterThan(4 * THRESHOLDS.quietFlightsPerHour);
});

describe('gate use', () => {
  it('gives the count, its source and a comparison with airports of the same size', async () => {
    const { gates } = (await run('airport_details', { code: 'ATW' })).data;
    expect(gates).toMatchObject({ approximateCount: 10, level: 'quiet', publishedCounts: { lowest: 10, highest: 10 } });
    expect(gates.perGate.departingPassengersPerYear).toBeLessThan(gates.middleAirportOfSameSize.departingPassengersPerYear);
    expect((await run('unmet_demand_signals', { code: 'AUS' })).data.gates.level).toBe('busy');
  });

  it('does not rate gates that only the map shows, and is null without a count', async () => {
    const { gates } = (await run('airport_details', { code: 'PHX' })).data;
    expect([gates.level, gates.publishedCounts]).toEqual([null, null]);
    expect(gates.countFrom).toContain('not confirmed');
    expect((await run('airport_details', { code: 'AVL' })).data.gates).toBeNull();
  });

  it('gives the aircraft parked at the busiest time, or null where the data cannot show it', async () => {
    expect((await run('airport_details', { code: 'AUS' })).data.gates.busiestTimeOfTypicalDay).toEqual({ aircraftParked: 23, shareOfGatesPct: 68 });
    expect((await run('airport_details', { code: 'JFK' })).data.gates.busiestTimeOfTypicalDay).toBeNull();
  });

  it('credits OpenStreetMap wherever gate figures appear', async () => {
    const results = [
      await run('airport_details', { code: 'ATW' }),
      await run('unmet_demand_signals', { code: 'ATW' }),
      await run('compare_airports', { codes: ['ATW', 'AUS'] }),
      await run('rank_airports', { limitedBy: 'terminal' }),
    ];
    for (const r of results) expect(r.sources.map((s: { name: string }) => s.name).join()).toContain('OpenStreetMap contributors');
  });
});
