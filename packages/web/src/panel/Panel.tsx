import { DEFAULT_WEIGHTS, diagnose, type Weights } from '@airport-agent/scoring';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BUTTON, LimitTag } from '../shared.tsx';
import type { Filters, PanelAirport } from './model.ts';
import { Ranking } from './Ranking.tsx';
import type { PanelState } from './usePanelData.ts';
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
  state: PanelState;
  busy: boolean;
  /** Used below the desktop width only, where the panel covers the chat. */
  open: boolean;
  onClose: () => void;
  onAsk: (text: string) => void;
}

export function Panel({ state: { data, failed }, busy, open, onClose, onAsk }: Props) {
  const [tab, setTab] = useState<Tab>('ranking');
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const [filters, setFilters] = useState<Filters>({ area: 'all', minPassengers: 0 });
  const [selected, setSelected] = useState<PanelAirport>();
  const close = useRef<HTMLButtonElement>(null);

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
      className={`${open ? 'fixed inset-0 z-10 flex' : 'hidden'} flex-col bg-surface px-4 lg:static lg:my-4 lg:flex lg:w-[28rem] lg:shrink-0 lg:rounded-2xl lg:border lg:border-line lg:shadow-sm`}>
      <div className="flex items-center justify-between gap-2 border-b border-line py-3">
        <div className="flex flex-1 gap-1 rounded-xl bg-sunken p-1">
          {TABS.map((t) => (
            <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)}
              className={`min-h-10 flex-1 rounded-lg px-3 text-sm font-medium ${tab === t.id ? 'bg-surface text-accent shadow-sm' : 'text-muted hover:text-ink'}`}>
              {t.label}
            </button>
          ))}
        </div>
        <button ref={close} type="button" onClick={onClose} className={`${BUTTON} lg:hidden`}>Close</button>
      </div>
      <div className="-mr-3 min-h-0 flex-1 overflow-y-auto py-4 pr-3">
        {failed && <p role="alert" className="text-sm text-danger">The airport list did not load. Please reload the page.</p>}
        {!failed && !data && <p className="text-sm text-muted">Loading airports…</p>}
        {data && tab === 'ranking' && (
          <Ranking airports={data.airports} weights={weights} onWeights={setWeights} filters={filters} onFilters={setFilters}
            selected={selected} onSelect={select} busy={busy} onAsk={onAsk} />
        )}
        {data && tab === 'map' && (
          <Suspense fallback={<p className="text-sm text-muted">Loading the map…</p>}>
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
  return (
    <section aria-label="Selected airport" className="space-y-2 border-t border-line py-3">
      <p className="text-sm"><strong>{metrics.code}</strong> {metrics.name}</p>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <LimitTag limit={diagnose(metrics).bottleneck} />
        <span className="ml-auto flex gap-2">
          {onWhatIf && <button type="button" onClick={onWhatIf} className={BUTTON}>What-if</button>}
          <button type="button" disabled={busy} onClick={() => onAsk(`What limits growth at ${metrics.code}, and would a new terminal help?`)} className={BUTTON}>
            Ask in chat
          </button>
        </span>
      </div>
    </section>
  );
}
