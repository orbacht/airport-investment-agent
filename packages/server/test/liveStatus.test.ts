import { readFileSync } from 'node:fs';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { AirportData } from '../src/airports.ts';
import { createLiveStatus, parseFaaStatus } from '../src/liveStatus.ts';
import { createTools } from '../src/tools.ts';

/** A real response, saved on 26 December 2026. */
const SAMPLE = readFileSync(path.join(import.meta.dirname, 'fixtures', 'faa-status-2026-12-26.xml'), 'utf8');
const UPDATED = Date.parse(parseFaaStatus(SAMPLE).updateTime);
const feed = (sections: string) =>
  `<AIRPORT_STATUS_INFORMATION><Update_Time>Sat Dec 26 13:46:00 2026 GMT</Update_Time><Dtd_File>x</Dtd_File>${sections}</AIRPORT_STATUS_INFORMATION>`;
/** Not seen in a real response yet. Written from the FAA's DTD. */
const GROUND_STOP = '<Delay_type><Name>Ground Stop Programs</Name><Ground_Stop_List><Program><ARPT>BOS</ARPT><Reason>snow</Reason><End_Time>10:30 am EST</End_Time></Program></Ground_Stop_List></Delay_type>';

const respond = (body: string, status = 200) => vi.fn(async () => new Response(body, { status }));
let data: AirportData;
beforeAll(async () => {
  data = await AirportData.open(path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb'));
});
afterAll(() => data.close());

type Any = any;
async function status(code: string, get: typeof fetch = respond(SAMPLE), now = UPDATED): Promise<Any> {
  const tools = createTools(data, undefined, createLiveStatus({ fetch: get, now: () => now }));
  return (tools.current_faa_status as unknown as { execute(v: unknown): Promise<unknown> }).execute({ code });
}

describe('current_faa_status', () => {
  it('gives a ground delay program with its reason, time and source', async () => {
    const r = await status('SFO');
    expect(r).toMatchObject({ ok: true, live: true, data: { code: 'SFO', delayListed: true, groundStops: [], delays: [] } });
    expect(r.data.groundDelays).toEqual([{ reason: 'wind', average: expect.stringContaining('hour'), maximum: expect.stringContaining('hours') }]);
    expect(r.data.faaUpdateTime).toMatch(/2026 GMT$/);
    expect(r.sources).toEqual([expect.objectContaining({ url: 'https://nasstatus.faa.gov/' })]);
    expect(r).not.toHaveProperty('period');
  });

  it('gives departure delays with their range and trend', async () => {
    expect((await status('ORD')).data.delays).toEqual([
      { reason: 'RWY:Construction', ranges: [{ type: 'Departure', min: '16 minutes', max: '30 minutes', trend: 'Increasing' }] },
    ]);
  });

  it('gives a ground stop', async () => {
    const r = await status('BOS', respond(feed(GROUND_STOP)));
    expect(r.data).toMatchObject({ delayListed: true, groundStops: [{ reason: 'snow', endTime: '10:30 am EST' }] });
  });

  it('says that nothing is listed only after it has read the whole feed', async () => {
    expect((await status('BOS')).data).toMatchObject({ delayListed: false, listMayBeIncomplete: false, closureNotices: [] });
    const r = await status('BOS', respond(feed('<Delay_type><Name>New</Name><New_List><X><ARPT>BOS</ARPT></X></New_List></Delay_type>')));
    expect(r.data).toMatchObject({ delayListed: false, listMayBeIncomplete: true });
    expect(r.caveats.join()).toContain('may be incomplete');
  });

  it('shows a restricted closure as a notice with its text, and with the year', async () => {
    const r = await status('LAX');
    expect(r.data.delayListed).toBe(false);
    expect(r.data.closureNotices).toEqual([
      { text: expect.stringContaining('CLSD TO NON SKED TRANSIENT GA ACFT'), start: '2026-05-27 18:26 UTC', end: '2027-05-28 16:00 UTC' },
    ]);
    expect(r.caveats.join()).toContain('some aircraft only');
    expect((await status('HNL')).data.closureNotices).toHaveLength(2);
  });

  it('gives airspace programs to no airport', async () => {
    expect(parseFaaStatus(SAMPLE).unknownSections).toEqual([]);
    for (const { metrics } of data.scored) {
      expect(JSON.stringify((await status(metrics.code)).data)).not.toMatch(/FCA[A-Z]{2}\d|airspace/i);
    }
  });

  it('matches on the FAA code, not on the BTS code', async () => {
    const differs = data.scored.find((s) => s.metrics.faaCode && s.metrics.faaCode !== s.metrics.code)?.metrics;
    if (!differs) throw new Error('No airport with two codes');
    const list = (code: string) => respond(feed(GROUND_STOP.replace('BOS', code)));
    expect((await status(differs.code, list(differs.faaCode ?? ''))).data.groundStops).toHaveLength(1);
    expect((await status(differs.code, list(differs.code))).data.groundStops).toHaveLength(0);
  });

  it.each<[string, typeof fetch, number?]>([
    ['a timeout', vi.fn(async () => Promise.reject(new DOMException('late', 'TimeoutError')))],
    ['HTTP 503', respond('busy', 503)],
    ['broken XML', respond(SAMPLE.slice(0, 3000))],
    ['a web page', respond('<!doctype html><html><body>Website Unavailable</body></html>')],
    ['an empty answer', respond('')],
    ['a missing value', respond(feed(GROUND_STOP.replace('<Reason>snow</Reason>', '')))],
    ['a renamed element', respond(feed(GROUND_STOP.replaceAll('Program>', 'Stop>')))],
    ['no update time', respond('<AIRPORT_STATUS_INFORMATION/>')],
    ['an old update', respond(SAMPLE), UPDATED + 31 * 60_000],
  ])('says that the status is unknown after %s, and never that there are no delays', async (_label, get, now) => {
    const r = await status('BOS', get, now);
    expect(r).toEqual({ ok: false, reason: expect.stringContaining('This does not mean that there are no delays') });
    expect(get).toHaveBeenCalledTimes(1);
  });

  it('rejects unknown and foreign airports without calling the FAA', async () => {
    const get = respond(SAMPLE);
    expect((await status('ZZZZ', get)).ok).toBe(false);
    expect((await status('LHR', get)).ok).toBe(false);
    expect(get).not.toHaveBeenCalled();
  });
});

describe('createLiveStatus', () => {
  it('calls the fixed address with a time limit, and shares one answer for 60 seconds', async () => {
    const get = respond(SAMPLE);
    let now = UPDATED;
    const live = createLiveStatus({ fetch: get, now: () => now });
    await Promise.all([live(), live()]);
    now += 59_000;
    await live();
    expect(get).toHaveBeenCalledTimes(1);
    expect(get).toHaveBeenCalledWith('https://nasstatus.faa.gov/api/airport-status-information', expect.objectContaining({ signal: expect.any(AbortSignal) }));
    now += 2_000;
    await live();
    expect(get).toHaveBeenCalledTimes(2);
  });
});

it('changes no score and no rank', async () => {
  const rank = async () => {
    const tools = createTools(data, undefined, createLiveStatus({ fetch: respond(SAMPLE), now: () => UPDATED })) as unknown as Record<string, { execute(v: unknown): Promise<Any> }>;
    const before = await tools.rank_airports?.execute({ limit: 25 });
    expect((await tools.current_faa_status?.execute({ code: 'SFO' })).data.delayListed).toBe(true);
    return [before, await tools.rank_airports?.execute({ limit: 25 })];
  };
  const [before, after] = await rank();
  expect(after).toEqual(before);
});
