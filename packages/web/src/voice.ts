import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Voice through the browser's own Web Speech API, so it needs no key, server code or dependency.
 * The types cover only what is used here: browsers still differ in name and support.
 */
interface Recognition {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: Results }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
export type Results = ArrayLike<ArrayLike<{ transcript: string }>>;

const LANGUAGE = 'en-US';

const browser = globalThis as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
const RecognitionClass = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;

export const canListen = RecognitionClass !== undefined;
export const canSpeak = 'speechSynthesis' in globalThis;

/** Adds what was heard so far to the text that was already typed. */
export function heard(typed: string, results: Results, maxChars: number): string {
  const speech = Array.from(results, (r) => r[0]?.transcript.trim() ?? '');
  return [typed.trim(), ...speech].filter(Boolean).join(' ').slice(0, maxChars);
}

/** Splits an answer into short parts, because some browsers cut off long speech. A warning about numbers comes first. */
export function spokenParts(text: string, unverified: readonly string[]): string[] {
  const warning = unverified.length > 0 ? [`Warning. Not confirmed by our data: ${unverified.join(', ')}.`] : [];
  return [...warning, ...text.split(/\n+|(?<=[a-z0-9%)][.!?])\s+(?=[A-Z])/).map((p) => p.trim()).filter(Boolean)];
}

export function listenError(code: string): string | null {
  switch (code) {
    case 'aborted':
      return null;
    case 'no-speech':
      return 'No speech was heard. Please try again.';
    case 'not-allowed':
      return 'The microphone is blocked. Allow it in your browser settings, or type your question.';
    case 'audio-capture':
      return 'No microphone was found. Please type your question.';
    default:
      return 'Voice input is not working in this browser. Please type your question.';
  }
}

/** Turns speech into text in the message box. It never sends the message, so the user can correct names first. */
export function useDictation(onText: (text: string) => void, maxChars: number) {
  const active = useRef<Recognition | null>(null);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Ends at once and ignores anything still being recognized. */
  const cancel = useCallback(() => {
    const recognition = active.current;
    active.current = null;
    setListening(false);
    recognition?.abort();
  }, []);
  useEffect(() => cancel, [cancel]);

  const start = (typed: string) => {
    if (!RecognitionClass || active.current) return;
    const recognition = new RecognitionClass();
    const current = () => active.current === recognition;
    recognition.lang = LANGUAGE;
    recognition.interimResults = true;
    recognition.onresult = (e) => {
      if (current()) onText(heard(typed, e.results, maxChars));
    };
    recognition.onerror = (e) => {
      if (current()) setError(listenError(e.error));
    };
    recognition.onend = () => {
      if (!current()) return;
      active.current = null;
      setListening(false);
    };
    active.current = recognition;
    setError(null);
    setListening(true);
    try {
      recognition.start();
    } catch {
      cancel();
      setError(listenError('start-failed'));
    }
  };
  /** Ends listening but keeps the last words. */
  const finish = () => active.current?.stop();

  return { listening, error, start, finish, cancel };
}

/** Reads one answer aloud at a time. `speaking` is the id of that answer. */
export function useSpeaker() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const run = useRef(0);

  const stop = useCallback(() => {
    run.current++;
    setSpeaking(null);
    setFailed(false);
    if (canSpeak) speechSynthesis.cancel();
  }, []);
  useEffect(() => stop, [stop]);

  const speak = (id: string, parts: readonly string[]) => {
    stop();
    if (parts.length === 0) return;
    const mine = run.current;
    let started = false;
    const done = (ok: boolean) => {
      // Stopping also raises events, but then this run is no longer current.
      if (run.current !== mine) return;
      setSpeaking(null);
      if (!ok) setFailed(true);
    };
    setSpeaking(id);
    parts.forEach((part, i) => {
      const utterance = new SpeechSynthesisUtterance(part);
      utterance.lang = LANGUAGE;
      utterance.onstart = () => {
        started = true;
      };
      utterance.onerror = () => done(false);
      // Some browsers end without an error when they cannot play sound, so check that speech ever started.
      if (i === parts.length - 1) utterance.onend = () => done(started);
      speechSynthesis.speak(utterance);
    });
  };

  return { speaking, failed, speak, stop };
}
