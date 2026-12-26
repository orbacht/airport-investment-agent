import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { type FormEvent, use, useEffect, useMemo, useRef, useState } from 'react';
import { Cards } from './cards.tsx';
import { GuideContext } from './Guide.tsx';
import { Panel } from './panel/Panel.tsx';
import type { PanelState } from './panel/usePanelData.ts';
import type { CardActions } from './reportCards.tsx';
import { type AgentMessage, cardsOf, followUps, historyOf, textOf, unverifiedOf } from './results.ts';
import { BUTTON, PRIMARY } from './shared.tsx';
import { canListen, canSpeak, spokenParts, useDictation, useSpeaker } from './voice.ts';

const MAX_CHARS = 2000;

/** Leaves room under the newest question, so it can scroll to the top of the chat. */
const FILL = 'min-h-[calc(100cqh-6rem)]';

const STARTERS = [
  { topic: 'Rank', question: 'Which airports in New England are strong candidates for terminal expansion?' },
  { topic: 'Compare', question: 'Compare LA and Santa Ana airport congestion levels.' },
  { topic: 'Routes', question: 'What is the percentage of long haul flights out of Anchorage airport?' },
  { topic: 'Demand', question: 'What is the unmet flight demand in SFO airport and why?' },
  { topic: 'Method', question: 'How does the ranking work, and how should I read it?' },
  { topic: 'Excel', question: 'Create an Excel report of the 25 highest-ranked airports.' },
];

