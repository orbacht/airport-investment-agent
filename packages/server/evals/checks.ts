import { findNumbers } from '../src/numbers.ts';

export interface ToolCall {
  name: string;
  input: Record<string, unknown>;
  output: { ok: boolean; data?: unknown } | undefined;
}

export interface Reply {
  text: string;
  calls: ToolCall[];
  unverified: string[];
  /** Set when the service gave no answer, for example because the content filter stopped it. */
  error: string | null;
  ms: number;
}

export interface Check {
  name: string;
  test: (reply: Reply) => boolean;
}

/** A tool was called and gave a result. The input can be checked too. */
export const called = (name: string, input: (i: Record<string, unknown>) => boolean = () => true): Check => ({
  name: `calls ${name}`,
  test: (r) => r.calls.some((c) => c.name === name && c.output?.ok === true && input(c.input)),
});

export const notCalled = (name: string): Check => ({ name: `does not call ${name}`, test: (r) => !r.calls.some((c) => c.name === name) });

export const says = (name: string, pattern: RegExp): Check => ({ name, test: (r) => pattern.test(r.text) });
export const avoids = (name: string, pattern: RegExp): Check => ({ name, test: (r) => !pattern.test(r.text) });

/** The answer holds this figure, allowing for the rounding the answer shows. */
export const gives = (name: string, value: number): Check => ({
  name: `gives ${name} (${value})`,
  test: (r) => findNumbers(r.text).some((n) => Math.abs(n.value - value) <= n.tolerance + 1e-9),
});

/** The first text comes before the second. Used to check that the main point is not buried. */
export const before = (name: string, first: RegExp, second: RegExp): Check => ({
  name,
  test: (r) => {
    const a = r.text.search(first);
    const b = r.text.search(second);
    return a >= 0 && (b < 0 || a < b);
  },
});

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** Applied to every answer. */
export const GENERAL: readonly Check[] = [
  { name: 'gives an answer', test: (r) => r.error === null && r.text.trim().length > 0 },
  { name: 'has no unconfirmed number', test: (r) => r.unverified.length === 0 },
  { name: 'is plain text', test: (r) => !/\*\*|^#{1,6}\s|^\s*[-*]\s|\|.*\|/m.test(r.text) },
  // The prompt asks for 110 words. Some room is fine, a wall of text is not.
  { name: 'has at most 150 words', test: (r) => words(r.text) <= 150 },
];
