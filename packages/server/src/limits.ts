import { createHash, timingSafeEqual } from 'node:crypto';

/** Fixed-window counter kept in memory. The app runs as a single replica. */
export class RateLimiter {
  readonly #max: number;
  readonly #windowMs: number;
  readonly #hits = new Map<string, { count: number; resetAt: number }>();

  constructor(max: number, windowMs: number) {
    this.#max = max;
    this.#windowMs = windowMs;
  }

  allow(key: string, now = Date.now()): boolean {
    if (this.#hits.size > 10_000) {
      for (const [k, v] of this.#hits) if (v.resetAt <= now) this.#hits.delete(k);
    }
    const entry = this.#hits.get(key);
    if (!entry || entry.resetAt <= now) {
      this.#hits.set(key, { count: 1, resetAt: now + this.#windowMs });
      return true;
    }
    entry.count++;
    return entry.count <= this.#max;
  }
}

const digest = (value: string) => createHash('sha256').update(value).digest();

/** Compares in constant time, so response timing does not reveal the code. */
export function codeMatches(given: string | undefined, expected: string): boolean {
  return timingSafeEqual(digest(given ?? ''), digest(expected));
}
