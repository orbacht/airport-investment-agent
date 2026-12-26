import { type ReactNode, use, useState } from 'react';
import { GuideContext, Parts } from './Guide.tsx';
import { type CardActions, ReportOptions, ReportReady } from './reportCards.tsx';
import type { Card, Limit, Result } from './results.ts';
import { Bar, BUTTON, count, LimitTag, NA, number, oneDecimal, percent } from './shared.tsx';

const SHORT_LIST = 5;

const change = (n: number | null) => (n === null ? NA : `${n > 0 ? '+' : ''}${oneDecimal.format(n)}%`);
const minutes = (n: number | null) => (n === null ? NA : `${oneDecimal.format(n)} min`);

const feet = (n: number | null) => (n === null ? NA : `${number.format(n)} ft`);

export function Cards({ cards, actions }: { cards: readonly Card[]; actions: CardActions }) {
  return cards.map((card) => <CardView key={`${card.tool} ${'code' in card.result.data ? card.result.data.code : ''}`} card={card} actions={actions} />);
}

function CardView({ card, actions }: { card: Card; actions: CardActions }) {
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
    case 'sort_airports':
      return <Sorted result={card.result} />;
    case 'airport_operations':
      return <Operations result={card.result} />;
    case 'airport_cargo':
      return <Cargo result={card.result} />;
    case 'current_faa_status':
      return <LiveStatus result={card.result} />;
    case 'scoring_method':
      return <Method result={card.result} />;
    case 'report_options':
      return <ReportOptions result={card.result} actions={actions} />;
    case 'create_excel_report':
      return <ReportReady key={card.result.data.id} result={card.result} actions={actions} />;
    case 'top_routes':
      return (
        <Frame title={routesTitle(card.result.data)} result={card.result}>
          {card.result.data.routes.length > 0
            ? <Routes routes={card.result.data.routes} cargo={card.result.data.flights === 'cargo'} />
            : <p>No routes match.</p>}
        </Frame>
      );
  }
}

function routesTitle(d: Result<'top_routes'>['data']): string {
  const kind = d.flights === 'cargo' ? 'cargo' : 'passenger';
  return `Largest ${kind} routes from ${d.code}${d.overMiles === null ? '' : `, over ${count(d.overMiles)} miles`}`;
}

function Method({ result }: { result: Result<'scoring_method'> }) {
  const openGuide = use(GuideContext);
  return (
    <Frame title="What goes into the score" result={result} details={<p>{result.data.rankRange}</p>}>
      <Parts />
      <button type="button" onClick={openGuide} className={`${BUTTON} mt-3`}>Open the full guide with an example</button>
    </Frame>
  );
}

interface Common {
  /** Live results have none. They give the time of the update instead. */
  period?: string;
  caveats: string[];
  sources: { name: string; url: string }[];
}

