# Survey of 210 questions: gpt-6.1-terra

Written by `npm run survey` on 2026-12-26. The answers are the model's own words. "Correct figures" were worked out from the raw data without the agent's tools. A flag means that a pattern did not match, so a person should read the answer.

207 of 210 answers have no flag.

## Single facts

**1. How many passengers departed from Atlanta in the last 12 months of data?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,040,858.

> 51,040,858 passengers departed from Hartsfield-Jackson Atlanta International Airport (ATL) from September 2025 through August 2026. This includes passengers departing on connecting flights.

**2. How busy is Denver International, in departing passengers?**

Tools: `airport_details`. Correct figures: DEN passengers 40,219,855.

> Denver International recorded 40,219,855 departing passengers from September 2025 through August 2026. That includes passengers connecting onto another flight.
>
> Data confidence is high.

**3. What was passenger traffic at Boise?**

Tools: `find_airport`, `airport_details`. Correct figures: BOI passengers 2,608,770.

> Boise Airport (BOI) had 2,608,770 departing passengers from September 2025 through August 2026. That was up 1.3% from the preceding 12 months.
>
> The data has high confidence. Passengers are counted on each flight, including connections.

**4. How many people flew out of Nashville?**

Tools: `airport_details`. Correct figures: BNA passengers 13,206,097.

> 13,206,097 passengers flew out of Nashville International Airport from September 2025 through August 2026. This counts passengers on each departing flight, including connections.

**5. Departing passengers at Honolulu?**

Tools: `find_airport`, `airport_details`. Correct figures: HNL passengers 10,266,888.

> Honolulu’s Daniel K. Inouye International Airport (HNL) had 10,266,888 departing passengers from September 2025 through August 2026.
>
> Data confidence is high. Passengers are counted on each flight, including connections.

**6. How big is Bozeman airport?**

Tools: `find_airport`, `airport_details`. Correct figures: BZN passengers 1,498,077.

> Bozeman Yellowstone International Airport (BZN) had about 1.5 million departing passengers in the 12 months through August 2026.
>
> It has 4 runways; the longest is 8,994 feet. The passenger figure counts departures, including connecting passengers, rather than total airport visits. Data confidence is high.

**7. What is the load factor at JFK?**

Tools: `airport_details`. Correct figures: JFK loadFactor 81.89.

> JFK’s load factor was 81.9% from September 2025 through August 2026, meaning that share of seats was filled.
>
> Overall data confidence is medium.

**8. How full are flights leaving Las Vegas?**

Tools: `find_airport`, `airport_details`. Correct figures: LAS loadFactor 78.76.

> Flights leaving Harry Reid International Airport (LAS) in Las Vegas were 78.8% full on average from September 2025 through August 2026.
>
> Data confidence is high. The figure is an average across flights, so individual flights can be more or less full.

**9. What share of seats is filled at Newark?**

Tools: `find_airport`, `airport_details`. Correct figures: EWR loadFactor 83.97.

> At Newark Liberty International Airport (EWR), 84% of seats were filled in the latest 12-month period. The data confidence is high.

**10. How full are planes departing from Spokane?**

Tools: `find_airport`, `airport_details`. Correct figures: GEG loadFactor 78.31.

> At Spokane International Airport (GEG), departing flights were 78.3% full on average from September 2025 through August 2026.
>
> Data confidence is high. This is an average, so individual flights may be fuller or emptier.

**11. Load factor for Tampa please**

Tools: `find_airport`, `airport_details`. Correct figures: TPA loadFactor 79.71.

> Tampa International Airport (TPA) had a 79.7% load factor: that is, 79.7% of seats were filled. The data confidence is high.

**12. How full are the flights out of Fairbanks?**

Tools: `find_airport`, `airport_details`. Correct figures: FAI loadFactor 70.6.

> Flights departing Fairbanks International Airport (FAI) were 70.6% full overall in the latest 12-month period. That is the share of available seats occupied, not how full every individual flight was.

**13. How much did Austin grow since 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> Austin-Bergstrom International Airport (AUS) had 27.6% more departing passengers in September 2025–August 2026 than in calendar year 2019.
>
> Data confidence is high. The passenger count includes people connecting between flights.

**14. Is Sarasota above its 2019 passenger level, and by how much?**

Tools: `find_airport`, `airport_details`. Correct figures: SRQ since2019 132.53.

> Yes. Sarasota Bradenton’s departing passenger traffic is 132.5% above its 2019 level. The comparison uses September 2025 through August 2026 against calendar year 2019.
>
> Data confidence is high.

**15. Has San Francisco recovered to its 2019 passenger numbers?**

Tools: `find_airport`, `airport_details`. Correct figures: SFO since2019 4.95.

> No. San Francisco International Airport (SFO) had 4.9% fewer departing passengers in September 2025–August 2026 than in calendar year 2019.
>
> Confidence in the data is high. This comparison counts departing passengers, including people connecting between flights.

**16. How far below 2019 is Los Angeles?**

Tools: `find_airport`, `airport_details`. Correct figures: LAX since2019 17.16.

> At Los Angeles International Airport (LAX), departing passengers were 17.2% below the 2019 calendar-year level in the 12 months through August 2026. The data confidence is high.

**17. Change in passengers at Portland, Oregon compared with 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: PDX since2019 5.31.

> At Portland International Airport (PDX), departing passengers were down 5.3% in September 2025–August 2026 compared with calendar year 2019.
>
> Data confidence is high. The comparison uses different 12-month periods, and connecting passengers are counted on each flight.

**18. How did traffic at Raleigh-Durham change in the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: RDU growth 2.19.

> Departing passenger traffic at Raleigh-Durham increased 2.2% in the latest 12-month period, compared with the previous 12 months. The airport recorded 7,857,923 departing passengers.
>
> Confidence in the data is high. The passenger count includes people making connections.

**19. What was last year's passenger growth at Salt Lake City?**

Tools: `find_airport`, `airport_details`. Correct figures: SLC growth 0.31.

> At Salt Lake City International Airport (SLC), departing passenger traffic grew 0.3% in September 2025 through August 2026, compared with the preceding 12 months. Data confidence is high.

**20. Did Charlotte grow or shrink over the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: CLT growth 8.86.

> Charlotte Douglas (CLT) shrank: departing passengers fell 8.9% over the last year compared with the prior 12 months.
>
> Data confidence is high. The passenger count includes connecting passengers on each flight.

**21. How much did passenger traffic change at Miami in the past year?**

Tools: `find_airport`, `airport_details`. Correct figures: MIA growth 0.75.

> Departing passenger traffic at Miami International Airport (MIA) fell 0.8% in the 12 months through August 2026, compared with the previous 12 months.
>
> The count includes passengers connecting onto another flight. Data confidence is high.

**22. Year over year growth at Knoxville?**

Tools: `find_airport`, `airport_details`. Correct figures: TYS growth 5.42.

> At Knoxville’s McGhee Tyson Airport (TYS), departing passengers grew 5.4% year over year, comparing September 2025–August 2026 with the preceding 12 months.
>
> Data confidence is high. The count includes connecting passengers on each flight.

**23. What percentage of departures from Chicago O'Hare are late?**

Tools: `find_airport`, `airport_details`. Correct figures: ORD late 27.04.

> At Chicago O’Hare, 27% of departures were at least 15 minutes late in the 12 months from September 2025 through August 2026.
>
> The delay data covers domestic flights operated by larger US airlines only.

**24. How often do flights leave Dallas Love Field late?**

Tools: `find_airport`, `airport_details`. Correct figures: DAL late 32.28.

> At Dallas Love Field, 32.3% of departures were at least 15 minutes late from September 2025 through August 2026.
>
> The rate rose unusually, from 30.3% in March–August 2025 to 39% in the same months of 2026. The data does not show why. It covers domestic flights operated by larger US airlines only; data confidence is high.

**25. Late departure rate at Seattle?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA late 21.43.

> At Seattle–Tacoma International (SEA), 21.4% of departures were at least 15 minutes late from September 2025 through August 2026.
>
> The data has high confidence, but covers only domestic flights operated by larger US airlines.

**26. What share of flights leaves Philadelphia at least 15 minutes late?**

Tools: `find_airport`, `airport_details`. Correct figures: PHL late 24.21.

> At Philadelphia International Airport (PHL), 24.2% of departures were at least 15 minutes late in the 12 months through August 2026.
>
> The delay data covers domestic flights operated by larger US airlines only.

**27. How punctual are departures at Minneapolis?**

Tools: `find_airport`, `airport_details`, `airport_operations`. Correct figures: MSP late 19.26.

> At Minneapolis–Saint Paul International (MSP), 19.3% of departures were at least 15 minutes late in the latest 12-month period. That compares with 15.2% in 2019.
>
> Data confidence is high, but the delay figures cover only domestic flights operated by larger US airlines. The FAA also ordered temporary flight cuts at 40 busy airports during the period.

**28. What is the average taxi-out time at LaGuardia?**

Tools: `airport_details`. Correct figures: LGA taxi 26.41.

> LaGuardia’s average taxi-out time was 26.4 minutes for September 2025 through August 2026.
>
> The data has high confidence, but covers domestic flights of larger US airlines only.

**29. How long do planes taxi before takeoff at JFK?**

Tools: `airport_details`. Correct figures: JFK taxi 28.34.

> Planes at JFK taxi out for an average of 28.3 minutes before takeoff.
>
> Confidence is medium: the on-time data covers less than half of passenger flights and only domestic flights of larger US airlines.

**30. Average taxi time before departure in Phoenix?**

Tools: `find_airport`, `airport_details`. Correct figures: PHX taxi 16.55.

> At Phoenix Sky Harbor (PHX), the average taxi-out time before departure was 16.5 minutes.
>
> The delay data covers domestic flights operated by larger US airlines.

