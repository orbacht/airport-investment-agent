import { stat } from 'node:fs/promises';
import { DuckDBInstance } from '@duckdb/node-api';
import { REPORTS, type Row, runChecks } from './checks.ts';
import { paths } from './config.ts';
import { rows } from './db.ts';

const MAX_MB = 50;

const db = await (await DuckDBInstance.create(paths.snapshot, { access_mode: 'READ_ONLY' })).connect();
const results = await runChecks(db);

for (const r of results) {
  const label = r.count === 0 ? 'PASS' : r.level === 'error' ? 'FAIL' : 'WARN';
  console.log(`${label}  ${r.name}${r.count ? `: ${r.count}` : ''}`);
  for (const row of r.sample) console.log(`        ${format(row)}`);
}

const size = (await stat(paths.snapshot)).size / 1e6;
const tooBig = size >= MAX_MB;
console.log(`${tooBig ? 'FAIL' : 'PASS'}  Snapshot is under ${MAX_MB} MB: ${size.toFixed(1)} MB`);

for (const report of REPORTS) {
  console.log(`\n${report.title}`);
  console.table(await rows<Row>(db, report.sql));
}
db.closeSync();

const failed = results.filter((r) => r.level === 'error' && r.count > 0).length + Number(tooBig);
const warned = results.filter((r) => r.level === 'warn' && r.count > 0).length;
console.log(`\n${results.length + 1} checks: ${failed} failed, ${warned} with rows to review`);
process.exitCode = failed ? 1 : 0;

function format(row: Row): string {
  return Object.entries(row).map(([k, v]) => `${k}=${v ?? 'NULL'}`).join('  ');
}
