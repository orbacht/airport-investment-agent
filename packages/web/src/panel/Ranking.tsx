import { COMPONENTS, DEFAULT_WEIGHTS, REGIONS, type Weights } from '@airport-agent/scoring';
import { use, useMemo } from 'react';
import { GuideContext } from '../Guide.tsx';
import { Bar, BUTTON, count, FIELD, LimitTag } from '../shared.tsx';
import { type Filters, hasWeight, isDefault, type PanelAirport, rankingQuestion, rankRows, reportQuestion, states, WEIGHT_LABELS } from './model.ts';

const LENGTH = 15;
const SIZES = [
  { value: 0, label: 'Any size' },
  { value: 100_000, label: '100,000 or more' },
  { value: 1_000_000, label: '1 million or more' },
  { value: 5_000_000, label: '5 million or more' },
];

export function Ranking(props: {
  airports: readonly PanelAirport[];
  weights: Weights;
  onWeights: (w: Weights) => void;
  filters: Filters;
  onFilters: (f: Filters) => void;
  selected: PanelAirport | undefined;
  onSelect: (code: string) => void;
  busy: boolean;
  onAsk: (text: string) => void;
}) {
  const { airports, weights, onWeights, filters, onFilters, selected, onSelect, busy, onAsk } = props;
  const { rows, unranked } = useMemo(() => rankRows(airports, weights, filters), [airports, weights, filters]);
  const stateList = useMemo(() => states(airports), [airports]);
  const openGuide = use(GuideContext);

  return (
    <div className="space-y-4">
      <fieldset className="space-y-2">
        <legend className="mb-1 text-sm font-semibold">What matters most?</legend>
        {COMPONENTS.map((c) => (
          <div key={c} className="grid grid-cols-[6rem_minmax(0,1fr)_2rem] items-center gap-2 text-sm">
            <label htmlFor={`weight-${c}`}>{WEIGHT_LABELS[c]}</label>
            <input id={`weight-${c}`} type="range" min={0} max={100} step={5} value={weights[c]}
              onChange={(e) => onWeights({ ...weights, [c]: Number(e.target.value) })} className="h-8 accent-accent" />
            <output htmlFor={`weight-${c}`} className="text-right tabular-nums">{weights[c]}</output>
          </div>
        ))}
        <p className="text-sm text-muted">
          Only the relative size matters.{' '}
          {!isDefault(weights) && <button type="button" onClick={() => onWeights(DEFAULT_WEIGHTS)} className="min-h-8 font-medium text-ink underline">Reset weights</button>}
        </p>
      </fieldset>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <label>
          Area
          <select value={filters.area} onChange={(e) => onFilters({ ...filters, area: e.target.value })} className={`${FIELD} mt-1 px-2`}>
            <option value="all">All US</option>
            {Object.keys(REGIONS).map((r) => <option key={r}>{r}</option>)}
            {stateList.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>
          Departing passengers
          <select value={filters.minPassengers} onChange={(e) => onFilters({ ...filters, minPassengers: Number(e.target.value) })} className={`${FIELD} mt-1 px-2`}>
            {SIZES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
      </div>
      {!hasWeight(weights) ? (
        <p role="status" className="text-sm">Set at least one weight above zero.</p>
      ) : (
        <>
          <p role="status" className="text-sm text-muted">
            {rows.length === 0 ? 'No airport matches.' : `Top ${Math.min(LENGTH, rows.length)} of ${rows.length} airports by opportunity score.`}
            {unranked > 0 && ` ${unranked} not ranked: these weights rest mostly on data that ${unranked === 1 ? 'it lacks' : 'they lack'}.`}
          </p>
          <button type="button" onClick={openGuide} className="min-h-8 text-sm font-medium text-accent underline underline-offset-2">How to read this ranking</button>
          <ol className="divide-y divide-line">
            {rows.slice(0, LENGTH).map(({ airport: a, position, moved, limit }) => (
              <li key={a.metrics.code}>
                <button type="button" aria-pressed={selected?.metrics.code === a.metrics.code} onClick={() => onSelect(a.metrics.code)}
                  className="grid w-full grid-cols-[1.5rem_minmax(0,1fr)_auto] gap-x-2 rounded-lg px-1 py-2 text-left text-sm hover:bg-hover aria-pressed:bg-accent-soft">
                  <span className="font-medium text-muted tabular-nums">{position}</span>
                  <span className="min-w-0"><strong>{a.metrics.code}</strong> {a.metrics.city}, {a.metrics.state}</span>
                  <strong className="tabular-nums">{a.score.toFixed(1)}</strong>
                  <span className="col-span-2 col-start-2 my-1.5"><Bar value={a.score} /></span>
                  <span className="col-start-2 flex flex-wrap gap-x-3 text-muted">
                    <LimitTag limit={limit} />
                    <span>{count(a.metrics.passengers)} passengers</span>
                  </span>
                  {moved !== 0 && <span className="text-right text-muted">{moved > 0 ? `up ${moved}` : `down ${-moved}`}</span>}
                </button>
              </li>
            ))}
          </ol>
          {rows.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={busy} onClick={() => onAsk(rankingQuestion(weights, filters))} className={`${BUTTON} flex-1`}>
              Explain in chat
              </button>
              <button type="button" disabled={busy} onClick={() => onAsk(reportQuestion(weights, filters))} className={`${BUTTON} flex-1`}>Export to Excel</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
