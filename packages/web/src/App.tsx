import { type FormEvent, useCallback, useEffect, useState } from 'react';
import { Chat } from './Chat.tsx';

const CODE_KEY = 'access-code';

interface Health {
  accessCodeRequired: boolean;
  snapshot: { routesThrough: string; airports: number };
}

export function App() {
  const [health, setHealth] = useState<Health>();
  const [failed, setFailed] = useState(false);
  const [code, setCode] = useState(() => sessionStorage.getItem(CODE_KEY) ?? '');

  const [rejected, setRejected] = useState(false);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => (r.ok ? (r.json() as Promise<Health>) : Promise.reject(new Error(String(r.status)))))
      .then(setHealth, () => setFailed(true));
  }, []);

  const saveCode = useCallback((value: string) => {
    if (value) sessionStorage.setItem(CODE_KEY, value);
    else sessionStorage.removeItem(CODE_KEY);
    setCode(value);
    setRejected(!value);
  }, []);
  const badCode = useCallback(() => saveCode(''), [saveCode]);

  return (
    <div className="mx-auto flex h-dvh max-w-3xl flex-col px-4 lg:max-w-7xl text-slate-900">
      <header className="border-b border-slate-200 py-4">
        <h1 className="text-lg font-semibold">Airport Investment Intelligence</h1>
        <p className="text-sm text-slate-600">
          {health
            ? `${health.snapshot.airports} US commercial airports, data through ${health.snapshot.routesThrough}. Screening, not investment advice.`
            : 'US airports only. Screening, not investment advice.'}
        </p>
      </header>
      {failed && <p role="alert" className="py-8 text-red-700">The service is not reachable. Please reload the page.</p>}
      {!failed && !health && <p className="py-8 text-slate-600">Starting. The first visit can take a few seconds.</p>}
      {health && (health.accessCodeRequired && !code ? <CodeForm rejected={rejected} onSave={saveCode} /> : <Chat code={code} onBadCode={badCode} />)}
    </div>
  );
}

function CodeForm({ rejected, onSave }: { rejected: boolean; onSave: (code: string) => void }) {
  const [value, setValue] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSave(value.trim());
  };
  return (
    <form onSubmit={submit} className="my-auto flex flex-col gap-3 self-center">
      <label htmlFor="code" className="font-medium">Enter your access code</label>
      <div className="flex gap-2">
        <input id="code" type="password" autoComplete="off" value={value} onChange={(e) => setValue(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2" />
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-white">Continue</button>
      </div>
      {rejected && <p role="alert" className="text-sm text-red-700">That code is not correct. Please try again.</p>}
    </form>
  );
}
