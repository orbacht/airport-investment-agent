import type { DuckDBConnection } from '@duckdb/node-api';
import { existsSync } from 'node:fs';
import { mkdir, rename, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { paths, T100_LAST } from './config.ts';
import { type BtsAirport, type FaaCandidate, matchAirports } from './crosswalk.ts';
import { connect, lit, rows } from './db.ts';
import { downloadAll } from './download.ts';
import { entryFor } from './manifest.ts';
import { aggPath, aggregateMonth } from './ontime.ts';
import { CLEAN_VIEW_SQL, DISTANCE_CHECK_SQL, FLAG_ROWS_SQL, GAPS_SQL, ROUTES_SQL, TIER_SQL } from './rules.ts';
import {
  BTS_API_URL, files, NTAD_AIRPORTS_URL, NTAD_RUNWAYS_URL, ontimeMonths, T100_FORM_URL, t100Months, t100Years, urls,
} from './sources.ts';
import { extractCsv } from './zip.ts';

/** Later months are left out, so that the file and the API cover the same period. */
const UP_TO_LAST = (year: string, month: string) => `${year} * 100 + ${month} <= ${T100_LAST.year * 100 + T100_LAST.month}`;

const US_TERRITORIES = "('PR', 'VI', 'GU', 'AS', 'MP')";

async function loadT100(db: DuckDBConnection): Promise<void> {
  await db.run(`CREATE TABLE t100 (
    departures_scheduled DOUBLE, departures_performed DOUBLE, seats DOUBLE, passengers DOUBLE, freight DOUBLE, mail DOUBLE,
    distance DOUBLE, carrier VARCHAR, carrier_name VARCHAR,
    origin_id INTEGER, origin_code VARCHAR, origin_city VARCHAR, origin_state VARCHAR, origin_country VARCHAR,
    dest_id INTEGER, dest_code VARCHAR, dest_city VARCHAR, dest_state VARCHAR, dest_country VARCHAR,
    aircraft_type INTEGER, aircraft_config INTEGER, year INTEGER, month INTEGER, class VARCHAR, data_source VARCHAR)`);
  for (const year of t100Years) {
    const csv = path.join(paths.tmp, `t100_${year}.csv`);
    await extractCsv(files.t100(year), csv);
    // Namibia's country code is NA, so only an empty field may become NULL.
    await db.run(`INSERT INTO t100 SELECT
      DEPARTURES_SCHEDULED::DOUBLE, DEPARTURES_PERFORMED::DOUBLE, SEATS::DOUBLE, PASSENGERS::DOUBLE, FREIGHT::DOUBLE, MAIL::DOUBLE,
      DISTANCE::DOUBLE, UNIQUE_CARRIER, UNIQUE_CARRIER_NAME,
      ORIGIN_AIRPORT_ID::INT, ORIGIN, ORIGIN_CITY_NAME, ORIGIN_STATE_ABR, ORIGIN_COUNTRY,
      DEST_AIRPORT_ID::INT, DEST, DEST_CITY_NAME, DEST_STATE_ABR, DEST_COUNTRY,
      AIRCRAFT_TYPE::INT, AIRCRAFT_CONFIG::INT, YEAR::INT, MONTH::INT, CLASS, DATA_SOURCE
      FROM read_csv(${lit(csv)}, header = true, all_varchar = true, nullstr = '')
      WHERE ${UP_TO_LAST('YEAR::INT', 'MONTH::INT')}`);
    await rm(csv);
    console.log(`  T-100 ${year} loaded`);
  }
}

/** One row per BTS airport ID. The latest code wins, so a renamed airport keeps one history. */
const BTS_AIRPORT_SQL = `
  CREATE TABLE bts_codes AS
  SELECT airport_id, bts_code, min(year * 100 + month) AS first_seen, max(year * 100 + month) AS last_seen,
    max_by(city, year * 100 + month) AS city, max_by(state, year * 100 + month) AS state,
    max_by(country, year * 100 + month) AS country
  FROM (
    SELECT origin_id AS airport_id, origin_code AS bts_code, origin_city AS city, origin_state AS state,
      origin_country AS country, year, month FROM t100 WHERE departures_performed > 0
    UNION ALL
    SELECT dest_id, dest_code, dest_city, dest_state, dest_country, year, month
      FROM t100 WHERE departures_performed > 0
  ) GROUP BY airport_id, bts_code;
  CREATE TABLE bts_airport AS
  SELECT airport_id, max_by(bts_code, last_seen) AS code, max_by(city, last_seen) AS city,
    max_by(state, last_seen) AS state,
    max_by(country, last_seen) AS country, max_by(country, last_seen) = 'US' AS is_us
  FROM bts_codes GROUP BY airport_id`;

async function loadFaaAndOurAirports(db: DuckDBConnection): Promise<void> {
  await db.run('INSTALL excel; LOAD excel;');
  await db.run(`CREATE TABLE faa_airport AS
    SELECT n.Locid AS lid, n.Airport AS name, n.City AS city, n."Svc Level (FY27)" AS service_level,
      n."Hub Type (FY27)" AS hub_code, e.enplanements
    FROM read_xlsx(${lit(files.npias)}, all_varchar = true) n
    LEFT JOIN (
      SELECT Locid, max("CY 25 Enplanements"::DOUBLE)::INTEGER AS enplanements
      FROM read_xlsx(${lit(files.enplanements)}, all_varchar = true) WHERE Locid IS NOT NULL GROUP BY 1
    ) e USING (Locid)
    WHERE n.Locid IS NOT NULL`);
  await db.run(`CREATE TABLE oa AS
    SELECT ident, name, type, latitude_deg::DOUBLE AS lat, longitude_deg::DOUBLE AS lon, iso_country,
      CASE WHEN iso_country = 'US' THEN substr(iso_region, 4) WHEN iso_country IN ${US_TERRITORIES} THEN iso_country END AS state,
      municipality AS city, iata_code AS iata, local_code AS lid
    FROM read_csv(${lit(files.ourAirports)}, header = true, all_varchar = true, nullstr = '')
    WHERE type <> 'closed'`);
  await db.run(`CREATE TABLE faa_location AS
    SELECT ARPT_ID AS lid, LAT_DECIMAL AS lat, LONG_DECIMAL AS lon
    FROM read_json(${lit(files.ntadAirports)}) WHERE LAT_DECIMAL IS NOT NULL AND LONG_DECIMAL IS NOT NULL`);
  // RWY_LEN is the physical length in feet, according to the NTAD data dictionary.
  await db.run(`CREATE TABLE runway_list AS
    SELECT ARPT_ID AS lid, RWY_ID AS runway, RWY_LEN::INTEGER AS length_ft
    FROM read_json(${lit(files.ntadRunways)}) WHERE RWY_ID NOT LIKE 'H%'`);
}

async function linkCodes(db: DuckDBConnection): Promise<void> {
  const bts = await rows<BtsAirport>(db, 'SELECT airport_id AS id, code, state FROM bts_airport WHERE is_us');
  // BTS files Guam, American Samoa and the Northern Marianas under one state code, TT.
  const faa = await rows<FaaCandidate>(
    db,
    `SELECT lid, iata, CASE WHEN state IN ('GU', 'AS', 'MP') THEN 'TT' ELSE state END AS state
     FROM oa WHERE lid IS NOT NULL AND state IS NOT NULL`,
  );
  const manual = await rows<{ id: number; lid: string }>(
    db,
    `SELECT bts_airport_id::INT AS id, faa_code AS lid
     FROM read_csv(${lit(path.join(paths.reference, 'airport_code_overrides.csv'))}, header = true, all_varchar = true)`,
  );
  const overrides = new Map(manual.map((m) => [m.id, m.lid]));
  const rejected = new Set<string>();
  // A rejected match can free an FAA code for the right airport, so match again until stable.
  for (;;) {
    const matches = matchAirports(bts, faa, overrides, rejected);
    await db.run('CREATE OR REPLACE TABLE code_match (airport_id INTEGER, lid VARCHAR, method VARCHAR)');
    await db.run(`INSERT INTO code_match VALUES ${matches.map((m) => `(${m.id}, ${lit(m.lid)}, ${lit(m.method)})`).join(',')}`);
    const failed = await rows<{ id: number; lid: string }>(db, DISTANCE_CHECK_SQL);
    if (failed.length === 0) break;
    for (const f of failed) rejected.add(`${f.id}:${f.lid}`);
  }
  console.log(`  ${rejected.size} code matches rejected by the distance check`);
}

const AIRPORTS_SQL = `
  CREATE TABLE us_oa AS
    SELECT * FROM oa WHERE lid IS NOT NULL AND state IS NOT NULL
    QUALIFY row_number() OVER (PARTITION BY lid ORDER BY (type LIKE '%airport') DESC, ident) = 1;
  CREATE TABLE airports AS
  WITH us AS (
    SELECT b.airport_id AS bts_airport_id, b.code AS bts_code, coalesce(m.lid, f.lid) AS faa_code,
      b.city AS bts_city, b.state AS bts_state, m.method, f.name AS faa_name, f.city AS faa_city,
      f.service_level, f.hub_code, f.enplanements
    FROM (SELECT * FROM bts_airport WHERE is_us) b
    LEFT JOIN code_match m USING (airport_id)
    FULL JOIN faa_airport f ON f.lid = m.lid
  )
  SELECT
    CASE
      WHEN bts_code IS NOT NULL THEN bts_code
      -- An FAA code can equal the BTS code of an unrelated airport.
      WHEN faa_code IN (SELECT code FROM bts_airport) THEN 'FAA:' || faa_code
      ELSE faa_code
    END AS code,
    faa_code, bts_airport_id,
    coalesce(o.name, faa_name, bts_city) AS name,
    coalesce(regexp_replace(bts_city, ', [A-Z]{2}$', ''), faa_city) AS city,
    CASE WHEN bts_state IS NULL OR bts_state = 'TT' THEN o.state ELSE bts_state END AS state,
    'US' AS country, true AS is_us,
    -- The FAA position comes first. OurAirports is used only when the FAA data has no such airport.
    coalesce(p.lat, o.lat) AS lat, coalesce(p.lon, o.lon) AS lon,
    CASE WHEN p.lid IS NOT NULL THEN 'FAA' WHEN o.lat IS NOT NULL THEN 'OurAirports' END AS coordinate_source,
    CASE hub_code WHEN 'L' THEN 'large' WHEN 'M' THEN 'medium' WHEN 'S' THEN 'small' WHEN 'N' THEN 'nonhub' END AS hub_size,
    r.runway_count, r.longest_runway_ft, enplanements AS boardings,
    CASE WHEN enplanements IS NOT NULL THEN 2025 END::SMALLINT AS boardings_year,
    service_level, (${TIER_SQL})::TINYINT AS tier
  FROM us LEFT JOIN us_oa o ON o.lid = us.faa_code LEFT JOIN faa_location p ON p.lid = us.faa_code LEFT JOIN (
    SELECT lid, count(*)::SMALLINT AS runway_count, max(length_ft) AS longest_runway_ft FROM runway_list GROUP BY 1
  ) r ON r.lid = us.faa_code
  UNION ALL
  SELECT b.code, NULL, b.airport_id, coalesce(o.name, b.city), regexp_replace(b.city, ', [^,]*$', ''), NULL,
    b.country, false, o.lat, o.lon, CASE WHEN o.lat IS NOT NULL THEN 'OurAirports' END, NULL, NULL, NULL, NULL, NULL, NULL, NULL
  FROM bts_airport b
  LEFT JOIN (SELECT * FROM oa WHERE iata IS NOT NULL
             QUALIFY row_number() OVER (PARTITION BY iata, iso_country ORDER BY ident) = 1) o
    ON o.iata = b.code AND o.iso_country = b.country
  WHERE NOT b.is_us
  ORDER BY code;
  CREATE TABLE runways AS
  SELECT a.code AS airport, r.runway, r.length_ft FROM runway_list r JOIN airports a ON a.faa_code = r.lid ORDER BY ALL;
  CREATE TABLE airport_codes AS
  SELECT b.code AS airport, 'bts' AS code_system, c.bts_code AS code, c.first_seen, c.last_seen, NULL::VARCHAR AS match_method
  FROM bts_codes c JOIN bts_airport b USING (airport_id)
  UNION ALL
  SELECT a.code, 'faa', a.faa_code, NULL, NULL, coalesce(m.method, 'faa_only')
  FROM airports a LEFT JOIN code_match m ON m.airport_id = a.bts_airport_id WHERE a.faa_code IS NOT NULL
  ORDER BY ALL`;

async function loadOntime(db: DuckDBConnection): Promise<void> {
  const queue = [...ontimeMonths];
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      for (let m = queue.shift(); m; m = queue.shift()) await aggregateMonth(m);
    }),
  );
  const list = ontimeMonths.map((m) => lit(aggPath(m))).join(', ');
  await db.run(`CREATE TABLE ontime_monthly AS
    SELECT coalesce(b.code, o.bts_code) AS airport, year::SMALLINT AS year, month::TINYINT AS month,
      o.* EXCLUDE (airport_id, bts_code, year, month)
    FROM read_parquet([${list}]) o LEFT JOIN bts_airport b USING (airport_id)
    ORDER BY airport, year, month`);
}

