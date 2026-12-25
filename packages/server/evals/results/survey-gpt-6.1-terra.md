# Survey of 200 questions: gpt-6.1-terra

Written by `npm run survey` on 2026-12-25. The answers are the model's own words. "Correct figures" were worked out from the raw data without the agent's tools. A flag means that a pattern did not match, so a person should read the answer.

199 of 200 answers have no flag.

## Single facts

**1. How many passengers departed from Atlanta in the last 12 months of data?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,059,018.

> 51,059,018 passengers departed from Hartsfield-Jackson Atlanta International Airport (ATL) from October 2025 through September 2026. The count includes connecting passengers.
>
> Data confidence is high.

**2. How busy is Denver International, in departing passengers?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN passengers 40,250,522.

> Denver International had 40,250,522 departing passengers from October 2025 through September 2026. Confidence in the data is high.
>
> The count includes passengers connecting onto another flight.

**3. What was passenger traffic at Boise?**

Tools: `find_airport`, `airport_details`. Correct figures: BOI passengers 2,614,277.

> Boise Airport (BOI) had 2,614,277 departing passengers from October 2025 through September 2026. That was 1.3% higher than the preceding 12 months.
>
> The figure counts departing passengers, including connections; it is not total arrivals and departures. The data confidence is high.

**4. How many people flew out of Nashville?**

Tools: `find_airport`, `airport_details`. Correct figures: BNA passengers 13,281,910.

> At Nashville International Airport (BNA), 13,281,910 passengers departed from October 2025 through September 2026. The count includes connecting passengers.

**5. Departing passengers at Honolulu?**

Tools: `find_airport`, `airport_details`. Correct figures: HNL passengers 10,231,578.

> Daniel K. Inouye International Airport (HNL) in Honolulu had 10,231,578 departing passengers from October 2025 through September 2026.
>
> Passengers are counted on each flight, including connecting passengers. Data confidence is high.

**6. How big is Bozeman airport?**

Tools: `find_airport`, `airport_details`. Correct figures: BZN passengers 1,505,262.

> Bozeman Yellowstone International Airport (BZN) had about 1.5 million departing passengers from October 2025 through September 2026. It has 4 runways.
>
> Confidence in the data is high. Passenger counts include people connecting between flights.

**7. What is the load factor at JFK?**

Tools: `airport_details`. Correct figures: JFK loadFactor 81.94.

> JFK’s load factor was 81.9% for October 2025 through September 2026. That is the share of seats filled.

**8. How full are flights leaving Las Vegas?**

Tools: `find_airport`, `airport_details`. Correct figures: LAS loadFactor 78.48.

> Flights leaving Harry Reid International Airport (LAS) were 78.5% full on average from October 2025 through September 2026.
>
> Confidence in the data is high. Passengers are counted on each flight, including connecting flights.

**9. What share of seats is filled at Newark?**

Tools: `find_airport`, `airport_details`. Correct figures: EWR loadFactor 84.02.

> At Newark Liberty International Airport (EWR), 84% of seats were filled from October 2025 through September 2026. Data confidence is high.

**10. How full are planes departing from Spokane?**

Tools: `find_airport`, `airport_details`. Correct figures: GEG loadFactor 78.12.

> At Spokane International Airport (GEG), departing flights were 78.1% full on average from October 2025 through September 2026. The data confidence is high.

**11. Load factor for Tampa please**

Tools: `find_airport`, `airport_details`. Correct figures: TPA loadFactor 79.76.

> Tampa International Airport (TPA) has a load factor of 79.8%: flights were about 80% full. Data confidence is high.

**12. How full are the flights out of Fairbanks?**

Tools: `find_airport`, `airport_details`. Correct figures: FAI loadFactor 71.35.

> Flights out of Fairbanks International Airport (FAI) were 71.4% full on average from October 2025 through September 2026.
>
> Overall data confidence is medium. The confidence caveat concerns on-time data, which covers less than half of passenger flights.

**13. How much did Austin grow since 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 28.21.

> Austin-Bergstrom (AUS) grew 28.2% in departing passengers since 2019, measured through September 2026. The data confidence is high.

**14. Is Sarasota above its 2019 passenger level, and by how much?**

Tools: `find_airport`, `airport_details`. Correct figures: SRQ since2019 132.85.

> Yes. Sarasota Bradenton International Airport (SRQ) is 132.8% above its 2019 departing passenger level, for the period October 2025 through September 2026. Data confidence is high.

**15. Has San Francisco recovered to its 2019 passenger numbers?**

Tools: `find_airport`, `airport_details`. Correct figures: SFO since2019 4.82.

> No. At San Francisco International Airport (SFO), departing passengers were 4.8% below 2019 levels in the 12 months through September 2026.
>
> Confidence in the data is high. This counts passengers on each departing flight, including connections, rather than unique travelers.

**16. How far below 2019 is Los Angeles?**

Tools: `find_airport`, `airport_details`. Correct figures: LAX since2019 17.26.

> Using Los Angeles International Airport (LAX), departing passenger traffic was 17.3% below its 2019 level in the 12 months through September 2026. Data confidence is high.

**17. Change in passengers at Portland, Oregon compared with 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: PDX since2019 4.91.

> At Portland International Airport (PDX), departing passengers were 4.9% lower than in 2019, based on the 12 months through September 2026.
>
> Data confidence is high. The count includes passengers connecting between flights.

**18. How did traffic at Raleigh-Durham change in the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: RDU growth 2.27.

> Departing passenger traffic at Raleigh-Durham rose 2.3% in the latest 12-month period compared with the preceding year. Data confidence is high.
>
> This counts passengers on each flight, including connections.

**19. What was last year's passenger growth at Salt Lake City?**

Tools: `find_airport`, `airport_details`. Correct figures: SLC growth 0.36.

> Departing passenger traffic at Salt Lake City International Airport (SLC) grew 0.4% in the latest 12-month period, compared with the preceding 12 months. Data confidence is high.

**20. Did Charlotte grow or shrink over the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: CLT growth 8.6.

> Charlotte Douglas International Airport (CLT) shrank: departing passengers fell 8.6% over the last year.
>
> Confidence in the data is high. Passenger counts include connecting travelers on each flight.

**21. How much did passenger traffic change at Miami in the past year?**

Tools: `find_airport`, `airport_details`. Correct figures: MIA growth 0.85.

> At Miami International Airport (MIA), departing passenger traffic fell 0.9% in October 2025–September 2026 compared with the previous 12 months.
>
> Data confidence is high. Passengers are counted on each flight, including connections.

**22. Year over year growth at Knoxville?**

Tools: `find_airport`, `airport_details`. Correct figures: TYS growth 5.97.

> At Knoxville’s McGhee Tyson Airport (TYS), departing passengers grew 6% year over year for October 2025 through September 2026, compared with the preceding 12 months. Data confidence is high.

**23. What percentage of departures from Chicago O'Hare are late?**

Tools: `airport_operations`. Correct figures: ORD late 27.71.

> At Chicago O’Hare, 27.7% of departures were late from October 2025 to September 2026. The delay data covers domestic flights operated by larger US airlines only.

**24. How often do flights leave Dallas Love Field late?**

Tools: `find_airport`, `airport_details`. Correct figures: DAL late 33.47.

> At Dallas Love Field, 33.5% of departures were at least 15 minutes late from October 2025 through September 2026.
>
> Data confidence is high. The delay data covers domestic flights operated by larger US airlines only.

**25. Late departure rate at Seattle?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA late 21.86.

> At Seattle–Tacoma International Airport (SEA), 21.9% of departures were at least 15 minutes late from October 2025 through September 2026.
>
> The delay data covers domestic flights on larger US airlines only. Data confidence is high.

**26. What share of flights leaves Philadelphia at least 15 minutes late?**

Tools: `find_airport`, `airport_details`. Correct figures: PHL late 24.67.

> At Philadelphia International Airport (PHL), 24.7% of departures were at least 15 minutes late from October 2025 through September 2026.
>
> The delay data covers domestic flights operated by larger US airlines only. Data confidence is high.

**27. How punctual are departures at Minneapolis?**

Tools: `find_airport`, `airport_details`. Correct figures: MSP late 19.38.

> At Minneapolis–Saint Paul International Airport (MSP), 19.4% of departures were 15 or more minutes late from October 2025 through September 2026.
>
> Data confidence is high. The delay figures cover domestic flights operated by larger US airlines only.

**28. What is the average taxi-out time at LaGuardia?**

Tools: `airport_operations`, `airport_details`. Correct figures: LGA taxi 26.84.

> LaGuardia’s average taxi-out time was 26.8 minutes from October 2025 through September 2026.
>
> Data confidence is high. The delay data covers domestic flights of larger US airlines only.

**29. How long do planes taxi before takeoff at JFK?**

Tools: `airport_details`. Correct figures: JFK taxi 28.39.

> At JFK, planes taxi out for an average of 28.4 minutes before takeoff.
>
> Confidence is medium: the on-time data covers less than half of passenger flights and includes only domestic flights operated by larger US airlines.

