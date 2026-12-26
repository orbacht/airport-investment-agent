/**
 * Official limits on flights or passengers, each read in the linked document in December 2026.
 * The list covers limits we confirmed at the source. It is not a complete list of US airport rules.
 */
export interface OperatingLimit {
  code: string;
  /** "local" rules protect the community. "federal" limits exist because runways or airspace are congested. */
  kind: 'local' | 'federal';
  summary: string;
  /** Total passengers a year, arriving and departing. */
  annualPassengers?: number;
  url: string;
}

export const OPERATING_LIMITS: readonly OperatingLimit[] = [
  {
    code: 'SNA',
    kind: 'local',
    summary:
      'A settlement agreement limits the airport to 12.2 million or 12.5 million passengers a year from 2026 through 2030. The higher limit applies if traffic reached 11.21 million between 2021 and 2025 and certain mitigation measures are met. The airport reported 11.74 million in 2023, so we use 12.5 million, but we could not confirm the mitigation measures.',
    // The 2023 count, 11,741,325: https://ocair.com/news/2024/01/25/statistics-december-2023
    annualPassengers: 12_500_000,
    url: 'https://www.ocair.com/about/administration/settlement-agreement/key-provisions-settlement-agreement/',
  },
  {
    code: 'LGB',
    kind: 'local',
    summary:
      'A city noise ordinance allows 58 airline flight slots a day. Airlines averaged 41 flights a day from October 2025 to September 2026.',
    url: 'https://www.longbeach.gov/globalassets/city-manager/media-library/documents/memos-to-the-mayor-tabbed-file-list-folders/2026/december-17--2026---long-beach-airport---air-carrier-noise-budget---noise-year-2025-2026',
  },
  {
    code: 'JFK',
    kind: 'federal',
    summary: 'The FAA limits scheduled flights to 81 per hour from 6 a.m. to 10:59 p.m., through 28 October 2028.',
    url: 'https://www.federalregister.gov/documents/2026/06/23/2026-12591/operating-limitations-at-john-f-kennedy-international-airport',
  },
  {
    code: 'LGA',
    kind: 'federal',
    summary: 'The FAA limits scheduled flights to 71 per hour in controlled hours, through 28 October 2028.',
    url: 'https://www.federalregister.gov/documents/2026/06/23/2026-12592/operating-limitations-at-new-york-laguardia-airport',
  },
  {
    code: 'EWR',
    kind: 'federal',
    summary: 'The FAA limits flights to 72 per hour (36 arrivals and 36 departures), through 30 October 2027.',
    url: 'https://www.federalregister.gov/documents/2026/06/23/2026-12589/operating-limitations-at-newark-liberty-international-airport',
  },
  {
    code: 'ORD',
    kind: 'federal',
    summary:
      'The FAA limits scheduled flights. The order set 2,708 a day for summer 2026 and was extended through 30 October 2027.',
    url: 'https://www.federalregister.gov/documents/2026/07/14/2026-14147/operating-limitations-at-chicago-ohare-international-airport',
  },
  {
    code: 'DCA',
    kind: 'federal',
    summary: 'Federal rules limit takeoffs and landings to a fixed number of slots per hour (14 CFR 93.123).',
    url: 'https://www.ecfr.gov/current/title-14/section-93.123',
  },
];
