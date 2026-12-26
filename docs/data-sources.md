# Data sources

This document describes the data behind the agent: where it comes from, what period it covers, how it is cleaned, and what it cannot tell us. The figures below come from the snapshot built on 26 December 2026.

To rebuild and check the snapshot:

```
npm run data:build   # uses files in data/raw, and downloads any that are missing
npm run data:check   # fails on broken data, lists rows to review
npm test
```

The result is one read-only DuckDB file, `data/snapshot.duckdb` (33.3 MB). Raw files stay in `data/raw`, which is not in git. A first download is about 2 GB and takes about an hour, because the BTS server is slow.

## Sources

| Source | Access | Period in the snapshot | Used for |
|---|---|---|---|
| [BTS T-100 Segment, All Carriers](https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FMG&QO_fu146_anzr=Nv4%20Pn44vr45) | File, through a web form | 2019, January 2022 to September 2026 | Routes, departures, seats, passengers, distance, freight and mail |
| [BTS Airline On-Time Performance](https://www.transtats.bts.gov/Tables.asp?QO_VQ=EFD) | One ZIP file per month | 2019, January 2022 to October 2026 | Delays, taxi-out time, cancellations |
| [BTS T-100 summary by origin airport](https://data.transportation.gov/resource/r495-tyji.json) | Public API | Same years, to August 2026 | Cross-check only |
| [NTAD Runways](https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest/services/Runways_View/FeatureServer/0) | Public API | Effective 26 November 2026 | Runway counts and lengths |
| [FAA NPIAS 2027-2031, Appendix A](https://www.faa.gov/airports/planning_capacity/npias/2027/NPIAS-2027-2031-App-A.xlsx) | Excel | Current plan | Service level, hub size, tier |
| [FAA passenger boardings](https://www.faa.gov/airports/planning_capacity/passenger_allcargo_stats/passenger) | Excel | Calendar year 2025 | Boardings |
| [OurAirports](https://davidmegginson.github.io/ourairports-data/airports.csv) | CSV | Downloaded 25 December 2026 | Coordinates, names, code matching |
| [FAA Airport Capacity Profiles](https://www.faa.gov/airports/planning_capacity/profiles) | PDF, copied by hand | Published 2014 to 2019 | Hourly runway rates at 34 airports |
| [US Census Bureau state outlines](https://tigerweb.geo.census.gov/arcgis/rest/services/Generalized_ACS2025/State_County/MapServer/8) | Public API | Generalized 5M layer, 2025 | Map background only. Bundled in `packages/web/src/panel/states.json`, simplified to 0.02 degrees |

The `sources` table in the snapshot holds the links, retrieval times and limits, so the agent can cite them.

**Why files and not live API calls.** The two public APIs have no route-level or delay data; for those we found only files. BTS also publishes monthly, two to three months late, so a live call would not be fresher. A snapshot makes scores repeatable and lets us remove errors before scoring.

## Period

- 2019 is the baseline before COVID. 2020 and 2021 are not loaded.
- Airports are compared over the last 12 months present in both main sources: **October 2025 to September 2026**.
- November 2025 falls inside that window. During the government shutdown the FAA [ordered temporary cuts](https://www.faa.gov/newsroom/dot-faa-announce-temporary-10-reduction-flights-40-airports) to domestic flights at 40 busy airports, and [cancelled the order](https://www.faa.gov/newsroom/Cancellation-of-Emergency-Order.pdf) on 17 November 2025. The data is not adjusted for this. The event is recorded in `period_caveats`.

## Coverage

| Group | Airports | Treatment |
|---|---|---|
| Tier 1, primary commercial (over 10,000 boardings) | 402 | Scored |
| Tier 2, other commercial service (2,500 to 10,000) | 114 | Scored, low confidence |
| Tier 3, general aviation and relievers | 2,771 | Recognized, never ranked |
| US airfields outside the FAA plan, found in T-100 | 589 | No tier, never ranked |

The tier comes from the FAA service level, not from our own boardings cut-off. Private airfields that are in neither source are not recognized.

## Cleaning rules

The rules are in `packages/data/src/rules.ts` and are covered by unit tests. No rule names an airline or airport.

**Flight type.** Based on the official BTS code tables. Aircraft configuration 2 (freight), or service class G, P or R (all-cargo), is cargo. Any other row with seats is passenger. The rest is "other". Aircraft carrying both passengers and cargo count as passenger when they have seats and do not fly an all-cargo service.

**Flagged rows.** A passenger row is flagged when its seats per departure are under 25% of the median for that aircraft type, if the median is at least 50 seats and there are at least 20 departures. The limits are our judgment. Flagged rows stay in `routes_monthly` but are left out of `routes_monthly_clean`, which is the only view scoring uses. We do not repair them.

There are 70 flagged rows:

- **Arajet, August 2026 (18 rows):** 13,373 departures with 81,800 seats, about 6 seats per flight. The neighboring months show about 400 departures with similar seat totals.
- **Korean Air, March 2026 (2 rows):** 311 departures each way between New York JFK and Seoul on the Airbus A380. The seat count suggests about 31.
- **2022 (50 rows):** mostly All Nippon Airways, China Airlines and ZIPAIR. These may be cargo-only flights on passenger aircraft rather than errors. They are outside the comparison window.

The BTS API appears to contain the Arajet error too, so agreement with the API does not prove that a value is right.

**Coverage gaps.** Airlines report to BTS individually, so a gap is a month in which a regular airline (20 or more departures a month) has no records at all. An airline that only dropped one airport is not a gap. A silence that repeats in the same month of a neighboring year is treated as seasonal.

| Reason | Rows | Airlines | Meaning |
|---|---|---|---|
| `interior` | 2,275 | 88 | Up to three missing months between reported months, such as Air Canada in June 2026 |
| `trailing` | 1,281 | 28 | Silent up to the last month, such as Air India from May 2026. Service may really have ended |
| `replaced` | 234 | 1 | Silent, but other airlines now fly the same routes, as after a merger |
| `flagged_row` | 41 | 8 | Records exist but were excluded as errors |

A row is one airline, airport and month. These are suspected gaps. A gap is never counted as zero traffic, but totals for the affected airports are understated. Many of the airlines are small charter operators with little effect.

The `replaced` rule was tuned on a single case, Hawaiian Airlines. It has no records from January 2026, while Alaska Airlines' passenger departures from Honolulu rose from 190 in December 2025 to 3,189 in January 2026.

**Airport codes.** BTS and the FAA use different codes for some airports, such as Mesa (AZA and IWA) and Kalispell (FCA and GPI). Airports are tracked by the BTS numeric ID, so Palm Beach keeps one history although its code changed from PBI to DJT in August 2026. FAA codes are matched through OurAirports, and the state must agree. A match made only on the FAA code is also rejected when route distances disagree with the coordinates by more than 10 miles; this removed 47 wrong matches. Four matches are manual, with reasons, in `packages/data/reference/airport_code_overrides.csv`.

**Cargo.** BTS gives freight and mail in pounds. The app shows short tons of 2,000 pounds. Cargo is counted on every flight, so cargo that stays on a plane during a fuel stop counts as both arriving and departing. This makes Anchorage the largest US cargo airport in our lists. A flight that returns to the same airport also counts in both directions. Only airports with regular airline service are listed, so airports used mainly by cargo airlines can be missing. Cargo is not part of the score.

**Runway length.** `RWY_LEN` is the physical length to the nearest foot, according to the [data dictionary](https://doi.org/10.21949/1529077). The usable length can be shorter. Helipads are left out, and water landing lanes are included, for example at Honolulu. Runway length is not part of the score.

**Missing values.** Missing values are NULL, never zero. Foreign airlines do not report scheduled departures (BTS writes 0), so that field is NULL for them. Rows with no departures are dropped.

## Check results

`npm run data:check` runs 24 checks: 0 failed, and 7 list rows for review. It fails on duplicate keys, negative or impossible values, unknown airport codes, missing months, wrong tiers, or missing data for LAX, SNA, SFO, ANC, BOS and the New England states.

Departures match the BTS API for every airport and month the two share, within 1% or 10 departures.

| To review | Rows | Note |
|---|---|---|
| More passengers than seats | 356 | 335 of them by 5 passengers or fewer. Mostly small operators. Kept, so a load factor can slightly exceed 100% |
| More than 310,000 pounds of cargo per departure | 210 | More than a large freighter normally carries, by our judgment. Most are from Polar Air Cargo and Atlas Air in 2022 to early 2024, which the app does not show. They hold 0.3% of the 2019 weight and under 0.01% of the comparison months. Kept |
| Tier 1 airports without on-time data | 51 | The largest are New Haven, CT (737,789 boardings) and Wilmington, DE (169,382) |
| Tier 1 or 2 airports without routes | 1 | Kake, AK. BTS files its traffic under the seaplane base |
| Tier 1 or 2 airports without a runway count | 1 | Friday Harbor Seaplane Base, WA |
| US airfields with passengers but no FAA link | 146 | The largest had 12,875 passengers in 2026 |
| Foreign airports without coordinates | 37 | The largest is Berlin Tegel. Distances are not affected, because BTS supplies them |

### Anchorage

Share of departures longer than each distance, in statute miles:

| Period | Flights | Departures | Over 2,500 | Over 3,000 | Over 3,500 |
|---|---|---|---|---|---|
| January to September 2026 | Passenger | 32,537 | 9.7% | 3.0% | 0.2% |
| | Cargo | 34,128 | 67.7% | 51.4% | 28.9% |
| | All | 66,666 | 39.4% | 27.8% | 14.9% |
| October 2025 to September 2026 | Passenger | 40,454 | 9.3% | 2.7% | 0.2% |
| | Cargo | 47,329 | 68.0% | 51.8% | 29.5% |
| | All | 87,784 | 41.0% | 29.1% | 16.0% |

"All" includes one departure classed as "other". The distance is unknown for 230 departures in the first period and 296 in the second. They count in the total but not as long haul.

## Limits

- **No source has gate or terminal capacity.** Whether a terminal is full can only be inferred.
- **No cost or revenue data.** The data supports a view on opportunity, not on profit.
- **On-time data is domestic only** and covers the larger US airlines that report to BTS. It has no cargo airlines and no foreign airlines. Delay causes exist only for flights that arrived 15 or more minutes late, so they do not explain late departures.
- **T-100 counts passengers on each flight segment,** including those connecting. It does not show where a trip starts or ends, or how many people wanted to fly.
- **Capacity rates are old.** LAX and SNA date from 2014, BOS and SFO from 2019. Rates are for runways only, and changes since then are not included. The SNA profile cites the 2003 settlement amendment; `scoring.md` has the current limits.
- **Capacity rates were copied by hand** and checked against the text of each PDF page. Where the page text and heading disagree, the `note` column says so.

## Data we do not have

The [survey of 200 questions](agent.md#survey-of-200-questions) had 23 questions that our data cannot answer. We looked for official sources on 26 December 2026. Runway length and cargo weight were on that list too. Both were already in our downloads and are now loaded. Nothing below is loaded yet.

| Missing | Best source found | Checked | Usable |
|---|---|---|---|
| Passenger forecast | [FAA Terminal Area Forecast](https://www.faa.gov/data_research/aviation/taf), history to 2025 and forecast to 2055 | File exists: 15.7 MB, March 2026. Not opened | Likely |
| Revenue, operating costs, debt | [FAA airport financial reports, Form 127](https://cats.airports.faa.gov/reports/form-127-all-airports), by year and hub size | Page works without an account. Reports not opened | Likely. Airports report the figures themselves, and the FAA does not guarantee them |
| Average fares | [DOT Consumer Airfare Report, Table 1a](https://data.transportation.gov/d/tfrh-tu9e), by airport pair and quarter | Quarters to Q2 2026 | Likely. It covers pairs, so an airport average must be calculated |
| Federal terminal grants | [FAA Airport Terminal Program](https://www.faa.gov/newsroom/bipartisan-infrastructure-law-airport-terminal-program-grants-file), 2022 to 2026 | PDF lists exist | Yes, copied by hand |
| Gates | [Airline competition plans](https://www.faa.gov/airports/aip/competition-plan-covered-airports) of some large and medium airports | No national list found | Only airport by airport |
| Flights per hour at peak | [FAA ASPM](https://aspm.faa.gov/) | Hourly reports need an account | No |
| Security waiting times | [TSA archive](https://catalog.data.gov/dataset/tsa-wait-times-january-2006-to-december-2015) | Ends in 2015 | No |
| Connecting passengers | BTS ticket survey | The site refused our automated request | Not confirmed |
| Terminal size, construction cost, project status, parking, gate leases, satisfaction | No search made | | Unknown |

Unmet demand and payback cannot be downloaded. The first is not observed by any source. The second needs a project cost.
