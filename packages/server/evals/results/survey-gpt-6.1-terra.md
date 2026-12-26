# Survey of 210 questions: gpt-6.1-terra

Written by `npm run survey` on 2026-12-26. The answers are the model's own words. "Correct figures" were worked out from the raw data without the agent's tools. A flag means that a pattern did not match, so a person should read the answer.

204 of 210 answers have no flag.

## Single facts

**1. How many passengers departed from Atlanta in the last 12 months of data?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,059,018.

> At Hartsfield-Jackson Atlanta International Airport (ATL), 51,059,018 passengers departed from October 2025 through September 2026.
>
> This counts passengers on each flight, including those making connections.

**2. How busy is Denver International, in departing passengers?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN passengers 40,250,522.

> Denver International had about 40.3 million departing passengers from October 2025 through September 2026. Data confidence is high.
>
> Passengers are counted on each flight, including connecting flights.

**3. What was passenger traffic at Boise?**

Tools: `find_airport`, `airport_details`. Correct figures: BOI passengers 2,614,277.

> Boise Airport (BOI) had 2,614,277 departing passengers from October 2025 through September 2026, up 1.3% from the preceding 12 months.
>
> The figure counts passengers on each flight, including connections. Data confidence is high.

**4. How many people flew out of Nashville?**

Tools: `find_airport`, `airport_details`. Correct figures: BNA passengers 13,281,910.

> Nashville International Airport (BNA) had 13,281,910 departing passengers from October 2025 through September 2026. The count includes connecting passengers.

**5. Departing passengers at Honolulu?**

Tools: `find_airport`, `airport_details`. Correct figures: HNL passengers 10,231,578.

> Daniel K. Inouye International Airport (HNL) had 10,231,578 departing passengers from October 2025 through September 2026. The count includes connecting passengers on each departing flight. Data confidence is high.

**6. How big is Bozeman airport?**

Tools: `find_airport`, `airport_details`. Correct figures: BZN passengers 1,505,262.

> Bozeman Yellowstone International Airport (BZN) had about 1.5 million departing passengers from October 2025 through September 2026. It has 4 runways; the longest is 8,994 feet.
>
> Passenger data confidence is high. Passengers are counted on each flight, including connections.

**7. What is the load factor at JFK?**

Tools: `airport_details`. Correct figures: JFK loadFactor 81.94.

> JFK’s passenger load factor was 81.9% from October 2025 through September 2026. That is the share of available seats filled.

**8. How full are flights leaving Las Vegas?**

Tools: `find_airport`, `airport_details`. Correct figures: LAS loadFactor 78.48.

> At Harry Reid International Airport (LAS), flights leaving Las Vegas were 78.5% full on average from October 2025 through September 2026.
>
> That is the average share of seats occupied; individual flights may be fuller or emptier. Data confidence is high.

**9. What share of seats is filled at Newark?**

Tools: `find_airport`, `airport_details`. Correct figures: EWR loadFactor 84.02.

> At Newark Liberty (EWR), 84% of seats were filled from October 2025 through September 2026. The data confidence is high.

**10. How full are planes departing from Spokane?**

Tools: `find_airport`, `airport_details`. Correct figures: GEG loadFactor 78.12.

> At Spokane International Airport (GEG), departing flights were 78.1% full on average from October 2025 through September 2026. Data confidence is high.

**11. Load factor for Tampa please**

Tools: `find_airport`, `airport_details`. Correct figures: TPA loadFactor 79.76.

> Tampa International Airport’s (TPA) load factor was 79.8% from October 2025 through September 2026. That means flights were 79.8% full on average. Data confidence is high.

**12. How full are the flights out of Fairbanks?**

Tools: `find_airport`, `airport_details`. Correct figures: FAI loadFactor 71.35.

> At Fairbanks International Airport (FAI), departing flights were 71.4% full on average from October 2025 through September 2026.
>
> The airport’s overall data confidence is medium, although that rating partly reflects limited coverage of on-time data rather than flight fullness.

**13. How much did Austin grow since 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 28.21.

> Austin-Bergstrom International Airport’s departing passenger traffic grew 28.2% compared with 2019, for the 12 months ending September 2026. Data confidence is high.

**14. Is Sarasota above its 2019 passenger level, and by how much?**

Tools: `find_airport`, `airport_details`. Correct figures: SRQ since2019 132.85.

> Yes. Sarasota Bradenton International Airport (SRQ) is 132.8% above its 2019 departing passenger level. The current figure covers October 2025 through September 2026.
>
> Data confidence is high. Passengers are counted on each flight, including connections.

**15. Has San Francisco recovered to its 2019 passenger numbers?**

Tools: `find_airport`, `airport_details`. Correct figures: SFO since2019 4.82.

> No. At San Francisco International Airport (SFO), departing passengers were 4.8% below the 2019 level in the latest 12-month period. Confidence in the data is high.

**16. How far below 2019 is Los Angeles?**

Tools: `find_airport`, `airport_details`. Correct figures: LAX since2019 17.26.

> Assuming you mean Los Angeles International Airport (LAX), departing passengers were 17.3% below 2019 in the 12 months through September 2026. The data confidence is high.

**17. Change in passengers at Portland, Oregon compared with 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: PDX since2019 4.91.

> At Portland International Airport (PDX), departing passengers were down 4.9% compared with 2019, for the 12 months ending September 2026.
>
> Data confidence is high. Passengers are counted on each flight, including connecting flights.

**18. How did traffic at Raleigh-Durham change in the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: RDU growth 2.27.

> Departing passenger traffic at Raleigh-Durham rose 2.3% in the latest 12-month period, compared with the preceding 12 months.
>
> The data confidence is high. Passengers are counted on each flight, including connecting flights.

**19. What was last year's passenger growth at Salt Lake City?**

Tools: `find_airport`, `airport_details`. Correct figures: SLC growth 0.36.

> At Salt Lake City International (SLC), departing passenger traffic grew 0.4% in the 12 months through September 2026, compared with the previous 12 months. Data confidence is high.

**20. Did Charlotte grow or shrink over the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: CLT growth 8.6.

> Charlotte Douglas International Airport (CLT) shrank: departing passengers fell 8.6% compared with the preceding year.
>
> The data confidence is high. Passengers are counted on each flight, including connections.

**21. How much did passenger traffic change at Miami in the past year?**

Tools: `find_airport`, `airport_details`. Correct figures: MIA growth 0.85.

> At Miami International Airport (MIA), departing passenger traffic fell 0.9% in October 2025–September 2026 compared with the previous 12 months.
>
> Data confidence is high. Passengers are counted on each flight, including connections.

**22. Year over year growth at Knoxville?**

Tools: `find_airport`, `airport_details`. Correct figures: TYS growth 5.97.

> At Knoxville’s McGhee Tyson Airport (TYS), departing passengers grew 6% year over year for October 2025 through September 2026. Data confidence is high.

**23. What percentage of departures from Chicago O'Hare are late?**

Tools: `find_airport`, `airport_details`. Correct figures: ORD late 27.71.

> At Chicago O’Hare, 27.7% of departures were at least 15 minutes late from October 2025 through September 2026.
>
> The delay data covers domestic flights operated by larger US airlines only. Data confidence is high.

**24. How often do flights leave Dallas Love Field late?**

Tools: `find_airport`, `airport_details`. Correct figures: DAL late 33.47.

> At Dallas Love Field, 33.5% of departures were 15 or more minutes late from October 2025 through September 2026.
>
> Confidence in the data is high. The delay figures cover domestic flights operated by larger US airlines only.

**25. Late departure rate at Seattle?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA late 21.86.

> At Seattle–Tacoma International Airport (SEA), 21.9% of departures were at least 15 minutes late in the 12 months through September 2026.
>
> The data covers domestic flights operated by larger US airlines only.

**26. What share of flights leaves Philadelphia at least 15 minutes late?**

Tools: `find_airport`, `airport_details`. Correct figures: PHL late 24.67.

> At Philadelphia International Airport (PHL), 24.7% of departures were at least 15 minutes late.
>
> The delay data covers domestic flights operated by larger US airlines only.

**27. How punctual are departures at Minneapolis?**

Tools: `find_airport`, `airport_details`, `airport_operations`. Correct figures: MSP late 19.38.

> At Minneapolis–Saint Paul International (MSP), 19.4% of departures were at least 15 minutes late from October 2025 through September 2026. That is higher than the 15.2% recorded in 2019.
>
> The delay data covers domestic flights operated by larger US airlines only. Data confidence is high.

**28. What is the average taxi-out time at LaGuardia?**

Tools: `find_airport`, `airport_details`. Correct figures: LGA taxi 26.84.

> LaGuardia’s average taxi-out time was 26.8 minutes from October 2025 through September 2026. The delay data covers domestic flights of larger US airlines only.

**29. How long do planes taxi before takeoff at JFK?**

Tools: `airport_details`. Correct figures: JFK taxi 28.39.

> At JFK, average taxi-out time is 28.4 minutes.
>
> Confidence is medium: the on-time data covers fewer than half of passenger flights and includes only domestic flights operated by larger US airlines.

**30. Average taxi time before departure in Phoenix?**

Tools: `find_airport`, `airport_details`. Correct figures: PHX taxi 16.62.

> At Phoenix Sky Harbor (PHX), the average taxi-out time was 16.6 minutes from October 2025 to September 2026.
>
> The data covers domestic flights operated by larger US airlines.