**31. Taxi-out time at Washington Dulles?**

Tools: `find_airport`, `airport_details`. Correct figures: IAD taxi 21.93.

> Washington Dulles (IAD) averaged 21.9 minutes of taxi-out time from September 2025 through August 2026.
>
> Confidence is medium: on-time data covers less than half of passenger flights and only domestic flights operated by larger US airlines.

**32. How many runways does Dallas Fort Worth have?**

Tools: `airport_details`. Correct figures: DFW runways 7.

> Dallas Fort Worth International Airport (DFW) has 7 runways.

**33. How many runways are there at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN runways 1.

> San Diego International Airport (SAN) has 1 runway: 09/27.

**34. Number of runways at Detroit Metro?**

Tools: `find_airport`, `airport_details`. Correct figures: DTW runways 6.

> Detroit Metropolitan Wayne County Airport (DTW) has 6 runways.

**35. What is the opportunity score of Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO score 81.9; MCO rank 1.

> Orlando International Airport (MCO) has an opportunity score of 81.9 out of 100 and ranks 1st nationally. I’ve assumed you mean MCO rather than another Orlando-area airport.
>
> The score reflects strong passenger loads, congestion and scale. Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**36. Score and national rank for Tampa International**

Tools: `find_airport`, `airport_details`. Correct figures: TPA score 67.9; TPA rank 66.

> Tampa International (TPA) has an opportunity score of 67.9 and ranks 66th nationally out of 515 airports.
>
> Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**37. Where does Cleveland rank nationally?**

Tools: `find_airport`, `airport_details`. Correct figures: CLE rank 176.

> Cleveland Hopkins (CLE) ranks 176th of 515 US airports for capacity investment opportunity, with a score of 54.9.
>
> Its size supports the score, but passenger growth is weaker. The data does not identify a clear constraint on growth, so it does not establish that a terminal expansion would help.
>
> Data confidence is high, but confidence in the growth constraint is low. The score measures opportunity, not profit; we have no cost or revenue data.

**38. What score does Asheville get?**

Tools: `find_airport`, `airport_details`. Correct figures: AVL score 75.4.

> Asheville Regional Airport (AVL) scores 75.4 out of 100 for capacity opportunity, ranking 15th nationally. Strong growth and full flights contribute to the score.
>
> Data confidence is high. The likely terminal constraint has low confidence: it is inferred because gate and terminal data are unavailable. The score is not a profit estimate; we have no cost or revenue data.

**39. How does Kansas City score?**

Tools: `find_airport`, `airport_details`. Correct figures: MCI score 56.

> Kansas City International Airport (MCI) scores 56 for capacity opportunity, ranking 164th among 515 airports.
>
> Its size contributes strongly to the score, but passenger growth was just 0.1% over the previous year. The data does not identify a clear limit on growth, so it does not establish a case for terminal expansion.
>
> Confidence in the score is high, but confidence in the growth limit is low. The score is not a measure of profit; we have no cost or revenue data.

**40. Rank of Savannah in the US?**

Tools: `find_airport`, `airport_details`. Correct figures: SAV rank 114.

> Savannah Hilton Head International (SAV) ranks 114th out of 515 US airports for capacity opportunity, with a score of 62.7.
>
> Data confidence is high, but the likely terminal constraint has low confidence: it is inferred because gate and terminal data are unavailable. The score is not a measure of profit; we have no cost or revenue data.

**41. Give me the score for Juneau**

Tools: `find_airport`, `airport_details`. Correct figures: JNU score 29.8.

> Juneau International Airport in Alaska (JNU) has an opportunity score of 29.8 out of 100.
>
> Demand appears to limit growth: flights were 60.1% full, and passenger traffic was below its 2019 level. Confidence is low because on-time data covers less than half of passenger flights and the airport is small.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**42. Palm Beach airport, code PBI: what is its score?**

Tools: `airport_details`. Correct figures: DJT score 70.8.

> Palm Beach airport’s opportunity score is 70.8 out of 100, ranking 44th among 515 airports. Data confidence is high.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**43. How many passenger flights left Bangor?**

Tools: `find_airport`, `flight_distances`. Correct figures: BGR flights 6,435.

> Bangor International Airport had 6,435 passenger flight departures from September 2025 through August 2026. Flights with stops count as separate segments.

**44. How many flights departed from Burlington, Vermont?**

Tools: `find_airport`, `flight_distances`, `airport_details`, `airport_operations`. Correct figures: BTV flights 9,849.

> Patrick Leahy Burlington International Airport (BTV) recorded 10,102 departing flights from September 2025 through August 2026: 9,849 passenger flights and 253 cargo flights.

## Rankings

**45. Which 5 US airports have the highest opportunity score?**

Tools: `rank_airports`, `airport_details`.

> The top 5, in order, are Orlando (MCO), Chicago O’Hare (ORD), Miami (MIA), San Diego (SAN), and Appleton (ATW).
>
> MCO and ATW appear terminal-limited, but that is inferred: gate data is unavailable. ATW is small. ORD, MIA and SAN are runway- or airspace-limited, so a terminal alone would add few flights.
>
> Data confidence is high for all 5; confidence in the terminal limit is medium for MCO and low for ATW. SAN’s late departures rose from 22.4% to 29.6%; the cause is unknown. Temporary FAA flight cuts occurred during the period.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**46. Top 10 airports for capacity investment?**

Tools: `rank_airports`, `airport_details`.

> MCO ranks first for capacity investment opportunity. ORD, MIA, SAN, ATW, DEN, DFW, TYS, BGR and BZN complete the top 10.
>
> ORD, MIA and SAN are runway- or airspace-limited, so a terminal alone would add few flights. The other airports’ terminal limits are inferred: there is no gate data. ATW and BGR are small.
>
> Data confidence is high except at BGR, where it is medium. SAN’s late-departure rate rose from 22.4% to 29.6% in comparable months; the cause is unknown. Temporary FAA flight cuts also fell within the period.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**47. Best candidates in Texas?**

Tools: `rank_airports`.

> Dallas Fort Worth (DFW) is the strongest Texas candidate, followed by Houston Intercontinental (IAH) and Austin (AUS). DFW’s score is 78.5, supported by high seat occupancy, congestion and scale.
>
> All 3 appear terminal-limited, but that is inferred: the data contains no gate or terminal measurements. Confidence in the data is high; confidence in the terminal limit is medium for DFW and IAH and low for AUS.
>
> Temporary FAA flight cuts during the period may affect congestion measures. The score measures opportunity, not profit; we have no cost or revenue data.

**48. Rank the airports in Florida.**

Tools: `rank_airports`.

> Orlando International (MCO) ranks 1st among Florida airports for capacity opportunity, followed by Miami International (MIA) and Orlando Sanford (SFB). The card shows the top 8 of 23 matching airports.
>
> MCO leads on the strength of its passenger volume, full flights and congestion. Its terminal is the likely growth limit, but that is inferred: the data does not include gate or terminal capacity. At MIA, runways or airspace are the likely limit, so a terminal alone would add few flights.
>
> Data confidence is high for all 3; confidence in the growth limit is medium for MCO and MIA, and low for SFB. Temporary FAA flight cuts occurred during the period and may affect congestion figures. The score measures opportunity, not profit; cost and revenue data are unavailable.

**49. Which California airports score highest?**

Tools: `rank_airports`, `airport_details`, `airport_details`.

> San Diego (SAN) scores highest in California at 79.7, followed by San Francisco (SFO) at 77.2. Both scores have high data confidence, but runway or airspace limits mean a new terminal alone would add few flights.
>
> Late departures rose from 22.4% to 29.6% at SAN and from 18.7% to 30% at SFO, comparing March–August in successive years. The data does not establish why. At SFO, landing restrictions and runway repaving also reduced landing capacity, so its congestion score may reflect temporary conditions.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**50. Rank New York state airports with more than 1 million departing passengers.**

Tools: `rank_airports`.

> LaGuardia ranks first for opportunity among New York airports with more than 1 million departing passengers. The order is LGA, JFK, Rochester, Syracuse, Albany, Westchester and Buffalo.
>
> LGA and JFK are limited by runways or airspace, so a new terminal alone would add few flights. Rochester is the highest-ranked airport with a likely terminal limit, but that limit is inferred: there is no gate data, and confidence in the limit is low.
>
> Data confidence is high for most airports, but medium for JFK and Westchester. Temporary FAA flight cuts during the period may affect the results. The score measures opportunity, not profit; cost and revenue data are unavailable.

**51. Which airport ranks first in Colorado?**

Tools: `rank_airports`.

> Denver International Airport (DEN) ranks first in Colorado for capacity opportunity, with a score of 79. It ranks 6th nationally.
>
> Strong passenger loads, congestion and scale support its ranking. Data confidence is high, but the terminal or gate constraint is inferred, not proven, because gate data is unavailable. Temporary FAA flight cuts during the period may also affect the results.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**52. Best opportunities in the Carolinas?**

Tools: `rank_airports`.

> Asheville (AVL) is the top-ranked opportunity in North and South Carolina, followed by Wilmington (ILM) and Greenville-Spartanburg (GSP). Strong growth and full flights help Asheville lead. Wilmington is a small airport, with fewer than 1 million departing passengers.
>
> The data points to a possible terminal or gate constraint at all 3, but confidence in that finding is low: it is inferred because no gate data is available. Their score data has high confidence.
>
> These are capacity-opportunity scores, not measures of profit. We have no cost or revenue data.

**53. Rank Washington, Oregon and Idaho airports.**

Tools: `rank_airports`.

