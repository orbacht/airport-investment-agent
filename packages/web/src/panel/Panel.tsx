import { DEFAULT_WEIGHTS, diagnose, type Weights } from '@airport-agent/scoring';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { LimitTag } from '../shared.tsx';
import type { Filters, PanelAirport, PanelData } from './model.ts';
import { Ranking } from './Ranking.tsx';
import { WhatIf } from './WhatIf.tsx';

// The map library is large, so it loads only when the map is opened.
const AirportMap = lazy(() => import('./AirportMap.tsx'));

const TABS = [
  { id: 'ranking', label: 'Ranking' },
  { id: 'map', label: 'Map' },
  { id: 'whatif', label: 'What-if' },
] as const;
type Tab = (typeof TABS)[number]['id'];

interface Props {
  code: string;
  onBadCode: () => void;
  busy: boolean;
  /** Used below the desktop width only, where the panel covers the chat. */
  open: boolean;
  onClose: () => void;
  onAsk: (text: string) => void;
}

export function Panel({ code, onBadCode, busy, open, onClose, onAsk }: Props) {
  const [data, setData] = useState<PanelData>();
  const [failed, setFailed] = useState(false);
  const [tab, setTab] = useState<Tab>('ranking');
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const [filters, setFilters] = useState<Filters>({ area: 'all', minPassengers: 0 });
  const [selected, setSelected] = useState<PanelAirport>();
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const stop = new AbortController();
    fetch('/api/airports', { headers: code ? { 'x-access-code': code } : {}, signal: stop.signal })
      .then((r) => {
        if (r.status === 401) onBadCode();
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<PanelData>;
      })
      .then(setData, () => {
        if (!stop.signal.aborted) setFailed(true);
      });
    return () => stop.abort();
  }, [code, onBadCode]);

  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const select = (airportCode: string) => setSelected(data?.airports.find((a) => a.metrics.code === airportCode));

  return (
    <aside aria-label="Ranking, map and what-if"
      className={`${open ? 'fixed inset-0 z-10 flex px-4' : 'hidden'} flex-col bg-white lg:static lg:flex lg:w-[27rem] lg:shrink-0 lg:border-l lg:border-slate-200 lg:px-0 lg:pl-6`}>
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 py-2">
        <div className="flex gap-1">
          {TABS.map((t) => (
            <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)}
              className={`min-h-11 rounded-lg px-3 text-sm font-medium ${tab === t.id ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'}`}>
              {t.label}
            </button>
          ))}
        </div>
        <button ref={close} type="button" onClick={onClose} className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm lg:hidden">Close</button>
      </div>
      <div className="-mr-3 min-h-0 flex-1 overflow-y-auto py-4 pr-3">
        {failed && <p role="alert" className="text-sm text-red-700">The airport list did not load. Please reload the page.</p>}
        {!failed && !data && <p className="text-sm text-slate-600">Loading airports…</p>}
        {data && tab === 'ranking' && (
          <Ranking airports={data.airports} weights={weights} onWeights={setWeights} filters={filters} onFilters={setFilters}
            selected={selected} onSelect={select} busy={busy} onAsk={onAsk} />
        )}
        {data && tab === 'map' && (
          <Suspense fallback={<p className="text-sm text-slate-600">Loading the map…</p>}>
            <AirportMap data={data} selected={selected} onSelect={select} />
          </Suspense>
        )}
        {data && tab === 'whatif' && <WhatIf airports={data.airports} selected={selected} onSelect={select} />}
      </div>
      {selected && (
        <Selected airport={selected} busy={busy} onAsk={onAsk} onWhatIf={tab === 'whatif' ? undefined : () => setTab('whatif')} />
      )}
    </aside>
  );
}

function Selected(props: { airport: PanelAirport; busy: boolean; onAsk: (text: string) => void; onWhatIf: (() => void) | undefined }) {
  const { airport: { metrics }, busy, onAsk, onWhatIf } = props;
  const button = 'min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-medium hover:bg-slate-100 disabled:opacity-40';
  return (
    <section aria-label="Selected airport" className="space-y-2 border-t border-slate-200 py-3">
      <p className="text-sm"><strong>{metrics.code}</strong> {metrics.name}</p>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <LimitTag limit={diagnose(metrics).bottleneck} />
        <span className="ml-auto flex gap-2">
          {onWhatIf && <button type="button" onClick={onWhatIf} className={button}>What-if</button>}
          <button type="button" disabled={busy} onClick={() => onAsk(`What limits growth at ${metrics.code}, and would a new terminal help?`)} className={button}>
            Ask in chat
          </button>
        </span>
      </div>
    </section>
  );
}
