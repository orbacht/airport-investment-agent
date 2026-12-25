import { existsSync } from 'node:fs';
import { mkdir, rename, rm } from 'node:fs/promises';
import path from 'node:path';
import { paths, type YearMonth } from './config.ts';
import { connect, lit } from './db.ts';
import { files } from './sources.ts';
import { extractCsv } from './zip.ts';

/** Bump when the aggregation changes, so old cached months are not reused. */
const AGG_VERSION = 1;

/**
 * Departure measures belong to the origin and arrival measures to the destination.
 * Sums and counts are stored, not averages, so months can be combined correctly.
 * BTS fills the cause columns only for flights that arrived 15 or more minutes late.
 */
export const ONTIME_AGG_SQL = `
  SELECT coalesce(d.airport_id, a.airport_id) AS airport_id,
         coalesce(d.bts_code, a.bts_code) AS bts_code,
         d.* EXCLUDE (airport_id, bts_code), a.* EXCLUDE (airport_id, bts_code)
  FROM (
    SELECT OriginAirportID::INTEGER AS airport_id, any_value(Origin) AS bts_code,
      count(*)::INTEGER AS flights_scheduled,
      sum(Cancelled::DOUBLE)::INTEGER AS flights_cancelled,
      count(DepDelay)::INTEGER AS departures_with_delay_data,
      sum(DepDelay::DOUBLE)::INTEGER AS departure_delay_net_minutes,
      sum(DepDelayMinutes::DOUBLE)::INTEGER AS departure_delay_minutes,
      sum(DepDel15::DOUBLE)::INTEGER AS departures_delayed_15,
      count(TaxiOut)::INTEGER AS departures_with_taxi_data,
      sum(TaxiOut::DOUBLE)::INTEGER AS taxi_out_minutes
    FROM ontime_raw GROUP BY 1
  ) d
  FULL JOIN (
    SELECT DestAirportID::INTEGER AS airport_id, any_value(Dest) AS bts_code,
      count(ArrDelay)::INTEGER AS arrivals_with_delay_data,
      sum(ArrDel15::DOUBLE)::INTEGER AS arrivals_delayed_15,
      sum(CarrierDelay::DOUBLE)::INTEGER AS arrival_delay_cause_carrier_minutes,
      sum(WeatherDelay::DOUBLE)::INTEGER AS arrival_delay_cause_weather_minutes,
      sum(NASDelay::DOUBLE)::INTEGER AS arrival_delay_cause_nas_minutes,
      sum(SecurityDelay::DOUBLE)::INTEGER AS arrival_delay_cause_security_minutes,
      sum(LateAircraftDelay::DOUBLE)::INTEGER AS arrival_delay_cause_late_aircraft_minutes
    FROM ontime_raw GROUP BY 1
  ) a ON a.airport_id = d.airport_id`;

export const aggPath = ({ year, month }: YearMonth) =>
  path.join(paths.raw, 'ontime', `agg_v${AGG_VERSION}_${year}_${String(month).padStart(2, '0')}.parquet`);

/** Reduces one month of flights to airport totals and caches the result. */
export async function aggregateMonth(m: YearMonth): Promise<void> {
  const target = aggPath(m);
  if (existsSync(target)) return;
  await mkdir(paths.tmp, { recursive: true });
  const csv = path.join(paths.tmp, `ontime_${m.year}_${m.month}.csv`);
  await extractCsv(files.ontime(m), csv);
  const db = await connect();
  try {
    await db.run(`CREATE VIEW ontime_raw AS SELECT * FROM read_csv(${lit(csv)}, header = true, all_varchar = true, nullstr = '')`);
    const wrong = (await db.runAndReadAll(
      `SELECT count(*) FROM ontime_raw WHERE Year::INT <> ${m.year} OR Month::INT <> ${m.month}`,
    )).getRows()[0]?.[0];
    if (wrong !== 0n) throw new Error(`On-time file for ${m.year}-${m.month} holds other months`);
    await db.run(`COPY (SELECT ${m.year} AS year, ${m.month} AS month, * FROM (${ONTIME_AGG_SQL}))
      TO ${lit(`${target}.part`)} (FORMAT parquet)`);
    await rename(`${target}.part`, target);
  } finally {
    db.closeSync();
    await rm(csv, { force: true });
  }
}
