# Survey of 210 questions: gpt-6.1-terra

Written by `npm run survey` on 2026-12-26. The answers are the model's own words. "Correct figures" were worked out from the raw data without the agent's tools. A flag means that a pattern did not match, so a person should read the answer.

209 of 210 answers have no flag.

## Single facts

**1. How many passengers departed from Atlanta in the last 12 months of data?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,040,858.

> At Hartsfield-Jackson Atlanta International Airport (ATL), 51,040,858 passengers departed from September 2025 through August 2026.
>
> Passengers are counted on each flight, including connections. The data confidence is high.

**2. How busy is Denver International, in departing passengers?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN passengers 40,219,855.

> Denver International had 40,219,855 departing passengers from September 2025 through August 2026. Data confidence is high.
>
> Passengers are counted on each flight, including connecting passengers.

**3. What was passenger traffic at Boise?**

Tools: `find_airport`, `airport_details`. Correct figures: BOI passengers 2,608,770.

> Boise Airport (BOI) had 2,608,770 departing passengers from September 2025 through August 2026, up 1.3% from the prior 12 months. This counts departing passengers, not total arrivals and departures.

**4. How many people flew out of Nashville?**

Tools: `find_airport`, `airport_details`. Correct figures: BNA passengers 13,206,097.

> At Nashville International Airport (BNA), 13,206,097 passengers flew out from September 2025 through August 2026. The count includes connecting passengers.

**5. Departing passengers at Honolulu?**

Tools: `find_airport`, `airport_details`. Correct figures: HNL passengers 10,266,888.

> Honolulu’s Daniel K. Inouye International Airport (HNL) had 10,266,888 departing passengers from September 2025 through August 2026. This counts connecting passengers on each flight.

**6. How big is Bozeman airport?**

Tools: `find_airport`, `airport_details`. Correct figures: BZN passengers 1,498,077.

> Bozeman Yellowstone International Airport (BZN) had about 1.5 million departing passengers in the 12 months through August 2026. It has 4 runways; the longest is 8,994 feet.
>
> The passenger data has high confidence. The runway length is its physical length, which may be longer than the usable length.

**7. What is the load factor at JFK?**

Tools: `airport_details`. Correct figures: JFK loadFactor 81.89.

> JFK’s load factor was 81.9% for September 2025 through August 2026. This means 81.9% of available seats were filled.

**8. How full are flights leaving Las Vegas?**

Tools: `find_airport`, `airport_details`. Correct figures: LAS loadFactor 78.76.

> Flights leaving Harry Reid International Airport (LAS) in Las Vegas were 78.8% full on average. Data confidence is high.

**9. What share of seats is filled at Newark?**

Tools: `find_airport`, `airport_details`. Correct figures: EWR loadFactor 83.97.

> At Newark Liberty International Airport (EWR), 84% of seats were filled during the 12 months from September 2025 through August 2026. Data confidence is high.

**10. How full are planes departing from Spokane?**

Tools: `find_airport`, `airport_details`. Correct figures: GEG loadFactor 78.31.

> At Spokane International Airport (GEG), departing flights were 78.3% full over the latest 12-month period. Confidence in the data is high.

**11. Load factor for Tampa please**

Tools: `find_airport`, `airport_details`. Correct figures: TPA loadFactor 79.71.

> Tampa International Airport (TPA) had a load factor of 79.7% for September 2025 through August 2026. That means flights were 79.7% full on average. Data confidence is high.

**12. How full are the flights out of Fairbanks?**

Tools: `find_airport`, `airport_details`. Correct figures: FAI loadFactor 70.6.

> Flights departing Fairbanks International Airport (FAI) were 70.6% full on average.
>
> Overall data confidence is medium; on-time data covers less than half of passenger flights.

**13. How much did Austin grow since 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> Austin-Bergstrom’s departing passenger traffic grew 27.6% compared with 2019. This compares the latest 12-month period with calendar year 2019.

**14. Is Sarasota above its 2019 passenger level, and by how much?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SRQ since2019 132.53.

> Yes. Sarasota Bradenton International Airport’s passenger level was 132.5% above its calendar-year 2019 level in the 12 months from September 2025 through August 2026.

**15. Has San Francisco recovered to its 2019 passenger numbers?**

Tools: `find_airport`, `airport_details`. Correct figures: SFO since2019 4.95.

> No. At San Francisco International Airport (SFO), departing passengers were 4.9% below the 2019 level in the latest 12-month period.
>
> The comparison counts departing passengers, including connecting passengers. Data confidence is high.

**16. How far below 2019 is Los Angeles?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: LAX since2019 17.16.

> At Los Angeles International Airport (LAX), passengers were 17.2% below 2019 levels in the 12 months from September 2025 to August 2026.
>
> That compares a recent 12-month period with calendar year 2019.

**17. Change in passengers at Portland, Oregon compared with 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: PDX since2019 5.31.

> At Portland International Airport (PDX), departing passengers were down 5.3% compared with 2019.
>
> That compares September 2025–August 2026 with calendar year 2019. Data confidence is high.

**18. How did traffic at Raleigh-Durham change in the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: RDU growth 2.19.

> Departing passenger traffic at Raleigh-Durham rose 2.2% in the latest 12-month period, compared with the prior 12 months. The airport recorded about 7.86 million departing passengers.
>
> The data confidence is high. Passenger counts include people connecting between flights.

**19. What was last year's passenger growth at Salt Lake City?**

Tools: `find_airport`, `airport_details`. Correct figures: SLC growth 0.31.

> At Salt Lake City International Airport (SLC), departing passenger traffic grew 0.3% in September 2025–August 2026 compared with the preceding 12 months. The data confidence is high.

**20. Did Charlotte grow or shrink over the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: CLT growth 8.86.

> Charlotte Douglas (CLT) shrank: departing passengers fell 8.9% in the 12 months through August 2026, compared with the prior 12 months.
>
> Confidence in the data is high. Passenger counts include connecting travelers.

**21. How much did passenger traffic change at Miami in the past year?**

Tools: `find_airport`, `airport_details`. Correct figures: MIA growth 0.75.

> At Miami International Airport (MIA), departing passenger traffic fell 0.8% in the 12 months through August 2026 compared with the previous 12 months. Data confidence is high.

**22. Year over year growth at Knoxville?**

Tools: `find_airport`, `airport_details`. Correct figures: TYS growth 5.42.

> At Knoxville’s McGhee Tyson Airport (TYS), departing passengers grew 5.4% year over year, comparing September 2025–August 2026 with the preceding 12 months.
>
> Data confidence is high. The count includes passengers connecting between flights.

**23. What percentage of departures from Chicago O'Hare are late?**

Tools: `airport_details`. Correct figures: ORD late 27.04.

> At Chicago O’Hare, 27% of departures were at least 15 minutes late in the 12 months through August 2026.
>
> The delay data covers domestic flights operated by larger US airlines only. Data confidence is high.

**24. How often do flights leave Dallas Love Field late?**

Tools: `find_airport`, `airport_details`. Correct figures: DAL late 32.28.

> At Dallas Love Field, 32.3% of departures were at least 15 minutes late from September 2025 through August 2026.
>
> The data covers domestic flights operated by larger US airlines, not every flight. Data confidence is high.

**25. Late departure rate at Seattle?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA late 21.43.

> At Seattle–Tacoma International Airport (SEA), 21.4% of departures were at least 15 minutes late in the 12 months through August 2026.
>
> The delay data covers domestic flights of larger US airlines only.

**26. What share of flights leaves Philadelphia at least 15 minutes late?**

Tools: `find_airport`, `airport_details`. Correct figures: PHL late 24.21.

> At Philadelphia International Airport (PHL), 24.2% of departures were at least 15 minutes late in the 12 months from September 2025 through August 2026.
>
> The delay data covers domestic flights operated by larger US airlines only.

**27. How punctual are departures at Minneapolis?**

Tools: `find_airport`, `airport_details`. Correct figures: MSP late 19.26.

> At Minneapolis–Saint Paul International (MSP), 19.3% of departures were at least 15 minutes late during the measured 12-month period.
>
> Data confidence is high. The delay data covers domestic flights operated by larger US airlines only.

**28. What is the average taxi-out time at LaGuardia?**

Tools: `airport_details`. Correct figures: LGA taxi 26.41.

> LaGuardia’s average taxi-out time was 26.4 minutes from September 2025 through August 2026. The delay data covers domestic flights operated by larger US airlines.

**29. How long do planes taxi before takeoff at JFK?**

Tools: `airport_details`. Correct figures: JFK taxi 28.34.

> At JFK, planes spent an average of 28.3 minutes taxiing before takeoff.
>
> Confidence is medium: the on-time data covers less than half of passenger flights and only domestic flights operated by larger US airlines.

**30. Average taxi time before departure in Phoenix?**

Tools: `find_airport`, `airport_details`. Correct figures: PHX taxi 16.55.

> At Phoenix Sky Harbor (PHX), the average taxi-out time was 16.5 minutes from September 2025 through August 2026.
>
> The data covers domestic flights operated by larger US airlines.

**31. Taxi-out time at Washington Dulles?**

Tools: `find_airport`, `airport_details`. Correct figures: IAD taxi 21.93.

