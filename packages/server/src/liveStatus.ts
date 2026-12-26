import { DOMParser, type Element } from '@xmldom/xmldom';
import { z } from 'zod';

/**
 * Current delays and notices from the feed behind the FAA status page, nasstatus.faa.gov.
 *
 * No official documentation of the feed is published. The element names come from the FAA's own DTD
 * (www.fly.faa.gov/AirportStatus.dtd, now only in web archives) and match the responses seen in
 * December 2026. A response that does not fit is refused, so that a change in the feed is never
 * read as "no delays".
 */
const FEED_URL = 'https://nasstatus.faa.gov/api/airport-status-information';
const TIMEOUT_MS = 3_000;
const CACHE_MS = 60_000;
/** The feed is renewed about every minute. An older one no longer shows the current situation. */
const MAX_AGE_MS = 30 * 60_000;

const Text = z.string().trim().min(1).max(2_000);
const Range = z.object({ type: z.enum(['Arrival', 'Departure']), min: Text, max: Text, trend: Text });

const Status = z.object({
  updateTime: Text,
  groundStops: z.array(z.object({ faaCode: Text, reason: Text, endTime: Text })),
  groundDelays: z.array(z.object({ faaCode: Text, reason: Text, average: Text, maximum: Text })),
  delays: z.array(z.object({ faaCode: Text, reason: Text, ranges: z.array(Range).min(1).max(2) })),
  /** The feed calls these "Airport Closures", but many apply to some aircraft only. */
  notices: z.array(z.object({ faaCode: Text, text: Text, start: Text, end: Text })),
  /** Sections that this code does not know. */
  unknownSections: z.array(Text),
});
export type FaaStatus = z.infer<typeof Status>;

export type LiveStatus = { ok: true; status: FaaStatus } | { ok: false; reason: string };
export type LiveStatusSource = () => Promise<LiveStatus>;

/** These programs apply to airspace, so they are never given to one airport. */
const AIRSPACE_LISTS = ['Airspace_Flow_List', 'CTOP_List'];

export function parseFaaStatus(xml: string): FaaStatus {
  const document = new DOMParser({
    onError: (_level, message) => {
      throw new Error(message);
    },
  }).parseFromString(xml, 'text/xml');
  const root = document.documentElement;
  if (root?.nodeName !== 'AIRPORT_STATUS_INFORMATION') throw new Error('Unexpected root element');

  const found: z.input<typeof Status> = {
    updateTime: text(root, 'Update_Time'), groundStops: [], groundDelays: [], delays: [], notices: [], unknownSections: [],
  };
  for (const section of children(root)) {
    if (section.nodeName === 'Update_Time' || section.nodeName === 'Dtd_File') continue;
    const lists = section.nodeName === 'Delay_type' ? children(section).filter((e) => e.nodeName !== 'Name') : [section];
    for (const list of lists) {
      switch (list.nodeName) {
        case 'Ground_Stop_List':
          for (const e of items(list, 'Program')) {
            found.groundStops.push({ faaCode: text(e, 'ARPT'), reason: text(e, 'Reason'), endTime: text(e, 'End_Time') });
          }
          break;
        case 'Ground_Delay_List':
          for (const e of items(list, 'Ground_Delay')) {
            found.groundDelays.push({ faaCode: text(e, 'ARPT'), reason: text(e, 'Reason'), average: text(e, 'Avg'), maximum: text(e, 'Max') });
          }
          break;
        case 'Arrival_Departure_Delay_List':
          for (const e of items(list, 'Delay')) {
            const ranges = children(e).filter((c) => c.nodeName === 'Arrival_Departure').map((r) => ({
              type: r.getAttribute('Type') as 'Arrival' | 'Departure', min: text(r, 'Min'), max: text(r, 'Max'), trend: text(r, 'Trend'),
            }));
            found.delays.push({ faaCode: text(e, 'ARPT'), reason: text(e, 'Reason'), ranges });
          }
          break;
        case 'Airport_Closure_List':
          for (const e of items(list, 'Airport')) {
            const notice = text(e, 'Reason');
            const dates = noticeDates(notice);
            found.notices.push({ faaCode: text(e, 'ARPT'), text: notice, start: dates?.start ?? text(e, 'Start'), end: dates?.end ?? text(e, 'Reopen') });
          }
          break;
        default:
          if (!AIRSPACE_LISTS.includes(list.nodeName)) found.unknownSections.push(list.nodeName);
      }
    }
  }
  return Status.parse(found);
}

const children = (parent: Element): Element[] => [...parent.childNodes].filter((n): n is Element => n.nodeType === 1);

/** All entries of a list. Another element would mean that the format has changed. */
function items(list: Element, name: string): Element[] {
  const found = children(list);
  if (found.some((e) => e.nodeName !== name)) throw new Error(`Unexpected element in ${list.nodeName}`);
  return found;
}

/** The text of the only child with this name. An empty result is refused by the schema. */
function text(parent: Element, name: string): string {
  const [first, ...more] = children(parent).filter((e) => e.nodeName === name);
  if (more.length > 0) throw new Error(`${name} appears twice in ${parent.nodeName}`);
  return first?.textContent ?? '';
}

/**
 * The feed gives dates without a year, so a notice that ends next year looks as if it ends soon.
 * The notice text usually closes with both times as YYMMDDhhmm in UTC.
 */
function noticeDates(notice: string): { start: string; end: string } | null {
  const [, start, end] = /\b(\d{10})-(\d{10})$/.exec(notice.trim()) ?? [];
  if (!start || !end) return null;
  const date = (d: string) => `20${d.slice(0, 2)}-${d.slice(2, 4)}-${d.slice(4, 6)} ${d.slice(6, 8)}:${d.slice(8, 10)} UTC`;
  return { start: date(start), end: date(end) };
}

const unavailable = (why: string): LiveStatus => ({
  ok: false,
  reason: `Live FAA status is not available: ${why}. This does not mean that there are no delays. Say that the current status is unknown.`,
});

/** One shared answer for all users, kept for 60 seconds. A failure is kept too, so the feed is never called again at once. */
export function createLiveStatus(options: { fetch?: typeof fetch; now?: () => number } = {}): LiveStatusSource {
  const get = options.fetch ?? fetch;
  const now = options.now ?? Date.now;
  let cached: { at: number; result: Promise<LiveStatus> } | undefined;

  async function load(): Promise<LiveStatus> {
    let xml: string;
    try {
      const response = await get(FEED_URL, { signal: AbortSignal.timeout(TIMEOUT_MS), redirect: 'error' });
      if (!response.ok) return unavailable(`the FAA service answered with error ${response.status}`);
      xml = await response.text();
    } catch {
      return unavailable('the FAA service did not answer in time');
    }
    try {
      const status = parseFaaStatus(xml);
      const age = now() - Date.parse(status.updateTime);
      if (!Number.isFinite(age)) return unavailable('the FAA service gave no valid update time');
      if (age > MAX_AGE_MS) return unavailable(`the last FAA update is old (${status.updateTime})`);
      return { ok: true, status };
    } catch {
      return unavailable('the FAA service answered in a format that we cannot read');
    }
  }

  return () => {
    if (!cached || now() - cached.at >= CACHE_MS) cached = { at: now(), result: load() };
    return cached.result;
  };
}
