import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Cards } from './cards.tsx';
import { Panel } from './panel/Panel.tsx';
import { type AgentMessage, cardsOf, followUps, textOf, unverifiedOf } from './results.ts';
import { canListen, canSpeak, spokenParts, useDictation, useSpeaker } from './voice.ts';

const MAX_CHARS = 2000;

/** Leaves room under the newest question, so it can scroll to the top of the chat. */
const FILL = 'min-h-[calc(100cqh-6rem)]';

const STARTERS = [
  'Which airports in New England are strong candidates for terminal expansion?',
  'Compare LA and Santa Ana airport congestion levels.',
  'What is the percentage of long haul flights out of Anchorage airport?',
  'What is the unmet flight demand in SFO airport and why?',
];

export function Chat({ code, onBadCode }: { code: string; onBadCode: () => void }) {
  const transport = useMemo(
    () =>
      new DefaultChatTransport<AgentMessage>({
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
  const { messages, sendMessage, status, stop, error } = useChat<AgentMessage>({ transport });
  const [input, setInput] = useState('');
  const [panelOpen, setPanelOpen] = useState(false);
  const lastQuestion = useRef<HTMLDivElement>(null);
  const busy = status === 'submitted' || status === 'streaming';
  const dictation = useDictation(setInput, MAX_CHARS);
  const speaker = useSpeaker();

  // Keep the question at the top, so the answer is read from its start.
  // Braces matter: scrollIntoView returns a Promise in new browsers, and React would call it as a cleanup.
  const questions = messages.filter((m) => m.role === 'user').length;
  useEffect(() => {
    if (questions > 0) lastQuestion.current?.scrollIntoView({ block: 'start' });
  }, [questions]);

  const ask = (text: string) => {
    if (busy) return;
    dictation.cancel();
    speaker.stop();
    void sendMessage({ text });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy || !input.trim()) return;
    ask(input.trim());
    setInput('');
  };

  return (
    <div className="flex min-h-0 flex-1 gap-6">
    <div className="flex min-w-0 flex-1 flex-col">
      <main className="-mr-3 flex-1 [container-type:size] space-y-4 overflow-y-auto py-4 pr-3">
        {messages.length === 0 && (
          <section aria-label="Example questions" className="space-y-3">
            <p className="text-slate-600">
              Find US airports where more capacity would add the most flights and passengers, and see what limits each one.
            </p>
            <Choices options={STARTERS} onChoose={ask} />
          </section>
        )}
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={m.id} ref={lastQuestion} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl bg-slate-900 px-4 py-2 text-white">{textOf(m)}</p>
            </div>
          ) : (
            <Answer key={m.id} message={m} streaming={busy && i === messages.length - 1} latest={i === messages.length - 1} onAsk={ask}
              speaking={speaker.speaking === m.id} onSpeak={(parts) => speaker.speak(m.id, parts)} onSilence={speaker.stop} />
          ),
        )}
        {messages.at(-1)?.role === 'user' && (
          <div className={error ? '' : FILL}>
            {busy && <p role="status" className="text-sm text-slate-600">Thinking…</p>}
          </div>
        )}
        {error && <p role="alert" className="text-sm text-red-700">{errorText(error)}</p>}
      </main>
      <div className="border-t border-slate-200 pt-3 lg:hidden">
        <button type="button" onClick={() => setPanelOpen(true)} className="min-h-11 w-full rounded-lg border border-slate-300 px-3 text-sm font-medium">
          Open ranking, map and what-if
        </button>
      </div>
      {speaker.failed && (
        <p role="alert" className="pt-2 text-sm text-red-700">This browser could not read the answer aloud.</p>
      )}
      {(dictation.listening || dictation.error) && (
        <p role={dictation.error ? 'alert' : 'status'} className={`pt-2 text-sm ${dictation.error ? 'text-red-700' : 'text-slate-600'}`}>
          {dictation.error ?? 'Listening. Check the text before you send it. Your browser may use an online service to recognize speech.'}
        </p>
      )}
      <form onSubmit={submit} className="flex gap-2 py-3 lg:border-t lg:border-slate-200 lg:py-4">
        <input aria-label="Message" value={input} maxLength={MAX_CHARS} onChange={(e) => {
          // Typing takes over, so late speech results cannot overwrite it.
          dictation.cancel();
          setInput(e.target.value);
        }}
          placeholder="Type a message" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2" />
        {canListen && !busy && (
          <button type="button" aria-label={dictation.listening ? 'Stop listening' : 'Speak your question'} aria-pressed={dictation.listening}
            title={dictation.listening ? 'Stop listening' : 'Speak your question'}
            onClick={() => {
              if (dictation.listening) return dictation.finish();
              speaker.stop();
              dictation.start(input);
            }}
            className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg border ${dictation.listening ? 'border-red-700 bg-red-700 text-white' : 'border-slate-300 hover:bg-slate-100'}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </button>
        )}
        {busy ? (
          <button type="button" onClick={() => void stop()} className="rounded-lg border border-slate-300 px-4 py-2">Stop</button>
        ) : (
          <button type="submit" disabled={!input.trim()} className="rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-40">Send</button>
        )}
      </form>
    </div>
      <Panel code={code} onBadCode={onBadCode} busy={busy} open={panelOpen} onClose={() => setPanelOpen(false)}
        onAsk={(text) => {
          setPanelOpen(false);
          ask(text);
        }} />
    </div>
  );
}

function Answer(props: { message: AgentMessage; streaming: boolean; latest: boolean; onAsk: (text: string) => void;
  speaking: boolean; onSpeak: (parts: string[]) => void; onSilence: () => void }) {
  const { message, streaming, latest, onAsk, speaking, onSpeak, onSilence } = props;
  const text = textOf(message);
  const cards = cardsOf(message);
  const unverified = unverifiedOf(message);
  return (
    <article className={`space-y-3 ${latest ? FILL : ''}`}>
      {text ? (
        <p className="max-w-prose whitespace-pre-wrap break-words">{text}</p>
      ) : (
        streaming && <p role="status" className="text-sm text-slate-600">Looking up the data…</p>
      )}
      {unverified.length > 0 && (
        <p role="note" className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
          Not confirmed by our data: {unverified.join(', ')}
        </p>
      )}
      {canSpeak && text && !streaming && (
        <button type="button" onClick={() => (speaking ? onSilence() : onSpeak(spokenParts(text, unverified)))}
          className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm hover:bg-slate-100">
          {speaking ? 'Stop reading' : 'Read aloud'}
        </button>
      )}
      {/* Cards wait for the text, so the verdict comes first. */}
      {(text || !streaming) && <Cards cards={cards} />}
      {latest && !streaming && <Choices options={followUps(cards)} onChoose={onAsk} />}
    </article>
  );
}

function Choices({ options, onChoose }: { options: string[]; onChoose: (text: string) => void }) {
  if (options.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {options.map((o) => (
        <li key={o}>
          <button type="button" onClick={() => onChoose(o)}
            className="min-h-11 rounded-xl border border-slate-300 px-3 py-2 text-left text-sm hover:bg-slate-100">
            {o}
          </button>
        </li>
      ))}
    </ul>
  );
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