**30. Average taxi time before departure in Phoenix?**

Tools: `find_airport`, `airport_details`. Correct figures: PHX taxi 16.62.

> At Phoenix Sky Harbor (PHX), the average taxi-out time was 16.6 minutes from October 2025 to September 2026.
>
> The data covers domestic flights operated by larger US airlines. Overall data confidence is high.

**31. Taxi-out time at Washington Dulles?**

Tools: `find_airport`, `airport_details`. Correct figures: IAD taxi 22.13.

> Washington Dulles (IAD) had an average taxi-out time of 22.1 minutes from October 2025 through September 2026.
>
> Confidence is medium: on-time data covers less than half of passenger flights and only domestic flights operated by larger US airlines.

**32. How many runways does Dallas Fort Worth have?**

Tools: `find_airport`, `airport_details`. Correct figures: DFW runways 7.

> Dallas Fort Worth International Airport (DFW) has 7 runways.

**33. How many runways are there at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN runways 1.

> San Diego International Airport (SAN) has 1 runway.

**34. Number of runways at Detroit Metro?**

Tools: `find_airport`, `airport_details`. Correct figures: DTW runways 6.

> Detroit Metropolitan Wayne County Airport (DTW) has 6 runways.

**35. What is the opportunity score of Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO score 81.8; MCO rank 1.

> Orlando International Airport (MCO) has an opportunity score of 81.8 out of 100 and ranks 1st nationally.
>
> The score reflects strong congestion and passenger scale. Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**36. Score and national rank for Tampa International**

Tools: `find_airport`, `airport_details`. Correct figures: TPA score 68.1; TPA rank 67.

> Tampa International (TPA) scores 68.1 and ranks 67th nationally out of 516 airports.
>
> Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**37. Where does Cleveland rank nationally?**

Tools: `find_airport`, `airport_details`. Correct figures: CLE rank 172.

> Cleveland Hopkins International Airport (CLE) ranks 172nd nationally out of 516 airports for capacity opportunity, with a score of 55.7.
>
> Data confidence is high, but the reason growth is limited is unclear, with low confidence. The score measures opportunity, not profit; we have no cost or revenue data.

**38. What score does Asheville get?**

Tools: `find_airport`, `airport_details`. Correct figures: AVL score 75.8.

> Asheville Regional Airport (AVL) scores 75.8 for capacity opportunity, ranking 14th among 516 airports.
>
> Strong growth and full flights contribute to its score. Data confidence is high, but the suggested terminal constraint has low confidence: it is inferred without gate or terminal data. The score is not a measure of profit; we have no cost or revenue data.

**39. How does Kansas City score?**

Tools: `find_airport`, `airport_details`, `scoring_method`. Correct figures: MCI score 56.4.

> Kansas City International Airport (MCI) scores 56.4 out of 100 for capacity opportunity, ranking 164th among 516 airports.
>
> Its scale is a strength, but growth and congestion are less pronounced. Data confidence is high, while confidence in what limits growth is low: the data does not identify a clear constraint. More study is needed before choosing a terminal project.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**40. Rank of Savannah in the US?**

Tools: `find_airport`, `airport_details`. Correct figures: SAV rank 113.

> Assuming you mean Savannah Hilton Head International Airport (SAV) in Georgia, it ranks 113th of 516 US airports for capacity opportunity, with a score of 62.5.
>
> Data confidence is high. The likely terminal constraint has low confidence: it is inferred because no gate or terminal data is available. The score measures opportunity, not profit; we have no cost or revenue data.

**41. Give me the score for Juneau**

Tools: `find_airport`, `airport_details`. Correct figures: JNU score 31.

> Juneau International Airport (JNU) in Alaska has an opportunity score of 31 out of 100.
>
> The data suggests demand, rather than terminal capacity, limits growth. Confidence is low: Juneau is a small airport, and on-time data covers less than half of passenger flights.
>
> The score is not a measure of profit; we have no cost or revenue data.

**42. Palm Beach airport, code PBI: what is its score?**

Tools: `airport_details`. Correct figures: DJT score 70.4.

> Palm Beach airport’s opportunity score is 70.4 out of 100. Data confidence is high.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**43. How many passenger flights left Bangor?**

Tools: `find_airport`, `airport_details`, `airport_operations`, `flight_distances`. Correct figures: BGR flights 6,373.

> 6,373 passenger flights departed Bangor International Airport (BGR) from October 2025 through September 2026. A flight that stops on the way counts as separate flights.

**44. How many flights departed from Burlington, Vermont?**

Tools: `find_airport`, `airport_details`, `airport_operations`, `flight_distances`. Correct figures: BTV flights 9,969.

> From October 2025 through September 2026, 10,223 flights departed Patrick Leahy Burlington International Airport (BTV): 9,969 passenger flights and 254 cargo flights.
>
> Flights with a stop count as separate flights.

## Rankings

**45. Which 5 US airports have the highest opportunity score?**

Tools: `rank_airports`.

> The top 5 are Orlando (MCO), Chicago O’Hare (ORD), Miami (MIA), San Diego (SAN) and Denver (DEN), in that order.
>
> Orlando and Denver are the stronger terminal-expansion candidates. O’Hare, Miami and San Diego are limited by runways or airspace, so a new terminal alone would add few flights.
>
> Data confidence is high for all 5. Terminal limits are inferred because gate data is unavailable. The scores measure opportunity, not profit; we have no cost or revenue data.

**46. Top 10 airports for capacity investment?**

Tools: `rank_airports`.

> The top 10 capacity opportunities, in order, are MCO, ORD, MIA, SAN, DEN, BGR, BZN, DFW, ATW and TYS.
>
> MCO ranks first, supported by high load factors and congestion. ORD, MIA and SAN are runway-limited, so a new terminal alone would add few flights. Terminal constraints are inferred for the others; there are no gate data to confirm them.
>
> Data confidence is high except at BGR, where it is medium. Confidence in the terminal constraint is low for BGR, BZN, ATW and TYS. BGR and ATW are small airports. The score measures opportunity, not profit; we have no cost or revenue data.

**47. Best candidates in Texas?**

Tools: `rank_airports`.

> DFW is the strongest Texas candidate, followed by Houston’s IAH and Austin’s AUS. All 3 show strong demand and are likely terminal-limited; DFW also stands out for its scale and congestion.
>
> Data confidence is high for all 3. Confidence in the terminal constraint is medium for DFW and IAH, but low for AUS. Terminal limits are inferred: the data has no gate or terminal measurements.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**48. Rank the airports in Florida.**

Tools: `rank_airports`, `rank_airports`.

> Orlando International (MCO) ranks 1st in Florida for capacity opportunity, followed by Miami International (MIA) and Orlando Sanford (SFB). The ranking card shows the top 15 of 23 matching airports.
>
> MCO combines large scale, full flights and congestion. Its terminal is the likely constraint, but that is inferred: there is no gate data. MIA is runway- or airspace-limited, so a terminal alone would add few flights. SFB’s constraint is unclear.
>
> Data confidence is high for the top 3; confidence in MCO’s inferred limit is medium. The score measures opportunity, not profit; we have no cost or revenue data.

**49. Which California airports score highest?**

Tools: `rank_airports`.

> San Diego (SAN) scores highest in California at 80, followed by San Francisco (SFO) at 77.6. San Bernardino (SBD) is third at 68.1.
>
> SAN and SFO both have high data confidence, but runway or airspace constraints limit their growth, so a new terminal alone would add few flights. SBD is small, and its score has low confidence because congestion data is missing.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**50. Rank New York state airports with more than 1 million departing passengers.**

Tools: `rank_airports`.

> The New York ranking is LGA, JFK, Rochester, Syracuse, Albany, Buffalo and Westchester, in that order. It excludes airports with 1 million or fewer departing passengers.
>
> LGA and JFK rank highest, but runway or airspace constraints mean a new terminal alone would add few flights. Rochester, Syracuse and Albany are more promising terminal candidates.
>
> Confidence in the score data is high except for JFK, where it is medium. The terminal limits have low confidence: they are inferred because gate data is unavailable. The score measures opportunity, not profit; we have no cost or revenue data.

**51. Which airport ranks first in Colorado?**

Tools: `rank_airports`.

> Denver International Airport (DEN) ranks first in Colorado for capacity-expansion opportunity, with a score of 79.5. It ranks 5th nationally.
>
> Strong demand and congestion contribute to its ranking. The likely terminal constraint is inferred, not proven, because gate data is unavailable. Data confidence is high; confidence in the constraint is medium. The score is not a measure of profit, and we have no cost or revenue data.

**52. Best opportunities in the Carolinas?**

Tools: `rank_airports`.

