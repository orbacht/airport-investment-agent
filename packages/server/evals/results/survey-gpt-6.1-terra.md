# Survey of 210 questions: gpt-6.1-terra

Written by `npm run survey` on 2026-12-26. The answers are the model's own words. "Correct figures" were worked out from the raw data without the agent's tools. A flag means that a pattern did not match, so a person should read the answer.

208 of 210 answers have no flag.

## Single facts

**1. How many passengers departed from Atlanta in the last 12 months of data?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,040,858.

> At Hartsfield-Jackson Atlanta International Airport (ATL), 51,040,858 passengers departed from September 2025 through August 2026. This includes passengers connecting to another flight.

**2. How busy is Denver International, in departing passengers?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN passengers 40,219,855.

> Denver International (DEN) had 40,219,855 departing passengers from September 2025 through August 2026. Confidence in the data is high. Passengers are counted on each flight, including connections.

**3. What was passenger traffic at Boise?**

Tools: `find_airport`, `airport_details`. Correct figures: BOI passengers 2,608,770.

> Boise Airport (BOI) recorded 2,608,770 departing passengers from September 2025 through August 2026. That was 1.3% higher than the preceding 12-month period.
>
> The data has high confidence. It counts departing passengers, including those connecting.

**4. How many people flew out of Nashville?**

Tools: `find_airport`, `airport_details`. Correct figures: BNA passengers 13,206,097.

> Assuming you mean Nashville International Airport (BNA), 13,206,097 passengers flew out between September 2025 and August 2026. The count includes connecting passengers.

**5. Departing passengers at Honolulu?**

Tools: `find_airport`, `airport_details`. Correct figures: HNL passengers 10,266,888.

> Honolulu’s Daniel K. Inouye International Airport (HNL) had 10,266,888 departing passengers from September 2025 through August 2026. The count includes connecting passengers on each departing flight.

**6. How big is Bozeman airport?**

Tools: `find_airport`, `airport_details`. Correct figures: BZN passengers 1,498,077.

> Bozeman Yellowstone International Airport (BZN) had about 1.5 million departing passengers in the 12 months through August 2026. It has 4 runways; the longest is 8,994 feet.
>
> Confidence in the data is high. Passenger counts include people connecting between flights.

**7. What is the load factor at JFK?**

Tools: `airport_details`. Correct figures: JFK loadFactor 81.89.

> JFK’s load factor was 81.9% for September 2025 through August 2026. That means 81.9% of available seats were filled.

**8. How full are flights leaving Las Vegas?**

Tools: `find_airport`, `airport_details`. Correct figures: LAS loadFactor 78.76.

> Flights leaving Harry Reid International Airport (LAS), Las Vegas’s primary commercial airport, were 78.8% full on average from September 2025 through August 2026.
>
> Confidence in the airport data is high. This is an average across flights, so individual flights can be fuller or emptier.

**9. What share of seats is filled at Newark?**

Tools: `find_airport`, `airport_details`. Correct figures: EWR loadFactor 83.97.

> At Newark Liberty International Airport (EWR), 84% of seats were filled during the 12 months from September 2025 through August 2026. Data confidence is high.

**10. How full are planes departing from Spokane?**

Tools: `find_airport`, `airport_details`. Correct figures: GEG loadFactor 78.31.

> At Spokane International Airport (GEG), departing passenger flights were 78.3% full over the measured 12-month period. That is the average share of seats filled; individual flights can differ.
>
> The data confidence is high.

**11. Load factor for Tampa please**

Tools: `find_airport`, `airport_details`. Correct figures: TPA loadFactor 79.71.

> Tampa International Airport (TPA) had a load factor of 79.7% from September 2025 through August 2026. That means flights were 79.7% full on average. Data confidence is high.

**12. How full are the flights out of Fairbanks?**

Tools: `find_airport`, `airport_details`. Correct figures: FAI loadFactor 70.6.

> Flights departing Fairbanks International Airport (FAI) were 70.6% full on average during the 12-month period.
>
> The airport’s overall data confidence is medium; on-time data covers less than half of its passenger flights.

**13. How much did Austin grow since 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> Austin-Bergstrom International Airport (AUS) had 27.6% more departing passengers in September 2025–August 2026 than in calendar year 2019. The data confidence is high.

**14. Is Sarasota above its 2019 passenger level, and by how much?**

Tools: `find_airport`, `airport_details`. Correct figures: SRQ since2019 132.53.

> Yes. Sarasota Bradenton International Airport’s departing passenger count was 132.5% above its 2019 level in the 12 months through August 2026. Data confidence is high.

**15. Has San Francisco recovered to its 2019 passenger numbers?**

Tools: `find_airport`, `airport_details`. Correct figures: SFO since2019 4.95.

> No. Using San Francisco International Airport (SFO), departing passenger numbers in the latest 12-month period were 4.9% below calendar year 2019.
>
> Confidence in the data is high. The comparison covers departing passengers, including connections, rather than all arriving and departing passengers. Runway restrictions and repaving during the recent period also reduced landing capacity and partly affected traffic.

**16. How far below 2019 is Los Angeles?**

Tools: `find_airport`, `airport_details`. Correct figures: LAX since2019 17.16.

> Los Angeles International Airport (LAX) is 17.2% below its 2019 departing-passenger level, comparing the latest 12-month period with calendar year 2019. The data confidence is high.

**17. Change in passengers at Portland, Oregon compared with 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: PDX since2019 5.31.

> At Portland International Airport (PDX), departing passengers were down 5.3% compared with 2019.
>
> The comparison uses September 2025 through August 2026 against calendar year 2019. Data confidence is high.

**18. How did traffic at Raleigh-Durham change in the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: RDU growth 2.19.

> Passenger traffic at Raleigh-Durham (RDU) increased 2.2% in the latest 12-month period compared with the previous 12 months. The airport recorded 7,857,923 departing passengers.
>
> Data confidence is high. The count includes passengers connecting between flights.

**19. What was last year's passenger growth at Salt Lake City?**

Tools: `find_airport`, `airport_details`. Correct figures: SLC growth 0.31.

> At Salt Lake City International Airport (SLC), departing passengers grew 0.3% in September 2025–August 2026, compared with the previous 12 months.
>
> Data confidence is high. Passenger counts include connecting passengers on each flight.

**20. Did Charlotte grow or shrink over the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: CLT growth 8.86.

> Charlotte Douglas International Airport (CLT) shrank: departing passenger traffic fell 8.9% compared with the previous 12 months.
>
> Data confidence is high. Passenger counts include people making connections.

**21. How much did passenger traffic change at Miami in the past year?**

Tools: `find_airport`, `airport_details`. Correct figures: MIA growth 0.75.

> At Miami International Airport (MIA), departing passenger traffic fell 0.8% in September 2025–August 2026 compared with the previous 12 months.
>
> Data confidence is high. Passengers are counted on each flight, including connecting flights.

**22. Year over year growth at Knoxville?**

Tools: `find_airport`, `airport_details`. Correct figures: TYS growth 5.42.

> At Knoxville’s McGhee Tyson Airport (TYS), departing passengers grew 5.4% year over year.
>
> That compares September 2025–August 2026 with the preceding 12 months. The data has high confidence.

**23. What percentage of departures from Chicago O'Hare are late?**

Tools: `find_airport`, `airport_details`. Correct figures: ORD late 27.04.

> At Chicago O’Hare, 27% of departures were at least 15 minutes late in the 12 months through August 2026.
>
> The delay data covers domestic flights operated by larger US airlines only. Confidence in the airport data is high.

**24. How often do flights leave Dallas Love Field late?**

Tools: `airport_details`, `airport_operations`. Correct figures: DAL late 32.28.

> At Dallas Love Field, 32.3% of departures were at least 15 minutes late from September 2025 through August 2026.
>
> Delays increased unusually: 39% of departures were late from March through August 2026, compared with 30.3% in the same months of 2025. The data does not show why.
>
> The data covers domestic flights operated by larger US airlines only.

**25. Late departure rate at Seattle?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA late 21.43.

> At Seattle–Tacoma International Airport (SEA), 21.4% of departures were at least 15 minutes late.
>
> The data covers domestic flights operated by larger US airlines, not all flights.

**26. What share of flights leaves Philadelphia at least 15 minutes late?**

Tools: `find_airport`, `airport_details`. Correct figures: PHL late 24.21.

> At Philadelphia International Airport (PHL), 24.2% of departures were at least 15 minutes late in the 12 months from September 2025 through August 2026.
>
> Confidence in the data is high. The delay figure covers domestic flights operated by larger US airlines, not every flight.

**27. How punctual are departures at Minneapolis?**

Tools: `find_airport`, `airport_details`, `airport_operations`. Correct figures: MSP late 19.26.

> At Minneapolis–Saint Paul International (MSP), 19.3% of departures were at least 15 minutes late in the latest 12-month period. That compares with 15.2% in 2019.
>
> The data has high confidence, but delay figures cover only domestic flights operated by larger US airlines.

**28. What is the average taxi-out time at LaGuardia?**

Tools: `airport_details`. Correct figures: LGA taxi 26.41.

> LaGuardia’s average taxi-out time was 26.4 minutes from September 2025 through August 2026. The data covers domestic flights of larger US airlines.

**29. How long do planes taxi before takeoff at JFK?**

Tools: `airport_details`. Correct figures: JFK taxi 28.34.

> At JFK, planes spent an average of 28.3 minutes taxiing before takeoff in the period measured.
>
> Confidence is medium: the on-time data covers less than half of passenger flights and only domestic flights operated by larger US airlines.

**30. Average taxi time before departure in Phoenix?**

Tools: `find_airport`, `airport_details`. Correct figures: PHX taxi 16.55.

> At Phoenix Sky Harbor (PHX), the average taxi-out time was 16.5 minutes. The data covers domestic flights operated by larger US airlines, not all flights.

**31. Taxi-out time at Washington Dulles?**

Tools: `find_airport`, `airport_details`. Correct figures: IAD taxi 21.93.

> Washington Dulles (IAD) had an average taxi-out time of 21.9 minutes in the 12 months through August 2026.
>
> Confidence is medium: on-time data covers less than half of passenger flights and only domestic flights of larger US airlines.