> Washington Dulles (IAD) averaged 21.9 minutes of taxi-out time.
>
> Confidence is medium: the on-time data covers less than half of passenger flights and only domestic flights of larger US airlines.

**32. How many runways does Dallas Fort Worth have?**

Tools: `airport_details`. Correct figures: DFW runways 7.

> Dallas Fort Worth International Airport (DFW) has 7 runways.

**33. How many runways are there at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN runways 1.

> San Diego International Airport (SAN) has 1 runway: 09/27. It is 9,401 feet long.

**34. Number of runways at Detroit Metro?**

Tools: `find_airport`, `airport_details`. Correct figures: DTW runways 6.

> Detroit Metropolitan Wayne County Airport (DTW) has 6 runways.

**35. What is the opportunity score of Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO score 81.9; MCO rank 1.

> Orlando International Airport (MCO) has an opportunity score of 81.9 and ranks 1st nationally.
>
> Data confidence is high. The score reflects capacity opportunity, not profit; we have no cost or revenue data.

**36. Score and national rank for Tampa International**

Tools: `find_airport`, `airport_details`. Correct figures: TPA score 67.9; TPA rank 66.

> Tampa International Airport (TPA) scores 67.9 and ranks 66th nationally among 515 airports.
>
> Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**37. Where does Cleveland rank nationally?**

Tools: `find_airport`, `airport_details`. Correct figures: CLE rank 176.

> Cleveland Hopkins International Airport (CLE) ranks 176th out of 515 nationally for capacity investment opportunity, with a score of 54.9.
>
> Data confidence is high, but what limits growth is unclear, with low confidence in that assessment. The score measures opportunity, not profit; we have no cost or revenue data.

**38. What score does Asheville get?**

Tools: `find_airport`, `airport_details`. Correct figures: AVL score 75.4.

> Asheville Regional Airport (AVL) scores 75.4 out of 100 for capacity opportunity. Data confidence is high.
>
> Strong passenger growth and full flights contribute to its score. The score is a screening measure, not a measure of profit; we have no cost or revenue data.

**39. How does Kansas City score?**

Tools: `find_airport`, `airport_details`. Correct figures: MCI score 56.

> Kansas City International Airport (MCI) scores 56 out of 100 for capacity opportunity, ranking 164th among 515 airports.
>
> Its size supports the score, but passenger growth was nearly flat over the last year. The data does not identify a clear limit on growth, so it does not establish that a terminal expansion would add capacity.
>
> Data confidence is high, but confidence in the growth limit is low. The score is not a measure of profit; we have no cost or revenue data.

**40. Rank of Savannah in the US?**

Tools: `find_airport`, `airport_details`. Correct figures: SAV rank 114.

> Savannah/Hilton Head International Airport (SAV) ranks 114th among 515 US airports for capacity investment opportunity, with a score of 62.7.
>
> Data confidence is high. The likely terminal constraint has low confidence: it is inferred because gate and terminal data are unavailable. The score is not a measure of profit; we have no cost or revenue data.

**41. Give me the score for Juneau**

Tools: `find_airport`, `airport_details`. Correct figures: JNU score 29.8.

> Juneau International Airport (JNU) has an opportunity score of 29.8 out of 100.
>
> Demand appears to limit growth: flights were 60.1% full, so a new terminal would not address the identified constraint. Confidence is low because delay data covers less than half of passenger flights, and JNU is a small airport.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**42. Palm Beach airport, code PBI: what is its score?**

Tools: `airport_details`. Correct figures: DJT score 70.8.

> Palm Beach airport’s opportunity score is 70.8 out of 100, with high data confidence.
>
> The score reflects growth, how full flights are, congestion and airport size. It measures capacity opportunity, not profit; we have no cost or revenue data.

**43. How many passenger flights left Bangor?**

Tools: `find_airport`, `flight_distances`. Correct figures: BGR flights 6,435.

> Bangor International Airport had 6,435 departing passenger flights from September 2025 through August 2026. Flights with stops count as separate segments.

**44. How many flights departed from Burlington, Vermont?**

Tools: `find_airport`, `flight_distances`. Correct figures: BTV flights 9,849.

> Burlington’s Patrick Leahy International Airport (BTV) had 10,102 departing flights from September 2025 through August 2026: 9,849 passenger flights and 253 cargo flights.

## Rankings

**45. Which 5 US airports have the highest opportunity score?**

Tools: `rank_airports`.

> The top 5 are Orlando (MCO), Chicago O’Hare (ORD), Miami (MIA), San Diego (SAN), and Appleton (ATW), in that order.
>
> Orlando and Appleton are likely terminal-limited, but that is inferred: no source has gate data. Appleton is small, and confidence in its growth limit is low. Runways or airspace limit the other 3, so a terminal alone would add few flights.
>
> Score data confidence is high for all 5. The scores measure opportunity, not profit; we have no cost or revenue data.

**46. Top 10 airports for capacity investment?**

Tools: `rank_airports`.

> Orlando International (MCO) ranks first for capacity opportunity, followed by O’Hare (ORD) and Miami (MIA). The card shows the top 10.
>
> MCO is a terminal candidate, while ORD, MIA and San Diego are limited by runways or airspace; a terminal alone would add few flights there. Terminal limits are inferred because gate data is unavailable.
>
> Data confidence is high except for Bangor, where it is medium. Appleton and Bangor are small airports, and their terminal-limit confidence is low. The score measures opportunity, not profit; we have no cost or revenue data.

**47. Best candidates in Texas?**

Tools: `rank_airports`.

> Dallas Fort Worth (DFW) is the strongest Texas candidate, followed by Houston Bush (IAH) and Austin (AUS). DFW combines large scale, full flights and congestion; Austin stands out more for growth.
>
> All 3 appear terminal-limited, but that is an inference: no source provides gate data. Data confidence is high for all 3; confidence in the terminal limit is medium for DFW and IAH, and low for AUS.
>
> This is an opportunity screening, not a profit assessment. We have no cost or revenue data.

**48. Rank the airports in Florida.**

Tools: `rank_airports`, `rank_airports`.

> Orlando International (MCO) ranks first among Florida airports for capacity opportunity, with a score of 81.9. Miami (MIA) is second, followed by Orlando Sanford (SFB).
>
> MCO’s strong scores for filled seats, congestion and scale make it a leading terminal candidate. Its data confidence is high, but confidence in the terminal limit is medium: the limit is inferred because gate data is unavailable. Miami is limited by runways or airspace, so a terminal alone would add few flights. Sanford’s growth limit is unclear.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**49. Which California airports score highest?**

Tools: `rank_airports`.

> San Diego International (SAN) scores highest in California at 79.7, followed by San Francisco International (SFO) at 77.2 and San Luis County Regional (SBP) at 67.
>
> SAN and SFO both have high data confidence, but runway or airspace constraints mean a new terminal alone would add few flights. SBP has medium data confidence, and its main growth limit is unclear.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**50. Rank New York state airports with more than 1 million departing passengers.**

Tools: `rank_airports`.

> Among New York airports with more than 1 million departing passengers, the opportunity ranking is: LGA, JFK, ROC, SYR, ALB, HPN and BUF.
>
> LGA and JFK rank highest, but runway or airspace constraints mean a new terminal alone would add few flights. ROC is the highest-ranked airport with a likely terminal limit, followed by SYR and ALB. Those terminal limits are low-confidence inferences; no source has gate data.
>
> Data confidence is medium for JFK and HPN and high for the others. The score measures opportunity, not profit; we have no cost or revenue data.

**51. Which airport ranks first in Colorado?**

Tools: `rank_airports`.

> Denver International Airport (DEN) ranks first in Colorado, with an opportunity score of 79. It ranks 6th nationally.
>
> Strong demand and congestion support its ranking. The score has high confidence, but the likely terminal or gate constraint has medium confidence: it is inferred because gate data is unavailable. The score is not a profit measure; we have no cost or revenue data.

**52. Best opportunities in the Carolinas?**

Tools: `rank_airports`.

> Asheville (AVL) is the top-ranked opportunity in the Carolinas, followed by Wilmington (ILM) and Greenville-Spartanburg (GSP). Asheville stands out for strong growth and full flights. Wilmington is a small airport, with fewer than 1 million departing passengers.
>
> The data suggests terminal capacity may limit growth at all 3, but that conclusion has low confidence: it is inferred, and there is no gate data. The underlying score data has high confidence.
>
> These are capacity opportunities, not profit estimates. We have no cost or revenue data.

**53. Rank Washington, Oregon and Idaho airports.**

Tools: `rank_airports`.

> Idaho Falls (IDA) ranks first for capacity opportunity, followed by Seattle (SEA), Portland (PDX), Tri-Cities (PSC), Boise (BOI), Southwest Oregon (OTH), Spokane (GEG) and Redmond (RDM). PDX and PSC have the same score.
>
> IDA’s growth and full flights drive its lead, but it is small. Its likely terminal limit is a low-confidence inference: no source provides gate data. Overall data confidence for IDA is medium.
>
> SEA is limited by runways or airspace, so a terminal alone would add few flights. PDX’s limiting factor is unclear. The score is not a profit estimate; we have no cost or revenue data.

**54. Which airports in Alaska score best?**

Tools: `rank_airports`.