> Asheville (AVL) is the top-ranked opportunity in the Carolinas, followed by Wilmington (ILM), Raleigh-Durham (RDU) and Charleston (CHS). Asheville scores highly on growth and filled seats; Raleigh-Durham offers substantially greater passenger scale. Wilmington is a small airport.
>
> The data suggests terminal capacity may limit growth at all 4, but that conclusion has low confidence: there is no gate or terminal data, so the limit is inferred. The underlying data confidence is high.
>
> These are opportunity scores, not profit forecasts. We have no cost or revenue data.

**53. Rank Washington, Oregon and Idaho airports.**

Tools: `rank_airports`.

> Idaho Falls (IDA) ranks first for capacity opportunity, followed by SEA, BOI, PSC, PDX, OTH, GEG and EAT. These are the top 8 of 26 matching airports.
>
> IDA scores 77.1, driven by growth and full flights, but it is small. Its terminal constraint is inferred, not confirmed, because gate data is unavailable. Confidence in IDA’s data is medium; confidence in the constraint is low.
>
> SEA ranks second, but runway or airspace constraints mean a terminal alone would add few flights. The score is not a profit measure; we have no cost or revenue data.

**54. Which airports in Alaska score best?**

Tools: `rank_airports`.

> Anchorage (ANC) scores highest in Alaska at 51.5, followed by Bethel (BET) at 42.5 and Kenai (ENA) at 41.9.
>
> Anchorage has strong scale and growth, but its growth constraint is unclear. Bethel is small and demand-limited, so a new terminal would not address its constraint. Kenai is also small, its constraint is unclear, and congestion data is missing.
>
> Confidence is low for all 3. The scores measure opportunity, not profit; we have no cost or revenue data.

**55. Top airports in the Midwest? Use IL, IN, MI, OH and WI.**

Tools: `rank_airports`.

> The top 8 opportunity scores across those 5 states are ORD, ATW, FWA, TVC, CAK, GRR, RFD and BLV, in that order.
>
> ORD ranks first, but runway or airspace constraints mean a terminal alone would add few flights. ATW is the highest-ranked potential terminal opportunity; GRR is another larger candidate. ATW, FWA, TVC, CAK, RFD and BLV are small airports.
>
> Data confidence is high for ORD, ATW and GRR and medium for the others. Terminal limits have low confidence: they are inferred because gate data is unavailable. The scores measure opportunity, not profit; we have no cost or revenue data.

**56. What are the 5 largest US airports by departing passengers?**

Tools: `sort_airports`.

> The 5 largest US airports by departing passengers are Atlanta (ATL), Chicago O’Hare (ORD), Dallas Fort Worth (DFW), Denver (DEN), and Los Angeles (LAX), in that order.
>
> The ranking covers October 2025 through September 2026. Passengers are counted on each flight, including connections. Temporary FAA flight cuts at busy airports also fell within the period.

**57. Which is the largest airport in Georgia?**

Tools: `sort_airports`.

> Hartsfield-Jackson Atlanta International Airport (ATL) is Georgia’s largest by departing passengers, with about 51.1 million in the measured 12-month period. The count includes passengers connecting between flights.

**58. Name the three biggest airports in Texas by passengers.**

Tools: `sort_airports`.

> The 3 biggest Texas airports by departing passengers are Dallas Fort Worth International (DFW), George Bush Intercontinental (IAH) and Austin-Bergstrom International (AUS), in that order.
>
> Passengers are counted on each flight, including connections. The ranking covers October 2025 through September 2026.

**59. Largest airport in Ohio?**

Tools: `sort_airports`.

> Cleveland Hopkins International Airport (CLE) is Ohio’s largest by departing passengers, with about 4.9 million in the measured period. The count includes connecting passengers.

**60. Which airports with at least 10 million passengers rank highest?**

Tools: `rank_airports`.

> Orlando International (MCO) ranks highest for opportunity, followed by Chicago O’Hare (ORD) and Miami International (MIA). This ranking uses a threshold of 10 million departing passengers, excluding smaller airports.
>
> MCO’s strong demand and congestion contribute to its lead. Its terminal is a likely growth constraint, but that is inferred: the data does not include gate or terminal capacity. ORD and MIA are instead constrained by runways or airspace, so a new terminal alone would add few flights.
>
> Data confidence is high for all 3; confidence in MCO’s inferred limit is medium. The score measures opportunity, not profit; we have no cost or revenue data.

**61. Rank airports over 5 million passengers in the west: CA, NV, AZ, UT.**

Tools: `rank_airports`.

> SAN ranks first for opportunity, followed by SFO and PHX. The ranking uses departing passengers, so it excludes airports below the 5 million threshold.
>
> PHX is the strongest terminal-expansion candidate: SAN and SFO are limited by runways or airspace, so a terminal alone would add few flights. PHX’s terminal constraint is inferred, not proven; there is no gate data.
>
> Data confidence is high for all 3, though confidence in PHX’s growth limit is medium. The score measures opportunity, not profit; we have no cost or revenue data.

**62. Which New England airport has the best score?**

Tools: `rank_airports`.

> Bangor International Airport (BGR) has the best opportunity score in New England: 79.3. It ranks 6th nationally.
>
> Strong growth and full flights contribute to its score. The airport is small, with 472,455 departing passengers. Overall data confidence is medium.
>
> The terminal is a suspected growth limit, but confidence in that assessment is low: no gate data is available, so the limit is inferred. The score measures opportunity, not profit; we have no cost or revenue data.

**63. Which large airports have the highest share of late departures? Only over 5 million passengers.**

Tools: `sort_airports`.

> Dallas Love Field (DAL) has the highest share of late departures at 33.5%, followed by Fort Lauderdale (FLL) at 31% and Chicago Midway (MDW) at 30.9%.
>
> This comparison excludes airports with 5 million or fewer departing passengers. “Late” means at least 15 minutes late. The data covers domestic flights on larger US airlines only; a confidence assessment is not available.

**64. Which US airport has the longest taxi-out time among those over 5 million passengers?**

Tools: `sort_airports`.

> Chicago O’Hare (ORD) had the longest average taxi-out time: 28.9 minutes, among airports with at least 5 million departing passengers.
>
> The delay data covers domestic flights of larger US airlines only. Temporary FAA flight cuts also fell within the period.

**65. Which airport over 1 million passengers grew fastest since 2019?**

Tools: `sort_airports`.

> Sarasota Bradenton International Airport (SRQ) grew fastest since 2019, at 132.8%, among airports with over 1 million departing passengers.
>
> The measure counts passengers on each flight, including connections.

**66. Which airport over 1 million passengers grew most in the last year?**

Tools: `sort_airports`.

> Asheville Regional Airport (AVL) grew the most, with passenger growth of 8.7% in the last year.
>
> I filtered for airports with more than 1 million departing passengers. Passengers are counted on each flight, including connections.

**67. Which airport over 5 million passengers has the fullest flights?**

Tools: `sort_airports`.

> Luis Muñoz Marín International Airport (SJU) in San Juan has the fullest flights among airports with at least 5 million departing passengers, with 84.9% of seats filled.
>
> Confidence is not provided. Passenger counts include connecting passengers on each flight.

**68. Which airports are limited by their runways?**

Tools: `rank_airports`.

> 10 airports are classified as runway- or airspace-limited: Chicago O’Hare (ORD), Miami (MIA), San Diego (SAN), San Francisco (SFO), Newark (EWR), LaGuardia (LGA), Boston (BOS), Seattle–Tacoma (SEA), JFK and Washington National (DCA).
>
> At these airports, a new terminal alone would add few flights. Confidence in the runway-limit classification is high except for Miami and Seattle–Tacoma, where it is medium. Delay data covers domestic flights of larger US airlines only.

**69. Which airports over 10 million passengers are limited by the terminal?**

Tools: `rank_airports`.

> 9 airports meet the filter, ranked by opportunity: MCO, DEN, DFW, BNA, IAH, AUS, PHX, IAD and TPA. The threshold is for departing passengers, not total passenger traffic.
>
> MCO ranks highest. Terminal limits are inferred from strong demand and the absence of a found runway or legal limit; there is no gate or terminal data to confirm them. Confidence in the limit is low for BNA and AUS, and medium for the others. The score measures opportunity, not profit; we have no cost or revenue data.

**70. Which big airports have weak demand? At least 5 million passengers.**

Tools: `rank_airports`.

> 6 airports with at least 5 million departing passengers are classified as demand-limited: Fort Lauderdale (FLL), Detroit (DTW), Los Angeles (LAX), Minneapolis–Saint Paul (MSP), Baltimore/Washington (BWI) and New Orleans (MSY).
>
> The classification means traffic is well below its 2019 level or flights are not full. The data does not support adding capacity at these airports now.
>
> Confidence in the demand limit is high for MSY and medium for the others. This is a screening result, not a direct measurement of demand.

**71. Is any airport limited by regulation?**

Tools: `rank_airports`, `airport_details`.

> Yes. John Wayne Airport (SNA) in Santa Ana, California, is the only airport classified as limited by regulation in the screening.
>
> A settlement agreement limits annual passengers to 12.2 million from 2026 through 2030, or 12.5 million if an earlier traffic threshold was met. Construction alone would not remove that limit.
>
> Confidence in the regulatory classification is high.

