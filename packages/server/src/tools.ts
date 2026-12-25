import {
  type AirportMetrics, applyWeights, type ComponentScores, DEFAULT_WEIGHTS, diagnose, type RankedAirport, rankAirports, rankStability, REGIONS,
} from '@airport-agent/scoring';
import { PRIOR_WINDOW, WINDOW } from '@airport-agent/scoring/metrics';
import { tool } from 'ai';
import { z } from 'zod';
import type { Airport, AirportData } from './airports.ts';

const PERIOD = `${WINDOW.from} to ${WINDOW.to}`;

const SOURCES = {
  routes: { name: 'BTS T-100 Segment (All Carriers)', url: 'https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FMG&QO_fu146_anzr=Nv4%20Pn44vr45' },
  onTime: { name: 'BTS Airline On-Time Performance', url: 'https://www.transtats.bts.gov/Tables.asp?QO_VQ=EFD' },
  faa: { name: 'FAA NPIAS 2027-2031, Appendix A', url: 'https://www.faa.gov/airports/planning_capacity/npias/2027/NPIAS-2027-2031-App-A.xlsx' },
  capacity: { name: 'FAA Airport Capacity Profiles', url: 'https://www.faa.gov/airports/planning_capacity/profiles' },
} as const;

type Source = { name: string; url: string };

export type ToolResult<T> =
  | { ok: true; period: string; data: T; caveats: string[]; sources: Source[] }
  | { ok: false; reason: string; suggestions?: string[] };

const CAVEATS = {
  method:
    'Score parts run from 0 to 100 and show the position among primary US airports. Growth compares passengers with the year before and with 2019. Congestion combines departures 15 or more minutes late with average taxi-out time.',
  screening: 'The score measures opportunity, not profit. This is screening, not investment advice.',
  terminal: 'No source has gate or terminal data, so a terminal limit is inferred and never proven.',
  onTime: 'Delay data covers domestic flights of the larger US airlines only.',
  shutdown: 'The FAA ordered temporary flight cuts at 40 busy airports from 7 to 17 November 2025, inside this period.',
  gaps: 'Some airlines have missing reports, so totals at this airport are understated.',
  segments: 'Passengers are counted on each flight, including those who connect.',
} as const;

const Code = z.string().trim().regex(/^[A-Za-z0-9]{3,4}$/, 'Use a 3 or 4 character airport code.');
const Weight = z.number().min(0).max(100);
const Weights = z
  .object({ growth: Weight, loadFactor: Weight, congestion: Weight, scale: Weight })
  .refine((w) => w.growth + w.loadFactor + w.congestion + w.scale > 0, 'At least one weight must be above zero.')
  .describe(`Relative importance of each score part. Use only when the user asks for other weights. The defaults are growth ${DEFAULT_WEIGHTS.growth}, loadFactor ${DEFAULT_WEIGHTS.loadFactor}, congestion ${DEFAULT_WEIGHTS.congestion}, scale ${DEFAULT_WEIGHTS.scale}. Keep the default for every part the user does not mention: growth twice as important is growth ${DEFAULT_WEIGHTS.growth * 2} and the rest unchanged.`);

const State = z.string().trim().toUpperCase().regex(/^[A-Z]{2}$/, 'Use a two-letter state code.');

const round = (n: number | null, digits = 1): number | null => (n === null ? null : Number(n.toFixed(digits)));
const share = (part: number, whole: number) => (whole > 0 ? round((100 * part) / whole) : null);

