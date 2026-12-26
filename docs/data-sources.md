# Data sources

This document describes the data behind the agent: where it comes from, what period it covers, how it is cleaned, and what it cannot tell us. The figures below come from the snapshot built on 26 December 2026.

To rebuild and check the snapshot:

```
npm run data:build   # uses files in data/raw, and downloads any that are missing
npm run data:check   # fails on broken data, lists rows to review
npm test
```

The result is one read-only DuckDB file, `data/snapshot.duckdb` (32.8 MB). Raw files stay in `data/raw`, which is not in git. A first download is about 2 GB and takes about an hour, because the BTS server is slow.

## Sources

| Source | Access | Period in the snapshot | Used for |
|---|---|---|---|
| [BTS T-100 Segment, All Carriers](https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FMG&QO_fu146_anzr=Nv4%20Pn44vr45) | File, through a web form | 2019, January 2022 to August 2026 | Routes, departures, airlines, distance, freight and mail |
| [BTS Airline On-Time Performance](https://www.transtats.bts.gov/Tables.asp?QO_VQ=EFD) | One ZIP file per month | 2019, January 2022 to October 2026 | Delays, taxi-out time, cancellations, and aircraft parked at the busiest time |
| [BTS T-100 summary by origin airport](https://data.transportation.gov/resource/r495-tyji.json) | Public API | Same years, to August 2026 | Passengers and seats of each airport: growth, load factor and scale |
| [NTAD Aviation Facilities](https://geodata.bts.gov/datasets/usdot::aviation-facilities/about) | Public API | Effective 26 November 2026 | FAA coordinates of US airports |
| [FAA National Airspace System Status](https://nasstatus.faa.gov/) | Public API, called live | The current moment. Not in the snapshot | Current delays and notices, never the score |
| [NTAD Runways](https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest/services/Runways_View/FeatureServer/0) | Public API | Effective 26 November 2026 | Runway counts and lengths |
| [FAA NPIAS 2027-2031, Appendix A](https://www.faa.gov/airports/planning_capacity/npias/2027/NPIAS-2027-2031-App-A.xlsx) | Excel | Current plan | Service level, hub size, tier |
| [FAA passenger boardings](https://www.faa.gov/airports/planning_capacity/passenger_allcargo_stats/passenger) | Excel | Calendar year 2025 | Boardings |
| [OurAirports](https://davidmegginson.github.io/ourairports-data/airports.csv) | CSV | Downloaded 25 December 2026 | Names, code matching, coordinates of foreign airports |
| [FAA Airport Capacity Profiles](https://www.faa.gov/airports/planning_capacity/profiles) | PDF, copied by hand | Published 2014 to 2019 | Hourly runway rates at 34 airports |
| [FAA Airport Terminal Program](https://www.faa.gov/iija/airport-terminals) | PDF, one list per year | Fiscal years 2022 to 2026 | 567 terminal grants, shown as context and never scored. Kept in `packages/server/src/terminalGrants.json`, not in the snapshot |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Public API (Overpass) | Map of 26 December 2026 | Approximate gate counts at 233 airports. Can change the confidence in a terminal limit, never the score. Kept in `packages/scoring/src/gates.json`, not in the snapshot |
| [US Census Bureau state outlines](https://tigerweb.geo.census.gov/arcgis/rest/services/Generalized_ACS2025/State_County/MapServer/8) | Public API | Generalized 5M layer, 2025 | Map background only. Bundled in `packages/web/src/panel/states.json`, simplified to 0.02 degrees |

The `sources` table in the snapshot holds the links, retrieval times and limits, so the agent can cite them.

### Public APIs and files

We use a public API wherever a suitable one exists, and a file only where none does. We checked each kind of data on 26 December 2026:

| Data | Public API | Decision |
|---|---|---|
| Passengers and seats per airport and month | BTS T-100 summary, `r495-tyji` | API |
| US airport coordinates | NTAD Aviation Facilities | API |
| Runways | NTAD Runways | API |
| Current delays and closures | FAA status feed | API, called live |
| Domestic routes by airport pair | None found | T-100 file |
| International routes by airport pair | `xgub-n9bw`, `innc-gbgc` and `bpdu-tujd` on data.transportation.gov | T-100 file. These APIs end in June 2026 and have no domestic routes |
| Passenger departures without cargo flights | None found. The BTS summary counts all departures together | T-100 file |
| Delays and taxi-out time per airport and month | None found. `neuq-kfdt` holds only yearly summary statistics | On-Time file |
| FAA category, hub size and boardings | None found. NTAD has only older versions | FAA Excel files |
| Hourly runway rates | None found | FAA PDF files |
| Terminal grants | None found | FAA PDF files |
| Gates | No official one found. OpenStreetMap through the Overpass API | API, checked against published counts |
| Airport names with IATA codes, and foreign airports | No official API with all three was found | OurAirports file |

**Why a snapshot.** The BTS and NTAD APIs are called when the snapshot is built, not while the agent answers. BTS publishes two to three months late, so a live call would not be fresher, and in our tests its API needed 8 to 29 seconds and sometimes answered with an error. A snapshot also makes scores repeatable.

**The live exception.** Current delays change by the minute, so `current_faa_status` calls the FAA feed during the chat. It never changes a score, a rank or a growth limit. We found no official documentation of this feed. Its element names come from an FAA format file that is now only in [web archives](https://web.archive.org/web/20250523073818/https://www.fly.faa.gov/AirportStatus.dtd). Ground delays, departure delays and closure notices match real responses that we saved. We have not yet seen a real ground stop. A response in another format, or older than 30 minutes, counts as "not available", never as "no delays".

### What the API counts differently

The BTS summary comes from the same airline reports as the T-100 file, but it is not identical:

- **It includes passengers and seats on flights that we class as cargo.** In the comparison period this moves passengers or seats by more than 2% at 12 small airports: AKP, CPX, HSL, ILI, JRV, KPN, KWK, LNY, MRI, ROP, SIG and SPN. It explains the whole difference there. At 511 of 515 airports the passenger totals agree within 0.5%.
- **Our error rule cannot remove rows from it.** In the comparison period the rule excludes 20 rows of the file, with about 110,000 passengers. The API still contains them, so they count in growth, load factor and scale.

Using the API instead of the file for the same 12 months changed the score of a typical airport by 0.0 points, and the top 50 held the same airports. The largest change was 5 points, at Rota (ROP). If the API has no value for an airport, the value stays empty. The file never replaces it.

Airlines, routes, international share, seats per flight and full-route shares still come from the file, so their totals can differ slightly from the airport's passenger count.

## Period

- 2019 is the baseline before COVID. 2020 and 2021 are not loaded.
- Airports are compared over the last 12 months present in all three main sources: **September 2025 to August 2026**. The T-100 file already has September 2026. That month is left out, because the BTS API ends in August.
- November 2025 falls inside that window. During the government shutdown the FAA [ordered temporary cuts](https://www.faa.gov/newsroom/dot-faa-announce-temporary-10-reduction-flights-40-airports) to domestic flights at 40 busy airports, and [cancelled the order](https://www.faa.gov/newsroom/Cancellation-of-Emergency-Order.pdf) on 17 November 2025. The data is not adjusted for this. The event is recorded in `period_caveats`.

## Coverage

| Group | Airports | Treatment |
|---|---|---|
| Tier 1, primary commercial (over 10,000 boardings) | 402 | Scored |
| Tier 2, other commercial service (2,500 to 10,000) | 114 | Scored, low confidence |
| Tier 3, general aviation and relievers | 2,771 | Recognized, never ranked |
| US airfields outside the FAA plan, found in T-100 | 595 | No tier, never ranked |

The tier comes from the FAA service level, not from our own boardings cut-off. Private airfields that are in neither source are not recognized.

## Cleaning rules

The rules are in `packages/data/src/rules.ts` and are covered by unit tests. No rule names an airline or airport.

**Flight type.** Based on the official BTS code tables. Aircraft configuration 2 (freight), or service class G, P or R (all-cargo), is cargo. Any other row with seats is passenger. The rest is "other". Aircraft carrying both passengers and cargo count as passenger when they have seats and do not fly an all-cargo service.

**Flagged rows.** A passenger row is flagged when its seats per departure are under 25% of the median for that aircraft type, if the median is at least 50 seats and there are at least 20 departures. The limits are our judgment. Flagged rows stay in `routes_monthly` but are left out of `routes_monthly_clean`, which gives the departures used in scoring. Passengers and seats in the score come from the BTS API, which this rule does not reach. We do not repair flagged rows.

There are 70 flagged rows:

- **Arajet, August 2026 (18 rows):** 13,373 departures with 81,800 seats, about 6 seats per flight. The neighboring months show about 400 departures with similar seat totals.
- **Korean Air, March 2026 (2 rows):** 311 departures each way between New York JFK and Seoul on the Airbus A380. The seat count suggests about 31.
- **2022 (50 rows):** mostly All Nippon Airways, China Airlines and ZIPAIR. These may be cargo-only flights on passenger aircraft rather than errors. They are outside the comparison window.

The BTS API contains the Arajet rows too, so agreement with the API does not prove that a value is right.

**Coverage gaps.** Airlines report to BTS individually, so a gap is a month in which a regular airline (20 or more departures a month) has no records at all. An airline that only dropped one airport is not a gap. A silence that repeats in the same month of a neighboring year is treated as seasonal.

| Reason | Rows | Airlines | Meaning |
|---|---|---|---|
| `interior` | 2,249 | 88 | Up to three missing months between reported months, such as Air Canada in June 2026 |
| `trailing` | 845 | 21 | Silent up to the last month, such as Air India from May 2026. Service may really have ended |
| `replaced` | 208 | 1 | Silent, but other airlines now fly the same routes, as after a merger |
| `flagged_row` | 41 | 8 | Records exist but were excluded as errors |

A row is one airline, airport and month. These are suspected gaps. A gap is never counted as zero traffic, but totals for the affected airports are understated. Many of the airlines are small charter operators with little effect.

The `replaced` rule was tuned on a single case, Hawaiian Airlines. It has no records from January 2026, while Alaska Airlines' passenger departures from Honolulu rose from 190 in December 2025 to 3,189 in January 2026.

**Airport codes.** BTS and the FAA use different codes for some airports, such as Mesa (AZA and IWA) and Kalispell (FCA and GPI). Airports are tracked by the BTS numeric ID, so Palm Beach keeps one history although its code changed from PBI to DJT in August 2026. FAA codes are matched through OurAirports, and the state must agree. A match made only on the FAA code is also rejected when route distances disagree with the coordinates by more than 10 miles; this removed 47 wrong matches. Four matches are manual, with reasons, in `packages/data/reference/airport_code_overrides.csv`.

**Coordinates.** US airports use the FAA position. For the 516 scored airports it differs from OurAirports by at most 0.78 miles. Four US airfields with an FAA code are not in the FAA data and use OurAirports, and a fifth, Wray, CO, has no position in either source. Another 426 US airfields in the route data have no FAA code, so they have no position. None of these is scored. The `coordinate_source` column shows the source of each position.

**Cargo.** BTS gives freight and mail in pounds. The app shows short tons of 2,000 pounds. Cargo is counted on every flight, so cargo that stays on a plane during a fuel stop counts as both arriving and departing. This makes Anchorage the largest US cargo airport in our lists. A flight that returns to the same airport also counts in both directions. Only airports with regular airline service are listed, so airports used mainly by cargo airlines can be missing. Cargo is not part of the score.

**Runway length.** `RWY_LEN` is the physical length to the nearest foot, according to the [data dictionary](https://doi.org/10.21949/1529077). The usable length can be shorter. Helipads are left out, and water landing lanes are included, for example at Honolulu. Runway length is not part of the score.

**Missing values.** Missing values are NULL, never zero. Foreign airlines do not report scheduled departures (BTS writes 0), so that field is NULL for them. Rows with no departures are dropped.

## Check results

`npm run data:check` runs 28 checks: 0 failed, and 9 list rows for review. It fails on duplicate keys, negative or impossible values, unknown airport codes, missing months, wrong tiers, months after the comparison period, scored airports without FAA coordinates, or missing data for LAX, SNA, SFO, ANC, BOS and the New England states.

Departures match the BTS API for every airport and month the two share, within 1% or 10 departures.

| To review | Rows | Note |
|---|---|---|
| More passengers than seats | 353 | 332 of them by 5 passengers or fewer. Mostly small operators. Kept, so a load factor can slightly exceed 100% |
| More than 310,000 pounds of cargo per departure | 210 | More than a large freighter normally carries, by our judgment. Most are from Polar Air Cargo and Atlas Air in 2022 to early 2024, which the app does not show. They hold 0.3% of the 2019 weight and under 0.01% of the comparison months. Kept |
| Tier 1 airports without on-time data | 52 | The largest are New Haven, CT (737,789 boardings) and Wilmington, DE (169,382) |
| Tier 1 or 2 airports without routes | 1 | Kake, AK. BTS files its traffic under the seaplane base |
| Tier 1 or 2 airports without a runway count | 1 | Friday Harbor Seaplane Base, WA |
| US airfields with passengers but no FAA link | 139 | The largest had 11,897 passengers from January to August 2026 |
| US airports with an FAA code but no FAA coordinates | 5 | None is scored |
| Scored airports where API and file differ by more than 2% | 12 | Explained by passengers and seats on cargo flights |
| Foreign airports without coordinates | 36 | The largest is Berlin Tegel. Distances are not affected, because BTS supplies them |

### Anchorage

Share of departures longer than each distance, in statute miles:

| Period | Flights | Departures | Over 2,500 | Over 3,000 | Over 3,500 |
|---|---|---|---|---|---|
| January to August 2026 | Passenger | 28,799 | 10.0% | 3.0% | 0.2% |
| | Cargo | 30,136 | 67.3% | 51.3% | 28.9% |
| | All | 58,936 | 39.3% | 27.7% | 14.8% |
| September 2025 to August 2026 | Passenger | 40,202 | 9.5% | 2.7% | 0.2% |
| | Cargo | 47,502 | 67.8% | 51.7% | 29.4% |
| | All | 87,705 | 41.1% | 29.2% | 16.0% |

"All" includes one departure classed as "other". The distance is unknown for 203 departures in the first period and 283 in the second. They count in the total but not as long haul.

## Limits

- **No source shows how full a terminal is.** This can only be inferred. Gate counts and parked aircraft are approximate and say nothing about the rest of the building.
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
| Official gate counts | [Airline competition plans](https://www.faa.gov/airports/aip/competition-plan-covered-airports) of some large and medium airports | No national list found | Only airport by airport. We use OpenStreetMap instead, see [Gates](#gates) |
| Flights per hour at peak | [FAA ASPM](https://aspm.faa.gov/) | Hourly reports need an account | No |
| Security waiting times | TSA archive for 2006 to 2015. Its data.gov page no longer opens | Ends in 2015 | No |
| Connecting passengers | BTS ticket survey | The site refused our automated request | Not confirmed |
| Terminal size, construction cost, project status, parking, gate leases, satisfaction | No search made | | Unknown |

Unmet demand and payback cannot be downloaded. The first is not observed by any source. The second needs a project cost.

## Gates

`packages/scoring/src/buildGates.ts` counts the gates in an OpenStreetMap response and holds the query. A gate belongs to the nearest scored airport within 4 miles. We count gate numbers, so B12A and B12B are one gate, and we leave out map points without a number. The result covers all 30 large hubs, all 35 medium hubs, 74 of 79 small hubs and 94 smaller airports.

Volunteers edit the map, so it can be outdated or incomplete. We looked up published counts by hand on 26 December 2026, for the airports where the map would change the confidence and for some that looked wrong. The clearest errors are Memphis, Des Moines and Jackson Hole. Where a published count exists, the app moves the map count into the published range. At all other airports it says that the count is not confirmed.

| Airport | Map | Published | Source of the published count |
|---|---|---|---|
| ATW | 10 | 10 | [FAA grant list for 2024](https://www.faa.gov/sites/faa.gov/files/2024-02/FY2024_ATP_Approved_Selections_rev.pdf) |
| AUS | 37 | 34 | [Airport guide](https://airportmaphq.com/austin-airport-map-terminal.html) |
| BNA | 50 | 53 | [Airport guide](https://www.airportallinfo.com/bna-airport/) |
| CAE | 14 | 10 to 15 | [Airport guide with two different counts](https://www.ifly.com/airports/columbia-metropolitian-airport) |
| CHS | 17 | 18 | [Wikipedia, 8 and 10 gates in two concourses](https://en.wikipedia.org/wiki/Charleston_International_Airport) |
| CID | 13 | 13 | [Local newspaper](https://www.thegazette.com/?p=395284) |
| DSM | 26 | 12 to 13 | [Builder of the new terminal and trade press](https://www.weitz.com/?p=9323) |
| EYW | 8 | 8 | [Trade press](https://airwaysmag.com/new-post/key-west-airport-concourse-glass-jet-bridges) |
| GRR | 23 | 22 to 23 | [Airport website and Wikipedia](https://flyford.org/elevate/project-highlights/) |
| HVN | 3 | 3 | [FAA decision of 2023: a new terminal with 4 gates adds 1](https://flytweed.com/wp-content/uploads/2026/02/HVN-Runway-Ext-and-Terminal-FONSI-ROD-signed-21DEC2023.pdf) |
| IAD | 123 | 126 to 135 | [Airport website and airport guide](https://flydulles.com/about-dulles-international) |
| IAH | 161 | 130 | [Trade press](https://exhibitcitynews.com/?p=56146) |
| ICT | 12 | 12 | [City tourism office](https://www.visitwichita.com/visitor-info/transportation/air-travel/) |
| JAC | 2 | 11 | [Wikipedia](https://en.wikipedia.org/wiki/Jackson_Hole_Airport) |
| JAX | 20 | 20 | [Wikipedia](https://en.wikipedia.org/wiki/Jacksonville_International_Airport) |
| LBB | 9 | 9 to 12 | [Airport guides that differ](https://airport.flights/airport/lbb) |
| LEX | 13 | 10 | [Terminal plan of the airport](https://www.bluegrassairport.com/wp-content/uploads/2026/03/Compressed-for-Web-LEX-TAP-REPORT-20251217_FINAL.pdf) |
| MDT | 12 | 12 | [Airport website](https://www.flyhia.com/?p=125) |
| MEM | 58 | 23 | [Local television news](https://www.actionnews5.com/2022/02/15/modernized-concourse-b-opens-memphis-international-airport/) |
| MSN | 16 | 16 | [Wikipedia](https://en.wikipedia.org/wiki/Dane_County_Regional_Airport) |
| MSO | 7 | 7 to 8 | [Local news](https://missoulacurrent.com/missoula-airport-concourse-3/) |
| ORF | 26 | 24 to 27 | [Our count from gate numbers on Wikipedia, because some gates are closed](https://en.wikipedia.org/wiki/Norfolk_International_Airport) |
| RDU | 45 | 45 | [Wikipedia](https://en.wikipedia.org/wiki/Raleigh%E2%80%93Durham_International_Airport) |
| ROC | 21 | 21 | [Airport website](https://www.rocairport.com/info) |
| RSW | 28 | 27 to 28 | [Wikipedia, which gives both counts](https://en.wikipedia.org/wiki/Southwest_Florida_International_Airport) |
| SYR | 20 | 22 to 23 | [Our count from gate numbers on the airport website](https://syrairport.org/?p=1262) |
| TPA | 60 | 58 to 59 | [Fact sheet of the airport and an airport directory](https://www.tampaairport.com/sites/default/files/2026-06/tpa_facts.pdf) |
| VPS | 14 | 14 | [Airport website and Wikipedia](https://en.wikipedia.org/wiki/Destin%E2%80%93Fort_Walton_Beach_Airport) |

These sources differ in quality. Several are airport guides, news or Wikipedia, because the airport itself states no number. The count for Cedar Rapids (CID) was read in a search result only, because the newspaper refused our automated request.

The table is derived from OpenStreetMap, © OpenStreetMap contributors, and is available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). Run the script again after a new snapshot, because the middle values depend on traffic. A test fails if they no longer match.

## Aircraft parked at the busiest time

`packages/data/src/parked.ts` reads the times and tail numbers of single flights in the BTS on-time files, from September 2025 to August 2026, and writes `packages/scoring/src/parked.json`. Run it with `npm run data:parked` after a new snapshot.

1. An arrival is paired with the next departure of the same aircraft, if that leaves from the same airport. The times are those at the gate.
2. After more than 4 hours an aircraft may have been towed away, so only its last hour counts.
3. The peak of a day is the highest number of aircraft at any quarter of an hour. The app shows the median of the daily peaks.

The app shows this only at small, medium and large hubs with a gate count, where at least 80% of the passenger flights are in the on-time files, and where there are not more aircraft than gates. That leaves 81 airports. Both the 4 hours and the 80% are judgment calls.

The figure has errors in both directions. Foreign airlines, some smaller airlines and all international flights are missing, so the real peak can be higher. An aircraft can also park away from a gate, so the share of gates in use can be lower. It says nothing about security lines, waiting areas or the rest of the terminal.

We also tested the terminal outlines in OpenStreetMap as a measure of size, and did not use them. They show the ground area, and only 216 of 1,944 give the number of floors.

## Terminal grants

`packages/data/src/terminalGrants.ts` reads the five FAA lists of selected projects, after `pdftotext -raw` has turned them into text. It stops with an error when a row cannot be read. Checks on 26 December 2026:

| List | Grants | Total |
|---|---|---|
| [2022, revised](https://www.faa.gov/sites/faa.gov/files/2025-02/FY2022_ATP_Selections_rev_2-14-2025.pdf) | 85 | $968.6 million |
| [2023, revised](https://www.faa.gov/sites/faa.gov/files/2025-02/FY2023_ATP_Selections_rev_2-14-2025.pdf) | 104 | $967.4 million |
| [2024](https://www.faa.gov/sites/faa.gov/files/2024-02/FY2024_ATP_Approved_Selections_rev.pdf) | 118 | $970.0 million |
| [2025](https://www.faa.gov/sites/faa.gov/files/2024-10/FY25_ATP_Selections_0.pdf) | 128 | $970.0 million |
| [2026](https://www.faa.gov/sites/faa.gov/files/2026-05/FY2026_ATP_Selections_5-18-2026b.pdf) | 132 | $960.0 million |

The lists use FAA codes. Some of these belong to another airport in the BTS data, so a grant is matched only when the state is the same too. This matches 565 of the 567 grants. The other two are in Palau, outside the US. The lists do not say whether the work is finished.