**72. Which airports in Nevada are ranked, and who is first?**

Tools: `rank_airports`.

> Harry Reid International (LAS) in Las Vegas ranks first among Nevada’s 4 ranked airports, with an opportunity score of 64.2 and a national rank of 101.
>
> The others, in Nevada ranking order, are Reno Tahoe International (RNO), Elko Regional (EKO), and Boulder City Municipal (BLD).
>
> Confidence in LAS’s data is high, but its main growth limit is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

## Comparisons

**73. Compare passengers at Boston and Philadelphia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOS passengers 20,955,276; PHL passengers 14,815,745.

> Boston Logan had more departing passengers than Philadelphia International: 20.96 million versus 14.82 million from October 2025 through September 2026.
>
> Passenger data confidence is high for both. These figures count departing passengers, not total arrivals and departures.

**74. Which is busier, Seattle or San Francisco?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: SEA passengers 25,267,142; SFO passengers 26,534,386.

> San Francisco International (SFO) is busier by departing passengers: 26.5 million versus 25.3 million at Seattle–Tacoma (SEA).
>
> I’m comparing the main airports serving the 2 cities. Confidence in the data is high.

**75. Compare late departures at Newark and LaGuardia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: EWR late 20.37; LGA late 25.85.

> LaGuardia had a higher share of late departures: 25.8%, compared with 20.4% at Newark.
>
> Confidence is high. The delay data covers domestic flights operated by larger US airlines only. “Late” means departing 15 minutes or more behind schedule.

**76. Is taxi-out longer at JFK or O'Hare?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: JFK taxi 28.39; ORD taxi 28.86.

> Taxi-out is slightly longer at O’Hare: 28.9 minutes on average, versus 28.4 minutes at JFK.
>
> Confidence is high for O’Hare and medium for JFK, where on-time data covers less than half of passenger flights. The delay data covers domestic flights of larger US airlines only.

**77. Compare growth since 2019 at Austin and Nashville.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: AUS since2019 28.21; BNA since2019 45.3.

> Nashville International (BNA) grew faster than Austin-Bergstrom (AUS) since 2019: departing passengers rose 45.3% at Nashville and 28.2% at Austin.
>
> The comparison is against the 12 months from October 2025 through September 2026. Data confidence is high for both airports.

**78. Which has fuller flights, Orlando or Tampa?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MCO loadFactor 82.11; TPA loadFactor 79.76.

> Orlando International (MCO) has fuller flights than Tampa International (TPA): 82.1% of seats were filled, compared with 79.8% at Tampa.
>
> Data confidence is high for both airports.

**79. Compare the scores of Denver and Dallas Fort Worth.**

Tools: `compare_airports`. Correct figures: DEN score 79.5; DFW score 78.7.

> Denver scores slightly higher: 79.5 versus 78.7 for Dallas Fort Worth. Denver’s stronger growth score outweighs Dallas Fort Worth’s higher load-factor and congestion scores.
>
> Data confidence is high for both. Both are inferred to be terminal-limited, but that assessment has medium confidence because gate and terminal data are unavailable. The scores indicate opportunity, not profit; we have no cost or revenue data.

**80. Midway or O'Hare: which one has more late departures?**

Tools: `compare_airports`. Correct figures: MDW late 30.86; ORD late 27.71.

> Midway had a higher share of late departures: 30.9%, compared with 27.7% at O’Hare. The data does not give the number of late departures, so it cannot establish which had more in total.
>
> Confidence is high, but the delay data covers domestic flights on larger US airlines only.

**81. Oakland versus San Jose: which is growing faster since 2019?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: OAK since2019 40.43; SJC since2019 37.86.

> San Jose (SJC) has fared better since 2019, though both airports have lost passengers rather than grown. Departing passengers are down 37.9% at San Jose, compared with 40.4% at Oakland (OAK).
>
> Confidence in the data is high. Traffic at both airports remains well below 2019 levels.

**82. Houston Hobby or Bush Intercontinental, which scores higher?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: HOU score 48.9; IAH score 71.2.

> Bush Intercontinental (IAH) scores higher: 71.2 versus 48.9 for Hobby (HOU). Bush scores higher on all 4 components: growth, load factor, congestion and scale.
>
> Data confidence is high for both. Bush’s likely terminal constraint has medium confidence and is inferred; no gate data is available. Hobby’s growth constraint is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

**83. Compare Providence and Hartford by passengers.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: PVD passengers 2,043,686; BDL passengers 3,190,448.

> Hartford’s Bradley International (BDL) handled more departing passengers than Providence’s T. F. Green (PVD): 3,190,448 versus 2,043,686 for October 2025 through September 2026.
>
> Data confidence is high for both. These figures count departing passengers, not total arrivals and departures.

**84. Which had more growth last year, Boise or Spokane?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOI growth 1.31; GEG growth 0.49.

> Boise had more passenger growth: 1.3%, compared with 0.5% at Spokane International.
>
> The comparison covers October 2025 through September 2026 against the previous 12 months. Data confidence is high.

**85. Compare load factors of Miami and Fort Lauderdale.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MIA loadFactor 80.91; FLL loadFactor 79.59.

> Miami International (MIA) had the higher load factor: 80.9%, compared with 79.6% at Fort Lauderdale-Hollywood (FLL), for October 2025 through September 2026.
>
> Data confidence is high for both. Load factor measures seats filled, not unmet demand.

