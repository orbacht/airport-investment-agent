import { type ReactNode, useState } from 'react';
import type { Card, Limit, Result } from './results.ts';

const LIMITS: Record<Limit, { label: string; color: string }> = {
  terminal: { label: 'Terminal (inferred)', color: '#257de0' },
  runway: { label: 'Runway or airspace', color: '#f47230' },
  regulation: { label: 'Regulation', color: '#00b894' },
  demand: { label: 'Weak demand', color: '#f2a600' },
  unclear: { label: 'No clear limit', color: '#8a94a3' },
};

const SHORT_LIST = 5;

const number = new Intl.NumberFormat('en-US');
const oneDecimal = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const NA = 'Not available';
const count = (n: number | null) => (n === null ? NA : number.format(n));
const percent = (n: number | null) => (n === null ? NA : `${oneDecimal.format(n)}%`);
const change = (n: number | null) => (n === null ? NA : `${n > 0 ? '+' : ''}${oneDecimal.format(n)}%`);
const minutes = (n: number | null) => (n === null ? NA : `${oneDecimal.format(n)} min`);

export function Cards({ cards }: { cards: readonly Card[] }) {
  return cards.map((card) => <CardView key={`${card.tool} ${'code' in card.result.data ? card.result.data.code : ''}`} card={card} />);
}

function CardView({ card }: { card: Card }) {
  switch (card.tool) {
    case 'rank_airports':
      return <Ranking result={card.result} />;
    case 'compare_airports':
      return <Comparison result={card.result} />;
    case 'airport_details':
      return <Bottleneck result={card.result} />;
    case 'flight_distances':
      return <Distances result={card.result} />;
    case 'unmet_demand_signals':
      return <DemandSignals result={card.result} />;
    case 'top_routes':
      return (
        <Frame title={`Largest routes from ${card.result.data.code}`} result={card.result}>
          <Routes routes={card.result.data.routes} />
        </Frame>
      );
  }
}

interface Common {
  period: string;
  caveats: string[];
  sources: { name: string; url: string }[];
}

function Frame(props: { title: string; subtitle?: string; result: Common; details?: ReactNode; children: ReactNode }) {
  const { title, subtitle, result, details, children } = props;
  return (
    <section aria-label={title} className="rounded-2xl border border-slate-200 bg-white p-4">
      <h2 className="font-semibold">{title}</h2>
      <p className="mb-3 text-sm text-slate-600">{subtitle ? `${subtitle} ` : ''}{period(result.period)}</p>
      {children}
      <details className="mt-3 border-t border-slate-200 pt-1 text-sm">
        <summary className="cursor-pointer py-2 font-medium">Details, sources and assumptions</summary>
        <div className="space-y-3 pb-1 text-slate-700">
          {details}
          <ul className="list-disc space-y-1 pl-5">{result.caveats.map((c) => <li key={c}>{c}</li>)}</ul>
          <p>
            Sources:{' '}
            {result.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ', '}
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.name}</a>
              </span>
            ))}
          </p>
        </div>
      </details>
    </section>
  );
}

