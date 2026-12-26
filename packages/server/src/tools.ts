import {
  type AirportMetrics, applyWeights, busiestTime, COMPONENTS, type ComponentScores, CONFIDENCE_INFO, DEFAULT_WEIGHTS, diagnose, GATE_MARGIN, type GateUse, gateUse, LIMIT_INFO, NOT_COVERED, PART_INFO, type RankedAirport,
  rankAirports, rankStability, READING_STEPS, REGIONS,
} from '@airport-agent/scoring';
import { POUNDS_PER_TON, PRIOR_WINDOW } from '@airport-agent/scoring/metrics';
import { tool } from 'ai';
import { z } from 'zod';
import { type Airport, type AirportData, RECENT_MONTHS, type RouteRow, UNUSUAL_POINTS, YEAR_BEFORE_MONTHS } from './airports.ts';
import { EVENTS } from './events.ts';
import { CAVEATS, FLIGHT_GROUPS, longerThan, MIN_2019_PASSENGERS, MONTHS_IN_PERIOD, OFFICIAL_FILES, PERIOD, PUBLIC_APIS, REGULAR_FLIGHTS, round, share, SMALL_AIRPORT, REPORT_SOURCES, type Source, SOURCES, sum } from './facts.ts';
import { createLiveStatus, type LiveStatusSource } from './liveStatus.ts';
import {
  buildReport, DETAIL_AIRPORTS, describeSelection, REPORT_MINUTES, REPORT_PART_NAMES, REPORT_PARTS, ReportStore, type Selection, selectAirports, selects,
  tooManyForDetails,
} from './reports.ts';

export type ToolResult<T> =
  | { ok: true; period: string; monthsInPeriod: number; smallAirportBelowPassengers: number; data: T; caveats: string[]; sources: Source[] }
  | { ok: false; reason: string; suggestions?: string[] };

const Code = z.string().trim().regex(/^[A-Za-z0-9]{3,4}$/, 'Use a 3 or 4 character airport code.');
const Weight = z.number().min(0).max(100);
const Weights = z
  .object({ growth: Weight, loadFactor: Weight, congestion: Weight, scale: Weight })
  .refine((w) => w.growth + w.loadFactor + w.congestion + w.scale > 0, 'At least one weight must be above zero.');
const NewWeights = Weights.describe(`Relative importance of each score part. Use only when the user asks for other weights. The defaults are growth ${DEFAULT_WEIGHTS.growth}, loadFactor ${DEFAULT_WEIGHTS.loadFactor}, congestion ${DEFAULT_WEIGHTS.congestion}, scale ${DEFAULT_WEIGHTS.scale}. Keep the default for every part the user does not mention: growth twice as important is growth ${DEFAULT_WEIGHTS.growth * 2} and the rest unchanged.`,
);

/** The number check reads values, not field names, so the year must also be in a value. */
const BASELINE_2019 = 'calendar year 2019';

/** Lets an answer say what changed, such as growth from 30 to 60. Empty for the default weights. */
function replacedWeights(weights: typeof DEFAULT_WEIGHTS): { defaultWeights?: typeof DEFAULT_WEIGHTS } {
  const changed = Object.entries(DEFAULT_WEIGHTS).some(([part, value]) => weights[part as keyof typeof weights] !== value);
  return changed ? { defaultWeights: DEFAULT_WEIGHTS } : {};
}

/** Most airports in one list. The Excel report has no such limit. */
const MAX_LISTED = 25;

const State = z.string().trim().toUpperCase().regex(/^[A-Z]{2}$/, 'Use a two-letter state code.');

const Region = z.enum(Object.keys(REGIONS) as [keyof typeof REGIONS]);
const Limit = z.enum(['terminal', 'runway', 'regulation', 'demand', 'unclear']);
/** Null when either direction is unknown, so that half a total is never shown as the whole. */
function cargoTons(m: AirportMetrics): number | null {
  return m.cargoOutTons === null || m.cargoInTons === null ? null : m.cargoOutTons + m.cargoInTons;
}
/** Measured values that airports can be sorted by. */
const MEASURES = {
  departingPassengers: { label: 'Departing passengers', unit: '', value: (m: AirportMetrics) => m.passengers },
  growthLastYear: { label: 'Passenger growth in the last year', unit: '%', value: (m: AirportMetrics) => m.growthLastYearPct },
  growthSince2019: { label: 'Passenger growth since 2019', unit: '%', value: (m: AirportMetrics) => ((m.passengers2019 ?? 0) >= MIN_2019_PASSENGERS ? m.growthSince2019Pct : null) },
  loadFactor: { label: 'Seats filled', unit: '%', value: (m: AirportMetrics) => m.loadFactorPct },
  lateDepartures: { label: 'Departures at least 15 minutes late', unit: '%', value: (m: AirportMetrics) => m.lateDeparturesPct },
  taxiOutMinutes: { label: 'Average taxi-out time', unit: ' min', value: (m: AirportMetrics) => m.taxiOutMinutes },
  cargoTons: { label: 'Cargo, departing and arriving', unit: ' tons', value: cargoTons },
  longestRunwayFeet: { label: 'Longest runway', unit: ' ft', value: (m: AirportMetrics) => m.longestRunwayFeet },
} as const;