export function createTools(data: AirportData) {
  /** Finds a scored US airport, or explains why there is none. */
  function scoredAirport(code: string): { ok: true; airport: Airport; score: ComponentScores } | { ok: false; reason: string; suggestions?: string[] } {
    const airport = data.byCode(code);
    if (!airport) return { ok: false, reason: `${code.toUpperCase()} is not a US airport code in our data. Do not guess which airport was meant.` };
    if (!airport.isUs) return { ok: false, reason: `${airport.name} is outside the US. Only US airports are covered.` };
    const score = data.score(airport.code);
    if (!score) return { ok: false, reason: `${airport.name} (${airport.code}) has no regular airline service, so it is not scored. ${describeTier(airport)}` };
    return { ok: true, airport, score };
  }

  const summary = (a: RankedAirport) => {
    const d = diagnose(a.metrics);
    return {
      rank: a.rank,
      code: a.metrics.code,
      name: a.metrics.name,
      city: a.metrics.city,
      state: a.metrics.state,
      departingPassengers: a.metrics.passengers,
      score: a.score,
      scoreRangeIfMissingDataWereKnown: a.scoreRange && a.scoreRange.low !== a.scoreRange.high ? a.scoreRange : null,
      scoreParts: parts(a),
      dataConfidence: a.confidence,
      limitedBy: d.bottleneck,
      limitMeaning: d.meaning,
      limitConfidence: d.confidence,
    };
  };

  return {
    find_airport: tool({
      description:
        'Find US airports by code, name, city or state. Use it when the user gives a name or city, or when a code may be wrong. Also explains airports that are not scored.',
      inputSchema: z.object({ query: z.string().trim().min(2).max(60) }),
      execute: async ({ query }) => {
        const exact = /^[A-Za-z0-9]{3,4}$/.test(query) ? data.byCode(query) : undefined;
        if (exact && !exact.isUs) return fail(`${exact.name} is outside the US. Only US airports are covered.`);
        const matches = data.search(query, 8);
        const list = exact ? [exact, ...matches.filter((m) => m.code !== exact.code)] : matches;
        if (list.length === 0) return fail(`No US airport matches "${query}". Ask the user to check the name or code.`);
        return done(
          list.map((a) => ({ code: a.code, name: a.name, city: a.city, state: a.state, status: describeTier(a) })),
          [SOURCES.faa],
        );
      },
    }),

    rank_airports: tool({
      description:
        'Rank US airports by the opportunity score. Filter by region, states, size or what limits growth. For terminal expansion questions, do not filter by limit: show the ranking and explain what limits each airport. To find the largest or the most congested airports, set the weight of scale or congestion to 100 and the others to 0.',
      inputSchema: z.object({
        region: z.enum(Object.keys(REGIONS) as [keyof typeof REGIONS]).optional(),
        states: z.array(State).min(1).max(56).optional().describe('Two-letter state codes. Use for any region other than New England.'),
        limitedBy: z.enum(['terminal', 'runway', 'regulation', 'demand', 'unclear']).optional(),
        minDepartingPassengers: z.number().int().min(0).max(100_000_000).optional().describe('Leave out small airports. Tell the user when you use it.'),
        weights: Weights.optional(),
        limit: z.number().int().min(1).max(15).default(8),
      }),
      execute: async ({ region, states, limitedBy, minDepartingPassengers = 0, weights = DEFAULT_WEIGHTS, limit }) => {
        const wanted = region ? new Set<string>(REGIONS[region]) : states ? new Set(states) : null;
        const matching = rankAirports(data.scored, weights).filter(
          (a) =>
            (!wanted || wanted.has(a.metrics.state ?? '')) &&
            (a.metrics.passengers ?? 0) >= minDepartingPassengers &&
            (!limitedBy || diagnose(a.metrics).bottleneck === limitedBy),
        );
        if (matching.length === 0) return fail('No scored airport matches these filters.');
        const stability = new Map(rankStability(data.scored, weights).map((s) => [s.code, s]));
        return done(
          {
            weights,
            rankIsNational: true,
            airportsRanked: data.scored.length,
            airportsMatching: matching.length,
            airports: matching.slice(0, limit).map((a, i) => {
              const s = stability.get(a.metrics.code);
              return { rankInSelection: i + 1, ...summary(a), rankRangeIfWeightsShift: s ? { best: s.bestRank, worst: s.worstRank } : null };
            }),
          },
          [SOURCES.routes, SOURCES.onTime, SOURCES.capacity],
          [CAVEATS.method, CAVEATS.screening, CAVEATS.terminal, CAVEATS.onTime, CAVEATS.shutdown],
        );
      },
    }),

    compare_airports: tool({
      description: 'Compare 2 to 5 US airports side by side: congestion, growth, load factor, size, score and what limits growth.',
      inputSchema: z.object({ codes: z.array(Code).min(2).max(5), weights: Weights.optional() }),
      execute: async ({ codes, weights = DEFAULT_WEIGHTS }) => {
        const found = [];
        for (const code of codes) {
          const result = scoredAirport(code);
          if (!result.ok) return result;
          found.push(result.score);
        }
        const caveats: string[] = [CAVEATS.method, CAVEATS.onTime, CAVEATS.shutdown, CAVEATS.terminal];
        if (found.some((s) => s.metrics.missingReportsPct > 2)) caveats.push(CAVEATS.gaps);
        return done(
          { weights, airports: found.map((s) => details(s, applyWeights(s, weights).score)) },
          [SOURCES.routes, SOURCES.onTime, SOURCES.capacity],
          caveats,
        );
      },
    }),

    airport_details: tool({
      description:
        'Full picture of one US airport: score, measured values, what limits growth with evidence, legal limits, passengers by year and nearby reliever airports.',
      inputSchema: z.object({ code: Code }),
      execute: async ({ code }) => {
        const result = scoredAirport(code);
        if (!result.ok) return result;
        const { airport, score } = result;
        const ranked = rankAirports(data.scored).find((a) => a.metrics.code === airport.code);
        const stability = rankStability(data.scored).find((s) => s.code === airport.code);
        const caveats: string[] = [CAVEATS.method, CAVEATS.screening, CAVEATS.terminal, CAVEATS.onTime, CAVEATS.segments, CAVEATS.shutdown];
        if (score.metrics.missingReportsPct > 2) caveats.push(CAVEATS.gaps);
        return done(
          {
            ...details(score, ranked?.score ?? null),
            weights: DEFAULT_WEIGHTS,
            nationalRank: ranked?.rank ?? null,
            airportsRanked: data.scored.length,
            rankRangeIfWeightsShift: stability ? { best: stability.bestRank, worst: stability.worstRank } : null,
            departingPassengersByYear: await data.years(airport.code),
            nearbyRelievers: data.relievers(airport, 40).slice(0, 5).map((r) => ({ code: r.code, name: r.name, miles: round(r.miles, 0) })),
          },
          [SOURCES.routes, SOURCES.onTime, SOURCES.faa, SOURCES.capacity],
          caveats,
        );
      },
    }),

    flight_distances: tool({
      description:
        'Share of departures longer than given distances, split into passenger, cargo and all flights. Use for long haul questions. Always report all three groups and state the cutoff.',
      inputSchema: z.object({
        code: Code,
        cutoffMiles: z.array(z.number().int().min(100).max(10_000)).min(1).max(5).default([2500, 3000, 3500]),
      }),
      execute: async ({ code, cutoffMiles }) => {
        const result = scoredAirport(code);
        if (!result.ok) return result;
        const rows = await data.distances(result.airport.code);
        const group = (types: string[]) => {
          const chosen = rows.filter((r) => types.includes(r.flightType));
          const total = sum(chosen.map((r) => r.departures));
          return {
            departures: total,
            departuresWithUnknownDistance: sum(chosen.filter((r) => r.distance === null).map((r) => r.departures)),
            shares: cutoffMiles.map((miles) => {
              const longer = sum(chosen.filter((r) => (r.distance ?? 0) > miles).map((r) => r.departures));
              return { overMiles: miles, departures: longer, percent: share(longer, total) };
            }),
          };
        };
        return done(
          {
            code: result.airport.code,
            name: result.airport.name,
            passenger: group(['passenger']),
            cargo: group(['cargo']),
            all: group(['passenger', 'cargo', 'other']),
          },
          [SOURCES.routes],
          [
            'There is no official definition of long haul in this data, so the cutoff is a choice. Distances are in statute miles.',
            'A flight that stops on the way counts as separate flights.',
          ],
        );
      },
    }),

    unmet_demand_signals: tool({
      description:
        'Signals that demand may exceed supply at one US airport: how full flights are, on which routes and months, and what limits growth. Unmet demand itself cannot be measured.',
      inputSchema: z.object({ code: Code }),
      execute: async ({ code }) => {
        const result = scoredAirport(code);
        if (!result.ok) return result;
        const { airport, score } = result;
        const FULL = 85;
        const routes = (await data.routes(airport.code)).filter((r) => r.departures >= 52 && r.seats > 0);
        const full = routes.filter((r) => (100 * r.passengers) / r.seats >= FULL);
        const months = (await data.months(airport.code)).map((m) => ({ month: m.month, loadFactorPct: share(m.passengers, m.seats) ?? 0 }));
        const fullest = [...months].sort((a, b) => b.loadFactorPct - a.loadFactorPct).slice(0, 3);
        const d = diagnose(score.metrics);
        return done(
          {
            code: airport.code,
            name: airport.name,
            unmetDemandIsMeasured: false,
            loadFactorPct: round(score.metrics.loadFactorPct),
            fullRouteThresholdPct: FULL,
            routesWithWeeklyService: routes.length,
            fullRoutes: full.length,
            passengersOnFullRoutesPct: share(sum(full.map((r) => r.passengers)), sum(routes.map((r) => r.passengers))),
            largestFullRoutes: full.slice(0, 5).map(route),
            fullestMonths: fullest,
            limitedBy: d.bottleneck,
            limitMeaning: d.meaning,
            limitConfidence: d.confidence,
            evidence: d.evidence,
          },
          [SOURCES.routes, SOURCES.onTime, SOURCES.capacity],
          [
            'Unmet demand cannot be observed: no source shows travelers who did not fly. These are signals only.',
            'The full-route threshold is our judgment.',
            CAVEATS.terminal,
            CAVEATS.shutdown,
          ],
        );
      },
    }),

    top_routes: tool({
      description: 'Largest passenger routes from one US airport, with passengers, flights and load factor.',
      inputSchema: z.object({ code: Code, limit: z.number().int().min(1).max(15).default(8) }),
      execute: async ({ code, limit }) => {
        const result = scoredAirport(code);
        if (!result.ok) return result;
        const routes = await data.routes(result.airport.code);
        return done(
          { code: result.airport.code, name: result.airport.name, destinations: routes.length, routes: routes.slice(0, limit).map(route) },
          [SOURCES.routes],
          [CAVEATS.segments],
        );
      },
    }),
  };
}