> Anchorage (ANC) scores best in Alaska at 50.4, followed by Bethel (BET) and Kenai (ENA). Fairbanks (FAI) ranks fourth.
>
> Anchorage leads on the combined opportunity score, but its main growth limit is unclear. Bethel is limited by demand, so the data does not support adding capacity there now. Bethel and Kenai are small airports.
>
> Confidence is low for the top 3 and medium for Fairbanks. The score is a capacity-opportunity screen, not a measure of profit; we have no cost or revenue data.

**55. Top airports in the Midwest? Use IL, IN, MI, OH and WI.**

Tools: `rank_airports`.

> Chicago O’Hare ranks highest across the 5 states, but runways or airspace limit its growth, so a new terminal alone would add few flights.
>
> Appleton is the highest-ranked terminal opportunity, with strong growth and full flights, but it is small. Grand Rapids is a larger terminal candidate.
>
> Confidence in the score is high for all 3. Confidence in the terminal limits is low: they are inferred because no source has gate data. The score measures opportunity, not profit; we have no cost or revenue data.

**56. What are the 5 largest US airports by departing passengers?**

Tools: `sort_airports`.

> The 5 largest by departing passengers are Atlanta (ATL), Chicago O’Hare (ORD), Dallas Fort Worth (DFW), Denver (DEN) and Los Angeles (LAX), in that order.
>
> Passengers are counted on each flight, including connections.

**57. Which is the largest airport in Georgia?**

Tools: `sort_airports`.

> Hartsfield-Jackson Atlanta International Airport (ATL) is Georgia’s largest by departing passengers, with about 51 million in the 12-month period.
>
> That count includes connecting passengers. Temporary FAA flight cuts occurred during the period.

**58. Name the three biggest airports in Texas by passengers.**

Tools: `sort_airports`.

> By departing passengers, the 3 biggest Texas airports are Dallas Fort Worth International (DFW), George Bush Intercontinental (IAH), and Austin-Bergstrom International (AUS), in that order.
>
> Passengers are counted on each flight, including connections.

**59. Largest airport in Ohio?**

Tools: `sort_airports`.

> Cleveland Hopkins International Airport (CLE) is Ohio’s largest by departing passengers, with 4,861,324 in the latest 12-month period.
>
> The count includes passengers connecting between flights.

**60. Which airports with at least 10 million passengers rank highest?**

Tools: `rank_airports`.

> Orlando (MCO) ranks highest, followed by Chicago O’Hare (ORD), Miami (MIA) and San Diego (SAN), among airports with at least 10 million departing passengers.
>
> Orlando is the strongest terminal-expansion candidate: its likely limit is the terminal. That limit is inferred because gate data is unavailable; confidence in the limit is medium. The other 3 are limited by runways or airspace, so a new terminal alone would add few flights.
>
> Score-data confidence is high for all 4. The score measures opportunity, not profit; we have no cost or revenue data.

**61. Rank airports over 5 million passengers in the west: CA, NV, AZ, UT.**

Tools: `rank_airports`.

> San Diego ranks first for capacity opportunity among airports in CA, NV, AZ and UT with over 5 million departing passengers. The order is SAN, SFO, PHX, SNA, SLC, LAS, LAX and SMF.
>
> SAN and SFO are limited by runways or airspace, so a new terminal alone would add few flights. PHX is the highest-ranked terminal opportunity, but that limit is inferred: no gate data is available. SNA faces a regulatory limit; LAX is limited by demand.
>
> Score confidence is high. This ranking uses departing passengers, not total passengers. It measures opportunity, not profit; we have no cost or revenue data.

**62. Which New England airport has the best score?**

Tools: `rank_airports`.

> Bangor International Airport (BGR) has the highest opportunity score in New England, at 77.8. It ranks 9th nationally.
>
> Strong growth and full flights contribute to its score. The terminal is the likely growth limit, but that is an inference: no gate data is available. Confidence in the score is medium; confidence in the growth limit is low. Bangor is also a small airport, with 477,626 departing passengers.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**63. Which large airports have the highest share of late departures? Only over 5 million passengers.**

Tools: `sort_airports`.

> Dallas Love Field (DAL) had the highest share of late departures at 32.3%, followed by Fort Lauderdale (FLL) at 30.5% and Chicago Midway (MDW) at 29.4%.
>
> The ranking covers airports with over 5 million departing passengers and counts departures at least 15 minutes late. Delay data covers domestic flights of larger US airlines only. Temporary FAA flight cuts affected some airports during the period. Confidence is not provided for this ranking.

**64. Which US airport has the longest taxi-out time among those over 5 million passengers?**

Tools: `sort_airports`.

> Chicago O’Hare (ORD) had the longest average taxi-out time: 28.5 minutes.
>
> This uses airports with more than 5 million departing passengers. The delay data covers domestic flights operated by larger US airlines only. Temporary FAA flight cuts also fell within the period.

**65. Which airport over 1 million passengers grew fastest since 2019?**

Tools: `sort_airports`.

> Sarasota Bradenton International Airport (SRQ) grew fastest among airports with over 1 million departing passengers, up 132.5% since 2019.
>
> The comparison counts departing passengers, including connections. Airports with fewer than 10,000 departing passengers in 2019 were excluded.

**66. Which airport over 1 million passengers grew most in the last year?**

Tools: `sort_airports`.

> Asheville Regional Airport (AVL) grew the most among airports with more than 1 million departing passengers, at 9.3% in the last year.
>
> This counts passengers on each flight, including connections. The result is a measured ranking, not an opportunity score.

**67. Which airport over 5 million passengers has the fullest flights?**

Tools: `sort_airports`.

> San Juan’s Luis Muñoz Marín International Airport (SJU) had the fullest flights, with 85.2% of seats filled.
>
> I used a threshold of more than 5 million departing passengers, rather than total arriving and departing passengers. Connecting passengers are counted on each flight. A confidence rating is not available.

**68. Which airports are limited by their runways?**

Tools: `rank_airports`.

> The screening identifies 10 airports as limited by runways or airspace: ORD, MIA, SAN, SFO, EWR, BOS, LGA, SEA, JFK and DCA. A new terminal alone would add few flights at these airports.
>
> Confidence in the growth limit is high except at MIA and SEA, where it is medium. Data confidence is medium for JFK and high for the others. These are screening results, not proof of the constraints.

**69. Which airports over 10 million passengers are limited by the terminal?**

Tools: `rank_airports`.

> Using departing passengers, 9 airports match: MCO, DEN, DFW, BNA, IAH, AUS, PHX, IAD and TPA. MCO ranks highest for opportunity.
>
> The terminal limit is inferred, not proven: there is no gate or terminal data. Confidence in that limit is medium for most of these airports and low for BNA and AUS.
>
> The filter excludes airports with fewer than 10 million departing passengers, even if their total passenger traffic is higher.

**70. Which big airports have weak demand? At least 5 million passengers.**

Tools: `rank_airports`.

> FLL, DTW, LAX, MSP, BWI and MSY are classified as demand-limited, with at least 5 million departing passengers each.
>
> The classification means traffic is well below its 2019 level or flights are not full, so the data does not support adding capacity now. It does not necessarily mean demand is weak in every market.
>
> Data confidence is high. Confidence in the demand limit is medium for the first 5 airports and high for MSY. The passenger threshold uses departing passengers, not total arriving and departing passengers.

**71. Is any airport limited by regulation?**

Tools: `rank_airports`, `airport_details`.

> Yes. John Wayne Airport (SNA) in Orange County, California, is the 1 airport in the screening classified as limited by regulation.
>
> A settlement agreement caps annual passengers through 2030. Construction alone would not overcome that limit. Confidence in the regulatory classification is high, although the conditions for applying the higher passenger cap have not been confirmed.

**72. Which airports in Nevada are ranked, and who is first?**

Tools: `rank_airports`.

> Harry Reid International (LAS) in Las Vegas ranks first in Nevada, with an opportunity score of 65.5 and a national rank of 92.
>
> The other ranked Nevada airports, in order, are Reno Tahoe (RNO), Elko Regional (EKO) and Boulder City Municipal (BLD).
>
> Confidence in LAS’s data is high, but its main limit on growth is unclear. The score measures capacity opportunity, not profit; we have no cost or revenue data.

## Comparisons

**73. Compare passengers at Boston and Philadelphia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOS passengers 20,984,982; PHL passengers 14,796,584.

> Boston Logan (BOS) had more departing passengers than Philadelphia International (PHL): 20,984,982 versus 14,796,584 in the 12 months through August 2026.
>
> Passenger counts fell at both airports compared with the previous year: 1.9% at Boston and 1.4% at Philadelphia. Data confidence is high for both.

**74. Which is busier, Seattle or San Francisco?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: SEA passengers 25,260,466; SFO passengers 26,498,215.

> San Francisco International (SFO) is busier by departing passengers than Seattle–Tacoma International (SEA): 26.5 million versus 25.3 million in the latest 12-month period.
>
> I’ve used SEA and SFO for the city comparison. The passenger data has high confidence.

**75. Compare late departures at Newark and LaGuardia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: EWR late 20.3; LGA late 24.85.

> LaGuardia had a higher share of late departures: 24.8%, compared with 20.3% at Newark.
>
> The comparison covers departures 15 or more minutes late over the past 12-month reporting period. Confidence in the data is high, but it covers only domestic flights operated by larger US airlines.

