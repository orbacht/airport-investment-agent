# Survey of 210 questions: gpt-6.1-terra

Written by `npm run survey` on 2026-12-26. The answers are the model's own words. "Correct figures" were worked out from the raw data without the agent's tools. A flag means that a pattern did not match, so a person should read the answer.

208 of 210 answers have no flag.

## Single facts

**1. How many passengers departed from Atlanta in the last 12 months of data?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,059,018.

> Hartsfield-Jackson Atlanta International Airport (ATL) had 51,059,018 departing passengers from October 2025 through September 2026.
>
> The count includes passengers connecting onto another flight. Data confidence is high.

**2. How busy is Denver International, in departing passengers?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN passengers 40,250,522.

> Denver International (DEN) recorded 40,250,522 departing passengers from October 2025 through September 2026. Data confidence is high. Passengers are counted on each departing flight, including connections.

**3. What was passenger traffic at Boise?**

Tools: `find_airport`, `airport_details`. Correct figures: BOI passengers 2,614,277.

> Boise Air Terminal (BOI) had 2,614,277 departing passengers from October 2025 through September 2026. That was 1.3% more than in the preceding 12 months.
>
> Data confidence is high. Passengers are counted on each flight, including connections.

**4. How many people flew out of Nashville?**

Tools: `find_airport`, `airport_details`. Correct figures: BNA passengers 13,281,910.

> Nashville International Airport (BNA) recorded 13,281,910 departing passengers from October 2025 through September 2026. The data has high confidence.
>
> Passengers are counted on each flight, including connections.

**5. Departing passengers at Honolulu?**

Tools: `find_airport`, `airport_details`. Correct figures: HNL passengers 10,231,578.

> Honolulu’s Daniel K. Inouye International Airport (HNL) had 10,231,578 departing passengers from October 2025 through September 2026. Passengers are counted on each flight, including connections. Data confidence is high.

**6. How big is Bozeman airport?**

Tools: `find_airport`, `airport_details`. Correct figures: BZN passengers 1,505,262.

> Bozeman Yellowstone International Airport (BZN) had about 1.5 million departing passengers from October 2025 through September 2026. It has 4 runways, with the longest measuring 8,994 feet.
>
> The passenger data has high confidence. It counts passengers on each flight, including connections.

**7. What is the load factor at JFK?**

Tools: `airport_details`. Correct figures: JFK loadFactor 81.94.

> JFK’s load factor was 81.9% for October 2025 through September 2026. This means 81.9% of available seats were filled.

**8. How full are flights leaving Las Vegas?**

Tools: `find_airport`, `airport_details`. Correct figures: LAS loadFactor 78.48.

> At Harry Reid International Airport (LAS), departing flights were 78.5% full on average.
>
> The data confidence is high. Passengers are counted on each flight, including connecting flights.

**9. What share of seats is filled at Newark?**

Tools: `find_airport`, `airport_details`. Correct figures: EWR loadFactor 84.02.

> At Newark Liberty International Airport (EWR), 84% of seats were filled from October 2025 through September 2026. Data confidence is high.

**10. How full are planes departing from Spokane?**

Tools: `find_airport`, `airport_details`. Correct figures: GEG loadFactor 78.12.

> At Spokane International Airport (GEG), departing flights were 78.1% full overall from October 2025 through September 2026. Data confidence is high.

**11. Load factor for Tampa please**

Tools: `find_airport`, `airport_details`. Correct figures: TPA loadFactor 79.76.

> Tampa International Airport (TPA) had a 79.8% load factor from October 2025 through September 2026. That means 79.8% of available seats were filled. The data confidence is high.

**12. How full are the flights out of Fairbanks?**

Tools: `find_airport`, `airport_details`. Correct figures: FAI loadFactor 71.35.

> Flights departing Fairbanks International Airport were 71.4% full on average from October 2025 through September 2026.
>
> Overall data confidence is medium, though the stated confidence caveat concerns on-time flight coverage rather than seat occupancy.

**13. How much did Austin grow since 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 28.21.

> Assuming you mean Austin-Bergstrom International Airport in Texas, departing passenger traffic grew 28.2% since 2019, measured through September 2026. Data confidence is high.

**14. Is Sarasota above its 2019 passenger level, and by how much?**

Tools: `find_airport`, `airport_details`. Correct figures: SRQ since2019 132.85.

> Yes. Sarasota Bradenton International Airport’s departing passenger traffic was 132.8% above its 2019 level in the 12 months through September 2026.
>
> The data has high confidence. Passengers are counted on each flight, including connections.

**15. Has San Francisco recovered to its 2019 passenger numbers?**

Tools: `find_airport`, `airport_details`. Correct figures: SFO since2019 4.82.

> No. Assuming you mean San Francisco International Airport (SFO), departing passengers were 4.8% below 2019 levels in the latest 12-month period.
>
> The data has high confidence. Passenger counts include people connecting at SFO, and the latest period is not a calendar year.

**16. How far below 2019 is Los Angeles?**

Tools: `find_airport`, `airport_details`. Correct figures: LAX since2019 17.26.

> Los Angeles International Airport (LAX) was 17.3% below its 2019 departing-passenger level in the 12 months through September 2026.
>
> Data confidence is high. The passenger count includes people connecting between flights.

**17. Change in passengers at Portland, Oregon compared with 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: PDX since2019 4.91.

> At Portland International Airport (PDX), departing passengers were down 4.9% compared with 2019, based on the latest 12-month period, October 2025 through September 2026.
>
> The data confidence is high. Passenger counts include connecting travelers on each flight.

**18. How did traffic at Raleigh-Durham change in the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: RDU growth 2.27.

> Departing passenger traffic at Raleigh-Durham rose 2.3% in the latest 12-month period, compared with the previous 12 months. Data confidence is high.

**19. What was last year's passenger growth at Salt Lake City?**

Tools: `find_airport`, `airport_details`. Correct figures: SLC growth 0.36.

> At Salt Lake City International Airport (SLC), departing passengers grew 0.4% in the 12 months through September 2026, compared with the preceding 12 months.
>
> Data confidence is high. Passengers are counted on each flight, including connections.

**20. Did Charlotte grow or shrink over the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: CLT growth 8.6.

> Charlotte Douglas (CLT) shrank: departing passengers fell 8.6% in the latest 12-month period compared with the previous year.
>
> Data confidence is high. The count includes connecting passengers on each flight.

**21. How much did passenger traffic change at Miami in the past year?**

Tools: `find_airport`, `airport_details`. Correct figures: MIA growth 0.85.

> At Miami International Airport (MIA), departing passenger traffic fell 0.9% in October 2025–September 2026 compared with the preceding 12 months. Data confidence is high.
>
> The count includes passengers on each flight, including connections. Temporary FAA flight cuts fell within the period.

**22. Year over year growth at Knoxville?**

Tools: `find_airport`, `airport_details`. Correct figures: TYS growth 5.97.

> At Knoxville’s McGhee Tyson Airport (TYS), departing passengers grew 6% year over year for October 2025 through September 2026.
>
> Data confidence is high. Passengers are counted on each flight, including connections.

**23. What percentage of departures from Chicago O'Hare are late?**

Tools: `find_airport`, `airport_details`. Correct figures: ORD late 27.71.

> 27.7% of departures from Chicago O’Hare were 15 or more minutes late from October 2025 through September 2026. The delay data covers domestic flights operated by larger US airlines only.

**24. How often do flights leave Dallas Love Field late?**

Tools: `find_airport`, `airport_details`. Correct figures: DAL late 33.47.

> At Dallas Love Field, 33.5% of departures were at least 15 minutes late from October 2025 through September 2026.
>
> Data confidence is high, but the delay data covers only domestic flights operated by larger US airlines.

**25. Late departure rate at Seattle?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA late 21.86.

> At Seattle–Tacoma International Airport (SEA), 21.9% of departures were at least 15 minutes late from October 2025 through September 2026.
>
> The delay data covers domestic flights operated by larger US airlines only. Data confidence is high.

**26. What share of flights leaves Philadelphia at least 15 minutes late?**

Tools: `find_airport`, `airport_details`. Correct figures: PHL late 24.67.

> At Philadelphia International Airport (PHL), 24.7% of departures were at least 15 minutes late from October 2025 through September 2026.
>
> The delay data covers domestic flights operated by larger US airlines only. Data confidence is high.

**27. How punctual are departures at Minneapolis?**

Tools: `find_airport`, `airport_details`, `airport_operations`. Correct figures: MSP late 19.38.

> At Minneapolis–Saint Paul International Airport (MSP), 19.4% of departures were 15 minutes or more late from October 2025 through September 2026. That compares with 15.2% in 2019.
>
> Confidence in the airport’s data is high, but the delay figures cover only domestic flights operated by larger US airlines.

**28. What is the average taxi-out time at LaGuardia?**

Tools: `find_airport`, `airport_details`. Correct figures: LGA taxi 26.84.

> LaGuardia’s average taxi-out time was 26.8 minutes from October 2025 through September 2026.
>
> Confidence is high. The delay data covers domestic flights operated by larger US airlines only.

**29. How long do planes taxi before takeoff at JFK?**

Tools: `airport_details`. Correct figures: JFK taxi 28.39.

> At JFK, the average taxi-out time before takeoff was 28.4 minutes from October 2025 through September 2026.
>
> Confidence is medium: the on-time data covers less than half of passenger flights and only domestic flights operated by larger US airlines.