**31. Taxi-out time at Washington Dulles?**

Tools: `find_airport`, `airport_details`. Correct figures: IAD taxi 22.13.

> Washington Dulles (IAD) had an average taxi-out time of 22.1 minutes.
>
> Confidence is medium: on-time data covers less than half of passenger flights and only domestic flights of larger US airlines.

**32. How many runways does Dallas Fort Worth have?**

Tools: `find_airport`, `airport_details`. Correct figures: DFW runways 7.

> Dallas Fort Worth International Airport (DFW) has 7 runways.

**33. How many runways are there at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN runways 1.

> San Diego International Airport (SAN) has 1 runway: 09/27.

**34. Number of runways at Detroit Metro?**

Tools: `find_airport`, `airport_details`. Correct figures: DTW runways 6.

> Detroit Metropolitan Wayne County Airport (DTW) has 6 runways.

**35. What is the opportunity score of Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO score 81.8; MCO rank 1.

> Orlando International Airport (MCO) has an opportunity score of 81.8 out of 100, ranking 1st among 515 scored US airports.
>
> The score reflects strong scale, load factor and congestion. Data confidence is high. The likely terminal constraint has medium confidence: it is inferred because gate data is unavailable.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**36. Score and national rank for Tampa International**

Tools: `find_airport`, `airport_details`. Correct figures: TPA score 68.1; TPA rank 67.

> Tampa International (TPA) has an opportunity score of 68.1 and ranks 67th among 515 scored US airports.
>
> Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**37. Where does Cleveland rank nationally?**

Tools: `find_airport`, `airport_details`, `scoring_method`. Correct figures: CLE rank 172.

> Cleveland Hopkins (CLE) ranks 172nd nationally out of 515 airports for capacity opportunity, with a score of 55.7.
>
> Its size supports the score, but passenger traffic has declined slightly. Data confidence is high, while confidence in what limits growth is low: the data does not identify a clear constraint. The rank ranges from 133rd to 200th under different weights.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**38. What score does Asheville get?**

Tools: `find_airport`, `airport_details`, `scoring_method`. Correct figures: AVL score 75.8.

> Asheville Regional Airport (AVL) scores 75.8 out of 100, ranking 14th among 515 airports for capacity opportunity. Strong growth and full flights contribute to its score.
>
> Data confidence is high, but confidence that the terminal limits growth is low: that limit is inferred without gate data. The score is not a profit measure; we have no cost or revenue data.

**39. How does Kansas City score?**

Tools: `find_airport`, `airport_details`. Correct figures: MCI score 56.4.

> Kansas City International (MCI) scores 56.4 out of 100 for capacity opportunity, ranking 164th among 515 airports.
>
> Its size supports the score, but passenger growth and congestion are less compelling. The data does not identify a clear constraint on growth, so it does not establish a case for terminal expansion.
>
> Data confidence is high, but confidence in the growth constraint is low. The score is not a measure of profit; we have no cost or revenue data.

**40. Rank of Savannah in the US?**

Tools: `find_airport`, `airport_details`. Correct figures: SAV rank 113.

> Savannah/Hilton Head International Airport (SAV) ranks 113th of 515 US airports for capacity investment opportunity, with a score of 62.5.
>
> Data confidence is high, but confidence in the inferred terminal limit is low: there is no gate or terminal data to confirm it. The score measures opportunity, not profit; we have no cost or revenue data.

**41. Give me the score for Juneau**

Tools: `find_airport`, `airport_details`. Correct figures: JNU score 31.

> Juneau International Airport, Alaska (JNU), has an opportunity score of 31 and ranks 344th among 515 airports.
>
> Demand appears to limit growth, so a new terminal would not address the main constraint. Confidence is low: Juneau is a small airport, and on-time data covers less than half of its passenger flights.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**42. Palm Beach airport, code PBI: what is its score?**

Tools: `airport_details`, `scoring_method`, `find_airport`. Correct figures: DJT score 70.4.

> Palm Beach airport’s opportunity score is 70.4, ranking 42nd among 515 airports. Data confidence is high.
>
> The score reflects growth, full flights, congestion and scale. It measures opportunity, not profit; we have no cost or revenue data.

**43. How many passenger flights left Bangor?**

Tools: `find_airport`, `flight_distances`. Correct figures: BGR flights 6,373.

> Bangor International Airport (BGR) had 6,373 departing passenger flights from October 2025 through September 2026. Flights with a stop are counted as separate segments.

**44. How many flights departed from Burlington, Vermont?**

Tools: `find_airport`, `flight_distances`, `airport_details`, `airport_operations`. Correct figures: BTV flights 9,969.

> Burlington’s Patrick Leahy International Airport (BTV) had 10,223 passenger and cargo flight departures from October 2025 through September 2026. That included 9,969 passenger flights and 254 cargo flights.
>
> Flights with stops are counted as separate segments.

## Rankings

**45. Which 5 US airports have the highest opportunity score?**

Tools: `rank_airports`.

> The top 5 are Orlando (MCO), Chicago O’Hare (ORD), Miami (MIA), San Diego (SAN), and Denver (DEN), in that order.
>
> Orlando and Denver are the stronger terminal-expansion candidates. Their terminal limits are inferred, however, because gate data is unavailable. Runways or airspace limit growth at the other 3, so a terminal alone would add few flights.
>
> Data confidence is high for all 5. The score measures opportunity, not profit; we have no cost or revenue data.

**46. Top 10 airports for capacity investment?**

Tools: `rank_airports`.

> Orlando (MCO) ranks first for capacity investment, with Denver (DEN) and Dallas Fort Worth (DFW) also strong candidates for terminal projects. Their scores reflect growth, full flights, congestion and scale.
>
> Chicago O’Hare, Miami and San Diego also rank highly, but runway or airspace constraints mean a new terminal alone would add few flights. Bangor and Appleton are small airports.
>
> Data confidence is high for all of the top 10 except Bangor, where it is medium. Terminal limits are inferred: no source has gate data. The score measures opportunity, not profit; we have no cost or revenue data.

**47. Best candidates in Texas?**

Tools: `rank_airports`.

> Dallas Fort Worth (DFW) is the strongest Texas candidate, followed by Houston Intercontinental (IAH) and Austin (AUS). All 3 show strong demand and a likely terminal or gate constraint.
>
> Data confidence is high for all 3. Confidence in the identified constraint is medium for DFW and IAH, but low for AUS. Terminal limits are inferred because the data has no gate information.
>
> The ranking measures capacity opportunity, not profit. We have no cost or revenue data.

**48. Rank the airports in Florida.**

Tools: `rank_airports`, `rank_airports`.

> Orlando International (MCO) ranks first among Florida airports for capacity opportunity, followed by Miami (MIA) and Orlando Sanford (SFB).
>
> MCO combines strong passenger volumes, full flights and congestion. Miami ranks high, but runway or airspace constraints mean a terminal alone would add few flights. Sanford’s main constraint is unclear.
>
> Confidence in MCO’s data is high, but its terminal constraint has medium confidence: it is inferred because gate data is unavailable. The score measures opportunity, not profit; we have no cost or revenue data.

**49. Which California airports score highest?**

Tools: `rank_airports`.

> San Diego International (SAN) scores highest in California at 80, followed by San Francisco International (SFO) at 77.6 and San Bernardino International (SBD) at 68.1.
>
> SAN and SFO are limited by runways or airspace, so a new terminal alone would add few flights. Confidence in their scores is high. SBD’s score has low confidence, and it is a small airport; missing congestion data adds uncertainty.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**50. Rank New York state airports with more than 1 million departing passengers.**

Tools: `rank_airports`.

> LaGuardia ranks first among New York airports with more than 1 million departing passengers, followed by JFK, Rochester, Syracuse, Albany, Buffalo and Westchester County.
>
> LaGuardia and JFK are limited by runways or airspace, so a new terminal alone would add few flights. Rochester, Syracuse and Albany have inferred terminal limits, but that assessment has low confidence because gate data is unavailable.
>
> Score confidence is medium for JFK and high for the others. The ranking measures opportunity, not profit; we have no cost or revenue data.

**51. Which airport ranks first in Colorado?**

Tools: `rank_airports`.

> Denver International Airport (DEN) ranks first in Colorado for capacity expansion opportunity and 5th nationally.
>
> Its score reflects strong passenger demand and congestion. The likely terminal constraint is inferred, not proven, because gate data is unavailable. Data confidence is high; confidence in the constraint is medium.
>
> The score is not a measure of profit. We have no cost or revenue data.

**52. Best opportunities in the Carolinas?**

Tools: `rank_airports`.

> Asheville (AVL) is the strongest opportunity in the Carolinas, followed by Wilmington (ILM), Raleigh-Durham (RDU) and Charleston (CHS). Asheville leads on the opportunity score, supported by strong growth and full flights. Wilmington is a small airport, with fewer than 1 million departing passengers.
>
> Terminal expansion could help at these airports, but the terminal constraint is inferred: no source has gate data. Confidence in the underlying data is high, while confidence in the terminal constraint is low.
>
> Charlotte also ranks highly, but its growth constraint is unclear. The scores measure opportunity, not profit; we have no cost or revenue data.

**53. Rank Washington, Oregon and Idaho airports.**

Tools: `rank_airports`.