/** Measures that need their own source or caveats. */
const MEASURE_NOTES: Partial<Record<keyof typeof MEASURES, { source: Source; caveats: string[] }>> = {
  growthSince2019: { source: SOURCES.traffic, caveats: [CAVEATS.baseline2019, CAVEATS.segments, CAVEATS.shutdown] },
  lateDepartures: { source: SOURCES.onTime, caveats: [CAVEATS.onTime, CAVEATS.shutdown] },
  taxiOutMinutes: { source: SOURCES.onTime, caveats: [CAVEATS.onTime, CAVEATS.shutdown] },
  cargoTons: { source: SOURCES.routes, caveats: [CAVEATS.cargo, CAVEATS.cargoList] },
  longestRunwayFeet: { source: SOURCES.runways, caveats: [CAVEATS.runwayLength] },
};

/** Which airports go into a report. */
const ReportSelection = z.object({
  codes: z.array(Code).min(1).max(100).optional().describe('Only for a list of named airports. Otherwise use the filters.'),
  region: Region.optional(),
  states: z.array(State).min(1).max(56).optional(),
  limitedBy: Limit.optional(),
  minDepartingPassengers: z.number().int().min(0).max(100_000_000).optional(),
  weights: Weights.optional().describe('Only if the ranking in the chat used other weights.'),
  top: z.number().int().min(1).max(600).optional().describe('Keep only this many best-ranked airports. Leave out to keep all that match.'),
});