function Frame(props: { title: string; subtitle?: string; result: Common; details?: ReactNode; children: ReactNode }) {
  const { title, subtitle, result, details, children } = props;
  return (
    <section aria-label={title} className="rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5">
      <h2 className="font-semibold">{title}</h2>
      <p className="mb-3 text-sm text-muted">{[subtitle, result.period && period(result.period)].filter(Boolean).join(' ')}</p>
      {children}
      <details className="mt-3 border-t border-line pt-1 text-sm">
        <summary className="cursor-pointer py-2 font-medium">Details, sources and assumptions</summary>
        <div className="space-y-3 pb-1 text-ink">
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

function LiveStatus({ result }: { result: Result<'current_faa_status'> }) {
  const d = result.data;
  const events = [
    ...d.groundStops.map((e) => ({ title: 'Ground stop', text: `Until ${e.endTime}`, reason: e.reason })),
    ...d.groundDelays.map((e) => ({ title: 'Ground delay program', text: `Average ${e.average}, up to ${e.maximum}`, reason: e.reason })),
    ...d.delays.flatMap((e) => e.ranges.map((r) => ({ title: `${r.type} delays`, text: `${r.min} to ${r.max}, trend: ${r.trend.toLowerCase()}`, reason: e.reason }))),
  ];
  return (
    <Frame title={`Live FAA status of ${d.code}`} subtitle={`FAA update: ${d.faaUpdateTime}.`} result={result}>
      {events.length === 0 && <p>{d.listMayBeIncomplete ? 'No delay found, but part of the FAA list could not be read.' : 'The FAA lists no delay program or larger delay here.'}</p>}
      <ul className="space-y-3">
        {events.map((e) => (
          <li key={`${e.title} ${e.text}`}>
            <p className="font-medium">{e.title}</p>
            <p>{e.text}</p>
            <p className="text-sm text-muted">Reason: {e.reason}</p>
          </li>
        ))}
      </ul>
      {d.closureNotices.length > 0 && (
        <>
          <h3 className="mt-4 mb-1 text-sm font-medium">Closure notices, often for some aircraft only</h3>
          <ul className="space-y-2 text-sm">
            {d.closureNotices.map((n) => (
              <li key={n.text}>
                <p className="break-words">{n.text}</p>
                <p className="text-muted">{n.start} to {n.end}</p>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-3 text-sm text-muted">Live status does not change the score or the rank.</p>
    </Frame>
  );
}

function Ranking({ result }: { result: Result<'rank_airports'> }) {
  const { airports, airportsMatching, airportsRanked, weights } = result.data;
  const openGuide = use(GuideContext);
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
      <ol className="divide-y divide-line">
        {shown.map((a) => (
          <li key={a.code} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2 py-2.5">
            <span className="text-muted tabular-nums">{a.rankInSelection}</span>
            <div className="min-w-0 space-y-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className="min-w-0"><strong>{a.code}</strong> {a.city}, {a.state}</span>
                <strong className="tabular-nums">{a.score.toFixed(1)}</strong>
              </div>
              <Bar value={a.score} />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                <LimitTag limit={a.limitedBy} />
                <span>{count(a.departingPassengers)} passengers</span>
                <span>Data confidence: {a.dataConfidence}</span>
                {a.gates?.level && a.limitedBy === 'terminal' && <span>Gates: {a.gates.level}</span>}
                {a.terminalGrants && <span>FAA terminal grants since 2022: {dollars(a.terminalGrants.totalUsdMillions)}</span>}
              </div>
            </div>
          </li>
        ))}
      </ol>
      {airports.length > SHORT_LIST && (
        <button type="button" onClick={() => setAll(!all)} className={`${BUTTON} mt-2 mr-2`}>
          {all ? 'Show fewer' : `Show ${airports.length} airports`}
        </button>
      )}
      <button type="button" onClick={openGuide} className={`${BUTTON} mt-2`}>How to read this</button>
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
    { label: 'Longest runway', show: (a) => feet(a.longestRunwayFeet) },
    { label: 'Seats filled', show: (a) => percent(a.loadFactorPct) },
    { label: 'Passengers since 2019', show: (a) => change(a.growthSince2019Pct) },
    { label: 'Departing passengers', show: (a) => count(a.departingPassengers) },
    { label: 'Opportunity score', show: (a) => (a.score === null ? NA : a.score.toFixed(1)) },
    { label: 'What limits growth', show: (a) => <LimitTag limit={a.limitedBy} /> },
    { label: 'Gates, approximate', show: (a) => (a.gates ? count(a.gates.approximateCount) : NA) },
    { label: 'Departures per gate per day', show: (a) => (a.gates?.perGate.departuresPerDay ?? NA) },
    {
      label: 'Aircraft parked at the busiest time',
      show: (a) => (a.gates?.busiestTimeOfTypicalDay ? `${count(a.gates.busiestTimeOfTypicalDay.aircraftParked)} (${a.gates.busiestTimeOfTypicalDay.shareOfGatesPct}% of gates)` : NA),
    },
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
            <tr className="border-b border-line text-left">
              <td />
              {airports.map((a) => (
                <th key={a.code} scope="col" className="py-2 pl-3 align-bottom">{a.code}<span className="block font-normal text-muted">{a.city}</span></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line last:border-0">
                <th scope="row" className="py-2 text-left font-normal text-muted">{r.label}</th>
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
          {a.runwayLengths.length > 0 && <p>Runways: {a.runwayLengths.map((r) => `${r.runway} ${feet(r.lengthFeet)}`).join('; ')}.</p>}
          {a.nearbyRelievers.length > 0 && (
            <p>Reliever airports nearby, which can take private flights: {a.nearbyRelievers.map((r) => `${r.name} (${r.code}, ${r.miles} miles)`).join('; ')}.</p>
          )}
        </>
      }>
      <LimitSummary limit={a.limitedBy} meaning={a.limitMeaning} confidence={a.limitConfidence} />
      <Gates gates={a.gates} />
      {a.terminalGrants.count > 0 && <Grants grants={a.terminalGrants} />}
      <p className="mt-4 mb-2 text-sm text-muted">
        Opportunity score <strong className="text-ink">{a.score === null ? NA : a.score.toFixed(1)}</strong>
        {a.nationalRank !== null && `, rank ${a.nationalRank} of ${a.airportsRanked}`}
        {a.rankRangeIfWeightsShift && ` (${a.rankRangeIfWeightsShift.best} to ${a.rankRangeIfWeightsShift.worst} if weights shift)`}
      </p>
      <dl className="space-y-2 text-sm">
        {parts.map(([label, value, weight]) => (
          <div key={label} className="grid grid-cols-[9rem_minmax(0,1fr)_2.5rem] items-center gap-2">
            <dt className="text-muted">{label} (weight {weight})</dt>
            {value === null ? <dd className="col-span-2 text-muted">{NA}</dd> : <><dd aria-hidden="true"><Bar value={value} /></dd><dd className="text-right tabular-nums">{value}</dd></>}
          </div>
        ))}
      </dl>
    </Frame>
  );
}

function Distances({ result }: { result: Result<'flight_distances'> }) {
  const { code, passenger, cargo, all } = result.data;
  const groups = [
    { label: 'Passenger', color: 'var(--limit-terminal)', data: passenger },
    { label: 'Cargo', color: 'var(--limit-runway)', data: cargo },
    { label: 'All flights', color: 'var(--limit-regulation)', data: all },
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
                    <dt className="text-muted">{g.label}</dt>
                    {value === null ? <dd className="col-span-2 text-muted">No flights</dd> : <><dd aria-hidden="true"><Bar value={value} color={g.color} /></dd><dd className="text-right tabular-nums">{percent(value)}</dd></>}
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
      <dl className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Figure label="Seats filled" value={percent(d.loadFactorPct)} />
        <Figure label={`Routes at least ${d.fullRouteThresholdPct}% full`} value={`${d.fullRoutes} of ${d.routesWithWeeklyService}`} />
        <Figure label="Passengers on those routes" value={percent(d.passengersOnFullRoutesPct)} />
        <Figure label="Passengers since 2019" value={change(d.growthSince2019Pct)} />
      </dl>
      <LimitSummary limit={d.limitedBy} meaning={d.limitMeaning} confidence={d.limitConfidence} />
      <Gates gates={d.gates} />
      {d.largestFullRoutes.length > 0 && (
        <>
          <h3 className="mt-4 mb-1 text-sm font-medium">Largest full routes</h3>
          <Routes routes={d.largestFullRoutes} />
        </>
      )}
    </Frame>
  );
}

const CAUSES = { airlinePct: 'Airline', severeWeatherPct: 'Severe weather', airTrafficSystemPct: 'Air traffic system', securityPct: 'Security', lateIncomingAircraftPct: 'Late incoming aircraft' } as const;

function Sorted({ result }: { result: Result<'sort_airports'> }) {
  const d = result.data;
  const notes = [
    d.order === 'highest' ? 'Highest first.' : 'Lowest first.',
    ...(d.minDepartingPassengers > 0 ? [`Airports with at least ${count(d.minDepartingPassengers)} departing passengers.`] : []),
  ];
  return (
    <Frame title={d.measure} subtitle={notes.join(' ')} result={result}
      details={d.airportsWithoutValue > 0 && <p>No usable value: {count(d.airportsWithoutValue)} {d.airportsWithoutValue === 1 ? 'airport' : 'airports'}, left out of the list.</p>}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-muted">
            <th scope="col" className="py-2 text-left font-normal">Airport</th>
            <th scope="col" className="py-2 pl-3 text-right font-normal">Value</th>
            <th scope="col" className="py-2 pl-3 text-right font-normal">Departing passengers</th>
          </tr>
        </thead>
        <tbody>
          {d.airports.map((a) => (
            <tr key={a.code} className="border-b border-line last:border-0">
              <th scope="row" className="py-2 text-left font-normal">{a.place}. <strong>{a.code}</strong> {a.city}, {a.state}</th>
              <td className="py-2 pl-3 text-right tabular-nums">{a.value === null ? NA : `${number.format(a.value)}${d.unit}`}</td>
              <td className="py-2 pl-3 text-right tabular-nums">{a.departingPassengers === null ? NA : count(a.departingPassengers)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}

function Operations({ result }: { result: Result<'airport_operations'> }) {
  const d = result.data;
  const [now] = d.punctuality;
  const cell = 'py-2 pl-3 text-right tabular-nums';
  return (
    <Frame title={`Airlines and operations at ${d.code}`} subtitle={d.name + '.'} result={result}
      details={
        <>
          <p>Passengers by month: {d.passengersByMonth.map((m) => `${month(m.month)} ${count(m.passengers)}`).join('; ')}.</p>
          {d.delayCauses && <p>Causes of delay minutes: {Object.entries(CAUSES).map(([k, label]) => `${label} ${percent(d.delayCauses?.[k as keyof typeof CAUSES] ?? null)}`).join('; ')}.</p>}
          {d.punctuality.length > 1 && (
            <table className="w-full">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th scope="col" className="py-2 text-left font-normal">Period</th>
                  <th scope="col" className="py-2 pl-3 text-right font-normal">Late departures</th>
                  <th scope="col" className="py-2 pl-3 text-right font-normal">Cancelled</th>
                </tr>
              </thead>
              <tbody>
                {d.punctuality.map((p) => (
                  <tr key={p.period} className="border-b border-line last:border-0">
                    <th scope="row" className="py-2 text-left font-normal">{p.period}</th>
                    <td className={cell}>{percent(p.lateDeparturesPct)}</td>
                    <td className={cell}>{percent(p.cancelledPct)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      }>
      <dl className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Figure label="International passengers" value={percent(d.internationalPassengersPct)} />
        <Figure label="Destinations" value={count(d.destinations)} />
        <Figure label="Flights cancelled" value={percent(now?.cancelledPct ?? null)} />
        <Figure label="Late arrivals" value={percent(now?.lateArrivalsPct ?? null)} />
      </dl>
      <h3 className="mb-1 text-sm font-medium">Largest airlines by passengers</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-muted">
            <th scope="col" className="py-2 text-left font-normal">Airline</th>
            <th scope="col" className="py-2 pl-3 text-right font-normal">Passengers</th>
            <th scope="col" className="py-2 pl-3 text-right font-normal">Share</th>
          </tr>
        </thead>
        <tbody>
          {d.largestAirlines.map((a) => (
            <tr key={a.airline} className="border-b border-line last:border-0">
              <th scope="row" className="py-2 text-left font-normal">{a.airline}</th>
              <td className={cell}>{count(a.passengers)}</td>
              <td className={cell}>{percent(a.sharePct)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}

function Cargo({ result }: { result: Result<'airport_cargo'> }) {
  const d = result.data;
  return (
    <Frame title={`Cargo at ${d.code}`} subtitle={`${d.name}. Freight and mail in short tons.`} result={result}
      details={
        <>
          <p>Mail: {number.format(d.mailTons)} tons. Compared with the year before: {change(d.changeLastYearPct)}. Compared with 2019: {change(d.changeSince2019Pct)}.</p>
          {d.largestDestinations.length > 0 && (
            <p>Largest destinations: {d.largestDestinations.map((r) => `${r.city ?? r.destination} (${r.destination}) ${number.format(r.tons)} tons`).join('; ')}.</p>
          )}
        </>
      }>
      <dl className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Figure label="Tons departing" value={count(d.departingTons)} />
        <Figure label="Tons arriving" value={count(d.arrivingTons)} />
        <Figure label="On cargo flights" value={percent(d.onCargoFlightsPct)} />
        <Figure label="International" value={percent(d.internationalPct)} />
      </dl>
      {d.largestAirlines.length > 0 && (
        <>
          <h3 className="mb-1 text-sm font-medium">Largest airlines by cargo</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-2 text-left font-normal">Airline</th>
                <th scope="col" className="py-2 pl-3 text-right font-normal">Tons</th>
                <th scope="col" className="py-2 pl-3 text-right font-normal">Share</th>
              </tr>
            </thead>
            <tbody>
              {d.largestAirlines.map((a) => (
                <tr key={a.airline} className="border-b border-line last:border-0">
                  <th scope="row" className="py-2 text-left font-normal">{a.airline}</th>
                  <td className="py-2 pl-3 text-right tabular-nums">{count(a.tons)}</td>
                  <td className="py-2 pl-3 text-right tabular-nums">{percent(a.sharePct)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </Frame>
  );
}

type RouteLine = Result<'unmet_demand_signals'>['data']['largestFullRoutes'][number] | Result<'top_routes'>['data']['routes'][number];

function Routes({ routes, cargo = false }: { routes: readonly RouteLine[]; cargo?: boolean }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-line text-muted">
          <th scope="col" className="py-2 text-left font-normal">To</th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">Miles</th>
          <th scope="col" className="py-2 pl-3 text-right font-normal">{cargo ? 'Flights' : 'Passengers'}</th>
          {!cargo && <th scope="col" className="py-2 pl-3 text-right font-normal">Seats filled</th>}
        </tr>
      </thead>
      <tbody>
        {routes.map((r) => (
          <tr key={r.destination} className="border-b border-line last:border-0">
            <th scope="row" className="py-2 text-left font-normal"><strong>{r.destination}</strong> {r.city}</th>
            <td className="py-2 pl-3 text-right tabular-nums">{count(r.distanceMiles)}</td>
            <td className="py-2 pl-3 text-right tabular-nums">{count(cargo ? r.flights : r.passengers)}</td>
            {!cargo && <td className="py-2 pl-3 text-right tabular-nums">{percent(r.loadFactorPct)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function LimitSummary({ limit, meaning, confidence }: { limit: Limit; meaning: string; confidence: string }) {
  return (
    <div className="rounded-xl bg-sunken p-3">
      <p className="text-lg font-semibold"><LimitTag limit={limit} /></p>
      <p>{meaning}</p>
      <p className="mt-1 text-sm text-muted">Confidence in this limit: {confidence}</p>
    </div>
  );
}

function Gates({ gates: g }: { gates: Result<'airport_details'>['data']['gates'] }) {
  if (!g) return <p className="mt-3 text-sm text-muted">Gates: no count available for this airport.</p>;
  const cell = 'py-2 pl-3 text-right tabular-nums';
  const published = g.publishedCounts;
  const busiest = g.busiestTimeOfTypicalDay;
  const rows = [
    { label: 'Departing passengers per gate, per year', own: count(g.perGate.departingPassengersPerYear), middle: g.middleAirportOfSameSize && count(g.middleAirportOfSameSize.departingPassengersPerYear) },
    { label: 'Departures per gate, per day', own: g.perGate.departuresPerDay, middle: g.middleAirportOfSameSize?.departuresPerDay },
  ];
  return (
    <div className="mt-4 text-sm">
      <h3 className="font-medium">Gate use: about {count(g.approximateCount)} gates</h3>
      <table className="w-full">
        <thead>
          <tr className="border-b border-line text-muted">
            <td />
            <th scope="col" className="py-2 pl-3 text-right font-normal">Here</th>
            {g.middleAirportOfSameSize && <th scope="col" className="py-2 pl-3 text-right font-normal">Middle airport of this size</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-line last:border-0">
              <th scope="row" className="py-2 text-left font-normal text-muted">{r.label}</th>
              <td className={cell}>{r.own}</td>
              {g.middleAirportOfSameSize && <td className={cell}>{r.middle}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-1">{g.levelMeaning}</p>
      {busiest && (
        <p className="mt-1">
          At the busiest time of a typical day, {count(busiest.aircraftParked)} aircraft are parked at once. That equals {busiest.shareOfGatesPct}% of the gates.
          Only reported domestic flights are counted, and this does not change the confidence.
        </p>
      )}
      <p className="mt-1 text-muted">
        Count: {published && (
          <>
            <a href={published.url} target="_blank" rel="noopener noreferrer" className="underline">published source</a>
            {published.lowest !== published.highest && ` (${published.lowest} to ${published.highest})`} and{' '}
          </>
        )}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">© OpenStreetMap contributors</a>.
      </p>
    </div>
  );
}

const dollars = (millions: number | null) => (millions === null ? NA : `$${millions.toFixed(1)} million`);

function Grants({ grants }: { grants: Result<'airport_details'>['data']['terminalGrants'] }) {
  return (
    <details className="mt-3 text-sm">
      <summary className="cursor-pointer font-medium">Terminal projects with an FAA grant: {grants.count}, {dollars(grants.totalUsdMillions)} since 2022</summary>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {grants.projects.map((g) => <li key={`${g.year} ${g.project}`}><strong>{g.year}, {dollars(g.usdMillions)}:</strong> {g.project}</li>)}
      </ul>
    </details>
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
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-2xl font-semibold">{value}</dd>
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
