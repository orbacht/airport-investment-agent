import { randomBytes } from 'node:crypto';
import {
  type Bottleneck, COMPONENTS, type ComponentScores, applyWeights, CONFIDENCE_INFO, DEFAULT_WEIGHTS, diagnose, LIMIT_INFO, NOT_COVERED, PART_INFO,
  rankAirports, rankStability, READING_STEPS, REGIONS, type Weights,
} from '@airport-agent/scoring';
import writeExcelFile, { type Cell, type Sheet } from 'write-excel-file/node';
import type { FileContent } from 'write-excel-file/node';
import type { AirportData } from './airports.ts';
import { CAVEATS, FLIGHT_GROUPS, longerThan, PERIOD, round, share, type Source, REPORT_SOURCES } from './facts.ts';

/** The data a user can choose for the Excel report. */
export const REPORT_PARTS = {
  ranking: { label: 'Score and rank', detail: 'Score, national rank, rank range and data confidence' },
  score_parts: { label: 'Score parts', detail: 'Growth, load factor, congestion and scale, each from 0 to 100' },
  growth_limit: { label: 'What limits growth', detail: 'Likely limit, confidence, evidence and official limits' },
  traffic: { label: 'Traffic and growth', detail: 'Departing passengers, flights, growth and seats filled' },
  congestion: { label: 'Congestion and runways', detail: 'Late departures, taxi-out time, runway use and longest runway' },
  cargo: { label: 'Cargo', detail: 'Freight and mail in short tons, departing and arriving' },
  passengers_by_year: { label: 'Passengers by year', detail: 'Separate sheet, full calendar years' },
  routes: { label: 'Largest routes', detail: 'Separate sheet, up to 15 routes for each airport' },
  long_haul: { label: 'Long haul share', detail: 'Separate sheet, passenger, cargo and all flights' },
} as const;
export type ReportPart = keyof typeof REPORT_PARTS;
export const REPORT_PART_NAMES = Object.keys(REPORT_PARTS) as [ReportPart, ...ReportPart[]];

/** These parts need several rows for each airport, so they are kept to a readable number of airports. */
const DETAIL_SHEETS: readonly ReportPart[] = ['passengers_by_year', 'routes', 'long_haul'];
export const DETAIL_AIRPORTS = 30;
const ROUTES_PER_AIRPORT = 15;
const LONG_HAUL_MILES = [2500, 3000, 3500];

export interface Selection {
  /** Airport codes, already checked. */
  codes?: readonly string[] | undefined;
  region?: keyof typeof REGIONS | undefined;
  states?: readonly string[] | undefined;
  limitedBy?: Bottleneck | undefined;
  minDepartingPassengers?: number | undefined;
  weights?: Weights | undefined;
  /** Only the best-ranked airports of the selection. */
  top?: number | undefined;
}

/** Same filters for the ranking in the chat and for the report, so the two always agree. */
export function selects(s: Selection): (a: ComponentScores) => boolean {
  // A region and states together mean both, such as New England and New York.
  const places = s.region || s.states ? new Set<string>([...(s.region ? REGIONS[s.region] : []), ...(s.states ?? [])]) : null;
  const codes = s.codes ? new Set(s.codes) : null;
  return (a) =>
    (!codes || codes.has(a.metrics.code)) &&
    (!places || places.has(a.metrics.state ?? '')) &&
    (a.metrics.passengers ?? 0) >= (s.minDepartingPassengers ?? 0) &&
    (!s.limitedBy || diagnose(a.metrics).bottleneck === s.limitedBy);
}

/** The chosen airports, best score first. Airports without a score stay in the list, at the end. */
export function selectAirports(data: AirportData, selection: Selection) {
  const weights = selection.weights ?? DEFAULT_WEIGHTS;
  const ranks = new Map(rankAirports(data.scored, weights).map((a) => [a.metrics.code, a.rank]));
  return data.scored
    .filter(selects(selection))
    .map((a) => ({ ...applyWeights(a, weights), rank: ranks.get(a.metrics.code) ?? null }))
    .sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity) || a.metrics.code.localeCompare(b.metrics.code))
    .slice(0, selection.top);
}
type Selected = ReturnType<typeof selectAirports>[number];