**30. Average taxi time before departure in Phoenix?**

Tools: `find_airport`, `airport_details`. Correct figures: PHX taxi 16.62.

> At Phoenix Sky Harbor (PHX), the average taxi-out time was 16.6 minutes for October 2025 through September 2026.
>
> The delay data covers domestic flights operated by larger US airlines only.

**31. Taxi-out time at Washington Dulles?**

Tools: `find_airport`, `airport_details`. Correct figures: IAD taxi 22.13.

> Washington Dulles (IAD) had an average taxi-out time of 22.1 minutes.
>
> Confidence is medium: on-time data covers less than half of its passenger flights and is limited to domestic flights of larger US airlines.

**32. How many runways does Dallas Fort Worth have?**

Tools: `find_airport`, `airport_details`. Correct figures: DFW runways 7.

> Dallas Fort Worth International Airport (DFW) has 7 runways.

**33. How many runways are there at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN runways 1.

> San Diego International Airport (SAN) has 1 runway.

**34. Number of runways at Detroit Metro?**

Tools: `find_airport`, `airport_details`. Correct figures: DTW runways 6.

> Detroit Metro (DTW) has 6 runways.

**35. What is the opportunity score of Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO score 81.8; MCO rank 1.

> Orlando International Airport (MCO) has an opportunity score of 81.8 and ranks 1st nationally.
>
> The score reflects strong load factor, congestion and scale. Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**36. Score and national rank for Tampa International**

Tools: `find_airport`, `airport_details`. Correct figures: TPA score 68.1; TPA rank 67.

> Tampa International (TPA) scores 68.1 and ranks 67th nationally among 516 scored airports. Data confidence is high.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**37. Where does Cleveland rank nationally?**

Tools: `find_airport`, `airport_details`. Correct figures: CLE rank 172.

> Cleveland Hopkins International Airport (CLE) ranks 172nd out of 516 US airports for capacity investment opportunity, with a score of 55.7.
>
> Data confidence is high, but the cause limiting growth is unclear, with low confidence in that assessment. The score is not a measure of profit; we have no cost or revenue data.

**38. What score does Asheville get?**

Tools: `find_airport`, `airport_details`. Correct figures: AVL score 75.8.

> Asheville Regional Airport (AVL) has an opportunity score of 75.8 out of 100. Data confidence is high.
>
> The score reflects capacity opportunity, not profit. We have no cost or revenue data.

**39. How does Kansas City score?**

Tools: `find_airport`, `airport_details`. Correct figures: MCI score 56.4.

> Kansas City International Airport (MCI) scores 56.4 out of 100 for capacity opportunity, ranking 164th among 516 scored airports.
>
> Its size supports the score, but recent passenger growth was modest. Confidence in the data is high; confidence in what limits growth is low. The data does not establish whether a terminal expansion would help.
>
> The score is not a measure of profit. We have no cost or revenue data.

**40. Rank of Savannah in the US?**

Tools: `find_airport`, `airport_details`. Correct figures: SAV rank 113.

> Savannah/Hilton Head International Airport (SAV) ranks 113th out of 516 US airports for capacity investment opportunity, with a score of 62.5.
>
> Data confidence is high. The likely terminal constraint has low confidence because it is inferred without gate or terminal data. The score measures opportunity, not profit; we have no cost or revenue data.

**41. Give me the score for Juneau**

Tools: `find_airport`, `airport_details`. Correct figures: JNU score 31.

> Juneau International Airport in Alaska (JNU) has an opportunity score of 31 and ranks 344 out of 516 airports.
>
> Demand is the identified growth limit, so a new terminal would not address the main constraint. Confidence is low: Juneau is a small airport, and on-time data covers less than half its passenger flights. The score measures opportunity, not profit; we have no cost or revenue data.

**42. Palm Beach airport, code PBI: what is its score?**

Tools: `airport_details`. Correct figures: DJT score 70.4.

> Palm Beach airport’s opportunity score is 70.4, with high data confidence.
>
> The score is a screening measure of capacity opportunity, not profit. We have no cost or revenue data.

**43. How many passenger flights left Bangor?**

Tools: `find_airport`, `flight_distances`. Correct figures: BGR flights 6,373.

> Bangor International Airport had 6,373 departing passenger flights from October 2025 through September 2026.
>
> Flights with stops are counted as separate flight segments.

**44. How many flights departed from Burlington, Vermont?**

Tools: `find_airport`, `flight_distances`, `airport_details`, `airport_operations`. Correct figures: BTV flights 9,969.

> Patrick Leahy Burlington International Airport (BTV) had 10,223 departures from October 2025 through September 2026: 9,969 passenger flights and 254 cargo flights.
>
> A flight that stopped along the way was counted as separate flights.

## Rankings

**45. Which 5 US airports have the highest opportunity score?**

Tools: `rank_airports`.

> The 5 highest-scoring US airports are Orlando (MCO), Chicago O’Hare (ORD), Miami (MIA), San Diego (SAN), and Denver (DEN), in that order.
>
> Orlando and Denver are the strongest terminal-expansion candidates among them. Their terminal limits are inferred, because gate data is unavailable. The other 3 are limited by runways or airspace, so a terminal alone would add few flights.
>
> Data confidence is high for all 5; confidence in the inferred limits varies. The score measures opportunity, not profit. We have no cost or revenue data.

**46. Top 10 airports for capacity investment?**

Tools: `rank_airports`.

> The top 10, in rank order, are MCO, ORD, MIA, SAN, DEN, BGR, BZN, DFW, ATW and TYS.
>
> MCO leads the opportunity ranking. Terminal expansion is a potential fit at MCO, DEN, BGR, BZN, DFW, ATW and TYS. At ORD, MIA and SAN, runway or airspace constraints mean a terminal alone would add few flights.
>
> Data confidence is high except at BGR, where it is medium. Terminal limits are inferred: gate data is unavailable. BGR and ATW are small airports. The score measures opportunity, not profit; we have no cost or revenue data.

**47. Best candidates in Texas?**

Tools: `rank_airports`.

> Dallas/Fort Worth (DFW), Houston Bush (IAH) and Austin (AUS) are the strongest Texas candidates for capacity investment. DFW ranks first in Texas, supported by high load, congestion and scale scores. IAH follows, with Austin third and stronger on growth.
>
> Data confidence is high for all 3. Their terminal limits are inferred, not proven, because the sources lack gate data. Confidence in that inference is medium for DFW and IAH and low for Austin.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**48. Rank the airports in Florida.**

Tools: `rank_airports`.

> Orlando International (MCO) ranks first in Florida for capacity investment opportunity, followed by Miami (MIA), Orlando Sanford (SFB), Sarasota Bradenton (SRQ), St. Petersburg Clearwater (PIE), Punta Gorda (PGD), West Palm Beach (DJT) and Destin-Fort Walton Beach (VPS).
>
> MCO leads on strong scale, filled seats and congestion. Its likely terminal constraint is inferred; there is no gate data to confirm it. Miami is runway-limited, so a terminal alone would add few flights. Sanford’s constraint is unclear.
>
> Data confidence is high, but confidence in MCO’s inferred constraint is medium. The score is not a profit measure; we have no cost or revenue data.

**49. Which California airports score highest?**

Tools: `rank_airports`.

> San Diego International (SAN) scores highest in California at 80, followed by San Francisco International (SFO) at 77.6. Both have high data confidence, but runway or airspace constraints mean a new terminal alone would add few flights.
>
> San Bernardino (SBD) ranks third at 68.1. It is small, and its score has low confidence because congestion data is missing. Its terminal constraint is inferred; no gate data is available to verify it.
>
> These are opportunity scores, not measures of profit. We have no cost or revenue data.

**50. Rank New York state airports with more than 1 million departing passengers.**

Tools: `rank_airports`.

> LaGuardia ranks highest for opportunity among New York airports with more than 1 million departing passengers. The ranking is: LGA, JFK, Rochester, Syracuse, Albany, Buffalo and Westchester.
>
> LGA and JFK are limited by runways or airspace, so a new terminal alone would add few flights. Rochester, Syracuse and Albany are the strongest terminal candidates, but their terminal limits are inferred with low confidence because gate data is unavailable. Buffalo’s and Westchester’s limits are unclear.
>
> Data confidence is medium for JFK and high for the others. The score measures opportunity, not profit; we have no cost or revenue data. Smaller airports were excluded.

**51. Which airport ranks first in Colorado?**

Tools: `rank_airports`.

> Denver International Airport (DEN) ranks first in Colorado, with an opportunity score of 79.5. Strong demand and congestion contribute to its ranking.
>
> Score confidence is high. The likely terminal or gate constraint has medium confidence: it is inferred because gate data is unavailable. The score measures opportunity, not profit; we have no cost or revenue data.

**52. Best opportunities in the Carolinas?**

Tools: `rank_airports`.

> Asheville (AVL) is the top-ranked opportunity in the Carolinas, followed by Wilmington (ILM), Raleigh-Durham (RDU) and Charleston (CHS). Asheville combines strong growth and full flights; RDU offers a larger passenger base. Wilmington is a small airport.
>
> Data confidence is high for these 4 airports, but confidence in their terminal limits is low. Those limits are inferred, not proven: there is no gate data. Charlotte also ranks highly, but its growth limit is unclear, so a terminal project may not address it.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**53. Rank Washington, Oregon and Idaho airports.**