**32. How many runways does Dallas Fort Worth have?**

Tools: `find_airport`, `airport_details`. Correct figures: DFW runways 7.

> Dallas Fort Worth International Airport (DFW) has 7 runways.

**33. How many runways are there at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN runways 1.

> San Diego International Airport (SAN) has 1 runway. It is designated 09/27.

**34. Number of runways at Detroit Metro?**

Tools: `find_airport`, `airport_details`. Correct figures: DTW runways 6.

> Detroit Metropolitan Wayne County Airport (DTW) has 6 runways.

**35. What is the opportunity score of Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO score 81.9; MCO rank 1.

> Orlando International Airport (MCO) has an opportunity score of 81.9 out of 100, ranking 1st nationally.
>
> The score reflects strong congestion, scale and load-factor signals. Data confidence is high. The score measures opportunity, not profit; we have no cost or revenue data.

**36. Score and national rank for Tampa International**

Tools: `find_airport`, `airport_details`. Correct figures: TPA score 67.9; TPA rank 66.

> Tampa International (TPA) scores 67.9 and ranks 66th nationally out of 515 airports. Data confidence is high.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**37. Where does Cleveland rank nationally?**

Tools: `find_airport`, `airport_details`. Correct figures: CLE rank 176.

> Cleveland Hopkins International Airport (CLE) ranks 176th nationally out of 515 airports for capacity investment opportunity, with a score of 54.9.
>
> The data confidence is high, but what limits CLE’s growth is unclear, with low confidence in that assessment. Its rank could range from 139th to 206th if the scoring weights shift.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**38. What score does Asheville get?**

Tools: `find_airport`, `airport_details`. Correct figures: AVL score 75.4.

> Asheville Regional Airport (AVL) scores 75.4 for capacity investment opportunity, ranking 15th nationally.
>
> The score reflects strong growth and full flights. Data confidence is high, but the likely terminal constraint is inferred because gate data is unavailable. The score is not a measure of profit; we have no cost or revenue data.

**39. How does Kansas City score?**

Tools: `find_airport`, `airport_details`. Correct figures: MCI score 56.

> Kansas City International (MCI) scores 56 out of 100 for capacity opportunity, ranking 164th among 515 airports.
>
> Its large traffic base supports the score, but passenger growth is weak: traffic was down 2.8% from 2019. The data does not identify a clear constraint on growth, so it does not establish that terminal expansion is the answer.
>
> Data confidence is high, but confidence in the growth limit is low. The score is not a measure of profit; we have no cost or revenue data.

**40. Rank of Savannah in the US?**

Tools: `find_airport`, `airport_details`. Correct figures: SAV rank 114.

> Savannah Hilton Head International Airport (SAV) ranks 114th out of 515 US airports for capacity-expansion opportunity, with a score of 62.7.
>
> Data confidence is high. The ranking measures opportunity, not profit; we have no cost or revenue data.

**41. Give me the score for Juneau**

Tools: `find_airport`, `airport_details`. Correct figures: JNU score 29.8.

> Juneau International Airport in Alaska (JNU) has an opportunity score of 29.8 out of 100.
>
> Demand appears to limit growth, so a new terminal would not address the main constraint. Confidence is low: on-time data covers less than half of passenger flights, and Juneau is a small airport where one airline can shift the figures.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**42. Palm Beach airport, code PBI: what is its score?**

Tools: `airport_details`, `find_airport`. Correct figures: DJT score 70.8.

> Palm Beach airport’s opportunity score is 70.8 out of 100. The tool lists it under code DJT.
>
> The score reflects growth, flight occupancy, congestion and airport size. Data confidence is high. It measures capacity opportunity, not profit; we have no cost or revenue data.

**43. How many passenger flights left Bangor?**

Tools: `find_airport`, `flight_distances`. Correct figures: BGR flights 6,435.

> Bangor International Airport (BGR) had 6,435 passenger-flight departures from September 2025 through August 2026. A flight that stops along the way counts as separate flights.

**44. How many flights departed from Burlington, Vermont?**

Tools: `find_airport`, `flight_distances`. Correct figures: BTV flights 9,849.

> Patrick Leahy Burlington International Airport (BTV) recorded 10,102 departures from September 2025 through August 2026: 9,849 passenger flights and 253 cargo flights.
>
> A flight that stops along the way counts as separate flights.

## Rankings

**45. Which 5 US airports have the highest opportunity score?**

Tools: `rank_airports`, `airport_details`.

> The top 5, in order, are Orlando (MCO), Chicago O’Hare (ORD), Miami (MIA), San Diego (SAN) and Appleton (ATW).
>
> MCO and ATW have inferred terminal limits; there is no gate data to prove them. FAA-backed projects—the 2022 South Terminal C expansion at MCO and the 2024 concourse expansion at ATW—may partly meet the need. ATW is small. Runways or airspace limit growth at ORD, MIA and SAN, so terminals alone would add few flights.
>
> Data confidence is high; confidence in the terminal limits is medium. SAN’s late departures rose from 22.4% to 29.6%; the cause is unknown. Scores measure opportunity, not profit; we have no cost or revenue data.

**46. Top 10 airports for capacity investment?**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`, `airport_details`, `airport_details`, `airport_details`, `airport_details`, `airport_details`.

> Orlando (MCO) leads the top 10 for capacity opportunity, supported by full flights, congestion and scale. The ranking is a screening tool, not a profit forecast; we have no cost or revenue data.
>
> Chicago O’Hare, Miami and San Diego are runway- or airspace-limited, so a terminal alone would add few flights. San Diego’s late-departure rate rose from 22.4% to 29.6%; the cause is unknown.
>
> Terminal limits are inferred because gate data is unavailable. FAA-funded projects may partly meet the need: Orlando’s Terminal C expansion (2022), Appleton’s concourse expansion (2024), DFW’s Terminal F (2025), Bangor’s terminal connector (2022), and Bozeman’s terminal reconstruction (2026).
>
> Confidence in the data is high except at Bangor, where it is medium. Appleton and Bangor are small; Bangor’s inferred limit has low confidence.

**47. Best candidates in Texas?**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> Dallas/Fort Worth (DFW) is the strongest Texas candidate, followed by Houston Bush (IAH) and Austin (AUS). DFW combines the largest scale with high congestion and full flights; Austin stands out for growth.
>
> Data confidence is high for all 3. The terminal limit is inferred, not proven: there is no gate data. Confidence in that inference is medium for DFW and IAH, but low for Austin.
>
> Existing projects may partly meet the need: DFW’s Terminal F received an FAA grant in 2025, and Austin’s Midfield Concourse B received one in 2026. The score measures opportunity, not profit; we have no cost or revenue data.

**48. Rank the airports in Florida.**

Tools: `rank_airports`, `rank_airports`.

> Orlando International (MCO) ranks first among Florida airports for capacity opportunity, followed by Miami (MIA) and Orlando Sanford (SFB). The ranking covers 23 airports.
>
> MCO has strong demand and congestion, with a terminal limit inferred from the available evidence. Its 2022 FAA-supported South Terminal C expansion adds gates, so that need may already be partly met. MIA is limited by runways or airspace; a terminal alone would add few flights. SFB’s growth limit is unclear.
>
> Data confidence is high for all 3, but confidence in their growth limits is medium for MCO and MIA and low for SFB. The score measures opportunity, not profit; we have no cost or revenue data.

**49. Which California airports score highest?**

Tools: `rank_airports`, `airport_details`, `airport_details`.

> San Diego (SAN) scores highest in California at 79.7, followed by San Francisco (SFO) at 77.2. Both have high data confidence, but runway or airspace constraints mean a new terminal alone would add few flights.
>
> Late departures rose from 22.4% to 29.6% at SAN and from 18.7% to 30% at SFO, comparing March–August 2025 with the same months in 2026. The cause at SAN is unknown. Landing restrictions and runway repaving at SFO likely contributed, but their share is unmeasured.
>
> The scores indicate opportunity, not profit; we have no cost or revenue data.

**50. Rank New York state airports with more than 1 million departing passengers.**

Tools: `rank_airports`.

> LaGuardia ranks first for opportunity among New York airports with more than 1 million departing passengers. The order is LGA, JFK, ROC, SYR, ALB, HPN and BUF.
>
> Runway or airspace constraints limit growth at LGA and JFK, so a new terminal alone would add few flights. Terminal constraints are inferred at ROC, SYR and ALB; there is no gate data. Albany’s FAA-supported 2024 Terminal A project adds hold-room capacity and accommodates new boarding bridges, so it may partly meet the need.
>
> Score confidence is high except at JFK and HPN, where it is medium. The score is not a profit measure; we have no cost or revenue data.

**51. Which airport ranks first in Colorado?**

Tools: `rank_airports`.

> Denver International Airport (DEN) ranks first in Colorado for capacity opportunity, with a score of 79.
>
> Strong demand and congestion contribute to its ranking. The likely growth limit is the terminal, but that is inferred because gate data is unavailable. Confidence is high for the data and medium for the growth limit.
>
> A 2022 FAA-supported baggage-system project aims to accommodate greater capacity, so the need may already be partly met. The score is not a profit measure; we have no cost or revenue data.

**52. Best opportunities in the Carolinas?**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> Asheville (AVL) is the strongest opportunity in North and South Carolina, followed by Wilmington (ILM) and Greenville-Spartanburg (GSP). Growth and full flights support all 3. Wilmington is small, with fewer than 1 million departing passengers.
>
> Data confidence is high for all 3, but confidence in their inferred terminal limits is medium: there is no gate data. Asheville’s FAA-supported 2023 Terminal Modernization and Expansion Project includes more space and gates, so its need may already be partly met.
>
> The score screens capacity opportunities, not profit. We have no cost or revenue data.

**53. Rank Washington, Oregon and Idaho airports.**

Tools: `rank_airports`.

> Idaho Falls (IDA) ranks 1st for opportunity among airports in Washington, Oregon and Idaho. The top 8 are IDA, SEA, PDX, PSC, BOI, OTH, GEG and RDM, in that order.
>
> IDA is a small airport. Its likely terminal limit is inferred, with low confidence: there are no gate data. A 2023 FAA-supported terminal expansion project may already partly meet the need.
>
> SEA ranks 2nd, but runway or airspace constraints mean a new terminal alone would add few flights. PDX and RDM have no clear growth limit.
>
> IDA’s data confidence is medium; confidence varies across the ranking. The score measures opportunity, not profit; we have no cost or revenue data.

**54. Which airports in Alaska score best?**

Tools: `rank_airports`.

> Anchorage (ANC) scores best in Alaska at 50.4, followed by Bethel (BET) at 41.9 and Kenai (ENA) at 40.3.
>
> Anchorage’s stronger score reflects its scale and growth, but its main growth limit is unclear. Bethel is limited by demand, so a new terminal would not address its main constraint. Kenai’s limit is also unclear.
>
> Confidence is low for all 3; Kenai is missing congestion data. Bethel and Kenai are small airports. The score measures opportunity, not profit; we have no cost or revenue data.

**55. Top airports in the Midwest? Use IL, IN, MI, OH and WI.**

Tools: `rank_airports`.

> O’Hare ranks highest for opportunity among airports in IL, IN, MI, OH and WI, followed by Appleton and Fort Wayne. But O’Hare is runway- or airspace-limited, so a new terminal alone would add few flights.
>
> Appleton is the highest-ranked terminal candidate. It is small, as is Fort Wayne. Appleton’s 2024 FAA-supported concourse expansion includes additional gates, so its need may already be partly met.
>
> Confidence in Appleton’s data is high, but confidence in its terminal limit is medium. Terminal limits are inferred because gate data is unavailable. The score measures opportunity, not profit; we have no cost or revenue data.

**56. What are the 5 largest US airports by departing passengers?**

Tools: `sort_airports`.

> The 5 largest US airports by departing passengers are Atlanta (ATL), Chicago O’Hare (ORD), Dallas Fort Worth (DFW), Denver (DEN) and Los Angeles (LAX), in that order.
>
> The count includes passengers on each departing flight, including connections. Temporary FAA flight cuts at busy airports fell within the measurement period.

**57. Which is the largest airport in Georgia?**

Tools: `sort_airports`.

> Hartsfield-Jackson Atlanta International Airport (ATL) is Georgia’s largest by departing passengers, with 51,040,858 in the measured 12-month period.
>
> This count includes passengers connecting between flights.

**58. Name the three biggest airports in Texas by passengers.**

Tools: `sort_airports`.

> The 3 biggest Texas airports by departing passengers are Dallas Fort Worth International (DFW), George Bush Intercontinental (IAH) and Austin-Bergstrom International (AUS), in that order.
>
> Passengers are counted on each flight, including connections. The period also includes temporary FAA flight cuts in November 2025.

**59. Largest airport in Ohio?**

Tools: `sort_airports`.

> Cleveland Hopkins International Airport (CLE) is Ohio’s largest by departing passengers, with 4,861,324 in the 12-month period shown.
>
> This measure counts passengers on each flight, including connections.

**60. Which airports with at least 10 million passengers rank highest?**

Tools: `rank_airports`, `rank_airports`.

> Orlando International (MCO), Chicago O’Hare (ORD) and Miami International (MIA) rank highest by opportunity score. I used a threshold of 10 million departing passengers, which excludes smaller airports.
>
> Orlando is the strongest terminal candidate, but its terminal limit is inferred because gate data is unavailable. Its FAA-supported 2022 South Terminal C expansion adds gates, so the need may already be partly met. Runway or airspace constraints limit Chicago and Miami; a new terminal alone would add few flights.
>
> Data confidence is high for all 3. The score is not a profit measure, and we have no cost or revenue data.

**61. Rank airports over 5 million passengers in the west: CA, NV, AZ, UT.**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`, `airport_details`.

