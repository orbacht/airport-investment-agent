export interface BtsAirport {
  id: number;
  code: string;
  state: string;
}

export interface FaaCandidate {
  lid: string;
  iata: string | null;
  state: string;
}

export interface CodeMatch {
  id: number;
  lid: string;
  method: 'iata' | 'faa_code' | 'manual';
}

/**
 * Links BTS airports to FAA location identifiers. BTS mostly uses IATA codes, which can
 * equal the FAA code of an unrelated airport, so every match must also agree on state.
 * An FAA airport is linked once: a BTS code identical to the FAA code wins.
 * `rejected` holds "id:lid" pairs that failed the distance check.
 */
export function matchAirports(
  bts: BtsAirport[],
  faa: FaaCandidate[],
  manual: ReadonlyMap<number, string>,
  rejected: ReadonlySet<string> = new Set(),
): CodeMatch[] {
  const byIata = new Map<string, string>();
  const byLid = new Map<string, string>();
  for (const f of faa) {
    if (f.iata) byIata.set(`${f.state}:${f.iata}`, f.lid);
    byLid.set(`${f.state}:${f.lid}`, f.lid);
  }
  const taken = new Map<string, CodeMatch>();
  const claim = (match: CodeMatch) => {
    if (!taken.has(match.lid) && !rejected.has(`${match.id}:${match.lid}`)) taken.set(match.lid, match);
  };
  const done = () => new Set([...taken.values()].map((m) => m.id));

  for (const [id, lid] of manual) if (bts.some((b) => b.id === id)) claim({ id, lid, method: 'manual' });
  const key = (b: BtsAirport) => `${b.state}:${b.code}`;

  // Both routes agree, or only the FAA code exists.
  let matched = done();
  for (const b of bts) {
    const lid = byLid.get(key(b));
    const viaIata = byIata.get(key(b));
    if (!matched.has(b.id) && lid && (viaIata === lid || viaIata === undefined)) {
      claim({ id: b.id, lid, method: viaIata === lid ? 'iata' : 'faa_code' });
    }
  }
  matched = done();
  for (const b of bts) {
    const lid = byIata.get(key(b));
    if (!matched.has(b.id) && lid) claim({ id: b.id, lid, method: 'iata' });
  }
  // The IATA target already belongs to another airport, so fall back to the FAA code.
  matched = done();
  for (const b of bts) {
    const lid = byLid.get(key(b));
    if (!matched.has(b.id) && lid) claim({ id: b.id, lid, method: 'faa_code' });
  }
  return [...taken.values()].sort((a, b) => a.id - b.id);
}