export type AgentTools = ReturnType<typeof createTools>;

function done<T>(data: T, sources: Source[], caveats: string[] = []): ToolResult<T> {
  return { ok: true, period: PERIOD, data, caveats, sources };
}

const fail = (reason: string): { ok: false; reason: string } => ({ ok: false, reason });

const parts = (s: ComponentScores) => ({
  growth: round(s.components.growth, 0),
  loadFactor: round(s.components.loadFactor, 0),
  congestion: round(s.components.congestion, 0),
  scale: round(s.components.scale, 0),
});

const route = (r: { destination: string; city: string | null; passengers: number; seats: number; departures: number }) => ({
  destination: r.destination,
  city: r.city,
  passengers: r.passengers,
  flights: r.departures,
  loadFactorPct: share(r.passengers, r.seats),
});

function details(s: ComponentScores, score: number | null) {
  const m: AirportMetrics = s.metrics;
  const d = diagnose(m);
  return {
    code: m.code,
    name: m.name,
    city: m.city,
    state: m.state,
    score,
    scoreParts: parts(s),
    dataConfidence: s.confidence,
    dataConfidenceReasons: s.confidenceReasons,
    departingPassengers: m.passengers,
    growthLastYearPct: round(m.growthLastYearPct),
    growthComparedWith: `${PRIOR_WINDOW.from} to ${PRIOR_WINDOW.to}`,
    growthSince2019Pct: round(m.growthSince2019Pct),
    loadFactorPct: round(m.loadFactorPct),
    lateDeparturesPct: round(m.lateDeparturesPct),
    averageTaxiOutMinutes: round(m.taxiOutMinutes),
    airTrafficSystemShareOfDelayPct: round(m.nasDelaySharePct),
    runways: m.runwayCount,
    runwayUseInPoorWeatherPct: round(d.runwayUsePct, 0),
    limitedBy: d.bottleneck,
    limitMeaning: d.meaning,
    limitConfidence: d.confidence,
    evidence: d.evidence,
    officialLimit: d.limit ? { summary: d.limit.summary, url: d.limit.url } : null,
  };
}

function describeTier(a: Airport): string {
  if (a.tier === 1) return 'Primary commercial airport, scored.';
  if (a.tier === 2) return 'Small commercial airport, scored with low confidence.';
  if (a.serviceLevel === 'R') return 'Reliever airport for private flights. Never ranked, but it can take traffic away from a busy airport nearby.';
  if (a.tier === 3) return 'General aviation airport without regular airline service. Never ranked.';
  return 'Airfield outside the FAA national plan. Never ranked.';
}

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