> Idaho Falls (IDA) ranks first for capacity opportunity among airports in Washington, Oregon and Idaho, followed by Seattle–Tacoma (SEA). Portland (PDX) and Tri-Cities (PSC) share the next score.
>
> IDA’s strong growth and full flights drive its lead, but it is a small airport. Its likely terminal constraint is inferred, not proven: the data has no gate information. Confidence is medium in its score and low in the growth limit.
>
> SEA’s growth is constrained by runways or airspace, so a terminal alone would add few flights. The score measures opportunity, not profit; we have no cost or revenue data.

**54. Which airports in Alaska score best?**

Tools: `rank_airports`.

> Anchorage (ANC) scores best in Alaska at 50.4, followed by Bethel (BET) at 41.9 and Kenai (ENA) at 40.3.
>
> Anchorage’s score reflects its larger scale and growth, but its main growth limit is unclear. Bethel is demand-limited, so a new terminal would not address its identified constraint. Kenai’s limit is also unclear, and its congestion data is missing.
>
> Confidence is low for all 3. Bethel and Kenai are small airports. The score measures opportunity, not profit; we have no cost or revenue data.

**55. Top airports in the Midwest? Use IL, IN, MI, OH and WI.**

Tools: `rank_airports`.

> Chicago O’Hare ranks highest for opportunity across IL, IN, MI, OH and WI. However, runway or airspace capacity limits its growth, so a new terminal alone would add few flights.
>
> Appleton ranks second and is the highest-ranked terminal expansion candidate. Its strong growth and full flights support that screening result, but it is a small airport. Grand Rapids is a larger terminal candidate.
>
> Confidence in the airport data is high for these 3, but confidence in the terminal limits is low: they are inferred because gate data is unavailable. The score measures opportunity, not profit; we have no cost or revenue data.

**56. What are the 5 largest US airports by departing passengers?**

Tools: `sort_airports`.

> The 5 largest US airports by departing passengers are, in order: Atlanta (ATL), Chicago O’Hare (ORD), Dallas Fort Worth (DFW), Denver (DEN) and Los Angeles (LAX).
>
> Passengers are counted on each flight, including connections. Temporary FAA flight cuts at 40 busy airports fell within the period. The data does not provide a confidence rating.

**57. Which is the largest airport in Georgia?**

Tools: `sort_airports`.

> Hartsfield-Jackson Atlanta International Airport (ATL) is Georgia’s largest airport by departing passengers, with 51,040,858 in the 12-month period shown.
>
> Passengers are counted on each flight, including connections.

**58. Name the three biggest airports in Texas by passengers.**

Tools: `sort_airports`.

> The 3 biggest Texas airports by departing passengers are Dallas Fort Worth International (DFW), George Bush Intercontinental (IAH), and Austin-Bergstrom International (AUS), in that order.
>
> The count includes passengers on connecting flights. Temporary FAA flight cuts affected part of the period.

**59. Largest airport in Ohio?**

Tools: `sort_airports`.

> Cleveland Hopkins International Airport (CLE) is Ohio’s largest by departing passengers, with 4,861,324 in the measured period.
>
> This count includes passengers connecting to another flight.

**60. Which airports with at least 10 million passengers rank highest?**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> Orlando (MCO) ranks highest, followed by Chicago O’Hare, Miami, San Diego, Denver, Dallas Fort Worth, San Francisco and Nashville. The filter uses at least 10 million departing passengers, excluding smaller airports.
>
> Orlando’s likely terminal constraint is inferred: there is no gate data. O’Hare, Miami, San Diego and San Francisco instead face runway or airspace limits, so a terminal alone would add few flights.
>
> Data confidence is high; Orlando’s terminal-limit confidence is medium. The score measures opportunity, not profit; we have no cost or revenue data.
>
> Late departures rose from 22.4% to 29.6% at San Diego, 18.7% to 30% at San Francisco, and 25.8% to 33.4% at Nashville. The data does not establish why. San Francisco’s runway works also reduced landing capacity during the period.

**61. Rank airports over 5 million passengers in the west: CA, NV, AZ, UT.**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> SAN ranks first, followed by SFO, PHX, SNA, SLC, LAS, LAX and SMF. The filter covers CA, NV, AZ and UT airports with over 5 million departing passengers.
>
> SAN and SFO are runway-limited, so a terminal alone would add few flights. PHX is the highest-ranked potential terminal project, but its terminal constraint is inferred: no gate data is available.
>
> Score confidence is high. Late departures rose from 22.4% to 29.6% at SAN, 18.7% to 30% at SFO, and 24% to 29.9% at LAS. The data does not establish the causes; SFO runway restrictions and repaving also affected traffic and delays. We have no cost or revenue data.

**62. Which New England airport has the best score?**

Tools: `rank_airports`.

> Bangor International Airport (BGR) has the highest opportunity score in New England: 77.8. It ranks 9th nationally.
>
> Strong growth and full flights contribute to its score. The likely terminal constraint is inferred, not proven; no source has gate data.
>
> Score confidence is medium, and confidence in the terminal constraint is low. Bangor is a small airport, with fewer than 1 million departing passengers. The score is not a measure of profit; we have no cost or revenue data.

**63. Which large airports have the highest share of late departures? Only over 5 million passengers.**

Tools: `sort_airports`. Flags: does not mention /DAL/.

> Dallas Love Field had the highest share of late departures, at 32.3%, followed by Fort Lauderdale at 30.5% and Chicago Midway at 29.4%. Each had over 5 million departing passengers. “Late” means at least 15 minutes late.
>
> Confidence is limited by coverage: the delay data includes domestic flights of larger US airlines only. Temporary FAA flight cuts at 40 busy airports also occurred during the period.

**64. Which US airport has the longest taxi-out time among those over 5 million passengers?**

Tools: `sort_airports`.

> Chicago O’Hare (ORD) had the longest average taxi-out time at 28.5 minutes among airports with at least 5 million departing passengers.
>
> The measure covers domestic flights on larger US airlines only. Temporary FAA flight cuts occurred during the period; their effect on taxi-out times is not established.

**65. Which airport over 1 million passengers grew fastest since 2019?**

Tools: `sort_airports`.

> Sarasota Bradenton International Airport (SRQ) grew fastest since 2019, at 132.5%.
>
> The comparison includes airports with over 1 million departing passengers. Airports with fewer than 10,000 departing passengers in 2019 were excluded because growth from a very small base can be misleading.

**66. Which airport over 1 million passengers grew most in the last year?**

Tools: `sort_airports`.

> Asheville Regional Airport (AVL) grew the most: 9.3% in the last year, among airports with over 1 million departing passengers.
>
> This uses departing passengers, not total passengers. Connecting passengers are counted on each flight. A confidence level is not available.

**67. Which airport over 5 million passengers has the fullest flights?**

Tools: `sort_airports`.

> Luis Muñoz Marín International Airport (SJU) in San Juan had the fullest flights among airports with at least 5 million departing passengers: 85.2% of seats were filled.
>
> Passengers are counted on each flight, including connections. The period also included temporary FAA flight cuts at busy airports.

**68. Which airports are limited by their runways?**

Tools: `rank_airports`.

> 10 airports are classified as limited by runways or airspace: ORD, MIA, SAN, SFO, EWR, BOS, LGA, SEA, JFK and DCA.
>
> A new terminal alone would add few flights at these airports. Confidence in the growth-limit classification is medium for MIA and SEA and high for the others.
>
> This is a capacity screening, not a financial assessment. We have no cost or revenue data.

**69. Which airports over 10 million passengers are limited by the terminal?**

Tools: `rank_airports`.

> 9 airports match, ranked by opportunity: Orlando (MCO), Denver (DEN), Dallas Fort Worth (DFW), Nashville (BNA), Houston Intercontinental (IAH), Austin (AUS), Phoenix (PHX), Washington Dulles (IAD) and Tampa (TPA). The threshold uses departing passengers, excluding smaller airports.
>
> Terminal limits are inferred, not proven: the sources have no gate or terminal data. Confidence in that limit is low for Nashville and Austin and medium for the others. Data confidence is medium for Dulles and high for the rest.

**70. Which big airports have weak demand? At least 5 million passengers.**

Tools: `rank_airports`.

> 6 airports meet the threshold and are classified as demand-limited: FLL, DTW, LAX, MSP, BWI and MSY. I used at least 5 million departing passengers, excluding smaller airports.
>
> The classification indicates that traffic is well below its 2019 level or flights are not full, so the data does not support adding capacity now. Confidence in the classification is medium for all except MSY, where it is high.

**71. Is any airport limited by regulation?**

Tools: `rank_airports`, `airport_details`.

> Yes. John Wayne Airport (SNA) in Santa Ana, California, is the 1 airport identified as limited by regulation.
>
> A settlement agreement caps annual passengers from 2026 through 2030, so terminal construction alone would not add passengers beyond the legal limit. Confidence in the growth limit is high, but the conditions for the higher cap could not be confirmed.

**72. Which airports in Nevada are ranked, and who is first?**

Tools: `rank_airports`, `airport_details`.

> Nevada has 4 ranked airports. Harry Reid International (LAS) in Las Vegas is first, followed by Reno Tahoe (RNO), Elko Regional (EKO) and Boulder City Municipal (BLD).
>
> LAS is 92nd nationally, with an opportunity score of 65.5. Its data confidence is high, but its main growth constraint is unclear.
>
> Late departures at LAS rose from 24% to 29.9% in the comparable March–August periods; the data does not show why. The score measures opportunity, not profit, and we have no cost or revenue data.

## Comparisons

**73. Compare passengers at Boston and Philadelphia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOS passengers 20,984,982; PHL passengers 14,796,584.

> Boston Logan had more departing passengers than Philadelphia International: 20.98 million versus 14.80 million in the 12 months through August 2026.
>
> Passenger numbers fell at both airports compared with the previous 12 months: 1.9% at Boston and 1.4% at Philadelphia. Data confidence is high for both.

