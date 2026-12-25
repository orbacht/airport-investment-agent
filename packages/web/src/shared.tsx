import type { Bottleneck } from '@airport-agent/scoring';

/** The colors stay distinct for color-blind readers. A label or legend always goes with them. */
export const LIMITS: Record<Bottleneck, { label: string; color: string }> = {
  terminal: { label: 'Terminal (inferred)', color: '#257de0' },
  runway: { label: 'Runway or airspace', color: '#f47230' },
  regulation: { label: 'Regulation', color: '#00b894' },
  demand: { label: 'Weak demand', color: '#8a2f6b' },
  unclear: { label: 'No clear limit', color: '#8a94a3' },
};

export const number = new Intl.NumberFormat('en-US');
export const oneDecimal = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
export const NA = 'Not available';
export const count = (n: number | null) => (n === null ? NA : number.format(n));
export const percent = (n: number | null) => (n === null ? NA : `${oneDecimal.format(n)}%`);

export function LimitTag({ limit }: { limit: Bottleneck }) {
  const { label, color } = LIMITS[limit];
  return (
    <span className="inline-flex items-center gap-1.5 text-slate-900">
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

/** A bar on a fixed scale from 0 to 100. */
export function Bar({ value, color = '#257de0' }: { value: number; color?: string }) {
  return (
    <div className="h-2.5 rounded-r bg-slate-100">
      <div className="h-full rounded-r" style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: color }} />
    </div>
  );
}
