import {
  applyWeights, COMPONENTS, CONFIDENCE_INFO, DEFAULT_WEIGHTS, diagnose, LIMIT_INFO, NOT_COVERED, PART_INFO, rankAirports, rankStability, READING_STEPS,
} from '@airport-agent/scoring';
import type { Bottleneck, Confidence } from '@airport-agent/scoring';
import { createContext, useEffect, useMemo, useRef } from 'react';
import type { PanelData } from './panel/model.ts';
import { Bar, BUTTON, LimitTag, number } from './shared.tsx';

/** Opens the guide from anywhere on the page. */
export const GuideContext = createContext<() => void>(() => {});

const HEADING = 'text-base font-semibold';

/** Explains how to read the results, with the top airport as an example worked out by the scoring code. */
export function Guide({ open, onClose, data }: { open: boolean; onClose: () => void; data: PanelData | undefined }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="guide-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto max-h-[90dvh] w-[min(46rem,calc(100vw-1.5rem))] rounded-2xl border border-line bg-surface text-ink shadow-2xl backdrop:bg-black/50">
      <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-line bg-surface px-5 py-3">
        <h2 id="guide-title" className="text-lg font-semibold">How to read the results</h2>
        <button type="button" onClick={onClose} className={BUTTON}>Close</button>
      </div>
      {open && (
        <div className="space-y-7 p-5">
          <ol className="grid gap-3 sm:grid-cols-2">
            {READING_STEPS.map((s, i) => (
              <li key={s.title} className="rounded-xl bg-sunken p-4">
                <h3 className="font-semibold"><span className="text-accent">{i + 1}.</span> {s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <section className="space-y-3">
            <h3 className={HEADING}>What goes into the score</h3>
            <Parts />
          </section>
          {data && <Example data={data} />}
          <section className="space-y-3">
            <h3 className={HEADING}>What each limit means for a project</h3>
            <dl className="divide-y divide-line text-sm">
              {(Object.keys(LIMIT_INFO) as Bottleneck[]).map((l) => (
                <div key={l} className="grid gap-x-4 py-2 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-medium"><LimitTag limit={l} /></dt>
                  <dd className="text-muted">{LIMIT_INFO[l].advice}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="space-y-3">
            <h3 className={HEADING}>Data confidence</h3>
            <dl className="divide-y divide-line text-sm">
              {(Object.keys(CONFIDENCE_INFO) as Confidence[]).map((c) => (
                <div key={c} className="grid gap-x-4 py-2 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-medium first-letter:uppercase">{c}</dt>
                  <dd className="text-muted">{CONFIDENCE_INFO[c]}</dd>
                </div>
              ))}
            </dl>
          </section>
          <p className="rounded-xl bg-warn-soft p-4 text-sm text-warn">{NOT_COVERED}</p>
        </div>
      )}
    </dialog>
  );
}

/** The four score parts with their default weights. */
export function Parts() {
  return (
    <dl className="divide-y divide-line text-sm">
      {COMPONENTS.map((c) => (
        <div key={c} className="grid grid-cols-[1fr_auto] gap-x-4 py-2 sm:grid-cols-[11rem_1fr_auto]">
          <dt className="font-medium">{PART_INFO[c].label}</dt>
          <dd className="row-start-2 text-muted sm:row-start-auto">{PART_INFO[c].question} {PART_INFO[c].measure}</dd>
          <dd className="tabular-nums">Weight {DEFAULT_WEIGHTS[c]}</dd>
        </div>
      ))}
    </dl>
  );
}

function Example({ data }: { data: PanelData }) {
  const example = useMemo(() => {
    const top = rankAirports(data.airports)[0];
    if (!top) return null;
    // Weights of missing parts are shared out among the others, as in the score itself.
    const known = COMPONENTS.filter((c) => top.components[c] !== null).reduce((sum, c) => sum + DEFAULT_WEIGHTS[c], 0);
    return {
      airport: applyWeights(top),
      parts: COMPONENTS.flatMap((c) => {
        const value = top.components[c];
        return value === null ? [] : [{ c, value, points: (value * DEFAULT_WEIGHTS[c]) / known }];
      }),
      limit: diagnose(top.metrics),
      range: rankStability(data.airports).find((s) => s.code === top.metrics.code),
    };
  }, [data]);
  if (!example?.range) return null;
  const { airport, parts, limit, range } = example;
  const { code, name } = airport.metrics;
  return (
    <section className="space-y-3">
      <h3 className={HEADING}>Example: {name} ({code})</h3>
      <div className="rounded-xl border border-line p-4">
        <table className="w-full text-sm">
          <thead className="text-left text-muted">
            <tr>
              <th scope="col" className="pb-2 font-normal">Part</th>
              <th scope="col" className="pb-2 font-normal">Position, 0 to 100</th>
              <th scope="col" className="pb-2 pl-3 text-right font-normal">Weight</th>
              <th scope="col" className="pb-2 pl-3 text-right font-normal">Points</th>
            </tr>
          </thead>
          <tbody>
            {parts.map(({ c, value, points }) => (
              <tr key={c} className="border-t border-line">
                <th scope="row" className="py-2 pr-3 text-left font-normal">{PART_INFO[c].label}</th>
                <td className="w-1/2 py-2">
                  <span className="grid grid-cols-[1fr_2.5rem] items-center gap-2"><Bar value={value} /><span className="text-right tabular-nums">{value.toFixed(1)}</span></span>
                </td>
                <td className="py-2 pl-3 text-right tabular-nums">{DEFAULT_WEIGHTS[c]}%</td>
                <td className="py-2 pl-3 text-right tabular-nums">{points.toFixed(1)}</td>
              </tr>
            ))}
            <tr className="border-t border-line-strong font-semibold">
              <th scope="row" colSpan={3} className="py-2 text-left">Opportunity score</th>
              <td className="py-2 pl-3 text-right tabular-nums">{airport.score?.toFixed(1)}</td>
            </tr>
          </tbody>
        </table>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          <li><strong>Rank:</strong> {range.rank} of {number.format(data.airports.length)}. It stays between {range.bestRank} and {range.worstRank} when the weights change.</li>
          <li><strong>Limit:</strong> {LIMIT_INFO[limit.bottleneck].label}, with {limit.confidence} confidence. {LIMIT_INFO[limit.bottleneck].advice}</li>
          <li><strong>Data confidence:</strong> {airport.confidence}. {CONFIDENCE_INFO[airport.confidence]}</li>
        </ul>
        <p className="mt-3 text-sm text-muted">Points are the position multiplied by the weight. They are rounded, so they may not add up exactly.</p>
      </div>
    </section>
  );
}
