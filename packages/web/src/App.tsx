import { type FormEvent, useCallback, useEffect, useState } from 'react';
import { Chat } from './Chat.tsx';
import { Guide, GuideContext } from './Guide.tsx';
import { usePanelData } from './panel/usePanelData.ts';
import { FIELD, PRIMARY } from './shared.tsx';
import { ThemeContext, useTheme } from './theme.ts';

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

  const { theme, toggle } = useTheme();
  const [guide, setGuide] = useState(false);
  const openGuide = useCallback(() => setGuide(true), []);
  const closeGuide = useCallback(() => setGuide(false), []);
  const ready = health !== undefined && (!health.accessCodeRequired || code !== '');
  const panel = usePanelData(ready, code, badCode);

  return (
    <ThemeContext value={theme}>
      <GuideContext value={openGuide}>
        <div className="flex h-dvh flex-col bg-canvas text-ink">
          <header className="bg-header text-white">
            <div className="mx-auto flex max-w-[92rem] items-center gap-3 px-4 py-3 lg:px-6">
              <Logo />
              <div className="min-w-0 flex-1">
                <h1 className="font-semibold leading-tight sm:text-lg">Airport Investment Intelligence</h1>
                <p className="hidden text-sm text-white/75 sm:block">
                  {health
                    ? `${health.snapshot.airports} US commercial airports, data through ${monthName(health.snapshot.routesThrough)}`
                    : 'US commercial airports'}
                </p>
              </div>
              <button type="button" onClick={openGuide} className={HEADER_BUTTON}>
                <span className="sm:hidden">Guide</span>
                <span className="hidden sm:inline">How to read the results</span>
              </button>
              <button type="button" onClick={toggle} className={HEADER_BUTTON} aria-label={theme === 'dark' ? 'Use light mode' : 'Use dark mode'} title={theme === 'dark' ? 'Use light mode' : 'Use dark mode'}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {theme === 'dark' ? (
                    <><circle cx="12" cy="12" r="4" /><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" /></>
                  ) : (
                    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
                  )}
                </svg>
              </button>
            </div>
            <div className="centerline" aria-hidden="true" />
          </header>
          <div className="mx-auto flex min-h-0 w-full max-w-[92rem] flex-1 flex-col px-4 lg:px-6">
            {failed && <p role="alert" className="py-8 text-danger">The service is not reachable. Please reload the page.</p>}
            {!failed && !health && <p className="py-8 text-muted">Starting. The first visit can take a few seconds.</p>}
            {health && (ready ? <Chat code={code} onBadCode={badCode} panel={panel} /> : <CodeForm rejected={rejected} onSave={saveCode} />)}
          </div>
          <Guide open={guide} onClose={closeGuide} data={panel.data} />
        </div>
      </GuideContext>
    </ThemeContext>
  );
}

const HEADER_BUTTON = 'inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-white/30 px-3 text-sm font-medium hover:bg-white/10 focus-visible:outline-white';

/** "2026-09" becomes "September 2026". */
function monthName(value: string): string {
  const date = new Date(`${value}-01T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** A runway seen from the approach. */
function Logo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="size-10 shrink-0">
      <rect width="40" height="40" rx="9" fill="#fff" fillOpacity="0.12" />
      <path d="M16.5 8h7L31 33H9z" fill="#fff" />
      <path d="M20 11v4M20 18.5v4.5M20 27v5" stroke="#0c1f3f" strokeWidth="2.2" />
    </svg>
  );
}

function CodeForm({ rejected, onSave }: { rejected: boolean; onSave: (code: string) => void }) {
  const [value, setValue] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSave(value.trim());
  };
  return (
    <form onSubmit={submit} className="my-auto w-full max-w-md space-y-4 self-center rounded-2xl border border-line bg-surface p-6 shadow-sm">
      <div>
        <label htmlFor="code" className="text-xl font-semibold">Enter your access code</label>
        <p className="mt-1 text-sm text-muted">You need the code to use the chat, the ranking and the map.</p>
      </div>
      <div className="flex gap-2">
        <input id="code" type="password" autoComplete="off" value={value} onChange={(e) => setValue(e.target.value)}
          className={FIELD} />
        <button type="submit" className={PRIMARY}>Continue</button>
      </div>
      {rejected && <p role="alert" className="text-sm text-danger">That code is not correct. Please try again.</p>}
    </form>
  );
}
