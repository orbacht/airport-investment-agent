import { expect, it } from 'vitest';
import { connect, rows } from '../src/db.ts';
import { ONTIME_AGG_SQL } from '../src/ontime.ts';

it('puts departure measures on the origin and causes on the destination', async () => {
  const db = await connect();
  await db.run(`CREATE TABLE ontime_raw AS SELECT * FROM (VALUES
    ('1','AAA','2','BBB','0','-5','0','0','10','20','1','20',NULL,NULL,NULL,NULL),
    ('1','AAA','2','BBB','0','30','30','1','20','-3','0',NULL,NULL,NULL,NULL,NULL),
    ('1','AAA','2','BBB','1',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL)
  ) t(OriginAirportID, Origin, DestAirportID, Dest, Cancelled, DepDelay, DepDelayMinutes, DepDel15, TaxiOut,
      ArrDelay, ArrDel15, CarrierDelay, WeatherDelay, NASDelay, SecurityDelay, LateAircraftDelay)`);
  const out = await rows<Record<string, unknown>>(db, `SELECT * FROM (${ONTIME_AGG_SQL}) ORDER BY airport_id`);
  expect(out[0]).toMatchObject({
    bts_code: 'AAA', flights_scheduled: 3, flights_cancelled: 1, departures_with_delay_data: 2,
    departure_delay_net_minutes: 25, departure_delay_minutes: 30, departures_delayed_15: 1, taxi_out_minutes: 30,
    arrivals_delayed_15: null,
  });
  expect(out[1]).toMatchObject({
    bts_code: 'BBB', flights_scheduled: null, arrivals_with_delay_data: 2, arrivals_delayed_15: 1,
    arrival_delay_cause_carrier_minutes: 20, arrival_delay_cause_nas_minutes: null,
  });
  db.closeSync();
});