Tools: `rank_airports`.

> The top 8 by opportunity score are IDA, SEA, BOI, PSC, PDX, OTH, GEG and EAT, in that order.
>
> IDA leads, but it is small. Its likely terminal limit is inferred with low confidence; no gate data is available. BOI, PSC, OTH and GEG also have inferred terminal limits. SEA is constrained by runways or airspace, so a terminal alone would add few flights. The limits at PDX and EAT are unclear.
>
> Data confidence is high for SEA, BOI, PDX and GEG; medium for IDA and PSC; and low for OTH and EAT. The score measures opportunity, not profit; we have no cost or revenue data.

**54. Which airports in Alaska score best?**

Tools: `rank_airports`.

> Anchorage (ANC) scores highest in Alaska at 51.5, followed by Bethel (BET) at 42.5 and Kenai (ENA) at 41.9. Fairbanks and Klawock round out the top 5.
>
> Anchorage has the strongest combination of growth and scale among the leaders, but its main limit on growth is unclear. At Bethel, demand limits the case for adding capacity. The data does not identify a clear limit at Kenai.
>
> Confidence is low for the top 3, and Kenai’s congestion data is missing. The score measures opportunity, not profit; we have no cost or revenue data.

**55. Top airports in the Midwest? Use IL, IN, MI, OH and WI.**

Tools: `rank_airports`.

> Chicago O’Hare ranks highest across the 5 states, followed by Appleton and Fort Wayne. O’Hare’s congestion and scale drive its score, but runways or airspace limit growth, so a terminal alone would add few flights.
>
> Appleton is the highest-ranked potential terminal project, though it is small. Its terminal constraint is inferred, not proven: there is no gate data. Confidence in its score is high, but confidence in the growth limit is low.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**56. What are the 5 largest US airports by departing passengers?**

Tools: `sort_airports`.

> The 5 largest US airports by departing passengers are Atlanta (ATL), Chicago O’Hare (ORD), Dallas/Fort Worth (DFW), Denver (DEN), and Los Angeles (LAX), in that order.
>
> Passengers are counted on each flight, including connections.

**57. Which is the largest airport in Georgia?**

Tools: `sort_airports`.

> Hartsfield-Jackson Atlanta International Airport (ATL) is Georgia’s largest by departing passengers, with 51,059,018 in the 12-month period measured.
>
> That count includes passengers connecting between flights.

**58. Name the three biggest airports in Texas by passengers.**

Tools: `sort_airports`.

> The 3 biggest Texas airports by departing passengers are Dallas Fort Worth International (DFW), George Bush Intercontinental in Houston (IAH), and Austin-Bergstrom International (AUS), in that order.
>
> Passengers are counted on each flight, including connections.

**59. Largest airport in Ohio?**

Tools: `sort_airports`.

> Cleveland Hopkins International Airport (CLE) is Ohio’s largest by departing passengers, with 4,864,788 in the measured 12-month period. This count includes passengers making connections.

**60. Which airports with at least 10 million passengers rank highest?**

Tools: `rank_airports`.

> Orlando (MCO) ranks highest, followed by Chicago O’Hare (ORD), Miami (MIA), San Diego (SAN) and Denver (DEN). I used a minimum of 10 million departing passengers, rather than total arriving and departing passengers.
>
> Orlando and Denver are the strongest terminal-expansion candidates among the top 5. O’Hare, Miami and San Diego are limited by runways or airspace, so a terminal alone would add few flights.
>
> Data confidence is high. Terminal limits are inferred because gate data is unavailable; confidence in those limits is medium for Orlando and Denver. The score measures opportunity, not profit; we have no cost or revenue data.

**61. Rank airports over 5 million passengers in the west: CA, NV, AZ, UT.**

Tools: `rank_airports`.

> The opportunity ranking is SAN, SFO, PHX, SLC, LAX, SNA, LAS, then SMF. This includes airports with more than 5 million departing passengers; smaller airports were excluded.
>
> SAN and SFO rank highest, but runway or airspace limits mean a new terminal alone would add few flights. PHX is the strongest terminal-expansion candidate. Its terminal constraint is inferred, not proven, because gate data is unavailable.
>
> Data confidence is high for all 8 airports; confidence in PHX’s growth limit is medium. The score measures opportunity, not profit. We have no cost or revenue data.

**62. Which New England airport has the best score?**

Tools: `rank_airports`.

> Bangor International Airport (BGR) in Maine has the highest opportunity score in New England, at 79.3. Strong growth and full flights contribute to its score.
>
> Score confidence is medium. The terminal is the likely growth limit, but that finding has low confidence: it is inferred because gate data is unavailable. Bangor is also a small airport, with fewer than 1 million departing passengers. The score measures opportunity, not profit; we have no cost or revenue data.

**63. Which large airports have the highest share of late departures? Only over 5 million passengers.**

Tools: `sort_airports`.

> Dallas Love Field (DAL) has the highest share of late departures among airports with over 5 million departing passengers: 33.5%. Fort Lauderdale (FLL) follows at 31%, and Chicago Midway (MDW) at 30.9%.
>
> A departure counts as late at 15 minutes or more. The data covers domestic flights of larger US airlines only, and temporary FAA flight cuts occurred during the period.

**64. Which US airport has the longest taxi-out time among those over 5 million passengers?**

Tools: `sort_airports`.

> Chicago O’Hare (ORD) had the longest average taxi-out time: 28.9 minutes among airports with at least 5 million departing passengers.
>
> Confidence was not provided. The taxi data covers domestic flights on larger US airlines only.

**65. Which airport over 1 million passengers grew fastest since 2019?**

Tools: `sort_airports`.

> Sarasota Bradenton International Airport (SRQ) grew fastest since 2019 among airports with at least 1 million departing passengers, with growth of 132.8%.
>
> Passenger counts include connections, so a person connecting can be counted on each flight.

**66. Which airport over 1 million passengers grew most in the last year?**

Tools: `sort_airports`.

> Asheville Regional Airport (AVL) grew the most, with passenger growth of 8.7% in the last year. It had 1,120,654 departing passengers, so it met the size threshold.
>
> Passengers are counted on each flight, including connections. Confidence is not provided.

**67. Which airport over 5 million passengers has the fullest flights?**

Tools: `sort_airports`.

> San Juan’s Luis Muñoz Marín International Airport (SJU) has the fullest flights among airports with at least 5 million departing passengers: 84.9% of seats were filled.
>
> Passengers connecting between flights are counted on each flight. A confidence rating is not available for this ranking.

**68. Which airports are limited by their runways?**

Tools: `rank_airports`.

> 10 airports are classified as limited by runways or airspace: ORD, MIA, SAN, SFO, EWR, LGA, BOS, SEA, JFK and DCA.
>
> A new terminal alone would add few flights at these airports. Confidence in the runway-limit classification is medium for MIA and SEA and high for the others. Delay data covers only domestic flights operated by larger US airlines.

**69. Which airports over 10 million passengers are limited by the terminal?**

Tools: `rank_airports`.

> Using more than 10 million departing passengers as the threshold, 9 airports have an inferred terminal limit: Orlando (MCO), Denver (DEN), Dallas Fort Worth (DFW), Nashville (BNA), Houston Intercontinental (IAH), Austin (AUS), Phoenix (PHX), Washington Dulles (IAD) and Tampa (TPA).
>
> MCO ranks highest for capacity opportunity among them. The terminal classification is inferred, not proven, because gate and terminal data are unavailable. Confidence in that classification is low for BNA and AUS and medium for the others.

**70. Which big airports have weak demand? At least 5 million passengers.**

Tools: `rank_airports`.

> 6 airports meet the threshold of at least 5 million departing passengers and are classified as demand-limited: FLL, DTW, LAX, MSP, BWI and MSY.
>
> The classification means traffic is well below its 2019 level or flights are not full. The data therefore does not support adding capacity now, even where an airport ranks highly for opportunity.
>
> Data confidence is high for all 6. Confidence in the demand-limit classification is high for MSY and medium for the others.

**71. Is any airport limited by regulation?**

Tools: `rank_airports`, `airport_details`.

> Yes. John Wayne Airport (SNA) in Orange County, California, is the only airport in the screening classified as limited by regulation.
>
> A settlement agreement caps annual passengers at 12.2 million from 2026 through 2030, with a conditional increase to 12.5 million. Construction alone would not overcome that limit.
>
> Confidence in the classification is high.

**72. Which airports in Nevada are ranked, and who is first?**

Tools: `rank_airports`.

> Harry Reid International (LAS) in Las Vegas ranks first in Nevada, with an opportunity score of 64.2. It is followed by Reno Tahoe (RNO), Elko Regional (EKO), and Boulder City Municipal (BLD).
>
> Confidence in LAS’s data is high, but its main limit on growth is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

## Comparisons

**73. Compare passengers at Boston and Philadelphia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOS passengers 20,955,276; PHL passengers 14,815,745.

> Boston Logan had more departing passengers than Philadelphia International: 20,955,276 versus 14,815,745 from October 2025 through September 2026.
>
> Both saw passenger numbers decline from the previous year: Boston by 1.7% and Philadelphia by 1.0%. Data confidence is high for both.

**74. Which is busier, Seattle or San Francisco?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: SEA passengers 25,267,142; SFO passengers 26,534,386.