> Idaho Falls ranks first for capacity opportunity across Washington, Oregon and Idaho, followed by Seattle and Boise.
>
> Idaho Falls is small, with 377,052 departing passengers. Its data confidence is medium, but confidence in its inferred terminal limit is low. No source has gate data, so a terminal constraint is not proven.
>
> Seattle ranks second, but runway or airspace constraints mean a terminal alone would add few flights. Boise ranks third and has high data confidence; its inferred terminal limit has low confidence.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**54. Which airports in Alaska score best?**

Tools: `rank_airports`.

> Anchorage (ANC) scores best in Alaska at 51.5, followed by Bethel (BET) at 42.5 and Kenai (ENA) at 41.9.
>
> ANC’s growth limit is unclear, so its score alone does not establish a terminal project. BET is limited by demand, and ENA’s growth limit is unclear. Both are small airports.
>
> Confidence in these results is low. ENA also lacks congestion data. The score screens for opportunity, not profit; we have no cost or revenue data.

**55. Top airports in the Midwest? Use IL, IN, MI, OH and WI.**

Tools: `rank_airports`.

> Chicago O’Hare ranks highest for capacity opportunity across those 5 states. Appleton ranks second and is the strongest terminal-expansion candidate.
>
> O’Hare’s runway or airspace limits growth, so a new terminal alone would add few flights. Appleton is small, with fewer than 1 million departing passengers. Grand Rapids is a larger terminal candidate.
>
> Confidence in the underlying data is high for those 3 airports. Terminal limits are inferred, not proven: no source has gate data. The scores measure opportunity, not profit; we have no cost or revenue data.

**56. What are the 5 largest US airports by departing passengers?**

Tools: `sort_airports`.

> The 5 largest by departing passengers are Atlanta (ATL), Chicago O’Hare (ORD), Dallas/Fort Worth (DFW), Denver (DEN), and Los Angeles (LAX), in that order.
>
> This is a passenger-count ranking, not an investment opportunity score. Passengers are counted on each flight, including connections. Temporary FAA flight cuts at busy airports also affected part of the period.

**57. Which is the largest airport in Georgia?**

Tools: `sort_airports`.

> Hartsfield-Jackson Atlanta International Airport (ATL) is Georgia’s largest by departing passenger traffic, with about 51.1 million departing passengers in the reported period.
>
> This counts passengers on each flight, including connections.

**58. Name the three biggest airports in Texas by passengers.**

Tools: `sort_airports`.

> The 3 biggest Texas airports by departing passengers are Dallas Fort Worth (DFW), George Bush Intercontinental (IAH), and Austin-Bergstrom (AUS), in that order.
>
> Passengers are counted on each flight, including connections.

**59. Largest airport in Ohio?**

Tools: `sort_airports`.

> Cleveland Hopkins International Airport (CLE) is Ohio’s largest by departing passengers, with about 4.86 million from October 2025 through September 2026.
>
> The count includes connecting passengers and covers a period that included temporary FAA flight cuts.

**60. Which airports with at least 10 million passengers rank highest?**

Tools: `rank_airports`.

> Orlando International (MCO) ranks highest, followed by Chicago O’Hare (ORD) and Miami International (MIA). I used 10 million departing passengers as the threshold; that is not the same as total arriving and departing passengers.
>
> Orlando’s likely terminal constraint makes it a candidate for expansion. O’Hare and Miami are instead limited by runways or airspace, so a new terminal alone would add few flights.
>
> Data confidence is high for all 3. Orlando’s terminal limit has medium confidence and is inferred because gate data is unavailable. The score measures opportunity, not profit; we have no cost or revenue data.

**61. Rank airports over 5 million passengers in the west: CA, NV, AZ, UT.**

Tools: `rank_airports`.

> San Diego ranks first, followed by San Francisco and Phoenix. The ranking uses airports with at least 5 million departing passengers, so it excludes smaller airports.
>
> San Diego and San Francisco are runway-limited; a new terminal alone would add few flights. Phoenix is the highest-ranked likely terminal opportunity, but that limit is inferred because gate data is unavailable.
>
> Data confidence is high for all 8 airports. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**62. Which New England airport has the best score?**

Tools: `rank_airports`.

> Bangor International Airport (BGR) has the best opportunity score in New England, at 79.3. Its strong growth and full flights drive the result.
>
> Confidence in the score is medium. Bangor is small, with fewer than 1 million departing passengers. Its terminal is the likely growth limit, but that finding has low confidence and is inferred because gate data is unavailable.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**63. Which large airports have the highest share of late departures? Only over 5 million passengers.**

Tools: `sort_airports`. Flags: does not mention /DAL/.

> Dallas Love Field has the highest share of late departures at 33.5%, followed by Fort Lauderdale at 31% and Chicago Midway at 30.9%.
>
> The ranking includes only airports with over 5 million departing passengers. “Late” means at least 15 minutes late. The delay data covers domestic flights operated by larger US airlines only.

**64. Which US airport has the longest taxi-out time among those over 5 million passengers?**

Tools: `sort_airports`.

> Chicago O’Hare (ORD) has the longest average taxi-out time among airports with at least 5 million departing passengers: 28.9 minutes.
>
> The delay data covers domestic flights on larger US airlines only. Temporary FAA flight cuts also occurred during the measurement period.

**65. Which airport over 1 million passengers grew fastest since 2019?**

Tools: `sort_airports`.

> Sarasota Bradenton International Airport (SRQ) grew fastest among airports with over 1 million departing passengers. Its passenger count was up 132.8% since 2019.
>
> This is a ranking by departing passengers; connecting passengers are counted on each flight. Airports with fewer than 10,000 departing passengers in 2019 were excluded.

**66. Which airport over 1 million passengers grew most in the last year?**

Tools: `sort_airports`.

> Asheville Regional Airport (AVL) grew the most, with passenger growth of 8.7% in the last year.
>
> I filtered for airports with over 1 million departing passengers. Passengers are counted on each flight, including connections. Temporary FAA flight cuts at some airports fell within the period.

**67. Which airport over 5 million passengers has the fullest flights?**

Tools: `sort_airports`.

> San Juan’s Luis Muñoz Marín International Airport (SJU) had the fullest flights, with 84.9% of seats filled.
>
> This comparison excludes airports with fewer than 5 million departing passengers. Passenger counts include connecting passengers on each flight. Confidence is not provided for this measure.

**68. Which airports are limited by their runways?**

Tools: `rank_airports`.

> The screening identifies 10 airports as limited by runways or airspace: ORD, MIA, SAN, SFO, EWR, LGA, BOS, SEA, JFK and DCA. A new terminal alone would add few flights at these airports.
>
> Confidence in the runway-limit classification is high for most; it is medium for MIA and SEA. Delay data covers domestic flights of larger US airlines only.

**69. Which airports over 10 million passengers are limited by the terminal?**

Tools: `rank_airports`.

> 9 airports qualify using departing passengers: Orlando (MCO), Denver (DEN), Dallas/Fort Worth (DFW), Nashville (BNA), Houston Intercontinental (IAH), Austin (AUS), Phoenix (PHX), Washington Dulles (IAD), and Tampa (TPA).
>
> Orlando ranks highest for capacity opportunity. The terminal constraint is inferred, not proven: the sources have no gate or terminal data. Confidence in that constraint is low for Nashville and Austin and medium for the others. We have no cost or revenue data.

**70. Which big airports have weak demand? At least 5 million passengers.**

Tools: `rank_airports`.

> 6 large airports are classified as demand-limited: Fort Lauderdale (FLL), Detroit (DTW), Los Angeles (LAX), Minneapolis–Saint Paul (MSP), Baltimore/Washington (BWI) and New Orleans (MSY).
>
> I used a threshold of 5 million departing passengers, rather than total arriving and departing passengers. The classification means traffic is well below its 2019 level or flights are not full; it does not directly measure unmet demand. A new terminal alone would not resolve a demand limit.
>
> Data confidence is high for all 6. Confidence in the demand-limit classification is high for MSY and medium for the others.

**71. Is any airport limited by regulation?**

Tools: `rank_airports`, `airport_details`.

> Yes. John Wayne Airport (SNA) in Orange County, California, is the only airport in the screening classified as limited by regulation.
>
> A settlement agreement caps annual passenger traffic through 2030. Construction alone would not remove that limit. Confidence in the classification is high, though the conditions for the higher cap could not be confirmed.

**72. Which airports in Nevada are ranked, and who is first?**

Tools: `rank_airports`.

> Harry Reid International Airport (LAS) in Las Vegas ranks first in Nevada, with an opportunity score of 64.2 and a national rank of 101.
>
> The other ranked Nevada airports are Reno Tahoe International (RNO), Elko Regional (EKO) and Boulder City Municipal (BLD), in that order.
>
> Confidence in LAS’s data is high, but what limits its growth is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

## Comparisons

**73. Compare passengers at Boston and Philadelphia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOS passengers 20,955,276; PHL passengers 14,815,745.

> Boston Logan (BOS) had more departing passengers than Philadelphia International (PHL): 20,955,276 versus 14,815,745, from October 2025 through September 2026.
>
> Both airports had fewer passengers than in the prior year. Boston was 1% above its 2019 level, while Philadelphia was 7.7% below it.
>
> Data confidence is high for both airports.

**74. Which is busier, Seattle or San Francisco?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: SEA passengers 25,267,142; SFO passengers 26,534,386.

> San Francisco is busier by departing passengers. Using San Francisco International (SFO) and Seattle–Tacoma International (SEA), SFO had about 26.5 million departing passengers versus SEA’s 25.3 million.
>
> The data confidence is high for both. This comparison measures passengers, not the number of flights.

