export interface AirportEvent {
  code: string;
  /** First and last month in which the event can affect the data. */
  from: string;
  to: string;
  text: string;
  url: string;
}

/**
 * Official events that explain figures at one airport. Only events confirmed at the FAA are listed, so an airport
 * without an entry may still have had one. The comparison of delays with the year before covers every airport.
 */
export const EVENTS: readonly AirportEvent[] = [
  {
    code: 'SFO',
    from: '2026-03',
    to: '2026-09',
    text: 'In March 2026 the FAA stopped side-by-side landings on the parallel runways at SFO, and repaving took the 2 north-south runways out of service for about 6 months. Both reduced the number of landings, so later delays and traffic partly reflect these works.',
    url: 'https://www.faa.gov/newsroom/statements/general-statements',
  },
];