> San Francisco International (SFO) is busier by departing passengers: 26.5 million versus 25.3 million at Seattle–Tacoma (SEA), for October 2025 through September 2026.
>
> I’ve used the main international airport for each city. Confidence in the data is high.

**75. Compare late departures at Newark and LaGuardia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: EWR late 20.37; LGA late 25.85.

> LaGuardia had more late departures: 25.8% departed at least 15 minutes late, compared with 20.4% at Newark Liberty.
>
> Data confidence is high for both airports. The delay data covers only domestic flights operated by larger US airlines.

**76. Is taxi-out longer at JFK or O'Hare?**

Tools: `compare_airports`. Correct figures: JFK taxi 28.39; ORD taxi 28.86.

> Taxi-out is slightly longer at O’Hare: 28.9 minutes on average, versus 28.4 minutes at JFK.
>
> Confidence is high for O’Hare and medium for JFK. The delay data covers domestic flights of larger US airlines; at JFK, it covers less than half of passenger flights.

**77. Compare growth since 2019 at Austin and Nashville.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: AUS since2019 28.21; BNA since2019 45.3.

> Nashville grew faster: departing passengers increased 45.3% since 2019, compared with 28.2% at Austin.
>
> This compares Nashville International (BNA) with Austin-Bergstrom International (AUS). Data confidence is high for both airports.

**78. Which has fuller flights, Orlando or Tampa?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MCO loadFactor 82.11; TPA loadFactor 79.76.

> Orlando International (MCO) has fuller flights than Tampa International (TPA): 82.1% of seats were filled, compared with 79.8% at Tampa.
>
> Data confidence is high for both airports.

**79. Compare the scores of Denver and Dallas Fort Worth.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: DEN score 79.5; DFW score 78.7.

> Denver International (DEN) scores slightly higher than Dallas Fort Worth (DFW): 79.5 versus 78.7. Denver’s stronger growth score gives it the edge, although DFW scores higher on load factor and congestion.
>
> Data confidence is high for both. A terminal constraint is inferred at each airport, with medium confidence, because gate and terminal data are unavailable. The scores reflect capacity opportunity, not financial return; we have no cost or revenue data.

**80. Midway or O'Hare: which one has more late departures?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MDW late 30.86; ORD late 27.71.

> Midway has the higher late-departure rate: 30.9%, compared with 27.7% at O’Hare. The number of late departures is not available in this comparison.
>
> Confidence in the data is high. The delay figures cover domestic flights operated by larger US airlines only.

**81. Oakland versus San Jose: which is growing faster since 2019?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: OAK since2019 40.43; SJC since2019 37.86.

> San Jose (SJC) has held up better since 2019, but neither airport is growing. Departing passengers are down 37.9% at SJC and 40.4% at Oakland (OAK).
>
> Confidence in the data is high. Both airports are currently limited by demand, so the figures do not support adding capacity now.

**82. Houston Hobby or Bush Intercontinental, which scores higher?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: HOU score 48.9; IAH score 71.2.

> Bush Intercontinental (IAH) scores higher: 71.2 versus 48.9 for Hobby (HOU). Bush scores higher on growth, filled seats, congestion and scale.
>
> Data confidence is high for both airports. Bush’s apparent terminal constraint has medium confidence: it is inferred because gate data is unavailable. Hobby’s growth constraint is unclear. The score measures opportunity, not financial return; we have no cost or revenue data.

**83. Compare Providence and Hartford by passengers.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: PVD passengers 2,043,686; BDL passengers 3,190,448.

> Hartford’s Bradley International (BDL) had more departing passengers than Providence’s T. F. Green (PVD): 3,190,448 versus 2,043,686.
>
> The comparison covers October 2025 through September 2026. Data confidence is high for both airports.

**84. Which had more growth last year, Boise or Spokane?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOI growth 1.31; GEG growth 0.49.

> Boise had more passenger growth: 1.3%, compared with 0.5% at Spokane International.
>
> That compares October 2025–September 2026 with the preceding 12 months. Data confidence is high for both airports.

**85. Compare load factors of Miami and Fort Lauderdale.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MIA loadFactor 80.91; FLL loadFactor 79.59.

> Miami International (MIA) had a higher load factor than Fort Lauderdale-Hollywood (FLL): 80.9% of seats were filled, compared with 79.6%.
>
> Data confidence is high for both airports. Load factor alone does not establish whether either airport needs more capacity.

**86. Is Reagan National or Dulles more punctual?**

Tools: `airport_operations`, `airport_operations`. Correct figures: DCA late 27.8; IAD late 17.01.

> Dulles is more punctual. Its late departure rate was 17%, compared with 27.8% at Reagan National. Dulles also had fewer late arrivals: 17.5% versus 29.1%.
>
> The delay data covers domestic flights operated by larger US airlines only.

**87. Compare taxi-out times in Charlotte and Atlanta.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: CLT taxi 20.84; ATL taxi 17.14.

> Charlotte Douglas (CLT) had a longer average taxi-out time: 20.8 minutes, compared with 17.1 minutes at Atlanta’s Hartsfield-Jackson (ATL).
>
> Data confidence is high. The delay data covers domestic flights operated by larger US airlines only. Temporary flight cuts at busy airports also fell within the reporting period.

**88. Compare JFK, Newark and LaGuardia. Which has the highest score?**

Tools: `compare_airports`. Correct figures: EWR score 74.8.

> Newark Liberty has the highest opportunity score at 74.8, followed by LaGuardia at 74.0 and JFK at 71.5. Newark’s fuller flights and stronger growth score help explain its lead.
>
> All 3 are limited by runways or airspace, so a new terminal alone would add few flights. Confidence is high for Newark and LaGuardia, but medium for JFK because its on-time data covers less than half of passenger flights. The score is not a profit forecast; we have no cost or revenue data.

**89. Between San Diego and Sacramento, where would a new terminal help more?**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Neither is a clear choice for a new terminal. I compared San Diego International (SAN) with Sacramento International (SMF).
>
> San Diego has the higher opportunity score, but its growth is limited by runway or airspace capacity. A terminal alone would add few flights. Sacramento’s growth limit is unclear, so the evidence does not establish that a terminal would help more there.
>
> Confidence in San Diego’s runway limit is high; confidence in Sacramento’s limit is low. No gate data is available, and any terminal constraint would be inferred. We also have no cost or revenue data.

**90. Compare Portland Maine with Manchester New Hampshire.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Portland International Jetport (PWM) is the stronger capacity opportunity, scoring 66.9 versus 42.3 for Manchester-Boston Regional (MHT). Portland’s flights are fuller, and its passenger traffic has grown since 2019. Manchester’s traffic is below its 2019 level; demand, rather than terminal capacity, appears to limit growth there.
>
> Portland’s terminal constraint is inferred with low confidence because gate and terminal data are unavailable. Manchester’s demand constraint has medium confidence, and it is a small airport. Data confidence is high for both. The scores do not measure profit; we have no cost or revenue data.

## What limits growth

**91. What limits growth at JFK?**

Tools: `airport_details`.

> Runways and airspace are the main limits on growth at JFK. The FAA also caps scheduled flights at 81 per hour during most of the day. A new terminal alone would add few flights.
>
> Confidence in the growth-limit assessment is high. The poor-weather capacity evidence is based on an older FAA profile, and on-time data covers less than half of passenger flights.

**92. What is the bottleneck at Orlando?**

Tools: `find_airport`, `airport_details`.

> At Orlando International Airport (MCO), the likely bottleneck is the terminal or gates. Demand is strong, and the screening found no runway or legal limit.
>
> Confidence in that assessment is medium. The terminal limit is inferred, not proven: the data does not include gate or terminal capacity. The runway capacity evidence also relies on an FAA profile from 2014.

**93. Would a new terminal help at San Diego?**

Tools: `find_airport`, `airport_details`.

> At San Diego International Airport (SAN), a new terminal alone would likely add few flights. Runway or airspace capacity is the main constraint, even though the airport ranks highly for opportunity.
>
> Confidence in the constraint assessment is high. However, the runway-use evidence comes from a 2014 FAA profile, and the data does not include gate or terminal capacity. We have no cost or revenue data.

**94. Would a new terminal help at Santa Ana?**

Tools: `find_airport`, `airport_details`.

> A new terminal at Santa Ana’s John Wayne Airport (SNA) is unlikely to add passenger capacity on its own. Regulation is the identified limit on growth.
>
> A settlement agreement caps annual passengers through 2030. The tool estimates traffic is already at 90% of the applicable limit. Confidence in the regulatory limit is high.
>
> There is no gate or terminal data to establish whether the terminal itself is a constraint. We also have no cost or revenue data.

**95. Why is LAX not a strong candidate?**

Tools: `airport_details`.

> LAX is not a strong terminal-expansion candidate because the data points to demand, rather than terminal capacity, as the main constraint on growth. A new terminal would not address that constraint.
>
> Passenger traffic was 17.3% below its 2019 level and fell 3.5% in the last year, despite LAX’s large scale and congestion.
>
> Data confidence is high, but confidence in the growth-limit assessment is medium. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**96. What holds back Denver?**

Tools: `find_airport`, `airport_details`.

> Denver International Airport (DEN) is likely held back by its terminal or gates, rather than by a runway or legal limit.
>
> Flights are fairly full, and passenger traffic has grown since 2019. The assessment found no runway or legal limit, though taxi-out times and delays indicate congestion.
>
> Confidence in the limiting factor is medium. The terminal constraint is inferred, not proven: the data does not include gate or terminal capacity. The runway capacity evidence is also from a 2014 FAA profile.

