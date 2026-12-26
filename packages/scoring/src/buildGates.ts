/**
 * Counts the gates of each scored airport from OpenStreetMap and writes gates.json.
 *
 * Usage: node packages/scoring/src/buildGates.ts <answer of the map service, as JSON>
 *
 * Send this query to https://overpass-api.de/api/interpreter to get the file:
 *   [out:json][timeout:170];
 *   area["ISO3166-1"="US"][admin_level=2]->.us;
 *   nwr["aeroway"="gate"](area.us);
 *   out tags center;
 *
 * Run it again after a new snapshot, because the middle values depend on the passenger figures.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { DuckDBInstance } from '@duckdb/node-api';
import { bestCount, PUBLISHED_GATES } from './gates.ts';
import { loadMetrics } from './metrics.ts';

export interface MapGate {
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags: Record<string, string>;
}

/** A gate belongs to the nearest scored airport within this distance. */
const MAX_MILES = 4;

/** Counts gate numbers, not map points: B12A and B12B are two doors of gate B12. Points without a number are left out. */
export function countGates(gates: readonly MapGate[]): number {
  const numbers = gates.flatMap((g) => (g.tags.ref ?? g.tags.name ?? '').split(/[;,]/)).map((r) => r.trim().toUpperCase().replace(/^GATE\s*/, ''));
  return new Set(numbers.filter(Boolean).map((r) => /^([A-Z]*\d+)[A-Z]$/.exec(r)?.[1] ?? r)).size;
}

export function median(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const half = sorted.length / 2;
  return sorted.length % 2 ? sorted[Math.floor(half)]! : (sorted[half - 1]! + sorted[half]!) / 2;
}

function miles(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const rad = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lon - a.lon) * rad) / 2) ** 2;
  return 2 * 3959 * Math.asin(Math.sqrt(h));
}

if (process.argv[1] && import.meta.filename === path.resolve(process.argv[1])) {
  const file = process.argv[2];
  if (!file) throw new Error('Name the file with the answer of the map service.');
  const answer = JSON.parse(readFileSync(file, 'utf8')) as { osm3s: { timestamp_osm_base: string }; elements: MapGate[] };
  const snapshot = path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb');
  const db = await (await DuckDBInstance.create(snapshot, { access_mode: 'READ_ONLY' })).connect();
  const metrics = await loadMetrics(db);
  const places = (await db.runAndReadAll('SELECT code, lat, lon FROM airports WHERE tier IN (1, 2) AND lat IS NOT NULL')).getRowObjects() as unknown as { code: string; lat: number; lon: number }[];
  db.closeSync();

  const found = new Map<string, MapGate[]>();
  for (const g of answer.elements) {
    const at = g.center ?? { lat: g.lat!, lon: g.lon! };
    let best: string | null = null;
    let distance = MAX_MILES;
    for (const p of places) {
      const d = miles(at, p);
      if (d < distance) [best, distance] = [p.code, d];
    }
    if (best) found.set(best, [...(found.get(best) ?? []), g]);
  }
  const mapped = Object.fromEntries(
    [...found].map(([code, gates]) => [code, countGates(gates)] as const).filter(([, n]) => n > 0).sort(([a], [b]) => (a < b ? -1 : 1)),
  );

  const middle = Object.fromEntries(
    ['large', 'medium', 'small'].map((size) => {
      const group = metrics.filter((m) => m.hubSize === size && mapped[m.code] && m.passengers !== null && m.passengerDepartures !== null);
      const gates = (code: string) => bestCount(mapped[code]!, PUBLISHED_GATES[code]);
      return [
        size,
        {
          passengersPerGate: Math.round(median(group.map((m) => m.passengers! / gates(m.code)))),
          departuresPerGatePerDay: Number(median(group.map((m) => m.passengerDepartures! / 365 / gates(m.code))).toFixed(2)),
        },
      ];
    }),
  );

  const target = path.join(import.meta.dirname, 'gates.json');
  const info = { source: 'https://www.openstreetmap.org/copyright', license: 'ODbL 1.0, © OpenStreetMap contributors', mapDate: answer.osm3s.timestamp_osm_base.slice(0, 10) };
  writeFileSync(target, `${JSON.stringify({ ...info, middle, mapped }, null, 2)}\n`);
  console.log(`${Object.keys(mapped).length} airports with gates`, middle);
}