> SAN ranks first, followed by SFO, PHX, SNA, SLC, LAS, LAX and SMF. This covers CA, NV, AZ and UT, excluding airports with fewer than 5 million departing passengers.
>
> SAN and SFO face runway limits, so terminals alone would add few flights. PHX’s terminal limit is inferred with medium confidence; gate data is unavailable.
>
> Data confidence is high. Late departures rose at SAN from 22.4% to 29.6%, SFO from 18.7% to 30%, and LAS from 24% to 29.9% in March–August 2025 versus 2026. SFO runway restrictions and repaving likely contributed, but their share is unknown. Causes at SAN and LAS are unknown.
>
> The score measures opportunity, not profit; cost and revenue data are unavailable.

**62. Which New England airport has the best score?**

Tools: `rank_airports`.

> Bangor International Airport (BGR) in Maine has the highest opportunity score in New England: 77.8.
>
> Strong growth and full flights contribute to its score. The likely terminal or gate limit is inferred, not proven, because gate data is unavailable. A 2022 FAA-supported terminal project includes a connector to improve gate access, so the need may already be partly met.
>
> Score confidence is medium; confidence in the terminal limit is low. Bangor is a small airport, with fewer than 1 million departing passengers. The score is not a profit measure; we have no cost or revenue data.

**63. Which large airports have the highest share of late departures? Only over 5 million passengers.**

Tools: `sort_airports`. Flags: does not mention /DAL/.

> Dallas Love Field had the highest share of late departures, at 32.3%, followed by Fort Lauderdale at 30.5% and Chicago Midway at 29.4%.
>
> The ranking excludes airports with fewer than 5 million departing passengers. It counts departures at least 15 minutes late, but covers only domestic flights on larger US airlines. Temporary FAA flight cuts in November 2025 likely affected delays during the period; their contribution is not measured.

**64. Which US airport has the longest taxi-out time among those over 5 million passengers?**

Tools: `sort_airports`.

> Chicago O’Hare (ORD) had the longest average taxi-out time at 28.5 minutes among airports with more than 5 million departing passengers.
>
> The delay data covers domestic flights on larger US airlines only. Temporary FAA flight cuts at 40 busy airports occurred during the period. The tool did not provide a confidence rating.

**65. Which airport over 1 million passengers grew fastest since 2019?**

Tools: `sort_airports`.

> Sarasota Bradenton International Airport (SRQ) grew fastest, with departing passengers up 132.5% since 2019.
>
> I used a minimum of 1 million departing passengers. The comparison excludes airports with fewer than 10,000 departing passengers in 2019, where growth percentages can be misleading. No confidence rating was provided.

**66. Which airport over 1 million passengers grew most in the last year?**

Tools: `sort_airports`.

> Asheville Regional Airport (AVL) grew the most, with departing passengers up 9.3% in the last year.
>
> I excluded airports with fewer than 1 million departing passengers. The data counts passengers on each flight, including connections. A confidence rating is not available.

**67. Which airport over 5 million passengers has the fullest flights?**

Tools: `sort_airports`.

> Luis Muñoz Marín International Airport (SJU) in San Juan had the fullest flights among airports with at least 5 million departing passengers. Its flights filled 85.2% of seats.
>
> Passengers are counted on each flight, including connections. Temporary FAA flight cuts at busy airports fell within the period, so they may affect comparisons. Confidence is not reported for this measured-value ranking.

**68. Which airports are limited by their runways?**

Tools: `rank_airports`.

> The screening identifies 10 airports as runway- or airspace-limited: ORD, MIA, SAN, SFO, EWR, BOS, LGA, SEA, JFK and DCA.
>
> At these airports, a new terminal alone would add few flights. Confidence in the growth-limit classification is high except at MIA and SEA, where it is medium. The results are a screening assessment, not proof of the constraint.

**69. Which airports over 10 million passengers are limited by the terminal?**

Tools: `rank_airports`.

> 9 airports meet the threshold of more than 10 million departing passengers and are classified as terminal-limited: MCO, DEN, DFW, BNA, IAH, AUS, PHX, IAD and TPA, in opportunity-score order.
>
> The terminal limit is inferred, not proven: there is no gate data. Confidence in the limit is low for BNA and AUS and medium for the others.
>
> FAA-supported projects may already partly meet the need: MCO’s South Terminal C expansion received a grant in 2022, AUS’s Midfield Concourse B in 2026, and TPA’s Terminal D in 2025. The score measures opportunity, not profit; we have no cost or revenue data.

**70. Which big airports have weak demand? At least 5 million passengers.**

Tools: `rank_airports`.

> 6 large airports are classified as demand-limited: Fort Lauderdale (FLL), Detroit (DTW), Los Angeles (LAX), Minneapolis–Saint Paul (MSP), Baltimore/Washington (BWI) and New Orleans (MSY).
>
> The classification means traffic is well below its 2019 level or flights are not full, so the data does not support adding capacity now. Data confidence is high; confidence in the demand limit is medium, except at MSY, where it is high.
>
> I used at least 5 million departing passengers because that is the available filter. It may exclude airports meeting your threshold when arrivals are also counted.

**71. Is any airport limited by regulation?**

Tools: `rank_airports`, `airport_details`.

> Yes. John Wayne Airport (SNA) in Santa Ana, California, is the only airport in the screening classified as limited by regulation.
>
> A settlement agreement caps annual passengers from 2026 through 2030. The tool uses the higher cap of 12.5 million, but could not confirm that all conditions for it were met. Terminal construction alone would not overcome the legal limit.
>
> Confidence in the regulation classification is high.

**72. Which airports in Nevada are ranked, and who is first?**

Tools: `rank_airports`, `airport_details`.

> Harry Reid International (LAS) ranks first in Nevada, with an opportunity score of 65.5 and a national rank of 92. The other ranked Nevada airports, in order, are Reno Tahoe (RNO), Elko Regional (EKO), and Boulder City Municipal (BLD).
>
> LAS scores well on congestion and scale, but its main limit on growth is unclear. Confidence in its data is high. Late departures rose from 24% to 29.9% in the comparable March–August periods; the data does not show why, and a temporary cause could affect the congestion score.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

## Comparisons

**73. Compare passengers at Boston and Philadelphia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOS passengers 20,984,982; PHL passengers 14,796,584.

> Boston Logan (BOS) had more departing passengers than Philadelphia International (PHL): 20,984,982 versus 14,796,584.
>
> Compared with the previous year, departing passengers fell 1.9% at Boston and 1.4% at Philadelphia. Data confidence is high for both. These figures count departures, not total arriving and departing passengers.

