/**
 * Checks that every number in an answer came from a tool result or from the user.
 *
 * It finds invented numbers. It does not prove that a number is attached to the right airport, and
 * it does not read numbers written as words.
 */
const SCALE: Record<string, number> = { thousand: 1e3, k: 1e3, million: 1e6, m: 1e6, billion: 1e9 };
const NUMBER = /(?<![\w.])(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(?:[\s-]?(thousand|million|billion|k|m)\b)?/gi;

interface Found {
  text: string;
  value: number;
  /** Half of the last digit shown: 26.5 million may stand for 26.45 to 26.55 million. */
  tolerance: number;
}

/** Returns the numbers in the answer that no source contains. */
export function unverifiedNumbers(answer: string, toolResults: readonly unknown[], userText: string): string[] {
  const known = new Set<number>();
  for (const result of toolResults) collect(result, known);
  for (const n of findNumbers(userText)) known.add(n.value);
  const values = [...known];
  const missing = findNumbers(answer).filter((n) => !values.some((v) => Math.abs(Math.abs(v) - n.value) <= n.tolerance + 1e-9 * n.value));
  return [...new Set(missing.map((n) => n.text))];
}

export function findNumbers(text: string): Found[] {
  // Not figures: names with digits, list numbering, and counts of what was just listed ("all 4").
  const clean = text
    .replace(/\bT-100\b/g, ' ')
    .replace(/^\s*\d{1,2}[.)]\s/gm, ' ')
    .replace(/\b(all|these|those|both|top|first|other)\s+([2-9]|10)\b(?![.,]?\d|\s*(%|percent|thousand|million|billion))/gi, ' ');
  return [...clean.matchAll(NUMBER)].map(([raw, whole = '', decimals = '', unit = '']) => {
    const scale = SCALE[unit.toLowerCase()] ?? 1;
    const digits = Math.max(0, decimals.length - 1);
    const value = Number(whole.replaceAll(',', '') + decimals) * scale;
    const zeros = scale === 1 && !decimals && value >= 1000 ? (/0*$/.exec(whole.replaceAll(',', ''))?.[0].length ?? 0) : 0;
    return {
      text: raw.trim(),
      value,
      // 40,000 may stand for 40,454, but never for something more than 2.5% away.
      tolerance: zeros > 0 ? Math.min(0.5 * 10 ** zeros, 0.025 * value) : (0.5 * scale) / 10 ** digits,
    };
  });
}

function collect(value: unknown, known: Set<number>): void {
  if (typeof value === 'number') known.add(value);
  else if (typeof value === 'string') {
    if (!value.startsWith('http')) for (const n of findNumbers(value)) known.add(n.value);
  } else if (Array.isArray(value)) {
    known.add(value.length);
    for (const v of value) collect(v, known);
  } else if (value && typeof value === 'object') {
    for (const [key, v] of Object.entries(value)) {
      collect(v, known);
      // usdMillions: 6 may be written as "$6 million".
      if (typeof v === 'number' && key.endsWith('Millions')) known.add(v * 1e6);
    }
  }
}