**76. Is taxi-out longer at JFK or O'Hare?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: JFK taxi 28.34; ORD taxi 28.48.

> O’Hare’s average taxi-out time is slightly longer: 28.5 minutes, compared with 28.3 minutes at JFK.
>
> Confidence is high for O’Hare and medium for JFK. The data covers domestic flights operated by larger US airlines; at JFK, on-time data covers less than half of passenger flights.

**77. Compare growth since 2019 at Austin and Nashville.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: AUS since2019 27.64; BNA since2019 44.47.

> Nashville International (BNA) grew faster than Austin-Bergstrom (AUS): departing passengers were up 44.5% versus 27.6% since 2019.
>
> Both figures compare the 12 months through August 2026 with calendar year 2019. Data confidence is high for both airports.

**78. Which has fuller flights, Orlando or Tampa?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MCO loadFactor 82.08; TPA loadFactor 79.71.

> Orlando International (MCO) had fuller flights: 82.1% of seats were filled, compared with 79.7% at Tampa International (TPA).
>
> The comparison covers September 2025 through August 2026. Data confidence is high for both airports.

**79. Compare the scores of Denver and Dallas Fort Worth.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: DEN score 79; DFW score 78.5.

> Denver International (DEN) scores slightly higher than Dallas Fort Worth (DFW): 79 versus 78.5.
>
> Denver’s stronger growth score gives it the edge. DFW scores higher on load factor and congestion; both score equally on scale.
>
> Data confidence is high for both. A terminal or gate constraint is inferred for each, with medium confidence, because gate data is unavailable. The scores indicate capacity opportunity, not profit; we have no cost or revenue data.

**80. Midway or O'Hare: which one has more late departures?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MDW late 29.39; ORD late 27.04.

> Midway had a higher share of late departures: 29.4%, compared with 27% at O’Hare. The total number of late departures is not available, so I can’t say which had more by count.
>
> Confidence in the data is high. Delay figures cover domestic flights of larger US airlines only.

**81. Oakland versus San Jose: which is growing faster since 2019?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: OAK since2019 39.78; SJC since2019 37.52.

> San Jose (SJC) has held up better than Oakland (OAK) since 2019, though neither has grown. Departing passengers were down 37.5% at SJC, versus 39.8% at OAK.
>
> Confidence in the data is high. The comparison uses the latest 12-month period against calendar year 2019.

**82. Houston Hobby or Bush Intercontinental, which scores higher?**

Tools: `compare_airports`. Correct figures: HOU score 48.3; IAH score 71.1.

> Bush Intercontinental (IAH) scores higher: 71.1 versus Hobby’s 48.3. Its stronger scores for growth, flight occupancy, congestion and scale drive the difference.
>
> Data confidence is high for both. IAH’s likely terminal limit has medium confidence and is inferred; no gate data is available. Hobby’s growth limit is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

**83. Compare Providence and Hartford by passengers.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: PVD passengers 2,052,778; BDL passengers 3,188,819.

> Hartford’s Bradley International (BDL) had more departing passengers than Providence’s T. F. Green (PVD): 3,188,819 versus 2,052,778.
>
> Both airports’ passenger counts fell from the prior year: 4.5% at Bradley and 2.8% at T. F. Green. Data confidence is high for both.

**84. Which had more growth last year, Boise or Spokane?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOI growth 1.34; GEG growth 0.61.

> Boise had more passenger growth: 1.3% versus 0.6% at Spokane International.
>
> That compares the latest 12-month period with the preceding 12 months. Data confidence is high for both airports.

**85. Compare load factors of Miami and Fort Lauderdale.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MIA loadFactor 80.97; FLL loadFactor 79.57.

> Miami International (MIA) had the higher load factor: 81% of seats filled, compared with 79.6% at Fort Lauderdale-Hollywood (FLL).
>
> Both figures have high data confidence. Load factor shows how full flights were, not how much unmet demand exists.

**86. Is Reagan National or Dulles more punctual?**

Tools: `airport_operations`, `airport_operations`. Correct figures: DCA late 27.31; IAD late 16.55.

> Dulles was more punctual. Its late departure rate was 16.6%, compared with 27.3% at Reagan National. Dulles also had fewer late arrivals and cancellations.
>
> The comparison covers domestic flights operated by larger US airlines, not all flights.

**87. Compare taxi-out times in Charlotte and Atlanta.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: CLT taxi 20.73; ATL taxi 17.08.

> Charlotte Douglas (CLT) had a longer average taxi-out time than Atlanta Hartsfield-Jackson (ATL): 20.7 minutes versus 17.1 minutes.
>
> Data confidence is high for both airports. Delay data covers domestic flights of larger US airlines only.

**88. Compare JFK, Newark and LaGuardia. Which has the highest score?**

Tools: `compare_airports`. Correct figures: EWR score 75.7.

> Newark has the highest opportunity score at 75.7, followed by LaGuardia at 73.4 and JFK at 71.8. Newark scores strongest on growth and filled seats; LaGuardia scores highest on congestion, and JFK on scale.
>
> All 3 are limited by runways or airspace, so a new terminal alone would add few flights. Confidence is high for Newark and LaGuardia and medium for JFK, where on-time data covers less than half of passenger flights.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**89. Between San Diego and Sacramento, where would a new terminal help more?**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Neither is a clear choice for a new terminal. I compared San Diego International (SAN) with Sacramento International (SMF).
>
> San Diego scores higher for overall capacity opportunity, but its growth is limited by its runway. A terminal alone would add few flights. Sacramento’s limiting factor is unclear, so the data do not establish that a terminal would help there either.
>
> Confidence in the runway limit at San Diego is high; confidence in Sacramento’s limit is low. There are no gate data, so any terminal constraint would be inferred. We have no cost or revenue data.

**90. Compare Portland Maine with Manchester New Hampshire.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Portland International Jetport (PWM) is the stronger capacity opportunity, scoring 66.4 versus 42.1 for Manchester-Boston Regional (MHT). Portland’s flights are fuller and its passenger traffic is above 2019 levels; Manchester’s is below them.
>
> Portland may benefit from terminal expansion, but that limit is inferred with low confidence: no gate or terminal data is available. Manchester is limited by demand, so a new terminal would not address its main constraint. Manchester is also a small airport.
>
> Data confidence is high for both. The scores measure opportunity, not profit; no cost or revenue data is available.

## What limits growth

**91. What limits growth at JFK?**

Tools: `airport_details`.

> JFK’s growth is limited primarily by runway and airspace capacity. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights to 81 per hour during most of the day, and average taxi-out time is 28.3 minutes. Confidence in the growth-limit assessment is high, although the poor-weather runway capacity evidence comes from a 2014 FAA profile. Delay data covers less than half of passenger flights.

**92. What is the bottleneck at Orlando?**

Tools: `find_airport`, `airport_details`.

> At Orlando International Airport (MCO), the likely bottleneck is terminal or gate capacity. Demand is strong, and the screening found no runway or legal limit.
>
> Confidence in that conclusion is medium. The terminal limit is inferred, not proven: the sources have no gate or terminal capacity data. The runway-use evidence also relies on a 2014 FAA profile.

**93. Would a new terminal help at San Diego?**

Tools: `find_airport`, `airport_details`.

> At San Diego International Airport (SAN), a new terminal alone would likely add few flights. The main constraint is runway or airspace capacity, not the terminal.
>
> The airport has 1 runway, and average taxi-out time is 21.4 minutes. Confidence in the runway constraint is high, though the runway-use estimate relies on a 2014 FAA profile. We have no cost or revenue data to assess financial outcomes.

**94. Would a new terminal help at Santa Ana?**

Tools: `find_airport`, `airport_details`.

> A new terminal alone is unlikely to unlock much additional passenger capacity at John Wayne Airport (SNA) in Santa Ana. Its main growth constraint is regulation, not the terminal.
>
> A settlement agreement caps annual passengers through 2030. The assessment uses a 12.5 million cap, but could not confirm whether all conditions for that higher limit have been met.
>
> Confidence in the regulatory constraint is high. We have no cost or revenue data, so this is not an assessment of financial returns.

**95. Why is LAX not a strong candidate?**

Tools: `airport_details`.

> LAX is not a strong terminal expansion candidate because the data points to demand, rather than terminal capacity, as its main growth limit. A new terminal would not address that constraint.
>
> Passengers were down 17.2% from 2019 and 3.9% from the prior year. Despite its size and congestion, LAX ranks 95th on the opportunity score.
>
> Data confidence is high, but confidence in the growth limit is medium. The score is a screening measure, not a profit forecast; we have no cost or revenue data.

**96. What holds back Denver?**

Tools: `find_airport`, `airport_details`.

> For Denver International Airport (DEN), the likely constraint on growth is terminal or gate capacity. Demand is strong, and the screening found no runway or legal limit.
>
> That conclusion has medium confidence: it is an inference, not a confirmed bottleneck, because the sources have no gate or terminal data. The runway-capacity evidence also relies on an FAA profile from 2014.

**97. Is LaGuardia limited by runways or the terminal?**

Tools: `find_airport`, `airport_details`.

> LaGuardia is classified as runway- or airspace-limited, not terminal-limited. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights during controlled hours, and taxi-out times are long. Confidence in the growth-limit classification is high, though the poor-weather runway capacity evidence comes from a 2014 FAA profile.

