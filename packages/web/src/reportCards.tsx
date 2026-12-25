import { type FormEvent, useEffect, useState } from 'react';
import type { Result } from './results.ts';
import { BUTTON, number, PRIMARY } from './shared.tsx';

/** What a card can do besides showing data. */
export interface CardActions {
  code: string;
  busy: boolean;
  onAsk: (text: string) => void;
}

/** The message that asks for the file. It names everything, because only text goes back to the server. */
export const reportRequest = (airports: string, labels: readonly string[]) =>
  `Create the Excel report for ${airports}. Include: ${labels.join(', ')}.`;

const FRAME = 'rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5';
const FIRST_CHOICE: readonly string[] = ['ranking', 'growth_limit', 'traffic'];

export function ReportOptions({ result, actions }: { result: Result<'report_options'>; actions: CardActions }) {
  const { airportsText, airports, options, separateSheetsUpToAirports } = result.data;
  const [chosen, setChosen] = useState<readonly string[]>(FIRST_CHOICE);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    actions.onAsk(reportRequest(airportsText, options.filter((o) => chosen.includes(o.id)).map((o) => o.label)));
  };
  return (
    <form onSubmit={submit} className={FRAME}>
      <fieldset>
        <legend className="font-semibold">Choose the data for your Excel report</legend>
        <p className="mb-3 text-sm text-muted">
          {number.format(airports)} {airports === 1 ? 'airport' : 'airports'}: {airportsText}. To change the airports, write it in the chat.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {options.map((o) => (
            <label key={o.id} className={`flex gap-3 rounded-xl border p-3 text-sm ${chosen.includes(o.id) ? 'border-accent bg-accent-soft' : 'border-line'} ${o.available ? 'cursor-pointer hover:border-accent' : 'opacity-50'}`}>
              <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-accent" checked={chosen.includes(o.id)} disabled={!o.available}
                onChange={(e) => setChosen(e.target.checked ? [...chosen, o.id] : chosen.filter((c) => c !== o.id))} />
              <span><span className="block font-medium">{o.label}</span><span className="text-muted">{o.detail}</span></span>
            </label>
          ))}
        </div>
      </fieldset>
      {options.some((o) => !o.available) && (
        <p className="mt-3 text-sm text-muted">Separate sheets are available for up to {separateSheetsUpToAirports} airports.</p>
      )}
      <button type="submit" disabled={actions.busy || chosen.length === 0} className={`${PRIMARY} mt-4`}>Create Excel file</button>
    </form>
  );
}

const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });

export function ReportReady({ result, actions }: { result: Result<'create_excel_report'>; actions: CardActions }) {
  const r = result.data;
  const expires = Date.parse(r.expiresAt);
  const [gone, setGone] = useState(() => Date.now() >= expires);
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle');

  useEffect(() => {
    const timer = setTimeout(() => setGone(true), Math.max(0, expires - Date.now()));
    return () => clearTimeout(timer);
  }, [expires]);

  const download = async () => {
    setState('loading');
    try {
      // A plain link cannot send the access code, so the page fetches the file first.
      const response = await fetch(`/api/reports/${r.id}`, { headers: actions.code ? { 'x-access-code': actions.code } : {} });
      if (response.status === 404) setGone(true);
      if (!response.ok) throw new Error(String(response.status));
      const url = URL.createObjectURL(await response.blob());
      const link = Object.assign(document.createElement('a'), { href: url, download: r.name });
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setState('idle');
    } catch {
      setState('failed');
    }
  };

  return (
    <section aria-label="Excel report" className={FRAME}>
      <div className="flex flex-wrap items-center gap-4">
        <svg aria-hidden="true" viewBox="0 0 40 40" className="size-11 shrink-0">
          <rect width="40" height="40" rx="9" fill="#157347" />
          <path d="M11 12h18v16H11zM11 17.3h18M11 22.6h18M17 12v16" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        <div className="min-w-0 flex-1 basis-48">
          <h2 className="break-all font-semibold">{r.name}</h2>
          <p className="text-sm text-muted">
            {number.format(r.airports)} {r.airports === 1 ? 'airport' : 'airports'}, {number.format(r.kilobytes)} KB.{' '}
            {gone ? 'This file has expired.' : `Available until ${time.format(expires)}.`}
          </p>
        </div>
        {gone ? (
          <button type="button" disabled={actions.busy} onClick={() => actions.onAsk(reportRequest(r.airportsText, r.included))} className={BUTTON}>Create it again</button>
        ) : (
          <button type="button" disabled={state === 'loading'} onClick={() => void download()} className={PRIMARY}>{state === 'loading' ? 'Downloading…' : 'Download'}</button>
        )}
      </div>
      {state === 'failed' && !gone && <p role="alert" className="mt-3 text-sm text-danger">The download did not work. Please try again.</p>}
      <p className="mt-3 border-t border-line pt-3 text-sm text-muted">
        Sheets: {r.sheets.join(', ')}.
        {r.airportsWithoutScore > 0 && ` ${r.airportsWithoutScore} without a score, because too much data is missing. Listed last.`}
      </p>
    </section>
  );
}