export function Chat({ code, onBadCode, panel }: { code: string; onBadCode: () => void; panel: PanelState }) {
  const transport = useMemo(
    () =>
      new DefaultChatTransport<AgentMessage>({
        api: '/api/chat',
        headers: code ? { 'x-access-code': code } : {},
        // Only text goes back to the server. It ignores tool results from the browser anyway.
        prepareSendMessagesRequest: ({ messages }) => ({
          body: { messages: historyOf(messages) },
        }),
        fetch: async (input, init) => {
          const response = await fetch(input, init);
          if (response.status === 401) onBadCode();
          return response;
        },
      }),
    [code, onBadCode],
  );
  const { messages, sendMessage, setMessages, status, stop, error, clearError } = useChat<AgentMessage>({ transport });
  const [input, setInput] = useState('');
  /** The last message at the moment the user pressed Stop, for each time. */
  const [stopped, setStopped] = useState<readonly string[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const openGuide = use(GuideContext);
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
  const startOver = () => {
    speaker.stop();
    clearError();
    setMessages([]);
    setStopped([]);
  };
  const stopAnswer = () => {
    const last = messages.at(-1);
    if (last) setStopped((ids) => [...ids, last.id]);
    void stop();
  };
  const actions: CardActions = { code, busy, onAsk: ask };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy || !input.trim()) return;
    ask(input.trim());
    setInput('');
  };

  return (
    <div className="flex min-h-0 flex-1 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(22rem,3fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-6">
    <div className="flex min-w-0 flex-1 flex-col">
      <main className="-mr-3 flex-1 [container-type:size] space-y-4 overflow-y-auto py-5 pr-3 max-lg:[&>*]:mx-auto max-lg:[&>*]:max-w-3xl">
        {messages.length === 0 && (
          <section aria-label="Example questions" className="space-y-6 py-4 lg:py-10">
            <div className="space-y-3">
              <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Where would airport renovation add the most capacity?</h2>
              <p className="max-w-prose text-muted">
                Ask about any US commercial airport. You get a score, what limits growth there, and how sure the data is.{' '}
                <button type="button" onClick={openGuide} className="font-medium text-accent underline underline-offset-2">How to read the results</button>
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {STARTERS.map((s) => (
                <li key={s.topic}>
                  <button type="button" onClick={() => ask(s.question)}
                    className="h-full w-full rounded-xl border border-line bg-surface p-4 text-left shadow-sm hover:border-accent">
                    <span className="block text-sm font-semibold text-accent">{s.topic}</span>
                    <span className="mt-1 block">{s.question}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={m.id} ref={lastQuestion} className="space-y-3">
              <div className="flex justify-end">
                <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-on-accent">{textOf(m)}</p>
              </div>
              {stopped.includes(m.id) && <Stopped />}
            </div>
          ) : (
            <Answer key={m.id} message={m} streaming={busy && i === messages.length - 1} latest={i === messages.length - 1} stopped={stopped.includes(m.id)} actions={actions}
              speaking={speaker.speaking === m.id} onSpeak={(parts) => speaker.speak(m.id, parts)} onSilence={speaker.stop} />
          ),
        )}
        {messages.at(-1)?.role === 'user' && (
          <div className={error ? '' : FILL}>
            {busy && <p role="status" className="text-sm text-muted">Thinking…</p>}
          </div>
        )}
        {error && <p role="alert" className="text-sm text-danger">{errorText(error)}</p>}
      </main>
      <div className={`mx-auto flex w-full max-w-3xl gap-2 border-t lg:max-w-none border-line pt-3 ${messages.length === 0 ? 'lg:hidden' : 'lg:border-0 lg:pt-0'}`}>
        {messages.length > 0 && <button type="button" disabled={busy} onClick={startOver} className={BUTTON}>New chat</button>}
        <button type="button" onClick={() => setPanelOpen(true)} className={`${BUTTON} flex-1 lg:hidden`}>
          Open ranking, map and what-if
        </button>
      </div>
      {speaker.failed && (
        <p role="alert" className="pt-2 text-sm text-danger">This browser could not read the answer aloud.</p>
      )}
      {(dictation.listening || dictation.error) && (
        <p role={dictation.error ? 'alert' : 'status'} className={`pt-2 text-sm ${dictation.error ? 'text-danger' : 'text-muted'}`}>
          {dictation.error ?? 'Listening. Check the text before you send it. Your browser may use an online service to recognize speech.'}
        </p>
      )}
      <form onSubmit={submit} className="mx-auto my-3 flex w-full max-w-3xl gap-2 rounded-2xl lg:max-w-none border border-line-strong bg-surface p-2 shadow-sm focus-within:border-accent lg:my-4">
        <input aria-label="Message" value={input} maxLength={MAX_CHARS} onChange={(e) => {
          // Typing takes over, so late speech results cannot overwrite it.
          dictation.cancel();
          setInput(e.target.value);
        }}
          placeholder="Ask about US airports" className="min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-muted" />
        {canListen && !busy && (
          <button type="button" aria-label={dictation.listening ? 'Stop listening' : 'Speak your question'} aria-pressed={dictation.listening}
            title={dictation.listening ? 'Stop listening' : 'Speak your question'}
            onClick={() => {
              if (dictation.listening) return dictation.finish();
              speaker.stop();
              dictation.start(input);
            }}
            className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg border ${dictation.listening ? 'border-danger bg-danger text-surface' : 'border-line-strong hover:bg-hover'}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </button>
        )}
        {busy ? (
          <button type="button" onClick={stopAnswer} className={BUTTON}>Stop</button>
        ) : (
          <button type="submit" disabled={!input.trim()} className={PRIMARY}>Send</button>
        )}
      </form>
    </div>
      <Panel state={panel} busy={busy} open={panelOpen} onClose={() => setPanelOpen(false)}
        onAsk={(text) => {
          setPanelOpen(false);
          ask(text);
        }} />
    </div>
  );
}

function Answer(props: { message: AgentMessage; streaming: boolean; latest: boolean; stopped: boolean; actions: CardActions;
  speaking: boolean; onSpeak: (parts: string[]) => void; onSilence: () => void }) {
  const { message, streaming, latest, stopped, actions, speaking, onSpeak, onSilence } = props;
  const text = textOf(message);
  const cards = cardsOf(message);
  const unverified = unverifiedOf(message);
  return (
    <article className={`space-y-3 ${latest ? FILL : ''}`}>
      {text ? (
        <p className="max-w-prose whitespace-pre-wrap break-words leading-relaxed">{text}</p>
      ) : (
        streaming && <p role="status" className="text-sm text-muted">Looking up the data…</p>
      )}
      {stopped && <Stopped />}
      {unverified.length > 0 && (
        <p role="note" className="rounded-lg bg-warn-soft px-3 py-2 text-sm text-warn">
          Not confirmed by our data: {unverified.join(', ')}
        </p>
      )}
      {canSpeak && text && !streaming && (
        <button type="button" onClick={() => (speaking ? onSilence() : onSpeak(spokenParts(text, unverified)))}
          className={BUTTON}>
          {speaking ? 'Stop reading' : 'Read aloud'}
        </button>
      )}
      {/* Cards wait for the text, so the verdict comes first. */}
      {(text || !streaming) && <Cards cards={cards} actions={actions} />}
      {latest && !streaming && <Choices options={followUps(cards)} onChoose={actions.onAsk} />}
    </article>
  );
}

const Stopped = () => <p role="status" className="text-sm text-muted">You stopped this answer.</p>;

function Choices({ options, onChoose }: { options: string[]; onChoose: (text: string) => void }) {
  if (options.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {options.map((o) => (
        <li key={o}>
          <button type="button" onClick={() => onChoose(o)}
            className="min-h-11 rounded-full border border-line-strong bg-surface px-4 py-2 text-left text-sm hover:border-accent hover:text-accent">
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