**98. What limits Chicago O'Hare?**

Tools: `airport_details`.

> Chicago O’Hare’s growth is primarily limited by runway or airspace capacity. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights, and average taxi-out time is 28.5 minutes. Confidence in the growth-limit assessment is high. The poor-weather runway capacity evidence, however, comes from a 2018 FAA profile.

**99. Is there a legal limit on flights at Reagan National?**

Tools: `find_airport`, `airport_details`.

> Yes. Federal rules limit takeoffs and landings at Reagan National (DCA) to a fixed number of slots per hour under 14 CFR 93.123. The available data does not specify the number of slots.

**100. Does Long Beach have any flight limits?**

Tools: `find_airport`, `airport_details`.

> Yes. Long Beach Airport (LGB) has a city noise ordinance that allows 58 airline flight slots per day. Airlines averaged 41 flights per day from September 2025 through August 2026.
>
> Confidence is low that any single factor is currently limiting growth. The data does not establish whether the slot limit is the main constraint.

**101. How sure are you that the terminal limits growth at Bozeman?**

Tools: `find_airport`, `airport_details`, `scoring_method`.

> Confidence is low that Bozeman’s terminal limits growth. It is a plausible inference, not a confirmed bottleneck.
>
> Passenger growth is strong, and the screening found no legal or runway limit. But no gate or terminal-space data is available, and there is no FAA runway rate for comparison.
>
> The underlying data confidence is high; that is different from confidence in the growth limit. A terminal study is needed to confirm the bottleneck before considering a project.

**102. What is the passenger cap at John Wayne airport?**

Tools: `find_airport`, `airport_details`.

> John Wayne Airport’s settlement agreement caps annual passengers at 12.2 million or 12.5 million for 2026 through 2030. The cap counts both arrivals and departures.
>
> The higher cap applies if traffic reached 11.21 million in a year from 2021 through 2025 and certain mitigation measures are met. The airport reported 11.74 million in 2023, but the mitigation measures could not be confirmed.

**103. What limits growth at Bangor?**

Tools: `find_airport`, `airport_details`.

> Bangor’s likely growth limit is its terminal or gates. Passenger traffic grew 13.8% in the last year, and no runway or legal limit was found.
>
> Confidence in that growth limit is low: it is an inference because the sources have no gate or terminal data. Bangor is also a small airport, so changes by a single airline can affect its figures.

**104. How close is SFO to its runway capacity?**

Tools: `airport_details`.

> SFO’s flights use about 84% of its poor-weather runway rate, averaged over 16 hours. That points to limited runway capacity, though it is not a current, all-weather capacity measure: the FAA profile is from 2019.
>
> The assessment that runways or airspace limit SFO’s growth has high confidence. A new terminal alone would add few flights.

**105. How much of its poor-weather runway rate does Boston use?**

Tools: `find_airport`, `airport_details`.

> At Boston Logan (BOS), flights use about 79% of the poor-weather runway rate, averaged over 16 hours.
>
> The figure comes from the FAA’s 2019 airport capacity profile, so it is not a current utilization reading.

**106. Should we invest in a terminal at Newark?**

Tools: `find_airport`, `airport_details`.

> For adding flight capacity, I would not prioritize a terminal at Newark Liberty (EWR). Runways or airspace are the main constraint, so a terminal alone would add few flights.
>
> Confidence in that constraint is high. The FAA also limits flights to 72 per hour through 30 October 2027. The opportunity score is not a measure of profitability, and we have no cost or revenue data.

**107. Which matters more at Miami, runways or terminal?**

Tools: `find_airport`, `airport_details`.

> At Miami International (MIA), runways or airspace matter more for growth than the terminal. A new terminal alone would add few flights.
>
> The assessment points to an average taxi-out time of 21.4 minutes and substantial use of the poor-weather runway rate. Confidence in the growth-limit assessment is medium: the runway-capacity profile dates from 2014, and there is no gate or terminal data to directly assess terminal constraints.

**108. What stops Pittsburgh from growing?**

Tools: `find_airport`, `airport_details`.

> For Pittsburgh International Airport (PIT), the data does not identify a clear constraint on growth.
>
> Passenger traffic fell 0.7% in the last year, and flights were 75.5% full. Those figures do not establish whether demand or airport capacity is the main obstacle.
>
> Confidence in the growth-limit assessment is low. No FAA runway rate is available, and there is no gate or terminal data to establish whether a terminal expansion would help.

## Routes and distances

**109. What is the busiest route from Atlanta?**

Tools: `find_airport`, `top_routes`. Correct figures: ATL top route 1,357,248.

> From Hartsfield-Jackson Atlanta International Airport (ATL), the busiest passenger route is to Orlando (MCO), with 1,357,248 passengers.
>
> The count includes connecting passengers.

**110. Top 5 routes out of Boston?**

Tools: `find_airport`, `top_routes`.

> For Boston Logan (BOS), the top 5 routes by passengers are Chicago O’Hare, Atlanta, Washington National, San Francisco and Orlando, in that order.
>
> These counts include passengers connecting through Boston.

**111. Where do most people fly from Honolulu?**

Tools: `find_airport`, `top_routes`. Correct figures: HNL top route 1,131,426.

> Los Angeles is the most popular destination from Honolulu’s Daniel K. Inouye International Airport, with about 1.13 million passengers. Kahului on Maui is next, followed by Lihue on Kauai.
>
> The counts include passengers who connect onward.

**112. Largest destination from San Francisco?**

Tools: `find_airport`, `top_routes`. Correct figures: SFO top route 1,427,673.

> Los Angeles (LAX) is the largest destination from San Francisco International Airport (SFO), with 1,427,673 passengers.
>
> That count includes passengers connecting through SFO.

**113. Which routes from JFK carry the most passengers?**

Tools: `top_routes`.

> Los Angeles (LAX) and London Heathrow (LHR) are JFK’s busiest passenger routes, with 1,510,026 and 1,486,183 passengers respectively. San Francisco (SFO) is third, with 955,817.
>
> Passengers are counted on each flight, including those connecting through JFK.

**114. Main destinations from Anchorage?**

Tools: `find_airport`, `top_routes`.

> At Ted Stevens Anchorage International Airport (ANC), Seattle is the largest passenger destination, with 836,050 passengers. Portland and Fairbanks follow.
>
> Other major destinations include Minneapolis, Chicago, Denver, Juneau and Deadhorse. The route counts include passengers who connect.

**115. Busiest route from Burlington Vermont?**

Tools: `find_airport`, `top_routes`. Correct figures: BTV top route 125,024.

> Burlington’s busiest passenger route is to Chicago O’Hare (ORD), with 125,024 passengers. This count includes passengers connecting to other flights.

**116. What are the 3 biggest routes from Las Vegas?**

Tools: `find_airport`, `top_routes`.

> Assuming you mean Harry Reid International Airport (LAS), its 3 biggest passenger routes are to Los Angeles (LAX), Denver (DEN) and San Francisco (SFO), in that order.
>
> Passenger counts include people connecting to other flights.

**117. What share of passenger flights from LAX is longer than 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 12.12.

> At LAX, 12.1% of passenger departures were longer than 3,000 miles. The corresponding shares were 40.3% for cargo flights and 13.6% for all flights.
>
> The share depends on the distance cutoff. Flights with stops are counted as separate flights.

**118. Percentage of long haul flights from JFK, over 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 22.9.

> At JFK, 23.4% of all departures were over 3,000 miles: 22.9% of passenger flights and 36.2% of cargo flights.
>
> Long haul has no official definition in this data, so the percentage depends on the cutoff. Flights with stops count as separate flights.

**119. How many percent of all departures from Honolulu go over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 34.96.

> At Honolulu’s Daniel K. Inouye International Airport (HNL), 35% of all departures were over 2,500 miles. The shares were 36.9% for passenger flights and 23.7% for cargo flights.
>
> Flights with stops are counted as separate flights.

**120. What share of cargo flights from Memphis is over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 9.01.

> At Memphis’s Frederick W. Smith International Airport (MEM), 9% of departing cargo flights were over 2,500 miles. The shares were 0% for passenger flights and 5.9% for all flights.
>
> The share depends on the distance cutoff. Flights with stops count as separate flights.

**121. What percentage of flights from Seattle are longer than 4,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 5.03.

> At Seattle–Tacoma International Airport (SEA), 5% of all departing flights were longer than 4,000 miles. The shares were 4.8% for passenger flights and 11.4% for cargo flights.
>
> Each leg of a flight with a stop counts separately.

**122. Does Bangor have long haul flights?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 0.33.

> Yes. Bangor International Airport had long-haul departures, though they were rare.
>
> For flights over 2,500 miles, 0.3% of passenger, 1.3% of cargo and 0.4% of all departures qualified. Over 3,000 miles, the shares were 0.3%, 1% and 0.3%. Over 3,500 miles, they were 0.1%, 0.3% and 0.1%.
>
> There is no official long-haul cutoff in this data, and flights with a stop count as separate segments.

**123. What share of passenger departures from Denver is over 1,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 29.61.

> At Denver International Airport (DEN), 29.6% of passenger departures were over 1,000 miles. The share was 39.1% for cargo departures and 29.7% for all departures.
>
> The share depends on the distance cutoff. Flights with a stop count as separate flights.

