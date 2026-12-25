import { simulate } from '@airport-agent/scoring';
import { type FormEvent, useState } from 'react';
import { number, oneDecimal } from '../shared.tsx';
import { type Fields, findAirport, label, type PanelAirport, points, startingFields, verdictText } from './model.ts';

const INPUTS: { key: keyof Fields; label: string; min: number; max: number }[] = [
  { key: 'dailyDepartures', label: 'Extra departures a day', min: 0, max: 300 },
  { key: 'seatsPerFlight', label: 'Seats per flight', min: 1, max: 500 },
  { key: 'loadFactorPct', label: 'Seats filled, %', min: 1, max: 100 },
];

const FIELD = 'min-h-11 w-full min-w-0 rounded-lg border border-slate-300 px-3 text-base';

export function WhatIf(props: { airports: readonly PanelAirport[]; selected: PanelAirport | undefined; onSelect: (code: string) => void }) {
  const { airports, selected, onSelect } = props;
  const [text, setText] = useState(selected ? label(selected) : '');
  const [missing, setMissing] = useState(false);

  const find = (e?: FormEvent) => {
    e?.preventDefault();
    if (!text.trim() || (selected && text === label(selected))) return;
    const found = findAirport(airports, text);
    setMissing(!found);
    if (!found) return;
    setText(label(found));
    onSelect(found.metrics.code);
  };

  return (
    <div className="space-y-4 text-sm">
      <p className="text-slate-600">If an airport gained flights, how many passengers would that add, and would they fit?</p>
      <form onSubmit={find}>
        <label htmlFor="airport">Airport code or city</label>
        <div className="mt-1 flex gap-2">
          <input id="airport" list="airports" value={text} autoComplete="off" placeholder="For example BOS" className={`${FIELD} flex-1`}
            onBlur={() => find()}
            onChange={(e) => {
              const value = e.target.value;
              setText(value);
              setMissing(false);
              // A full label means that the user picked from the list. Anything shorter waits for Enter or Show.
              const picked = airports.find((a) => label(a) === value);
              if (picked) onSelect(picked.metrics.code);
            }} />
          <button type="submit" className="min-h-11 rounded-lg border border-slate-300 px-4 font-medium hover:bg-slate-100">Show</button>
        </div>
        <datalist id="airports">{airports.map((a) => <option key={a.metrics.code} value={label(a)} />)}</datalist>
        {missing && <p role="alert" className="mt-1 text-red-700">No scored US airport matches this text.</p>}
      </form>
      {selected && <Assumed key={selected.metrics.code} airport={selected} />}
    </div>
  );
}

/** Remounted for each airport, so the fields start from that airport's averages. */
function Assumed({ airport }: { airport: PanelAirport }) {
  const [fields, setFields] = useState(() => {
    const start = startingFields(airport);
    return start && { dailyDepartures: String(start.dailyDepartures), seatsPerFlight: String(start.seatsPerFlight), loadFactorPct: String(start.loadFactorPct) };
  });
  if (!fields) return <p>We have no recent passenger flights for {airport.metrics.code}, so this cannot be calculated.</p>;
  return (
    <>
      <div className="grid grid-cols-3 items-end gap-3">
        {INPUTS.map((i) => (
          <label key={i.key}>
            {i.label}
            <input type="number" inputMode="numeric" min={i.min} max={i.max} value={fields[i.key]}
              onChange={(e) => setFields({ ...fields, [i.key]: e.target.value })} className={`${FIELD} mt-1`} />
          </label>
        ))}
      </div>
      <Result airport={airport} fields={fields} />
    </>
  );
}

function Result({ airport, fields }: { airport: PanelAirport; fields: Record<keyof Fields, string> }) {
  const bad = INPUTS.find((i) => fields[i.key].trim() === '' || !(Number(fields[i.key]) >= i.min && Number(fields[i.key]) <= i.max));
  if (bad) return <p role="alert">{bad.label}: enter a number from {bad.min} to {bad.max}.</p>;
  const s = simulate(airport.metrics, {
    dailyDepartures: Number(fields.dailyDepartures),
    seatsPerFlight: Number(fields.seatsPerFlight),
    loadFactorPct: Number(fields.loadFactorPct),
  });
  const verdict = verdictText(s);
  return (
    <div aria-live="polite" className="space-y-3">
      <div>
        <p className="text-2xl font-semibold">+{number.format(Math.round(s.addedPassengers))}</p>
        <p className="text-slate-600">
          departing passengers a year{s.addedPassengersPct !== null && `, ${oneDecimal.format(s.addedPassengersPct)}% more than now`}
        </p>
      </div>
      <div className="rounded-xl bg-slate-50 p-3">
        <p className="text-base font-semibold">{verdict.title}</p>
        <p>{verdict.text}</p>
      </div>
      <ul className="space-y-1">
        {s.runwayUse && (
          <li>
            Poor-weather runway use: {points(s.runwayUse.nowPct, s.runwayUse.thenPct)}.
            {s.runwayUse.roomForDepartures > 0 && ` Room for about ${number.format(s.runwayUse.roomForDepartures)} more departures a day before it counts as tight.`}
          </li>
        )}
        {s.limitUse && <li>Yearly passenger limit used: {points(s.limitUse.nowPct, s.limitUse.thenPct)}.</li>}
        {s.diagnosis.limit && (
          <li>{s.diagnosis.limit.summary}{' '}
            <a href={s.diagnosis.limit.url} target="_blank" rel="noopener noreferrer" className="underline">Official source</a>
          </li>
        )}
        {s.diagnosis.bottleneck === 'demand' && <li>Demand is weak here now, so new flights may not fill.</li>}
      </ul>
      <details className="border-t border-slate-200 pt-1">
        <summary className="cursor-pointer py-2 font-medium">Assumptions</summary>
        <ul className="list-disc space-y-1 pl-5 text-slate-700">
          <li>This is arithmetic on your numbers, not a forecast. It assumes that airlines would add these flights.</li>
          <li>Seats and seats filled start from this airport’s average over the last 12 months of data. The number of extra flights is only an example.</li>
          <li>Each departure also adds an arrival. Runway use is an average over 16 hours and leaves out private and military flights, so real use is higher.</li>
          <li>Runway rates come from FAA capacity profiles{airport.metrics.capacityProfileYear && ` (${airport.metrics.capacityProfileYear} for this airport)`}. Yearly limits count arriving and departing passengers, so departing passengers are counted twice.</li>
          <li>No source has gate or terminal data, so this does not show whether the terminal has room.</li>
        </ul>
      </details>
    </div>
  );
}