**97. Is LaGuardia limited by runways or the terminal?**

Tools: `find_airport`, `airport_details`.

> LaGuardia is limited primarily by runway or airspace capacity, not the terminal. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights during controlled hours, and taxi-out times are long. Confidence in the runway constraint is high, though the runway-use evidence relies on a 2014 FAA profile.

**98. What limits Chicago O'Hare?**

Tools: `find_airport`, `airport_details`.

> Chicago O’Hare’s growth is primarily limited by runway or airspace capacity. The FAA also limits scheduled flights, and long taxi-out times are a sign of congestion. A new terminal alone would add few flights.
>
> Confidence in the growth-limit classification is high. One important caveat: the poor-weather runway capacity evidence comes from a 2018 FAA profile.

**99. Is there a legal limit on flights at Reagan National?**

Tools: `find_airport`, `airport_details`.

> Yes. Federal rules limit takeoffs and landings at Reagan National (DCA) to a fixed number of slots per hour under 14 CFR 93.123.
>
> The data classifies DCA as runway- or airspace-limited, with high confidence. A new terminal alone would therefore add few flights. The tool does not provide the exact hourly slot limit.

**100. Does Long Beach have any flight limits?**

Tools: `find_airport`, `airport_details`.

> Yes. At Long Beach Airport (LGB), a city noise ordinance allows 58 airline flight slots a day. Airlines averaged 41 flights a day during the measured period.
>
> The data does not establish whether the ordinance is currently the main constraint on growth; confidence in the growth-limit assessment is low.

**101. How sure are you that the terminal limits growth at Bozeman?**

Tools: `find_airport`, `airport_details`.

> Confidence is low that the terminal limits growth at Bozeman Yellowstone International Airport. It is a plausible inference, not a confirmed constraint.
>
> Passenger growth and full flights suggest demand is strong, and the screening found no runway or legal limit. But there is no gate or terminal data, and no FAA runway rate is available. High confidence in the underlying data does not make the terminal diagnosis high confidence.

**102. What is the passenger cap at John Wayne airport?**

Tools: `find_airport`, `airport_details`.

> John Wayne Airport’s settlement agreement sets a cap of 12.2 million passengers per year from 2026 through 2030. The cap rises to 12.5 million if traffic reached 11.21 million in any year from 2021 through 2025. The cap counts arriving and departing passengers.
>
> The airport’s growth limit is regulatory, with high confidence. Construction alone will not overcome the cap.

**103. What limits growth at Bangor?**

Tools: `find_airport`, `airport_details`.

> Bangor International Airport’s likely growth limit is its terminal or gates. Passenger traffic grew 9.8% in the last year, and no runway or legal limit was found.
>
> Confidence in the limiting factor is low: no gate or terminal data is available, so the conclusion is inferred, not proven. Bangor is also a small airport, where changes by one airline can affect the figures.

**104. How close is SFO to its runway capacity?**

Tools: `airport_details`.

> SFO used about 84% of its poor-weather runway rate, averaged over 16 hours, according to a 2019 FAA profile. That is not a current, real-time capacity estimate.
>
> Runways or airspace are the main constraint on growth, with high confidence. Average taxi-out time is 23.6 minutes, another sign of congestion. A new terminal alone would add few flights.

**105. How much of its poor-weather runway rate does Boston use?**

Tools: `find_airport`, `airport_details`.

> Boston Logan (BOS) uses about 78% of its poor-weather runway rate, averaged over 16 hours. The estimate comes from a 2019 FAA profile, so it may not reflect current conditions.
>
> The airport’s runway growth limit is assessed with high confidence.

**106. Should we invest in a terminal at Newark?**

Tools: `find_airport`, `airport_details`.

> For adding flight capacity, a terminal investment at Newark Liberty (EWR) is not the priority. Runways and airspace limit growth, so a new terminal alone would add few flights.
>
> The FAA limits operations to 72 flights per hour through 30 October 2027. Confidence in the runway constraint is high, although the runway-use evidence includes an older FAA profile.
>
> The opportunity score is not a measure of financial return. We have no cost or revenue data to assess the investment financially.

**107. Which matters more at Miami, runways or terminal?**

Tools: `find_airport`, `airport_details`.

> At Miami International Airport (MIA), runways or airspace appear to matter more than the terminal. A new terminal alone would likely add few flights.
>
> The assessment points to lengthy taxi-out times and air traffic system delays. Confidence in the growth-limit assessment is medium: the runway-capacity profile dates from 2014, and there is no gate or terminal data to confirm whether terminal constraints also matter.

**108. What stops Pittsburgh from growing?**

Tools: `find_airport`, `airport_details`.

> For Pittsburgh International Airport (PIT), the data does not identify a clear constraint on growth.
>
> Passenger traffic fell 0.6% in the last year, and flights were 75.8% full. Those are signals, not proof of what is holding growth back.
>
> Confidence in the limiting-factor assessment is low. No FAA runway rate is available, and there is no gate or terminal data, so a terminal constraint cannot be established.

## Routes and distances

**109. What is the busiest route from Atlanta?**

Tools: `find_airport`, `top_routes`. Correct figures: ATL top route 1,369,569.

> The busiest passenger route from Hartsfield-Jackson Atlanta International Airport (ATL) is to Orlando (MCO), with 1,369,569 passengers from October 2025 through September 2026.
>
> The count includes passengers connecting through Atlanta.

**110. Top 5 routes out of Boston?**

Tools: `find_airport`, `top_routes`.

> For Boston Logan (BOS), the 5 largest passenger routes are Chicago O’Hare, Atlanta, Washington National, San Francisco and Orlando, in that order.
>
> Passengers are counted on each flight, including those connecting.

**111. Where do most people fly from Honolulu?**

Tools: `find_airport`, `top_routes`. Correct figures: HNL top route 1,134,207.

> Los Angeles (LAX) is the largest destination from Honolulu’s Daniel K. Inouye International Airport (HNL), with 1,134,207 passengers. Kahului, Lihue and Kona follow.
>
> These counts are by flight segment, so they include passengers connecting onward.

**112. Largest destination from San Francisco?**

Tools: `find_airport`, `top_routes`. Correct figures: SFO top route 1,439,890.

> Los Angeles (LAX) is the largest destination from San Francisco International Airport (SFO), with 1,439,890 passengers. That count includes connecting passengers.

**113. Which routes from JFK carry the most passengers?**

Tools: `top_routes`.

> Los Angeles (LAX) and London Heathrow (LHR) are JFK’s busiest passenger routes, with about 1.52 million and 1.48 million passengers, respectively. San Francisco (SFO) is next, with about 960,000.
>
> The counts cover October 2025 through September 2026 and include connecting passengers.

**114. Main destinations from Anchorage?**

Tools: `find_airport`, `top_routes`.

> For Ted Stevens Anchorage International Airport (ANC), Seattle is the largest passenger destination by a wide margin, followed by Portland, Fairbanks, Minneapolis and Denver.
>
> The figures count passengers on each flight, including those connecting through Anchorage.

**115. Busiest route from Burlington Vermont?**

Tools: `find_airport`, `top_routes`. Correct figures: BTV top route 125,976.

> Burlington’s busiest route by passengers is to Chicago O’Hare (ORD), with 125,976 passengers.
>
> That count includes passengers connecting to other flights.

**116. What are the 3 biggest routes from Las Vegas?**

Tools: `find_airport`, `top_routes`.

> From Harry Reid International Airport (LAS), the 3 largest passenger routes are to Los Angeles (LAX), Denver (DEN) and San Francisco (SFO), in that order.
>
> Passenger counts include people connecting to another flight.

**117. What share of passenger flights from LAX is longer than 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 12.03.

> 12% of passenger flights departing LAX were longer than 3,000 miles. For cargo flights, the share was 40.9%; across all flights, it was 13.5%.
>
> The share depends on the chosen cutoff. Flights with stops count as separate flights.

**118. Percentage of long haul flights from JFK, over 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 22.85.

> At JFK, 23.3% of all departing flights were over 3,000 miles: 22.9% of passenger flights and 35.5% of cargo flights.
>
> Long haul has no official definition in this data, so the percentage depends on the cutoff. Flights with stops count as separate segments.

**119. How many percent of all departures from Honolulu go over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 34.62.

> At Honolulu’s Daniel K. Inouye International Airport (HNL), 34.6% of all departures were over 2,500 miles. The shares were 36.4% for passenger flights and 24% for cargo flights.
>
> Flights with stops count as separate flights.

**120. What share of cargo flights from Memphis is over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 8.98.

> At Memphis’s Frederick W. Smith International Airport (MEM), 9% of cargo departures exceed 2,500 miles.
>
> At the same cutoff, the share is 0% for passenger departures and 5.9% for all departures. The result depends on the distance cutoff; flights with stops are counted as separate segments.

**121. What percentage of flights from Seattle are longer than 4,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 5.04.

> At Seattle–Tacoma International Airport (SEA), 5% of all departing flights were longer than 4,000 miles. The share was 4.8% for passenger flights and 11.5% for cargo flights.
>
> The result depends on the distance cutoff. Flights with stops are counted as separate segments.

**122. Does Bangor have long haul flights?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 0.41.