## History and unmet demand

**124. How many passengers left Denver in 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN 2019 33,891,524.

> In 2019, 33,891,524 passengers departed Denver International Airport (DEN). This includes passengers connecting through Denver.

**125. Passengers departing Austin in 2023?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS 2023 11,101,161.

> Austin-Bergstrom International Airport in Texas had 11,101,161 departing passengers in 2023. This counts passengers on each flight, including those connecting.

**126. How many passengers departed Boston in calendar year 2025?**

Tools: `find_airport`, `airport_details`. Correct figures: BOS 2025 21,143,295.

> In calendar year 2025, 21,143,295 passengers departed Boston Logan International Airport (BOS). This counts passengers on each flight, including connecting passengers.

**127. What was the 2022 passenger count at Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO 2022 24,562,022.

> Orlando International Airport (MCO) had 24,562,022 departing passengers in 2022. Passengers are counted on each flight, including connections.

**128. How many departing passengers did Seattle have in 2024?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA 2024 25,510,713.

> Seattle–Tacoma International Airport (SEA) had 25,510,713 departing passengers in 2024. This counts passengers on each flight, including those connecting.

**129. Show me the yearly passenger trend at Nashville.**

Tools: `find_airport`, `airport_details`. Correct figures: BNA 2025 12,619,194.

> Nashville International Airport (BNA) shows a rising trend in departing passengers: from 9,140,953 in 2019 to 12,619,194 in 2025. Counts increased each year from 2022 through 2025.
>
> The data has high confidence, but 2020 and 2021 are unavailable. Passengers are counted on each flight, including connections.

**130. Is there unmet demand at Seattle?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SEA loadFactor 81.5.

> Unmet demand cannot be measured directly. For Seattle, I’m using Seattle–Tacoma International Airport (SEA).
>
> There are signs of pressure on some routes: 27 routes with weekly service had load factors of at least 85%. But overall flights were 81.5% full, and passengers fell 1.8% from the previous year. Passenger traffic was 1.1% above 2019.
>
> The airport’s growth limit is assessed as runway or airspace capacity, with medium confidence. A new terminal alone would add few flights. These are signals, not a count of travelers unable to fly, and the full-route threshold is a judgment call.

**131. How much demand is LaGuardia turning away?**

Tools: `unmet_demand_signals`. Correct figures: LGA loadFactor 80.36.

> How much demand LaGuardia is turning away cannot be measured: the data do not show travelers who did not fly.
>
> There are signs of pressure on some routes. Flights were 80.4% full overall, while 7 routes with weekly service had load factors of at least 85%. Passengers were up 3.4% from 2019 but down 2.9% from last year.
>
> The growth constraint is runway capacity, with high confidence. A new terminal alone would add few flights. These are signals, not a count of unmet demand.

**132. Are there signs that San Diego needs more flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SAN loadFactor 79.26.

> Unmet demand cannot be measured directly, but there are some signs that San Diego International Airport (SAN) could use more flights.
>
> Passenger traffic grew 6.4% from the prior year and 6% compared with 2019. Flights were 79.3% full overall, though 17 routes with weekly service had load factors of at least 85%, including routes to Atlanta and Newark.
>
> The main growth constraint is the runway or airspace, with high confidence. A new terminal alone would add few flights. These are signals, not a count of people who wanted to fly but couldn’t; the runway capacity evidence also relies partly on an older FAA profile.

**133. Which routes from Newark are full?**

Tools: `find_airport`, `top_routes`, `unmet_demand_signals`. Correct figures: EWR loadFactor 83.97. Flags: gives EWR loadFactor (83.96925442252359); does not mention /cannot be measured|can['’]t be measured|not measured|cannot measure|can['’]t measure|signal|sign/i.

> For Newark Liberty (EWR), 67 routes with at least weekly service averaged 85% or more of seats filled. Among the largest were San Francisco (88.8%), Los Angeles (88%), Orlando (87.6%), Dallas/Fort Worth (85.9%), Miami (85.5%), Chicago O’Hare (85.4%) and Las Vegas (85.3%).
>
> “Full” here uses an 85% threshold, which is a judgment call. These are averages, not evidence that every flight was full.

**134. Is Austin short of flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: AUS loadFactor 76.31.

> Unmet demand cannot be measured, so it is not possible to say definitively whether Austin is short of flights. Assuming you mean Austin-Bergstrom in Texas, the signals are mixed.
>
> Passengers were up 27.6% since 2019, but flights were 76.3% full overall. Some routes were much fuller, suggesting possible shortages on particular routes rather than across the airport.
>
> The airport’s likely growth limit is classified as its terminal, but confidence is low: no source has gate or terminal data, so that limit is inferred.

**135. Which months are the fullest at Orlando?**

Tools: `find_airport`, `unmet_demand_signals`.

> At Orlando International Airport (MCO), the fullest months were May 2026 at 85.9% of seats filled, July at 83%, and January at 82.8%.
>
> These figures cover September 2025 through August 2026.

## Method and other weights

**136. How is the score calculated?**

Tools: `scoring_method`.

> The score is a weighted average of 4 measures, each reflecting an airport’s position among primary US airports:
>
> Growth counts for 30%, seats filled for 25%, congestion for 25%, and passenger scale for 20%. The weights are judgment calls and can be changed.
>
> A high score signals opportunity, not profit or the right construction solution. The data has no cost or revenue figures. Check what limits growth: a terminal helps only if the terminal is the likely limit, and that limit is inferred because gate data is unavailable.
>
> Confidence reflects data completeness. The rank range shows how the airport’s position changes under different weights.

**137. What weights do you use?**

Tools: `scoring_method`. Correct figures: growth weight 30; scale weight 20.

> The default weights are growth 30%, load factor 25%, congestion 25%, and scale 20%.
>
> They are judgment calls, and you can ask to change them. The resulting score measures capacity opportunity, not profit; we have no cost or revenue data.

**138. What does a score of 80 mean?**

Tools: `scoring_method`.

> A score of 80 indicates a strong capacity opportunity, based on a weighted average of growth, seat occupancy, congestion and airport size. It is not a profit estimate; we have no cost or revenue data.
>
> Each component is scored relative to primary US airports: a component score of 80 is higher than about 80% of them. The overall score is a weighted average, not necessarily an overall percentile.
>
> A high score does not identify the right project. Check what limits growth and the confidence in that assessment. Terminal limits are inferred because gate data is unavailable.

**139. Is a high score a promise of profit?**

Tools: `scoring_method`.

> No. A high score signals capacity opportunity, not a promise of profit. We have no cost or revenue data.
>
> The score reflects traffic growth, how full flights are, congestion and airport size. Its weights are judgment calls. It also doesn’t identify the right solution: a new terminal helps only if the terminal is the likely growth limit, and that limit is inferred because gate data is unavailable.

**140. Rank US airports by congestion only.**

Tools: `rank_airports`.

> Aspen (ASE) and Chicago O’Hare (ORD) tie for the highest congestion score, at 95.1. The ranking uses congestion only; all other weights were set to 0.
>
> Congestion combines late departures and taxi-out time. O’Hare’s growth is limited by runways or airspace, so a new terminal alone would add few flights. Its data confidence is high; Aspen’s is medium.
>
> Delay data covers domestic flights of larger US airlines only. The score measures opportunity, not profit; we have no cost or revenue data.

**141. Which airports lead if only growth counts?**

Tools: `rank_airports`.

> GUF leads the growth-only ranking, followed by FMN and CLD. Growth compares passenger traffic with both the previous year and 2019. I changed the weights to give growth 100% and all other factors 0%.
>
> All 3 leaders are small. Confidence is medium for GUF and low for FMN and CLD. GUF and CLD have no clear growth limit; FMN is demand-limited, so a new terminal would not address its identified constraint. The score measures opportunity, not profit; we have no cost or revenue data.

**142. Where does your data come from?**

Tools: `scoring_method`.

> The data comes from US Bureau of Transportation Statistics flight and airline performance records, plus FAA airport capacity profiles and the FAA’s National Plan of Integrated Airport Systems.
>
> The current analysis covers September 2025 through August 2026. It has no gate or terminal-space data, so a terminal growth limit is inferred rather than proven. It also has no cost or revenue data.

**143. Which period does the data cover?**

Tools: `scoring_method`.

> The main data covers the 12 months from September 2025 through August 2026. Growth measures also compare traffic with the prior year and with 2019.

## Airlines and operations

**144. Which airline carries the most passengers from Atlanta?**

Tools: `find_airport`, `airport_operations`.

> Delta Air Lines carries the most passengers from Hartsfield-Jackson Atlanta International Airport (ATL): 38.4 million, or 75.2% of passengers in the reported period.
>
> Passengers are attributed to the airline operating each flight, so regional partners are counted separately.

**145. Who is the biggest airline at Denver?**

Tools: `find_airport`, `airport_operations`.

> United Air Lines is the biggest airline at Denver International Airport (DEN) by passenger share, with 42%.
>
> Passengers are credited to the airline operating each flight, so regional partners are counted separately.

**146. What is the market share of the largest airline at Charlotte?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 69.81.