async function loadReference(db: DuckDBConnection): Promise<void> {
  const ref = (name: string) => lit(path.join(paths.reference, name));
  await db.run(`CREATE TABLE capacity_profiles AS
    SELECT * EXCLUDE (profile), ${lit(urls.profile('{p}'))}.replace('{p}', profile) AS url
    FROM read_csv(${ref('capacity_profiles.csv')}, header = true)`);
  await db.run(`CREATE TABLE period_caveats AS SELECT * FROM read_csv(${ref('period_caveats.csv')}, header = true)`);
  await db.run(`CREATE TABLE bts_airport_summary AS
    SELECT b.code AS airport, year(reporting_month::TIMESTAMP)::SMALLINT AS year, month(reporting_month::TIMESTAMP)::TINYINT AS month,
      total_departures::DOUBLE::INTEGER AS departures, total_passengers::DOUBLE::INTEGER AS passengers, total_seats::DOUBLE::INTEGER AS seats
    FROM read_json(${lit(files.btsSummary)}) s JOIN bts_airport b ON b.airport_id = s.origin_airport_id::INT
    WHERE year(reporting_month::TIMESTAMP) IN (${t100Years.join(', ')})
      AND ${UP_TO_LAST('year(reporting_month::TIMESTAMP)', 'month(reporting_month::TIMESTAMP)')}
    ORDER BY ALL`);
}