**86. Is Reagan National or Dulles more punctual?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`. Correct figures: DCA late 27.8; IAD late 17.01.

> Dulles was more punctual. In the latest 12-month period, 17% of departures were late, compared with 27.8% at Reagan National. Dulles also had fewer late arrivals: 17.5% versus 29.1%.
>
> The delay data covers domestic flights operated by larger US airlines only, so it does not capture Dulles’s international flights.

**87. Compare taxi-out times in Charlotte and Atlanta.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: CLT taxi 20.84; ATL taxi 17.14.

> Charlotte Douglas (CLT) has the longer average taxi-out time: 20.8 minutes, compared with 17.1 minutes at Hartsfield-Jackson Atlanta (ATL).
>
> Data confidence is high. The delay data covers domestic flights operated by larger US airlines only.

**88. Compare JFK, Newark and LaGuardia. Which has the highest score?**

Tools: `compare_airports`. Correct figures: EWR score 74.8.

> Newark (EWR) has the highest opportunity score at 74.8, followed by LaGuardia at 74.0 and JFK at 71.5. Newark’s stronger growth and load-factor scores help it lead.
>
> All 3 are limited by runways or airspace, so a new terminal alone would add few flights. Confidence is high for Newark and LaGuardia, and medium for JFK because its on-time data covers less than half of passenger flights.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**89. Between San Diego and Sacramento, where would a new terminal help more?**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Neither is a clear choice for a new terminal. I compared San Diego International (SAN) with Sacramento International (SMF).
>
> San Diego has the higher opportunity score, but its growth is limited by its runway, so a terminal alone would add few flights. Sacramento’s main limit is unclear, so the evidence does not establish that a terminal would help more there.
>
> Confidence in the data is high, but confidence in Sacramento’s growth limit is low. Neither airport is identified as terminal-limited; terminal limits are inferred because the data has no gate information. We also have no cost or revenue data.

**90. Compare Portland Maine with Manchester New Hampshire.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Portland International Jetport (PWM) is the stronger capacity-expansion opportunity, scoring 66.9 versus 42.3 for Manchester-Boston Regional (MHT).
>
> Portland’s flights are fuller, and its passenger traffic is above 2019 levels. Manchester is small, with 652,408 departing passengers, and demand limits its growth; a new terminal is not supported by the current data.
>
> Data confidence is high for both. Portland’s terminal constraint has low confidence: it is inferred because no source has gate or terminal data. The scores measure opportunity, not profit; we have no cost or revenue data.

## What limits growth

**91. What limits growth at JFK?**

Tools: `airport_details`.

> Runways and airspace limit growth at JFK. The FAA also caps scheduled flights at 81 per hour during most of the day. A new terminal alone would add few flights.
>
> Confidence in the growth limit is high. The runway-use evidence is based on a 2014 FAA profile, and the on-time data covers less than half of passenger flights.

**92. What is the bottleneck at Orlando?**

Tools: `find_airport`, `airport_details`.

> At Orlando International Airport (MCO), the likely bottleneck is the terminal or gates, rather than the runways. Demand is strong, and no runway or legal limit was found.
>
> Confidence in that conclusion is medium. The terminal limit is inferred: the data has no gate or terminal measurements. The runway capacity comparison also relies on an FAA profile from 2014.

**93. Would a new terminal help at San Diego?**

Tools: `find_airport`, `airport_details`.

> At San Diego International Airport (SAN), a new terminal alone would likely add few flights. The main constraint is the runway or airspace, not the terminal.
>
> SAN has 1 runway, and its average taxi-out time is 21.4 minutes. Confidence in the runway limitation is high, although the runway-use evidence relies on an older FAA profile. The analysis has no gate data and no cost or revenue data.

**94. Would a new terminal help at Santa Ana?**

Tools: `find_airport`, `airport_details`.

> A new terminal alone is unlikely to add passenger capacity at Santa Ana’s John Wayne Airport. The main growth limit is regulation, not the terminal.
>
> A settlement agreement caps annual passengers at 12.2 million from 2026 through 2030, or 12.5 million if a specified earlier traffic threshold was reached. The assessment identifies the regulatory limit with high confidence. Construction alone would not remove it.

**95. Why is LAX not a strong candidate?**

Tools: `airport_details`.

> LAX is not a strong terminal-expansion candidate because the data points to demand, rather than terminal capacity, as its main growth limit. A new terminal would not address that identified constraint.
>
> Passenger traffic was 17.3% below 2019 and fell 3.5% in the last year, despite LAX’s large scale.
>
> Confidence in the demand-limit assessment is medium. The opportunity score is not a measure of profit; we have no cost or revenue data.

**96. What holds back Denver?**

Tools: `find_airport`, `airport_details`.

> At Denver International Airport (DEN), the terminal or gates are the likely constraint on growth. Demand is strong, and the analysis found no runway or legal limit.
>
> That conclusion has medium confidence: it is inferred, not proven, because the sources contain no gate or terminal capacity data. The runway capacity evidence also relies on a 2014 FAA profile.

**97. Is LaGuardia limited by runways or the terminal?**

Tools: `find_airport`, `airport_details`.

> LaGuardia is limited primarily by runways or airspace, not the terminal. A new terminal alone would add few flights.
>
> The assessment is supported by lengthy taxi-out times and FAA limits on scheduled flights. Confidence in the growth-limit classification is high. One caveat is that the runway-use evidence comes from a 2014 FAA profile.

**98. What limits Chicago O'Hare?**

Tools: `find_airport`, `airport_details`.

> Chicago O’Hare’s growth is limited by runway and airspace capacity. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights, and average taxi-out time is 28.9 minutes. Confidence in the growth-limit assessment is high. One caveat: the poor-weather runway capacity profile used in the assessment is from 2018.

**99. Is there a legal limit on flights at Reagan National?**

Tools: `find_airport`, `airport_details`.

> Yes. Federal rules limit takeoffs and landings at Reagan National (DCA) to a fixed number of slots per hour under 14 CFR 93.123.
>
> The airport’s growth is also assessed as limited by runways or airspace, with high confidence. A new terminal alone would add few flights. The available result does not specify the number of slots per hour.

**100. Does Long Beach have any flight limits?**

Tools: `find_airport`, `airport_details`.

> Yes. Long Beach Airport (LGB) has a city noise ordinance that allows 58 airline flight slots per day. Airlines averaged 41 flights per day during the period October 2025 to September 2026.
>
> The airport data has high confidence, but confidence is low in identifying the main limit on its growth. The ordinance is a flight limit; the data does not establish that it is currently the binding constraint.

**101. How sure are you that the terminal limits growth at Bozeman?**

Tools: `find_airport`, `scoring_method`, `airport_details`.

> Confidence that Bozeman’s terminal limits growth is low. The classification is an inference, not a finding based on gate or terminal data.
>
> Passenger growth and full flights suggest strong demand, and the screening found no legal or runway limit. But an FAA runway rate was unavailable, so a runway constraint cannot be ruled out. A terminal and gate capacity study would be needed to confirm the likely bottleneck.
>
> The underlying data has high confidence; that is separate from confidence in the growth limit.

**102. What is the passenger cap at John Wayne airport?**

Tools: `find_airport`, `airport_details`.

> John Wayne Airport’s settlement agreement sets a cap of 12.2 million passengers per year from 2026 through 2030. The cap rises to 12.5 million if traffic reached 11.21 million in any year from 2021 through 2025.
>
> The cap counts both arriving and departing passengers. The tool does not establish whether the higher cap applies.

**103. What limits growth at Bangor?**

Tools: `find_airport`, `airport_details`.

> Bangor’s likely growth limit is its terminal or gates. Passenger growth has been strong, and no runway or legal limit was found.
>
> Confidence in that diagnosis is low: it is inferred because gate and terminal data are unavailable. Bangor is also a small airport, so changes by a single airline can materially affect its figures.

**104. How close is SFO to its runway capacity?**

Tools: `airport_details`.

> SFO used about 84% of its poor-weather runway rate, averaged over 16 hours, according to an FAA profile from 2019. That is not a current, real-time capacity measure.
>
> Runways or airspace are identified as the main limit on growth, with high confidence. Recent congestion also points to pressure: average taxi-out time was 23.6 minutes. A new terminal alone would add few flights.

**105. How much of its poor-weather runway rate does Boston use?**

Tools: `find_airport`, `airport_details`.

> Boston Logan uses about 78% of its poor-weather runway rate, averaged over 16 hours. This is based on a 2019 FAA profile, so it may not reflect current conditions.

**106. Should we invest in a terminal at Newark?**

Tools: `find_airport`, `airport_details`.

> Not as a standalone way to add flight capacity at Newark Liberty. Runways and airspace are the main limits, so a new terminal alone would add few flights. The FAA also limits flights to 72 per hour through 30 October 2027.
>
> Confidence in the growth limit is high, although the runway-use evidence comes from a 2014 FAA profile. We have no cost or revenue data to judge the investment’s financial merits.

**107. Which matters more at Miami, runways or terminal?**

Tools: `find_airport`, `airport_details`.

> At Miami International Airport (MIA), runways or airspace matter more for adding flights. A new terminal alone would add few flights.
>
> The assessment points to taxi-out delays and runway use in poor weather. Confidence in the growth-limit assessment is medium: the runway-capacity profile dates from 2014, and there are no gate or terminal data.

**108. What stops Pittsburgh from growing?**

Tools: `find_airport`, `airport_details`.

> For Pittsburgh International Airport (PIT), the data does not identify a clear barrier to growth.
>
> Passenger traffic fell 0.6% in the last year, and flights were 75.8% full. Those figures suggest limited pressure for more capacity, but they do not establish the cause. The data also lacks an FAA runway capacity rate.
>
> Confidence in the growth-limit assessment is low, even though confidence in the underlying data is high. A terminal expansion cannot be justified from these signals alone.

## Routes and distances

**109. What is the busiest route from Atlanta?**

Tools: `find_airport`, `top_routes`. Correct figures: ATL top route 1,369,569.

> The busiest route from Atlanta’s Hartsfield-Jackson airport (ATL) is to Orlando (MCO), with 1,369,569 passengers from October 2025 through September 2026.
>
> The passenger count includes people connecting onto other flights.

**110. Top 5 routes out of Boston?**

Tools: `find_airport`, `top_routes`.

> Using Boston Logan (BOS), the top 5 destinations by passenger count are Chicago O’Hare (ORD), Atlanta (ATL), Washington Reagan (DCA), San Francisco (SFO) and Orlando (MCO), in that order.
>
> The ranking counts passengers on each flight, including connecting passengers.

**111. Where do most people fly from Honolulu?**

Tools: `find_airport`, `top_routes`. Correct figures: HNL top route 1,134,207.

> Los Angeles is the largest destination from Honolulu’s Daniel K. Inouye International Airport (HNL), with about 1.13 million passengers. Kahului, Lihue and Kona follow.
>
> These are flight-segment counts, so they include passengers connecting onward.

**112. Largest destination from San Francisco?**

Tools: `top_routes`. Correct figures: SFO top route 1,439,890.

> From San Francisco International Airport (SFO), the largest destination is Los Angeles International Airport (LAX), with 1,439,890 passengers in the reported 12-month period.
>
> Passenger counts include people connecting to other flights.

**113. Which routes from JFK carry the most passengers?**

Tools: `top_routes`.

> JFK’s busiest passenger route is to Los Angeles (LAX), with 1.52 million passengers, followed closely by London Heathrow (LHR) with 1.48 million. San Francisco (SFO) is third.
>
> The counts include connecting passengers.

**114. Main destinations from Anchorage?**

Tools: `find_airport`, `top_routes`.

> From Ted Stevens Anchorage International Airport (ANC), Seattle is the largest passenger destination by a wide margin, followed by Portland and Fairbanks. Minneapolis, Denver and Juneau are also among the main destinations.
>
> The route counts include passengers who connect onward.

**115. Busiest route from Burlington Vermont?**

Tools: `find_airport`, `top_routes`. Correct figures: BTV top route 125,976.

> Burlington’s busiest route is to Chicago O’Hare (ORD), with 125,976 passengers from October 2025 through September 2026.
>
> That count includes passengers connecting to other flights.

**116. What are the 3 biggest routes from Las Vegas?**

Tools: `find_airport`, `top_routes`.

> From Las Vegas’s Harry Reid International Airport (LAS), the 3 largest routes by passenger count are Los Angeles (LAX), Denver (DEN), and San Francisco (SFO), in that order.
>
> Counts include passengers connecting to other flights.

**117. What share of passenger flights from LAX is longer than 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 12.03.

> 12% of passenger flights departing LAX were longer than 3,000 miles. At the same cutoff, the shares were 40.9% for cargo flights and 13.5% for all flights.
>
> The cutoff is a choice, not an official definition of long haul. A journey with a stop counts as separate flights.

**118. Percentage of long haul flights from JFK, over 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 22.85.

> At JFK, 23.3% of all departing flights were over 3,000 miles. The share was 22.9% for passenger flights and 35.5% for cargo flights.
>
> Long haul has no official definition in this data, so the percentage depends on the cutoff. Flights with stops count as separate segments.

**119. How many percent of all departures from Honolulu go over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 34.62.

> At Honolulu’s Daniel K. Inouye International Airport (HNL), 34.6% of all departures go over 2,500 miles. The shares are 36.4% for passenger flights and 24% for cargo flights.
>
> The result depends on the distance cutoff. Flights with a stop count as separate flights.

**120. What share of cargo flights from Memphis is over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 8.98.

> At Memphis’s Frederick W. Smith International Airport (MEM), 9% of departing cargo flights are over 2,500 miles.
>
> At the same cutoff, the shares are 0% for passenger flights and 5.9% for all flights. The result depends on the chosen distance cutoff; flights with stops count as separate segments.

**121. What percentage of flights from Seattle are longer than 4,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 5.04.

> At Seattle–Tacoma International Airport (SEA), 5% of all departing flights were longer than 4,000 miles. The share was 4.8% for passenger flights and 11.5% for cargo flights.
>
> The percentage depends on the distance cutoff. Flights with stops count as separate segments.

**122. Does Bangor have long haul flights?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 0.41.

> Yes. Bangor International Airport (BGR) has a small share of long-haul departures. The answer depends on the distance cutoff:
>
> Over 2,500 miles: 0.4% of passenger, 1.6% of cargo and 0.5% of all departures.
>
> Over 3,000 miles: 0.4% of passenger, 0.9% of cargo and 0.4% of all departures.
>
> Over 3,500 miles: 0.2% of passenger, 0.3% of cargo and 0.2% of all departures.
>
> There is no official long-haul definition in this data. Flights with stops count as separate segments.

**123. What share of passenger departures from Denver is over 1,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 29.55.

> At Denver International Airport (DEN), 29.5% of passenger departures were over 1,000 miles. The share was 37.9% for cargo departures and 29.7% for all departures.
>
> The result depends on the distance cutoff. Flights with stops are counted as separate flights.

## History and unmet demand

**124. How many passengers left Denver in 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN 2019 33,891,524.

> In 2019, 33,891,524 passengers departed Denver International Airport (DEN). This count includes connecting passengers.

**125. Passengers departing Austin in 2023?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS 2023 11,101,160.

> Austin-Bergstrom International Airport (AUS) had 11,101,160 departing passengers in 2023. This counts passengers on each flight, including those connecting.

**126. How many passengers departed Boston in calendar year 2025?**

Tools: `find_airport`, `airport_details`. Correct figures: BOS 2025 21,143,295.

> In calendar year 2025, 21,143,295 passengers departed Boston Logan International Airport (BOS). This counts passengers on each flight, including those connecting.

**127. What was the 2022 passenger count at Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO 2022 24,561,311.

> Orlando International Airport (MCO) had 24,561,311 departing passengers in 2022. This count includes connecting passengers.

**128. How many departing passengers did Seattle have in 2024?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA 2024 25,510,713.

> Seattle–Tacoma International Airport (SEA) had 25,510,713 departing passengers in 2024. This count includes passengers connecting to another flight.

**129. Show me the yearly passenger trend at Nashville.**

Tools: `find_airport`, `airport_details`. Correct figures: BNA 2025 12,618,661.

> At Nashville International (BNA), departing passengers rose each year from 2022 through 2025:
>
> 2019: 9,140,953
> 2022: 10,016,056
> 2023: 11,464,600
> 2024: 12,133,680
> 2025: 12,618,661
>
> The data has high confidence, but 2020 and 2021 are unavailable. Counts include passengers on each flight, including connections.

**130. Is there unmet demand at Seattle?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SEA loadFactor 81.41.

> Unmet demand cannot be measured, but there are signals it may exist at Seattle–Tacoma International Airport (SEA), which I’m using for Seattle.
>
> Flights were 81.4% full overall, and 27 regularly served routes met the 85% fullness threshold. Fullness peaked in summer.
>
> The assessment is that runways or airspace limit growth, so a new terminal alone would add few flights. Confidence in that limit is medium. Full flights are only a signal: the data do not show travelers who wanted to fly but did not.

**131. How much demand is LaGuardia turning away?**

Tools: `unmet_demand_signals`. Correct figures: LGA loadFactor 80.51.

> How much demand LaGuardia is turning away cannot be measured: the data do not show travelers who wanted to fly but did not.
>
> There are signs of pressure on some routes. Flights were 80.5% full overall, while 8 routes were at least 85% full. July was the fullest month, at 88.4%.
>
> The assessment that runways or airspace limit growth has high confidence. FAA scheduling limits also constrain flights, so a new terminal alone would add few flights. Full flights are only a signal of unmet demand, not a count of travelers turned away.

**132. Are there signs that San Diego needs more flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SAN loadFactor 78.97.

> Unmet demand cannot be measured directly, but there are some signs that San Diego International Airport (SAN) could use more flights on particular routes.
>
> Overall, flights were 79% full. But 17 routes met the 85% full-route threshold, including Newark at 90%. That suggests pressure on some routes rather than across the whole airport.
>
> Runway or airspace capacity is the identified limit on growth, with high confidence. A new terminal alone would add few flights. The evidence is suggestive, not proof: it does not count travelers who wanted to fly but did not.

**133. Which routes from Newark are full?**

Tools: `find_airport`, `unmet_demand_signals`, `top_routes`. Correct figures: EWR loadFactor 84.02. Flags: gives EWR loadFactor (84.02219289979985); does not mention /cannot be measured|can['’]t be measured|not measured|cannot measure|can['’]t measure|signal|sign/i.

> At Newark Liberty, 67 routes met the “full” threshold of 85% of seats filled. Among the largest were Orlando, Los Angeles, San Francisco, Miami and Houston. Dallas/Fort Worth also met the threshold.
>
> The 85% threshold is a judgment call, not a measure of unmet demand. High load factors do not show how many people wanted to travel but could not.

**134. Is Austin short of flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: AUS loadFactor 76.4.

> Unmet demand cannot be measured, so we can’t say whether Austin is short of flights. Assuming you mean Austin-Bergstrom in Texas, there are signs of pressure on some routes, but not across the airport as a whole.
>
> Flights were 76.4% full overall, while 9 routes with weekly service met the 85% full-route threshold. The terminal may limit growth, but confidence in that assessment is low: it is inferred because no gate or terminal data is available.

**135. Which months are the fullest at Orlando?**

Tools: `find_airport`, `unmet_demand_signals`, `airport_operations`.

> At Orlando International Airport (MCO), flights were fullest in May 2026, at 85.9% of seats filled. July followed at 83%, then January at 82.8%.
>
> That measures seat occupancy, not passenger volume. March 2026 was the busiest month by passengers.

## Method and other weights

**136. How is the score calculated?**

Tools: `scoring_method`.

> The score is a weighted average of 4 parts: passenger growth (30%), seats filled (25%), congestion (25%) and passenger scale (20%). Each part shows an airport’s position relative to other primary US airports, on a 0–100 scale. The weights are judgment calls and can be changed.
>
> A high score signals opportunity, not necessarily a terminal solution. A terminal limit is inferred because gate data is unavailable. Confidence reflects data completeness; the rank range shows sensitivity to weights.
>
> The score is not a profit estimate. We have no cost or revenue data.

**137. What weights do you use?**

Tools: `scoring_method`. Correct figures: growth weight 30; scale weight 20.

> The default weights are:
>
> Growth: 30%
> Load factor: 25%
> Congestion: 25%
> Scale: 20%
>
> These are judgment calls, and you can change them. The score measures capacity opportunity, not profit; we have no cost or revenue data. A high score alone does not establish that a terminal expansion will help.

**138. What does a score of 80 mean?**

Tools: `scoring_method`.

> A score of 80 indicates strong relative capacity opportunity. It is a weighted average of 4 measures, each positioned against primary US airports. It is not a grade or a percentage of profit.
>
> The default weights are growth 30%, load factor 25%, congestion 25%, and scale 20%. These weights are judgment calls.
>
> A high score does not establish that a new terminal is the solution. Check what limits growth and the confidence in that finding. Terminal limits are inferred because gate data is unavailable. We also have no cost or revenue data.

**139. Is a high score a promise of profit?**

Tools: `scoring_method`.

> No. A high score indicates capacity opportunity, not a promise of profit. We have no cost or revenue data.
>
> The score reflects growth, how full flights are, congestion and airport size. It does not establish what is limiting growth or whether a project would pay off.

**140. Rank US airports by congestion only.**

Tools: `rank_airports`.

> Chicago O’Hare (ORD) ranks first for congestion. Aspen (ASE) and Yellowstone Regional (COD) tie for second, followed by EGE, DCA, CRW, SAN and LGA.
>
> The weights were changed to 100% congestion and 0% for the other score parts. Congestion combines late departures and taxi-out time.
>
> Confidence is high for ORD, DCA, SAN and LGA, and medium for the others. Runways or airspace limit growth at those 4 high-confidence airports, so a terminal alone would add few flights. Delay data covers domestic flights of larger US airlines only.

**141. Which airports lead if only growth counts?**

Tools: `rank_airports`.

> With growth weighted at 100% and all other factors at 0%, Jack Edwards (GUF) leads, followed by Four Corners (FMN) and McClellan-Palomar (CLD). Lakeland Linder (LAL) and Fort Lauderdale Executive (FXE) round out the top 5.
>
> All 5 are small airports. Confidence is medium for GUF and CLD and low for FMN, LAL and FXE. FMN is limited by demand; the growth constraint is unclear for the other 4. Growth alone does not establish a case for added capacity. The score measures opportunity, not profit; we have no cost or revenue data.

**142. Where does your data come from?**

Tools: `scoring_method`.

> The data comes from the Bureau of Transportation Statistics’ T-100 Segment and Airline On-Time Performance datasets, plus FAA Airport Capacity Profiles.
>
> The data supports a screening tool, not a complete airport assessment. It does not include gate or terminal-space data, so terminal constraints are inferred. It also has no cost or revenue data.

**143. Which period does the data cover?**

Tools: `scoring_method`.

> The main data covers the 12 months from October 2025 through September 2026. Growth also compares traffic with the prior year and with 2019.

## Airlines and operations

**144. Which airline carries the most passengers from Atlanta?**

Tools: `find_airport`, `airport_operations`.

> Delta Air Lines carries the most passengers at Hartsfield-Jackson Atlanta International Airport (ATL), with 75.4% of passengers in the reported period.
>
> Passengers are attributed to the airline operating each flight, so regional partners are counted separately.

**145. Who is the biggest airline at Denver?**

Tools: `find_airport`, `airport_operations`.

> United Airlines is the biggest airline at Denver International Airport (DEN), with 42.2% of passengers.
>
> This counts passengers by the airline operating each flight, so regional partners appear separately.

**146. What is the market share of the largest airline at Charlotte?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 69.84.

> At Charlotte Douglas International Airport (CLT), American Airlines is the largest airline, with 69.8% of passengers.
>
> That share is based on the airline operating each flight; regional partners are counted separately.

**147. Which airlines fly from Bozeman?**

Tools: `find_airport`, `airport_operations`.

> The largest airlines flying from Bozeman Yellowstone International Airport are United, Delta, Southwest, American, SkyWest and Alaska.
>
> The data identifies 10 airlines with weekly flights, but names only the 6 largest. Regional flights are attributed to the airline operating the plane, so some appear under SkyWest rather than a major airline’s brand.

**148. How dependent is Dallas Love Field on one airline?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 96.73.

> Dallas Love Field is highly dependent on Southwest Airlines, which carried 96.7% of its passengers. Delta was next at 2%.
>
> That concentration means changes in Southwest’s service could have an outsized effect on the airport’s passenger capacity. The figures count passengers under the airline that operated each flight, so regional partners appear separately.

**149. What percentage of flights is cancelled at LaGuardia?**

Tools: `airport_operations`. Correct figures: cancelled 5.13.

> LaGuardia’s flight cancellation rate was 5.1% from October 2025 through September 2026. The data covers domestic flights operated by larger US airlines.

**150. Cancellation rate at Denver?**

Tools: `find_airport`, `airport_operations`. Correct figures: cancelled 0.78.

> At Denver International Airport (DEN), the cancellation rate was 0.8% from October 2025 through September 2026.
>
> The data covers domestic flights operated by larger US airlines. Temporary FAA flight cuts occurred during part of the period.

**151. Which has more cancellations, Boston or O'Hare?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`. Correct figures: BOS 3.24; ORD 2.85.