**74. Which is busier, Seattle or San Francisco?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: SEA passengers 25,260,466; SFO passengers 26,498,215.

> San Francisco International (SFO) is busier than Seattle–Tacoma (SEA) by departing passengers: 26.5 million versus 25.3 million in the 12 months through August 2026.
>
> I’ve compared the main airport in each city. The data confidence is high for both.

**75. Compare late departures at Newark and LaGuardia.**

Tools: `compare_airports`. Correct figures: EWR late 20.3; LGA late 24.85.

> LaGuardia had more late departures: 24.8%, compared with 20.3% at Newark. Late means at least 15 minutes behind schedule.
>
> Confidence is high, but the delay data covers only domestic flights operated by larger US airlines. It also includes a period of temporary FAA flight cuts at busy airports.

**76. Is taxi-out longer at JFK or O'Hare?**

Tools: `airport_details`, `airport_details`. Correct figures: JFK taxi 28.34; ORD taxi 28.48.

> O’Hare’s average taxi-out time is slightly longer: 28.5 minutes versus 28.3 minutes at JFK.
>
> Confidence is high for O’Hare and medium for JFK, where on-time data covers less than half of passenger flights. The delay data covers domestic flights of larger US airlines only.

**77. Compare growth since 2019 at Austin and Nashville.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: AUS since2019 27.64; BNA since2019 44.47.

> Nashville International (BNA) grew faster: departing passengers were up 44.5% since 2019, compared with 27.6% at Austin-Bergstrom (AUS).
>
> The comparison uses September 2025 through August 2026 against calendar year 2019. Data confidence is high for both airports.

**78. Which has fuller flights, Orlando or Tampa?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MCO loadFactor 82.08; TPA loadFactor 79.71.

> Orlando International (MCO) had fuller flights: 82.1% of seats were filled, compared with 79.7% at Tampa International (TPA).
>
> Both airports have high data confidence.

**79. Compare the scores of Denver and Dallas Fort Worth.**

Tools: `compare_airports`. Correct figures: DEN score 79; DFW score 78.5.

> Denver scores slightly higher: 79 versus 78.5 for Dallas Fort Worth.
>
> Denver’s stronger growth score gives it the edge. Dallas Fort Worth scores higher for filled seats and congestion; both score equally for scale.
>
> Data confidence is high for both. The likely growth limit at each is the terminal, but that assessment has medium confidence: it is inferred because gate and terminal data are unavailable. The scores measure opportunity, not returns; we have no cost or revenue data.

**80. Midway or O'Hare: which one has more late departures?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MDW late 29.39; ORD late 27.04.

> Midway had a higher share of late departures: 29.4%, compared with 27% at O’Hare. The data does not establish which had more late flights by count.
>
> Midway’s late-departure rate rose unusually, from 27% in March–August 2025 to 35.5% in the same months of 2026. The data does not show why.
>
> Confidence in the data is high. Delay figures cover domestic flights operated by larger US airlines only.

**81. Oakland versus San Jose: which is growing faster since 2019?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: OAK since2019 39.78; SJC since2019 37.52.

> San Jose (SJC) has performed better since 2019, though neither airport has grown. Departing passengers were down 37.5% at SJC, versus 39.8% at Oakland (OAK).
>
> The comparison uses the latest 12-month period against calendar year 2019. Data confidence is high for both airports.

**82. Houston Hobby or Bush Intercontinental, which scores higher?**

Tools: `compare_airports`. Correct figures: HOU score 48.3; IAH score 71.1.

> Bush Intercontinental (IAH) scores higher: 71.1 versus Hobby’s 48.3. Bush scores higher across all 4 opportunity components.
>
> Data confidence is high for both. Bush’s likely terminal limit has medium confidence and is inferred; no gate data is available. Hobby’s growth limit is unclear.
>
> Hobby’s late departures rose from 26.9% to 34.2% in the comparable recent months; the data does not show why. The score measures opportunity, not profit. We have no cost or revenue data.

**83. Compare Providence and Hartford by passengers.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: PVD passengers 2,052,778; BDL passengers 3,188,819.

> Hartford’s Bradley International (BDL) had more departing passengers than Providence’s T. F. Green (PVD): 3,188,819 versus 2,052,778 in the 12 months through August 2026.
>
> Passenger numbers fell at both airports from the previous year: 4.5% at Bradley and 2.8% at T. F. Green. Data confidence is high for both.

**84. Which had more growth last year, Boise or Spokane?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOI growth 1.34; GEG growth 0.61.

> Boise had more passenger growth: 1.3%, compared with 0.6% at Spokane International.
>
> That compares departing passengers in September 2025–August 2026 with the preceding 12 months. Data confidence is high for both airports.

**85. Compare load factors of Miami and Fort Lauderdale.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MIA loadFactor 80.97; FLL loadFactor 79.57.

> Miami International (MIA) had the higher load factor: 81% of seats were filled, compared with 79.6% at Fort Lauderdale–Hollywood International (FLL).
>
> Both figures have high data confidence. A load factor shows how full flights were, not whether there was unmet demand.

**86. Is Reagan National or Dulles more punctual?**

Tools: `airport_operations`, `airport_operations`. Correct figures: DCA late 27.31; IAD late 16.55.

> Dulles is more punctual. In the latest 12-month data, 16.6% of its departures were late, compared with 27.3% at Reagan National. Dulles also had fewer late arrivals: 17% versus 29%.
>
> The comparison covers domestic flights operated by larger US airlines, not all flights.

**87. Compare taxi-out times in Charlotte and Atlanta.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: CLT taxi 20.73; ATL taxi 17.08.

> Charlotte Douglas (CLT) had the longer average taxi-out time: 20.7 minutes, compared with 17.1 minutes at Atlanta Hartsfield-Jackson (ATL).
>
> The data has high confidence, but covers domestic flights of larger US airlines only.

**88. Compare JFK, Newark and LaGuardia. Which has the highest score?**

Tools: `compare_airports`. Correct figures: EWR score 75.7.

> Newark has the highest opportunity score at 75.7, followed by LaGuardia at 73.4 and JFK at 71.8.
>
> Newark scores higher on growth and seat occupancy. All 3 are limited by runways or airspace, so a new terminal alone would add few flights.
>
> Confidence is high for Newark and LaGuardia and medium for JFK, where on-time data covers less than half of passenger flights. The score measures opportunity, not profit; we have no cost or revenue data.

**89. Between San Diego and Sacramento, where would a new terminal help more?**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Sacramento is the more promising airport to investigate for a new terminal, but the data does not establish that a terminal would help more.
>
> San Diego International (SAN) is constrained by its runway, so a terminal alone would add few flights. At Sacramento International (SMF), the main growth limit is unclear.
>
> Confidence is high in San Diego’s runway constraint but low in Sacramento’s growth limit. Neither airport is identified as terminal-limited; any such finding would be inferred because the data has no gate information. We have no cost or revenue data.

**90. Compare Portland Maine with Manchester New Hampshire.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Portland International Jetport (PWM) is the stronger capacity opportunity, scoring 66.4 versus 42.1 for Manchester-Boston Regional Airport (MHT). Portland’s flights are fuller and its passenger traffic is above 2019 levels; Manchester’s is below them.
>
> Portland’s likely limit is its terminal or gates, making it the better candidate for terminal work. But that limit has low confidence: it is inferred without gate or terminal data. Manchester appears limited by demand, so a new terminal would not address its main constraint.
>
> Data confidence is high for both airports. The scores indicate opportunity, not profit; we have no cost or revenue data.

## What limits growth

**91. What limits growth at JFK?**

Tools: `airport_details`.

> JFK’s growth is primarily limited by runway and airspace capacity. The FAA also caps scheduled flights at 81 per hour during most of the day. A new terminal alone would add few flights.
>
> Confidence in the growth limit is high. The broader data confidence is medium because on-time data covers less than half of passenger flights.

**92. What is the bottleneck at Orlando?**

Tools: `find_airport`, `airport_details`.

> Assuming you mean Orlando International Airport (MCO), the likely bottleneck is terminal or gate capacity. Flights were 82.1% full, while the available runway evidence does not indicate a runway limit.
>
> Confidence in the bottleneck assessment is medium. The terminal limit is inferred: the sources do not include gate or terminal capacity data. The runway assessment also relies partly on an older FAA profile from 2014.

**93. Would a new terminal help at San Diego?**

Tools: `find_airport`, `airport_details`.

> At San Diego International Airport (SAN), a new terminal alone would likely add few flights. The main limit on growth is runway capacity, rather than the terminal.
>
> Confidence in that limit is high. The runway-use evidence, though, relies on an FAA profile from 2014. The airport ranks highly for opportunity, but that score does not establish a case for a terminal project; we have no cost or revenue data.

**94. Would a new terminal help at Santa Ana?**

Tools: `find_airport`, `airport_details`.

> Probably not for adding passenger capacity. At Santa Ana’s John Wayne Airport (SNA), regulation is the main growth limit, so a new terminal alone would not overcome the passenger cap.
>
> Confidence in that limit is high. The settlement’s applicable cap depends on mitigation conditions that could not be confirmed. We also have no cost or revenue data.

**95. Why is LAX not a strong candidate?**

Tools: `airport_details`.

> LAX is not a strong terminal-expansion candidate because the data points to demand, rather than terminal capacity, as the main limit on growth. A new terminal would not necessarily address that constraint.
>
> Departing passengers were down 17.2% from 2019 and 3.9% from the prior year. Its size and full flights support its opportunity score, but the weak growth signal weighs against adding capacity now.
>
> Confidence in the demand-limit assessment is medium; confidence in the underlying data is high. The score measures opportunity, not profit, and we have no cost or revenue data.

**96. What holds back Denver?**

Tools: `find_airport`, `airport_details`.