/** Says in words which airports are chosen. The page puts this text in the user's next message. */
export function describeSelection(s: Selection): string {
  const n = (value: number) => value.toLocaleString('en-US');
  const where = s.codes ? `airports ${s.codes.join(', ')}` : s.region || s.states ? `airports in ${[s.region, ...(s.states ?? [])].filter(Boolean).join(', ')}` : 'US airports';
  return [
    s.top ? `the top ${s.top} ${where}` : s.codes ? where : `all ${where}`,
    s.minDepartingPassengers ? `with at least ${n(s.minDepartingPassengers)} departing passengers` : '',
    s.limitedBy ? `limited by ${s.limitedBy}` : '',
    s.weights ? `using the weights ${COMPONENTS.map((c) => `${PART_INFO[c].label.toLowerCase()} ${s.weights?.[c]}`).join(', ')}` : '',
  ].filter(Boolean).join(' ');
}

type SheetSpec = Sheet<FileContent>;
interface Column {
  title: string;
  width: number;
  format?: string;
  wrap?: boolean;
  value: (a: Selected) => string | number | null | undefined;
}

const WHOLE = '#,##0';
const ONE = '#,##0.0';
const header = (value: string): Cell => ({ value, fontWeight: 'bold', textColor: '#ffffff', backgroundColor: '#12305c', wrap: true, alignVertical: 'center' });
/** An empty cell means that the figure is not available. It is never shown as zero. */
const cell = (value: string | number | null | undefined, format?: string, wrap = false): Cell =>
  value === null || value === undefined || value === ''
    ? null
    : { value, alignVertical: 'top', ...(typeof value === 'number' && format ? { format } : {}), ...(wrap ? { wrap } : {}) };

const identity: Column[] = [
  { title: 'Code', width: 8, value: (a) => a.metrics.code },
  { title: 'Airport', width: 38, value: (a) => a.metrics.name },
  { title: 'City', width: 20, value: (a) => a.metrics.city },
  { title: 'State', width: 8, value: (a) => a.metrics.state },
];

function airportColumns(data: AirportData, parts: ReadonlySet<ReportPart>, weights: Weights): Column[] {
  const stability = new Map(parts.has('ranking') ? rankStability(data.scored, weights).map((s) => [s.code, s]) : []);
  const groups: Partial<Record<ReportPart, Column[]>> = {
    ranking: [
      { title: 'National rank', width: 10, format: WHOLE, value: (a) => a.rank },
      { title: 'Opportunity score (0-100)', width: 13, format: ONE, value: (a) => a.score },
      { title: 'Best rank if weights shift', width: 13, format: WHOLE, value: (a) => stability.get(a.metrics.code)?.bestRank },
      { title: 'Worst rank if weights shift', width: 13, format: WHOLE, value: (a) => stability.get(a.metrics.code)?.worstRank },
      { title: 'Data confidence', width: 12, value: (a) => a.confidence },
      { title: 'Reasons for confidence', width: 45, wrap: true, value: (a) => a.confidenceReasons.join(' ') },
    ],
    score_parts: COMPONENTS.map((c) => ({ title: `${PART_INFO[c].label} (0-100)`, width: 12, format: WHOLE, value: (a: Selected) => round(a.components[c], 0) })),
    growth_limit: [
      { title: 'Likely limit on growth', width: 20, value: (a) => LIMIT_INFO[diagnose(a.metrics).bottleneck].label },
      { title: 'Confidence in limit', width: 12, value: (a) => diagnose(a.metrics).confidence },
      { title: 'What it means', width: 45, wrap: true, value: (a) => diagnose(a.metrics).meaning },
      { title: 'Evidence', width: 70, wrap: true, value: (a) => diagnose(a.metrics).evidence.join(' ') },
      { title: 'Official limit, source', width: 30, value: (a) => diagnose(a.metrics).limit?.url },
    ],
    traffic: [
      { title: 'Departing passengers', width: 14, format: WHOLE, value: (a) => a.metrics.passengers },
      { title: 'Passenger flights', width: 12, format: WHOLE, value: (a) => a.metrics.passengerDepartures },
      { title: 'Growth in last year, %', width: 12, format: ONE, value: (a) => round(a.metrics.growthLastYearPct) },
      { title: 'Growth since 2019, %', width: 12, format: ONE, value: (a) => round(a.metrics.growthSince2019Pct) },
      { title: 'Seats filled, %', width: 10, format: ONE, value: (a) => round(a.metrics.loadFactorPct) },
    ],
    congestion: [
      { title: 'Departures 15+ min late, %', width: 13, format: ONE, value: (a) => round(a.metrics.lateDeparturesPct) },
      { title: 'Average taxi-out, minutes', width: 13, format: ONE, value: (a) => round(a.metrics.taxiOutMinutes) },
      { title: 'Late minutes due to air traffic system, %', width: 16, format: ONE, value: (a) => round(a.metrics.nasDelaySharePct) },
      { title: 'Runways', width: 9, format: WHOLE, value: (a) => a.metrics.runwayCount },
      { title: 'Longest runway, feet', width: 11, format: WHOLE, value: (a) => a.metrics.longestRunwayFeet },
      { title: 'Runway use in poor weather, %', width: 14, format: WHOLE, value: (a) => round(diagnose(a.metrics).runwayUsePct, 0) },
    ],
    cargo: [
      { title: 'Cargo departing, short tons', width: 13, format: WHOLE, value: (a) => round(a.metrics.cargoOutTons, 0) },
      { title: 'Cargo arriving, short tons', width: 13, format: WHOLE, value: (a) => round(a.metrics.cargoInTons, 0) },
    ],
  };
  return [...identity, ...REPORT_PART_NAMES.flatMap((p) => (parts.has(p) ? (groups[p] ?? []) : []))];
}