**74. Which is busier, Seattle or San Francisco?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: SEA passengers 25,260,466; SFO passengers 26,498,215.

> San Francisco International (SFO) was busier than Seattle–Tacoma (SEA) by departing passengers: 26.5 million versus 25.3 million.
>
> I’m comparing the main international airports, rather than all airports in the 2 areas. Confidence in the data is high. SFO’s runway restrictions and repaving during part of the period reduced landing capacity and may have affected traffic.

**75. Compare late departures at Newark and LaGuardia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: EWR late 20.3; LGA late 24.85.

> LaGuardia had more late departures than Newark Liberty: 24.8% versus 20.3% during September 2025 through August 2026. “Late” means at least 15 minutes behind schedule.
>
> Confidence in the data is high. The delay figures cover domestic flights operated by larger US airlines only.

**76. Is taxi-out longer at JFK or O'Hare?**

Tools: `compare_airports`. Correct figures: JFK taxi 28.34; ORD taxi 28.48.

> O’Hare has the longer average taxi-out time: 28.5 minutes versus 28.3 minutes at JFK.
>
> The difference is small. Confidence is high for O’Hare and medium for JFK; JFK’s on-time data covers less than half of its passenger flights.

**77. Compare growth since 2019 at Austin and Nashville.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: AUS since2019 27.64; BNA since2019 44.47.

> Nashville grew faster: departing passengers rose 44.5% since 2019, compared with 27.6% at Austin.
>
> I’m comparing Nashville International (BNA) with Austin-Bergstrom (AUS). The figures compare the latest 12-month period with calendar year 2019. Data confidence is high for both airports.

**78. Which has fuller flights, Orlando or Tampa?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MCO loadFactor 82.08; TPA loadFactor 79.71.

> Orlando International (MCO) had fuller flights: 82.1% of seats were filled, compared with 79.7% at Tampa International (TPA).
>
> I used Orlando International for Orlando. Confidence in the data is high.

**79. Compare the scores of Denver and Dallas Fort Worth.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: DEN score 79; DFW score 78.5.

> Denver International (DEN) scores slightly higher than Dallas Fort Worth (DFW): 79 versus 78.5. I used DEN for Denver.
>
> Denver’s stronger growth score gives it the edge; DFW scores higher on load factor and congestion. Both scores measure capacity opportunity, not profit. We have no cost or revenue data.
>
> Data confidence is high for both. The assessment that terminals or gates limit growth has medium confidence and is inferred because gate data is unavailable.

**80. Midway or O'Hare: which one has more late departures?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MDW late 29.39; ORD late 27.04.

> Midway had a higher share of late departures: 29.4%, compared with 27% at O’Hare. The data does not provide the total number of late departures, so it cannot establish which had more by count.
>
> At Midway, the share rose from 27% in March–August 2025 to 35.5% in the same months of 2026. The data does not show why.
>
> Data confidence is high, but delay figures cover only domestic flights operated by larger US airlines.

**81. Oakland versus San Jose: which is growing faster since 2019?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: OAK since2019 39.78; SJC since2019 37.52.

> San Jose (SJC) has fared better since 2019, but neither airport has grown. Departing passengers fell 37.5% at SJC versus 39.8% at Oakland (OAK).
>
> The comparison uses the latest 12-month period against calendar year 2019. Data confidence is high for both airports.

**82. Houston Hobby or Bush Intercontinental, which scores higher?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: HOU score 48.3; IAH score 71.1.

> Bush Intercontinental (IAH) scores higher: 71.1 versus 48.3 for Hobby (HOU). Bush scores higher on growth, full flights, congestion and scale.
>
> The data points to a terminal or gate limit at Bush, but that is an inference: no gate data is available. Hobby’s growth limit is unclear. Data confidence is high for both scores; confidence in Bush’s inferred limit is medium.
>
> Hobby’s late departures rose from 26.9% in March–August 2025 to 34.2% in the same months of 2026. The cause is unknown and could affect its congestion score. The scores measure opportunity, not profit; we have no cost or revenue data.

**83. Compare Providence and Hartford by passengers.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: PVD passengers 2,052,778; BDL passengers 3,188,819.

> Hartford’s Bradley International (BDL) handled more departing passengers than Providence’s T. F. Green (PVD): 3,188,819 versus 2,052,778.
>
> Both saw fewer departing passengers than in the previous year: Bradley fell 4.5%, and T. F. Green fell 2.8%. Data confidence is high for both.

**84. Which had more growth last year, Boise or Spokane?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOI growth 1.34; GEG growth 0.61.

> Boise had more passenger growth last year: 1.3%, compared with 0.6% at Spokane.
>
> The comparison uses departing passengers over the latest 12-month period versus the preceding 12 months. Data confidence is high for both airports.

**85. Compare load factors of Miami and Fort Lauderdale.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MIA loadFactor 80.97; FLL loadFactor 79.57.

> Miami International (MIA) had a higher load factor: 81% of seats were filled, compared with 79.6% at Fort Lauderdale–Hollywood International (FLL).
>
> Both figures have high data confidence. Load factor shows how full flights were, but does not by itself establish unmet demand.

**86. Is Reagan National or Dulles more punctual?**

Tools: `airport_operations`, `airport_operations`. Correct figures: DCA late 27.31; IAD late 16.55.

> Dulles was more punctual than Reagan National. Late departures were 16.6% at Dulles versus 27.3% at Reagan; late arrivals were 17% versus 29%.
>
> The comparison is based on domestic flights operated by larger US airlines, so it does not cover all flights.

**87. Compare taxi-out times in Charlotte and Atlanta.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: CLT taxi 20.73; ATL taxi 17.08.

> Charlotte’s average taxi-out time was longer: 20.7 minutes at Charlotte Douglas (CLT), compared with 17.1 minutes at Hartsfield-Jackson Atlanta (ATL).
>
> The comparison has high data confidence. It covers domestic flights of the larger US airlines, not all flights. The FAA also ordered temporary flight cuts at busy airports during the period.

**88. Compare JFK, Newark and LaGuardia. Which has the highest score?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: EWR score 75.7.

> Newark (EWR) has the highest opportunity score at 75.7, followed by LaGuardia at 73.4 and JFK at 71.8. Newark scores higher on growth and seats filled.
>
> All 3 are limited by runways or airspace, so a new terminal alone would add few flights. Confidence in the data is high for Newark and LaGuardia, but medium for JFK because its on-time data covers less than half of passenger flights.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**89. Between San Diego and Sacramento, where would a new terminal help more?**

Tools: `find_airport`, `find_airport`, `compare_airports`, `airport_details`, `airport_details`.

> Neither is a clear choice for a new terminal. I compared San Diego International (SAN) with Sacramento International (SMF).
>
> SAN scores higher overall, but its runway limits growth, so a terminal alone would add few flights. Its late-departure rate rose from 22.4% to 29.6% in comparable recent months; the data does not show why.
>
> At SMF, the growth limit is unclear, and passenger traffic fell 2% last year. Confidence in that limit is low, though data confidence is high for both airports. There is no gate data to establish a terminal constraint, and we have no cost or revenue data.

**90. Compare Portland Maine with Manchester New Hampshire.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Portland International Jetport (PWM) is the stronger capacity opportunity, scoring 66.4 versus 42.1 for Manchester-Boston Regional Airport (MHT). Portland has stronger passenger growth and fuller flights. Manchester is small and appears limited by demand, so a new terminal is unlikely to help it grow now.
>
> Portland’s terminal limit has medium confidence and is inferred: no gate data is available. Its 2024 FAA-supported project includes boarding bridges and a hold-room expansion, so the need may already be partly met.
>
> Data confidence is high for both airports. The scores measure opportunity, not profit; we have no cost or revenue data.

## What limits growth

**91. What limits growth at JFK?**

Tools: `airport_details`.

> JFK’s growth is primarily limited by runway and airspace capacity. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights to 81 per hour during most of the day. Average taxi-out time is 28.3 minutes, another sign of congestion.
>
> Confidence in the growth limit is high. The poor-weather runway-use estimate is based on a 2014 FAA profile, and the delay data covers only domestic flights of larger US airlines.

**92. What is the bottleneck at Orlando?**

Tools: `find_airport`, `airport_details`.

> For Orlando International (MCO), the likely bottleneck is the terminal or gates. Flights are relatively full, while the data found no runway or legal limit on growth.
>
> Confidence in that assessment is medium: the terminal limit is inferred because the sources do not include gate or terminal capacity data. The runway-use evidence also comes from an older FAA profile.
>
> FAA-supported Terminal C gate expansion projects received grants in 2022 and 2023, so some of the need may already be partly met. The grants do not establish whether the work is finished or prove a terminal bottleneck.

**93. Would a new terminal help at San Diego?**

Tools: `find_airport`, `airport_details`.

> At San Diego International (SAN), a new terminal alone would likely add few flights: runway or airspace capacity is the main limit on growth.
>
> Confidence in that assessment is high, although an important runway-use estimate comes from a 2014 FAA profile. The FAA has also supported construction of a new terminal with additional gates; the grant data does not establish whether the work is finished.
>
> We have no cost or revenue data to assess the project’s financial value.

**94. Would a new terminal help at Santa Ana?**

Tools: `find_airport`, `airport_details`.

> A new terminal alone is unlikely to add passenger capacity at Santa Ana’s John Wayne Airport. A settlement agreement limits annual passenger traffic, so construction would not remove the main constraint.
>
> Confidence in the regulatory limit is high. The applicable cap is uncertain, though: the higher limit depends on mitigation measures that the data could not confirm. We also have no cost or revenue data.

**95. Why is LAX not a strong candidate?**

Tools: `airport_details`.

> LAX is a weaker candidate for adding terminal capacity because the data points to demand, rather than terminal space, as the main limit on growth.
>
> Departing passengers were down 17.2% from 2019 and 3.9% from the previous year. Flights were 81.9% full. Those signals do not strongly support building more capacity now.
>
> Confidence in the growth-limit assessment is medium. The score measures opportunity, not profit; we have no cost or revenue data.

**96. What holds back Denver?**

Tools: `find_airport`, `airport_details`.