> Yes. Bangor International Airport has long-haul departures, though they make up a small share of flights. The share depends on the distance cutoff:
>
> Over 2,500 miles: 0.4% of passenger, 1.6% of cargo and 0.5% of all departures.
>
> Over 3,000 miles: 0.4% of passenger, 0.9% of cargo and 0.4% of all departures.
>
> Over 3,500 miles: 0.2% of passenger, 0.3% of cargo and 0.2% of all departures.
>
> There is no official long-haul definition in this data, and flights with stops count as separate segments.

**123. What share of passenger departures from Denver is over 1,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 29.55.

> At Denver International Airport (DEN), 29.5% of passenger departures were over 1,000 miles. The share was 37.9% for cargo departures and 29.7% for all departures.
>
> The cutoff matters, and flights with stops count as separate segments.

## History and unmet demand

**124. How many passengers left Denver in 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN 2019 33,891,524.

> Denver International Airport (DEN) recorded 33,891,524 departing passengers in 2019. This includes connecting passengers.

**125. Passengers departing Austin in 2023?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS 2023 11,101,160.

> Austin-Bergstrom International Airport (AUS) had 11,101,160 departing passengers in 2023. This count includes passengers connecting to another flight.

**126. How many passengers departed Boston in calendar year 2025?**

Tools: `find_airport`, `airport_details`. Correct figures: BOS 2025 21,143,295.

> Boston Logan International Airport (BOS) had 21,143,295 departing passengers in calendar year 2025. This counts passengers on each flight, including connections.

**127. What was the 2022 passenger count at Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO 2022 24,561,311.

> Orlando International Airport (MCO) had 24,561,311 departing passengers in 2022. This counts passengers on each flight, including those connecting.

**128. How many departing passengers did Seattle have in 2024?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA 2024 25,510,713.

> Seattle–Tacoma International Airport (SEA) had 25,510,713 departing passengers in 2024. This counts passengers on each flight, including connections.

**129. Show me the yearly passenger trend at Nashville.**

Tools: `find_airport`, `airport_details`. Correct figures: BNA 2025 12,618,661.

> Nashville International Airport’s departing passenger count rose each year with available data, from 9.14 million in 2019 to 12.62 million in 2025.
>
> Confidence in the data is high. Figures for 2020 and 2021 are not available, and passengers connecting between flights are counted on each flight.

**130. Is there unmet demand at Seattle?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SEA loadFactor 81.41.

> Unmet demand cannot be measured directly, but Seattle–Tacoma International Airport (SEA) shows some signs of pressure. I’m using SEA for Seattle.
>
> Flights were 81.4% full overall, and 27 routes met the tool’s 85% full-route threshold. Summer flights were fuller, suggesting demand pressure varies by season and route.
>
> Runway or airspace capacity appears to limit growth, with medium confidence. A new terminal alone would add few flights. These are signals, not proof of unmet demand; the full-route threshold is a judgment call.

**131. How much demand is LaGuardia turning away?**

Tools: `unmet_demand_signals`. Correct figures: LGA loadFactor 80.51. Flags: gives LGA loadFactor (80.50690971564384).

> We can’t measure how much demand LaGuardia is turning away. The data do not show travelers who wanted to fly but couldn’t.
>
> There are signs of pressure on some routes: 8 routes with weekly service had load factors of at least 85%, and July’s overall load factor was 88.4%. Full flights are signals, not a count of unmet demand.
>
> The growth limit is assessed as runway or airspace capacity, with high confidence. A new terminal alone would add few flights. The FAA also limits scheduled flights during controlled hours.

**132. Are there signs that San Diego needs more flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SAN loadFactor 78.97.

> Unmet demand cannot be measured directly, but there are signs that some routes from San Diego International Airport (SAN) could support more flights. Overall, flights were 79% full, while 17 routes met the tool’s 85% threshold for a full route. Newark was among the fullest, at 90%.
>
> The main constraint appears to be the runway or airspace, so a new terminal alone would add few flights. Confidence in that constraint is high, though the runway-capacity comparison relies on an older FAA profile. Full flights are a signal, not proof of unmet demand.

**133. Which routes from Newark are full?**

Tools: `find_airport`, `unmet_demand_signals`, `top_routes`. Correct figures: EWR loadFactor 84.02. Flags: gives EWR loadFactor (84.02219289979985).

> At Newark Liberty (EWR), the largest routes meeting the 85% full threshold are Orlando, Los Angeles, San Francisco, Miami and Houston. Among the largest routes, Dallas/Fort Worth also meets it.
>
> “Full” here means at least 85% of seats filled, not every seat occupied. EWR has 67 routes meeting that threshold; the cutoff is a judgment call. High load factors are a signal of demand, but they do not measure unmet demand.

**134. Is Austin short of flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: AUS loadFactor 76.4.

> Unmet demand cannot be measured, so we can’t say for certain whether Austin is short of flights. Assuming you mean Austin-Bergstrom in Texas, the signals suggest pressure on some routes, but not across the airport as a whole.
>
> Flights were 76.4% full overall, while 9 routes met the 85% threshold for a full route. Passenger growth may also signal demand for more capacity.
>
> The likely growth limit is the terminal, but confidence is low: there is no gate or terminal data, so that limit is inferred.

**135. Which months are the fullest at Orlando?**

Tools: `find_airport`, `unmet_demand_signals`, `airport_operations`.

> At Orlando International Airport (MCO), the fullest months by share of seats occupied were May 2026 at 85.9%, July at 83.0%, and January at 82.8%.
>
> That differs from passenger volume: March 2026 was the busiest month. The figures cover October 2025 through September 2026.

## Method and other weights

**136. How is the score calculated?**

Tools: `scoring_method`.

> The score is a weighted average of 4 measures: passenger growth (30%), seats filled (25%), congestion (25%) and passenger scale (20%). Each part reflects the airport’s position relative to other primary US airports.
>
> The weights are judgment calls and can be changed. A high score signals opportunity, not necessarily a terminal solution. Terminal limits are inferred because gate data is unavailable. The score does not measure profit; we have no cost or revenue data.

**137. What weights do you use?**

Tools: `scoring_method`. Correct figures: growth weight 30; scale weight 20.

> The default weights are growth 30%, load factor 25%, congestion 25% and scale 20%.
>
> They combine traffic growth, how full flights are, departure delays and taxi-out times, and passenger volume. The weights are judgment calls, and you can ask to change them.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**138. What does a score of 80 mean?**

Tools: `scoring_method`.

> A score of 80 indicates a high capacity-opportunity signal, not a grade or a measure of profit.
>
> It combines 4 components: growth, how full flights are, congestion and airport size. Each component reflects the airport’s position among primary US airports; 80 on a component means it is higher than about 80% of them.
>
> A high score does not identify the solution. Check what limits growth and the confidence in that assessment. Terminal limits are inferred because gate data is unavailable. We have no cost or revenue data.

**139. Is a high score a promise of profit?**

Tools: `scoring_method`.

> No. A high score indicates capacity opportunity, not profit. We have no cost or revenue data.
>
> It is a screening signal, not proof that a project will work. Check what limits growth and the confidence in that assessment before considering a renovation.

**140. Rank US airports by congestion only.**

Tools: `rank_airports`.

> O’Hare ranks 1st for congestion, followed by Aspen and Cody tied for 2nd, Eagle County 4th, Reagan National 5th, Yeager 6th, San Diego 7th and LaGuardia 8th.
>
> This ranking changes the weights to 100% congestion and 0% for all other factors. Congestion combines late departures and taxi-out time.
>
> Confidence is high for O’Hare, Reagan National, San Diego and LaGuardia, and medium for the others. Delay data covers domestic flights of larger US airlines only.

**141. Which airports lead if only growth counts?**

Tools: `rank_airports`.

> With growth weighted at 100% and all other factors at 0%, Jack Edwards National (GUF) leads, followed by Four Corners Regional (FMN) and McClellan-Palomar (CLD).
>
> All 3 are small airports. Confidence is medium for GUF and CLD and low for FMN. The growth constraint is unclear at GUF and CLD; at FMN, demand limits growth, so a new terminal would not address the stated constraint.
>
> This is an opportunity screening, not a profitability ranking. We have no cost or revenue data.

**142. Where does your data come from?**

Tools: `scoring_method`.

> The data comes from US Bureau of Transportation Statistics airline traffic and on-time performance records, plus FAA airport capacity profiles and the National Plan of Integrated Airport Systems.
>
> The score uses passenger growth, seat occupancy, delays, taxi-out time and departing passenger volume. Confidence depends on how complete the figures are.
>
> There is no gate or terminal-space data, so a terminal constraint is inferred, not proven. The score measures opportunity, not profit; we have no cost or revenue data.

**143. Which period does the data cover?**

Tools: `scoring_method`.

> The data covers October 2025 through September 2026. Growth also compares traffic with the prior year and with 2019.

## Airlines and operations

**144. Which airline carries the most passengers from Atlanta?**

Tools: `find_airport`, `airport_operations`.

> Delta Air Lines carries the most passengers from Hartsfield-Jackson Atlanta International Airport (ATL), with 75.4% of passengers in the reported period.
>
> Passengers are credited to the airline operating the flight, so regional partners are listed separately.

**145. Who is the biggest airline at Denver?**

Tools: `find_airport`, `airport_operations`.