function table(sheet: string, columns: { title: string; width: number }[], rows: Cell[][]): SheetSpec {
  return { sheet, data: [columns.map((c) => header(c.title)), ...rows], columns: columns.map(({ width }) => ({ width })), stickyRowsCount: 1, orientation: 'landscape' };
}

async function yearsSheet(data: AirportData, airports: readonly Selected[]): Promise<SheetSpec> {
  const found = await Promise.all(airports.map((a) => data.years(a.metrics.code)));
  const years = [...new Set(found.flatMap((list) => list.map((y) => y.year)))].sort();
  return table(
    'Passengers by year',
    [{ title: 'Code', width: 8 }, { title: 'Airport', width: 38 }, ...years.map((y) => ({ title: String(y), width: 14 }))],
    airports.map((a, i) => [
      cell(a.metrics.code), cell(a.metrics.name),
      ...years.map((year) => cell(found[i]?.find((y) => y.year === year)?.passengers, WHOLE)),
    ]),
  );
}

async function routesSheet(data: AirportData, airports: readonly Selected[]): Promise<SheetSpec> {
  const found = await Promise.all(airports.map((a) => data.routes(a.metrics.code)));
  return table(
    'Largest routes',
    [
      { title: 'From', width: 8 }, { title: 'To', width: 8 }, { title: 'Destination city', width: 24 },
      { title: 'Passengers', width: 14 }, { title: 'Flights', width: 11 }, { title: 'Seats filled, %', width: 11 },
    ],
    airports.flatMap((a, i) =>
      (found[i] ?? []).slice(0, ROUTES_PER_AIRPORT).map((r) => [
        cell(a.metrics.code), cell(r.destination), cell(r.city), cell(r.passengers, WHOLE), cell(r.departures, WHOLE), cell(share(r.passengers, r.seats), ONE),
      ]),
    ),
  );
}

async function longHaulSheet(data: AirportData, airports: readonly Selected[]): Promise<SheetSpec> {
  const found = await Promise.all(airports.map((a) => data.distances(a.metrics.code)));
  return table(
    'Long haul',
    [
      { title: 'Code', width: 8 }, { title: 'Flights', width: 12 }, { title: 'All departures', width: 13 }, { title: 'Distance unknown', width: 12 },
      ...LONG_HAUL_MILES.flatMap((m) => [{ title: `Over ${m} miles`, width: 12 }, { title: `Over ${m} miles, %`, width: 12 }]),
    ],
    airports.flatMap((a, i) =>
      Object.entries(FLIGHT_GROUPS).map(([group, types]) => {
        const g = longerThan(found[i] ?? [], types, LONG_HAUL_MILES);
        return [
          cell(a.metrics.code), cell(group), cell(g.departures, WHOLE), cell(g.departuresWithUnknownDistance, WHOLE),
          ...g.shares.flatMap((s) => [cell(s.departures, WHOLE), cell(s.percent, ONE)]),
        ];
      }),
    ),
  );
}