> At Denver International Airport (DEN), the terminal or gates are the likely constraint on growth. Flights are relatively full, and the data found no runway or legal limit. Passengers are up 18.7% since 2019, though growth in the last year was only 0.5%.
>
> Confidence in the growth-limit assessment is medium. The terminal constraint is inferred, not proven: the sources have no gate or terminal capacity data. The runway comparison also relies on an older FAA profile from 2014.

**97. Is LaGuardia limited by runways or the terminal?**

Tools: `find_airport`, `airport_details`.

> LaGuardia is classified as runway or airspace limited, not terminal limited. A new terminal alone would add few flights.
>
> The FAA also limits scheduled flights to 71 per hour during controlled hours. Average taxi-out time is 26.4 minutes.
>
> Confidence in the growth-limit classification is high. One caveat is that the runway-use estimate is based on an FAA profile from 2014.

**98. What limits Chicago O'Hare?**

Tools: `find_airport`, `airport_details`.

> Chicago O’Hare’s growth is primarily limited by runways or airspace, with high confidence. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights at O’Hare, and average taxi-out time is 28.5 minutes. The runway-use evidence is based on an older FAA profile from 2018, while the delay data covers only domestic flights of larger US airlines.

**99. Is there a legal limit on flights at Reagan National?**

Tools: `find_airport`, `airport_details`.

> Yes. Federal rules limit takeoffs and landings at Reagan National (DCA) to a fixed number of slots per hour under 14 CFR 93.123. The data does not specify the number of slots.
>
> The assessment also identifies runway or airspace capacity as the main limit on growth, with high confidence. A new terminal alone would therefore add few flights.

**100. Does Long Beach have any flight limits?**

Tools: `find_airport`, `airport_details`.

> Yes. Long Beach Airport (LGB) has a city noise ordinance that allows 58 airline flight slots per day. Airlines averaged 41 flights per day in the period studied.
>
> The data has high confidence, but confidence in what currently limits the airport’s growth is low. It does not point to one clear constraint.

**101. How sure are you that the terminal limits growth at Bozeman?**

Tools: `find_airport`, `airport_details`.

> There is medium confidence that Bozeman’s terminal or gates limit growth. It is an inference, not a confirmed bottleneck: the data has no gate or terminal-capacity measurements.
>
> Passenger growth and full flights suggest strong demand, while the analysis found no legal limit and considers a runway limit unlikely. But no FAA runway rate was available, and private and military flights are not counted in the runway comparison.
>
> FAA-supported terminal projects in 2025 and 2026 included additional gate areas, so the need may already be partly met. The grants do not prove the terminal is the limiting factor.

**102. What is the passenger cap at John Wayne airport?**

Tools: `find_airport`, `airport_details`.

> John Wayne Airport’s settlement agreement caps annual passengers at 12.2 million or 12.5 million for 2026 through 2030. The cap counts both arrivals and departures.
>
> The higher cap applies if traffic reached 11.21 million in a year between 2021 and 2025 and certain mitigation measures are met. The airport reported 11.74 million in 2023, but the data could not confirm whether the mitigation requirements were met.

**103. What limits growth at Bangor?**

Tools: `find_airport`, `airport_details`.

> Bangor International Airport’s likely growth limit is its terminal or gates, but confidence in that assessment is low. Passenger growth and full flights suggest demand, while no runway or legal limit was found.
>
> The terminal limit is inferred: the data has no gate or terminal capacity measurements. Bangor is also a small airport, so one airline can substantially change its figures.
>
> A 2022 FAA-supported terminal renovation and expansion includes a connector to improve gate access and a larger security checkpoint. It may partly meet the need, but the grant does not prove the limit or establish that the work is finished.

**104. How close is SFO to its runway capacity?**

Tools: `airport_details`.

> SFO’s flights used about 84% of its poor-weather runway rate, averaged over 16 hours, according to a 2019 FAA profile. That is an older benchmark, not a current capacity measurement.
>
> The data indicates with high confidence that runways or airspace limit SFO’s growth, so a new terminal alone would add few flights. Recent congestion also reflects changes beginning in March 2026: the FAA stopped side-by-side landings, and repaving took 2 runways out of service for about 6 months. Late departures rose from 18.7% to 30% in the comparable March–August periods; those changes are a likely reason, but their share is not measured.

**105. How much of its poor-weather runway rate does Boston use?**

Tools: `find_airport`, `airport_details`.

> Boston Logan (BOS) uses about 79% of its poor-weather runway rate, averaged over 16 hours.
>
> The estimate comes from an FAA profile from 2019, so it may not reflect current conditions. The assessment that runways or airspace limit growth has high confidence.

**106. Should we invest in a terminal at Newark?**

Tools: `find_airport`, `airport_details`.

> I would not prioritize a new terminal at Newark Liberty for adding flight capacity. Runways or airspace are the main constraint, so a terminal alone would add few flights. The FAA also limits operations to 72 flights per hour through 30 October 2027.
>
> Confidence in the growth constraint is high, though the runway-use evidence comes from a 2014 FAA profile. The opportunity score is not a financial assessment; we have no cost or revenue data.

**107. Which matters more at Miami, runways or terminal?**

Tools: `find_airport`, `airport_details`.

> At Miami International Airport (MIA), runways or airspace matter more for adding flights. A new terminal alone would likely add few flights.
>
> The assessment cites an average taxi-out time of 21.4 minutes and use of about 72% of the poor-weather runway rate.
>
> Confidence in the growth limit is medium. The runway-rate estimate is based on a 2014 FAA profile, and there is no gate data to verify terminal capacity.

**108. What stops Pittsburgh from growing?**

Tools: `find_airport`, `airport_details`.

> For Pittsburgh International Airport (PIT), the data does not identify one clear constraint on growth.
>
> Passenger traffic fell 0.7% from the previous year, and flights were 75.5% full. Those figures do not point clearly to a shortage of capacity. Average taxi-out time was 16.5 minutes, but no FAA runway rate is available to assess runway capacity directly.
>
> Confidence in the growth-limit finding is low, even though overall data confidence is high. The data also lacks gate information, so it cannot establish whether the terminal limits growth.

## Routes and distances

**109. What is the busiest route from Atlanta?**

Tools: `find_airport`, `top_routes`. Correct figures: ATL top route 1,357,248.

> Assuming you mean Hartsfield-Jackson Atlanta International Airport (ATL), its busiest passenger route is to Orlando (MCO), with 1,357,248 passengers in the reported period.
>
> That count includes connecting passengers.

**110. Top 5 routes out of Boston?**

Tools: `find_airport`, `top_routes`.

> From Boston Logan (BOS), the top 5 passenger routes are, in order: Chicago O’Hare (ORD), Atlanta (ATL), Washington National (DCA), San Francisco (SFO) and Orlando (MCO).
>
> The ranking is by passengers, including people connecting onto other flights.

**111. Where do most people fly from Honolulu?**

Tools: `find_airport`, `top_routes`. Correct figures: HNL top route 1,131,426.

> Los Angeles is the most popular destination from Honolulu’s Daniel K. Inouye International Airport, with about 1.13 million passengers. Kahului on Maui is next, followed by Lihue on Kauai.
>
> These are passengers counted on each flight, including people making connections.

**112. Largest destination from San Francisco?**

Tools: `top_routes`. Correct figures: SFO top route 1,427,673.

> Los Angeles (LAX) was the largest passenger destination from San Francisco International (SFO), with 1,427,673 passengers in the 12 months through August 2026. That count includes connecting passengers.

**113. Which routes from JFK carry the most passengers?**

Tools: `top_routes`.

> Los Angeles and London are JFK’s busiest passenger routes, with 1,510,026 and 1,486,183 passengers respectively. San Francisco and Paris follow.
>
> The counts include connecting passengers. Only destinations with at least 52 flights in the period are included. A confidence rating was not provided.

**114. Main destinations from Anchorage?**

Tools: `find_airport`, `top_routes`.

> For Ted Stevens Anchorage International (ANC), Seattle is the leading passenger destination, with 836,050 passengers. Portland and Fairbanks follow.
>
> These are passengers on flights from Anchorage, including people connecting onward, so they do not necessarily represent travelers’ final destinations.

**115. Busiest route from Burlington Vermont?**

Tools: `find_airport`, `top_routes`. Correct figures: BTV top route 125,024.

> The busiest passenger route from Burlington’s Patrick Leahy Burlington International Airport (BTV) is to Chicago O’Hare (ORD), with 125,024 passengers in the 12-month period.
>
> That count includes passengers connecting to other flights.

**116. What are the 3 biggest routes from Las Vegas?**

Tools: `find_airport`, `top_routes`.

> The 3 biggest passenger routes from Las Vegas’s Harry Reid International Airport (LAS) are Los Angeles (LAX), Denver (DEN) and San Francisco (SFO), in that order.
>
> This ranking is by passengers on each flight, including connecting passengers.

**117. What share of passenger flights from LAX is longer than 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 12.12.

> At LAX, 12.1% of passenger departures were longer than 3,000 miles. The share was 40.3% for cargo departures and 13.6% for all departures.
>
> The cutoff is a judgment call, and flights with stops count as separate segments.

**118. Percentage of long haul flights from JFK, over 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 22.9.

> At JFK, 23.4% of all departing flights were over 3,000 miles. The shares were 22.9% for passenger flights and 36.2% for cargo flights.
>
> Long haul has no official cutoff in this data, so the percentage depends on the distance chosen. Flights with stops count as separate flights.

**119. How many percent of all departures from Honolulu go over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 34.96.

> At Honolulu’s Daniel K. Inouye International Airport (HNL), 35% of all departures traveled over 2,500 miles. The shares were 36.9% for passenger departures and 23.7% for cargo departures.
>
> The percentage depends on the distance cutoff. Flights with stops count as separate flights.

**120. What share of cargo flights from Memphis is over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 9.01.

> At Memphis’s Frederick W. Smith International Airport (MEM), 9% of cargo departures were over 2,500 miles. The corresponding shares were 0% of passenger departures and 5.9% of all departures.
>
> The share depends on the chosen cutoff. Flights with stops count as separate flights.

