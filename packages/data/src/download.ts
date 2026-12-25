import { createWriteStream, existsSync } from 'node:fs';
import { mkdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { setTimeout as sleep } from 'node:timers/promises';
import { entryFor, record } from './manifest.ts';
import {
  BTS_API_URL,
  type DirectFile,
  files,
  NTAD_AIRPORTS_URL,
  NTAD_RUNWAYS_URL,
  ontimeFiles,
  smallFiles,
  T100_FORM_URL,
  t100Years,
} from './sources.ts';
import { assertZip } from './zip.ts';

const HEADERS = { 'User-Agent': 'Mozilla/5.0' };
const PARALLEL = 4;
const ATTEMPTS = 6;

async function withRetry<T>(label: string, run: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await run();
    } catch (error) {
      if (attempt >= ATTEMPTS) throw new Error(`${label} failed after ${attempt} attempts`, { cause: error });
      console.warn(`  retry ${attempt} ${label}: ${(error as Error).message}`);
      await sleep(attempt * 3000);
    }
  }
}

/** Uses the cached file when present; otherwise runs `fetchTo` and records the result. */
async function cached(file: string, url: string, fetchTo: (part: string) => Promise<void>) {
  if (existsSync(file)) {
    if (!(await entryFor(file))) await record(file, url);
    return;
  }
  await mkdir(path.dirname(file), { recursive: true });
  const part = `${file}.part`;
  const started = Date.now();
  await withRetry(path.basename(file), () => fetchTo(part));
  await rename(part, file);
  await record(file, url);
  console.log(`  ${path.basename(file)} in ${Math.round((Date.now() - started) / 1000)}s`);
}

/** Resumes a partial file when the server supports ranges. */
async function fetchDirect({ url, zip }: DirectFile, part: string): Promise<void> {
  const have = existsSync(part) ? (await stat(part)).size : 0;
  const response = await fetch(url, {
    headers: have ? { ...HEADERS, Range: `bytes=${have}-` } : HEADERS,
    signal: AbortSignal.timeout(15 * 60_000),
  });
  if (response.status === 416) {
    await rm(part);
    throw new Error('stale partial file removed');
  }
  if (!response.ok || !response.body) throw new Error(`HTTP ${response.status} for ${url}`);
  const resumed = response.status === 206;
  const expected = Number(response.headers.get('content-length') ?? 0) + (resumed ? have : 0);
  const encoded = response.headers.get('content-encoding');
  await pipeline(
    Readable.fromWeb(response.body as import('node:stream/web').ReadableStream),
    createWriteStream(part, { flags: resumed ? 'a' : 'w' }),
  );
  const size = (await stat(part)).size;
  if (!encoded && expected && size !== expected) throw new Error(`got ${size} of ${expected} bytes`);
  if (zip) {
    try {
      await assertZip(part);
    } catch (error) {
      await rm(part);
      throw error;
    }
  }
}

const T100_FIELDS = [
  'DEPARTURES_SCHEDULED', 'DEPARTURES_PERFORMED', 'SEATS', 'PASSENGERS', 'FREIGHT', 'MAIL',
  'DISTANCE', 'UNIQUE_CARRIER', 'UNIQUE_CARRIER_NAME', 'CARRIER', 'REGION',
  'ORIGIN_AIRPORT_ID', 'ORIGIN', 'ORIGIN_CITY_NAME', 'ORIGIN_STATE_ABR', 'ORIGIN_COUNTRY',
  'DEST_AIRPORT_ID', 'DEST', 'DEST_CITY_NAME', 'DEST_STATE_ABR', 'DEST_COUNTRY',
  'AIRCRAFT_GROUP', 'AIRCRAFT_TYPE', 'AIRCRAFT_CONFIG', 'YEAR', 'MONTH', 'CLASS', 'DATA_SOURCE',
];