**75. Compare late departures at Newark and LaGuardia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: EWR late 20.37; LGA late 25.85.

> LaGuardia had more late departures: 25.8%, compared with 20.4% at Newark Liberty. Late means departing 15 minutes or more behind schedule.
>
> Confidence in the data is high. The delay figures cover only domestic flights operated by larger US airlines.

**76. Is taxi-out longer at JFK or O'Hare?**

Tools: `find_airport`, `compare_airports`. Correct figures: JFK taxi 28.39; ORD taxi 28.86.

> Taxi-out is slightly longer at Chicago O’Hare: 28.9 minutes on average, versus 28.4 minutes at JFK.
>
> The data covers domestic flights of larger US airlines only. Confidence is high for O’Hare and medium for JFK, where on-time data covers less than half of passenger flights.

**77. Compare growth since 2019 at Austin and Nashville.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: AUS since2019 28.21; BNA since2019 45.3.

> Nashville grew faster than Austin since 2019: departing passengers rose 45.3% at Nashville International (BNA), compared with 28.2% at Austin-Bergstrom (AUS).
>
> Data confidence is high for both airports. The comparison uses the 12 months through September 2026.

**78. Which has fuller flights, Orlando or Tampa?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MCO loadFactor 82.11; TPA loadFactor 79.76.

> Orlando International (MCO) has fuller flights: 82.1% of seats were filled, compared with 79.8% at Tampa International (TPA). Data confidence is high.

**79. Compare the scores of Denver and Dallas Fort Worth.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: DEN score 79.5; DFW score 78.7.

> Denver International (DEN) scores slightly higher than Dallas Fort Worth (DFW): 79.5 versus 78.7.
>
> Denver’s stronger growth score gives it the edge, although DFW scores higher on congestion and load factor. Data confidence is high for both.
>
> Both airports’ growth limits are assessed as terminal-related with medium confidence. That assessment is inferred: no source has gate or terminal data. The scores reflect opportunity, not profit; we have no cost or revenue data.

**80. Midway or O'Hare: which one has more late departures?**

Tools: `compare_airports`. Correct figures: MDW late 30.86; ORD late 27.71.

> Midway has a higher share of late departures: 30.9%, compared with 27.7% at O’Hare. The total number of late departures is not available, so I can’t say which had more by count.
>
> Confidence in the data is high. The delay figures cover domestic flights operated by larger US airlines only.

**81. Oakland versus San Jose: which is growing faster since 2019?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: OAK since2019 40.43; SJC since2019 37.86.

> San Jose (SJC) is doing better than Oakland (OAK) since 2019, but neither is growing: departing passengers are down 37.9% at San Jose and 40.4% at Oakland.
>
> The data confidence is high. The comparison measures passenger change, not flight capacity.

**82. Houston Hobby or Bush Intercontinental, which scores higher?**

Tools: `compare_airports`. Correct figures: HOU score 48.9; IAH score 71.2.

> Bush Intercontinental (IAH) scores higher: 71.2 versus 48.9 for Hobby (HOU). Bush scores higher on growth, load factor, congestion and scale.
>
> Data confidence is high for both. Bush’s likely terminal constraint is an inference, with medium confidence, because gate data is unavailable. Hobby’s growth constraint is unclear. The scores measure opportunity, not profit; we have no cost or revenue data.

**83. Compare Providence and Hartford by passengers.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: PVD passengers 2,043,686; BDL passengers 3,190,448.

> Hartford’s Bradley International (BDL) had more departing passengers than Providence’s T. F. Green (PVD): 3,190,448 versus 2,043,686.
>
> Passenger traffic fell at both airports compared with the previous year. Data confidence is high.

**84. Which had more growth last year, Boise or Spokane?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOI growth 1.31; GEG growth 0.49.

> Boise had more departing-passenger growth: 1.3%, compared with 0.5% at Spokane International.
>
> The comparison covers October 2025 through September 2026 against the prior 12 months. Data confidence is high for both airports.

**85. Compare load factors of Miami and Fort Lauderdale.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MIA loadFactor 80.91; FLL loadFactor 79.59.

> Miami International (MIA) had the higher load factor: 80.9%, compared with 79.6% at Fort Lauderdale-Hollywood International (FLL).
>
> These figures describe the share of seats filled from October 2025 through September 2026. Data confidence is high for both airports.