> At Denver International (DEN), the terminal or gates are the likely constraint on growth. Demand is strong, and the screening found no runway or legal limit.
>
> Passengers are up 18.7% since 2019, while flights use about 49% of the estimated poor-weather runway rate.
>
> Confidence in the growth limit is medium. The terminal constraint is inferred, not proven: the sources have no gate or terminal data, and the runway estimate comes from a 2014 FAA profile.

**97. Is LaGuardia limited by runways or the terminal?**

Tools: `find_airport`, `airport_details`.

> LaGuardia is classified as limited by runways or airspace, not the terminal. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights during controlled hours, and taxi-out times also point to congestion. Confidence in the growth-limit classification is high. One caveat: the runway-use evidence comes from an older FAA profile.

**98. What limits Chicago O'Hare?**

Tools: `airport_details`.

> O’Hare’s growth is limited primarily by runway or airspace capacity. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights, and average taxi-out time is 28.5 minutes. Confidence in the runway limit is high. The poor-weather runway capacity evidence is older, from 2018.

**99. Is there a legal limit on flights at Reagan National?**

Tools: `find_airport`, `airport_details`.

> Yes. Federal rules limit takeoffs and landings at Reagan National (DCA) through a fixed number of slots per hour under 14 CFR 93.123. The available data does not specify the number of slots.
>
> The airport’s growth limit is assessed as runway or airspace capacity, with high confidence. A new terminal alone would therefore add few flights.

**100. Does Long Beach have any flight limits?**

Tools: `find_airport`, `airport_details`.

> Yes. Long Beach Airport’s city noise ordinance allows 58 airline flight slots per day. Airlines averaged 41 flights a day during the period studied.
>
> The data does not identify one clear constraint on growth; confidence in that assessment is low. The reported slot allowance does not establish whether slots are available at particular times.

**101. How sure are you that the terminal limits growth at Bozeman?**

Tools: `find_airport`, `airport_details`.

> Confidence is low that Bozeman’s terminal limits growth. It is an inference, not a confirmed bottleneck.
>
> Passenger growth has been strong, and the screening found no runway or legal limit. But no gate or terminal data is available, and no FAA runway rate is available. Those gaps make it difficult to rule out other constraints.
>
> The underlying data confidence is high; that is separate from the low confidence in the terminal-limit conclusion.

**102. What is the passenger cap at John Wayne airport?**

Tools: `find_airport`, `airport_details`.

> John Wayne Airport’s settlement agreement sets an annual cap of 12.2 million or 12.5 million passengers for 2026 through 2030. The cap counts both arrivals and departures.
>
> The higher cap applies if traffic and mitigation conditions are met. The traffic threshold was reached, but the mitigation measures could not be confirmed, so the applicable cap remains uncertain. The assessment that regulation limits growth has high confidence.

**103. What limits growth at Bangor?**

Tools: `find_airport`, `airport_details`.

> Bangor International Airport’s likely growth limit is its terminal or gates. Passenger growth is strong, and the analysis found no runway or legal limit.
>
> Confidence in that diagnosis is low: it is inferred, not confirmed, because the sources have no gate or terminal data. Bangor is also a small airport, so a change by one airline can affect its figures.

**104. How close is SFO to its runway capacity?**

Tools: `airport_details`.

> SFO used about 84% of its poor-weather runway rate, averaged over 16 hours, according to a 2019 FAA profile. That is the available capacity indicator, not a current utilization measurement.
>
> Runways or airspace are assessed as limiting growth, with high confidence. Average taxi-out time was 23.1 minutes. Late departures rose from 18.7% in March–August 2025 to 30% in the same months of 2026; the data does not establish why.
>
> The FAA stopped side-by-side landings in March 2026, and repaving also reduced runway availability, so recent delays partly reflect those constraints. A new terminal alone would add few flights.

**105. How much of its poor-weather runway rate does Boston use?**

Tools: `find_airport`, `airport_details`.

> Boston Logan (BOS) uses about 79% of its poor-weather runway rate, averaged over 16 hours.
>
> The figure comes from an FAA profile from 2019, so it may not reflect current use. The assessment that runways or airspace limit growth has high confidence.

**106. Should we invest in a terminal at Newark?**

Tools: `find_airport`, `airport_details`.

> For adding flight capacity, I would not prioritize a new terminal at Newark Liberty (EWR) on its own. Runways or airspace are the main constraint, so a terminal alone would add few flights.
>
> The FAA limits EWR to 72 flights per hour through 30 October 2027. Confidence in the runway constraint is high, although the runway-use evidence is based on a 2014 FAA profile.
>
> This is a capacity screening, not an investment recommendation. We have no cost or revenue data.

**107. Which matters more at Miami, runways or terminal?**

Tools: `find_airport`, `airport_details`.

> At Miami International Airport (MIA), runways or airspace appear to matter more. A new terminal alone would add few flights.
>
> The evidence includes an average taxi-out time of 21.4 minutes and substantial use of the poor-weather runway rate. The growth-limit assessment has medium confidence: the runway-use profile is from 2014, and there is no gate data to verify terminal constraints.

**108. What stops Pittsburgh from growing?**

Tools: `find_airport`, `airport_details`.

> For Pittsburgh International Airport (PIT), the data does not identify one clear constraint on growth. Confidence in that assessment is low.
>
> Passengers fell 0.7% over the last year, and flights were 75.5% full. The data does not establish whether a terminal, runways or demand is the main constraint. No FAA runway capacity rate or gate data is available, so a terminal expansion cannot be identified as the solution.

## Routes and distances

**109. What is the busiest route from Atlanta?**

Tools: `find_airport`, `top_routes`. Correct figures: ATL top route 1,357,248.

> From Hartsfield-Jackson Atlanta International Airport (ATL), the busiest passenger route is to Orlando (MCO), with 1,357,248 passengers.
>
> That count includes connecting passengers.

**110. Top 5 routes out of Boston?**

Tools: `find_airport`, `top_routes`.

> For Boston Logan (BOS), the top 5 passenger routes are Chicago O’Hare, Atlanta, Washington Reagan National, San Francisco and Orlando, in that order.
>
> Chicago leads with 949,841 passengers. Counts include passengers connecting to other flights.

**111. Where do most people fly from Honolulu?**

Tools: `find_airport`, `top_routes`. Correct figures: HNL top route 1,131,426.

> Los Angeles is the most popular destination from Honolulu’s Daniel K. Inouye International Airport, with about 1.13 million passengers. Kahului, Lihue, Kona and Hilo follow.
>
> These counts include passengers connecting to other flights.

**112. Largest destination from San Francisco?**

Tools: `find_airport`, `top_routes`. Correct figures: SFO top route 1,427,673.

> Los Angeles (LAX) is the largest passenger destination from San Francisco International Airport (SFO), with about 1.43 million passengers in the period measured. The count includes connecting passengers.

**113. Which routes from JFK carry the most passengers?**

Tools: `top_routes`.

> Los Angeles (LAX) carries the most passengers from JFK, with about 1.51 million, closely followed by London Heathrow (LHR) with 1.49 million. San Francisco (SFO) is third, with about 956,000.
>
> The counts include passengers connecting to other flights.

**114. Main destinations from Anchorage?**

Tools: `find_airport`, `top_routes`.

> For Ted Stevens Anchorage International Airport (ANC), Seattle is the largest passenger destination, with 836,050 passengers. Portland and Fairbanks follow.
>
> The passenger counts include people connecting to other flights. I’ve used ANC because Anchorage has more than one airport.

**115. Busiest route from Burlington Vermont?**

Tools: `find_airport`, `top_routes`. Correct figures: BTV top route 125,024.

> Burlington’s busiest passenger route is to Chicago O’Hare (ORD), with 125,024 passengers in the 12 months from September 2025 through August 2026.
>
> The count includes passengers connecting to other flights.

**116. What are the 3 biggest routes from Las Vegas?**

Tools: `find_airport`, `top_routes`.

> From Harry Reid International Airport (LAS), the 3 largest passenger routes are Los Angeles (LAX), Denver (DEN) and San Francisco (SFO), in that order.
>
> The ranking counts passengers on each flight, including connecting passengers.

**117. What share of passenger flights from LAX is longer than 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 12.12.

> At LAX, 12.1% of passenger departures were longer than 3,000 miles. The shares were 40.3% for cargo departures and 13.6% for all departures.
>
> The cutoff is a choice, not an official definition of long haul. A journey with a stop counts as separate flights.

**118. Percentage of long haul flights from JFK, over 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 22.9.

> At JFK, 23.4% of all departing flights were over 3,000 miles. The share was 22.9% for passenger flights and 36.2% for cargo flights.
>
> There is no official long-haul definition in this data, so the result depends on the cutoff. Flights with stops count as separate segments.

**119. How many percent of all departures from Honolulu go over 2,500 miles?**

Tools: `flight_distances`. Correct figures: share 34.96.

> At Honolulu’s Daniel K. Inouye International Airport, 35% of all departures traveled more than 2,500 miles. The share was 36.9% for passenger flights and 23.7% for cargo flights.
>
> The cutoff is a choice, not an official definition of long haul. Flights with stops count as separate flights.

**120. What share of cargo flights from Memphis is over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 9.01.

> At Memphis’s Frederick W. Smith International Airport (MEM), 9% of cargo departures were over 2,500 miles. The shares were 0% for passenger departures and 5.9% for all departures.
>
> The result depends on the cutoff. Flights with stops count as separate segments.

**121. What percentage of flights from Seattle are longer than 4,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 5.03.

> At Seattle–Tacoma International Airport (SEA), 5% of all departing flights were longer than 4,000 miles. The share was 4.8% for passenger flights and 11.4% for cargo flights.
>
> These figures depend on the distance cutoff. Flights with a stop count as separate flights.