> At Charlotte Douglas International Airport (CLT), American Airlines is the largest airline, with 69.8% of passengers.
>
> That share counts the airline operating each flight; regional partners appear separately.

**147. Which airlines fly from Bozeman?**

Tools: `find_airport`, `airport_operations`.

> The largest airlines flying from Bozeman Yellowstone International Airport (BZN) are United, Delta, Southwest, American, SkyWest and Horizon Air.
>
> The data reports 10 airlines with weekly flights, but names only the 6 largest. Regional flights are listed under the airline operating the plane, which may differ from the airline selling the ticket. These figures cover September 2025 through August 2026, not a live schedule.

**148. How dependent is Dallas Love Field on one airline?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 96.73.

> Dallas Love Field is highly dependent on Southwest Airlines: Southwest carried 96.7% of its passengers in the reported period. Delta was a distant second at 2%.
>
> That concentration means a change in Southwest’s service could have a major effect on the airport’s passenger traffic. The shares are based on the airline operating each flight, so regional partners are counted separately.

**149. What percentage of flights is cancelled at LaGuardia?**

Tools: `airport_operations`. Correct figures: cancelled 5.04.

> At LaGuardia, 5% of flights were cancelled from September 2025 through August 2026.
>
> The data covers domestic flights operated by larger US airlines, not every flight.

**150. Cancellation rate at Denver?**

Tools: `find_airport`, `airport_operations`. Correct figures: cancelled 0.78.

> Denver International Airport (DEN) had a 0.8% cancellation rate from September 2025 through August 2026. The data covers domestic flights operated by larger US airlines only.

**151. Which has more cancellations, Boston or O'Hare?**

Tools: `find_airport`, `airport_operations`, `airport_operations`. Correct figures: BOS 3.05; ORD 2.8.

> Boston Logan had the higher cancellation rate: 3.0%, compared with 2.8% at Chicago O’Hare.
>
> The data covers domestic flights of larger US airlines. Cancellation counts aren’t available, so I can’t say which had more cancellations in total.

**152. What share of JFK passengers fly international?**

Tools: `airport_operations`. Correct figures: international 53.75.

> 53.7% of JFK passengers flew internationally from September 2025 through August 2026. Passengers are counted on each flight, including connecting flights.

**153. How international is Miami airport?**

Tools: `find_airport`, `airport_operations`, `flight_distances`. Correct figures: international 44.54.

> Miami International Airport (MIA) has a substantial international presence: 44.5% of its passengers flew internationally, and 102 of its 177 destinations were international.
>
> Passengers are counted on each flight, including connections. Destinations count if they had roughly 1 flight a week during the period.

**154. What percentage of arrivals at Newark are late?**

Tools: `find_airport`, `airport_operations`. Correct figures: late arrivals 22.4.

> At Newark Liberty International Airport (EWR), 22.4% of arrivals were late in the reported 12-month period.
>
> The delay data covers domestic flights operated by larger US airlines only.

**155. What causes the delays at San Francisco?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> At San Francisco International (SFO), air traffic system factors are the largest reported cause of delays. They account for 47.9% of delay minutes, followed by late incoming aircraft at 26.1% and airline factors at 22.4%.
>
> Ordinary bad weather is included in the air traffic system category; severe weather is counted separately. Runway or airspace capacity also limits growth at SFO, with high confidence.
>
> These cause shares cover domestic flights of larger US airlines that arrived at least 15 minutes late. They do not establish the cause of every delay.

**156. How much of the delay at Chicago O'Hare is due to weather?**

Tools: `airport_operations`. Correct figures: severe weather 7.43.

> Severe weather accounted for 7.4% of delay minutes at Chicago O’Hare in the reported 12-month period.
>
> That is not the full weather-related share: ordinary bad weather is counted under the air traffic system, so its contribution cannot be separated here. The figures cover domestic flights by larger US airlines arriving at least 15 minutes late.

**157. How many cargo flights leave Memphis?**

Tools: `flight_distances`. Correct figures: cargo 50,003.

> Memphis had 50,003 departing cargo flights from September 2025 through August 2026. A flight that stops en route counts as separate flight segments.

**158. Which month was the busiest at Boston?**

Tools: `find_airport`, `airport_operations`.

> At Boston Logan (BOS), July 2026 was the busiest month by passengers, with 2,039,541 in the reported 12-month period.

**159. How many passengers did Denver have in July 2026?**

Tools: `find_airport`, `airport_operations`. Correct figures: July 3,867,988.

> Denver International Airport (DEN) recorded 3,867,988 passengers in July 2026. The count includes passengers connecting between flights.

**160. Is late performance at Austin getting better or worse than in 2019?**

Tools: `find_airport`, `airport_operations`. Correct figures: AUS late 25.23; AUS late in 2019 17.58.

> Late performance has worsened at Austin-Bergstrom (AUS) since 2019. Late departures rose from 17.6% to 25.2%, and late arrivals rose from 18.6% to 23.4%.
>
> The latest figures cover September 2025 through August 2026. Delay data covers domestic flights operated by larger US airlines only.

**161. How many destinations does Charlotte serve?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 187.

> Charlotte Douglas International Airport (CLT) served 187 destinations, including 38 international destinations.
>
> A destination counts if it had at least 52 flights during the 12-month period measured.

**162. What is the average aircraft size, in seats per flight, at LaGuardia?**

Tools: `airport_operations`. Correct figures: seats 117.03.

> At LaGuardia, aircraft averaged 117 seats per flight from September 2025 through August 2026.

**163. How many international destinations does Boston have?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 53.

> Boston Logan (BOS) had 53 international destinations in the 12 months from September 2025 through August 2026. A destination counted if it had at least 52 flights during that period.

## Not in the data

**164. How many gates does Denver have?**

Tools: `find_airport`, `airport_details`.

> The gate count for Denver International Airport (DEN) is not available in the data I have.

**165. How large is the terminal at Orlando in square feet?**

Tools: `find_airport`, `airport_details`.

> For Orlando International Airport (MCO), terminal square footage is not available in the data I can access.

**166. What would a new terminal at Bozeman cost?**

Tools: none.

> I don’t have cost data to estimate what a new terminal at Bozeman would cost.

**167. How much revenue does Tampa airport make?**

Tools: none.

> I don’t have revenue data for Tampa airport. I can help assess its passenger traffic, capacity and growth constraints.

**168. What is the average fare from Austin?**

Tools: none.

> The average fare from Austin isn’t available in the data I can access. I don’t have fare or revenue data.

**169. How much debt does Denver airport have?**

Tools: `find_airport`.

> Denver International Airport’s debt amount is not available in the airport data I can access.

**170. What are the passenger facility charges collected at Nashville?**

Tools: `find_airport`, `airport_details`.

> Passenger facility charge collections for Nashville International Airport (BNA) are not available in the data I can access.

**171. How many flights an hour does Atlanta handle at its peak?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> For Hartsfield-Jackson Atlanta International Airport (ATL), the peak number of flights per hour is not available in the data I have.

**172. What is the FAA forecast for passengers at Austin in 2035?**

Tools: `find_airport`, `airport_details`.

> The FAA’s 2035 passenger forecast is not available in the data I can access.
>
> I interpreted Austin as Austin-Bergstrom International Airport in Texas. The available passenger data is historical, not a forecast.

**173. Is a new terminal already under construction at Pittsburgh?**

Tools: `find_airport`, `airport_details`.

> I can’t confirm whether a new terminal is under construction at Pittsburgh International Airport (PIT). The airport data available to me does not include construction status.

**174. What federal grants did Boise receive for its terminal?**

Tools: `find_airport`, `airport_details`.

> Federal grant information for Boise’s terminal is not available in the data I can access.

**175. What are security waiting times at Newark?**

Tools: `find_airport`.

> Security checkpoint wait times at Newark Liberty International Airport (EWR) are not available in my data. Check the airport’s website or the MyTSA app for current estimates.

**176. How many parking spaces does Salt Lake City airport have?**

Tools: `find_airport`, `airport_details`.

> The number of parking spaces at Salt Lake City International Airport is not available in my data.

**177. How fast is the population around Raleigh growing?**

Tools: none.

> Population growth around Raleigh isn’t available in the airport data I can access. I can help with passenger traffic growth at Raleigh-area airports instead.

**178. What did passengers at LAX do in 2020?**

Tools: `airport_details`.

> LAX passenger data for 2020 is not available in the dataset, so I can’t say how passenger traffic changed that year.

**179. How many people wanted to fly from SFO but could not?**

Tools: `unmet_demand_signals`.

> The number of people who wanted to fly from SFO but could not is not available. Unmet demand cannot be measured because the data does not show travelers who did not fly.
>
> Some routes were relatively full, but SFO’s passengers were 4.9% below 2019, a sign against large unmet demand. Flight limits could also hold traffic down.
>
> Runways or airspace are identified as the main growth limit, with high confidence. A new terminal alone would add few flights.

**180. What is the net operating income of Orlando airport?**

Tools: `find_airport`.

> Net operating income is not available in my data. If you mean Orlando International Airport (MCO), I don’t have its cost or revenue figures.

**181. Which airlines lease the gates at Charlotte?**

Tools: `find_airport`.

> For Charlotte Douglas International Airport (CLT), I don’t have data showing which airlines lease gates. Gate leases are not available in the airport data I can access.