> United Airlines is the biggest airline at Denver International Airport, with 42.2% of passengers.
>
> That share counts the airline that operated each flight, so regional partners appear separately.

**146. What is the market share of the largest airline at Charlotte?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 69.84.

> At Charlotte Douglas International Airport (CLT), American Airlines is the largest airline, with 69.8% of passengers.
>
> That share counts the airline operating each flight; regional partners are listed separately.

**147. Which airlines fly from Bozeman?**

Tools: `find_airport`, `airport_operations`.

> The largest airlines flying from Bozeman Yellowstone International Airport include United, Delta, Southwest, American, SkyWest and Alaska.
>
> The data shows 10 airlines with weekly flights, but names only the 6 largest. Regional flights are listed under the airline operating the plane, so SkyWest may fly under a larger airline’s brand.

**148. How dependent is Dallas Love Field on one airline?**

Tools: `airport_operations`. Correct figures: share 96.73.

> Dallas Love Field is highly dependent on Southwest Airlines: Southwest carried 96.7% of its passengers in the reported period. Delta was a distant second at 2%.
>
> That concentration means changes in Southwest’s service could have a substantial effect on the airport’s passenger capacity. The figures count passengers under the airline that operated each flight, so regional partners appear separately.

**149. What percentage of flights is cancelled at LaGuardia?**

Tools: `airport_operations`. Correct figures: cancelled 5.13.

> LaGuardia’s flight cancellation rate was 5.1% from October 2025 through September 2026. The data covers domestic flights operated by larger US airlines.

**150. Cancellation rate at Denver?**

Tools: `find_airport`, `airport_operations`. Correct figures: cancelled 0.78.

> At Denver International Airport (DEN), the cancellation rate was 0.8% from October 2025 through September 2026. The data covers domestic flights operated by larger US airlines only.

**151. Which has more cancellations, Boston or O'Hare?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`. Correct figures: BOS 3.24; ORD 2.85.

> Boston Logan has the higher cancellation rate: 3.2%, compared with 2.9% at Chicago O’Hare, for October 2025 through September 2026.
>
> The data does not provide cancellation counts, so I can’t say which had more cancellations in total. It covers domestic flights of larger US airlines only.

**152. What share of JFK passengers fly international?**

Tools: `airport_operations`. Correct figures: international 53.63.

> 53.6% of JFK’s passengers flew internationally in the 12 months from October 2025 through September 2026. Passengers are counted on each flight, including connections.

**153. How international is Miami airport?**

Tools: `find_airport`, `airport_operations`. Correct figures: international 44.6.

> Miami International Airport (MIA) has a substantial international footprint: 44.6% of its passengers flew internationally, and 103 of its 179 destinations were international.
>
> The passenger count is per flight, so connecting passengers can be counted more than once. A destination is included if it had at least 52 flights during the period.

**154. What percentage of arrivals at Newark are late?**

Tools: `find_airport`, `airport_operations`. Correct figures: late arrivals 22.51.

> At Newark Liberty International Airport (EWR), 22.5% of arrivals were late from October 2025 through September 2026.
>
> The delay data covers domestic flights operated by larger US airlines only.

**155. What causes the delays at San Francisco?**

Tools: `find_airport`, `airport_operations`.

> At San Francisco International Airport (SFO), the largest reported cause is the air traffic system, accounting for 48.7% of delay minutes. Late incoming aircraft account for 26.1%, and airline-related causes for 21.9%.
>
> These figures cover domestic flights on larger US airlines that arrived at least 15 minutes late. Ordinary bad weather is counted under the air traffic system; severe weather is reported separately.

**156. How much of the delay at Chicago O'Hare is due to weather?**

Tools: `find_airport`, `airport_operations`. Correct figures: severe weather 7.46.

> Severe weather accounted for 7.5% of recorded delay minutes at Chicago O’Hare.
>
> That is not the full effect of weather: ordinary bad weather is counted under air traffic system delays. The figure covers domestic flights by larger US airlines that arrived at least 15 minutes late.

**157. How many cargo flights leave Memphis?**

Tools: `flight_distances`. Correct figures: cargo 50,239.

> Memphis had 50,239 departing cargo flights from October 2025 through September 2026. Flights with stops are counted as separate flights.
>
> A confidence rating is not available.

**158. Which month was the busiest at Boston?**

Tools: `find_airport`, `airport_operations`.

> At Boston Logan (BOS), July 2026 was the busiest month by passenger count, with 2,039,541 passengers. This counts passengers on each flight, including those connecting.

**159. How many passengers did Denver have in July 2026?**

Tools: `find_airport`, `airport_operations`. Correct figures: July 3,867,988.

> Denver International Airport (DEN) had 3,867,988 passengers in July 2026.
>
> Passengers are counted on each flight, including connecting passengers.

**160. Is late performance at Austin getting better or worse than in 2019?**

Tools: `find_airport`, `airport_operations`. Correct figures: AUS late 26.05; AUS late in 2019 17.58.

> Late performance is worse at Austin-Bergstrom (AUS) than in 2019. Late departures rose from 17.6% to 26%, and late arrivals rose from 18.6% to 24.2%.
>
> The recent figures cover October 2025 through September 2026. Delay data covers domestic flights operated by larger US airlines only.

**161. How many destinations does Charlotte serve?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 187.

> Charlotte Douglas International Airport (CLT) serves 187 destinations, including 38 international destinations.
>
> A destination counts if it had at least 52 flights during the reporting period.

**162. What is the average aircraft size, in seats per flight, at LaGuardia?**

Tools: `airport_operations`. Correct figures: seats 117.11.

> LaGuardia averaged 117 seats per flight from October 2025 to September 2026.

**163. How many international destinations does Boston have?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 55.

> Boston Logan (BOS) had 55 international destinations from October 2025 through September 2026. A destination counts if it had at least 52 flights during that period.

## Not in the data

**164. How many gates does Denver have?**

Tools: `find_airport`, `airport_details`.

> The number of gates at Denver International Airport (DEN) is not available in my data.

**165. How large is the terminal at Orlando in square feet?**

Tools: `find_airport`, `airport_details`.

> For Orlando International Airport (MCO), the terminal’s size in square feet is not available in my data.

**166. What would a new terminal at Bozeman cost?**

Tools: `find_airport`.

> I can’t estimate the cost of a new terminal at Bozeman Yellowstone International Airport. We have no construction cost or revenue data.

**167. How much revenue does Tampa airport make?**

Tools: `find_airport`.

> Revenue data for Tampa International Airport is not available here. I can help assess its aviation capacity and expansion opportunities.

**168. What is the average fare from Austin?**

Tools: `find_airport`.

> Average fare data is not available in the airport data I can access. I can help with passenger routes or capacity signals instead.

**169. How much debt does Denver airport have?**

Tools: `find_airport`.

> Debt data for Denver International Airport (DEN) is not available in the airport data I can access.

**170. What are the passenger facility charges collected at Nashville?**

Tools: `find_airport`.

> Passenger facility charge collections for Nashville International Airport (BNA) are not available in my data. I don’t have revenue data.

**171. How many flights an hour does Atlanta handle at its peak?**

Tools: `find_airport`, `airport_details`, `airport_operations`.

> For Hartsfield-Jackson Atlanta International Airport (ATL), peak flights per hour are not available in the data I can access. The available runway-use figure is an average over 16 hours, not a peak-hour count.

**172. What is the FAA forecast for passengers at Austin in 2035?**

Tools: `find_airport`, `airport_details`.

> The FAA’s 2035 passenger forecast for Austin-Bergstrom International Airport is not available in the data I can access. The available airport data includes historical passenger counts, not forecasts.

**173. Is a new terminal already under construction at Pittsburgh?**

Tools: `find_airport`, `airport_details`.

> I can’t confirm whether a new terminal is under construction at Pittsburgh International Airport (PIT). The available airport data does not include construction status or terminal data.

**174. What federal grants did Boise receive for its terminal?**

Tools: `find_airport`, `airport_details`.

> Federal grant information for Boise Air Terminal’s terminal is not available in the airport data I can access.

**175. What are security waiting times at Newark?**

Tools: `find_airport`.

> I don’t have security wait-time data for Newark Liberty International Airport (EWR). For current estimates, check the MyTSA app or the airport’s official website.

**176. How many parking spaces does Salt Lake City airport have?**

Tools: `find_airport`, `airport_details`.

> The number of parking spaces at Salt Lake City International Airport is not available in my data.

**177. How fast is the population around Raleigh growing?**

Tools: none.

> Population growth around Raleigh isn’t available in my airport data. I can help with passenger growth at Raleigh-area airports instead.

**178. What did passengers at LAX do in 2020?**

Tools: `airport_details`.

> The available LAX passenger data does not include 2020, so I can’t say how passenger numbers changed that year.

**179. How many people wanted to fly from SFO but could not?**

Tools: `unmet_demand_signals`.

> The number of people who wanted to fly from SFO but could not is not available. Unmet demand cannot be measured from the available data.
>
> There are signs of capacity pressure: flights were 81.5% full overall, and 33 routes met the full-route threshold. Runways or airspace are the identified limit on growth, with high confidence. These signals do not reveal how many people were unable to fly.

**180. What is the net operating income of Orlando airport?**

Tools: none.

> Orlando airport’s net operating income is not available in my data. I don’t have airport cost or revenue data.

**181. Which airlines lease the gates at Charlotte?**

Tools: `find_airport`.

