import type { Airport } from './airports.ts';
import rows from './terminalGrants.json' with { type: 'json' };

export interface TerminalGrant {
  year: number;
  amountUsd: number;
  /** The project in the words of the FAA. */
  project: string;
}

/**
 * Grants of the FAA Airport Terminal Program, by airport, newest first. The lists use FAA codes, and some of these
 * belong to another airport in the BTS data, so the state must match too. Grants at airfields we do not know are left out.
 */
export function grantsByAirport(airports: Iterable<Airport>, byCode: (code: string) => Airport | undefined): Map<string, TerminalGrant[]> {
  const byFaaCode = new Map([...airports].flatMap((a) => (a.faaCode ? [[`${a.faaCode}/${a.state}`, a] as const] : [])));
  const found = new Map<string, TerminalGrant[]>();
  for (const row of rows) {
    const other = byCode(row.faaCode);
    const airport = byFaaCode.get(`${row.faaCode}/${row.state}`) ?? (other?.state === row.state ? other : undefined);
    if (!airport) continue;
    const list = found.get(airport.code) ?? [];
    list.push({ year: row.year, amountUsd: row.amount, project: row.description });
    found.set(airport.code, list);
  }
  for (const list of found.values()) list.sort((a, b) => b.year - a.year || b.amountUsd - a.amountUsd);
  return found;
}