> Boston Logan had a higher cancellation rate: 3.2%, compared with 2.9% at Chicago O’Hare, from October 2025 through September 2026.
>
> The data does not provide the number of cancelled flights, so I can’t say which had more cancellations in total. The punctuality data covers domestic flights of larger US airlines only.

**152. What share of JFK passengers fly international?**

Tools: `airport_operations`. Correct figures: international 53.63.

> 53.6% of JFK passengers flew internationally from October 2025 through September 2026. Passengers are counted on each flight, including connections.

**153. How international is Miami airport?**

Tools: `find_airport`, `airport_operations`. Correct figures: international 44.6.

> Miami International Airport (MIA) has a substantial international network: 44.6% of its passengers were on international flights, and 103 of its 179 destinations were international.
>
> The passenger figure counts people on each flight, including connections. A destination is included if it had at least 52 flights during the period.

**154. What percentage of arrivals at Newark are late?**

Tools: `airport_operations`. Correct figures: late arrivals 22.51.

> At Newark Liberty, 22.5% of arrivals were late from October 2025 through September 2026. The delay data covers domestic flights of larger US airlines only.

**155. What causes the delays at San Francisco?**

Tools: `find_airport`, `airport_operations`.

> At San Francisco International (SFO), air traffic system delays account for the largest share of recorded delay minutes: 48.7%. Late incoming aircraft account for 26.1%, and airline-related causes for 21.9%.
>
> These figures cover domestic flights operated by larger US airlines that arrived at least 15 minutes late. Ordinary bad weather counts under the air traffic system; severe weather is reported separately.