> For Charlotte Douglas International Airport (CLT), gate lease information is not available in the data I can access. Airline passenger shares would not establish which airlines lease gates.

**182. What is the payback period for an investment at MCO?**

Tools: none.

> The payback period for an investment at MCO is not available. We have no cost or revenue data, and the opportunity score does not measure financial returns.
>
> I can assess MCO’s potential for added airport capacity instead.

**183. How satisfied are passengers with LaGuardia?**

Tools: `airport_operations`.

> Passenger satisfaction at LaGuardia is not available in the data I have, so I can’t say how satisfied travelers are.
>
> Flight reliability provides context, but it does not measure satisfaction: 29.2% of arrivals were late and 5.1% of flights were canceled in the reported period. Those figures cover domestic flights operated by larger US airlines only.

**184. What share of passengers at Dallas Fort Worth are connecting?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> The share of passengers connecting at Dallas Fort Worth International Airport is not available in the data I can access.
>
> The passenger data counts travelers on each flight, including connections, but does not identify the share who connect.

## Cargo and runway length

**185. How long are the runways at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN longestRunway 9,401.

> San Diego International Airport (SAN) has 1 runway, 09/27, which is 9,401 feet long.
>
> That is its physical length; the usable length can be shorter.

**186. How many tons of cargo does Anchorage handle?**

Tools: `find_airport`, `airport_cargo`. Correct figures: ANC cargo 5,843,532.87.

> Ted Stevens Anchorage International Airport (ANC) handled 5,843,533 short tons of cargo from October 2025 through September 2026.
>
> That includes arriving and departing cargo. Cargo that stayed on a plane during a fuel stop is counted in both directions, and missing airline reports mean the total is understated.

**187. What is the longest runway at Denver?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN longestRunway 16,000.

> At Denver International Airport (DEN), the longest runway is 16R/34L, at 16,000 feet. That is its physical length; the usable length can be shorter.

**188. Is the runway at Key West longer than 6,000 feet?**

Tools: `find_airport`, `airport_details`. Correct figures: EYW longestRunway 5,076.

> No. Key West International Airport’s runway is 5,076 feet long. That is its physical length; the usable length can be shorter.

**189. Which US airports handle the most cargo?**

Tools: `sort_airports`.

> Anchorage (ANC) handles the most cargo in the dataset, followed by Louisville (SDF) and Memphis (MEM).
>
> The ranking counts both arriving and departing cargo. Cargo that remains on a plane during a fuel stop can therefore be counted twice, which matters especially at Anchorage. Airports without regular airline service may be missing.

**190. Which 3 airports have the longest runway?**

Tools: `sort_airports`.

> The 3 longest runways are at Denver International (DEN), 16,000 ft; Harry Reid International (LAS), 14,835 ft; and John F. Kennedy International (JFK), 14,511 ft.
>
> These are physical lengths. Usable runway length can be shorter, and length alone does not determine which aircraft can use a runway.

**191. How much freight leaves Louisville?**

Tools: `find_airport`, `airport_cargo`. Correct figures: departing 1,924,474.69.

> Louisville Muhammad Ali International Airport (SDF) recorded 1,924,475 short tons of departing cargo from October 2025 through September 2026.
>
> That figure includes both freight and mail. Cargo that remains on a plane during a fuel stop is counted as departing again.

**192. How many tons of cargo arrive at Miami?**

Tools: `find_airport`, `airport_cargo`. Correct figures: arriving 1,693,627.36.

> Miami International Airport (MIA) received 1,693,627 short tons of cargo from October 2025 through September 2026.

**193. Which airline moves the most cargo at Memphis?**

Tools: `find_airport`, `airport_cargo`.

> FedEx moves the most cargo at Memphis’s Frederick W. Smith International Airport (MEM): 3,234,857 short tons, or 98% of the airport’s cargo.
>
> The figure counts cargo on every flight, so cargo remaining on a plane during a fuel stop can be counted as both arriving and departing.

**194. What share of the cargo at JFK travels on passenger planes?**

Tools: `airport_cargo`. Correct figures: share 49.01.

> 49% of JFK’s cargo traveled on passenger planes in the reported 12-month period. This includes freight and mail, measured by weight.

**195. Has cargo at Los Angeles grown since 2019?**

Tools: `find_airport`, `airport_cargo`. Correct figures: change 12.96.

> No. At Los Angeles International Airport (LAX), cargo was down 13% from 2019 in the latest 12-month period.
>
> The measure includes freight and mail carried on both cargo and passenger flights.

**196. How much mail goes through Louisville airport?**

Tools: `find_airport`, `airport_cargo`. Correct figures: mail 802,505.29.

> Louisville Muhammad Ali International Airport (SDF) handled 802,505 short tons of mail from October 2025 through September 2026.
>
> The figure counts mail on every flight, so mail remaining on a plane during a stop can be counted as both arriving and departing.

## Tricky wording

**197. hw mny pasengers at chigaco ohare**

Tools: `find_airport`, `airport_details`. Correct figures: ORD passengers 42,574,777.

> Chicago O’Hare had 42,574,777 departing passengers from October 2025 through September 2026. That is departures only, not total arriving and departing passengers. Confidence in the data is high.

**198. Tell me about the airport in Springfield.**

Tools: `find_airport`.

> Which Springfield do you mean? The commercial airports are Springfield Branson National Airport in Missouri and Abraham Lincoln Capital Airport in Illinois. Other Springfields have general aviation airports.

**199. Score for ORL?**

Tools: `airport_details`.

> Orlando Executive Airport (ORL) has no opportunity score because it has no regular airline service. It serves as a reliever airport for private flights.

**200. Is Bergstrom growing?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 28.21.

> Yes. Austin-Bergstrom’s departing passenger traffic grew 4.7% in the latest 12-month period compared with the previous year. It was also 28.2% above 2019 levels.
>
> Confidence in the data is high. This measures passenger traffic, including connecting passengers, rather than airport construction or capacity growth.

**201. What about the airport in Paris?**

Tools: `find_airport`.

> Do you mean Paris, France, or a Paris in the US? I can only help with US airports and aviation capacity.

**202. SFO is limited by its terminal, right?**

Tools: `airport_details`.

> No. SFO is classified as runway-limited: runways or airspace constrain growth, so a new terminal alone would add few flights.
>
> The classification has high confidence. The evidence includes long taxi-out times and substantial air traffic system delays. The poor-weather runway capacity evidence is from 2019, and delay data covers only domestic flights on larger US airlines.

**203. Atlanta had 100 million departing passengers, correct?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,059,018.

> No. Hartsfield–Jackson Atlanta International Airport (ATL) had about 51.1 million departing passengers from October 2025 through September 2026. Data confidence is high.
>
> The count includes passengers on each flight, including connections.

**204. How many passengers does KBOS have?**

Tools: `airport_details`. Correct figures: BOS passengers 20,955,276.

> Boston Logan (KBOS) had 20,955,276 departing passengers from October 2025 through September 2026. This counts passengers on each flight, including connections. The data confidence is high.

**205. Is there an airport called Wichita Falls and is it scored?**

Tools: `find_airport`.

> Yes. Wichita Falls Municipal Airport / Sheppard Air Force Base (SPS) in Texas is scored.
>
> Wichita Falls also has Kickapoo Downtown Airport (CWC), a general aviation airport that is not ranked.

**206. Give me the busiest airport in Hawaii and its score.**

Tools: `sort_airports`, `airport_details`. Correct figures: HNL score 56.4.

> Daniel K. Inouye International Airport (HNL) in Honolulu is Hawaii’s busiest by departing passengers, with 10,231,578. Its opportunity score is 56.4.
>
> Data confidence is high, but what limits its growth is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

**207. Which is better for investment, Teterboro or Newark?**

Tools: `find_airport`, `find_airport`, `airport_details`, `airport_details`.

> Newark Liberty (EWR) is the stronger candidate for screening, but I can’t determine which is the better investment. Teterboro is a private-flight reliever with no regular airline service, so it is not scored.
>
> Newark scores 74.8 for capacity opportunity, with high data confidence. But its growth is limited by runways and airspace, so a new terminal alone would add few flights. That assessment also has high confidence.
>
> The score is not a measure of profit, and we have no cost or revenue data.

**208. DEN score with growth twice as important?**

Tools: `airport_details`, `rank_airports`, `compare_airports`.

> DEN’s opportunity score is 75.3 with growth weighted twice as heavily as usual. The growth weight changed from 30 to 60; the other weights stayed the same.
>
> Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**209. What is the smallest airport you score?**

Tools: `sort_airports`, `airport_details`.

> By departing passengers, the smallest scored airport is Salem-Willamette Valley Airport (SLE) in Oregon, with 4 reported departing passengers in the latest 12-month period.
>
> Confidence is low: some airline reports are missing, so the passenger total is understated, and congestion data is unavailable.

**210. Compare Dallas and Houston.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Dallas/Fort Worth (DFW) scores higher than Houston’s Bush Intercontinental (IAH) for capacity opportunity: 78.7 versus 71.2. I’ve chosen those airports for the comparison.
>
> DFW has more departing passengers, fuller flights and stronger growth since 2019. Both airports are classified as likely terminal-limited, making them candidates for terminal expansion.
>
> Data confidence is high, but confidence in the growth limit is medium. The terminal limits are inferred because gate data is unavailable. The scores do not measure profit; we have no cost or revenue data.