**122. Does Bangor have long haul flights?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 0.33.

> Yes. Bangor International Airport has a small share of long-haul departures, though the answer depends on the distance cutoff:
>
> Over 2,500 miles: 0.3% of passenger, 1.3% of cargo and 0.4% of all departures.
>
> Over 3,000 miles: 0.3% of passenger, 1% of cargo and 0.3% of all departures.
>
> Over 3,500 miles: 0.1% of passenger, 0.3% of cargo and 0.1% of all departures.
>
> There is no official long-haul definition in the data. Flights with stops count as separate segments.

**123. What share of passenger departures from Denver is over 1,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 29.61.

> At Denver International Airport (DEN), 29.6% of passenger departures were over 1,000 miles. The share was 39.1% for cargo departures and 29.7% for all departures.
>
> Flights with stops count as separate flights, and some departures had unknown distances.

## History and unmet demand

**124. How many passengers left Denver in 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN 2019 33,891,524.

> In 2019, 33,891,524 passengers departed Denver International Airport (DEN). This includes connecting passengers.

**125. Passengers departing Austin in 2023?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS 2023 11,101,161.

> Austin-Bergstrom International Airport (AUS) had 11,101,161 departing passengers in 2023. This counts passengers on each departing flight, including those connecting.

**126. How many passengers departed Boston in calendar year 2025?**

Tools: `find_airport`, `airport_details`. Correct figures: BOS 2025 21,143,295.

> Boston Logan International Airport (BOS) had 21,143,295 departing passengers in calendar year 2025. This counts passengers on each flight, including those connecting.

**127. What was the 2022 passenger count at Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO 2022 24,562,022.

> Orlando International Airport (MCO) had 24,562,022 departing passengers in 2022. This counts passengers on each departing flight, including connections.

**128. How many departing passengers did Seattle have in 2024?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA 2024 25,510,713.

> Seattle–Tacoma International Airport (SEA) had 25,510,713 departing passengers in 2024. This count includes connecting passengers.

**129. Show me the yearly passenger trend at Nashville.**

Tools: `find_airport`, `airport_details`. Correct figures: BNA 2025 12,619,194.

> At Nashville International Airport (BNA), departing passengers rose from 9,140,953 in 2019 to 12,619,194 in 2025. They increased each year from 2022 through 2025.
>
> The data has high confidence, but figures for 2020 and 2021 are unavailable. Counts include connecting passengers on each flight.

**130. Is there unmet demand at Seattle?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SEA loadFactor 81.5.

> Unmet demand cannot be measured directly. At Seattle–Tacoma International Airport (SEA), there are some signs of pressure, but they are not proof that demand exceeds supply.
>
> Flights were 81.5% full overall, and 27 routes with weekly service met the 85% full-route threshold. Passenger traffic was 1.1% above 2019 but 1.8% below the prior year.
>
> The airport’s growth limit is assessed as runway or airspace capacity, with medium confidence. A new terminal alone would add few flights. The runway-capacity evidence is from 2018, and temporary FAA flight cuts occurred during the measured period.

**131. How much demand is LaGuardia turning away?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: LGA loadFactor 80.36.

> How much demand LaGuardia is turning away cannot be measured; the data does not show travelers who did not fly.
>
> There are mixed signals. Flights were 80.4% full overall, though 7 routes were at least 85% full. Passenger traffic fell 2.9% from the prior year but was 3.4% above 2019.
>
> The assessment that runway or airspace capacity limits growth has high confidence. FAA scheduling limits also constrain flights, so a new terminal alone would add few flights. Temporary FAA flight cuts during the period are a further caveat when interpreting demand.

**132. Are there signs that San Diego needs more flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SAN loadFactor 79.26.

> Unmet demand cannot be measured, but there are signs that San Diego International (SAN) could use more flights on some routes. Passengers were up 6% compared with 2019, and 17 routes averaged at least 85% of seats filled. Overall, though, flights were 79.3% full, so the signals are not uniform.
>
> The main constraint is runway capacity, with high confidence. A new terminal alone would add few flights. The runway-capacity evidence includes an older FAA profile, and the full-route threshold is a judgment call.

**133. Which routes from Newark are full?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: EWR loadFactor 83.97. Flags: gives EWR loadFactor (83.96925442252359); does not mention /cannot be measured|can['’]t be measured|not measured|cannot measure|can['’]t measure|signal|sign/i.

> At Newark Liberty (EWR), 67 routes with weekly service averaged at least 85% of seats filled. The largest of those routes were:
>
> Orlando 87.6%, Los Angeles 88%, Chicago O’Hare 85.4%, San Francisco 88.8%, and Miami 85.5%.
>
> These are average load factors, not a claim that every flight was full. The 85% threshold is a judgment, and the list shows the largest full routes, not all 67.

**134. Is Austin short of flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: AUS loadFactor 76.31.

> Unmet demand cannot be measured, so it is unclear whether Austin is short of flights. For Austin-Bergstrom in Texas, the signals are mixed.
>
> Passengers were up 27.6% from 2019 and 4.6% from the prior year. But flights were 76.3% full overall, and only 9 routes met the 85% threshold for a full route.
>
> The tool suggests the terminal may limit growth, but confidence is low: that limit is inferred because no gate or terminal data is available. Temporary FAA flight cuts also fell within the period studied.

**135. Which months are the fullest at Orlando?**

Tools: `find_airport`, `unmet_demand_signals`, `airport_operations`.

> At Orlando International (MCO), the fullest months by share of seats filled were May 2026 at 85.9%, July at 83%, and January at 82.8%.
>
> That differs from the busiest month by passenger count, which was March 2026. The figures cover September 2025 through August 2026.

## Method and other weights

**136. How is the score calculated?**

Tools: `scoring_method`.

> The score is a weighted average of 4 measures: passenger growth (30%), seats filled (25%), congestion (25%) and passenger volume (20%). The weights are judgment calls and can be changed.
>
> Each measure reflects an airport’s position among primary US airports. A score of 80 means it is higher than about 80% of them.
>
> The score measures opportunity, not profit; we have no cost or revenue data. A high score does not identify the right project. Terminal limits are inferred because gate and terminal-space data are unavailable.

**137. What weights do you use?**

Tools: `scoring_method`. Correct figures: growth weight 30; scale weight 20.

> The default opportunity score uses 30% growth, 25% load factor, 25% congestion and 20% scale.
>
> These weights are judgment calls, and you can ask to change them. The score measures opportunity, not profit; we have no cost or revenue data.

**138. What does a score of 80 mean?**

Tools: `scoring_method`.

> A score of 80 indicates a strong capacity opportunity signal. It is a weighted average of 4 measures: growth, how full flights are, congestion and airport size. Each measure is scored by position among primary US airports; 80 on a measure means higher than about 80% of them.
>
> The overall score is not a profit forecast or a guarantee that renovation will help. We have no cost or revenue data. Check what limits growth and the confidence in that assessment before deciding on a project.

**139. Is a high score a promise of profit?**

Tools: `scoring_method`.

> No. A high score indicates potential capacity opportunity, not a promise of profit. We have no cost or revenue data.
>
> The score reflects traffic growth, how full flights are, congestion and airport size. It does not identify the right project on its own: check what limits growth and the confidence in that assessment.

**140. Rank US airports by congestion only.**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> Aspen (ASE) and Chicago O’Hare (ORD) tie for the highest congestion score at 95.1. The ranking uses congestion alone, based on late departures and taxi-out time.
>
> Confidence is medium for ASE and high for ORD. Delay data covers domestic flights of larger airlines only. FAA flight cuts at 40 busy airports occurred during the period.
>
> Late-departure rates changed notably between March–August 2025 and the same months in 2026: ASE fell from 36.8% to 28.4%, CRW rose from 23% to 28.1%, and SAN rose from 22.4% to 29.6%. The data does not show why.

**141. Which airports lead if only growth counts?**

Tools: `rank_airports`.

> With growth weighted at 100% and all other factors at 0%, Gulf Shores’ Jack Edwards National (GUF) leads, followed by Four Corners Regional (FMN) and McClellan-Palomar (CLD).
>
> Growth reflects passenger changes both since the prior year and since 2019. All 3 leaders are small. Confidence is medium for GUF and low for FMN and CLD.
>
> This is not a terminal-expansion recommendation: the growth limit is unclear at GUF and CLD, while demand limits FMN. The score measures opportunity, not profit; we have no cost or revenue data.

**142. Where does your data come from?**

Tools: `scoring_method`.

> The data comes from US Bureau of Transportation Statistics (BTS) and Federal Aviation Administration (FAA) public APIs and files.
>
> BTS supplies passenger, seat, route, cargo and airline performance data. FAA supplies airport locations, runway information, airport categories and runway capacity profiles. Current delays and closure notices come from the FAA’s live status API.
>
> The data does not include gate or terminal space, costs or revenue. Terminal limits are inferred, and the score measures opportunity, not profit.

**143. Which period does the data cover?**

Tools: `scoring_method`.

> The data covers the 12 months from September 2025 through August 2026. Growth also compares passenger traffic with the prior year and with 2019.
>
> FAA status is separate and retrieved live.

## Airlines and operations

**144. Which airline carries the most passengers from Atlanta?**

Tools: `find_airport`, `airport_operations`.

> Delta Air Lines carries the most passengers from Hartsfield-Jackson Atlanta International Airport (ATL): 38.4 million, or 75.2% of passengers in the reported period.
>
> Passengers are credited to the airline operating each flight, so regional partners are counted separately.

**145. Who is the biggest airline at Denver?**

Tools: `airport_operations`.

> United Air Lines is the largest airline at Denver International Airport (DEN) by passengers, with a 42% share.
>
> Passengers are attributed to the airline operating the flight, so regional partners are counted separately.

