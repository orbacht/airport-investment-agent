import { type Bottleneck, LIMIT_INFO } from '@airport-agent/scoring';

/** The colors are set in styles.css, with other values for dark mode. */
export const limitColor = (limit: Bottleneck) => `var(--limit-${limit})`;

export const number = new Intl.NumberFormat('en-US');
export const oneDecimal = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
export const NA = 'Not available';
export const count = (n: number | null) => (n === null ? NA : number.format(n));
export const percent = (n: number | null) => (n === null ? NA : `${oneDecimal.format(n)}%`);

export const BUTTON =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-3 text-sm font-medium hover:bg-hover disabled:opacity-40';
export const PRIMARY =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-on-accent hover:brightness-110 disabled:opacity-40';
export const FIELD = 'min-h-11 w-full min-w-0 rounded-lg border border-line-strong bg-surface px-3 text-base';

export function LimitTag({ limit }: { limit: Bottleneck }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-ink">
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: limitColor(limit) }} />
      {LIMIT_INFO[limit].label}
    </span>
  );
}

/** A bar on a fixed scale from 0 to 100. */
export function Bar({ value, color = 'var(--limit-terminal)' }: { value: number; color?: string }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-sunken">
      <div className="h-full rounded-r-full" style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: color }} />
    </div>
  );
}
