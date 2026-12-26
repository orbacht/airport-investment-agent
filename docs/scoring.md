# Scoring and bottleneck diagnosis

Code computes every score, rank and diagnosis in `packages/scoring`. The language model never calculates or changes a number.

There are two separate results. The **score** says how much pressure and opportunity an airport shows. The **diagnosis** says what limits growth, and whether construction would help. An airport can score high and still be a poor terminal investment, because its runways are the limit.

The figures below use September 2025 to August 2026, the last 12 months that the BTS airport API, the route file and the on-time file share. Passengers and seats come from the API. Departures come from the route file, because the API counts cargo flights too. To print the rankings, run `npm run score:report`.

## Score

| Component | Weight | Measured by |
|---|---|---|
| Demand growth | 30 | Change in departing passengers: half against the 12 months before, half against 2019 |
| Load factor | 25 | Departing passengers divided by seats |
| Congestion | 25 | Half the share of departures 15 or more minutes late, half average taxi-out time |
| Scale | 20 | Departing passengers |

The weights are judgment calls, not derived values. The user can change them.

Each value is turned into a position among the 402 tier 1 airports. A value of 80 means higher than about 80% of them. This keeps one extreme value from dominating: New Haven grew more than tenfold from almost nothing in 2019, but gets no more growth credit than the top position. The cost is that positions hide distance. In scale, Bangor scores 63 although it is over 100 times smaller than the largest airport.

The score measures opportunity, not profit. We have no cost or revenue data.

### Missing data

52 tier 1 airports have no on-time data, so congestion cannot be scored. We leave the component out, scale up the other weights, set confidence to low, and show the range the score could have if the missing part were 0 or 100. New Haven scores 71.5, with a range of 53.6 to 78.6. An airport with less than half of the weight known gets no score; this affects only Kake, Alaska.

### Confidence

Confidence is about data quality, not about the investment.

- **Low:** fewer than 10,000 boardings a year, no on-time data, no route data, or two or more of the weaknesses below.
- **Medium:** one weakness: a non-hub airport, on-time data for less than half of the passenger flights, no 2019 baseline, or more than 2% of departures missing because airlines did not report.
- **High:** none of these.

### Stability

Every rank comes with a range. We rank again with each weight 10 points higher and lower, and with equal weights. Orlando ranks 1st and stays between 1st and 4th. LAX ranks 95th but moves between 44th and 141st, so its position depends on the weights.

## Diagnosis

Rules run in this order, and the first match wins.

| Result | Rule | Meaning |
|---|---|---|
| Regulation | Traffic is at 85% or more of a legal passenger limit | Construction alone will not add passengers |
| Runway | The FAA limits flights, or flights use 70% or more of the poor-weather runway rate and there is long taxi-out (20 minutes) or a high share of air traffic system delay (30%) | A new terminal alone would add few flights |
| Demand | Passengers are 10% or more below 2019 and still falling, or flights are under 65% full | The data does not support building more now |
| Terminal | Passengers are 5% or more above 2019, fell by no more than 3% in the last year, and flights are 75% or more full | Terminal or gates are the likely limit |
| Unclear | Nothing matches | No single limit stands out |

Without an FAA runway rate, a runway result needs 10 or more flights per runway per hour and both delay signals, and has low confidence.

**"Terminal" is reached by elimination.** No source shows how full a terminal is, so it never has high confidence. Before gate use is considered, it has medium confidence only when all of these are true:

- The airport is at least a small hub with complete airline reports and taxi-out data.
- Runways are ruled out, in one of two ways. Either the FAA publishes a runway rate, or the whole airport averages 10 flights an hour or fewer.

The second way matters because the FAA rates cover only 34 airports. The lowest poor-weather rate among them is 44 flights an hour, and San Diego has 48 with one runway. An airport with 10 or fewer is far below that. The 10 is a judgment call. Private and military flights are not counted, and an average hides peak hours. 
**Gate use can raise or lower this confidence.** For each airport we divide departing passengers a year and departures a day by the number of gates, and compare both with the middle airport of the same FAA size class:

| Size class | Departing passengers per gate, a year | Departures per gate, a day |
|---|---|---|
| Large hub | 216,832 | 4.89 |
| Medium hub | 143,318 | 3.80 |
| Small hub | 97,733 | 3.07 |

- **Busy:** both figures are at least 10% above the middle. Confidence is medium, if the airline reports are complete.
- **Quiet:** both are at least 10% below the middle. Confidence is low.
- **Anything else:** the rule above decides alone.

The gate counts come from a map that volunteers edit, so three conditions apply. The airport must be at least a small hub, because at a smaller one a single missing gate changes the result. We must have found a published count. The map count and every published count must lead to the same result. We looked for a published count at each airport where the map alone would have changed the confidence, and a test checks that none is missing.

| Change | Airports |
|---|---|
| Low to medium | AUS, BNA, CHS, HVN, JAX, RDU |
| Medium to low | ATW, CID, IAD, LBB, MDT, MSO, ORF, ROC, SYR |