function Ranking({ result }: { result: Result<'rank_airports'> }) {
  const { airports, airportsMatching, airportsRanked, weights } = result.data;
  const [all, setAll] = useState(false);
  const shown = all ? airports : airports.slice(0, SHORT_LIST);
  return (
    <Frame title="Opportunity ranking" subtitle={`Showing ${shown.length} of ${airportsMatching} matching airports.`} result={result}
      details={
        <>
          <Weights weights={weights} />
          <p>National rank among {number.format(airportsRanked)} airports, and how far it moves when the weights change:</p>
          <ul className="space-y-1">
            {shown.map((a) => (
              <li key={a.code}>
                <strong>{a.code}</strong>: {a.rank}
                {a.rankRangeIfWeightsShift && ` (${a.rankRangeIfWeightsShift.best} to ${a.rankRangeIfWeightsShift.worst})`}. Growth {part(a.scoreParts.growth)},
                load {part(a.scoreParts.loadFactor)}, congestion {part(a.scoreParts.congestion)}, scale {part(a.scoreParts.scale)}.
                {a.scoreRangeIfMissingDataWereKnown &&
                  ` Missing data: the score could be ${a.scoreRangeIfMissingDataWereKnown.low} to ${a.scoreRangeIfMissingDataWereKnown.high}.`}
              </li>
            ))}
          </ul>
        </>
      }>
      <ol className="divide-y divide-slate-100">
        {shown.map((a) => (
          <li key={a.code} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2 py-2.5">
            <span className="text-slate-600 tabular-nums">{a.rankInSelection}</span>
            <div className="min-w-0 space-y-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className="min-w-0"><strong>{a.code}</strong> {a.city}, {a.state}</span>
                <strong className="tabular-nums">{a.score.toFixed(1)}</strong>
              </div>
              <Bar value={a.score} />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                <LimitTag limit={a.limitedBy} />
                <span>{count(a.departingPassengers)} passengers</span>
                <span>Data confidence: {a.dataConfidence}</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
      {airports.length > SHORT_LIST && (
        <button type="button" onClick={() => setAll(!all)} className="min-h-11 text-sm font-medium underline">
          {all ? 'Show fewer' : `Show ${airports.length} airports`}
        </button>
      )}
    </Frame>
  );
}

type Compared = Result<'compare_airports'>['data']['airports'][number];

function Comparison({ result }: { result: Result<'compare_airports'> }) {
  const { airports, weights } = result.data;
  const rows: { label: string; show: (a: Compared) => ReactNode }[] = [
    { label: 'Congestion score', show: (a) => <strong>{part(a.scoreParts.congestion)}</strong> },
    { label: 'Departures 15+ min late', show: (a) => percent(a.lateDeparturesPct) },
    { label: 'Average taxi-out', show: (a) => minutes(a.averageTaxiOutMinutes) },
    { label: 'Runway use, poor weather', show: (a) => percent(a.runwayUseInPoorWeatherPct) },
    { label: 'Seats filled', show: (a) => percent(a.loadFactorPct) },
    { label: 'Passengers since 2019', show: (a) => change(a.growthSince2019Pct) },
    { label: 'Departing passengers', show: (a) => count(a.departingPassengers) },
    { label: 'Opportunity score', show: (a) => (a.score === null ? NA : a.score.toFixed(1)) },
    { label: 'What limits growth', show: (a) => <LimitTag limit={a.limitedBy} /> },
    { label: 'Data confidence', show: (a) => a.dataConfidence },
  ];
  return (
    <Frame title={`${airports.map((a) => a.code).join(' and ')} side by side`} result={result}
      details={
        <>
          <Weights weights={weights} />
          {airports.map((a) => <Evidence key={a.code} title={`${a.code}: ${a.limitMeaning}`} evidence={a.evidence} limit={a.officialLimit} />)}
        </>
      }>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left">
              <td />
              {airports.map((a) => (
                <th key={a.code} scope="col" className="py-2 pl-3 align-bottom">{a.code}<span className="block font-normal text-slate-600">{a.city}</span></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-slate-100 last:border-0">
                <th scope="row" className="py-2 text-left font-normal text-slate-600">{r.label}</th>
                {airports.map((a) => <td key={a.code} className="py-2 pl-3 align-top tabular-nums">{r.show(a)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

function Bottleneck({ result }: { result: Result<'airport_details'> }) {
  const a = result.data;
  const parts = [
    ['Growth', a.scoreParts.growth, a.weights.growth],
    ['Load factor', a.scoreParts.loadFactor, a.weights.loadFactor],
    ['Congestion', a.scoreParts.congestion, a.weights.congestion],
    ['Scale', a.scoreParts.scale, a.weights.scale],
  ] as const;
  return (
    <Frame title={`What limits growth at ${a.code}`} subtitle={`${a.name}.`} result={result}
      details={
        <>
          <Evidence title="Evidence" evidence={a.evidence} limit={a.officialLimit} />
          {a.dataConfidenceReasons.length > 0 && <p>Data confidence is {a.dataConfidence}: {a.dataConfidenceReasons.join(' ')}</p>}
          <p>Departing passengers: {a.departingPassengersByYear.map((y) => `${y.year}: ${number.format(y.passengers)}`).join('; ')}. 2020 and 2021 are not loaded.</p>
          {a.nearbyRelievers.length > 0 && (
            <p>Reliever airports nearby, which can take private flights: {a.nearbyRelievers.map((r) => `${r.name} (${r.code}, ${r.miles} miles)`).join('; ')}.</p>
          )}
        </>
      }>
      <LimitSummary limit={a.limitedBy} meaning={a.limitMeaning} confidence={a.limitConfidence} />
      <p className="mt-4 mb-2 text-sm text-slate-600">
        Opportunity score <strong className="text-slate-900">{a.score === null ? NA : a.score.toFixed(1)}</strong>
        {a.nationalRank !== null && `, rank ${a.nationalRank} of ${a.airportsRanked}`}
        {a.rankRangeIfWeightsShift && ` (${a.rankRangeIfWeightsShift.best} to ${a.rankRangeIfWeightsShift.worst} if weights shift)`}
      </p>
      <dl className="space-y-2 text-sm">
        {parts.map(([label, value, weight]) => (
          <div key={label} className="grid grid-cols-[9rem_minmax(0,1fr)_2.5rem] items-center gap-2">
            <dt className="text-slate-600">{label} (weight {weight})</dt>
            {value === null ? <dd className="col-span-2 text-slate-600">{NA}</dd> : <><dd aria-hidden="true"><Bar value={value} /></dd><dd className="text-right tabular-nums">{value}</dd></>}
          </div>
        ))}
      </dl>
    </Frame>
  );
}

function Distances({ result }: { result: Result<'flight_distances'> }) {
  const { code, passenger, cargo, all } = result.data;
  const groups = [
    { label: 'Passenger', color: '#257de0', data: passenger },
    { label: 'Cargo', color: '#f47230', data: cargo },
    { label: 'All flights', color: '#00b894', data: all },
  ];
  return (
    <Frame title={`Long haul departures from ${code}`} subtitle="Share of departures longer than each distance." result={result}
      details={
        <ul className="space-y-1">
          {groups.map((g) => (
            <li key={g.label}>
              {g.label}: {count(g.data.departures)} departures
              {g.data.departuresWithUnknownDistance > 0 && `, distance unknown for ${count(g.data.departuresWithUnknownDistance)}`}.{' '}
              {g.data.shares.map((s) => `Over ${count(s.overMiles)} miles: ${count(s.departures)}`).join('; ')}.
            </li>
          ))}
        </ul>
      }>
      <div className="space-y-4">
        {passenger.shares.map((share, i) => (
          <div key={share.overMiles}>
            <h3 className="mb-1 text-sm font-medium">Over {count(share.overMiles)} miles</h3>
            <dl className="space-y-1 text-sm">
              {groups.map((g) => {
                const value = g.data.shares[i]?.percent ?? null;
                return (
                  <div key={g.label} className="grid grid-cols-[6rem_minmax(0,1fr)_3.5rem] items-center gap-2">
                    <dt className="text-slate-600">{g.label}</dt>
                    {value === null ? <dd className="col-span-2 text-slate-600">No flights</dd> : <><dd aria-hidden="true"><Bar value={value} color={g.color} /></dd><dd className="text-right tabular-nums">{percent(value)}</dd></>}
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function DemandSignals({ result }: { result: Result<'unmet_demand_signals'> }) {
  const d = result.data;
  return (
    <Frame title={`Signs of unmet demand at ${d.code}`} subtitle="Unmet demand cannot be measured. These are signals." result={result}
      details={
        <>
          <Evidence title="Evidence for the limit" evidence={d.evidence} limit={null} />
          <p>Fullest months: {d.fullestMonths.map((m) => `${month(m.month)} ${percent(m.loadFactorPct)}`).join('; ')}.</p>
        </>
      }>
      <dl className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Figure label="Seats filled" value={percent(d.loadFactorPct)} />
        <Figure label={`Routes at least ${d.fullRouteThresholdPct}% full`} value={`${d.fullRoutes} of ${d.routesWithWeeklyService}`} />
        <Figure label="Passengers on those routes" value={percent(d.passengersOnFullRoutesPct)} />
      </dl>
      <LimitSummary limit={d.limitedBy} meaning={d.limitMeaning} confidence={d.limitConfidence} />
      {d.largestFullRoutes.length > 0 && (
        <>
          <h3 className="mt-4 mb-1 text-sm font-medium">Largest full routes</h3>
          <Routes routes={d.largestFullRoutes} />
        </>
      )}
    </Frame>
  );
}

function Routes({ routes }: { routes: Result<'top_routes'>['data']['routes'] }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-slate-200 text-slate-600">
          <th scope="col" className="py-2 text-left font-normal">To</th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">Passengers</th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">Seats filled</th>
        </tr>
      </thead>
      <tbody>
        {routes.map((r) => (
          <tr key={r.destination} className="border-b border-slate-100 last:border-0">
            <th scope="row" className="py-2 text-left font-normal"><strong>{r.destination}</strong> {r.city}</th>
            <td className="py-2 pl-3 text-right tabular-nums">{count(r.passengers)}</td>
            <td className="py-2 pl-3 text-right tabular-nums">{percent(r.loadFactorPct)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function LimitSummary({ limit, meaning, confidence }: { limit: Limit; meaning: string; confidence: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-lg font-semibold"><LimitTag limit={limit} /></p>
      <p>{meaning}</p>
      <p className="mt-1 text-sm text-slate-600">Confidence in this limit: {confidence}</p>
    </div>
  );
}

function LimitTag({ limit }: { limit: Limit }) {
  const { label, color } = LIMITS[limit];
  return (
    <span className="inline-flex items-center gap-1.5 text-slate-900">
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

function Evidence({ title, evidence, limit }: { title: string; evidence: string[]; limit: { url: string } | null }) {
  return (
    <div>
      <p className="font-medium">{title}</p>
      <ul className="list-disc space-y-1 pl-5">{evidence.map((e) => <li key={e}>{e}</li>)}</ul>
      {limit && <a href={limit.url} target="_blank" rel="noopener noreferrer" className="underline">Read the official limit</a>}
    </div>
  );
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="text-sm text-slate-600">{label}</dt>
      <dd className="text-2xl font-semibold">{value}</dd>
    </div>
  );
}

/** A bar on a fixed scale from 0 to 100. */
function Bar({ value, color = '#257de0' }: { value: number; color?: string }) {
  return (
    <div className="h-2.5 rounded-r bg-slate-100">
      <div className="h-full rounded-r" style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: color }} />
    </div>
  );
}

function Weights({ weights: w }: { weights: Result<'rank_airports'>['data']['weights'] }) {
  return <p>Weights: growth {w.growth}, load factor {w.loadFactor}, congestion {w.congestion}, scale {w.scale}. They are judgment calls. Each part runs from 0 to 100.</p>;
}

const part = (n: number | null) => (n === null ? NA.toLowerCase() : String(n));

/** "2025-10" becomes "October 2025". */
function month(value: string): string {
  const [year, m] = value.split('-').map(Number);
  return new Date(Date.UTC(year ?? 0, (m ?? 1) - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

const period = (value: string) => `${value.split(' to ').map(month).join(' to ')}.`;