export function createTools(data: AirportData, reports = new ReportStore(), liveStatus: LiveStatusSource = createLiveStatus()) {
  /** Finds a scored US airport, or explains why there is none. */
  function scoredAirport(code: string): { ok: true; airport: Airport; score: ComponentScores } | { ok: false; reason: string; suggestions?: string[] } {
    const airport = data.byCode(code);
    if (!airport) return { ok: false, reason: `${code.toUpperCase()} is not a US airport code in our data. Do not guess which airport was meant.` };
    if (!airport.isUs) return { ok: false, reason: `${airport.name} is outside the US. Only US airports are covered.` };
    const score = data.score(airport.code);
    if (!score) return { ok: false, reason: `${airport.name} (${airport.code}) has no regular airline service, so it is not scored. ${describeTier(airport)}` };
    return { ok: true, airport, score };
  }

  /** Checks the airports for a report. Unknown codes stop it, so that no airport is dropped silently. */
  function reportSelection(input: z.infer<typeof ReportSelection>): { ok: true; selection: Selection; airports: number } | { ok: false; reason: string } {
    const codes = [];
    for (const code of input.codes ?? []) {
      const result = scoredAirport(code);
      if (!result.ok) return result;
      codes.push(result.airport.code);
    }
    const selection = { ...input, codes: codes.length > 0 ? [...new Set(codes)] : undefined };
    const airports = selectAirports(data, selection).length;
    return airports === 0 ? fail('No scored airport matches these filters.') : { ok: true, selection, airports };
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
      gates: gates(a.metrics),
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
        'Rank US airports by the opportunity score. Filter by region, states, size or what limits growth. For terminal expansion questions, do not filter by limit: show the ranking and explain what limits each airport. For one measured value, such as the largest or most delayed airports, use sort_airports. For congestion as a whole, set the weight of congestion to 100 and the others to 0.',
      inputSchema: z.object({
        region: Region.optional(),
        states: z.array(State).min(1).max(56).optional().describe('Two-letter state codes. Use for areas that are not in the region list, such as the Pacific Northwest or the Southeast, and say which states you used. With region, airports in either are included.'),
        limitedBy: Limit.optional(),
        minDepartingPassengers: z.number().int().min(0).max(100_000_000).optional().describe('Leave out small airports. Tell the user when you use it.'),
        weights: NewWeights.optional(),
        limit: z.number().int().min(1).max(MAX_LISTED).default(8),
      }),
      execute: async ({ region, states, limitedBy, minDepartingPassengers = 0, weights = DEFAULT_WEIGHTS, limit }) => {
        const ranked = rankAirports(data.scored, weights);
        const matching = ranked.filter(selects({ region, states, limitedBy, minDepartingPassengers }));
        if (matching.length === 0) return fail('No scored airport matches these filters.');
        const stability = new Map(rankStability(data.scored, weights).map((s) => [s.code, s]));
        return done(
          {
            weights,
            ...replacedWeights(weights),
            rankIsNational: true,
            airportsRanked: ranked.length,
            airportsMatching: matching.length,
            airports: matching.slice(0, limit).map((a, i) => {
              const s = stability.get(a.metrics.code);
              return { rankInSelection: i + 1, ...summary(a), terminalGrants: diagnose(a.metrics).bottleneck === 'terminal' ? largestGrant(data, a.metrics.code) : null, rankRangeIfWeightsShift: s ? { best: s.bestRank, worst: s.worstRank } : null };
            }),
          },
          [SOURCES.traffic, SOURCES.routes, SOURCES.onTime, SOURCES.capacity, SOURCES.gates, SOURCES.grants],
          [CAVEATS.method, CAVEATS.screening, CAVEATS.terminal, CAVEATS.gates, CAVEATS.grants, CAVEATS.onTime, CAVEATS.shutdown, ...unusualList(data, matching.slice(0, limit).map((a) => a.metrics.code))],
        );
      },
    }),

    sort_airports: tool({
      description:
        'List US airports by one measured value, highest or lowest first: passengers, growth in the last year, growth since 2019, seats filled, late departures, taxi-out time, cargo weight or longest runway. Use it for the largest, smallest, fastest growing, fullest or most delayed airports, the largest cargo airports and the longest runways. It does not use the opportunity score.',
      inputSchema: z.object({
        measure: z.enum(Object.keys(MEASURES) as [keyof typeof MEASURES]),
        order: z.enum(['highest', 'lowest']).default('highest'),
        region: Region.optional(),
        states: z.array(State).min(1).max(56).optional(),
        minDepartingPassengers: z.number().int().min(0).max(100_000_000).optional().describe('Leave out small airports. Tell the user when you use it.'),
        limit: z.number().int().min(1).max(MAX_LISTED).default(8),
      }),
      execute: async ({ measure, order, region, states, minDepartingPassengers = 0, limit }) => {
        const { label, unit, value } = MEASURES[measure];
        const matching = rankAirports(data.scored).filter(selects({ region, states, minDepartingPassengers })).map((a) => a.metrics);
        const known = matching.filter((m) => value(m) !== null);
        if (known.length === 0) return fail('No airport matches these filters, or none has this value.');
        const sign = order === 'highest' ? -1 : 1;
        known.sort((a, b) => sign * ((value(a) ?? 0) - (value(b) ?? 0)) || a.code.localeCompare(b.code));
        const { source, caveats } = MEASURE_NOTES[measure] ?? { source: SOURCES.traffic, caveats: [CAVEATS.segments, CAVEATS.shutdown] };
        const digits = unit === ' tons' || unit === ' ft' ? 0 : 1;
        return done(
          {
            measure: label,
            unit,
            order,
            minDepartingPassengers,
            airportsWithValue: known.length,
            airportsWithoutValue: matching.length - known.length,
            airports: known.slice(0, limit).map((m, i) => ({ place: i + 1, code: m.code, name: m.name, city: m.city, state: m.state, value: round(value(m), digits), departingPassengers: m.passengers })),
          },
          [source],
          caveats,
        );
      },
    }),

    compare_airports: tool({
      description: 'Compare 2 to 5 US airports side by side: congestion, growth, load factor, size, score and what limits growth.',
      inputSchema: z.object({ codes: z.array(Code).min(2).max(5), weights: Weights.optional().describe('Only if the user asks for other weights.') }),
      execute: async ({ codes, weights = DEFAULT_WEIGHTS }) => {
        const found = [];
        for (const code of codes) {
          const result = scoredAirport(code);
          if (!result.ok) return result;
          found.push(result.score);
        }
        const caveats: string[] = [CAVEATS.method, CAVEATS.onTime, CAVEATS.shutdown, CAVEATS.terminal, CAVEATS.gates, CAVEATS.grants, CAVEATS.runwayLength];
        if (found.some((s) => s.metrics.missingReportsPct > 2)) caveats.push(CAVEATS.gaps);
        caveats.push(...changeCaveats(data, found.map((s) => s.metrics.code)));
        return done(
          { weights, ...replacedWeights(weights), airports: found.map((s) => ({ ...details(s, applyWeights(s, weights).score), delayChange: delayChange(data, s.metrics.code), events: events(s.metrics.code), terminalGrants: largestGrant(data, s.metrics.code) })) },
          [SOURCES.traffic, SOURCES.routes, SOURCES.onTime, SOURCES.capacity, SOURCES.runways, SOURCES.gates, SOURCES.grants],
          caveats,
        );
      },
    }),

    airport_details: tool({
      description:
        'Full picture of one US airport: score, measured values, what limits growth with evidence, legal limits, number of gates and how busy they are, terminal projects with an FAA grant, length of each runway, passengers by year and nearby reliever airports.',
      inputSchema: z.object({ code: Code }),
      execute: async ({ code }) => {
        const result = scoredAirport(code);
        if (!result.ok) return result;
        const { airport, score } = result;
        const ranking = rankAirports(data.scored);
        const ranked = ranking.find((a) => a.metrics.code === airport.code);
        const stability = rankStability(data.scored).find((s) => s.code === airport.code);
        const caveats: string[] = [CAVEATS.method, CAVEATS.screening, CAVEATS.terminal, CAVEATS.gates, CAVEATS.grants, CAVEATS.onTime, CAVEATS.segments, CAVEATS.shutdown, CAVEATS.runwayLength];
        if (score.metrics.missingReportsPct > 2) caveats.push(CAVEATS.gaps);
        caveats.push(...changeCaveats(data, [airport.code]));
        return done(
          {
            ...details(score, ranked?.score ?? null),
            delayChange: delayChange(data, airport.code),
            events: events(airport.code),
            terminalGrants: terminalGrants(data, airport.code),
            weights: DEFAULT_WEIGHTS,
            nationalRank: ranked?.rank ?? null,
            airportsRanked: ranking.length,
            rankRangeIfWeightsShift: stability ? { best: stability.bestRank, worst: stability.worstRank } : null,
            runwayLengths: await data.runways(airport.code),
            departingPassengersByYear: await data.years(airport.code),
            yearsNotInTheData: [2020, 2021],
            nearbyRelievers: data.relievers(airport, 40).slice(0, 5).map((r) => ({ code: r.code, name: r.name, miles: round(r.miles, 0) })),
          },
          [SOURCES.traffic, SOURCES.routes, SOURCES.onTime, SOURCES.faa, SOURCES.capacity, SOURCES.gates, SOURCES.grants, SOURCES.runways, SOURCES.locations],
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
        return done(
          {
            code: result.airport.code,
            name: result.airport.name,
            passenger: longerThan(rows, FLIGHT_GROUPS.passenger, cutoffMiles),
            cargo: longerThan(rows, FLIGHT_GROUPS.cargo, cutoffMiles),
            all: longerThan(rows, FLIGHT_GROUPS.all, cutoffMiles),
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
        'Signals for and against demand exceeding supply at one US airport: how full flights are, on which routes and months, passengers against last year and 2019, and what limits growth. Unmet demand itself cannot be measured.',
      inputSchema: z.object({ code: Code }),
      execute: async ({ code }) => {
        const result = scoredAirport(code);
        if (!result.ok) return result;
        const { airport, score } = result;
        const FULL = 85;
        const routes = (await data.routes(airport.code)).filter((r) => r.departures >= REGULAR_FLIGHTS && r.seats > 0);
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
            growthLastYearPct: round(score.metrics.growthLastYearPct),
            growthSince2019Pct: round(score.metrics.growthSince2019Pct),
            growthSince2019ComparedWith: BASELINE_2019,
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
            gates: gates(score.metrics),
            delayChange: delayChange(data, airport.code),
            events: events(airport.code),
          },
          [SOURCES.traffic, SOURCES.routes, SOURCES.onTime, SOURCES.capacity, SOURCES.gates],
          [
            'Unmet demand cannot be observed: no source shows travelers who did not fly. These are signals only.',
            ...((score.metrics.growthSince2019Pct ?? 0) < 0 ? [CAVEATS.below2019] : []),
            'The full-route threshold is our judgment.',
            CAVEATS.terminal,
            CAVEATS.gates,
            CAVEATS.shutdown,
            ...changeCaveats(data, [airport.code]),
          ],
        );
      },
    }),

    top_routes: tool({
      description:
        'Largest routes from one US airport, with the distance of each: passenger routes by passengers, or cargo routes by flights. Set overMiles to list only longer routes, for example the long haul destinations.',
      inputSchema: z.object({
        code: Code,
        flights: z.enum(['passenger', 'cargo']).default('passenger'),
        overMiles: z.number().int().min(100).max(10_000).optional().describe('Only routes longer than this. For long haul use 3000 unless the user names a distance, and state it.'),
        limit: z.number().int().min(1).max(15).default(8),
      }),
      execute: async ({ code, flights, overMiles, limit }) => {
        const result = scoredAirport(code);
        if (!result.ok) return result;
        const routes = (await data.routes(result.airport.code, flights)).filter((r) => overMiles === undefined || (r.distance ?? 0) > overMiles);
        const cargo = flights === 'cargo';
        return done(
          {
            code: result.airport.code,
            name: result.airport.name,
            flights,
            overMiles: overMiles ?? null,
            destinations: routes.filter((r) => r.departures >= REGULAR_FLIGHTS).length,
            destinationsWithFewerFlights: routes.filter((r) => r.departures < REGULAR_FLIGHTS).length,
            routes: routes.slice(0, limit).map((r) => (cargo ? { ...route(r), passengers: null, loadFactorPct: null, cargoTons: round(r.cargoTons, 0) } : { ...route(r), cargoTons: null })),
          },
          [SOURCES.routes],
          [
            cargo ? CAVEATS.cargoRoutes : CAVEATS.segments,
            CAVEATS.destinations,
            ...(overMiles === undefined ? [] : ['There is no official definition of long haul in this data, so the cutoff is a choice. Distances are in statute miles.']),
          ],
        );
      },
    }),

    airport_operations: tool({
      description:
        'Airlines and their passenger share, international share, number of destinations, seats per flight, passengers by month, cancellations, late arrivals, causes of delay, and punctuality in earlier years for one US airport. Use it for any of these.',
      inputSchema: z.object({ code: Code }),
      execute: async ({ code }) => {
        const result = scoredAirport(code);
        if (!result.ok) return result;
        const id = result.airport.code;
        const [airlines, abroad, routes, months, punctuality, causes] = await Promise.all([
          data.airlines(id), data.international(id), data.routes(id), data.months(id), data.punctuality(id), data.delayCauses(id),
        ]);
        const regular = routes.filter((r) => r.departures >= REGULAR_FLIGHTS);
        const total = sum(airlines.map((a) => a.passengers));
        const rounded = <T extends object>(row: T) => Object.fromEntries(Object.entries(row).map(([k, v]) => [k, typeof v === 'number' ? round(v) : v])) as T;
        return done(
          {
            code: id,
            name: result.airport.name,
            airlinesWithWeeklyFlights: airlines.filter((a) => a.departures >= REGULAR_FLIGHTS).length,
            largestAirlines: airlines.slice(0, 6).map((a) => ({ airline: a.airline, passengers: a.passengers, sharePct: share(a.passengers, total) })),
            internationalPassengersPct: abroad ? share(abroad.abroad, abroad.passengers) : null,
            destinations: regular.length,
            internationalDestinations: regular.filter((r) => !r.isUs).length,
            seatsPerFlight: abroad && abroad.departures > 0 ? round(abroad.seats / abroad.departures, 0) : null,
            passengersByMonth: months.map((m) => ({ month: m.month, passengers: m.passengers })),
            busiestMonth: [...months].sort((a, b) => b.passengers - a.passengers)[0]?.month ?? null,
            punctuality: punctuality.map(({ period, lateDeparturesPct, lateArrivalsPct, cancelledPct }) => rounded({ period, lateDeparturesPct, lateArrivalsPct, cancelledPct })),
            delayCauses: causes ? rounded(causes) : null,
            delayChange: delayChange(data, id),
            events: events(id),
          },
          [SOURCES.traffic, SOURCES.routes, SOURCES.onTime],
          [CAVEATS.operating, CAVEATS.destinations, CAVEATS.segments, CAVEATS.onTime, CAVEATS.causes, CAVEATS.shutdown, ...changeCaveats(data, [id])],
        );
      },
    }),

    airport_cargo: tool({
      description:
        'Cargo weight at one US airport: tons departing and arriving, mail, share on cargo and on passenger flights, international share, change since last year and 2019, largest cargo airlines and destinations. Use it for freight, mail and cargo questions. For the number of cargo flights or their distance, use flight_distances.',
      inputSchema: z.object({ code: Code }),
      execute: async ({ code }) => {
        const result = scoredAirport(code);
        if (!result.ok) return result;
        const { airport, score } = result;
        const [cargo, leaders] = await Promise.all([data.cargo(airport.code), data.cargoLeaders(airport.code, 6)]);
        if (!cargo) return fail(`${airport.name} (${airport.code}) has no flights in the data for this period, so its cargo is not known.`);
        const total = cargo.outTons + cargo.inTons;
        const change = (before: number) => (before > 0 ? round((100 * total) / before - 100) : null);
        const tons = <T extends { tons: number }>(row: T, whole: number) => ({ ...row, tons: round(row.tons, 0) ?? 0, sharePct: share(row.tons, whole) });
        const caveats: string[] = [CAVEATS.cargo, CAVEATS.shutdown];
        if (score.metrics.missingReportsPct > 2) caveats.push(CAVEATS.gaps);
        return done(
          {
            code: airport.code,
            name: airport.name,
            unit: 'short tons',
            poundsPerTon: POUNDS_PER_TON,
            totalTons: round(total, 0) ?? 0,
            departingTons: round(cargo.outTons, 0) ?? 0,
            arrivingTons: round(cargo.inTons, 0) ?? 0,
            mailTons: round(cargo.mailTons, 0) ?? 0,
            onCargoFlightsPct: share(cargo.cargoFlightTons, total),
            onPassengerFlightsPct: share(cargo.passengerFlightTons, total),
            internationalPct: share(cargo.internationalTons, total),
            changeLastYearPct: change(cargo.lastYearTons),
            changeSince2019Pct: change(cargo.tons2019),
            largestAirlines: leaders.airlines.map((a) => tons(a, total)),
            largestDestinations: leaders.destinations.map((d) => tons(d, cargo.outTons)),
          },
          [SOURCES.routes],
          caveats,
        );
      },
    }),

    current_faa_status: tool({
      description:
        'Live FAA status of one US airport at this moment: ground stops, ground delay programs, arrival and departure delays, and closure notices. Use it only for questions about now or today. It never changes a score, a rank or a growth limit. For usual delays, use airport_details or airport_operations.',
      inputSchema: z.object({ code: Code }),
      execute: async ({ code }) => {
        const airport = data.byCode(code);
        if (!airport) return fail(`${code.toUpperCase()} is not a US airport code in our data. Do not guess which airport was meant.`);
        if (!airport.isUs) return fail(`${airport.name} is outside the US. Only US airports are covered.`);
        if (!airport.faaCode) return fail(`We have no FAA code for ${airport.name}, so its live status is unknown.`);
        const live = await liveStatus();
        if (!live.ok) return fail(live.reason);
        const { updateTime, unknownSections, ...lists } = live.status;
        const here = <T extends { faaCode: string }>(list: T[]) =>
          list.filter((e) => e.faaCode === airport.faaCode).map(({ faaCode: _, ...event }) => event);
        const groundStops = here(lists.groundStops);
        const groundDelays = here(lists.groundDelays);
        const delays = here(lists.delays);
        const closureNotices = here(lists.notices);
        const caveats: string[] = [CAVEATS.live, CAVEATS.liveScope];
        if (closureNotices.length > 0) caveats.push(CAVEATS.liveNotices);
        if (unknownSections.length > 0) caveats.push('The FAA feed also holds a section that we cannot read, so this list may be incomplete.');
        // No 12-month period here: this result is about one moment.
        return {
          ok: true as const,
          live: true as const,
          data: {
            code: airport.code,
            name: airport.name,
            faaUpdateTime: updateTime,
            delayListed: groundStops.length + groundDelays.length + delays.length > 0,
            listMayBeIncomplete: unknownSections.length > 0,
            groundStops,
            groundDelays,
            delays,
            closureNotices,
          },
          caveats,
          sources: [SOURCES.live] as Source[],
        };
      },
    }),

    scoring_method: tool({
      description: 'How the ranking works and how to read the results: score parts, weights, limits on growth, rank range and confidence. Also lists the public APIs and files the data comes from. Use for questions about the method or the data sources.',
      inputSchema: z.object({}),
      execute: async () =>
        done(
          {
            howToRead: READING_STEPS,
            parts: COMPONENTS.map((c) => ({ ...PART_INFO[c], weight: DEFAULT_WEIGHTS[c] })),
            limits: Object.values(LIMIT_INFO),
            confidence: CONFIDENCE_INFO,
            notCovered: NOT_COVERED,
            publicApiCount: PUBLIC_APIS.length,
            publicApis: PUBLIC_APIS,
            officialFiles: OFFICIAL_FILES,
            rankRange: 'Each weight is moved up and down by 10 points, and equal weights are tried too. The range is the best and worst rank from these runs.',
          },
          Object.values(SOURCES),
          [CAVEATS.screening, CAVEATS.terminal, CAVEATS.gates],
        ),
    }),

    report_options: tool({
      description:
        'First step for an Excel report. Shows the user a form with the data they can include. Use it when the user wants an Excel file, spreadsheet or export but has not said which data to include. "A report of this ranking" names the airports, not the data.',
      inputSchema: ReportSelection,
      execute: async (input) => {
        const chosen = reportSelection(input);
        if (!chosen.ok) return chosen;
        return done(
          {
            airportsText: describeSelection(chosen.selection),
            airports: chosen.airports,
            options: REPORT_PART_NAMES.map((id) => ({ id, ...REPORT_PARTS[id], available: !tooManyForDetails(chosen.airports, [id]) })),
            separateSheetsUpToAirports: DETAIL_AIRPORTS,
          },
          [],
        );
      },
    }),

    create_excel_report: tool({
      description: 'Creates the Excel file. Use it only after the user has said which data to include. The file is kept for 10 minutes.',
      inputSchema: ReportSelection.extend({
        include: z.array(z.enum(REPORT_PART_NAMES)).min(1).describe(
          `The data the user asked for. ${REPORT_PART_NAMES.map((p) => `${p}: ${REPORT_PARTS[p].label}`).join('; ')}. For "everything", use all.`,
        ),
      }),
      execute: async ({ include, ...input }) => {
        const chosen = reportSelection(input);
        if (!chosen.ok) return chosen;
        if (tooManyForDetails(chosen.airports, include)) {
          return fail(`Passengers by year, routes and long haul fit at most ${DETAIL_AIRPORTS} airports, and this selection has ${chosen.airports}. Ask the user for fewer airports, or leave those parts out.`);
        }
        const report = await buildReport(data, chosen.selection, include);
        const stored = reports.add(report.file);
        if (!stored) return fail('Too many reports are waiting for download. Ask the user to try again in a few minutes.');
        return done(
          {
            ...stored,
            minutesAvailable: REPORT_MINUTES,
            kilobytes: Math.ceil(report.file.length / 1024),
            airportsText: describeSelection(chosen.selection),
            airports: report.airports,
            airportsWithoutScore: report.notScored,
            sheets: report.sheets,
            included: [...new Set(include)].map((p) => REPORT_PARTS[p].label),
          },
          REPORT_SOURCES,
        );
      },
    }),
  };
}