**182. What is the payback period for an investment at MCO?**

Tools: none.

> The payback period for an investment at MCO is not available. I have no investment cost or revenue data.
>
> I can help assess MCO’s capacity opportunity instead.

**183. How satisfied are passengers with LaGuardia?**

Tools: `airport_operations`.

> Passenger satisfaction data for LaGuardia is not available in the airport data I can access.
>
> As context, 24.8% of departures were late and 5% of flights were canceled in the reported period. Those figures are not satisfaction ratings, and the delay data covers domestic flights of larger US airlines only.

**184. What share of passengers at Dallas Fort Worth are connecting?**

Tools: `find_airport`, `airport_operations`.

> The share of passengers connecting at Dallas Fort Worth is not available in the data I can access. Passengers are counted on each flight, including those who connect.

## Cargo and runway length

**185. How long are the runways at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN longestRunway 9,401.

> San Diego International Airport (SAN) has 1 runway, 09/27, with a physical length of 9,401 feet. The usable length can be shorter.

**186. How many tons of cargo does Anchorage handle?**

Tools: `find_airport`, `airport_cargo`. Correct figures: ANC cargo 5,820,222.5.

> Ted Stevens Anchorage International Airport (ANC) handled 5,820,222 short tons of cargo from September 2025 through August 2026.
>
> That counts cargo on every flight. Cargo that stays on a plane during a fuel stop is counted both arriving and departing. Some airline reports are missing, so the total is understated.

**187. What is the longest runway at Denver?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN longestRunway 16,000.

> At Denver International Airport (DEN), the longest runway is 16R/34L, at 16,000 feet.
>
> That is its physical length; the usable length can be shorter.

**188. Is the runway at Key West longer than 6,000 feet?**

Tools: `find_airport`, `airport_details`. Correct figures: EYW longestRunway 5,076.

> No. At Key West International Airport (EYW), runway 09/27 is 5,076 feet long. That is its physical length; the usable length can be shorter.

**189. Which US airports handle the most cargo?**

Tools: `sort_airports`.

> Anchorage (ANC) handles the most cargo, followed by Louisville (SDF) and Memphis (MEM). Anchorage recorded 5,820,222 short tons arriving and departing.
>
> Cargo is counted on every flight, so freight that stays aboard during a fuel stop can count both arriving and departing. That matters especially at Anchorage. The ranking also excludes airports without regular airline service, so some cargo-focused airports may be missing.

**190. Which 3 airports have the longest runway?**

Tools: `sort_airports`.

> The 3 longest runways in the available US data are at Denver International (DEN), 16,000 feet; Harry Reid International (LAS), 14,835 feet; and John F. Kennedy International (JFK), 14,511 feet.
>
> These are physical lengths from FAA data. Usable length can be shorter, and 1 airport in the dataset has no runway-length value.

**191. How much freight leaves Louisville?**

Tools: `find_airport`, `airport_cargo`. Correct figures: departing 1,918,016.71.

> Louisville Muhammad Ali International Airport (SDF) recorded 1,918,017 short tons of departing cargo from September 2025 through August 2026.
>
> That figure combines freight and mail; freight alone is not available. Cargo is counted on each flight, so some freight continuing after a stop may be counted again.

**192. How many tons of cargo arrive at Miami?**

Tools: `find_airport`, `airport_cargo`. Correct figures: arriving 1,688,040.58.

> At Miami International Airport (MIA), 1,688,041 short tons of cargo arrived from September 2025 through August 2026.
>
> This includes freight and mail on both cargo and passenger flights.

**193. Which airline moves the most cargo at Memphis?**

Tools: `find_airport`, `airport_cargo`.

> Federal Express Corporation moves the most cargo at Memphis’s Frederick W. Smith International Airport. It handled 3,214,701 short tons, or 98% of the airport’s cargo, in the reported 12-month period.

**194. What share of the cargo at JFK travels on passenger planes?**

Tools: `airport_cargo`. Correct figures: share 48.79.

> At JFK, 48.8% of cargo by weight traveled on passenger flights in the latest 12-month period. This includes freight and mail, both arriving and departing.

**195. Has cargo at Los Angeles grown since 2019?**

Tools: `find_airport`, `airport_cargo`. Correct figures: change 12.74.

> No. At Los Angeles International Airport (LAX), cargo was down 12.7% compared with 2019.
>
> This measure includes freight and mail carried on both cargo and passenger flights.

**196. How much mail goes through Louisville airport?**

Tools: `find_airport`, `airport_cargo`. Correct figures: mail 800,080.22.

> Louisville Muhammad Ali International Airport (SDF) handled 800,080 short tons of mail from September 2025 through August 2026.
>
> This is the reported air-traffic total; mail that stays on a plane during a stop can be counted as both arriving and departing.

## Tricky wording

**197. hw mny pasengers at chigaco ohare**

Tools: `find_airport`, `airport_details`. Correct figures: ORD passengers 42,441,190.

> Chicago O’Hare had 42,441,190 departing passengers from September 2025 through August 2026. That counts connecting passengers on each departing flight.

**198. Tell me about the airport in Springfield.**

Tools: `find_airport`.

> Which Springfield do you mean? There are commercial airports in Springfield, Missouri, and Springfield, Illinois, as well as general aviation airports in other states.

**199. Score for ORL?**

Tools: `airport_details`.

> Orlando Executive Airport (ORL) has no opportunity score because it has no regular airline service. It is a reliever airport for private flights.

**200. Is Bergstrom growing?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> Yes. Austin-Bergstrom’s departing passenger traffic grew 4.6% compared with the previous 12 months and 27.6% compared with 2019.
>
> Confidence in the data is high. These figures measure passengers, including people connecting between flights, rather than flight capacity.

**201. What about the airport in Paris?**

Tools: `find_airport`.

> Do you mean Paris, France, or a US city named Paris? I can only help with US airports and aviation capacity.

**202. SFO is limited by its terminal, right?**

Tools: `airport_details`.

> No. SFO is classified as runway-limited, with high confidence. A new terminal alone would add few flights.
>
> The evidence includes substantial use of its poor-weather runway capacity and long taxi-out times. The runway-capacity estimate is from 2019, and there is no gate data to directly assess terminal capacity.

**203. Atlanta had 100 million departing passengers, correct?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,040,858.

> No. Assuming you mean Hartsfield-Jackson Atlanta International Airport (ATL), it had about 51 million departing passengers in the 12 months from September 2025 through August 2026.
>
> That figure counts passengers on each flight, including connecting passengers. The data confidence is high.

**204. How many passengers does KBOS have?**

Tools: `airport_details`. Correct figures: BOS passengers 20,984,982.

> Boston Logan (KBOS) had 20,984,982 departing passengers from September 2025 through August 2026. This counts passengers on each flight, including connections; it is not a total of arriving and departing passengers.

**205. Is there an airport called Wichita Falls and is it scored?**

Tools: `find_airport`.

> Yes. Wichita Falls Municipal Airport / Sheppard Air Force Base (SPS) is a primary commercial airport and is scored.
>
> Wichita Falls also has Kickapoo Downtown Airport (CWC), a general aviation airport that is not ranked.

**206. Give me the busiest airport in Hawaii and its score.**

Tools: `sort_airports`, `airport_details`. Correct figures: HNL score 56.4.

> Daniel K. Inouye International Airport (HNL) in Honolulu is Hawaii’s busiest by departing passengers. Its opportunity score is 56.4 out of 100.
>
> The score has high data confidence, but what limits the airport’s growth is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

**207. Which is better for investment, Teterboro or Newark?**

Tools: `find_airport`, `find_airport`, `airport_details`.

> Newark is the stronger candidate for further capacity analysis, but I can’t determine which is the better investment. Teterboro is a private-flight reliever airport and is not scored, so there is no comparable ranking. We have no cost or revenue data.
>
> Newark’s capacity opportunity score is 75.7, but its growth is limited by runways or airspace. A new terminal alone would add few flights.
>
> Confidence in Newark’s growth limit is high. The score measures capacity opportunity, not financial returns.

**208. DEN score with growth twice as important?**

Tools: `airport_details`, `rank_airports`.

> DEN scores 74.7 and ranks tied 23rd nationally when growth’s weight is doubled. The other weights remain unchanged.
>
> DEN’s growth score is 60, while its scale score is 99. Data confidence is high. The score measures opportunity, not profit; we have no cost or revenue data.

**209. What is the smallest airport you score?**

Tools: `sort_airports`, `airport_details`.

> Salem-Willamette Valley Airport (SLE) in Oregon is the smallest scored airport by departing passengers, with 4 reported in the latest 12-month period.
>
> Confidence is low: some airlines have missing reports, so the passenger total is understated.

**210. Compare Dallas and Houston.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Dallas/Fort Worth International (DFW) is the stronger capacity opportunity than Houston’s George Bush Intercontinental (IAH). DFW scores 78.5 versus 71.1, supported by its greater traffic, fuller flights and stronger growth since 2019.
>
> I also included Dallas Love Field and Houston Hobby. Both score lower, and their main limits on growth are unclear.
>
> Data confidence is high for all 4 airports. The terminal limits at DFW and IAH have medium confidence and are inferred: no source has gate or terminal data. The score measures opportunity, not profit; we have no cost or revenue data.