**86. Is Reagan National or Dulles more punctual?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`. Correct figures: DCA late 27.8; IAD late 17.01.

> Dulles is more punctual. Its late departure rate was 17%, compared with 27.8% at Reagan National. Late arrivals and cancellations were also less common at Dulles.
>
> The comparison covers October 2025 through September 2026 and only domestic flights operated by larger US airlines.

**87. Compare taxi-out times in Charlotte and Atlanta.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: CLT taxi 20.84; ATL taxi 17.14.

> Charlotte Douglas (CLT) had a longer average taxi-out time than Atlanta Hartsfield-Jackson (ATL): 20.8 minutes versus 17.1 minutes.
>
> Data confidence is high. The delay data covers domestic flights operated by larger US airlines only.

**88. Compare JFK, Newark and LaGuardia. Which has the highest score?**

Tools: `compare_airports`. Correct figures: EWR score 74.8.

> Newark (EWR) has the highest opportunity score at 74.8, followed by LaGuardia at 74.0 and JFK at 71.5. Newark scores higher on growth and seats filled, while LaGuardia scores higher on congestion.
>
> All 3 are limited by runways or airspace, so a new terminal alone would add few flights. Confidence is high for Newark and LaGuardia, but medium for JFK because on-time data covers less than half its passenger flights. The score is not a measure of profit; we have no cost or revenue data.

**89. Between San Diego and Sacramento, where would a new terminal help more?**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Neither is a clear terminal-expansion candidate. Sacramento International (SMF) is the more plausible choice to investigate, but its limiting factor is unclear. San Diego International (SAN) has the higher opportunity score, yet runway or airspace constraints mean a new terminal alone would add few flights.
>
> Confidence in the growth limit is high for San Diego but low for Sacramento. We have no gate data, so a terminal constraint cannot be confirmed, and no cost or revenue data.

**90. Compare Portland Maine with Manchester New Hampshire.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Portland International Jetport (PWM) is the stronger capacity opportunity, scoring 66.9 versus 42.3 for Manchester-Boston Regional (MHT). Portland has more passengers, fuller flights and growth since 2019; Manchester’s traffic is below its 2019 level, making demand its main constraint rather than terminal capacity.
>
> Data confidence is high for both. Portland’s terminal constraint has low confidence: it is inferred because gate and terminal data are unavailable. Manchester is a small airport, with fewer than 1 million departing passengers. The opportunity score does not measure profit; we have no cost or revenue data.

## What limits growth

**91. What limits growth at JFK?**

Tools: `airport_details`.

> Runways and airspace are the main limits on growth at JFK. A new terminal alone would add few flights.
>
> The FAA caps scheduled flights at 81 per hour during specified daytime hours, and average taxi-out time is 28.4 minutes.
>
> Confidence in the growth-limit assessment is high. The poor-weather runway comparison relies on a 2014 FAA profile, and on-time data covers less than half of passenger flights.

**92. What is the bottleneck at Orlando?**

Tools: `find_airport`, `airport_details`.

> For Orlando International Airport (MCO), the likely bottleneck is the terminal or gates. Demand is strong, and the screening found no runway or legal limit.
>
> Confidence in that diagnosis is medium. It is an inference, not a confirmed gate shortage: the sources do not contain gate or terminal data, and the runway capacity profile dates from 2014.

**93. Would a new terminal help at San Diego?**

Tools: `find_airport`, `airport_details`.

> At San Diego International Airport (SAN), a new terminal alone would likely add few flights. The main growth constraint is the runway or airspace, not the terminal.
>
> The runway-limit assessment has high confidence. It draws in part on an FAA runway-capacity profile from 2014, so current conditions should be verified before planning. We have no cost or revenue data.

**94. Would a new terminal help at Santa Ana?**

Tools: `find_airport`, `airport_details`.

> A new terminal alone is unlikely to add passenger capacity at Santa Ana’s John Wayne Airport. Its primary growth limit is regulatory, not terminal space.
>
> A settlement agreement caps annual passengers through 2030. The applicable cap is uncertain because the required mitigation measures for the higher limit could not be confirmed.
>
> Confidence in the regulatory constraint is high. We have no cost or revenue data to assess the economics of a project.

**95. Why is LAX not a strong candidate?**

Tools: `airport_details`.

> LAX is a weaker candidate for adding capacity because the data points to demand, rather than terminal space, as the main limit on growth. A new terminal would not address that limit.
>
> Departing passengers were down 17.3% from 2019 and 3.5% from the prior year, even though flights were 82% full. LAX ranks 89th for opportunity.
>
> Confidence in the data is high, but confidence in the growth-limit assessment is medium. The score is a screening measure, not a measure of profit; we have no cost or revenue data.

**96. What holds back Denver?**

Tools: `find_airport`, `airport_details`.

> For Denver International (DEN), the likely constraint is terminal or gate capacity, rather than runways or regulation.
>
> Demand is strong, and the analysis found no runway or legal limit. But the terminal constraint is inferred: no source has gate or terminal data. Confidence in that assessment is medium, and the runway-capacity evidence comes from an older FAA profile.

**97. Is LaGuardia limited by runways or the terminal?**

Tools: `find_airport`, `airport_details`.

> LaGuardia is classified as runway- or airspace-limited, not terminal-limited. A new terminal alone would add few flights.
>
> The FAA caps scheduled flights during controlled hours, and taxi-out times are long. Confidence in the growth-limit classification is high, although the runway-use evidence comes from a 2014 FAA profile.

**98. What limits Chicago O'Hare?**

Tools: `airport_details`.

> Runways and airspace limit growth at Chicago O’Hare. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights, and long taxi-out times point to congestion. Confidence in the growth limit is high. The runway-use evidence relies on a 2018 FAA profile, and delay data covers domestic flights of larger US airlines only.

**99. Is there a legal limit on flights at Reagan National?**

Tools: `find_airport`, `airport_details`.

> Yes. Federal rules limit takeoffs and landings at Reagan National (DCA) to a fixed number of slots per hour under 14 CFR 93.123. The available data does not specify the number of slots.
>
> The airport’s growth is also constrained by runways or airspace, so a new terminal alone would add few flights. Confidence in that assessment is high.

**100. Does Long Beach have any flight limits?**

Tools: `find_airport`, `airport_details`.

> Yes. Long Beach Airport’s city noise ordinance allows 58 airline flight slots per day. Airlines averaged 41 flights per day in the period measured.
>
> The airport’s data confidence is high, but confidence about what currently limits its growth is low: the data does not point to one clear constraint.

**101. How sure are you that the terminal limits growth at Bozeman?**

Tools: `find_airport`, `airport_details`.

> Confidence that Bozeman’s terminal limits growth is low. It is an inference, not a demonstrated bottleneck: the available sources have no gate or terminal capacity data.
>
> Passenger growth and full flights suggest strong demand, and no legal limit was found. But no FAA runway rate is available, so a runway constraint cannot be ruled out. Terminal and gate usage data would help test the conclusion.

**102. What is the passenger cap at John Wayne airport?**

Tools: `airport_details`.

> John Wayne Airport’s settlement agreement sets an annual cap of either 12.2 million or 12.5 million passengers for 2026 through 2030. The cap counts both arriving and departing passengers.
>
> The airport met the traffic threshold for the higher cap, but the required mitigation measures could not be confirmed. So the applicable cap remains uncertain.

**103. What limits growth at Bangor?**

Tools: `find_airport`, `airport_details`.

> Bangor International Airport’s likely growth constraint is its terminal or gates. Passenger traffic has grown, and no runway or legal limit was found.
>
> Confidence in that constraint is low: it is inferred because gate and terminal data are unavailable. Bangor is also a small airport, so changes by one airline can affect the figures.

**104. How close is SFO to its runway capacity?**

Tools: `airport_details`.

> SFO is runway-constrained. Flights used about 84% of its poor-weather runway rate, averaged over 16 hours, in the FAA’s 2019 profile. That is an older average, not a current peak-hour capacity measure.
>
> The runway-limit assessment has high confidence. A new terminal alone would add few flights because runways or airspace limit growth.

**105. How much of its poor-weather runway rate does Boston use?**

Tools: `find_airport`, `airport_details`.

> Boston Logan (BOS) uses about 78% of its poor-weather runway rate, averaged over 16 hours. The estimate comes from an FAA profile from 2019, so it may not reflect current operations.

**106. Should we invest in a terminal at Newark?**

Tools: `find_airport`, `airport_details`.

> I would not prioritize a new terminal at Newark solely to add flights. Runway and airspace capacity are the main limits, so a terminal alone would add few flights.
>
> The FAA limits operations to 72 flights per hour through 30 October 2027. Confidence in the runway constraint is high, although the runway-use evidence is based on an older FAA profile.
>
> This is a capacity assessment, not an investment return forecast. We have no cost or revenue data.

**107. Which matters more at Miami, runways or terminal?**

Tools: `find_airport`, `airport_details`.

> At Miami International Airport (MIA), runways or airspace matter more than the terminal for adding flights. A new terminal alone would likely add few flights.
>
> The assessment points to taxi-out delays and air traffic system delays. Confidence in the growth limit is medium: the runway-use evidence comes from an older FAA profile, and delay data covers only domestic flights of larger US airlines.

**108. What stops Pittsburgh from growing?**

Tools: `find_airport`, `airport_details`.

> For Pittsburgh International Airport (PIT), the data does not identify a clear constraint on growth.
>
> Passenger traffic fell 0.6% in the last year, and flights were 75.8% full. Those signals do not clearly point to a capacity shortage.
>
> Confidence in the underlying data is high, but confidence in identifying the growth limit is low. No FAA runway rate or gate data is available, so the data cannot establish whether runway or terminal capacity is the constraint.

## Routes and distances

**109. What is the busiest route from Atlanta?**

Tools: `find_airport`, `top_routes`. Correct figures: ATL top route 1,369,569.

> The busiest passenger route from Hartsfield–Jackson Atlanta International Airport (ATL) is to Orlando (MCO), with 1,369,569 passengers.
>
> That count includes passengers connecting to other flights.

**110. Top 5 routes out of Boston?**

Tools: `find_airport`, `top_routes`.

> For Boston Logan (BOS), the top 5 routes by passengers are Chicago O’Hare, Atlanta, Washington National, San Francisco and Orlando, in that order.
>
> Passenger counts include people connecting onto another flight.

**111. Where do most people fly from Honolulu?**

Tools: `find_airport`, `top_routes`. Correct figures: HNL top route 1,134,207.

> Los Angeles is the most popular destination from Honolulu’s Daniel K. Inouye International Airport, with about 1.13 million passengers. Kahului on Maui is next, with about 951,000, followed by Lihue, Kona and Hilo.
>
> These counts include connecting passengers and cover flights from October 2025 through September 2026.

**112. Largest destination from San Francisco?**

Tools: `find_airport`, `top_routes`. Correct figures: SFO top route 1,439,890.

> Los Angeles (LAX) is the largest destination from San Francisco International (SFO), with 1,439,890 passengers. That count includes connecting passengers.

**113. Which routes from JFK carry the most passengers?**

Tools: `top_routes`.

> Los Angeles (LAX) carries the most passengers from JFK, followed closely by London Heathrow (LHR). San Francisco (SFO) ranks third.
>
> Passenger counts include people connecting onto each flight.

**114. Main destinations from Anchorage?**

Tools: `find_airport`, `top_routes`.

> Assuming you mean Ted Stevens Anchorage International Airport (ANC), Seattle is its largest passenger destination by a wide margin. Portland and Fairbanks follow, then Minneapolis, Denver and Juneau.
>
> ANC has 46 destinations in the data. Passenger counts include people connecting to other flights.

**115. Busiest route from Burlington Vermont?**

Tools: `find_airport`, `top_routes`. Correct figures: BTV top route 125,976.

> Burlington’s busiest passenger route is to Chicago O’Hare (ORD), with 125,976 passengers. That count includes passengers connecting onward.

**116. What are the 3 biggest routes from Las Vegas?**

Tools: `find_airport`, `top_routes`.

> From Harry Reid International Airport (LAS), the 3 biggest routes by passenger count are Los Angeles (LAX), Denver (DEN) and San Francisco (SFO), in that order.
>
> Passenger counts include people connecting to another flight.

**117. What share of passenger flights from LAX is longer than 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 12.03.

> 12% of passenger flights departing LAX are longer than 3,000 miles. At the same cutoff, the shares are 40.9% for cargo flights and 13.5% for all flights.
>
> The share depends on the distance cutoff. Flights with stops count as separate flights.

**118. Percentage of long haul flights from JFK, over 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 22.85.

> At JFK, 23.3% of all departing flights were over 3,000 miles: 22.9% of passenger flights and 35.5% of cargo flights.
>
> Long-haul shares depend on the distance cutoff. Flights with stops are counted as separate segments.

**119. How many percent of all departures from Honolulu go over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 34.62.

> At Honolulu’s Daniel K. Inouye International Airport (HNL), 34.6% of all departures went over 2,500 miles. The shares were 36.4% for passenger flights and 24% for cargo flights.
>
> The result depends on the distance cutoff. Flights with stops count as separate flights.

**120. What share of cargo flights from Memphis is over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 8.98.

> At Memphis Frederick W. Smith International Airport (MEM), 9% of cargo departures were over 2,500 miles. At the same cutoff, the share was 0% for passenger departures and 5.9% for all departures.
>
> The passenger figure is rounded. Flights with stops are counted as separate flights.

**121. What percentage of flights from Seattle are longer than 4,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 5.04.

> At Seattle–Tacoma International Airport (SEA), 5% of all departures are longer than 4,000 miles. The share is 4.8% for passenger flights and 11.5% for cargo flights.
>
> The cutoff matters: there is no official long-haul definition in this data. Flights with stops are counted as separate segments.

**122. Does Bangor have long haul flights?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 0.41.

> Yes. Bangor International Airport has a small share of long-haul departures, although the answer depends on the distance cutoff.
>
> Over 2,500 miles: 0.4% of passenger, 1.6% of cargo and 0.5% of all departures.
>
> Over 3,000 miles: 0.4%, 0.9% and 0.4%, respectively.
>
> Over 3,500 miles: 0.2%, 0.3% and 0.2%, respectively.
>
> There is no official long-haul definition in the data. Flights with stops are counted as separate segments.

**123. What share of passenger departures from Denver is over 1,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 29.55.

> At Denver International Airport (DEN), 29.5% of passenger departures were over 1,000 miles. The shares were 37.9% for cargo departures and 29.7% for all departures.
>
> The cutoff affects the result, and flights with stops count as separate flights.

## History and unmet demand

**124. How many passengers left Denver in 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN 2019 33,891,524.

> In 2019, 33,891,524 passengers departed from Denver International Airport (DEN). This count includes connecting passengers.

**125. Passengers departing Austin in 2023?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS 2023 11,101,160.

> Austin-Bergstrom International Airport (AUS) had 11,101,160 departing passengers in 2023.
>
> This counts passengers on each flight, including those connecting through Austin.

**126. How many passengers departed Boston in calendar year 2025?**

Tools: `find_airport`, `airport_details`. Correct figures: BOS 2025 21,143,295.

> Boston Logan International Airport (BOS) had 21,143,295 departing passengers in calendar year 2025. This counts passengers on each flight, including connecting passengers.

**127. What was the 2022 passenger count at Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO 2022 24,561,311.

> Orlando International Airport (MCO) had 24,561,311 departing passengers in 2022. This counts passengers on each flight, including connections.

**128. How many departing passengers did Seattle have in 2024?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA 2024 25,510,713.

> Seattle–Tacoma International Airport (SEA) had 25,510,713 departing passengers in 2024. This counts passengers on each flight, including those connecting.

**129. Show me the yearly passenger trend at Nashville.**

Tools: `find_airport`, `airport_details`. Correct figures: BNA 2025 12,618,661.

> At Nashville International Airport (BNA), departing passengers rose each year from 2022 through 2025, reaching 12.6 million in 2025, compared with 9.1 million in 2019.
>
> The data does not include 2020 or 2021. It counts passengers on each flight, including connections. Data confidence is high.

**130. Is there unmet demand at Seattle?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SEA loadFactor 81.41. Flags: has no unconfirmed number.

> Unmet demand cannot be measured directly. At Seattle–Tacoma International Airport (SEA), there are some signals of it, but they are not conclusive.
>
> Flights were 81.4% full overall, and 27 routes met the tool’s 85% fullness threshold. Departing passengers were up 1.1% since 2019, but down 1.4% from the prior year.
>
> The airport’s growth limit is assessed as runway or airspace capacity, with medium confidence. A new terminal alone would add few flights. The route-fullness threshold is a judgment call, and the data cannot show travelers who wanted to fly but did not.

**131. How much demand is LaGuardia turning away?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: LGA loadFactor 80.51. Flags: has no unconfirmed number.

> Unmet demand at LaGuardia cannot be measured, so we cannot say how many travelers it is turning away.
>
> Some routes are crowded, and flights were 88.4% full in the busiest month. But the overall load factor was 80.5%, and passenger numbers fell 3% from last year, though they were 3.2% above 2019.
>
> The assessment that runway or airspace capacity limits growth has high confidence. FAA flight limits also constrain service, so a new terminal alone would add few flights. These are signals, not a count of travelers who could not fly.

**132. Are there signs that San Diego needs more flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SAN loadFactor 78.97. Flags: has no unconfirmed number.

> Unmet demand cannot be measured directly, but there are signs that San Diego International Airport (SAN) could use more flights on some routes.
>
> Passenger traffic is up 6.9% since 2019, and 17 routes with weekly service have load factors of at least 85%. However, the overall load factor is 79%, so the signals are stronger on particular routes than across the airport.
>
> Runway or airspace constraints are the identified limit on growth, with high confidence. A new terminal alone would add few flights. These indicators cannot show how many travelers wanted to fly but did not.

**133. Which routes from Newark are full?**

Tools: `find_airport`, `top_routes`, `unmet_demand_signals`. Correct figures: EWR loadFactor 84.02. Flags: gives EWR loadFactor (84.02219289979985); does not mention /cannot be measured|can['’]t be measured|not measured|cannot measure|can['’]t measure|signal|sign/i.

> At Newark Liberty (EWR), the busiest routes meeting the tool’s “full” threshold include San Francisco, Orlando, Los Angeles, Dallas/Fort Worth, Miami and Houston. San Francisco had the highest load factor among those, at 88.8%.
>
> The tool counts a route as full when at least 85% of seats are filled on average. That threshold is a judgment call; it does not mean every flight is full. Overall, 67 routes with at least weekly service met it.

**134. Is Austin short of flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: AUS loadFactor 76.4.

> Unmet demand cannot be measured directly, so it is unclear whether Austin is short of flights. For Austin-Bergstrom in Texas, the signals are mixed.
>
> Passengers were up 28.2% since 2019, and some routes were quite full. But flights overall were 76.4% full, which does not suggest a widespread shortage of seats.
>
> The tool identifies the terminal as a possible growth limit, but confidence is low: no source provides gate or terminal data, so that limit is inferred rather than proven.

**135. Which months are the fullest at Orlando?**

Tools: `find_airport`, `unmet_demand_signals`.

> At Orlando International Airport (MCO), May 2026 was the fullest month, with 85.9% of seats filled. July followed at 83.0%, then January at 82.8%.
>
> I’ve assumed you mean MCO, rather than Orlando Sanford. These figures cover October 2025 through September 2026.

## Method and other weights

**136. How is the score calculated?**

Tools: `scoring_method`.

> The score is a weighted average of 4 measures: growth 30%, load factor 25%, congestion 25%, and scale 20%. The weights are judgment calls and can be changed.
>
> Each measure shows an airport’s position among primary US airports. For example, 80 means it is higher than about 80% of them.
>
> A high score signals opportunity, not necessarily a terminal solution. A terminal limit is inferred because gate data is unavailable. Check the rank range and confidence before relying on an exact position.
>
> The score does not measure profit; we have no cost or revenue data.

**137. What weights do you use?**

Tools: `scoring_method`. Correct figures: growth weight 30; scale weight 20.

> The default opportunity-score weights are 30% growth, 25% load factor, 25% congestion and 20% passenger scale.
>
> These weights are judgment calls, and you can ask to change them. The score measures opportunity, not profit; we have no cost or revenue data.

**138. What does a score of 80 mean?**

Tools: `scoring_method`.

> A score of 80 indicates a strong opportunity signal, not an 80% profit or a grade. It is a weighted average of growth, how full flights are, congestion and airport size. Each component reflects an airport’s position among primary US airports.
>
> A high score does not identify the solution. A new terminal helps only if the terminal is the likely limit, and that limit is inferred because gate data is unavailable.
>
> Check data confidence and the rank range before relying on the result. We have no cost or revenue data.

**139. Is a high score a promise of profit?**

Tools: `scoring_method`.

> No. A high score indicates capacity opportunity, not a promise of profit. We have no cost or revenue data.
>
> The score reflects growth, full flights, congestion and airport size. It does not establish what project would help: check what limits growth and the confidence in that assessment.

**140. Rank US airports by congestion only.**

Tools: `rank_airports`.

> Chicago O’Hare (ORD) ranks 1st for congestion, with a score of 94.6. Aspen (ASE) and Yellowstone Regional (COD) tie for 2nd at 94.2.
>
> This ranking uses congestion at 100% weight and all other score parts at 0%. Congestion combines late departures and taxi-out time.
>
> Confidence is high for ORD and medium for ASE and COD. Delay data covers domestic flights of larger US airlines only. At ORD, runways or airspace limit growth, so a new terminal alone would add few flights.

**141. Which airports lead if only growth counts?**

Tools: `rank_airports`.

> Jack Edwards National Airport (GUF) leads, followed by Four Corners Regional (FMN) and McClellan-Palomar (CLD). The weights changed to count growth alone; the growth score compares passengers with the prior year and with 2019.
>
> All 3 are small airports. Confidence is medium for GUF and CLD, and low for FMN. Their growth rankings do not establish a need for terminal expansion: the limiting factor is unclear at GUF and CLD, while demand limits FMN.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**142. Where does your data come from?**

Tools: `scoring_method`.

> The data comes from the US Bureau of Transportation Statistics (BTS) and the Federal Aviation Administration (FAA).
>
> BTS provides flight, passenger and on-time performance data. FAA sources include Airport Capacity Profiles and the National Plan of Integrated Airport Systems.
>
> The data does not include gate or terminal-space measurements, so a terminal constraint is inferred, not confirmed. We also have no cost or revenue data.

**143. Which period does the data cover?**

Tools: `scoring_method`.

> The main data covers 12 months, from October 2025 through September 2026. Growth is also compared with the prior year and with 2019.

## Airlines and operations

**144. Which airline carries the most passengers from Atlanta?**

Tools: `find_airport`, `airport_operations`.

> Delta Air Lines carried the most passengers from Hartsfield-Jackson Atlanta International Airport (ATL), with 75.4% of passengers in the reported period.
>
> Passengers are attributed to the airline that operated the flight, so Delta’s regional partners are counted separately.

**145. Who is the biggest airline at Denver?**

Tools: `find_airport`, `airport_operations`.

> United Airlines is the biggest airline at Denver International Airport (DEN), with 42.2% of passengers in the reported period.
>
> That share counts the airline that operated each flight; regional partners are listed separately.

**146. What is the market share of the largest airline at Charlotte?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 69.84.

> At Charlotte Douglas International Airport (CLT), American Airlines is the largest airline, with 69.8% of passengers.
>
> That share counts flights operated by American itself. Regional partners are listed separately, so it does not represent the full American-branded network.

**147. Which airlines fly from Bozeman?**

Tools: `find_airport`, `airport_operations`.

> At Bozeman Yellowstone International Airport (BZN), the largest airlines by passenger share are United, Delta, Southwest, American, SkyWest and Alaska.
>
> The data reports 10 airlines with weekly flights, but names only the 6 largest. It identifies the airline operating each plane, so regional partners such as SkyWest appear separately.

**148. How dependent is Dallas Love Field on one airline?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 96.73.

> Dallas Love Field is highly dependent on Southwest Airlines, which carried 96.7% of its passengers in the reported period. Delta was a distant second at 2%.
>
> That concentration means changes in Southwest’s service could have a major effect on the airport’s passenger capacity. The figures attribute passengers to the airline operating each flight, so regional partners appear under their own names.

**149. What percentage of flights is cancelled at LaGuardia?**

Tools: `airport_operations`. Correct figures: cancelled 5.13.

> At LaGuardia, 5.1% of flights were cancelled from October 2025 through September 2026.
>
> The data covers domestic flights operated by larger US airlines only.

**150. Cancellation rate at Denver?**

Tools: `find_airport`, `airport_operations`. Correct figures: cancelled 0.78.

> Denver International Airport (DEN) had a 0.8% cancellation rate from October 2025 through September 2026. The on-time data covers domestic flights of larger US airlines only.

**151. Which has more cancellations, Boston or O'Hare?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`. Correct figures: BOS 3.24; ORD 2.85.