async function loadSources(db: DuckDBConnection): Promise<void> {
  const month = (m: { year: number; month: number } | undefined) =>
    m ? `${m.year}-${String(m.month).padStart(2, '0')}` : null;
  const list = [
    { name: 'BTS T-100 Segment (All Carriers)', url: T100_FORM_URL, file: files.t100(2026), start: month(t100Months[0]), end: month(t100Months.at(-1)),
      caveats: 'Reported by carriers; some months are missing. 2020 and 2021 are not loaded. Freight and mail are in pounds. Foreign carriers do not report scheduled departures.' },
    { name: 'BTS Airline On-Time Performance', url: 'https://www.transtats.bts.gov/Tables.asp?QO_VQ=EFD', file: files.ontime(ontimeMonths.at(-1)!), start: month(ontimeMonths[0]), end: month(ontimeMonths.at(-1)),
      caveats: 'Domestic flights of the larger US airlines only. Delay causes cover flights arriving 15 or more minutes late.' },
    { name: 'BTS T-100 airport summary (public API)', url: BTS_API_URL, file: files.btsSummary, start: month(t100Months[0]), end: month(t100Months.at(-1)),
      caveats: 'Source of passengers, seats, growth and load factor. It comes from the same carrier reports as the T-100 file. It also counts passengers and seats on cargo flights, and rows that our rules remove from the file as errors.' },
    { name: 'FAA NPIAS 2027-2031, Appendix A', url: urls.npias, file: files.npias, start: null, end: null,
      caveats: 'Defines service level, hub size and therefore the tier.' },
    { name: 'FAA passenger boardings, calendar year 2025', url: urls.enplanements, file: files.enplanements, start: '2025-01', end: '2025-12', caveats: null },
    { name: 'OurAirports', url: urls.ourAirports, file: files.ourAirports, start: null, end: null,
      caveats: 'Community-maintained. Used for names, for matching IATA codes to FAA codes, and for coordinates of foreign airports and of the few US airports that the FAA data does not have.' },
    { name: 'NTAD Aviation Facilities (public API)', url: NTAD_AIRPORTS_URL, file: files.ntadAirports, start: null, end: null, caveats: 'FAA coordinates of US airports.' },
    { name: 'NTAD Runways (public API)', url: NTAD_RUNWAYS_URL, file: files.ntadRunways, start: null, end: null, caveats: 'US runway counts and physical lengths in feet, excluding helipads.' },
  ];
  await db.run('CREATE TABLE sources (name VARCHAR, url VARCHAR, retrieved_at TIMESTAMPTZ, period_start VARCHAR, period_end VARCHAR, caveats VARCHAR)');
  for (const s of list) {
    const retrieved = (await entryFor(s.file))?.retrievedAt ?? null;
    await db.run(`INSERT INTO sources VALUES (${[s.name, s.url, retrieved, s.start, s.end, s.caveats].map(lit).join(', ')})`);
  }
  await db.run(`INSERT INTO sources SELECT 'FAA Airport Capacity Profile, ' || airport, any_value(url), NULL,
    any_value(document_year)::VARCHAR, any_value(document_year)::VARCHAR,
    'Hourly rates copied by hand from the PDF; page numbers are stored with each rate.' FROM capacity_profiles GROUP BY airport ORDER BY airport`);
}