export type AgentTools = ReturnType<typeof createTools>;

/** All FAA terminal grants of one airport. The list of projects is in the words of the FAA. */
function terminalGrants(data: AirportData, code: string) {
  const list = data.terminalGrants.get(code) ?? [];
  return {
    count: list.length,
    totalUsdMillions: round(sum(list.map((g) => g.amountUsd)) / 1e6),
    projects: list.map((g) => ({ year: g.year, usdMillions: round(g.amountUsd / 1e6), project: g.project })),
  };
}

/** Only the largest project, for lists of several airports. */
function largestGrant(data: AirportData, code: string) {
  const { count, totalUsdMillions, projects } = terminalGrants(data, code);
  const [largest] = [...projects].sort((a, b) => (b.usdMillions ?? 0) - (a.usdMillions ?? 0));
  return largest ? { count, totalUsdMillions, largest } : null;
}

/** Null when the map shows no gates at the airport. */
function gates(m: AirportMetrics) {
  const g = gateUse(m);
  if (!g) return null;
  const perGate = (x: { passengersPerGate: number; departuresPerGatePerDay: number }) => ({
    departingPassengersPerYear: Math.round(x.passengersPerGate / 1000) * 1000,
    departuresPerDay: round(x.departuresPerGatePerDay),
  });
  return {
    approximateCount: g.gates,
    countFrom: g.published ? `${g.published.basis}, checked against OpenStreetMap` : 'OpenStreetMap only, not confirmed by a published count',
    publishedCounts: g.published ? { lowest: g.published.low, highest: g.published.high, url: g.published.url } : null,
    perGate: perGate(g),
    middleAirportOfSameSize: g.middle && perGate(g.middle),
    level: g.level,
    levelMeaning: gateLevelMeaning(g),
    /** Null where the data cannot show it. It has no rating, because we have no tested limit for "too full". */
    busiestTimeOfTypicalDay: busiestTime(m),
  };
}