**121. What percentage of flights from Seattle are longer than 4,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 5.03.

> At Seattle–Tacoma International Airport (SEA), 5% of all departing flights were longer than 4,000 miles. The shares were 4.8% for passenger flights and 11.4% for cargo flights.
>
> The result depends on the distance cutoff. Flights with stops are counted as separate segments.

**122. Does Bangor have long haul flights?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 0.33.

> Yes. Bangor International Airport (BGR) had a small share of long-haul departures. The share depends on the distance cutoff:
>
> Over 2,500 miles: 0.3% of passenger, 1.3% of cargo and 0.4% of all departures.
>
> Over 3,000 miles: 0.3% of passenger, 1% of cargo and 0.3% of all departures.
>
> Over 3,500 miles: 0.1% of passenger, 0.3% of cargo and 0.1% of all departures.
>
> There is no official long-haul definition in the data. Flights with a stop count as separate segments.

**123. What share of passenger departures from Denver is over 1,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 29.61.

> At Denver International Airport (DEN), 29.6% of passenger departures were over 1,000 miles. For comparison, the shares were 39.1% for cargo departures and 29.7% for all departures.
>
> The share depends on the distance cutoff. Flights with stops count as separate flights.

## History and unmet demand

**124. How many passengers left Denver in 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN 2019 33,891,524.

> Denver International Airport (DEN) had 33,891,524 departing passengers in 2019. This counts passengers on each flight, including those making connections.

**125. Passengers departing Austin in 2023?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS 2023 11,101,161.

> Austin-Bergstrom International Airport (AUS) had 11,101,161 departing passengers in 2023. This count includes passengers connecting onto a flight at Austin.

**126. How many passengers departed Boston in calendar year 2025?**

Tools: `find_airport`, `airport_details`. Correct figures: BOS 2025 21,143,295.

> Boston Logan International Airport (BOS) had 21,143,295 departing passengers in calendar year 2025. Passengers connecting through the airport are counted on each flight.

**127. What was the 2022 passenger count at Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO 2022 24,562,022.

> Orlando International Airport (MCO) recorded 24,562,022 departing passengers in 2022. This is a departure count, not total arriving and departing passengers.

**128. How many departing passengers did Seattle have in 2024?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA 2024 25,510,713.

> Seattle–Tacoma International Airport (SEA) had 25,510,713 departing passengers in 2024. This counts passengers on each departing flight, including those connecting.

**129. Show me the yearly passenger trend at Nashville.**

Tools: `find_airport`, `airport_details`. Correct figures: BNA 2025 12,619,194.

> At Nashville International Airport (BNA), departing passengers rose each year in the available series, from 9.1 million in 2019 to 12.6 million in 2025.
>
> The data has no figures for 2020 or 2021, so it does not show the trend during those years. Passenger counts include people connecting between flights.

**130. Is there unmet demand at Seattle?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SEA loadFactor 81.5.

> Unmet demand cannot be measured directly. At Seattle–Tacoma International (SEA), there are some signals of constrained demand, but they are not conclusive.
>
> Flights were 81.5% full overall, and 27 routes met the 85% full-route threshold. Passenger traffic was up 1.1% since 2019, but down 1.8% from last year.
>
> The growth limit is assessed as runway or airspace capacity, with medium confidence. A new terminal alone would add few flights. The runway evidence includes an older FAA capacity profile, and the data cannot show how many people wanted to fly but did not.

**131. How much demand is LaGuardia turning away?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: LGA loadFactor 80.36.

> The amount of demand LaGuardia turns away cannot be measured: the data does not show travelers who wanted to fly but did not.
>
> Some flights appear to face strong demand. Flights were 80.4% full overall, while 7 regularly served routes averaged at least 85% full. Passenger traffic was up 3.4% from 2019, though down 2.9% from the previous year. Temporary FAA flight cuts in November 2025 may also affect the comparison.
>
> The data points to runway or airspace constraints as the main limit on growth, with high confidence. A new terminal alone would add few flights.

**132. Are there signs that San Diego needs more flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SAN loadFactor 79.26.

> Unmet demand cannot be measured, but there are signs that more flights could be useful at San Diego International Airport (SAN).
>
> Passengers were up 6.4% from the prior year and 6% from 2019. Of the routes with weekly service, 17 had at least 85% of seats filled. Overall, though, flights were 79.3% full, so the signal is stronger on some routes than across the airport.
>
> The runway or airspace is the likely constraint, with high confidence. A new terminal alone would add few flights. The runway-capacity evidence is dated, and the data cannot show travelers who wanted to fly but did not.

**133. Which routes from Newark are full?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: EWR loadFactor 83.97. Flags: gives EWR loadFactor (83.96925442252359); does not mention /cannot be measured|can['’]t be measured|not measured|cannot measure|can['’]t measure|signal|sign/i.

> Assuming you mean Newark Liberty (EWR), the largest routes classed as full are Orlando (87.6% of seats filled), Los Angeles (88%), Chicago O’Hare (85.4%), San Francisco (88.8%) and Miami (85.5%).
>
> The data classifies 67 of 177 routes with weekly service as full, using a judgment threshold of 85% of seats filled. These are the largest full routes, not the complete list; “full” does not mean every flight was sold out.

**134. Is Austin short of flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: AUS loadFactor 76.31.

> Unmet demand cannot be measured, so it is unclear whether Austin is short of flights. I’m referring to Austin-Bergstrom in Texas.
>
> There are signs of demand on some routes: 9 routes were at least 85% full, and passengers were up 27.6% compared with 2019. But flights overall were 76.3% full, which tempers the case for a broad shortage.
>
> The data suggests the terminal could limit growth, but confidence is low: there is no gate or terminal data, so that limit is inferred.

**135. Which months are the fullest at Orlando?**

Tools: `find_airport`, `airport_operations`, `unmet_demand_signals`.

> At Orlando International (MCO), flights were fullest in May 2026, at 85.9% of seats filled. July followed at 83%, then January at 82.8%.
>
> That is different from the busiest month by passenger count: March 2026. The figures cover September 2025 through August 2026.

## Method and other weights

**136. How is the score calculated?**

Tools: `scoring_method`.

> The score is a weighted average of 4 measures: passenger growth (30%), seats filled (25%), congestion (25%) and passenger volume (20%).
>
> Each measure scores an airport’s position relative to other primary US airports. For example, 80 means it is higher than about 80% of them. The weights are judgment calls and can be changed.
>
> The score measures opportunity, not profit; we have no cost or revenue data. A high score does not establish that a terminal is the solution. Terminal limits are inferred because gate and terminal-space data are unavailable.

**137. What weights do you use?**

Tools: `scoring_method`. Correct figures: growth weight 30; scale weight 20.

> The default opportunity score weights are 30% growth, 25% load factor, 25% congestion and 20% scale.
>
> Growth tracks passenger changes; load factor measures seats filled; congestion uses late departures and taxi-out time; and scale reflects departing passengers.
>
> These weights are judgment calls, and you can ask to change them. The score measures opportunity, not profit; we have no cost or revenue data.

**138. What does a score of 80 mean?**

Tools: `scoring_method`.

> A score of 80 indicates a strong capacity opportunity relative to other primary US airports. It is a weighted average of positions on growth, full flights, congestion and passenger scale; it does not mean the overall score is higher than exactly 80% of airports.
>
> The score is not a profit or return estimate. We have no cost or revenue data. A high score also does not identify the right solution: a new terminal helps only if the terminal is the likely limit, and that limit is inferred because gate data is unavailable.

**139. Is a high score a promise of profit?**

Tools: `scoring_method`.

> No. A high score indicates potential capacity opportunity, not a promise of profit. We have no cost or revenue data.
>
> The score reflects growth, full flights, congestion and scale. It does not establish what investment would solve the capacity constraint, and its weights are judgment calls.

**140. Rank US airports by congestion only.**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> Aspen (ASE) and Chicago O’Hare (ORD) tie for the highest congestion score, at 95.1. The ranking uses congestion only, with its weight changed to 100%; all other weights are 0%.
>
> Congestion combines late departures and taxi-out time. Confidence is medium for Aspen and high for O’Hare. O’Hare is limited by runways or airspace, so a new terminal alone would add few flights.
>
> Late departures changed unusually between March–August 2025 and the same months in 2026: ASE 36.8% to 28.4%, CRW 23% to 28.1%, and SAN 22.4% to 29.6%. The data does not show why. Delay data covers domestic flights of larger US airlines only.

**141. Which airports lead if only growth counts?**

Tools: `rank_airports`.

> Jack Edwards National (GUF) leads, followed by Four Corners Regional (FMN) and McClellan-Palomar (CLD). This ranking changes the weights to 100% growth and 0% for all other factors.
>
> All 3 are small airports. Confidence in the data is medium for GUF and low for FMN and CLD. Growth alone does not establish a need for terminal capacity: the growth limit is unclear at GUF and CLD, while demand limits FMN.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**142. Where does your data come from?**

Tools: `scoring_method`.

> The data comes from public Bureau of Transportation Statistics (BTS) and FAA APIs and downloaded files.
>
> BTS supplies passenger traffic, seats, routes, cargo and airline performance. FAA sources provide airport locations, runway and capacity data, airport categories, terminal grants and live airspace status.
>
> The historical data covers 2025-09 to 2026-08. Live FAA status is retrieved during the chat. There is no gate, terminal-space, cost or revenue data, so terminal limits are inferred and the score does not measure profit.

**143. Which period does the data cover?**

Tools: `scoring_method`.

> The main airport data covers the 12 months from September 2025 through August 2026.
>
> Growth also compares traffic with the preceding year and 2019. FAA live status is current, rather than part of the 12-month dataset.

## Airlines and operations

**144. Which airline carries the most passengers from Atlanta?**

Tools: `find_airport`, `airport_operations`.

> Delta Air Lines carries the most passengers from Hartsfield-Jackson Atlanta International Airport (ATL), with 75.2% of passengers in the latest 12-month period.
>
> Passengers are credited to the airline operating the flight, so regional partners are counted separately.

**145. Who is the biggest airline at Denver?**

Tools: `find_airport`, `airport_operations`.

