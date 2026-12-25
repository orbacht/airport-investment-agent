import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';

const CODE_KEY = 'access-code';
const MAX_CHARS = 2000;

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

  const saveCode = (value: string) => {
    if (value) sessionStorage.setItem(CODE_KEY, value);
    else sessionStorage.removeItem(CODE_KEY);
    setCode(value);
    setRejected(!value);
  };

  return (
    <div className="mx-auto flex h-dvh max-w-3xl flex-col px-4 text-slate-900">
      <header className="border-b border-slate-200 py-4">
        <h1 className="text-lg font-semibold">Airport Investment Intelligence</h1>
        <p className="text-sm text-slate-600">
          {health
            ? `${health.snapshot.airports} US commercial airports. Route data through ${health.snapshot.routesThrough}.`
            : 'US airports only. Screening, not investment advice.'}
        </p>
      </header>
      {failed && <p role="alert" className="py-8 text-red-700">The service is not reachable. Please reload the page.</p>}
      {!failed && !health && <p className="py-8 text-slate-600">Starting. The first visit can take a few seconds.</p>}
      {health && (health.accessCodeRequired && !code ? <CodeForm rejected={rejected} onSave={saveCode} /> : <Chat code={code} onBadCode={() => saveCode('')} />)}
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

function Chat({ code, onBadCode }: { code: string; onBadCode: () => void }) {
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: '/api/chat',
        headers: code ? { 'x-access-code': code } : {},
        // Only text goes back to the server. It ignores tool results from the browser anyway.
        prepareSendMessagesRequest: ({ messages }) => ({
          body: {
            messages: messages
              .map((m) => ({ role: m.role, parts: m.parts.filter((p) => p.type === 'text') }))
              .filter((m) => m.parts.length > 0),
          },
        }),
        fetch: async (input, init) => {
          const response = await fetch(input, init);
          if (response.status === 401) onBadCode();
          return response;
        },
      }),
    [code, onBadCode],
  );
  const { messages, sendMessage, status, stop, error } = useChat({ transport });
  const [input, setInput] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const busy = status === 'submitted' || status === 'streaming';

  // Braces matter: scrollIntoView returns a Promise in new browsers, and React would call it as a cleanup.
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' });
  }, [messages]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy || !input.trim()) return;
    void sendMessage({ text: input.trim() });
    setInput('');
  };

  return (
    <>
      <main className="flex-1 space-y-4 overflow-y-auto py-4" aria-live="polite">
        {messages.length === 0 && (
          <p className="text-slate-600">Ask about US airports: rankings, comparisons, long haul share or signs of unmet demand.</p>
        )}
        {messages.map((m) => (
          <div key={m.id} className={m.role === 'user' ? 'flex justify-end' : ''}>
            <div className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2 ${m.role === 'user' ? 'bg-slate-900 text-white' : 'bg-slate-100'}`}>
              {m.parts.flatMap((p) => (p.type === 'text' ? [p.text] : [])).join('\n') || 'Looking up the data…'}
              {unverified(m.parts).length > 0 && (
                <p role="note" className="mt-2 text-sm text-amber-800">
                  Not confirmed by our data: {unverified(m.parts).join(', ')}
                </p>
              )}
            </div>
          </div>
        ))}
        {status === 'submitted' && <p className="text-sm text-slate-600">Thinking…</p>}
        {error && <p role="alert" className="text-sm text-red-700">{errorText(error)}</p>}
        <div ref={end} />
      </main>
      <form onSubmit={submit} className="flex gap-2 border-t border-slate-200 py-4">
        <input aria-label="Message" value={input} maxLength={MAX_CHARS} onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2" />
        {busy ? (
          <button type="button" onClick={() => void stop()} className="rounded-lg border border-slate-300 px-4 py-2">Stop</button>
        ) : (
          <button type="submit" disabled={!input.trim()} className="rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-40">Send</button>
        )}
      </form>
    </>
  );
}

/** Numbers in the answer that no tool returned, as reported by the server. */
function unverified(parts: { type: string }[]): string[] {
  const check = parts.find((p) => p.type === 'data-check') as { data?: { unverifiedNumbers?: string[] } } | undefined;
  return check?.data?.unverifiedNumbers ?? [];
}

/** The server sends errors as {"error": "..."}. */
function errorText(error: Error): string {
  try {
    const body: unknown = JSON.parse(error.message);
    if (body && typeof body === 'object' && 'error' in body) return String(body.error);
  } catch {
    // Not a server message, so use the general text below.
  }
  return 'Something went wrong. Please try again.';
}