function gateLevelMeaning(g: GateUse): string {
  const margin = `${GATE_MARGIN * 100}%`;
  if (!g.middle) return 'Not compared, because at an airport this small one missing gate changes the result.';
  if (!g.published) return 'Not rated, because no published count confirms the map.';
  if (g.level === 'busy') return `Busy: both figures are at least ${margin} above the middle airport of the same size.`;
  if (g.level === 'quiet') return `Quiet: both figures are at least ${margin} below the middle airport of the same size.`;
  if (g.level === 'typical') return 'Typical: no clear difference from the middle airport of the same size.';
  return 'Not rated, because the map and the published count lead to different results.';
}

/** The same comparison for every airport. Null when there are too few flights with delay data. */
function delayChange(data: AirportData, code: string) {
  const c = data.delayChanges.get(code);
  return c
    ? {
        measure: 'Departures at least 15 minutes late, %',
        recentMonths: `${RECENT_MONTHS.from} to ${RECENT_MONTHS.to}`,
        recentLatePct: round(c.recentLatePct),
        yearBeforeMonths: `${YEAR_BEFORE_MONTHS.from} to ${YEAR_BEFORE_MONTHS.to}`,
        yearBeforeLatePct: round(c.yearBeforeLatePct),
        changePoints: round(c.changePoints),
        unusual: c.unusual,
      }
    : null;
}

