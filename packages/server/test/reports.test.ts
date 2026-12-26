import path from 'node:path';
import { inflateRawSync } from 'node:zlib';
import { rankAirports } from '@airport-agent/scoring';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AirportData } from '../src/airports.ts';
import { buildReport, describeSelection, REPORT_PART_NAMES, ReportStore, selectAirports } from '../src/reports.ts';
import { createTools } from '../src/tools.ts';

let data: AirportData;
beforeAll(async () => {
  data = await AirportData.open(path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb'));
});
afterAll(() => data.close());

/** Reads the files in a workbook, which is a zip archive, from its central directory. */
function unzip(file: Buffer): Map<string, string> {
  const files = new Map<string, string>();
  let at = file.readUInt32LE(file.lastIndexOf(Buffer.from('PK\x05\x06')) + 16);
  while (file.readUInt32LE(at) === 0x02014b50) {
    const [size, name, extra, comment, local] = [file.readUInt32LE(at + 20), file.readUInt16LE(at + 28), file.readUInt16LE(at + 30), file.readUInt16LE(at + 32), file.readUInt32LE(at + 42)];
    const start = local + 30 + file.readUInt16LE(local + 26) + file.readUInt16LE(local + 28);
    const bytes = file.subarray(start, start + size);
    files.set(file.toString('utf8', at + 46, at + 46 + name), (file.readUInt16LE(at + 10) === 8 ? inflateRawSync(bytes) : bytes).toString('utf8'));
    at += 46 + name + extra + comment;
  }
  return files;
}
const sheet = (files: Map<string, string>, n: number) => files.get(`xl/worksheets/sheet${n}.xml`) ?? '';

describe('the Excel report', () => {
  it('holds every requested sheet and the same scores as the ranking', async () => {
    const report = await buildReport(data, { region: 'New England' }, REPORT_PART_NAMES);
    expect(report.sheets).toEqual(['Airports', 'Passengers by year', 'Largest routes', 'Long haul', 'How to read']);
    const files = unzip(report.file);
    const best = selectAirports(data, { region: 'New England' })[0];
    expect(best?.metrics.code).toBe('BGR');
    expect(best?.score).toBe(rankAirports(data.scored).find((a) => a.metrics.code === 'BGR')?.score);
    expect(sheet(files, 1)).toContain(`<v>${best?.score}</v>`);
    expect(sheet(files, 1)).toContain(`<v>${best?.metrics.passengers}</v>`);
    expect(sheet(files, 1).match(/<row /g)).toHaveLength(report.airports + 1);
  });

  it('credits OpenStreetMap, because the evidence holds gate counts', async () => {
    const files = unzip((await buildReport(data, { codes: ['ATW'] }, ['growth_limit'])).file);
    const text = [...files.values()].join(' ');
    expect(text).toContain('OpenStreetMap contributors');
    expect(text).toContain('the gates do not look full');
  });

  it('leaves missing figures empty, never zero', async () => {
    const files = unzip((await buildReport(data, { codes: ['HVN'] }, ['congestion'])).file);
    // Columns after code, airport, city and state: late departures, taxi-out and system delay.
    for (const column of ['E', 'F', 'G']) expect(sheet(files, 1)).not.toMatch(new RegExp(`r="${column}2"[^>]*><v>`));
  });

  it('holds cargo in tons', async () => {
    const files = unzip((await buildReport(data, { codes: ['MEM'] }, ['cargo'])).file);
    const { cargoOutTons, cargoInTons } = data.score('MEM')!.metrics;
    expect(sheet(files, 1)).toContain(`<v>${Math.round(cargoOutTons!)}</v>`);
    expect(sheet(files, 1)).toContain(`<v>${Math.round(cargoInTons!)}</v>`);
  });

  it('keeps airports that custom weights cannot score, and lists them last', () => {
    const weights = { growth: 0, loadFactor: 0, congestion: 100, scale: 0 };
    const all = selectAirports(data, { weights });
    expect(all).toHaveLength(data.scored.length);
    expect(all.at(-1)?.score).toBeNull();
  });

  it('describes the selection in words the user can send back', () => {
    expect(describeSelection({ states: ['CA'], minDepartingPassengers: 1_000_000, top: 10 })).toBe('the top 10 airports in CA with at least 1,000,000 departing passengers');
    expect(describeSelection({ codes: ['BOS', 'DEN'] })).toBe('airports BOS, DEN');
  });
});

describe('the report tools', () => {
  const run = async (name: 'report_options' | 'create_excel_report', input: unknown, store = new ReportStore()): Promise<any> => {
    const t = createTools(data, store)[name] as unknown as { inputSchema: { parse(v: unknown): unknown }; execute(v: unknown): Promise<unknown> };
    return t.execute(t.inputSchema.parse(input));
  };

  it('offers choices first, and marks those that need fewer airports', async () => {
    const { data: d } = await run('report_options', {});
    expect(d.airports).toBe(data.scored.length);
    expect(d.options.filter((o: { available: boolean }) => !o.available).map((o: { id: string }) => o.id)).toEqual(['passengers_by_year', 'routes', 'long_haul']);
  });
  it('refuses unknown airports and too many airports for detail sheets', async () => {
    expect(await run('create_excel_report', { codes: ['ZQZ'], include: ['ranking'] })).toMatchObject({ ok: false });
    expect(await run('create_excel_report', { include: ['routes'] })).toMatchObject({ ok: false });
  });
  it('stores the file for download', async () => {
    const store = new ReportStore();
    const { data: d } = await run('create_excel_report', { codes: ['BOS', 'pbi'], include: ['ranking'] }, store);
    expect(d).toMatchObject({ airports: 2, minutesAvailable: 10 });
    expect(store.get(d.id)?.file.subarray(0, 2).toString()).toBe('PK');
  });
});

it('keeps a report for 10 minutes and no longer', () => {
  let now = 0;
  const store = new ReportStore(() => now);
  const report = store.add(Buffer.from('x'));
  now = 10 * 60_000 - 1;
  expect(store.get(report?.id ?? '')).toBeDefined();
  now += 1;
  expect(store.get(report?.id ?? '')).toBeUndefined();
});
