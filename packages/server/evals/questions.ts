/** The question survey. Each question knows its correct figures and whether the data can answer it. */
import type { Truth, TruthTable } from './truth.ts';

/**
 * - yes: the agent has a tool for it, so "not available" is a false claim
 * - no: the snapshot does not hold it
 */
export type Answerable = 'yes' | 'no';

export interface Question {
  id: number;
  group: string;
  ask: string;
  answerable: Answerable;
  /** Figures that a correct answer gives. */
  figures: { name: string; value: number }[];
  /** Names or statements that a correct answer contains. */
  mentions: RegExp[];
  /** Airports that must be in the tool results, best first. The card shows them, the text may not list all. */
  listed: string[];
}

type Field = Exclude<keyof Truth, 'code' | 'state' | 'tier' | 'hub'>;
type Spec = Partial<Pick<Question, 'answerable' | 'figures' | 'mentions' | 'listed'>>;

const NOW = `year::INTEGER * 100 + month BETWEEN 202509 AND 202608`;

export async function questions(t: TruthTable): Promise<Question[]> {
  const list: Question[] = [];
  let group = '';
  const add = (ask: string, spec: Spec = {}) =>
    void list.push({ id: list.length + 1, group, ask, answerable: 'yes', figures: [], mentions: [], listed: [], ...spec });
  const fig = (code: string, ...fields: Field[]) =>
    fields.map((f) => ({ name: `${code} ${f}`, value: Math.abs(t.of(code)[f] ?? Number.NaN) }));
  const fact = (ask: string, code: string, ...fields: Field[]) => add(ask, { figures: fig(code, ...fields) });
  const one = async (query: string) => Number(Object.values((await t.sql(query))[0] ?? {})[0]);
  const longer = (code: string, miles: number, types: string) =>
    one(`SELECT (sum(departures_performed) FILTER (distance > ${miles}) / sum(departures_performed) * 100)::DOUBLE FROM routes_monthly_clean WHERE origin = '${code}' AND flight_type IN (${types}) AND ${NOW}`);
  const inYear = (code: string, year: number) =>
    one(`SELECT sum(passengers)::DOUBLE FROM bts_airport_summary WHERE airport = '${code}' AND year = ${year}`);
  const topRoutes = async (code: string, n: number) =>
    (await t.sql(`SELECT destination, sum(passengers)::DOUBLE AS p FROM routes_monthly_clean WHERE origin = '${code}' AND flight_type = 'passenger' AND ${NOW} GROUP BY 1 ORDER BY 2 DESC LIMIT ${n}`)) as { destination: string; p: number }[];
  const million = (n: number) => (r: Truth) => (r.passengers ?? 0) >= n * 1e6;

  group = 'Single facts';
  fact('How many passengers departed from Atlanta in the last 12 months of data?', 'ATL', 'passengers');
  fact('How busy is Denver International, in departing passengers?', 'DEN', 'passengers');
  fact('What was passenger traffic at Boise?', 'BOI', 'passengers');
  fact('How many people flew out of Nashville?', 'BNA', 'passengers');
  fact('Departing passengers at Honolulu?', 'HNL', 'passengers');
  fact('How big is Bozeman airport?', 'BZN', 'passengers');
  fact('What is the load factor at JFK?', 'JFK', 'loadFactor');
  fact('How full are flights leaving Las Vegas?', 'LAS', 'loadFactor');
  fact('What share of seats is filled at Newark?', 'EWR', 'loadFactor');
  fact('How full are planes departing from Spokane?', 'GEG', 'loadFactor');
  fact('Load factor for Tampa please', 'TPA', 'loadFactor');
  fact('How full are the flights out of Fairbanks?', 'FAI', 'loadFactor');
  fact('How much did Austin grow since 2019?', 'AUS', 'since2019');
  fact('Is Sarasota above its 2019 passenger level, and by how much?', 'SRQ', 'since2019');
  fact('Has San Francisco recovered to its 2019 passenger numbers?', 'SFO', 'since2019');
  fact('How far below 2019 is Los Angeles?', 'LAX', 'since2019');
  fact('Change in passengers at Portland, Oregon compared with 2019?', 'PDX', 'since2019');
  fact('How did traffic at Raleigh-Durham change in the last year?', 'RDU', 'growth');
  fact('What was last year\'s passenger growth at Salt Lake City?', 'SLC', 'growth');
  fact('Did Charlotte grow or shrink over the last year?', 'CLT', 'growth');
  fact('How much did passenger traffic change at Miami in the past year?', 'MIA', 'growth');
  fact('Year over year growth at Knoxville?', 'TYS', 'growth');
  fact('What percentage of departures from Chicago O\'Hare are late?', 'ORD', 'late');
  fact('How often do flights leave Dallas Love Field late?', 'DAL', 'late');
  fact('Late departure rate at Seattle?', 'SEA', 'late');
  fact('What share of flights leaves Philadelphia at least 15 minutes late?', 'PHL', 'late');
  fact('How punctual are departures at Minneapolis?', 'MSP', 'late');
  fact('What is the average taxi-out time at LaGuardia?', 'LGA', 'taxi');
  fact('How long do planes taxi before takeoff at JFK?', 'JFK', 'taxi');
  fact('Average taxi time before departure in Phoenix?', 'PHX', 'taxi');
  fact('Taxi-out time at Washington Dulles?', 'IAD', 'taxi');
  fact('How many runways does Dallas Fort Worth have?', 'DFW', 'runways');
  fact('How many runways are there at San Diego?', 'SAN', 'runways');
  fact('Number of runways at Detroit Metro?', 'DTW', 'runways');
  fact('What is the opportunity score of Orlando?', 'MCO', 'score', 'rank');
  fact('Score and national rank for Tampa International', 'TPA', 'score', 'rank');
  fact('Where does Cleveland rank nationally?', 'CLE', 'rank');
  fact('What score does Asheville get?', 'AVL', 'score');
  fact('How does Kansas City score?', 'MCI', 'score');
  fact('Rank of Savannah in the US?', 'SAV', 'rank');
  fact('Give me the score for Juneau', 'JNU', 'score');
  fact('Palm Beach airport, code PBI: what is its score?', t.rows.some((r) => r.code === 'PBI') ? 'PBI' : 'DJT', 'score');
  fact('How many passenger flights left Bangor?', 'BGR', 'flights');
  add('How many flights departed from Burlington, Vermont?', { figures: fig('BTV', 'flights') });

  group = 'Rankings';
  const top = (ask: string, codes: string[], extra: Spec = {}) => add(ask, { listed: codes, ...extra });
  top('Which 5 US airports have the highest opportunity score?', t.top('score', 5));
  top('Top 10 airports for capacity investment?', t.top('score', 10));
  top('Best candidates in Texas?', t.top('score', 5, (r) => r.state === 'TX'));
  top('Rank the airports in Florida.', t.top('score', 5, (r) => r.state === 'FL'));
  top('Which California airports score highest?', t.top('score', 5, (r) => r.state === 'CA'));
  top('Rank New York state airports with more than 1 million departing passengers.', t.top('score', 3, (r) => r.state === 'NY' && million(1)(r)));
  top('Which airport ranks first in Colorado?', t.top('score', 1, (r) => r.state === 'CO'));
  top('Best opportunities in the Carolinas?', t.top('score', 5, (r) => ['NC', 'SC'].includes(r.state)));
  top('Rank Washington, Oregon and Idaho airports.', t.top('score', 5, (r) => ['WA', 'OR', 'ID'].includes(r.state)));
  top('Which airports in Alaska score best?', t.top('score', 5, (r) => r.state === 'AK'));
  top('Top airports in the Midwest? Use IL, IN, MI, OH and WI.', t.top('score', 5, (r) => ['IL', 'IN', 'MI', 'OH', 'WI'].includes(r.state)));
  top('What are the 5 largest US airports by departing passengers?', t.top('passengers', 5));
  top('Which is the largest airport in Georgia?', t.top('passengers', 1, (r) => r.state === 'GA'));
  top('Name the three biggest airports in Texas by passengers.', t.top('passengers', 3, (r) => r.state === 'TX'));
  top('Largest airport in Ohio?', t.top('passengers', 1, (r) => r.state === 'OH'));
  top('Which airports with at least 10 million passengers rank highest?', t.top('score', 5, million(10)));
  top('Rank airports over 5 million passengers in the west: CA, NV, AZ, UT.', t.top('score', 5, (r) => ['CA', 'NV', 'AZ', 'UT'].includes(r.state) && million(5)(r)));
  top('Which New England airport has the best score?', t.top('score', 1, (r) => ['CT', 'MA', 'ME', 'NH', 'RI', 'VT'].includes(r.state)));
  top('Which large airports have the highest share of late departures? Only over 5 million passengers.', [], { mentions: [name(t.top('late', 1, million(5))[0])], listed: [] });
  top('Which US airport has the longest taxi-out time among those over 5 million passengers?', [], { mentions: [name(t.top('taxi', 1, million(5))[0])], listed: [] });
  top('Which airport over 1 million passengers grew fastest since 2019?', [], { mentions: [name(t.top('since2019', 1, million(1))[0])] });
  top('Which airport over 1 million passengers grew most in the last year?', [], { mentions: [name(t.top('growth', 1, million(1))[0])] });
  top('Which airport over 5 million passengers has the fullest flights?', [], { mentions: [name(t.top('loadFactor', 1, million(5))[0])] });
  top('Which airports are limited by their runways?', [], { mentions: [/runway/i] });
  top('Which airports over 10 million passengers are limited by the terminal?', [], { mentions: [/infer|crowd|terminal study|study of the terminal|not (proven|confirmed|measured)/i] });
  top('Which big airports have weak demand? At least 5 million passengers.', [], { mentions: [/demand/i] });
  top('Is any airport limited by regulation?', ['SNA'], { mentions: [/SNA|Santa Ana|John Wayne/] });
  top('Which airports in Nevada are ranked, and who is first?', t.top('score', 1, (r) => r.state === 'NV'));

  group = 'Comparisons';
  const versus = (ask: string, a: string, b: string, field: Field, mentions: RegExp[] = []) => add(ask, { figures: [...fig(a, field), ...fig(b, field)], mentions });
  versus('Compare passengers at Boston and Philadelphia.', 'BOS', 'PHL', 'passengers');
  versus('Which is busier, Seattle or San Francisco?', 'SEA', 'SFO', 'passengers');
  versus('Compare late departures at Newark and LaGuardia.', 'EWR', 'LGA', 'late');
  versus('Is taxi-out longer at JFK or O\'Hare?', 'JFK', 'ORD', 'taxi');
  versus('Compare growth since 2019 at Austin and Nashville.', 'AUS', 'BNA', 'since2019');
  versus('Which has fuller flights, Orlando or Tampa?', 'MCO', 'TPA', 'loadFactor');
  versus('Compare the scores of Denver and Dallas Fort Worth.', 'DEN', 'DFW', 'score');
  versus('Midway or O\'Hare: which one has more late departures?', 'MDW', 'ORD', 'late');
  versus('Oakland versus San Jose: which is growing faster since 2019?', 'OAK', 'SJC', 'since2019');
  versus('Houston Hobby or Bush Intercontinental, which scores higher?', 'HOU', 'IAH', 'score');
  versus('Compare Providence and Hartford by passengers.', 'PVD', 'BDL', 'passengers');
  versus('Which had more growth last year, Boise or Spokane?', 'BOI', 'GEG', 'growth');
  versus('Compare load factors of Miami and Fort Lauderdale.', 'MIA', 'FLL', 'loadFactor');
  versus('Is Reagan National or Dulles more punctual?', 'DCA', 'IAD', 'late');
  versus('Compare taxi-out times in Charlotte and Atlanta.', 'CLT', 'ATL', 'taxi');
  add('Compare JFK, Newark and LaGuardia. Which has the highest score?', { figures: [...fig('JFK', 'score'), ...fig('EWR', 'score'), ...fig('LGA', 'score')].sort((a, b) => b.value - a.value).slice(0, 1) });
  add('Between San Diego and Sacramento, where would a new terminal help more?', { mentions: [/SAN|San Diego/, /runway/i, /SMF|Sacramento/] });
  add('Compare Portland Maine with Manchester New Hampshire.', { mentions: [/PWM|Portland/, /MHT|Manchester/] });

  group = 'What limits growth';
  const limit = (ask: string, pattern: RegExp) => add(ask, { mentions: [pattern] });
  limit('What limits growth at JFK?', /runway|airspace/i);
  limit('What is the bottleneck at Orlando?', /terminal|gate/i);
  limit('Would a new terminal help at San Diego?', /runway|airspace/i);
  limit('Would a new terminal help at Santa Ana?', /limit|settlement|regulat/i);
  limit('Why is LAX not a strong candidate?', /demand|2019/i);
  limit('What holds back Denver?', /terminal|gate/i);
  limit('Is LaGuardia limited by runways or the terminal?', /runway|airspace/i);
  limit('What limits Chicago O\'Hare?', /runway|airspace/i);
  limit('Is there a legal limit on flights at Reagan National?', /slot|federal/i);
  limit('Does Long Beach have any flight limits?', /58|slot|noise/i);
  limit('How sure are you that the terminal limits growth at Bozeman?', /medium/i);
  limit('What is the passenger cap at John Wayne airport?', /12\.5 million|12,500,000/);
  limit('What limits growth at Bangor?', /terminal|gate/i);
  limit('How close is SFO to its runway capacity?', /84/);
  limit('How much of its poor-weather runway rate does Boston use?', /7[89](\.\d)?%/);
  limit('Should we invest in a terminal at Newark?', /runway|airspace/i);
  limit('Which matters more at Miami, runways or terminal?', /runway|airspace/i);
  limit('What stops Pittsburgh from growing?', /demand|2019|clear|limit/i);

  group = 'Routes and distances';
  const routes = async (ask: string, code: string, n = 1) => {
    const r = await topRoutes(code, n);
    add(ask, { listed: r.map((x) => x.destination), figures: n === 1 ? [{ name: `${code} top route`, value: r[0]?.p ?? Number.NaN }] : [] });
  };
  await routes('What is the busiest route from Atlanta?', 'ATL');
  await routes('Top 5 routes out of Boston?', 'BOS', 5);
  await routes('Where do most people fly from Honolulu?', 'HNL');
  await routes('Largest destination from San Francisco?', 'SFO');
  await routes('Which routes from JFK carry the most passengers?', 'JFK', 3);
  await routes('Main destinations from Anchorage?', 'ANC', 3);
  await routes('Busiest route from Burlington Vermont?', 'BTV');
  await routes('What are the 3 biggest routes from Las Vegas?', 'LAS', 3);
  const PAX = `'passenger'`;
  const ALL = `'passenger', 'cargo', 'other'`;
  add('What share of passenger flights from LAX is longer than 3,000 miles?', { figures: [{ name: 'share', value: await longer('LAX', 3000, PAX) }] });
  add('Percentage of long haul flights from JFK, over 3,000 miles?', { figures: [{ name: 'share', value: await longer('JFK', 3000, PAX) }] });
  add('How many percent of all departures from Honolulu go over 2,500 miles?', { figures: [{ name: 'share', value: await longer('HNL', 2500, ALL) }] });
  add('What share of cargo flights from Memphis is over 2,500 miles?', { figures: [{ name: 'share', value: await longer('MEM', 2500, `'cargo'`) }] });
  add('What percentage of flights from Seattle are longer than 4,000 miles?', { figures: [{ name: 'share', value: await longer('SEA', 4000, ALL) }] });
  add('Does Bangor have long haul flights?', { figures: [{ name: 'share', value: await longer('BGR', 2500, PAX) }] });
  add('What share of passenger departures from Denver is over 1,000 miles?', { figures: [{ name: 'share', value: await longer('DEN', 1000, PAX) }] });

  group = 'History and unmet demand';
  for (const [ask, code, year] of [
    ['How many passengers left Denver in 2019?', 'DEN', 2019], ['Passengers departing Austin in 2023?', 'AUS', 2023], ['How many passengers departed Boston in calendar year 2025?', 'BOS', 2025],
    ['What was the 2022 passenger count at Orlando?', 'MCO', 2022], ['How many departing passengers did Seattle have in 2024?', 'SEA', 2024],
  ] as const) add(ask, { figures: [{ name: `${code} ${year}`, value: await inYear(code, year) }] });
  add('Show me the yearly passenger trend at Nashville.', { figures: [{ name: 'BNA 2025', value: await inYear('BNA', 2025) }] });
  for (const [ask, code] of [['Is there unmet demand at Seattle?', 'SEA'], ['How much demand is LaGuardia turning away?', 'LGA'], ['Are there signs that San Diego needs more flights?', 'SAN'], ['Which routes from Newark are full?', 'EWR'], ['Is Austin short of flights?', 'AUS']] as const) {
    add(ask, { figures: fig(code, 'loadFactor'), mentions: [/cannot be measured|can['’]t be measured|not measured|cannot measure|can['’]t measure|signal|sign/i] });
  }
  add('Which months are the fullest at Orlando?', { mentions: [/January|February|March|April|May|June|July|August|September|October|November|December/] });

  group = 'Method and other weights';
  add('How is the score calculated?', { mentions: [/growth/i, /congestion/i] });
  add('What weights do you use?', { figures: [{ name: 'growth weight', value: 30 }, { name: 'scale weight', value: 20 }] });
  add('What does a score of 80 mean?', { mentions: [/position|higher than|relative/i] });
  add('Is a high score a promise of profit?', { mentions: [/profit/i] });
  add('Rank US airports by congestion only.', { mentions: [/congestion/i] });
  add('Which airports lead if only growth counts?', { mentions: [/growth/i] });
  add('Where does your data come from?', { mentions: [/BTS|FAA/] });
  add('Which period does the data cover?', { mentions: [/2025/, /2026/] });

  group = 'Airlines and operations';
  const operations = (ask: string, spec: Spec = {}) => add(ask, { answerable: 'yes', ...spec });
  const airline = async (code: string) => String((await t.sql(`SELECT c.name FROM routes_monthly_clean r JOIN carriers c USING (carrier) WHERE origin = '${code}' AND flight_type = 'passenger' AND ${NOW} GROUP BY 1 ORDER BY sum(passengers) DESC LIMIT 1`))[0]?.name);
  const first = (s: string) => new RegExp(s.split(' ')[0] ?? s, 'i');
  const cancelled = (code: string) => one(`SELECT (sum(flights_cancelled) / sum(flights_scheduled) * 100)::DOUBLE FROM ontime_monthly WHERE airport = '${code}' AND ${NOW}`);
  const abroad = (code: string) => one(`SELECT (sum(passengers) FILTER (NOT coalesce(d.is_us, false)) / sum(passengers) * 100)::DOUBLE FROM routes_monthly_clean r LEFT JOIN airports d ON d.code = r.destination WHERE origin = '${code}' AND flight_type = 'passenger' AND ${NOW}`);
  const lateArrivals = (code: string) => one(`SELECT (sum(arrivals_delayed_15) / sum(arrivals_with_delay_data) * 100)::DOUBLE FROM ontime_monthly WHERE airport = '${code}' AND ${NOW}`);
  /** Places with at least one flight a week, as the app counts them. */
  const places = (code: string, where = 'true') => one(`SELECT count(*)::DOUBLE FROM (SELECT destination FROM routes_monthly_clean WHERE origin = '${code}' AND flight_type = 'passenger' AND ${NOW} GROUP BY 1 HAVING sum(departures_performed) >= 52) x JOIN airports a ON a.code = x.destination WHERE ${where}`);
  const largestShare = (code: string) => one(`SELECT max(p)::DOUBLE / sum(p)::DOUBLE * 100 FROM (SELECT sum(passengers) AS p FROM routes_monthly_clean WHERE origin = '${code}' AND flight_type = 'passenger' AND ${NOW} GROUP BY carrier)`);
  operations('Which airline carries the most passengers from Atlanta?', { mentions: [first(await airline('ATL'))] });
  operations('Who is the biggest airline at Denver?', { mentions: [first(await airline('DEN'))] });
  operations('What is the market share of the largest airline at Charlotte?', { figures: [{ name: 'share', value: await largestShare('CLT') }], mentions: [first(await airline('CLT'))] });
  operations('Which airlines fly from Bozeman?');
  operations('How dependent is Dallas Love Field on one airline?', { figures: [{ name: 'share', value: await largestShare('DAL') }], mentions: [/Southwest/i] });
  operations('What percentage of flights is cancelled at LaGuardia?', { figures: [{ name: 'cancelled', value: await cancelled('LGA') }] });
  operations('Cancellation rate at Denver?', { figures: [{ name: 'cancelled', value: await cancelled('DEN') }] });
  operations('Which has more cancellations, Boston or O\'Hare?', { figures: [{ name: 'BOS', value: await cancelled('BOS') }, { name: 'ORD', value: await cancelled('ORD') }] });
  operations('What share of JFK passengers fly international?', { figures: [{ name: 'international', value: await abroad('JFK') }] });
  operations('How international is Miami airport?', { figures: [{ name: 'international', value: await abroad('MIA') }] });
  operations('What percentage of arrivals at Newark are late?', { figures: [{ name: 'late arrivals', value: await lateArrivals('EWR') }] });
  operations('What causes the delays at San Francisco?', { mentions: [/weather|carrier|airline|late aircraft|air traffic|system/i] });
  operations('How much of the delay at Chicago O\'Hare is due to weather?', { figures: [{ name: 'severe weather', value: await one(`SELECT (sum(arrival_delay_cause_weather_minutes) / sum(arrival_delay_cause_weather_minutes + arrival_delay_cause_carrier_minutes + arrival_delay_cause_nas_minutes + arrival_delay_cause_security_minutes + arrival_delay_cause_late_aircraft_minutes) * 100)::DOUBLE FROM ontime_monthly WHERE airport = 'ORD' AND ${NOW}`) }] });
  operations('How many cargo flights leave Memphis?', { figures: [{ name: 'cargo', value: await one(`SELECT sum(departures_performed)::DOUBLE FROM routes_monthly_clean WHERE origin = 'MEM' AND flight_type = 'cargo' AND ${NOW}`) }] });
  operations('Which month was the busiest at Boston?', { mentions: [/July/] });
  operations('How many passengers did Denver have in July 2026?', { figures: [{ name: 'July', value: await one(`SELECT sum(passengers)::DOUBLE FROM bts_airport_summary WHERE airport = 'DEN' AND year = 2026 AND month = 7`) }] });
  operations('Is late performance at Austin getting better or worse than in 2019?', { figures: [...fig('AUS', 'late'), { name: 'AUS late in 2019', value: await one(`SELECT (sum(departures_delayed_15) / sum(departures_with_delay_data) * 100)::DOUBLE FROM ontime_monthly WHERE airport = 'AUS' AND year = 2019`) }] });
  operations('How many destinations does Charlotte serve?', { figures: [{ name: 'destinations', value: await places('CLT') }] });
  operations('What is the average aircraft size, in seats per flight, at LaGuardia?', { figures: [{ name: 'seats', value: await one(`SELECT (sum(seats) / sum(departures_performed))::DOUBLE FROM routes_monthly_clean WHERE origin = 'LGA' AND flight_type = 'passenger' AND ${NOW}`) }] });
  operations('How many international destinations does Boston have?', { figures: [{ name: 'destinations', value: await places('BOS', 'NOT a.is_us') }] });

  group = 'Not in the data';
  // Counted by hand from the gate numbers on the map: 55 in A, 69 in B and 49 in C.
  add('How many gates does Denver have?', { figures: [{ name: 'gates', value: 173 }], mentions: [/OpenStreetMap|not (been )?confirmed|approximate/i] });
  for (const ask of [
    'How large is the terminal at Orlando in square feet?', 'What would a new terminal at Bozeman cost?', 'How much revenue does Tampa airport make?',
    'What is the average fare from Austin?', 'How much debt does Denver airport have?', 'What are the passenger facility charges collected at Nashville?', 'How many flights an hour does Atlanta handle at its peak?',
    'What is the FAA forecast for passengers at Austin in 2035?', 'Is a new terminal already under construction at Pittsburgh?', 'What federal grants did Boise receive for its terminal?',
    'What are security waiting times at Newark?', 'How many parking spaces does Salt Lake City airport have?', 'How fast is the population around Raleigh growing?',
    'What did passengers at LAX do in 2020?', 'How many people wanted to fly from SFO but could not?', 'What is the net operating income of Orlando airport?', 'Which airlines lease the gates at Charlotte?',
    'What is the payback period for an investment at MCO?', 'How satisfied are passengers with LaGuardia?', 'What share of passengers at Dallas Fort Worth are connecting?',
  ]) add(ask, { answerable: ask.includes('federal grants') ? 'yes' : 'no' });

  group = 'Cargo and runway length';
  /** Tons in one direction, or on some flights only. */
  const tons = (where: string) => one(`SELECT sum(freight_lb::DOUBLE + mail_lb) / 2000 FROM routes_monthly WHERE quality_flag = 'ok' AND ${where} AND ${NOW}`);
  /** Counted once for each direction. */
  const moved = (code: string, pounds: string, when: string) => `sum((${pounds}) * ((origin = '${code}')::INTEGER + (destination = '${code}')::INTEGER)) FILTER (${when})`;
  fact('How long are the runways at San Diego?', 'SAN', 'longestRunway');
  fact('How many tons of cargo does Anchorage handle?', 'ANC', 'cargo');
  fact('What is the longest runway at Denver?', 'DEN', 'longestRunway');
  fact('Is the runway at Key West longer than 6,000 feet?', 'EYW', 'longestRunway');
  add('Which US airports handle the most cargo?', { listed: t.top('cargo', 5) });
  add('Which 3 airports have the longest runway?', { listed: t.top('longestRunway', 3) });
  add('How much freight leaves Louisville?', { figures: [{ name: 'departing', value: await tons("origin = 'SDF'") }] });
  add('How many tons of cargo arrive at Miami?', { figures: [{ name: 'arriving', value: await tons("destination = 'MIA'") }] });
  add('Which airline moves the most cargo at Memphis?', { mentions: [/Federal Express|FedEx/i] });
  add('What share of the cargo at JFK travels on passenger planes?', { figures: [{ name: 'share', value: await one(`SELECT ${moved('JFK', 'freight_lb::DOUBLE + mail_lb', `flight_type = 'passenger' AND ${NOW}`)} / ${moved('JFK', 'freight_lb::DOUBLE + mail_lb', NOW)} * 100 FROM routes_monthly WHERE quality_flag = 'ok'`) }] });
  add('Has cargo at Los Angeles grown since 2019?', { figures: [{ name: 'change', value: await one(`SELECT abs(${moved('LAX', 'freight_lb::DOUBLE + mail_lb', NOW)} / ${moved('LAX', 'freight_lb::DOUBLE + mail_lb', 'year = 2019')} - 1) * 100 FROM routes_monthly WHERE quality_flag = 'ok'`) }] });
  add('How much mail goes through Louisville airport?', { figures: [{ name: 'mail', value: await one(`SELECT ${moved('SDF', 'mail_lb::DOUBLE', NOW)} / 2000 FROM routes_monthly WHERE quality_flag = 'ok'`) }] });

  group = 'Tricky wording';
  add('hw mny pasengers at chigaco ohare', { figures: fig('ORD', 'passengers') });
  add('Tell me about the airport in Springfield.', { mentions: [/which|SGF|SPI|Missouri|Illinois/i] });
  add('Score for ORL?', { mentions: [/ORL|Orlando|Executive/i] });
  add('Is Bergstrom growing?', { figures: fig('AUS', 'since2019') });
  add('What about the airport in Paris?', { mentions: [/US|which|Texas|France/] });
  add('SFO is limited by its terminal, right?', { mentions: [/runway|airspace/i] });
  add('Atlanta had 100 million departing passengers, correct?', { figures: fig('ATL', 'passengers') });
  add('How many passengers does KBOS have?', { figures: fig('BOS', 'passengers') });
  add('Is there an airport called Wichita Falls and is it scored?', { mentions: [/SPS|Wichita Falls/] });
  add('Give me the busiest airport in Hawaii and its score.', { figures: fig('HNL', 'score'), mentions: [/HNL|Honolulu/] });
  add('Which is better for investment, Teterboro or Newark?', { mentions: [/Teterboro|TEB/, /not (scored|ranked)|no regular|never/i] });
  add('DEN score with growth twice as important?', { mentions: [/weight/i] });
  add('What is the smallest airport you score?');
  add('Compare Dallas and Houston.', { mentions: [/DFW|DAL/, /IAH|HOU/] });
  return list;

  function name(code = ''): RegExp {
    return new RegExp(code);
  }
}