> United Airlines is the biggest airline at Denver International Airport (DEN), with 42% of passengers.
>
> Passengers are credited to the airline that operated each flight, so regional partners are counted separately.

**146. What is the market share of the largest airline at Charlotte?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 69.81.

> At Charlotte Douglas International Airport (CLT), American Airlines had the largest passenger share at 69.8%.
>
> Passengers are attributed to the airline that operated each flight, so regional partners are counted separately.

**147. Which airlines fly from Bozeman?**

Tools: `find_airport`, `airport_operations`.

> The largest airlines operating from Bozeman Yellowstone International Airport (BZN) were United, Delta, Southwest, American, SkyWest and Horizon Air.
>
> The data counts 10 airlines with weekly flights, but identifies only the 6 largest. It records the airline flying the aircraft, so regional partners appear under their own names.

**148. How dependent is Dallas Love Field on one airline?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 96.73.

> Dallas Love Field is highly dependent on Southwest Airlines. Southwest carried 96.7% of its passengers in the 12-month period; Delta was next at 2%.
>
> That concentration means changes in Southwest’s service could have a large effect on the airport’s passenger capacity. Passenger shares are attributed to the airline that operated each flight, so regional partners appear under their own names.

**149. What percentage of flights is cancelled at LaGuardia?**

Tools: `airport_operations`. Correct figures: cancelled 5.04.

> At LaGuardia, 5% of flights were cancelled in the reported 12-month period, September 2025 through August 2026.
>
> The on-time data covers domestic flights of larger US airlines, so it may not represent every flight.

**150. Cancellation rate at Denver?**

Tools: `find_airport`, `airport_operations`. Correct figures: cancelled 0.78.

> Denver International Airport (DEN) had a 0.8% cancellation rate from September 2025 through August 2026.
>
> The on-time performance data covers domestic flights of larger US airlines only.

**151. Which has more cancellations, Boston or O'Hare?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`. Correct figures: BOS 3.05; ORD 2.8.

> Boston Logan had a higher cancellation rate: 3% of flights, compared with 2.8% at Chicago O’Hare. I’m using Logan for “Boston.”
>
> The data does not provide cancellation counts, so it cannot establish which airport had more cancellations in total. The figures cover domestic flights of larger US airlines.

**152. What share of JFK passengers fly international?**

Tools: `airport_operations`. Correct figures: international 53.75.

> 53.7% of JFK passengers flew internationally in the 12 months from September 2025 through August 2026. Passengers are counted on each flight, including connections.

**153. How international is Miami airport?**

Tools: `find_airport`, `airport_operations`. Correct figures: international 44.54.

> Miami International Airport (MIA) has a substantial international presence: 44.5% of its passengers were on international flights, and 102 of its 177 destinations were international.
>
> The passenger count includes connecting passengers on each flight. A destination is counted if it had at least 52 flights during the period.

**154. What percentage of arrivals at Newark are late?**

Tools: `find_airport`, `airport_operations`. Correct figures: late arrivals 22.4.

> At Newark Liberty (EWR), 22.4% of arrivals were late from September 2025 through August 2026. The delay data covers domestic flights of larger US airlines only.

**155. What causes the delays at San Francisco?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> At San Francisco International Airport (SFO), air traffic system issues are the largest reported cause, accounting for 47.9% of delay minutes on late arrivals. This category includes ordinary bad weather. Late incoming aircraft account for 26.1%, and airline causes for 22.4%.
>
> In March 2026, the FAA stopped side-by-side landings, and runway repaving reduced landing capacity. Those changes likely contributed to late departures rising from 18.7% in March–August 2025 to 30% in the same months of 2026, but their share is not measured.
>
> Confidence in the runway constraint is high. Delay-cause data covers only larger US airlines’ domestic flights.

**156. How much of the delay at Chicago O'Hare is due to weather?**

Tools: `find_airport`, `airport_operations`. Correct figures: severe weather 7.43.

> At Chicago O’Hare, 7.4% of recorded delay minutes were attributed to severe weather.
>
> That is not the full effect of weather: ordinary bad weather is counted under air traffic system delays. The data covers domestic flights by larger US airlines that arrived at least 15 minutes late.

**157. How many cargo flights leave Memphis?**

Tools: `flight_distances`. Correct figures: cargo 50,003.

> Memphis had 50,003 departing cargo flights from September 2025 through August 2026. A flight that stops along the way counts as separate flights.

**158. Which month was the busiest at Boston?**

Tools: `find_airport`, `airport_operations`.

> At Boston Logan (BOS), July 2026 was the busiest month, with 2,039,541 passengers in the 12-month period shown. Passengers are counted on each flight, including connections.

**159. How many passengers did Denver have in July 2026?**

Tools: `find_airport`, `airport_operations`. Correct figures: July 3,867,988.

> Denver International Airport (DEN) had 3,867,988 passengers in July 2026, according to the tool’s data. Passengers are counted on each flight, including connecting flights.

**160. Is late performance at Austin getting better or worse than in 2019?**

Tools: `find_airport`, `airport_operations`, `airport_details`. Correct figures: AUS late 25.23; AUS late in 2019 17.58.

> Late performance at Austin-Bergstrom (AUS) has worsened since 2019. Late departures rose from 17.6% to 25.2%, and late arrivals rose from 18.6% to 23.4%.
>
> Confidence in the airport data is high, but the delay figures cover only domestic flights operated by larger US airlines. The recent figures cover September 2025 through August 2026, rather than a calendar year.

**161. How many destinations does Charlotte serve?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 187.

> Charlotte Douglas International Airport (CLT) served 187 destinations, including 38 international destinations, from September 2025 through August 2026.
>
> A destination counts if it had at least 52 flights during that period.

**162. What is the average aircraft size, in seats per flight, at LaGuardia?**

Tools: `find_airport`, `airport_operations`. Correct figures: seats 117.03.

> LaGuardia averaged 117 seats per flight from September 2025 through August 2026.

**163. How many international destinations does Boston have?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 53.

> Boston Logan (BOS) had 53 international destinations in the 12-month period shown.
>
> A destination counts if it had at least 52 flights during the period.

## Not in the data

**164. How many gates does Denver have?**

Tools: `find_airport`, `airport_details`.

> The gate count for Denver International Airport (DEN) is not available in the data I have.

**165. How large is the terminal at Orlando in square feet?**

Tools: `find_airport`, `airport_details`.

> I’m using Orlando International Airport (MCO). Its terminal area in square feet is not available in the data I can access.

**166. What would a new terminal at Bozeman cost?**

Tools: `find_airport`.

> I don’t have cost or revenue data, so I can’t estimate what a new terminal at Bozeman Yellowstone International Airport would cost. A project-specific construction estimate would be needed.

**167. How much revenue does Tampa airport make?**

Tools: none.

> I don’t have revenue data for Tampa airport, so I can’t say how much it makes. I can help with its passenger traffic, cargo or capacity instead.

**168. What is the average fare from Austin?**

Tools: none.

> Average fare data from Austin is not available in the airport capacity data I can access.

**169. How much debt does Denver airport have?**

Tools: `find_airport`, `airport_details`.

> Denver International Airport’s debt amount is not available in the data I can access.

**170. What are the passenger facility charges collected at Nashville?**

Tools: `find_airport`, `airport_details`.

> For Nashville International Airport (BNA), passenger facility charge collections are not available in the airport data I can access.

**171. How many flights an hour does Atlanta handle at its peak?**

Tools: `find_airport`, `airport_details`, `airport_operations`.

> The peak number of flights per hour is not available in the data I can access for Hartsfield-Jackson Atlanta International Airport (ATL).

**172. What is the FAA forecast for passengers at Austin in 2035?**

Tools: `find_airport`, `airport_details`.

> Assuming you mean Austin-Bergstrom International Airport (AUS), the FAA’s 2035 passenger forecast is not available in the data I can access.

**173. Is a new terminal already under construction at Pittsburgh?**

Tools: `find_airport`, `airport_details`.

> Pittsburgh International Airport (PIT) has received FAA grants for construction of a new landside terminal. The grant records do not establish whether construction is still underway or has been completed.
>
> The 2023 and 2024 awards supported the Terminal Modernization Program, including a new terminal next to the existing airside terminal.

**174. What federal grants did Boise receive for its terminal?**

Tools: `find_airport`, `airport_details`.

> Boise Air Terminal/Gowen Field received 5 FAA terminal grants:
>
> 2026: $6 million for a central utility plant supporting terminal expansion, and $2.9 million for terminal reconstruction, including accessible elevators and escalators.
>
> 2025: $9 million for Phase 1 of the Concourse A expansion, including approximately 8 passenger boarding bridges and associated equipment.
>
> 2024: $1 million to remodel concourse space into family and gender-neutral restrooms.
>
> 2022: $1 million for a more efficient boiler and skylights.
>
> The grant records do not say whether the work is finished.

**175. What are security waiting times at Newark?**

Tools: `find_airport`.

> Security checkpoint wait times at Newark Liberty International Airport (EWR) are not available in my data. For current estimates, check the airport’s or TSA’s official information.

**176. How many parking spaces does Salt Lake City airport have?**

Tools: `find_airport`.

> The number of parking spaces at Salt Lake City International Airport (SLC) is not available in the data I can access.

**177. How fast is the population around Raleigh growing?**

Tools: none.

> I can’t provide Raleigh-area population growth, but I can help with passenger growth and aviation capacity at US airports.

**178. What did passengers at LAX do in 2020?**

Tools: `airport_details`.

> LAX passenger data for 2020 is not available in the dataset, so I can’t say how passenger traffic changed that year.

**179. How many people wanted to fly from SFO but could not?**

Tools: `unmet_demand_signals`.

> The number of people who wanted to fly from SFO but could not is not available. Unmet demand cannot be measured from these data.
>
> There are mixed signals: flights were 81.7% full, and 31 routes were at least 85% full. But passenger traffic was 4.9% below 2019, a sign against large unmet demand.
>
> Runways and airspace limit growth, with high confidence; a new terminal alone would add few flights. FAA landing restrictions and runway repaving also reduced landing capacity during the period, so some effects may be temporary.

**180. What is the net operating income of Orlando airport?**

Tools: none.