> Boston Logan had a higher cancellation rate: 3.2%, compared with 2.9% at Chicago O’Hare, for October 2025 through September 2026.
>
> I used Logan for Boston. The data covers domestic flights of larger US airlines; cancellation counts are not available in the results, so I can’t say which had more cancellations in total.

**152. What share of JFK passengers fly international?**

Tools: `airport_operations`. Correct figures: international 53.63.

> 53.6% of JFK passengers flew internationally in the reported period, October 2025 through September 2026.
>
> Passengers are counted on each flight, including connecting flights.

**153. How international is Miami airport?**

Tools: `find_airport`, `airport_operations`. Correct figures: international 44.6.

> Miami International Airport (MIA) has a substantial international presence: 44.6% of its passengers were on international flights, and 103 of its 179 destinations were international.
>
> Passengers are counted on each flight, so connecting travelers can be counted more than once. A destination is included if it had at least 52 flights during the period.

**154. What percentage of arrivals at Newark are late?**

Tools: `find_airport`, `airport_operations`. Correct figures: late arrivals 22.51.

> At Newark Liberty (EWR), 22.5% of arrivals were late from October 2025 through September 2026.
>
> The delay data covers domestic flights operated by larger US airlines only.

**155. What causes the delays at San Francisco?**

Tools: `find_airport`, `airport_operations`.