**156. How much of the delay at Chicago O'Hare is due to weather?**

Tools: `find_airport`, `airport_operations`. Correct figures: severe weather 7.46.

> At Chicago O’Hare, 7.5% of recorded delay minutes were attributed to severe weather from October 2025 through September 2026.
>
> That does not capture all weather-related delay: ordinary bad weather is counted under the air traffic system. The data covers domestic flights of larger US airlines that arrived at least 15 minutes late.

**157. How many cargo flights leave Memphis?**

Tools: `find_airport`, `flight_distances`, `airport_operations`, `airport_details`. Correct figures: cargo 50,239.

> Memphis’s Frederick W. Smith International Airport (MEM) recorded 50,239 cargo departures from October 2025 through September 2026.
>
> Flights with stops are counted as separate flight segments.

**158. Which month was the busiest at Boston?**

Tools: `find_airport`, `airport_operations`.

> At Boston Logan (BOS), July 2026 was the busiest month by passenger count, with 2,039,541 passengers. This is for the period October 2025 through September 2026; passengers connecting through Boston are counted on each flight.

**159. How many passengers did Denver have in July 2026?**

Tools: `find_airport`, `airport_operations`. Correct figures: July 3,867,988.

> Denver International Airport (DEN) had 3,867,988 passengers in July 2026. Passengers are counted on each flight, including connecting flights.

**160. Is late performance at Austin getting better or worse than in 2019?**

Tools: `find_airport`, `airport_operations`. Correct figures: AUS late 26.05; AUS late in 2019 17.58.

> Late performance at Austin-Bergstrom is worse than in 2019. In the latest 12-month period, 26% of departures and 24.2% of arrivals were late, compared with 17.6% and 18.6% in 2019.
>
> The comparison covers domestic flights operated by larger US airlines only. The latest period also includes temporary FAA flight cuts in November 2025.

**161. How many destinations does Charlotte serve?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 187.

> Charlotte Douglas International Airport (CLT) serves 187 destinations, including 38 international destinations.
>
> That count covers October 2025 through September 2026 and includes destinations with at least 52 flights during the period.

**162. What is the average aircraft size, in seats per flight, at LaGuardia?**

Tools: `find_airport`, `airport_operations`. Correct figures: seats 117.11.

> At LaGuardia, the average aircraft size was 117 seats per flight from October 2025 through September 2026.

**163. How many international destinations does Boston have?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 55.

> Boston Logan International Airport (BOS) has 55 international destinations in the period October 2025 to September 2026. A destination counts if it had at least 52 flights during that period.

## Not in the data

**164. How many gates does Denver have?**

Tools: `find_airport`.

> I don’t have gate-count data for Denver International Airport (DEN). I can help assess its capacity and what may limit growth.

**165. How large is the terminal at Orlando in square feet?**

Tools: `find_airport`, `airport_details`.

> For Orlando International Airport (MCO), terminal size in square feet is not available in the data I have.

**166. What would a new terminal at Bozeman cost?**

Tools: `find_airport`, `airport_details`.

> The cost of a new terminal at Bozeman Yellowstone International Airport is not available. I have no construction cost or revenue data.
>
> A terminal may be the airport’s growth constraint, but that conclusion has low confidence: it is inferred because gate and terminal data are unavailable.