function aboutSheet(selection: Selection, airports: number, weights: Weights, sources: readonly Source[]): SheetSpec {
  const title = (value: string): Cell[] => [{ value, fontWeight: 'bold', fontSize: 13, textColor: '#12305c' }];
  const line = (a: string, b = ''): Cell[] => [{ value: a, fontWeight: 'bold', wrap: true, alignVertical: 'top' }, cell(b, undefined, true)];
  return {
    sheet: 'How to read',
    columns: [{ width: 30 }, { width: 100 }],
    showGridLines: false,
    data: [
      title('This report'),
      line('Airports', `${describeSelection(selection)} (${airports} in this file)`),
      line('Period', PERIOD),
      line('Weights', COMPONENTS.map((c) => `${PART_INFO[c].label} ${weights[c]}`).join(', ')),
      line('Empty cells', 'The figure is not available. An empty cell never means zero.'),
      [],
      title('How to read the results'),
      ...READING_STEPS.map((s, i) => line(`${i + 1}. ${s.title}`, s.text)),
      [],
      title('Score parts'),
      ...COMPONENTS.map((c) => line(PART_INFO[c].label, `${PART_INFO[c].question} ${PART_INFO[c].measure}`)),
      [],
      title('What limits growth'),
      ...Object.values(LIMIT_INFO).map((l) => line(l.label, l.advice)),
      [],
      title('Data confidence'),
      ...Object.entries(CONFIDENCE_INFO).map(([level, text]) => line(level, text)),
      [],
      title('Limits of this report'),
      ...[NOT_COVERED, CAVEATS.terminal, CAVEATS.gates, CAVEATS.onTime, CAVEATS.segments, CAVEATS.cargo, CAVEATS.runwayLength, CAVEATS.shutdown].map((text) => [null, cell(text, undefined, true)]),
      [],
      title('Sources'),
      ...sources.map((s) => line(s.name, s.url)),
    ],
  };
}

export interface Report {
  file: Buffer;
  airports: number;
  /** Airports in the file that these weights cannot score. */
  notScored: number;
  sheets: string[];
}

/** Builds the workbook. Every figure comes from the same code as the chat and the side panel. */
export async function buildReport(data: AirportData, selection: Selection, include: readonly ReportPart[]): Promise<Report> {
  const parts = new Set(include);
  const weights = selection.weights ?? DEFAULT_WEIGHTS;
  const airports = selectAirports(data, selection);
  const columns = airportColumns(data, parts, weights);
  const main = table('Airports', columns, airports.map((a) => columns.map((c) => cell(c.value(a), c.format, c.wrap))));
  const sheets: SheetSpec[] = [{ ...main, stickyColumnsCount: 2, autoFilter: { from: { row: 1, column: 1 }, to: { row: airports.length + 1, column: columns.length } } }];
  if (parts.has('passengers_by_year')) sheets.push(await yearsSheet(data, airports));
  if (parts.has('routes')) sheets.push(await routesSheet(data, airports));
  if (parts.has('long_haul')) sheets.push(await longHaulSheet(data, airports));
  sheets.push(aboutSheet(selection, airports.length, weights, REPORT_SOURCES));
  return {
    file: await writeExcelFile(sheets).toBuffer(),
    airports: airports.length,
    notScored: airports.filter((a) => a.score === null).length,
    sheets: sheets.map((s) => s.sheet ?? ''),
  };
}

export const tooManyForDetails = (airports: number, include: readonly ReportPart[]) =>
  airports > DETAIL_AIRPORTS && include.some((p) => DETAIL_SHEETS.includes(p));

export const REPORT_MINUTES = 10;
/** Enough for normal use, and a limit on memory. */
const MAX_REPORTS = 100;

interface Stored {
  name: string;
  file: Buffer;
  expires: number;
}

/** Keeps finished reports in memory for 10 minutes. There is one server, so no shared storage is needed. */
export class ReportStore {
  readonly #reports = new Map<string, Stored>();
  readonly #now: () => number;
  constructor(now: () => number = Date.now) {
    this.#now = now;
  }

  /** Returns null when too many reports are waiting, because removing one early would break the promise to its user. */
  add(file: Buffer): { id: string; name: string; expiresAt: string } | null {
    this.#clean();
    if (this.#reports.size >= MAX_REPORTS) return null;
    // The id cannot be guessed, so nobody can find another user's report.
    const id = randomBytes(24).toString('hex');
    const now = this.#now();
    const name = `airport-report-${new Date(now).toISOString().slice(0, 10)}.xlsx`;
    const expires = now + REPORT_MINUTES * 60_000;
    this.#reports.set(id, { name, file, expires });
    setTimeout(() => this.#clean(), REPORT_MINUTES * 60_000 + 1000).unref();
    return { id, name, expiresAt: new Date(expires).toISOString() };
  }

  get(id: string): Stored | undefined {
    this.#clean();
    return this.#reports.get(id);
  }

  #clean(): void {
    for (const [id, r] of this.#reports) if (r.expires <= this.#now()) this.#reports.delete(id);
  }
}