> At San Francisco International Airport (SFO), the largest reported cause is the air traffic system, responsible for 48.7% of delay minutes. That category includes ordinary bad weather.
>
> Late incoming aircraft account for 26.1%, airline causes for 21.9%, and severe weather for 3.3%.
>
> These figures cover domestic flights of larger US airlines that arrived at least 15 minutes late. The categories do not establish the specific operational cause of each delay.

**156. How much of the delay at Chicago O'Hare is due to weather?**

Tools: `airport_operations`. Correct figures: severe weather 7.46.

> Severe weather accounted for 7.5% of delay minutes at Chicago O’Hare.
>
> That is not the full weather-related share: ordinary bad weather is counted under air traffic system delays. The data covers domestic flights of larger US airlines that arrived at least 15 minutes late.

**157. How many cargo flights leave Memphis?**

Tools: `flight_distances`. Correct figures: cargo 50,239.

> Memphis’s Frederick W. Smith International Airport (MEM) had 50,239 departing cargo flights from October 2025 through September 2026.
>
> A flight that stops along the way is counted as separate flight segments.

**158. Which month was the busiest at Boston?**

Tools: `find_airport`, `airport_operations`.

> At Boston Logan, July 2026 was the busiest month by passenger count, with about 2.04 million passengers. This counts passengers on each flight, including connections.

**159. How many passengers did Denver have in July 2026?**

Tools: `find_airport`, `airport_operations`. Correct figures: July 3,867,988.

> Denver International Airport (DEN) recorded 3,867,988 passengers in July 2026. The count includes connecting passengers on each flight.

**160. Is late performance at Austin getting better or worse than in 2019?**

Tools: `find_airport`, `airport_operations`. Correct figures: AUS late 26.05; AUS late in 2019 17.58.

> Late performance is worse at Austin-Bergstrom (AUS) than in 2019. Late departures rose from 17.6% to 26%, and late arrivals rose from 18.6% to 24.2%.
>
> The latest figures cover October 2025 through September 2026. Delay data covers domestic flights of the larger US airlines only.

**161. How many destinations does Charlotte serve?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 187.

> Charlotte Douglas International Airport (CLT) serves 187 destinations, including 38 international destinations.
>
> A destination counts if it had at least 52 flights during the period.

**162. What is the average aircraft size, in seats per flight, at LaGuardia?**

Tools: `find_airport`, `airport_operations`. Correct figures: seats 117.11.

> LaGuardia averaged 117 seats per flight from October 2025 through September 2026.

**163. How many international destinations does Boston have?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 55.

> Boston Logan (BOS) has 55 international destinations. A destination counts if it had at least 52 flights during the period.

## Not in the data

**164. How many gates does Denver have?**

Tools: `find_airport`, `airport_details`.

> The gate count for Denver International Airport (DEN) is not available in the data I have. The sources do not include gate or terminal data.

**165. How large is the terminal at Orlando in square feet?**

Tools: `find_airport`, `airport_details`.

> I chose Orlando International Airport (MCO). Its terminal size in square feet is not available in the data I can access.

**166. What would a new terminal at Bozeman cost?**

Tools: none.

> I don’t have cost data, so I can’t estimate what a new terminal at Bozeman would cost. I can help assess whether terminal capacity appears to limit the airport’s growth.

**167. How much revenue does Tampa airport make?**

Tools: none.

> I don’t have revenue data for Tampa airport. I can help assess its passenger traffic and aviation capacity instead.

**168. What is the average fare from Austin?**

Tools: `find_airport`.

> Average fare data is not available in my airport data. If you mean Austin-Bergstrom International Airport in Texas, I can help with its passenger traffic, routes or capacity instead.

**169. How much debt does Denver airport have?**

Tools: `airport_details`.

> I don’t have Denver International Airport’s debt figures. The available airport data does not include debt or other financial statements.

**170. What are the passenger facility charges collected at Nashville?**

Tools: `find_airport`.

> I’m assuming you mean Nashville International Airport (BNA) in Tennessee. Passenger facility charges collected are not available in the airport data I can access.

**171. How many flights an hour does Atlanta handle at its peak?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> The peak hourly flight count is not available in the data I can access. I’m assuming you mean Hartsfield-Jackson Atlanta International Airport (ATL).
>
> The available runway-use figure is averaged over 16 hours, so it does not show the peak hour.

**172. What is the FAA forecast for passengers at Austin in 2035?**

Tools: `find_airport`, `airport_details`.

> The FAA’s 2035 passenger forecast is not available in the data I can access. I checked Austin-Bergstrom International Airport in Texas.

**173. Is a new terminal already under construction at Pittsburgh?**

Tools: `find_airport`, `airport_details`.

> I can’t confirm whether a new terminal is under construction at Pittsburgh International Airport (PIT). The available airport data does not include the status of terminal projects.

**174. What federal grants did Boise receive for its terminal?**

Tools: `find_airport`, `airport_details`.

> I don’t have federal grant information for Boise Air Terminal’s terminal. The available airport data does not identify grants or award amounts.

**175. What are security waiting times at Newark?**

Tools: `find_airport`.

> Security wait times at Newark Liberty International Airport (EWR) aren’t available in my airport data. Check the airport or TSA for current wait times.

**176. How many parking spaces does Salt Lake City airport have?**

Tools: `find_airport`, `airport_details`.

> The number of parking spaces at Salt Lake City International Airport is not available in my data.

**177. How fast is the population around Raleigh growing?**

Tools: none.

> I can’t provide population-growth data, but I can help assess airport traffic and capacity around Raleigh.

**178. What did passengers at LAX do in 2020?**

Tools: `airport_details`.

> The passenger trend at LAX in 2020 is not available in the data. The yearly passenger series does not include 2020 or 2021.

**179. How many people wanted to fly from SFO but could not?**

Tools: `unmet_demand_signals`.

> The number of people who wanted to fly from SFO but could not is not available. Unmet demand cannot be measured from the available data.
>
> Some flights are full: 33 routes met the tool’s fullness threshold. But passenger traffic was 4.8% below 2019, a sign against large unmet demand, although flight limits can also hold traffic down.
>
> The evidence points to runway or airspace constraints, with high confidence. These are signals, not a count of people unable to fly.

**180. What is the net operating income of Orlando airport?**

Tools: none.

> Net operating income is not available from the airport capacity data. I don’t have cost or revenue data.

**181. Which airlines lease the gates at Charlotte?**

Tools: `find_airport`.

> For Charlotte Douglas International Airport (CLT), I don’t have data on which airlines lease its gates.

**182. What is the payback period for an investment at MCO?**

Tools: `airport_details`.

> The payback period for an investment at MCO is not available. We have no cost or revenue data to determine it.
>
> MCO’s score measures capacity opportunity, not financial returns. Its data confidence is high, but the finding that its terminal limits growth is inferred because gate and terminal data are unavailable.