const OUTPUT = [
  'airports', 'airport_codes', 'runways', 'carriers', 'routes_monthly', 'coverage_gaps', 'ontime_monthly',
  'capacity_profiles', 'period_caveats', 'bts_airport_summary', 'sources',
];

async function main(): Promise<void> {
  if (!process.argv.includes('--no-download')) await downloadAll();
  await mkdir(paths.tmp, { recursive: true });
  const work = path.join(paths.tmp, 'work.duckdb');
  for (const f of [work, `${work}.wal`]) await rm(f, { force: true });
  const db = await connect(work);
  console.log('Building');
  await db.run("CREATE TYPE flight_type AS ENUM ('passenger', 'cargo', 'other'); CREATE TYPE quality_flag AS ENUM ('ok', 'flagged')");
  await loadT100(db);
  await db.run(BTS_AIRPORT_SQL);
  await loadFaaAndOurAirports(db);
  await linkCodes(db);
  await db.run(AIRPORTS_SQL);
  await db.run(`CREATE TABLE carriers AS SELECT carrier, max_by(carrier_name, year * 100 + month) AS name FROM t100 GROUP BY 1 ORDER BY 1`);
  await db.run(FLAG_ROWS_SQL);
  await db.run(ROUTES_SQL);
  await db.run(`CREATE TABLE loaded_months AS SELECT * FROM (VALUES ${t100Months.map((m) => `(${m.year * 12 + m.month}, ${m.year}, ${m.month})`).join(',')}) t(idx, year, month)`);
  await db.run(GAPS_SQL);
  await loadOntime(db);
  await loadReference(db);
  await loadSources(db);

  const part = `${paths.snapshot}.part`;
  await rm(part, { force: true });
  await db.run(`ATTACH ${lit(part)} AS snap; CREATE TYPE snap.flight_type AS ENUM ('passenger', 'cargo', 'other'); CREATE TYPE snap.quality_flag AS ENUM ('ok', 'flagged')`);
  for (const table of OUTPUT) await db.run(`CREATE TABLE snap.${table} AS SELECT * FROM ${table}`);
  await db.run('USE snap');
  await db.run(CLEAN_VIEW_SQL);
  await db.run('CHECKPOINT snap; USE work; DETACH snap');
  if (existsSync(paths.snapshot)) await rm(paths.snapshot);
  await rename(part, paths.snapshot);
  for (const table of OUTPUT) console.log(`  ${table}: ${(await rows<{ n: string }>(db, `SELECT count(*)::VARCHAR n FROM ${table}`))[0]?.n} rows`);
  console.log(`Snapshot: ${((await stat(paths.snapshot)).size / 1e6).toFixed(1)} MB`);
  db.closeSync();
}

await main();