Of the 106 airports with a terminal result, 49 now have medium and 57 have low confidence. No score, rank or limit changed. The 10% is a judgment call. "Middle" means typical, not right-sized: the whole class could have too many or too few gates. The figures leave out aircraft size, gates that are closed, and the rest of the terminal, such as security and baggage areas. [Data sources](data-sources.md#gates) lists the counts.

**Aircraft parked at the busiest time are shown, not scored.** Averages per gate hide peak hours. For 81 hubs the app therefore also shows the most aircraft parked at the same time on a typical day, for example 23 at Austin, which equals 68% of its 34 gates. [Data sources](data-sources.md#aircraft-parked-at-the-busiest-time) has the method and its limits. We found no tested limit for "too full", so this figure gets no rating and never changes the score, the diagnosis or the confidence.

**Terminal grants are shown, not scored.** The FAA Airport Terminal Program paid for terminal projects from 2022 to 2026. The agent shows these projects in the words of the FAA, for example a 4-gate concourse expansion at Appleton in 2024. Of the 106 airports, 86 have at least one grant. A grant can mean that the terminal is a real limit, or that the need is already partly met, so it never changes the score, the diagnosis or the confidence.

Runway use is an estimate: average daily takeoffs and landings, spread over 16 hours, divided by the highest poor-weather rate in the FAA profile. It leaves out private and military flights and hides peak hours, so real use is higher. The profiles date from 2014 to 2019.

### Results

| Diagnosis | Airports |
|---|---|
| Demand | 253 |
| Unclear | 145 |
| Terminal | 106 |
| Runway | 10 (BOS, DCA, EWR, JFK, LGA, MIA, ORD, SAN, SEA, SFO) |
| Regulation | 1 (SNA) |

The thresholds are also judgment calls. We moved each one by 10% and checked the large and medium hubs. Most changes affect no more than three airports: Miami, Seattle and Dallas/Fort Worth are close to the runway line, and Santa Ana is close to the regulation line. The exception is the 75% load factor. Raising it to 82.5% moves 19 airports from terminal to unclear.

### Recent changes that may not last

Congestion is an average over 12 months, so a temporary problem raises the score. We do not correct for this, but we show it. Code compares late departures from March to August 2026 with the same months of 2025 at the 190 airports with enough flights. At 20 of them the share changed by 5 points or more, among them SFO, Oakland, Dallas Love Field, Midway, Fort Lauderdale, Nashville and San Diego. Both the 5 points and the minimum of 1,000 flights are judgment calls.

San Francisco is the largest case among big airports: from 18.7% to 30.0%. In March 2026 the FAA stopped side-by-side landings there, and repaving took two runways out of service for about six months ([FAA statement](https://www.faa.gov/newsroom/statements/general-statements)). With the late departures of April 2025 to March 2026 instead, SFO would score 72.2 and rank 30th, not 77.2 and 11th. Its diagnosis would still be runway.

### Official limits

`packages/scoring/src/limits.ts` lists limits that we read in the official document, with a link to each: SNA, LGB, JFK, LGA, EWR, ORD and DCA. It is not a complete list of US airport rules. A reported night curfew at San Diego is left out because we could not confirm it on the airport's site.

Santa Ana's limit is 12.2 or 12.5 million passengers a year from 2026 through 2030. The higher limit applies if traffic reached 11.21 million between 2021 and 2025 and certain mitigation measures are met. The airport [reported 11,741,325 passengers in 2023](https://ocair.com/news/2024/01/25/statistics-december-2023), so we use 12.5 million. We could not confirm that the mitigation measures are met. Current traffic is about 11.0 million, or 88%. With the lower limit it would be 90%, and the diagnosis is the same.

## The example airports

| Airport | Score | Rank of 515 | Rank range | Diagnosis | Confidence in the diagnosis |
|---|---|---|---|---|---|
| SFO | 77.2 | 11 | 5 to 31 | Runway | High |
| LAX | 65.2 | 95 | 44 to 141 | Demand: 17% below 2019 | Medium |
| SNA | 65.9 | 87 | 70 to 111 | Regulation | High |
| ANC | 50.4 | 214 | 181 to 245 | Unclear | Low |

In New England, the highest scores with a likely terminal limit are Bangor (77.8), New Haven (71.5), Portsmouth (68.6) and Portland, Maine (66.4). Confidence in the limit is medium at New Haven and Portland, and low at the others. Boston scores 73.7 but is limited by its runways.

## What-if simulator

`packages/scoring/src/simulate.ts` answers one question: if airlines added flights here, how many passengers would that bring, and would the flights fit? It is arithmetic on the user's assumptions, not a forecast.

- Added passengers a year = extra daily departures × 365 × seats per flight × share of seats filled.
- Seats and share filled start from the airport's own average in the data period. The number of extra flights is only an example, about 10% of current departures and at most 10.
- Each extra departure also adds an arrival, so it counts twice on the runways.
- The first matching result wins: over a yearly passenger limit, another official limit on flights, over 100% of the poor-weather runway rate, 85% or more of a yearly limit, no FAA runway rate, 70% or more of the runway rate, and otherwise room on the runways.
- It never says that the terminal has room, because no source shows how full a terminal is.

The side panel runs this code and the ranking in the browser, without a model call. A test checks that the panel and the chat give the same scores and order. When the chosen weights rest mostly on data an airport lacks, the airport has no score, and the panel shows how many were left out.