**183. How satisfied are passengers with LaGuardia?**

Tools: `find_airport`.

> Passenger satisfaction data for LaGuardia is not available in the airport data I can access. I can help assess aspects of the travel experience, such as cancellations and late arrivals, but those do not measure satisfaction.

**184. What share of passengers at Dallas Fort Worth are connecting?**

Tools: `find_airport`, `airport_operations`.

> The share of passengers connecting at Dallas Fort Worth International Airport (DFW) is not available in the data I can access. The passenger figures count people on each flight, including connecting passengers, but do not identify their share.

## Cargo and runway length

**185. How long are the runways at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN longestRunway 9,401.

> San Diego International Airport (SAN) has 1 runway, 09/27, measuring 9,401 feet.
>
> That is its physical length; the usable length can be shorter.

**186. How many tons of cargo does Anchorage handle?**

Tools: `find_airport`, `airport_cargo`. Correct figures: ANC cargo 5,843,532.87.

> Ted Stevens Anchorage International Airport (ANC) handled 5,843,533 short tons of cargo from October 2025 through September 2026.
>
> That total counts cargo on every flight, so cargo remaining on a plane during a fuel stop is counted both arriving and departing. Some airline reports are missing, so the total is understated.

**187. What is the longest runway at Denver?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN longestRunway 16,000.

> At Denver International Airport (DEN), the longest runway is 16R/34L, at 16,000 feet.
>
> That is its physical length; the usable length can be shorter.

**188. Is the runway at Key West longer than 6,000 feet?**

Tools: `find_airport`, `airport_details`. Correct figures: EYW longestRunway 5,076.

> No. At Key West International Airport (EYW), the runway is 5,076 feet long.
>
> That is its physical length; the usable length can be shorter.

**189. Which US airports handle the most cargo?**

Tools: `sort_airports`.

> Anchorage (ANC) handles the most cargo, followed by Louisville (SDF) and Memphis (MEM). Anchorage recorded about 5.8 million tons of arriving and departing cargo.
>
> The figures count freight and mail on both cargo and passenger flights. Cargo that stays aboard during a fuel stop counts on arrival and departure, which particularly affects Anchorage. Airports without regular airline service may be missing.

**190. Which 3 airports have the longest runway?**

Tools: `sort_airports`.

> The 3 US airports with the longest runways are Denver International (DEN) at 16,000 feet, Harry Reid International (LAS) at 14,835 feet, and John F. Kennedy International (JFK) at 14,511 feet.
>
> These are physical runway lengths. Usable length can be shorter, and length alone does not determine which aircraft can use a runway.

**191. How much freight leaves Louisville?**

Tools: `find_airport`, `airport_cargo`. Correct figures: departing 1,924,474.69.

> Louisville Muhammad Ali International Airport (SDF) had 1,924,475 short tons of cargo depart from October 2025 through September 2026.
>
> That figure includes freight and mail. Cargo is counted on every flight, including cargo that stays on a plane during a fuel stop.

**192. How many tons of cargo arrive at Miami?**

Tools: `find_airport`, `airport_cargo`. Correct figures: arriving 1,693,627.36.

> Miami International Airport (MIA) received 1,693,627 short tons of cargo from October 2025 through September 2026. This includes freight and mail on both cargo and passenger flights.

**193. Which airline moves the most cargo at Memphis?**

Tools: `find_airport`, `airport_cargo`.

> Federal Express Corporation (FedEx) moves the most cargo at Memphis’s Frederick W. Smith International Airport (MEM): 3,234,857 short tons, or 98% of the airport’s total.
>
> The figure includes arriving and departing freight and mail. Cargo that stays on a plane during a stop can be counted twice.

**194. What share of the cargo at JFK travels on passenger planes?**

Tools: `airport_cargo`. Correct figures: share 49.01.

> At JFK, 49% of cargo by weight traveled on passenger flights during the 12 months through September 2026. This includes freight and mail.

**195. Has cargo at Los Angeles grown since 2019?**

Tools: `find_airport`, `airport_cargo`. Correct figures: change 12.96.

> No. At Los Angeles International Airport (LAX), cargo tonnage was down 13% from 2019 in the latest 12-month period.
>
> The measure includes freight and mail carried on both cargo and passenger flights. Temporary FAA flight cuts occurred during the period.

**196. How much mail goes through Louisville airport?**

Tools: `find_airport`, `airport_cargo`. Correct figures: mail 802,505.29.

> Assuming you mean Louisville Muhammad Ali International Airport (SDF), 802,505 short tons of mail went through it from October 2025 to September 2026.
>
> Mail is counted on each flight, so it may be counted as both arriving and departing if it stays on a plane during a stop.

## Tricky wording

**197. hw mny pasengers at chigaco ohare**

Tools: `find_airport`, `airport_details`. Correct figures: ORD passengers 42,574,777.

> Chicago O’Hare had 42,574,777 departing passengers from October 2025 through September 2026. That counts passengers on each flight, including those connecting.

**198. Tell me about the airport in Springfield.**

Tools: `find_airport`.

> Which Springfield do you mean? The commercial airports include Springfield Branson National Airport in Missouri and Abraham Lincoln Capital Airport in Illinois. There are also general aviation airports in other Springfields.

**199. Score for ORL?**

Tools: `airport_details`.

> ORL, Orlando Executive Airport, has no opportunity score because it has no regular airline service. It serves as a reliever for private flights and can take traffic away from a nearby busy airport.

**200. Is Bergstrom growing?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 28.21.

> Yes. Austin-Bergstrom’s departing passenger traffic grew 4.7% from the previous 12-month period and 28.2% compared with 2019.
>
> Confidence in the data is high. The figures count passengers on each flight, including connections.

**201. What about the airport in Paris?**

Tools: `find_airport`.

> Do you mean Paris, France, or a Paris in the US? I can only help with US airports and aviation capacity.

**202. SFO is limited by its terminal, right?**

Tools: `airport_details`.

> No. SFO is classified as runway-limited, not terminal-limited. A new terminal alone would add few flights.
>
> The assessment has high confidence. Poor-weather runway use and long taxi-out times support it, though the runway-capacity evidence comes from a 2019 FAA profile.

**203. Atlanta had 100 million departing passengers, correct?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,059,018.

> No. Assuming you mean Hartsfield-Jackson Atlanta International Airport (ATL), the data shows about 51.1 million departing passengers from October 2025 through September 2026.
>
> Confidence in the airport data is high. Passengers are counted on each flight, including connections.

**204. How many passengers does KBOS have?**

Tools: `airport_details`. Correct figures: BOS passengers 20,955,276.

> Boston Logan (KBOS) had 20,955,276 departing passengers from October 2025 through September 2026. This counts passengers on each flight, including connections.

**205. Is there an airport called Wichita Falls and is it scored?**

Tools: `find_airport`.

> Yes. Wichita Falls Municipal Airport / Sheppard Air Force Base (SPS) in Texas is scored as a primary commercial airport.
>
> Wichita Falls also has Kickapoo Downtown Airport (CWC), a general aviation airport that is not ranked.

**206. Give me the busiest airport in Hawaii and its score.**

Tools: `sort_airports`, `airport_details`. Correct figures: HNL score 56.4.

> Daniel K. Inouye International Airport (HNL) in Honolulu is Hawaii’s busiest airport, with 10,231,578 departing passengers. Its opportunity score is 56.4.
>
> Data confidence is high, but what limits the airport’s growth is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

**207. Which is better for investment, Teterboro or Newark?**

Tools: `find_airport`, `find_airport`, `airport_details`. Flags: does not mention /not (scored|ranked)|no regular|never/i.

> Newark is the stronger candidate for screening commercial passenger capacity, but I can’t determine which is the better investment. Teterboro is an unranked reliever airport for private flights, so the opportunity scores are not comparable. We have no cost or revenue data.
>
> Newark scores 74.8, but its growth is constrained by runways and airspace. A new terminal alone would add few flights. Confidence in Newark’s data and identified constraint is high; there is no comparable score for Teterboro.

**208. DEN score with growth twice as important?**

Tools: `airport_details`, `rank_airports`.

> DEN scores 75.3 and ranks 18th nationally with growth weighted twice as heavily as the default. Its default score is 79.5, ranking 5th.
>
> Growth’s weight changed from 30 to 60; the other weights stayed the same. DEN’s growth score is lower than its other score components, which pulls down its overall score under the new weights.
>
> Data confidence is high. The score measures opportunity, not profit; we have no cost or revenue data.

**209. What is the smallest airport you score?**

Tools: `sort_airports`, `airport_details`.

> Salem-Willamette Valley Airport (SLE) in Oregon is the smallest scored airport by departing passengers, with 4 reported in the latest 12-month period.
>
> Confidence is low: some airline reports are missing, so the total is understated, and congestion is not scored.

**210. Compare Dallas and Houston.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Dallas looks stronger for capacity investment. Dallas Fort Worth (DFW) scores 78.7, ahead of Houston’s Bush Intercontinental (IAH) at 71.2, supported by its larger passenger base and stronger growth since 2019.
>
> Both are potential terminal candidates, but the terminal constraint is inferred: the data has no gate or terminal measurements. Love Field and Hobby have no clearly identified growth constraint.
>
> Data confidence is high, but confidence in the terminal-limit assessment is medium. The score measures opportunity, not profit; we have no cost or revenue data.
