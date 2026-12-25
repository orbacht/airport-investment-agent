/** Prints rankings for review: npm run score:report */
import path from 'node:path';
import { DuckDBInstance } from '@duckdb/node-api';
import { diagnose } from './diagnose.ts';
import { loadMetrics } from './metrics.ts';
import { type RankedAirport, rankAirports, rankStability, scoreComponents } from './score.ts';

const file = path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb');
const db = await (await DuckDBInstance.create(file, { access_mode: 'READ_ONLY' })).connect();
const components = scoreComponents(await loadMetrics(db));
db.closeSync();

const ranked = rankAirports(components);
const stability = new Map(rankStability(components).map((s) => [s.code, s]));
const fixed = (n: number | null) => (n === null ? null : Number(n.toFixed(0)));
const row = (a: RankedAirport) => {
  const d = diagnose(a.metrics);
  const s = stability.get(a.metrics.code);
  return {
    rank: a.rank,
    'rank range': `${s?.bestRank}-${s?.worstRank}`,
    code: a.metrics.code,
    score: a.score,
    'if missing': a.scoreRange && a.scoreRange.low !== a.scoreRange.high ? `${a.scoreRange.low}-${a.scoreRange.high}` : '',
    growth: fixed(a.components.growth),
    load: fixed(a.components.loadFactor),
    congestion: fixed(a.components.congestion),
    scale: fixed(a.components.scale),
    confidence: a.confidence,
    bottleneck: `${d.bottleneck} (${d.confidence})`,
  };
};
const show = (title: string, rows: RankedAirport[]) => {
  console.log(`\n${title}`);
  console.table(rows.map(row));
};

const NEW_ENGLAND = new Set(['CT', 'MA', 'ME', 'NH', 'RI', 'VT']);
show('Top 25', ranked.slice(0, 25));
show('Top 15 with a likely terminal limit', ranked.filter((a) => diagnose(a.metrics).bottleneck === 'terminal').slice(0, 15));
show('New England', ranked.filter((a) => NEW_ENGLAND.has(a.metrics.state ?? '')));
show('Example questions', ranked.filter((a) => ['LAX', 'SNA', 'SFO', 'ANC'].includes(a.metrics.code)));
const counts: Record<string, number> = {};
for (const a of ranked) {
  const { bottleneck } = diagnose(a.metrics);
  counts[bottleneck] = (counts[bottleneck] ?? 0) + 1;
}
console.log('\nBottlenecks:', counts, '\nScored:', ranked.length, 'of', components.length);
console.log('Not scored:', components.filter((c) => !ranked.some((r) => r.metrics.code === c.metrics.code)).map((c) => c.metrics.code));