**146. What is the market share of the largest airline at Charlotte?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 69.81.

> At Charlotte Douglas International Airport (CLT), American Airlines is the largest airline, with 69.8% of passengers in the reported period.
>
> The figure counts passengers by the airline that operated the flight, so regional partners are listed separately.

**147. Which airlines fly from Bozeman?**

Tools: `find_airport`, `airport_operations`.

> At Bozeman Yellowstone International Airport (BZN), the largest airlines by passengers were United, Delta, Southwest, American, SkyWest and Horizon Air.
>
> The data counts 10 airlines with weekly flights but names only those 6. It records the airline operating each plane, so regional partners appear under their own names. It covers September 2025 through August 2026, not necessarily the current schedule.

**148. How dependent is Dallas Love Field on one airline?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 96.73.

> Dallas Love Field is highly dependent on Southwest Airlines: Southwest carried 96.7% of its passengers in the measured 12-month period. Delta was a distant second at 2%.
>
> That makes passenger traffic heavily exposed to changes in Southwest’s service. The figures count passengers under the airline operating each flight, so regional partners appear separately. They measure passenger concentration, not the airport’s financial dependence.

**149. What percentage of flights is cancelled at LaGuardia?**

Tools: `airport_operations`. Correct figures: cancelled 5.04.

> At LaGuardia, 5% of flights were cancelled from September 2025 through August 2026.
>
> The data covers domestic flights operated by larger US airlines, not every flight.

**150. Cancellation rate at Denver?**

Tools: `find_airport`, `airport_operations`. Correct figures: cancelled 0.78.

> Denver International Airport (DEN) had a 0.8% cancellation rate for September 2025 through August 2026. The data covers domestic flights of larger US airlines.

**151. Which has more cancellations, Boston or O'Hare?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`. Correct figures: BOS 3.05; ORD 2.8.

> Boston Logan had a slightly higher cancellation rate: 3% versus 2.8% at Chicago O’Hare.
>
> The data does not provide cancellation counts, so I can’t say which had more cancelled flights. The figures cover domestic flights of larger US airlines.

**152. What share of JFK passengers fly international?**

Tools: `airport_operations`. Correct figures: international 53.75.

> 53.7% of JFK’s passengers flew internationally in the 12 months through August 2026. Passengers are counted on each flight, including connecting flights.

**153. How international is Miami airport?**

Tools: `airport_operations`. Correct figures: international 44.54.

> Miami International Airport has a substantial international presence: 44.5% of its passengers were on international flights, and 102 of its 177 destinations were international.
>
> These figures cover September 2025 through August 2026. Passengers connecting through Miami are counted on each flight, and destinations count only if they had at least 52 flights during the period.

**154. What percentage of arrivals at Newark are late?**

Tools: `airport_operations`. Correct figures: late arrivals 22.4.

> At Newark Liberty, 22.4% of arrivals were late from September 2025 through August 2026.
>
> The delay data covers domestic flights of larger US airlines only. The FAA also ordered temporary flight cuts at busy airports during part of that period.

**155. What causes the delays at San Francisco?**

Tools: `find_airport`, `airport_operations`.

> Assuming you mean San Francisco International Airport (SFO), the largest recorded cause was the air traffic system: 47.9% of delay minutes. Late incoming aircraft accounted for 26.1%, and airline-related causes for 22.4%.
>
> Runway restrictions and repaving reduced landing capacity during part of the period, contributing to later delays. Late departures rose from 18.7% in March–August 2025 to 30% in the same months of 2026, but the data does not establish why.
>
> These cause figures cover delay minutes for flights arriving at least 15 minutes late, among domestic flights of larger US airlines. Ordinary bad weather is included in the air traffic system category.

**156. How much of the delay at Chicago O'Hare is due to weather?**

Tools: `find_airport`, `airport_operations`. Correct figures: severe weather 7.43.

> At Chicago O’Hare, severe weather accounted for 7.4% of delay minutes on flights arriving at least 15 minutes late.
>
> That is not the full weather-related share: ordinary bad weather is counted under the air traffic system category. The data covers domestic flights operated by larger US airlines.

**157. How many cargo flights leave Memphis?**

Tools: `flight_distances`. Correct figures: cargo 50,003.

> Memphis had 50,003 departing cargo flights from September 2025 through August 2026.
>
> Flights that stop along the way are counted as separate flight segments.

**158. Which month was the busiest at Boston?**

Tools: `find_airport`, `airport_operations`.

> July 2026 was the busiest month at Boston Logan, with 2,039,541 passengers.
>
> That count includes passengers on each flight, including connections.

**159. How many passengers did Denver have in July 2026?**

Tools: `airport_operations`. Correct figures: July 3,867,988.

> Denver International Airport recorded 3,867,988 passengers in July 2026. Passengers are counted on each flight, including connections.

**160. Is late performance at Austin getting better or worse than in 2019?**

Tools: `find_airport`, `airport_operations`. Correct figures: AUS late 25.23; AUS late in 2019 17.58.

> Late performance has worsened at Austin-Bergstrom (AUS) since 2019. Late departures rose from 17.6% to 25.2%, and late arrivals rose from 18.6% to 23.4%.
>
> The comparison uses 2019 and the latest 12-month period, September 2025 through August 2026. The delay data covers domestic flights on larger US airlines only.

**161. How many destinations does Charlotte serve?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 187.

> Charlotte Douglas International Airport (CLT) served 187 destinations, including 38 international destinations.
>
> The count covers September 2025 through August 2026. A destination counts if it had at least 52 flights during that period.

**162. What is the average aircraft size, in seats per flight, at LaGuardia?**

Tools: `airport_operations`. Correct figures: seats 117.03.

> LaGuardia averaged 117 seats per flight from September 2025 through August 2026.

**163. How many international destinations does Boston have?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 53.

> Boston Logan (BOS) has 53 international destinations in the reported period. A destination counts if it had at least 52 flights during that period.

## Not in the data

**164. How many gates does Denver have?**

Tools: `find_airport`.

> For Denver International Airport (DEN), the number of gates is not available in my data sources.

**165. How large is the terminal at Orlando in square feet?**

Tools: `find_airport`, `airport_details`.

> The terminal area in square feet is not available in the data I can access. I checked Orlando International Airport (MCO).

**166. What would a new terminal at Bozeman cost?**

Tools: `find_airport`.

> The cost of a new terminal at Bozeman Yellowstone International Airport (BZN) is not available in my data. I have no construction cost or revenue data.

**167. How much revenue does Tampa airport make?**

Tools: `find_airport`.

> Revenue data for Tampa International Airport (TPA) is not available in my tools. I can help assess its aviation capacity and growth opportunities instead.

**168. What is the average fare from Austin?**

Tools: `find_airport`.

> Average fare data is not available in my airport tools. If you mean Austin, Texas, I’m referring to Austin-Bergstrom International Airport (AUS).

**169. How much debt does Denver airport have?**

Tools: `airport_details`.

> Denver International Airport’s debt amount is not available in the data I can access.

**170. What are the passenger facility charges collected at Nashville?**

Tools: `find_airport`, `airport_details`.

> Passenger facility charge collections are not available in the data I can access for Nashville International Airport (BNA).

**171. How many flights an hour does Atlanta handle at its peak?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> For Hartsfield-Jackson Atlanta International Airport (ATL), the peak number of flights handled per hour is not available in the data I can access. The available runway-use figure is an average, not a peak-hour count.

**172. What is the FAA forecast for passengers at Austin in 2035?**

Tools: `find_airport`, `airport_details`.

> The FAA’s 2035 passenger forecast for Austin-Bergstrom International Airport (AUS) is not available in the data I can access.

**173. Is a new terminal already under construction at Pittsburgh?**

Tools: `find_airport`, `airport_details`.

> I can’t confirm whether a new terminal is under construction at Pittsburgh International Airport. The available data does not include terminal construction status.

**174. What federal grants did Boise receive for its terminal?**

Tools: `find_airport`, `airport_details`.

> Federal grant information for Boise Airport’s terminal is not available in the data I can access.

**175. What are security waiting times at Newark?**

Tools: `find_airport`.

> Security wait times for Newark Liberty International Airport (EWR) are not available in my data. You can check current estimates through TSA’s MyTSA app.

**176. How many parking spaces does Salt Lake City airport have?**

Tools: `find_airport`, `airport_details`.

> The number of parking spaces at Salt Lake City International Airport is not available in my data.

**177. How fast is the population around Raleigh growing?**

Tools: none.

> I don’t have local population-growth data, but I can help assess passenger growth and capacity at Raleigh-area airports.

**178. What did passengers at LAX do in 2020?**

Tools: `airport_details`.

> LAX’s passenger data for 2020 is not available in the data I have, so I can’t say how passenger traffic changed that year.

**179. How many people wanted to fly from SFO but could not?**

Tools: `unmet_demand_signals`.

> The number of people who wanted to fly from SFO but could not is not available. Unmet demand cannot be measured from the available data.
>
> Flights were 81.7% full overall, and 31 routes exceeded the tool’s 85% fullness threshold. But passenger traffic was 4.9% below 2019, a sign against large unmet demand.
>
> Runway and airspace limits are assessed with high confidence. Temporary runway restrictions and repaving also reduced landings during the period, so traffic may partly reflect those works.

**180. What is the net operating income of Orlando airport?**

Tools: `find_airport`.

> Net operating income is not available in the airport data I can access. I have no cost or revenue data for Orlando International Airport (MCO).

**181. Which airlines lease the gates at Charlotte?**

Tools: `find_airport`, `airport_operations`.

> Gate lease information for Charlotte Douglas International Airport (CLT) is not available in the data I have.
>
> American Airlines carries the largest share of passengers at CLT, but passenger share does not establish which gates an airline leases.