/** Warns on the card and in the answer when a recent change may not last. */
function changeCaveats(data: AirportData, codes: readonly string[]): string[] {
  return codes.flatMap((code) => {
    const c = data.delayChanges.get(code);
    return [
      ...EVENTS.filter((e) => e.code === code).map((e) => e.text),
      ...(c?.unusual
        ? [`Late departures at ${code} went from ${round(c.yearBeforeLatePct)}% in March to August 2025 to ${round(c.recentLatePct)}% in the same months of 2026. ${EVENTS.some((e) => e.code === code) ? 'The event above is a likely reason, but the data does not measure its share.' : 'The data does not show why.'} If the cause is temporary, the congestion part of the score will not last.`]
        : []),
    ];
  });
}

/** One line for a ranking, because a caveat per airport would be too long. */
function unusualList(data: AirportData, codes: readonly string[]): string[] {
  const found = codes.filter((code) => data.delayChanges.get(code)?.unusual);
  return found.length > 0 ? [`Late departures changed by ${UNUSUAL_POINTS} points or more against the same months a year earlier at: ${found.join(', ')}. If the cause is temporary, their congestion scores will not last.`] : [];
}

const events = (code: string) => EVENTS.filter((e) => e.code === code).map(({ from, to, text, url }) => ({ from, to, text, url }));