/** T-100 has no direct link, so this submits the same form a visitor would. */
async function fetchT100(year: number, part: string): Promise<void> {
  const page = await fetch(T100_FORM_URL, { headers: HEADERS, signal: AbortSignal.timeout(60_000) });
  const html = await page.text();
  const body = new URLSearchParams();
  for (const name of ['__EVENTTARGET', '__EVENTARGUMENT', '__LASTFOCUS', '__VIEWSTATE', '__VIEWSTATEGENERATOR', '__EVENTVALIDATION']) {
    const value = html.match(new RegExp(`id="${name}" value="([^"]*)"`))?.[1];
    if (value === undefined) throw new Error(`T-100 form changed: ${name} not found`);
    body.set(name, value);
  }
  for (const field of T100_FIELDS) {
    if (!html.includes(`name="${field}"`)) throw new Error(`T-100 form changed: ${field} not found`);
    body.set(field, 'on');
  }
  body.set('cboGeography', 'All');
  body.set('cboYear', String(year));
  body.set('cboPeriod', 'All');
  body.set('btnDownload', 'Download');
  const response = await fetch(T100_FORM_URL, {
    method: 'POST',
    headers: {
      ...HEADERS,
      Referer: T100_FORM_URL,
      Cookie: page.headers.getSetCookie().map((c) => c.split(';')[0]).join('; '),
    },
    body,
    signal: AbortSignal.timeout(10 * 60_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} from T-100 form`);
  await writeFile(part, Buffer.from(await response.arrayBuffer()));
  await assertZip(part);
}

async function getJson(url: string, params: Record<string, string>): Promise<unknown> {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`, {
    signal: AbortSignal.timeout(120_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.json();
}

async function fetchBtsSummary(part: string): Promise<void> {
  const size = 50_000;
  const rows: unknown[] = [];
  for (let offset = 0; ; offset += size) {
    const page = (await getJson(BTS_API_URL, {
      $select: 'origin_airport_id,reporting_month,total_departures,total_passengers,total_seats',
      $where: "reporting_month >= '2019-01-01'",
      $order: 'origin_airport_id,reporting_month',
      $limit: String(size),
      $offset: String(offset),
    })) as unknown[];
    rows.push(...page);
    if (page.length < size) break;
  }
  await writeFile(part, JSON.stringify(rows));
}

async function fetchArcgis(url: string, outFields: string, part: string): Promise<void> {
  const rows: unknown[] = [];
  for (;;) {
    const page = (await getJson(url, {
      where: '1=1',
      outFields,
      returnGeometry: 'false',
      orderByFields: 'OBJECTID',
      resultOffset: String(rows.length),
      resultRecordCount: '1000',
      f: 'json',
    })) as { features?: { attributes: unknown }[]; exceededTransferLimit?: boolean; error?: { message: string } };
    if (!page.features) throw new Error(`ArcGIS error: ${page.error?.message ?? 'no features'}`);
    rows.push(...page.features.map((f) => f.attributes));
    if (!page.exceededTransferLimit) break;
  }
  await writeFile(part, JSON.stringify(rows));
}

async function inParallel<T>(items: T[], run: (item: T) => Promise<void>): Promise<void> {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: PARALLEL }, async () => {
      for (let item = queue.shift(); item !== undefined; item = queue.shift()) await run(item);
    }),
  );
}

export async function downloadAll(): Promise<void> {
  console.log('Downloading (cached files are kept)');
  for (const f of smallFiles) await cached(f.file, f.url, (part) => fetchDirect(f, part));
  await cached(files.btsSummary, BTS_API_URL, fetchBtsSummary);
  await cached(files.ntadAirports, NTAD_AIRPORTS_URL, (part) =>
    fetchArcgis(NTAD_AIRPORTS_URL, 'EFF_DATE,SITE_TYPE_CODE,STATE_CODE,ARPT_ID,ARPT_NAME,CITY,LAT_DECIMAL,LONG_DECIMAL', part));
  await cached(files.ntadRunways, NTAD_RUNWAYS_URL, (part) =>
    fetchArcgis(NTAD_RUNWAYS_URL, 'EFF_DATE,SITE_TYPE_CODE,STATE_CODE,ARPT_ID,RWY_ID,RWY_LEN', part));
  const t100 = (async () => {
    for (const year of [...t100Years].reverse()) {
      await cached(files.t100(year), T100_FORM_URL, (part) => fetchT100(year, part));
    }
  })();
  const ontime = inParallel(ontimeFiles, (f) => cached(f.file, f.url, (part) => fetchDirect(f, part)));
  await Promise.all([t100, ontime]);
  console.log('Downloads complete');
}

if (import.meta.main) await downloadAll();