**182. What is the payback period for an investment at MCO?**

Tools: none.

> The payback period for an investment at MCO is not available. We have no cost or revenue data, so we cannot calculate it. I can help assess MCO’s airport capacity opportunity instead.

**183. How satisfied are passengers with LaGuardia?**

Tools: `airport_operations`.

> Passenger satisfaction at LaGuardia is not available in the data, so I can’t say how satisfied passengers are.
>
> One aspect of the experience is flight reliability: 28.1% of arrivals were late and 5% of flights were canceled in the reported 12-month period. Those figures are not a satisfaction rating, and the delay data covers only domestic flights operated by larger US airlines.

**184. What share of passengers at Dallas Fort Worth are connecting?**

Tools: `find_airport`, `airport_operations`.

> The share of passengers connecting at Dallas Fort Worth International Airport (DFW) is not available in the data I can access. The passenger figures count people on each flight, including connections, but do not identify how many passengers are connecting.

## Cargo and runway length

**185. How long are the runways at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN longestRunway 9,401.

> San Diego International Airport (SAN) has 1 runway, 09/27, which is 9,401 feet long.
>
> That is its physical length. The usable length can be shorter.

**186. How many tons of cargo does Anchorage handle?**

Tools: `find_airport`, `airport_cargo`. Correct figures: ANC cargo 5,820,222.5.

> Ted Stevens Anchorage International Airport (ANC) handled 5,820,222 short tons of cargo in the 12 months from September 2025 through August 2026.
>
> That total counts cargo on every flight, so cargo remaining on a plane during a fuel stop counts as both arriving and departing. Missing airline reports also mean the total is understated.

**187. What is the longest runway at Denver?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN longestRunway 16,000.

> At Denver International Airport (DEN), the longest runway is 16R/34L, at 16,000 feet. Its usable length can be shorter.

**188. Is the runway at Key West longer than 6,000 feet?**

Tools: `find_airport`, `airport_details`. Correct figures: EYW longestRunway 5,076.

> No. At Key West International Airport (EYW), the runway is 5,076 feet long.
>
> That is its physical length; the usable length can be shorter.

**189. Which US airports handle the most cargo?**

Tools: `sort_airports`.

> Anchorage (ANC) handles the most cargo, at 5,820,222 tons arriving and departing. Louisville (SDF) and Memphis (MEM) follow, with 3,773,938 and 3,279,607 tons respectively.
>
> The figures cover freight and mail on passenger and cargo flights. Cargo that stays on a plane during a fuel stop counts as both arriving and departing, which particularly affects Anchorage. Airports used mainly by cargo airlines may be missing.

**190. Which 3 airports have the longest runway?**

Tools: `sort_airports`.

> The 3 US airports with the longest runways in the data are Denver International (DEN), at 16,000 ft; Harry Reid International (LAS), at 14,835 ft; and John F. Kennedy International (JFK), at 14,511 ft.
>
> These are physical lengths. Usable runway length can be shorter, and length alone does not determine which aircraft can use a runway.

**191. How much freight leaves Louisville?**

Tools: `find_airport`, `airport_cargo`. Correct figures: departing 1,918,016.71.

> Louisville Muhammad Ali International Airport (SDF) recorded 1,918,017 short tons of departing cargo from September 2025 through August 2026.
>
> That figure includes freight and mail. Cargo is counted on every flight, so some connecting cargo may be counted more than once.

**192. How many tons of cargo arrive at Miami?**

Tools: `find_airport`, `airport_cargo`. Correct figures: arriving 1,688,040.58.

> Miami International Airport (MIA) received 1,688,041 short tons of cargo from September 2025 through August 2026.
>
> This includes freight and mail arriving on cargo and passenger flights. Cargo remaining on a plane during a fuel stop is counted as both arriving and departing.

**193. Which airline moves the most cargo at Memphis?**

Tools: `find_airport`, `airport_cargo`.

> FedEx moved the most cargo at Memphis’s Frederick W. Smith International Airport: 3,214,701 short tons, or 98% of the airport’s cargo, from September 2025 through August 2026.

**194. What share of the cargo at JFK travels on passenger planes?**

Tools: `airport_cargo`. Correct figures: share 48.79.

> At JFK, 48.8% of cargo by weight traveled on passenger flights during the 12 months from September 2025 through August 2026.
>
> Cargo includes freight and mail, and is counted on every flight, including both arrival and departure during a fuel stop.

**195. Has cargo at Los Angeles grown since 2019?**

Tools: `find_airport`, `airport_cargo`. Correct figures: change 12.74.

> No. At Los Angeles International Airport (LAX), cargo was 12.7% below its 2019 level.
>
> The comparison includes freight and mail carried on both cargo and passenger flights. Temporary FAA flight cuts occurred during the latest reporting period.

**196. How much mail goes through Louisville airport?**

Tools: `find_airport`, `airport_cargo`. Correct figures: mail 800,080.22.

> Louisville Muhammad Ali International Airport (SDF) handled 800,080 short tons of mail from September 2025 through August 2026.
>
> Mail is counted on each flight, so mail remaining aboard during a stop can be counted as both arriving and departing.

## Tricky wording

**197. hw mny pasengers at chigaco ohare**

Tools: `find_airport`, `airport_details`. Correct figures: ORD passengers 42,441,190.

> Chicago O’Hare had 42,441,190 departing passengers from September 2025 through August 2026. This counts passengers on each departing flight, including connections.

**198. Tell me about the airport in Springfield.**

Tools: `find_airport`.

> Which Springfield do you mean? There are commercial airports in Springfield, Missouri (SGF), and Springfield, Illinois (SPI), as well as general aviation airports in several other states.

**199. Score for ORL?**

Tools: `airport_details`.

> Orlando Executive Airport (ORL) is not scored because it has no regular airline service. It is a reliever airport for private flights and can take traffic away from a busy airport nearby.

**200. Is Bergstrom growing?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> Yes. Austin-Bergstrom’s departing passenger traffic grew 4.6% in the latest 12-month period compared with the previous year. It was also 27.6% above 2019.
>
> The data confidence is high. Passenger counts include people connecting between flights, so they are not limited to travelers starting their journeys in Austin.

**201. What about the airport in Paris?**

Tools: `find_airport`.

> Do you mean Paris, France, or a Paris in the US? I can help with US airports and aviation capacity, but not airports outside the US.

**202. SFO is limited by its terminal, right?**

Tools: `airport_details`.

> No. SFO is classified as runway-limited, with high confidence. A new terminal alone would add few flights.
>
> The assessment points to runway use in poor weather and long taxi-out times. Temporary runway work and a halt to side-by-side landings also reduced landing capacity, so some recent congestion may not persist.

**203. Atlanta had 100 million departing passengers, correct?**

Tools: `airport_details`. Correct figures: ATL passengers 51,040,858.

> No. Hartsfield-Jackson Atlanta International (ATL) had 51,040,858 departing passengers in the 12 months from September 2025 through August 2026.
>
> That count includes passengers connecting onto another flight. The data confidence is high.

**204. How many passengers does KBOS have?**

Tools: `airport_details`. Correct figures: BOS passengers 20,984,982.

> Boston Logan (KBOS) had 20,984,982 departing passengers from September 2025 through August 2026. This counts passengers on each flight, including connections; it is not a total of arrivals and departures.

**205. Is there an airport called Wichita Falls and is it scored?**

Tools: `find_airport`.

> Yes. Wichita Falls Municipal Airport / Sheppard Air Force Base (SPS) in Texas is a scored commercial airport.
>
> Wichita Falls also has Kickapoo Downtown Airport (CWC), a general aviation airport that is not ranked.

**206. Give me the busiest airport in Hawaii and its score.**

Tools: `sort_airports`, `airport_details`. Correct figures: HNL score 56.4.

> Daniel K. Inouye International Airport (HNL) in Honolulu is Hawaii’s busiest by departing passengers, with 10,266,888 in the measured period. Its opportunity score is 56.4, with high data confidence.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**207. Which is better for investment, Teterboro or Newark?**

Tools: `find_airport`, `find_airport`, `airport_details`. Flags: does not mention /not (scored|ranked)|no regular|never/i.

> Newark Liberty is the stronger candidate for screening commercial passenger capacity, but I can’t say which is the better investment. Teterboro is an unranked reliever airport for private flights, so it is not directly comparable.
>
> Newark scores 75.7, but its growth is limited by runways or airspace. A new terminal alone would add few flights. Confidence in that growth limit is high.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**208. DEN score with growth twice as important?**

Tools: `compare_airports`, `airport_details`.

> DEN’s opportunity score is 74.7 with growth weighted at 60 instead of 30; the other weights are unchanged. Its default-weight score is 79.
>
> Data confidence is high. The score measures opportunity, not profit; we have no cost or revenue data. The likely terminal constraint has medium confidence and is inferred because no gate or terminal data is available.

**209. What is the smallest airport you score?**

Tools: `sort_airports`, `airport_details`.

> By departing passenger count, the smallest airport scored is Salem-Willamette Valley Airport (SLE) in Oregon, with 4 departing passengers in the measured 12-month period.
>
> Confidence in its score is low: some airline reports are missing, so the passenger total is understated, and there is no on-time data to score congestion.

**210. Compare Dallas and Houston.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Dallas/Fort Worth (DFW) scores higher for capacity opportunity than Houston’s George Bush Intercontinental (IAH): 78.5 versus 71.1. I’ve used these airports for the city comparison.
>
> DFW has more departing passengers, fuller flights and a higher share of late departures. Both airports are classified as likely terminal-limited, but that is an inference: there is no gate or terminal data to confirm it.
>
> Data confidence is high for both; confidence in the growth-limit assessment is medium. The score is not a profit estimate, and we have no cost or revenue data.