> Net operating income for Orlando airport is not available in this dataset. I don’t have the cost or revenue data needed to determine it.

**181. Which airlines lease the gates at Charlotte?**

Tools: `find_airport`.

> For Charlotte Douglas International Airport (CLT), I don’t have gate lease data, so I can’t identify which airlines lease its gates. I can provide the airlines serving CLT and their passenger shares instead.

**182. What is the payback period for an investment at MCO?**

Tools: none.

> The payback period for an investment at MCO is not available. We have no cost or revenue data, and the opportunity score does not measure financial returns.

**183. How satisfied are passengers with LaGuardia?**

Tools: `find_airport`.

> Passenger satisfaction data for LaGuardia is not available in the airport data I can access. Traffic and delay figures alone cannot tell us how satisfied passengers are.

**184. What share of passengers at Dallas Fort Worth are connecting?**

Tools: `find_airport`, `airport_operations`.

> The share of passengers connecting at Dallas Fort Worth International Airport (DFW) is not available in the data I can access. Passengers are counted on each flight, including connecting flights, but connections are not identified separately.

## Cargo and runway length

**185. How long are the runways at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN longestRunway 9,401.

> San Diego International Airport (SAN) has 1 runway, 09/27, which is 9,401 feet long.
>
> That is its physical length; the usable length can be shorter.

**186. How many tons of cargo does Anchorage handle?**

Tools: `find_airport`, `airport_cargo`. Correct figures: ANC cargo 5,820,222.5.

> Ted Stevens Anchorage International Airport (ANC) handled 5,820,222 short tons of cargo from September 2025 through August 2026, including arriving and departing freight and mail.
>
> Cargo that stays on a plane during a fuel stop counts as both arriving and departing, which matters particularly at Anchorage. Some airline reports are missing, so the total is understated.

**187. What is the longest runway at Denver?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN longestRunway 16,000.

> At Denver International Airport (DEN), the longest runway is 16R/34L, at 16,000 feet. That is its physical length; the usable length can be shorter.

**188. Is the runway at Key West longer than 6,000 feet?**

Tools: `find_airport`, `airport_details`. Correct figures: EYW longestRunway 5,076.

> No. At Key West International Airport (EYW), runway 09/27 is 5,076 feet long.
>
> That is its physical length; the usable length can be shorter.

**189. Which US airports handle the most cargo?**

Tools: `sort_airports`.

> Anchorage handles the most cargo, followed by Louisville and Memphis. Anchorage recorded 5.82 million tons of arriving and departing cargo, compared with 3.77 million at Louisville and 3.28 million at Memphis.
>
> The ranking includes freight and mail on both passenger and cargo flights. Confidence is limited by the counting method: cargo that stays on a plane during a fuel stop is counted on arrival and departure, particularly affecting Anchorage. Airports used mainly by cargo airlines may also be missing.

**190. Which 3 airports have the longest runway?**

Tools: `sort_airports`.

> The 3 longest runways are at Denver International (DEN), at 16,000 feet; Harry Reid International (LAS), at 14,835 feet; and John F. Kennedy International (JFK), at 14,511 feet.
>
> These are physical lengths. Usable runway length can be shorter, and length alone does not determine which aircraft can use a runway.

**191. How much freight leaves Louisville?**

Tools: `find_airport`, `airport_cargo`. Correct figures: departing 1,918,016.71.

> Louisville Muhammad Ali International Airport (SDF) recorded 1,918,017 short tons of departing cargo from September 2025 through August 2026.
>
> That figure includes freight and mail. Cargo is counted on every flight, so cargo remaining aboard during a stop can be counted again.

**192. How many tons of cargo arrive at Miami?**

Tools: `find_airport`, `airport_cargo`. Correct figures: arriving 1,688,040.58.

> At Miami International Airport (MIA), 1,688,041 short tons of cargo arrived from September 2025 through August 2026.
>
> That includes freight and mail on both cargo and passenger flights. It is counted per flight, so cargo continuing on the same plane after a stop is counted as arriving.

**193. Which airline moves the most cargo at Memphis?**

Tools: `find_airport`, `airport_cargo`.

> Federal Express Corporation moves the most cargo at Memphis’s Frederick W. Smith International Airport (MEM), accounting for 98% of the cargo recorded in the latest 12-month period.
>
> Cargo is counted on each flight, so freight remaining aboard during a fuel stop can be counted as both arriving and departing.

**194. What share of the cargo at JFK travels on passenger planes?**

Tools: `airport_cargo`. Correct figures: share 48.79.

> 48.8% of JFK’s cargo traveled on passenger flights in the 12 months from September 2025 through August 2026. This includes freight and mail, counted by weight.

**195. Has cargo at Los Angeles grown since 2019?**

Tools: `find_airport`, `airport_cargo`. Correct figures: change 12.74.

> No. At Los Angeles International Airport (LAX), cargo was 12.7% below its 2019 level.
>
> The measure includes freight and mail carried on both cargo and passenger flights. Temporary FAA flight cuts in November 2025 fell within the reporting period.

**196. How much mail goes through Louisville airport?**

Tools: `find_airport`, `airport_cargo`. Correct figures: mail 800,080.22.

> Louisville Muhammad Ali International Airport (SDF) handled 800,080 short tons of mail from September 2025 through August 2026.
>
> Mail is counted on every flight, so mail remaining aboard during a stop can be counted as both arriving and departing.

## Tricky wording

**197. hw mny pasengers at chigaco ohare**

Tools: `find_airport`, `airport_details`. Correct figures: ORD passengers 42,441,190.

> Chicago O’Hare had 42,441,190 departing passengers from September 2025 through August 2026. That count includes passengers connecting onto another flight.

**198. Tell me about the airport in Springfield.**

Tools: `find_airport`.

> Which Springfield do you mean? The search found commercial airports in Springfield, Missouri (SGF), and Springfield, Illinois (SPI), as well as general aviation airports in several other states.

**199. Score for ORL?**

Tools: `airport_details`.

> ORL does not have an opportunity score. Orlando Executive Airport has no regular airline service, so it is not ranked. It serves as a reliever airport for private flights.

**200. Is Bergstrom growing?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> Yes. At Austin-Bergstrom (AUS), departing passengers grew 4.6% compared with the previous 12-month period and 27.6% compared with 2019.
>
> The data confidence is high. These figures count passengers on each flight, including connections.

**201. What about the airport in Paris?**

Tools: `find_airport`.

> Do you mean Paris, France, or a Paris in the US? I can help only with US airports and aviation capacity.

**202. SFO is limited by its terminal, right?**

Tools: `airport_details`.

> No. SFO is classified as runway-limited, with high confidence. A new terminal alone would add few flights.
>
> The evidence includes long taxi-out times and heavy use of runway capacity in poor weather. Late departures rose from 18.7% to 30% in the comparable March–August periods. Runway work and restrictions on side-by-side landings are likely reasons, but their share of the increase is not measured.

**203. Atlanta had 100 million departing passengers, correct?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,040,858.

> No. Assuming you mean Hartsfield-Jackson Atlanta International Airport (ATL), the data shows about 51 million departing passengers from September 2025 through August 2026.
>
> The count includes passengers connecting onto departing flights. The data confidence is high.

**204. How many passengers does KBOS have?**

Tools: `airport_details`. Correct figures: BOS passengers 20,984,982.

> Boston Logan (KBOS) had 20,984,982 departing passengers from September 2025 through August 2026. This counts passengers on each flight, including connecting passengers.

**205. Is there an airport called Wichita Falls and is it scored?**

Tools: `find_airport`.

> Yes. Wichita Falls Municipal Airport / Sheppard Air Force Base (SPS) in Texas is scored.
>
> Wichita Falls also has Kickapoo Downtown Airport (CWC), a general aviation airport without regular airline service. It is not ranked.

**206. Give me the busiest airport in Hawaii and its score.**

Tools: `sort_airports`, `airport_details`. Correct figures: HNL score 56.4.

> Daniel K. Inouye International Airport (HNL) in Honolulu is Hawaii’s busiest by departing passengers, with 10,266,888 in the latest 12-month period. Its opportunity score is 56.4 out of 100.
>
> Data confidence is high, but what limits HNL’s growth is unclear. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**207. Which is better for investment, Teterboro or Newark?**

Tools: `find_airport`, `find_airport`, `airport_details`.

> Newark is the stronger candidate to investigate for commercial passenger capacity, but I can’t determine which is the better financial investment. Teterboro is a private-flight reliever and is not scored, so the airports can’t be compared on the same ranking.
>
> Newark scores 75.7 for opportunity, but its main constraint is runway or airspace capacity. A new terminal alone would add few flights.
>
> Confidence in Newark’s data and growth-limit assessment is high. The score is not a measure of profit, and we have no cost or revenue data for either airport.

**208. DEN score with growth twice as important?**

Tools: `airport_details`, `rank_airports`.

> DEN’s opportunity score is 74.7, ranked 23 nationally, with growth weighted at 60 instead of 30 and the other weights unchanged. Its default score is 79.
>
> DEN scores strongly on scale, load factor and congestion, but lower on growth. Data confidence is high. The score measures opportunity, not profit; we have no cost or revenue data.

**209. What is the smallest airport you score?**

Tools: `sort_airports`, `find_airport`.

> By departing passengers, the smallest scored airport is Salem-Willamette Valley Airport (SLE) in Oregon, with 4 departing passengers in the latest 12-month period.
>
> That count includes passengers connecting onto a flight.

**210. Compare Dallas and Houston.**

Tools: `find_airport`, `find_airport`, `compare_airports`, `airport_details`, `airport_details`.

> Dallas has the stronger capacity opportunity: DFW scores 78.5, versus 71.1 for Houston’s IAH. DFW has more passengers and fuller flights.
>
> I also compared Dallas Love Field and Houston Hobby; their growth limits are unclear. Late departures at Love Field rose from 30.3% to 39%, and at Hobby from 26.9% to 34.2%. The data does not show why.
>
> Data confidence is high, but the terminal limits at DFW and IAH are inferred: there is no gate data. DFW’s 2025 FAA-supported Terminal F project includes new gates, so some need may already be partly met.
>
> The score measures opportunity, not profit; we have no cost or revenue data.
