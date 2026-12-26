/**
 * Turns the FAA lists of Airport Terminal Program grants into packages/server/src/terminalGrants.json.
 * The lists are PDFs, so convert each one first: pdftotext -raw -enc UTF-8 -nopgbrk fy2026.pdf r2026.txt
 * Usage: node packages/data/src/terminalGrants.ts <folder with r2022.txt to r2026.txt>
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export interface GrantRow {
  year: number;
  state: string;
  /** FAA location identifier as printed in the list. */
  faaCode: string;
  amount: number;
  description: string;
}

const NOISE = /^(Page \d+ of \d+|FY\d{4} Airport Terminal Program Selections|(January|February|March|April|May|June|July|August|September|October|November|December) \d+, \d{4}|State.*|City|\(Associated\)|Airport.*LocID.*|Selection|Awarded|Amount|Selection Amount|Awarded Amount)$/;
const STATE = /^[A-Z]{2}(?=\s|$)/;

/** Each row of a list ends with its amount. Throws when a row cannot be read, so that none is lost silently. */
export function parseGrants(text: string, year: number): GrantRow[] {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !NOISE.test(l));
  const rows: GrantRow[] = [];
  let row: string[] = [];
  for (const line of lines) {
    const amount = /^(.*?)\s*\$([\d,]+)$/.exec(line);
    if (!amount) {
      row.push(line);
      continue;
    }
    if (amount[1]) row.push(amount[1]);
    rows.push(readRow(row, Number(amount[2]!.replaceAll(',', '')), year));
    row = [];
  }
  if (row.some((l) => !/^Total/i.test(l))) throw new Error(`${year}: text after the last amount: ${row.join(' ').slice(0, 200)}`);
  return rows;
}

function readRow(lines: string[], amount: number, year: number): GrantRow {
  // One row names the airport "SLO County Airport", where SLO is not the code.
  const text = lines.join('\n').replace('SLO County', 'San Luis Obispo County');
  const state = STATE.exec(text)?.[0];
  // The first three-character code after the state. Some names repeat the code in brackets, which does not count.
  const code = /(?<=\s)(?=[A-Z0-9]*[A-Z])([A-Z0-9]{3})(?=\s)/.exec(text.slice(2));
  if (!state || !code) throw new Error(`${year}: cannot read the row: ${text.slice(0, 200)}`);
  const description = text.slice(2 + code.index + 3).replace(/\s+/g, ' ').trim();
  return { year, state, faaCode: code[1]!, amount, description };
}

if (process.argv[1] && import.meta.filename === path.resolve(process.argv[1])) {
  const folder = process.argv[2];
  if (!folder) throw new Error('Name the folder with the text files.');
  const rows = [2022, 2023, 2024, 2025, 2026].flatMap((year) => parseGrants(readFileSync(path.join(folder, `r${year}.txt`), 'utf8'), year));
  const target = path.join(import.meta.dirname, '..', '..', 'server', 'src', 'terminalGrants.json');
  writeFileSync(target, `[\n${rows.map((r) => `  ${JSON.stringify(r)}`).join(',\n')}\n]\n`);
  console.log(`${rows.length} grants written`);
}