function done<T>(data: T, sources: Source[], caveats: string[] = []): ToolResult<T> {
  return { ok: true, period: PERIOD, monthsInPeriod: MONTHS_IN_PERIOD, smallAirportBelowPassengers: SMALL_AIRPORT, data, caveats, sources };
}

const fail = (reason: string): { ok: false; reason: string } => ({ ok: false, reason });

const parts = (s: ComponentScores) => ({
  growth: round(s.components.growth, 0),
  loadFactor: round(s.components.loadFactor, 0),
  congestion: round(s.components.congestion, 0),
  scale: round(s.components.scale, 0),
});

const route = (r: RouteRow) => ({
  destination: r.destination,
  city: r.city,
  distanceMiles: round(r.distance, 0),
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
    growthSince2019ComparedWith: BASELINE_2019,
    growthSince2019Pct: round(m.growthSince2019Pct),
    loadFactorPct: round(m.loadFactorPct),
    lateDeparturesPct: round(m.lateDeparturesPct),
    averageTaxiOutMinutes: round(m.taxiOutMinutes),
    airTrafficSystemShareOfDelayPct: round(m.nasDelaySharePct),
    runways: m.runwayCount,
    longestRunwayFeet: m.longestRunwayFeet,
    cargoTons: round(cargoTons(m), 0),
    runwayUseInPoorWeatherPct: round(d.runwayUsePct, 0),
    limitedBy: d.bottleneck,
    limitMeaning: d.meaning,
    limitConfidence: d.confidence,
    evidence: d.evidence,
    gates: gates(m),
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
