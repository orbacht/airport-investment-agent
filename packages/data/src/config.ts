import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..', '..', '..');

export const paths = {
  root,
  raw: path.join(root, 'data', 'raw'),
  tmp: path.join(root, 'data', 'tmp'),
  reference: path.resolve(import.meta.dirname, '..', 'reference'),
  snapshot: path.join(root, 'data', 'snapshot.duckdb'),
};

/**
 * The snapshot period is pinned so that every rebuild covers the same months.
 * 2020 and 2021 are left out on purpose because of COVID.
 */
export const T100_YEARS = [2019, 2022, 2023, 2024, 2025, 2026] as const;
/** The last month in the BTS airport summary API. The T-100 file has one more month, which is left out. */
export const T100_LAST = { year: 2026, month: 8 } as const;
export const ONTIME_LAST = { year: 2026, month: 10 } as const;

export interface YearMonth {
  year: number;
  month: number;
}

/** Every month from the chosen years, up to and including `last`. */
export function monthsUpTo(last: YearMonth): YearMonth[] {
  return T100_YEARS.flatMap((year) =>
    Array.from({ length: 12 }, (_, i) => ({ year, month: i + 1 })),
  ).filter((m) => m.year < last.year || (m.year === last.year && m.month <= last.month));
}
