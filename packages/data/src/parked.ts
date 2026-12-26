/**
 * Counts how many aircraft are parked at each airport at the busiest time of a typical day,
 * and writes parked.json for the scoring package.
 *
 * Usage: npm run data:parked (needs the snapshot and the downloaded on-time files)
 */
import { existsSync } from 'node:fs';
import { mkdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { DuckDBConnection } from '@duckdb/node-api';
import { monthsUpTo, paths, T100_LAST, type YearMonth } from './config.ts';
import { connect, lit, rows } from './db.ts';
import { files } from './sources.ts';
import { extractCsv } from './zip.ts';

/** The columns we need. Cancelled and diverted flights are left out, because their times cannot be paired. */
export const FLIGHTS_SQL = `
  SELECT FlightDate::DATE AS day, Tail_Number AS tail, OriginAirportID::INTEGER AS origin, DestAirportID::INTEGER AS dest,
    DepTime::INTEGER AS dep, ArrTime::INTEGER AS arr, CRSDepTime::INTEGER AS planned
  FROM ontime_raw
  WHERE Tail_Number IS NOT NULL AND DepTime IS NOT NULL AND ArrTime IS NOT NULL AND Cancelled::DOUBLE = 0 AND Diverted::DOUBLE = 0`;

/**
 * Needs a table "flights" with the columns above. DepTime and ArrTime are the times at the gate, in local time.
 *
 * - The date belongs to the planned departure, so a late flight that leaves after midnight gets the next day.
 * - An arrival is paired with the next departure of the same aircraft, if that leaves from the same airport.
 *   The arrival is then the last time the local clock showed ArrTime before that departure.
 * - After more than 4 hours an aircraft may have been towed away, so only its last hour counts.
 * - A day's peak is the highest count at any quarter of an hour. "Typical" is the median of the daily peaks.
 */
export const PARKED_SQL = `
  WITH timed AS (
    SELECT *, day + CASE WHEN planned >= 1800 AND dep < 600 THEN 1 WHEN planned < 600 AND dep >= 1800 THEN -1 ELSE 0 END + to_minutes((dep // 100) * 60 + dep % 100) AS left_at,
      (arr // 100) * 60 + arr % 100 AS arrival_minute
    FROM flights
  ), paired AS (
    SELECT dest AS airport_id, left_at AS came_from_at, arrival_minute,
      lead(origin) OVER next_flight AS next_origin, lead(left_at) OVER next_flight AS out_at
    FROM timed WINDOW next_flight AS (PARTITION BY tail ORDER BY left_at)
  ), stays AS (
    SELECT airport_id, came_from_at, out_at,
      date_trunc('day', out_at) + to_minutes(arrival_minute)
        - CASE WHEN date_trunc('day', out_at) + to_minutes(arrival_minute) >= out_at THEN INTERVAL 1 DAY ELSE INTERVAL 0 DAY END AS in_at
    FROM paired WHERE next_origin = airport_id
  ), at_gate AS (
    SELECT airport_id, out_at,
      CASE WHEN out_at - in_at > INTERVAL 4 HOUR OR out_at - came_from_at > INTERVAL 24 HOUR THEN out_at - INTERVAL 1 HOUR ELSE in_at END AS in_at
    FROM stays
  ), quarters AS (
    SELECT airport_id, unnest(generate_series(time_bucket(INTERVAL 15 MINUTE, in_at) + INTERVAL 15 MINUTE, out_at, INTERVAL 15 MINUTE)) AS moment
    FROM at_gate
  ), counts AS (
    SELECT airport_id, moment, count(*) AS parked FROM quarters GROUP BY ALL
  ), peaks AS (
    SELECT airport_id, moment::DATE AS day, max(parked) AS peak FROM counts GROUP BY ALL
  )
  SELECT airport_id, floor(median(peak))::INTEGER AS typical, count(*)::INTEGER AS days FROM peaks GROUP BY airport_id`;

/** Fewer days than this say little about a typical day. */
const MIN_DAYS = 300;

async function monthOfFlights(m: YearMonth): Promise<string> {
  const name = `parked_${m.year}_${String(m.month).padStart(2, '0')}`;
  const target = path.join(paths.tmp, `${name}.parquet`);
  if (existsSync(target)) return target;
  const csv = path.join(paths.tmp, `${name}.csv`);
  await extractCsv(files.ontime(m), csv);
  const db = await connect();
  try {
    await db.run(`CREATE VIEW ontime_raw AS SELECT * FROM read_csv(${lit(csv)}, header = true, all_varchar = true, nullstr = '')`);
    await db.run(`COPY (${FLIGHTS_SQL}) TO ${lit(`${target}.part`)} (FORMAT parquet)`);
    await rename(`${target}.part`, target);
  } finally {
    db.closeSync();
    await rm(csv, { force: true });
  }
  return target;
}

export async function typicalPeaks(db: DuckDBConnection): Promise<{ airport_id: number; typical: number; days: number }[]> {
  return rows(db, PARKED_SQL);
}

if (process.argv[1] && import.meta.filename === path.resolve(process.argv[1])) {
  await mkdir(paths.tmp, { recursive: true });
  const months = monthsUpTo(T100_LAST).slice(-12);
  const queue = [...months];
  const parts: string[] = [];
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (let m = queue.shift(); m; m = queue.shift()) parts.push(await monthOfFlights(m));
  }));

  const db = await connect();
  await db.run(`CREATE TABLE flights AS SELECT * FROM read_parquet([${parts.map(lit).join(', ')}])`);
  const peaks = await typicalPeaks(db);
  await db.run(`ATTACH ${lit(paths.snapshot)} AS snapshot (READ_ONLY)`);
  const codes = new Map((await rows<{ code: string; id: number }>(db, 'SELECT code, bts_airport_id AS id FROM snapshot.airports WHERE bts_airport_id IS NOT NULL')).map((a) => [a.id, a.code]));
  db.closeSync();

  const typical = Object.fromEntries(
    peaks.filter((p) => p.days >= MIN_DAYS && codes.has(p.airport_id)).map((p) => [codes.get(p.airport_id)!, p.typical] as const).sort(([a], [b]) => (a < b ? -1 : 1)),
  );
  const label = ({ year, month }: YearMonth) => `${year}-${String(month).padStart(2, '0')}`;
  const info = { source: 'https://www.transtats.bts.gov/Tables.asp?QO_VQ=EFD', start: label(months[0]!), end: label(months.at(-1)!) };
  await writeFile(path.join(paths.root, 'packages', 'scoring', 'src', 'parked.json'), `${JSON.stringify({ ...info, typical }, null, 2)}\n`);
  console.log(`${Object.keys(typical).length} airports, ${info.start} to ${info.end}`);
}