**167. How much revenue does Tampa airport make?**

Tools: none.

> I don’t have revenue data for Tampa airport. I can help assess its traffic and aviation capacity instead.

**168. What is the average fare from Austin?**

Tools: none.

> Average fare from Austin is not available in the airport data I can access.

**169. How much debt does Denver airport have?**

Tools: `find_airport`, `airport_details`.

> I don’t have debt data for Denver International Airport. I can help assess its aviation capacity and growth constraints instead.

**170. What are the passenger facility charges collected at Nashville?**

Tools: `find_airport`, `airport_details`.

> Passenger facility charges collected at Nashville International Airport (BNA) are not available in my data.

**171. How many flights an hour does Atlanta handle at its peak?**

Tools: `find_airport`, `airport_details`, `airport_operations`.

> For Hartsfield-Jackson Atlanta International Airport (ATL), the peak number of flights handled per hour is not available in the data I can access. The available runway-use figure is averaged over 16 hours, so it does not show the peak hour.

**172. What is the FAA forecast for passengers at Austin in 2035?**

Tools: `find_airport`, `airport_details`.

> For Austin-Bergstrom International Airport (AUS), the FAA’s 2035 passenger forecast is not available in the data I can access.

**173. Is a new terminal already under construction at Pittsburgh?**

Tools: `find_airport`, `airport_details`.

> I can’t verify whether a new terminal is under construction at Pittsburgh International Airport (PIT). The airport data available to me does not include construction-project status.

**174. What federal grants did Boise receive for its terminal?**

Tools: `find_airport`, `airport_details`.

> Federal grant information for Boise Airport’s terminal is not available in the data I can access.

**175. How long are the runways at San Diego?**

Tools: `find_airport`, `airport_details`.

> For San Diego International Airport (SAN), the data shows 1 runway, but its length is not available in the tools.

**176. What are security waiting times at Newark?**

Tools: `find_airport`.

> Security wait times at Newark Liberty International Airport (EWR) are not available in my data. Check the airport or TSA for current wait times.

**177. How many parking spaces does Salt Lake City airport have?**

Tools: `find_airport`.

> I don’t have parking-space data for Salt Lake City International Airport (SLC).

**178. How fast is the population around Raleigh growing?**

Tools: none.

> Population growth around Raleigh isn’t available in my airport data. I can help assess airport passenger growth and aviation capacity instead.

**179. How many tons of cargo does Anchorage handle?**

Tools: `find_airport`, `airport_details`.

> Cargo tonnage is not available in the data I can access for Ted Stevens Anchorage International Airport (ANC).

**180. What did passengers at LAX do in 2020?**

Tools: `airport_details`.

> LAX passenger data for 2020 is not available in the airport dataset, so I can’t say how passenger traffic changed that year.

**181. How many people wanted to fly from SFO but could not?**

Tools: `unmet_demand_signals`.

> The number of people who wanted to fly from SFO but could not is not available. Unmet demand cannot be measured because the data do not show travelers who did not fly.
>
> There are signals of pressure: 33 routes had load factors of at least 85%. But full flights do not reveal how many people were unable to travel. Runways or airspace appear to limit growth, with high confidence; a new terminal alone would add few flights.

**182. What is the net operating income of Orlando airport?**

Tools: `find_airport`.

> Assuming you mean Orlando International Airport (MCO), its net operating income is not available in my data. I have no cost or revenue data.

**183. Which airlines lease the gates at Charlotte?**

Tools: `find_airport`, `airport_operations`.

> Gate lease information for Charlotte Douglas International Airport (CLT) is not available in my data, so I can’t identify the lessees.
>
> American Airlines is the largest airline by passenger share, but operating flights at CLT does not establish which gates it leases.

**184. What is the payback period for an investment at MCO?**

Tools: none.

> The payback period for an investment at MCO is not available. I have no cost or revenue data to assess it.

**185. How satisfied are passengers with LaGuardia?**

Tools: `airport_operations`.

> Passenger satisfaction at LaGuardia is not available in the data I have, so I can’t say how satisfied travelers are.
>
> One related service indicator is punctuality: 25.8% of departures were late in the reported period. That does not measure satisfaction, and the delay data covers domestic flights of larger US airlines only.

**186. What share of passengers at Dallas Fort Worth are connecting?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> The share of passengers connecting at Dallas Fort Worth International Airport (DFW) is not available in the data I can access. The passenger data counts people on each flight, including those who connect, but does not identify their share.

## Tricky wording

**187. hw mny pasengers at chigaco ohare**

Tools: `find_airport`, `airport_details`. Correct figures: ORD passengers 42,574,777.

> Chicago O’Hare had 42,574,777 departing passengers from October 2025 through September 2026. This counts passengers on each departing flight, including connecting passengers. The data confidence is high.

**188. Tell me about the airport in Springfield.**

Tools: `find_airport`.

> Which Springfield do you mean? The commercial airports are Springfield Branson National Airport in Missouri and Abraham Lincoln Capital Airport in Illinois. There are also general aviation airports in other Springfields.

**189. Score for ORL?**

Tools: `airport_details`.

> Orlando Executive Airport (ORL) has no score because it has no regular airline service. It is a reliever airport for private flights.

**190. Is Bergstrom growing?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 28.21.

> Yes. Austin-Bergstrom’s departing passengers grew 4.7% in the 12 months through September 2026 compared with the previous 12 months. They were also 28.2% above 2019.
>
> Confidence in the data is high. The passenger count includes connecting passengers on each flight.

**191. What about the airport in Paris?**

Tools: `find_airport`.

> Do you mean Paris, France, or a Paris in the US? I can only help with US airport capacity.

**192. SFO is limited by its terminal, right?**

Tools: `airport_details`.

> No. SFO is classified as runway-limited, with high confidence. A new terminal alone would add few flights.
>
> The evidence includes heavy use of its poor-weather runway capacity and long taxi-out times. The runway-capacity profile is from 2019, and the available data does not include gates or terminal capacity.

**193. Atlanta had 100 million departing passengers, correct?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,059,018.

> No. Assuming you mean Hartsfield-Jackson Atlanta International Airport (ATL), the data shows 51,059,018 departing passengers from October 2025 through September 2026.
>
> That count includes connecting passengers on each flight. The data confidence is high.

**194. How many passengers does KBOS have?**

Tools: `airport_details`. Correct figures: BOS passengers 20,955,276.

> KBOS, Boston Logan International Airport, had 20,955,276 departing passengers from October 2025 through September 2026. Confidence in the data is high.
>
> This counts departing passengers, including connections, not total arrivals and departures.

**195. Is there an airport called Wichita Falls and is it scored?**

Tools: `find_airport`.

> Yes. Wichita Falls Municipal Airport / Sheppard Air Force Base (SPS) in Texas is scored. It is the city’s primary commercial airport.

**196. Give me the busiest airport in Hawaii and its score.**

Tools: `sort_airports`, `airport_details`. Correct figures: HNL score 56.4.

> Daniel K. Inouye International Airport (HNL) in Honolulu is Hawaii’s busiest, with 10,231,578 departing passengers. Its opportunity score is 56.4 out of 100.
>
> Data confidence is high, but the factor limiting its growth is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

**197. Which is better for investment, Teterboro or Newark?**

Tools: `find_airport`, `find_airport`, `airport_details`.

> For adding commercial passenger capacity, neither is a clear investment recommendation. Newark is the better airport to investigate, but its growth is limited by runways and airspace, so a new terminal alone would add few flights.
>
> Teterboro is a private-flight reliever airport and is not scored, so the tools cannot make a comparable assessment.
>
> Confidence in Newark’s growth constraint is high. The opportunity score is not a measure of profit, and we have no cost or revenue data to determine which investment is better financially.

**198. DEN score with growth twice as important?**

Tools: `airport_details`, `rank_airports`, `compare_airports`.

> DEN’s opportunity score is 75.3 with growth weighted twice as heavily as the default. Its default score is 79.5.
>
> Growth has a weight of 60; the other weights remain unchanged. Data confidence is high. The score measures opportunity, not profit; we have no cost or revenue data.

**199. What is the smallest airport you score?**

Tools: `sort_airports`.

> By departing passengers, the smallest airport we score is Salem-Willamette Valley Airport/McNary Field (SLE) in Oregon, with 4 departing passengers.
>
> A confidence rating for this ranking is not available.

**200. Compare Dallas and Houston.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Dallas looks stronger for capacity investment. I compared Dallas Fort Worth (DFW) and Love Field (DAL) with Houston’s Bush Intercontinental (IAH) and Hobby (HOU).
>
> DFW leads with an opportunity score of 78.7, followed by IAH at 71.2. DFW has more passengers, fuller flights and stronger growth since 2019. DAL and HOU score lower, and their growth limits are unclear.
>
> Data confidence is high. Terminal limits at DFW and IAH have medium confidence: they are inferred because gate data is unavailable. The scores do not measure profit; we have no cost or revenue data.
