# Survey of 210 questions: gpt-6.1-terra

Written by `npm run survey` on 2026-12-26. The answers are the model's own words. "Correct figures" were worked out from the raw data without the agent's tools. A flag means that a pattern did not match, so a person should read the answer.

208 of 210 answers have no flag.

## Single facts

**1. How many passengers departed from Atlanta in the last 12 months of data?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,040,858.

> At Hartsfield-Jackson Atlanta International Airport (ATL), 51,040,858 passengers departed from September 2025 through August 2026.
>
> Passengers are counted on each flight, including connections.

**2. How busy is Denver International, in departing passengers?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN passengers 40,219,855.

> Denver International had 40,219,855 departing passengers from September 2025 through August 2026. That is a large passenger volume.
>
> Confidence in the data is high. Passengers are counted on each flight, including connecting passengers.

**3. What was passenger traffic at Boise?**

Tools: `find_airport`, `airport_details`. Correct figures: BOI passengers 2,608,770.

> Boise Airport (BOI) had 2,608,770 departing passengers from September 2025 through August 2026. That was up 1.3% from the previous 12-month period.
>
> The data counts passengers on each flight, including connecting passengers. Data confidence is high.

**4. How many people flew out of Nashville?**

Tools: `find_airport`, `airport_details`. Correct figures: BNA passengers 13,206,097.

> Nashville International Airport (BNA) had 13,206,097 departing passengers from September 2025 through August 2026. That includes connecting passengers. The data confidence is high.

**5. Departing passengers at Honolulu?**

Tools: `find_airport`, `airport_details`. Correct figures: HNL passengers 10,266,888.

> Honolulu’s Daniel K. Inouye International Airport (HNL) had 10,266,888 departing passengers from September 2025 through August 2026.
>
> The figure counts passengers on each flight, including connecting passengers. Data confidence is high.

**6. How big is Bozeman airport?**

Tools: `find_airport`, `airport_details`. Correct figures: BZN passengers 1,498,077.

> Bozeman Yellowstone International Airport (BZN) had about 1.5 million departing passengers in the 12 months through August 2026. It has 4 runways; the longest is 8,994 feet.
>
> It has about 12 gates, based on OpenStreetMap rather than a confirmed published count. That count does not show how full the terminal building is. The passenger data has high confidence.

**7. What is the load factor at JFK?**

Tools: `airport_details`. Correct figures: JFK loadFactor 81.89.

> JFK’s load factor was 81.9% for September 2025 through August 2026, meaning that share of available seats was filled.

**8. How full are flights leaving Las Vegas?**

Tools: `find_airport`, `airport_details`. Correct figures: LAS loadFactor 78.76.

> Flights leaving Harry Reid International Airport (LAS) were 78.8% full on average over the latest 12-month period. Data confidence is high.
>
> That is an average across flights; individual flights may be fuller or emptier.

**9. What share of seats is filled at Newark?**

Tools: `find_airport`, `airport_details`. Correct figures: EWR loadFactor 83.97.

> At Newark Liberty International Airport (EWR), 84% of seats were filled during September 2025 through August 2026.

**10. How full are planes departing from Spokane?**

Tools: `find_airport`, `airport_details`. Correct figures: GEG loadFactor 78.31.

> At Spokane International Airport (GEG), departing planes were 78.3% full on average during the 12 months through August 2026. The data confidence is high.

**11. Load factor for Tampa please**

Tools: `find_airport`, `airport_details`. Correct figures: TPA loadFactor 79.71.

> Tampa International Airport (TPA) had a 79.7% load factor: flights were about 79.7% full over the 12-month period.
>
> Data confidence is high.

**12. How full are the flights out of Fairbanks?**

Tools: `find_airport`, `airport_details`. Correct figures: FAI loadFactor 70.6.

> At Fairbanks International Airport (FAI), departing passenger flights were 70.6% full on average from September 2025 through August 2026.
>
> Overall data confidence is medium.

**13. How much did Austin grow since 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> At Austin-Bergstrom International Airport in Texas, departing passengers grew 27.6% compared with 2019. The comparison uses the 12 months from September 2025 through August 2026 against calendar year 2019.

**14. Is Sarasota above its 2019 passenger level, and by how much?**

Tools: `find_airport`, `airport_details`. Correct figures: SRQ since2019 132.53.

> Yes. Sarasota Bradenton International (SRQ) had 132.5% more departing passengers from September 2025 through August 2026 than in calendar year 2019.
>
> The data confidence is high. The comparison counts departing passengers, including those making connections.

**15. Has San Francisco recovered to its 2019 passenger numbers?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SFO since2019 4.95.

> No. At San Francisco International Airport (SFO), passenger traffic was 4.9% below its 2019 level in the 12 months from September 2025 through August 2026.
>
> That comparison reflects a period when runway work and restrictions reduced landing capacity, which may have held traffic down.

**16. How far below 2019 is Los Angeles?**

Tools: `find_airport`, `airport_details`. Correct figures: LAX since2019 17.16.

> At Los Angeles International Airport (LAX), departing passengers were 17.2% below 2019 levels in the latest 12-month period.
>
> The comparison is with calendar year 2019. The data confidence is high.

**17. Change in passengers at Portland, Oregon compared with 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: PDX since2019 5.31.

> At Portland International Airport (PDX), departing passengers were 5.3% below 2019 levels.
>
> That compares September 2025–August 2026 with calendar year 2019. The data confidence is high.

**18. How did traffic at Raleigh-Durham change in the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: RDU growth 2.19.

> Raleigh-Durham’s departing passenger traffic rose 2.2% in the latest 12-month period, compared with the preceding 12 months. It recorded about 7.86 million departing passengers.
>
> The data confidence is high. Passenger counts include people connecting between flights.

**19. What was last year's passenger growth at Salt Lake City?**

Tools: `find_airport`, `airport_details`. Correct figures: SLC growth 0.31.

> Departing passengers at Salt Lake City International Airport (SLC) grew 0.3% in the 12 months through August 2026, compared with the previous 12 months.
>
> The data has high confidence. Passengers are counted on each flight, including connections.

**20. Did Charlotte grow or shrink over the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: CLT growth 8.86.

> Charlotte Douglas International Airport (CLT) shrank: departing passengers fell 8.9% compared with the previous 12 months.
>
> Confidence in the data is high. The passenger count includes people connecting between flights.

**21. How much did passenger traffic change at Miami in the past year?**

Tools: `find_airport`, `airport_details`. Correct figures: MIA growth 0.75.

> At Miami International Airport (MIA), departing passenger traffic fell 0.8% in the 12 months through August 2026 compared with the preceding 12 months.
>
> The data has high confidence. It counts passengers on each flight, including connections.

**22. Year over year growth at Knoxville?**

Tools: `find_airport`, `airport_details`. Correct figures: TYS growth 5.42.

> At McGhee Tyson Airport (TYS), serving Knoxville, Tennessee, departing passengers grew 5.4% year over year for September 2025 through August 2026.
>
> Data confidence is high.

**23. What percentage of departures from Chicago O'Hare are late?**

Tools: `find_airport`, `airport_details`. Correct figures: ORD late 27.04.

> 27% of departures from Chicago O’Hare were at least 15 minutes late from September 2025 through August 2026.
>
> The delay data covers domestic flights of larger US airlines only.

**24. How often do flights leave Dallas Love Field late?**

Tools: `find_airport`, `airport_details`. Correct figures: DAL late 32.28.

> At Dallas Love Field, 32.3% of departures were at least 15 minutes late from September 2025 through August 2026.
>
> Delays increased in the latest 6-month comparison: 39% of departures were late from March through August 2026, versus 30.3% in the same months of 2025. The data does not show why.
>
> The delay data covers domestic flights operated by larger US airlines only.

**25. Late departure rate at Seattle?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA late 21.43.

> At Seattle–Tacoma International Airport (SEA), 21.4% of departures were at least 15 minutes late during September 2025 through August 2026.
>
> The delay data covers domestic flights operated by larger US airlines. Data confidence is high.

**26. What share of flights leaves Philadelphia at least 15 minutes late?**

Tools: `find_airport`, `airport_details`. Correct figures: PHL late 24.21.

> At Philadelphia International Airport (PHL), 24.2% of departures were at least 15 minutes late.
>
> The figure covers domestic flights operated by larger US airlines, not every flight. Data confidence is high.

**27. How punctual are departures at Minneapolis?**

Tools: `find_airport`, `airport_details`. Correct figures: MSP late 19.26.

> At Minneapolis–Saint Paul International Airport (MSP), 19.3% of departures were at least 15 minutes late over the latest 12-month period.
>
> Confidence in the airport data is high. The delay figures cover domestic flights operated by larger US airlines, not every departure.

**28. What is the average taxi-out time at LaGuardia?**

Tools: `find_airport`, `airport_details`. Correct figures: LGA taxi 26.41.

> LaGuardia’s average taxi-out time was 26.4 minutes from September 2025 through August 2026. The data covers domestic flights operated by larger US airlines.

**29. How long do planes taxi before takeoff at JFK?**

Tools: `airport_details`. Correct figures: JFK taxi 28.34.

> At JFK, planes taxi out for an average of 28.3 minutes before takeoff.
>
> Confidence is medium: the on-time data covers less than half of passenger flights and only domestic flights operated by larger US airlines.

**30. Average taxi time before departure in Phoenix?**

Tools: `find_airport`, `airport_details`. Correct figures: PHX taxi 16.55.

> At Phoenix Sky Harbor (PHX), the average taxi-out time was 16.5 minutes.
>
> The data covers domestic flights operated by larger US airlines. Confidence in the airport’s data is high.

**31. Taxi-out time at Washington Dulles?**

Tools: `find_airport`, `airport_details`. Correct figures: IAD taxi 21.93.

> Washington Dulles (IAD) had an average taxi-out time of 21.9 minutes.
>
> Confidence is medium: on-time data covers less than half of passenger flights and includes only domestic flights on larger US airlines.

**32. How many runways does Dallas Fort Worth have?**

Tools: `find_airport`, `airport_details`. Correct figures: DFW runways 7.

> Dallas Fort Worth International Airport (DFW) has 7 runways.

**33. How many runways are there at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN runways 1.

> San Diego International Airport (SAN) has 1 runway: 09/27. It is 9,401 feet long, according to FAA runway data.

**34. Number of runways at Detroit Metro?**

Tools: `find_airport`, `airport_details`. Correct figures: DTW runways 6.

> Detroit Metropolitan Wayne County Airport (DTW) has 6 runways.

**35. What is the opportunity score of Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO score 81.9; MCO rank 1.

> Orlando International Airport (MCO) has an opportunity score of 81.9, ranking 1st among 515 airports.
>
> The score reflects its scale, load factor, congestion and growth. Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**36. Score and national rank for Tampa International**

Tools: `find_airport`, `airport_details`. Correct figures: TPA score 67.9; TPA rank 66.

> Tampa International (TPA) scores 67.9 and ranks 66th nationally out of 515 airports.
>
> The score reflects opportunity for added capacity, not profit. Confidence in the data is high. The rank could range from 45th to 92nd if the weights shift. We have no cost or revenue data.

**37. Where does Cleveland rank nationally?**

Tools: `find_airport`, `airport_details`. Correct figures: CLE rank 176.

> Cleveland Hopkins International Airport (CLE) ranks 176th out of 515 US airports for capacity opportunity, with a score of 54.9.
>
> Its scale is a strength, but passenger growth has been weak. The data does not identify a clear limit on growth, so it does not establish whether a terminal expansion would help.
>
> Data confidence is high, but confidence in the growth limit is low. The score is not a measure of profit; we have no cost or revenue data.

**38. What score does Asheville get?**

Tools: `find_airport`, `airport_details`. Correct figures: AVL score 75.4.

> Asheville Regional Airport (AVL) scores 75.4 for capacity opportunity, ranking 15th nationally. The score reflects strong growth and load factor.
>
> Data confidence is high. The score measures opportunity, not profit; we have no cost or revenue data.

**39. How does Kansas City score?**

Tools: `find_airport`, `airport_details`. Correct figures: MCI score 56.

> Kansas City International Airport (MCI) scores 56 out of 100 for capacity opportunity, ranking 164th among 515 airports. Its scale is a strength, but growth is weaker.
>
> Confidence in the score is high. The main constraint on growth is unclear, however, so the data does not establish a case for terminal expansion. The score is not a profit forecast; we have no cost or revenue data.

**40. Rank of Savannah in the US?**

Tools: `find_airport`, `airport_details`. Correct figures: SAV rank 114.

> Savannah/Hilton Head International Airport (SAV) ranks 114th out of 515 US airports for capacity opportunity, with a score of 62.7.
>
> Data confidence is high. The airport’s likely terminal constraint has medium confidence and is inferred, not proven. A 2024 FAA grant supported a 4-gate terminal expansion, so the need may already be partly met.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**41. Give me the score for Juneau**

Tools: `find_airport`, `airport_details`. Correct figures: JNU score 29.8.

> Juneau International Airport in Alaska (JNU) has an opportunity score of 29.8 out of 100.
>
> Demand is the identified limit on growth, so a new terminal would not necessarily add useful capacity. Confidence is low: on-time data covers less than half of passenger flights, and Juneau is a small airport.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**42. Palm Beach airport, code PBI: what is its score?**

Tools: `airport_details`. Correct figures: DJT score 70.8.

> Palm Beach airport’s opportunity score is 70.8 out of 100. The tool identifies the airport as DJT rather than PBI.
>
> Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**43. How many passenger flights left Bangor?**

Tools: `find_airport`, `flight_distances`, `airport_operations`, `airport_details`. Correct figures: BGR flights 6,435.

> Bangor International Airport (BGR) had 6,435 departing passenger flights from September 2025 through August 2026. A flight that stops along the way counts as separate flights.

**44. How many flights departed from Burlington, Vermont?**

Tools: `find_airport`, `airport_operations`, `airport_details`, `flight_distances`. Correct figures: BTV flights 9,849.

> Patrick Leahy Burlington International Airport (BTV) had 10,102 departing flights from September 2025 through August 2026: 9,849 passenger flights and 253 cargo flights.

## Rankings

**45. Which 5 US airports have the highest opportunity score?**

Tools: `rank_airports`, `airport_details`.

> The top 5 are Orlando (MCO, 81.9), Chicago O’Hare (ORD, 81.7), Miami (MIA, 80.3), San Diego (SAN, 79.7) and Appleton (ATW, 79.1).
>
> Orlando and Appleton have inferred terminal limits; no source measures terminal fullness. Appleton is small, and its gates do not look full, at 2.5 departures per gate per day. FAA-backed gate expansions at Orlando in 2022 and Appleton in 2024 may partly meet the need. The other 3 face runway or airspace limits, so a terminal alone would add few flights.
>
> Score confidence is high. San Diego’s late departures rose from 22.4% to 29.6%; the cause is unknown. The score measures opportunity, not profit; we have no cost or revenue data.

**46. Top 10 airports for capacity investment?**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`, `airport_details`, `airport_details`, `airport_details`, `airport_details`, `airport_details`.

> Orlando (MCO) leads the top 10 for capacity opportunity. Chicago O’Hare, Miami and San Diego also rank highly, but runway or airspace constraints mean a terminal alone would add few flights.
>
> Terminal limits are inferred, not proven. Appleton and Bangor are small; Appleton’s gates do not look full, at 2.5 departures per gate per day.
>
> FAA-supported projects may already partly meet needs: MCO’s South Terminal C expansion (2022), Appleton’s concourse expansion (2024), DFW’s Terminal F (2025), Bangor’s terminal connector (2022), and Bozeman’s terminal reconstruction (2026).
>
> Score confidence is high except at Bangor, where it is medium. San Diego’s late departures rose from 22.4% to 29.6%; the cause is unknown. We have no cost or revenue data.

**47. Best candidates in Texas?**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> Dallas Fort Worth (DFW) is the top Texas candidate, followed by Houston Intercontinental (IAH) and Austin (AUS). All 3 have strong demand and an inferred terminal or gate constraint. Austin’s busy gates add support: they average 7.6 departures per day per gate.
>
> Existing projects may partly meet the need: DFW’s Terminal F received FAA support in 2025, and Austin’s Midfield Concourse B received support in 2026.
>
> Data confidence is high, but confidence in the terminal limits is medium: no source measures terminal fullness directly. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**48. Rank the airports in Florida.**

Tools: `rank_airports`, `rank_airports`.

> Orlando International (MCO) ranks first among the 23 Florida airports for capacity opportunity, followed by Miami International (MIA) and Orlando Sanford (SFB).
>
> MCO’s score has high confidence. Its terminal is the likely growth limit, but that limit is inferred: no source measures how full the terminal is. The FAA-supported 2022 South Terminal C expansion adds gates, so the need may already be partly met.
>
> MIA is constrained by runways or airspace, so a terminal alone would add few flights. SFB’s main constraint is unclear.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**49. Which California airports score highest?**

Tools: `rank_airports`, `airport_details`, `airport_details`.

> San Diego International (SAN) scores highest in California at 79.7, followed by San Francisco International (SFO) at 77.2. San Luis County Regional (SBP) is third at 67.
>
> SAN and SFO have high data confidence, but runway or airspace constraints limit growth at both. A new terminal alone would add few flights.
>
> Late departures rose from 22.4% to 29.6% at SAN and from 18.7% to 30% at SFO, comparing March–August in 2025 and 2026. SFO runway changes and repaving are a likely reason, though their share is unknown. SAN’s cause is unknown.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**50. Rank New York state airports with more than 1 million departing passengers.**

Tools: `rank_airports`.

> The opportunity ranking is LGA, JFK, ROC, SYR, ALB, HPN and BUF, in that order. Small airports were excluded.
>
> LGA and JFK rank highest, but runway or airspace limits mean a new terminal alone would add few flights. Terminal limits are inferred at ROC, SYR and ALB. ROC’s and SYR’s gates do not look full: they handle about 2.2 and 2 departures per gate per day, respectively. ALB’s 2024 Terminal A project adds hold-room capacity and may partly meet the need. HPN’s and BUF’s limits are unclear.
>
> Data confidence is high except at JFK and HPN, where it is medium. The score measures opportunity, not profit; we have no cost or revenue data.

**51. Which airport ranks first in Colorado?**

Tools: `rank_airports`.

> Denver International Airport (DEN) ranks first in Colorado for capacity opportunity, with a score of 79 and a national rank of 6.
>
> The likely growth limit is the terminal, though this is inferred: no source measures how full it is. A 2022 FAA-supported terminal project includes a baggage system intended to accommodate more passengers, so the need may already be partly met.
>
> Score confidence is high; confidence in the growth limit is medium. The score is not a measure of profit, and we have no cost or revenue data.

**52. Best opportunities in the Carolinas?**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`, `airport_details`.

> Asheville (AVL) ranks first in North and South Carolina, followed by Wilmington (ILM) and Greenville-Spartanburg (GSP).
>
> AVL combines strong growth and full flights. ILM has grown faster, but is small. GSP is the highest-ranked South Carolina airport.
>
> All 3 are terminal candidates, but that limit is inferred: no source measures terminal fullness. FAA-backed expansion projects at AVL in 2023 and GSP in 2026 may already partly meet the need.
>
> Data confidence is high for all 3; confidence in the terminal limits is medium. The score screens for capacity opportunity, not profit; we have no cost or revenue data.

**53. Rank Washington, Oregon and Idaho airports.**

Tools: `rank_airports`.

> Idaho Falls (IDA) ranks first for capacity opportunity across Washington, Oregon and Idaho, with a score of 77. The next airports are Seattle (SEA), Portland (PDX), Tri-Cities (PSC), Boise (BOI), Southwest Oregon (OTH), Spokane (GEG) and Redmond (RDM), in that order.
>
> IDA is small, with 372,450 departing passengers. Its terminal limit is inferred, with low confidence; its overall data confidence is medium. An FAA-supported 2023 terminal expansion project may already partly meet the need.
>
> SEA is limited by runways or airspace, so a terminal alone would add few flights. PDX’s limit is unclear. OTH has low data confidence.
>
> The score measures opportunity, not profit; we have no cost or revenue data.

**54. Which airports in Alaska score best?**

Tools: `rank_airports`.

> Anchorage (ANC) scores best in Alaska at 50.4, followed by Bethel, Kenai and Fairbanks.
>
> Anchorage’s growth constraint is unclear, so its score alone does not make it a clear terminal-expansion candidate. Bethel is limited by demand, which a new terminal would not resolve. Kenai and Fairbanks also have unclear growth constraints.
>
> Confidence is low for the first 3 airports and medium for Fairbanks. The score measures opportunity, not profit; we have no cost or revenue data.

**55. Top airports in the Midwest? Use IL, IN, MI, OH and WI.**

Tools: `rank_airports`.

> Chicago O’Hare ranks first among airports in IL, IN, MI, OH and WI, followed by Appleton and Fort Wayne.
>
> O’Hare’s growth is limited by runways or airspace, so a new terminal alone would add few flights. Appleton is a small airport and a potential terminal candidate, but its gates do not look full: they average 2.5 departures per day. Its 2024 FAA-supported concourse expansion may already partly meet the need.
>
> Confidence in Appleton’s score is high, but confidence in its terminal limit is low. Terminal limits are inferred, not directly measured. The score measures opportunity, not profit; we have no cost or revenue data.

**56. What are the 5 largest US airports by departing passengers?**

Tools: `sort_airports`.

> The 5 largest US airports by departing passengers are Atlanta (ATL), Chicago O’Hare (ORD), Dallas/Fort Worth (DFW), Denver (DEN), and Los Angeles (LAX), in that order.
>
> Atlanta had about 51 million departing passengers; Los Angeles had about 35.9 million. Passengers are counted on each flight, including connections.

**57. Which is the largest airport in Georgia?**

Tools: `sort_airports`.

> Hartsfield Jackson Atlanta International Airport (ATL) is Georgia’s largest airport by departing passengers, with about 51 million in the measured 12-month period. That count includes passengers connecting between flights.

**58. Name the three biggest airports in Texas by passengers.**

Tools: `sort_airports`.

> Texas’s 3 biggest airports by departing passengers are Dallas Fort Worth International (DFW), George Bush Intercontinental (IAH) in Houston, and Austin-Bergstrom International (AUS).
>
> Passengers are counted on each flight, including connections.

**59. Largest airport in Ohio?**

Tools: `sort_airports`.

> Cleveland Hopkins International Airport (CLE) is Ohio’s largest by departing passengers, with about 4.86 million in the 12-month period measured.
>
> The count includes passengers connecting onto another flight.

**60. Which airports with at least 10 million passengers rank highest?**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> Orlando (MCO) ranks highest among airports with at least 10 million departing passengers, followed by Chicago O’Hare, Miami, San Diego, Denver, Dallas Fort Worth, San Francisco and Nashville.
>
> Orlando’s likely terminal limit is inferred, not proven. Its FAA-supported 2022 Terminal C gate expansion may partly meet the need. O’Hare, Miami, San Diego and San Francisco are runway-limited; a terminal alone would add few flights.
>
> Data confidence is high. For March–August 2025 versus 2026, late departures rose from 22.4% to 29.6% at San Diego, 18.7% to 30% at San Francisco, and 25.8% to 33.4% at Nashville. San Francisco’s runway restrictions and repaving are a likely reason, but their share is unknown; the other causes are unknown.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**61. Rank airports over 5 million passengers in the west: CA, NV, AZ, UT.**

Tools: `rank_airports`.

> Among airports in CA, NV, AZ and UT with over 5 million departing passengers, the opportunity ranking is: SAN 79.7, SFO 77.2, PHX 69.8, SNA 65.9, SLC 65.8, LAS 65.5, LAX 65.2 and SMF 54.1.
>
> SAN and SFO lead, but runway or airspace limits mean a new terminal alone would add few flights. PHX is the highest-ranked terminal candidate; its terminal limit is inferred, not proven. SNA faces legal limits, while the data does not support more capacity at LAX now.
>
> Score data confidence is high. Temporary FAA flight cuts occurred during the period and may affect congestion results. The score is not profit: we have no cost or revenue data.

**62. Which New England airport has the best score?**

Tools: `rank_airports`.

> Bangor International Airport (BGR) in Maine has New England’s highest opportunity score, at 77.8. Strong growth and load-factor scores help put it first.
>
> The likely growth limit is the terminal, but that is inferred, not proven. A 2022 FAA-supported terminal expansion and connector project may already partly address the need. Bangor is also small, with 477,626 departing passengers.
>
> Score confidence is medium; confidence in the terminal limit is low. The score measures opportunity, not profit, and we have no cost or revenue data.

**63. Which large airports have the highest share of late departures? Only over 5 million passengers.**

Tools: `sort_airports`.

> Dallas Love Field (DAL) had the highest share of late departures at 32.3%, followed by Fort Lauderdale (FLL) at 30.5% and Chicago Midway (MDW) at 29.4%.
>
> The ranking excludes airports with fewer than 5 million departing passengers. “Late” means at least 15 minutes late. The data covers domestic flights on larger US airlines only, and the period included temporary FAA flight cuts at busy airports. No confidence rating is provided.

**64. Which US airport has the longest taxi-out time among those over 5 million passengers?**

Tools: `sort_airports`.

> Chicago O’Hare (ORD) had the longest average taxi-out time: 28.5 minutes. I excluded airports with fewer than 5 million departing passengers.
>
> The comparison covers domestic flights on larger US airlines only. Temporary FAA flight cuts at busy airports also fell within the period, limiting how representative it may be.

**65. Which airport over 1 million passengers grew fastest since 2019?**

Tools: `sort_airports`.

> Sarasota Bradenton International Airport (SRQ) grew fastest, with passenger growth of 132.5% since 2019.
>
> I excluded airports with fewer than 1 million departing passengers. Passengers are counted on each flight, including connections.

**66. Which airport over 1 million passengers grew most in the last year?**

Tools: `sort_airports`.

> Asheville Regional Airport (AVL) grew the most in the last year, with passenger growth of 9.3%.
>
> I used departing passengers for the threshold. Passenger counts include people making connections, and temporary FAA flight cuts at some airports fall within the period.

**67. Which airport over 5 million passengers has the fullest flights?**

Tools: `sort_airports`.

> San Juan’s Luis Muñoz Marín International Airport (SJU) had the fullest flights, with 85.2% of seats filled.
>
> I used departing passengers to define airport size and excluded airports below 5 million. SJU had about 6.5 million departing passengers. Connecting passengers are counted on each flight.
>
> The data does not provide a confidence level.

**68. Which airports are limited by their runways?**

Tools: `rank_airports`, `rank_airports`.

> The screening identifies 10 airports where runways or airspace limit growth: Chicago O’Hare (ORD), Miami (MIA), San Diego (SAN), San Francisco (SFO), Newark (EWR), Boston (BOS), LaGuardia (LGA), Seattle–Tacoma (SEA), JFK and Washington National (DCA).
>
> A new terminal alone would add few flights at these airports. Confidence in the growth-limit classification is high except at Miami and Seattle–Tacoma, where it is medium. The opportunity ranking is a screening tool, not a measure of profit; we have no cost or revenue data.

**69. Which airports over 10 million passengers are limited by the terminal?**

Tools: `rank_airports`.

> 9 airports meet the screen for at least 10 million departing passengers: MCO, DEN, DFW, BNA, IAH, AUS, PHX, IAD and TPA.
>
> A terminal limit is inferred, not proven: no source shows how full the terminal building is. BNA and AUS have busy gates, with 6.1 and 7.6 departures per gate per day, respectively. IAD’s gates do not look full, at 2.7.
>
> Data confidence is high except at IAD, where it is medium and confidence in the terminal limit is low. FAA-backed expansions at MCO, AUS and TPA may partly meet the need. The score measures opportunity, not profit; we have no cost or revenue data.

**70. Which big airports have weak demand? At least 5 million passengers.**

Tools: `rank_airports`, `unmet_demand_signals`, `unmet_demand_signals`, `unmet_demand_signals`, `unmet_demand_signals`, `unmet_demand_signals`, `unmet_demand_signals`.

> 6 airports met a threshold of at least 5 million departing passengers and were classified as limited by demand: Fort Lauderdale (FLL), Detroit (DTW), Los Angeles (LAX), Minneapolis–Saint Paul (MSP), Baltimore/Washington (BWI) and New Orleans (MSY).
>
> All had fewer passengers than in 2019, a sign against large unmet demand. New Orleans and Baltimore also had relatively low seat occupancy, at 73.2% and 75.4%, respectively. Unmet demand itself cannot be measured, and flight limits can also suppress traffic.
>
> Confidence in the demand classification is high for New Orleans and medium for the others. Adding terminal capacity would not address the identified limit. We have no cost or revenue data.

**71. Is any airport limited by regulation?**

Tools: `rank_airports`, `airport_details`.

> Yes. John Wayne Orange County International Airport (SNA) in California is the 1 airport classified as limited by regulation.
>
> A settlement agreement caps annual passengers at 12.2 million or 12.5 million from 2026 through 2030. The data uses the higher cap, but could not confirm that all required mitigation measures were met. Terminal construction alone would not overcome the legal limit.
>
> Confidence in the regulation classification is high.

**72. Which airports in Nevada are ranked, and who is first?**

Tools: `rank_airports`, `airport_details`.

> Harry Reid International (LAS) ranks first in Nevada, with an opportunity score of 65.5. It is followed by Reno Tahoe (RNO), Elko Regional (EKO) and Boulder City Municipal (BLD).
>
> Confidence in LAS’s data is high, but its main constraint on growth is unclear. Late departures rose from 24% to 29.9% in comparable months; the data does not show why.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

## Comparisons

**73. Compare passengers at Boston and Philadelphia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOS passengers 20,984,982; PHL passengers 14,796,584.

> Boston Logan (BOS) had more departing passengers than Philadelphia International (PHL): about 21.0 million versus 14.8 million in the 12 months through August 2026.
>
> Both declined from the prior year: Boston by 1.9% and Philadelphia by 1.4%. Confidence in the data is high. These are departing passenger counts, not total arrivals and departures.

**74. Which is busier, Seattle or San Francisco?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: SEA passengers 25,260,466; SFO passengers 26,498,215.

> San Francisco International (SFO) is busier by departing passengers than Seattle–Tacoma International (SEA): about 26.5 million versus 25.3 million in the latest 12-month period.
>
> I’ve compared the main airports serving each city. Data confidence is high for both; this comparison measures passengers, not flight movements or congestion.

**75. Compare late departures at Newark and LaGuardia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: EWR late 20.3; LGA late 24.85.

> LaGuardia had more late departures than Newark: 24.8% versus 20.3% over the 12-month period. Late means at least 15 minutes behind schedule.
>
> Confidence in the data is high. The delay figures cover domestic flights operated by larger US airlines only.

**76. Is taxi-out longer at JFK or O'Hare?**

Tools: `compare_airports`. Correct figures: JFK taxi 28.34; ORD taxi 28.48.

> Taxi-out is slightly longer at O’Hare: 28.5 minutes on average, versus 28.3 minutes at JFK.
>
> Confidence is high for O’Hare and medium for JFK, where on-time data covers less than half of passenger flights. The delay data covers domestic flights on larger US airlines only.

**77. Compare growth since 2019 at Austin and Nashville.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: AUS since2019 27.64; BNA since2019 44.47.

> Nashville International grew faster than Austin-Bergstrom: departing passengers were up 44.5% at Nashville versus 27.6% at Austin compared with 2019.
>
> The comparison uses the latest 12-month period against calendar year 2019. Data confidence is high for both airports.

**78. Which has fuller flights, Orlando or Tampa?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MCO loadFactor 82.08; TPA loadFactor 79.71.

> Orlando International (MCO) has fuller flights: 82.1% of seats were filled, compared with 79.7% at Tampa International (TPA).
>
> The data confidence is high for both airports. These are overall averages, so individual routes and flights can differ.

**79. Compare the scores of Denver and Dallas Fort Worth.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: DEN score 79; DFW score 78.5.

> Denver International (DEN) scores slightly higher than Dallas Fort Worth (DFW): 79 versus 78.5.
>
> Denver’s stronger growth score gives it the edge. DFW scores higher on load factor and congestion; both have the same scale score.
>
> Data confidence is high for both. The likely growth limit at both is the terminal, but that conclusion has medium confidence: terminal fullness is not directly measured. The scores indicate capacity opportunity, not profit; we have no cost or revenue data.

**80. Midway or O'Hare: which one has more late departures?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MDW late 29.39; ORD late 27.04.

> Midway had a higher share of late departures: 29.4%, compared with 27% at O’Hare. These figures don’t show which had the greater number of late flights.
>
> Midway’s late-departure rate rose from 27% in March–August 2025 to 35.5% in the same months of 2026. The data does not show why.
>
> Confidence is high, but the delay data covers domestic flights by larger US airlines only.

**81. Oakland versus San Jose: which is growing faster since 2019?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: OAK since2019 39.78; SJC since2019 37.52.

> San Jose (SJC) has fared better since 2019, though neither airport has grown. Departing passengers were down 37.5% at SJC, versus 39.8% at Oakland (OAK).
>
> The comparison uses the latest 12-month period against calendar year 2019. Data confidence is high for both airports.

**82. Houston Hobby or Bush Intercontinental, which scores higher?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: HOU score 48.3; IAH score 71.1.

> Bush Intercontinental (IAH) scores higher: 71.1 versus Hobby’s 48.3. Bush scores higher on growth, load factor, congestion and scale.
>
> Data confidence is high for both. Bush’s likely growth limit is its terminal, but that assessment has medium confidence and is inferred: no source shows how full the terminal is. Hobby’s growth limit is unclear.
>
> At Hobby, late departures rose from 26.9% to 34.2% in the comparable March–August periods; the data does not show why. The score measures capacity opportunity, not profit. We have no cost or revenue data.

**83. Compare Providence and Hartford by passengers.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: PVD passengers 2,052,778; BDL passengers 3,188,819.

> Hartford’s Bradley International (BDL) handled more departing passengers than Providence’s T. F. Green (PVD): about 3.19 million versus 2.05 million.
>
> Passenger traffic fell at both airports from the previous year: 4.5% at Bradley and 2.8% at T. F. Green.
>
> The data confidence is high for both airports. The figures count departing passengers, not total arrivals and departures.

**84. Which had more growth last year, Boise or Spokane?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOI growth 1.34; GEG growth 0.61.

> Boise had more growth in departing passengers: 1.3%, compared with 0.6% at Spokane International.
>
> Both figures compare the latest 12-month period with the preceding year. Data confidence is high for both airports.

**85. Compare load factors of Miami and Fort Lauderdale.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MIA loadFactor 80.97; FLL loadFactor 79.57.

> Miami International (MIA) had the higher load factor: 81% of seats were filled, compared with 79.6% at Fort Lauderdale-Hollywood (FLL).
>
> The comparison uses the latest 12-month period in the data. Data confidence is high for both airports. Load factor alone does not show whether either airport needs more terminal capacity.

**86. Is Reagan National or Dulles more punctual?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`, `compare_airports`. Correct figures: DCA late 27.31; IAD late 16.55.

> Dulles was more punctual than Reagan National for both departures and arrivals.
>
> At Dulles, 16.6% of departures and 17% of arrivals were late, compared with 27.3% and 29% at Reagan.
>
> Confidence is limited by coverage: the delay data covers domestic flights of larger US airlines only, and covers less than half of Dulles’s passenger flights.

**87. Compare taxi-out times in Charlotte and Atlanta.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: CLT taxi 20.73; ATL taxi 17.08.

> Charlotte Douglas (CLT) had a longer average taxi-out time than Atlanta Hartsfield-Jackson (ATL): 20.7 minutes versus 17.1 minutes.
>
> Confidence in the data is high. The delay data covers domestic flights operated by larger US airlines only.

**88. Compare JFK, Newark and LaGuardia. Which has the highest score?**

Tools: `compare_airports`. Correct figures: EWR score 75.7.

> Newark (EWR) has the highest opportunity score at 75.7, followed by LaGuardia at 73.4 and JFK at 71.8.
>
> Newark scores higher on growth and load factor, while LaGuardia and JFK score higher on congestion. All 3 are limited by runways or airspace, so a new terminal alone would add few flights.
>
> Confidence is high for Newark and LaGuardia, and medium for JFK because its on-time data covers less than half of passenger flights. The score is not a profit forecast; we have no cost or revenue data.

**89. Between San Diego and Sacramento, where would a new terminal help more?**

Tools: `find_airport`, `find_airport`, `compare_airports`, `airport_details`, `airport_details`.

> Neither is a clear choice for a new terminal. I’m comparing San Diego International (SAN) with Sacramento International (SMF).
>
> San Diego’s growth is limited by its runway or airspace, so a terminal alone would add few flights. Sacramento’s main growth limit is unclear; its passenger traffic fell 2% in the last year.
>
> Confidence in the runway limit at San Diego is high, but confidence in Sacramento’s limit is low. No source shows how full either terminal is. We also have no cost or revenue data.

**90. Compare Portland Maine with Manchester New Hampshire.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Portland International Jetport is the stronger capacity opportunity, scoring 66.4 versus 42.1 for Manchester-Boston Regional.
>
> Portland’s passengers are up 17.6% since 2019, and flights are 81.7% full. Its likely terminal constraint is inferred, not proven. A 2024 FAA-supported project included a hold-room expansion, so the need may already be partly met.
>
> Manchester’s passengers are down 23.1% since 2019. Demand, rather than terminal space, appears to limit growth, so a new terminal is unlikely to help now.
>
> Data confidence is high for both; confidence in the growth limits is medium. The scores measure opportunity, not profit; we have no cost or revenue data.

## What limits growth

**91. What limits growth at JFK?**

Tools: `airport_details`.

> Runway and airspace capacity limit growth at JFK. The FAA also limits scheduled flights to 81 per hour during most of the day. A new terminal alone would add few flights.
>
> Confidence in the growth limit is high. One caveat is that the runway-use estimate relies on a 2014 FAA profile.

**92. What is the bottleneck at Orlando?**

Tools: `find_airport`, `airport_details`.

> At Orlando International Airport (MCO), the likely bottleneck is the terminal or gates, rather than the runway or a legal limit. Confidence in that assessment is medium.
>
> The assessment is inferred: no source shows how full the terminal is. Passenger growth and full flights support it, while the runway-use evidence does not point to a runway limit.
>
> The FAA supported the South Terminal C expansion in 2022 and a Terminal C gate project in 2023. Those projects may already partly meet the need, though their completion status is not shown.

**93. Would a new terminal help at San Diego?**

Tools: `find_airport`, `airport_details`.

> At San Diego International Airport (SAN), a new terminal alone would likely add few flights. The main limit on growth is the runway, not the terminal.
>
> The assessment has high confidence. Flights use about 81% of the poor-weather runway rate, although that estimate relies on a 2014 FAA profile. Late departures rose from 22.4% to 29.6% in the comparable recent periods; the data does not show why.
>
> We have no cost or revenue data to assess financial returns.

**94. Would a new terminal help at Santa Ana?**

Tools: `find_airport`, `airport_details`.

> A new terminal alone is unlikely to add passenger capacity at Santa Ana’s John Wayne Airport (SNA). A settlement agreement limits annual passenger traffic, so construction would not remove the main constraint on growth.
>
> Confidence in the regulatory limit is high. The data uses a 12.5 million annual passenger limit, but could not confirm that all conditions for the higher limit were met. We have no cost or revenue data.

**95. Why is LAX not a strong candidate?**

Tools: `airport_details`.

> LAX is not a strong terminal expansion candidate because the data points to demand, rather than terminal space, as the main limit on growth. A new terminal would not necessarily address that limit.
>
> Departing passengers were down 17.2% from 2019 and 3.9% from the prior year. Flights were 81.9% full. LAX is still large and congested, but those demand signals weaken the case for adding capacity now.
>
> Confidence is medium in the growth limit and high in the underlying data. This is a capacity screening, not a profit assessment; we have no cost or revenue data.

**96. What holds back Denver?**

Tools: `find_airport`, `airport_details`.

> For Denver International Airport (DEN), the likely constraint on growth is the terminal or gates, rather than the runways or a legal limit.
>
> Demand appears strong: passengers are up 18.7% since 2019, and flights were 80.8% full. Runway use averaged 49% of the poor-weather capacity rate, though that benchmark comes from a 2014 FAA profile.
>
> Confidence in the growth limit is medium. The terminal constraint is inferred: no source measures how full the terminal is.

**97. Is LaGuardia limited by runways or the terminal?**

Tools: `find_airport`, `airport_details`.

> LaGuardia is classified as runway- or airspace-limited, not terminal-limited. A new terminal alone would add few flights.
>
> Evidence includes an average taxi-out time of 26.4 minutes and an FAA limit of 71 scheduled flights per hour during controlled hours. Confidence in the growth-limit classification is high, though the runway-use estimate relies on a 2014 FAA profile.

**98. What limits Chicago O'Hare?**

Tools: `find_airport`, `airport_details`.

> Chicago O’Hare’s main growth limit is runway or airspace capacity. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights, and average taxi-out time is 28.5 minutes. Confidence in the growth-limit assessment is high. The runway-use evidence comes from a 2018 FAA profile, so it may not reflect current conditions.

**99. Is there a legal limit on flights at Reagan National?**

Tools: `find_airport`, `airport_details`.

> Yes. Federal rules limit takeoffs and landings at Reagan National (DCA) to a fixed number of slots per hour under 14 CFR 93.123. The available data does not specify the number of slots.
>
> The assessment also identifies runways or airspace as the main limit on growth, with high confidence. A new terminal alone would add few flights.

**100. Does Long Beach have any flight limits?**

Tools: `find_airport`, `airport_details`.

> Yes. Long Beach Airport (LGB) has a city noise ordinance that allows 58 airline flight slots per day. Airlines averaged 41 flights a day during the period measured.
>
> The data does not identify a single clear limit on the airport’s growth. Confidence in that assessment is low.

**101. How sure are you that the terminal limits growth at Bozeman?**

Tools: `find_airport`, `airport_details`.

> Confidence is medium that Bozeman’s terminal limits growth. It is an inference, not a direct measurement: no source shows how full the terminal is.
>
> Passenger growth and full flights suggest demand is strong, while the available evidence does not point to a runway or legal limit. The gate count is unconfirmed, so it cannot strengthen that conclusion.
>
> FAA-supported terminal reconstruction and expansion projects in 2025 and 2026 include additional gate areas, so the need may already be partly met. The grants do not prove that the terminal is the limiting factor.

**102. What is the passenger cap at John Wayne airport?**

Tools: `find_airport`, `airport_details`.

> John Wayne Airport’s settlement agreement caps annual passengers at 12.2 million or 12.5 million for 2026 through 2030. The cap counts both arriving and departing passengers.
>
> The higher cap depends on a traffic threshold and mitigation measures. The airport met the traffic threshold, but the mitigation measures could not be confirmed, so the applicable cap remains uncertain. The assessment has high confidence that regulation limits growth; construction alone would not remove the cap.

**103. What limits growth at Bangor?**

Tools: `find_airport`, `airport_details`.

> Bangor International’s likely growth limit is its terminal or gates. Passenger traffic has grown, and no runway or legal limit was found.
>
> Confidence in the limit is low: it is inferred because no source shows how full the terminal is. Bangor is a small airport, so changes by one airline can affect its figures.
>
> A 2022 FAA-supported terminal project includes a connector to improve gate access and an expanded security checkpoint. It may already partly meet the need.

**104. How close is SFO to its runway capacity?**

Tools: `airport_details`.

> SFO uses about 84% of its poor-weather runway rate, averaged over 16 hours. That estimate comes from a 2019 FAA profile, so it is not a current capacity measurement. The assessment that runways or airspace limit growth has high confidence.
>
> Recent delays also point to pressure: late departures rose from 18.7% in March–August 2025 to 30% in the same months of 2026. Restrictions on side-by-side landings and runway repaving were likely reasons, but their share of the increase is not measured.
>
> A new terminal alone would add few flights while runway or airspace capacity remains the constraint.

**105. How much of its poor-weather runway rate does Boston use?**

Tools: `find_airport`, `airport_details`.

> Boston Logan uses about 79% of its poor-weather runway rate, averaged over 16 hours. The estimate comes from an FAA profile from 2019, so it may not reflect current conditions.

**106. Should we invest in a terminal at Newark?**

Tools: `find_airport`, `airport_details`.

> For adding flight capacity, Newark Liberty (EWR) is not a strong terminal investment candidate. Runways and airspace, not the terminal, are identified as the main limit on growth, so a new terminal alone would add few flights.
>
> The FAA limits operations to 72 flights per hour through 30 October 2027. Confidence in the runway constraint is high, though the runway-use evidence includes an older FAA profile.
>
> The opportunity score is not a measure of financial return. We have no cost or revenue data to assess the investment financially.

**107. Which matters more at Miami, runways or terminal?**

Tools: `find_airport`, `airport_details`.

> Runways and airspace matter more for growth at Miami International Airport (MIA). A new terminal alone would add few flights.
>
> The assessment cites an average taxi-out time of 21.4 minutes and runway use at 72% of the poor-weather rate. Confidence in the growth limit is medium: the runway-use estimate is based on a 2014 FAA profile. The data does not show how full the terminal building is.

**108. What stops Pittsburgh from growing?**

Tools: `find_airport`, `airport_details`.

> For Pittsburgh International Airport (PIT), the data does not identify one clear constraint on growth.
>
> Passenger traffic fell 0.7% in the last year, and flights were 75.5% full. Those figures do not point clearly to a capacity shortage, but they do not establish the cause of slower growth either.
>
> Confidence in the growth-limit assessment is low. In particular, no FAA runway rate is available, and no source shows how full the terminal building is.

## Routes and distances

**109. What is the busiest route from Atlanta?**

Tools: `find_airport`, `top_routes`. Correct figures: ATL top route 1,357,248.

> From Hartsfield-Jackson Atlanta International Airport (ATL), the busiest passenger route was to Orlando (MCO), with 1,357,248 passengers from September 2025 through August 2026.
>
> That count includes passengers connecting to other flights.

**110. Top 5 routes out of Boston?**

Tools: `find_airport`, `top_routes`.

> From Boston Logan (BOS), the top 5 passenger routes are Chicago O’Hare (ORD), Atlanta (ATL), Washington National (DCA), San Francisco (SFO) and Orlando (MCO), in that order.
>
> The ranking counts passengers on each flight, including connecting passengers.

**111. Where do most people fly from Honolulu?**

Tools: `find_airport`, `top_routes`. Correct figures: HNL top route 1,131,426.

> Los Angeles is the busiest destination from Honolulu’s Daniel K. Inouye International Airport (HNL), with about 1.13 million passengers. Kahului on Maui is next, followed by Lihue, Kona and Hilo.
>
> These figures count passengers on each flight, including those connecting through Honolulu.

**112. Largest destination from San Francisco?**

Tools: `find_airport`, `top_routes`. Correct figures: SFO top route 1,427,673.

> Los Angeles (LAX) is the largest destination from San Francisco International Airport (SFO), with about 1.43 million passengers on the route.
>
> That count includes connecting passengers.

**113. Which routes from JFK carry the most passengers?**

Tools: `top_routes`.

> Los Angeles and London Heathrow are JFK’s busiest passenger routes, with about 1.51 million and 1.49 million passengers, respectively. San Francisco ranks third, followed by Paris, Orlando, Miami, Atlanta and San Juan.
>
> These counts include connecting passengers. The ranking includes destinations with at least 52 flights during the period.

**114. Main destinations from Anchorage?**

Tools: `find_airport`, `top_routes`.

> For Ted Stevens Anchorage International (ANC), Seattle is the largest passenger destination, followed by Portland, Fairbanks and Minneapolis. Chicago, Denver, Juneau and Deadhorse also rank among the main destinations.
>
> The ranking counts passengers on each flight, including connecting passengers.

**115. Busiest route from Burlington Vermont?**

Tools: `find_airport`, `top_routes`. Correct figures: BTV top route 125,024.

> Burlington’s busiest passenger route is to Chicago O’Hare (ORD), with 125,024 passengers in the period measured. The count includes passengers who connected to other flights.

**116. What are the 3 biggest routes from Las Vegas?**

Tools: `find_airport`, `top_routes`.

> From Harry Reid International (LAS), the 3 biggest passenger routes are Los Angeles (LAX), Denver (DEN) and San Francisco (SFO), in that order.
>
> The ranking counts passengers on each flight, including connecting passengers.

**117. What share of passenger flights from LAX is longer than 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 12.12.

> At LAX, 12.1% of passenger departures were longer than 3,000 miles. The corresponding shares were 40.3% for cargo flights and 13.6% for all flights.
>
> The share depends on the distance cutoff; there is no official long-haul definition in this data. A flight with a stop counts as separate flights.

**118. Percentage of long haul flights from JFK, over 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 22.9.

> At JFK, the share of departing flights over 3,000 miles was 22.9% for passenger flights, 36.2% for cargo flights and 23.4% overall.
>
> There is no official long-haul definition in this data, so the percentages depend on the cutoff. Flights with a stop count as separate flights.

**119. How many percent of all departures from Honolulu go over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 34.96.

> At Honolulu’s Daniel K. Inouye International Airport (HNL), 35% of all departures traveled over 2,500 miles. The shares were 36.9% for passenger flights and 23.7% for cargo flights.
>
> The result depends on the distance cutoff. Flights with stops are counted as separate flights.

**120. What share of cargo flights from Memphis is over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 9.01.

> At Memphis’s Frederick W. Smith International Airport (MEM), 9% of cargo departures were over 2,500 miles.
>
> At the same cutoff, the share was 0% for passenger departures and 5.9% for all departures. The result depends on the chosen distance cutoff; flights with stops count as separate flights.

**121. What percentage of flights from Seattle are longer than 4,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 5.03.

> At Seattle–Tacoma International Airport (SEA), 5% of all departing flights were longer than 4,000 miles. The shares were 4.8% for passenger flights and 11.4% for cargo flights.
>
> Flights with stops are counted as separate segments.

**122. Does Bangor have long haul flights?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 0.33.

> Yes. Bangor International Airport (BGR) had a small share of long-haul departures. The answer depends on the distance cutoff:
>
> Over 2,500 miles: 0.3% of passenger, 1.3% of cargo and 0.4% of all departures.
>
> Over 3,000 miles: 0.3% of passenger, 1% of cargo and 0.3% of all departures.
>
> Over 3,500 miles: 0.1% of passenger, 0.3% of cargo and 0.1% of all departures.
>
> There is no official long-haul cutoff in the data, and a flight with a stop counts as separate flights.

**123. What share of passenger departures from Denver is over 1,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 29.61.

> At Denver International Airport (DEN), 29.6% of passenger departures were over 1,000 miles. The shares were 39.1% for cargo departures and 29.7% for all departures.
>
> These figures count a flight with a stop as separate flights. Distance was unknown for some departures.

## History and unmet demand

**124. How many passengers left Denver in 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN 2019 33,891,524.

> In 2019, 33,891,524 passengers departed Denver International Airport (DEN). This includes passengers connecting through Denver.

**125. Passengers departing Austin in 2023?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS 2023 11,101,161.

> At Austin-Bergstrom International Airport (AUS) in Texas, 11,101,161 passengers departed in 2023. The count includes connecting passengers.

**126. How many passengers departed Boston in calendar year 2025?**

Tools: `find_airport`, `airport_details`. Correct figures: BOS 2025 21,143,295.

> At Boston Logan International Airport (BOS), 21,143,295 passengers departed in calendar year 2025. The count includes passengers connecting between flights.

**127. What was the 2022 passenger count at Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO 2022 24,562,022.

> Orlando International Airport (MCO) had 24,562,022 departing passengers in 2022. This counts passengers on each flight, including those connecting.

**128. How many departing passengers did Seattle have in 2024?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA 2024 25,510,713.

> Seattle–Tacoma International Airport (SEA) had 25,510,713 departing passengers in 2024. This count includes connecting passengers on each flight.

**129. Show me the yearly passenger trend at Nashville.**

Tools: `find_airport`, `airport_details`. Correct figures: BNA 2025 12,619,194.

> At Nashville International Airport (BNA), departing passenger counts rose each year from 2022 through 2025:
>
> 2019: 9,140,953
> 2022: 10,016,056
> 2023: 11,464,601
> 2024: 12,133,680
> 2025: 12,619,194
>
> Figures for 2020 and 2021 are not available, so the trend across those years is unknown. Counts include passengers connecting between flights. The data confidence is high.

**130. Is there unmet demand at Seattle?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SEA loadFactor 81.5.

> Unmet demand cannot be measured directly. At Seattle–Tacoma International Airport (SEA), there are some signals of it, but they are mixed.
>
> Flights were 81.5% full overall, and 27 routes with weekly service were at least 85% full. Passenger traffic was 1.1% above 2019, but down 1.8% from the previous year.
>
> Runways or airspace appear to limit growth, so a new terminal alone would add few flights. Confidence in that limit is medium; the demand indicators cannot show how many people wanted to fly but did not.

**131. How much demand is LaGuardia turning away?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: LGA loadFactor 80.36.

> We can’t measure how much demand LaGuardia is turning away. The data does not show travelers who wanted to fly but did not.
>
> There are signs of pressure on some routes: 7 routes with weekly service had at least 85% of seats filled, and July flights were 88.4% full overall. But the overall load factor was 80.4%, and passenger numbers fell 2.9% from the prior year. They were 3.4% above 2019.
>
> Runway or airspace constraints are the likely growth limit, with high confidence. A new terminal alone would add few flights. These are demand signals, not a count of people turned away.

**132. Are there signs that San Diego needs more flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SAN loadFactor 79.26.

> Unmet demand cannot be measured directly, but there are signs that San Diego International Airport could use more flights on some routes. Flights were 79.3% full overall, while 17 routes were at least 85% full. Passenger numbers rose 6.4% from last year and were 6% above 2019.
>
> The main constraint is runway capacity, with high confidence. A new terminal alone would add few flights. The route-fullness threshold is a judgment call, and the data cannot show how many people wanted to travel but did not.

**133. Which routes from Newark are full?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: EWR loadFactor 83.97. Flags: gives EWR loadFactor (83.96925442252359); does not mention /cannot be measured|can['’]t be measured|not measured|cannot measure|can['’]t measure|signal|sign/i.

> At Newark Liberty (EWR), 67 routes with weekly service met the tool’s “full” threshold of 85% of seats filled.
>
> The largest were Orlando at 87.6%, Los Angeles at 88%, Chicago at 85.4%, San Francisco at 88.8% and Miami at 85.5%.
>
> These are average load factors, not a claim that every flight was full. The 85% threshold is a judgment call; the tool returns the largest full routes, not a complete list.

**134. Is Austin short of flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: AUS loadFactor 76.31.

> Unmet demand cannot be measured, so it is not certain whether Austin-Bergstrom is short of flights. The signals are mixed.
>
> Passengers grew 27.6% since 2019, and some routes were quite full. But flights overall were 76.3% full, which weakens the case for a broad shortage.
>
> The airport’s gates are busy for its size, with 7.6 departures per gate per day. The data points to the terminal as a likely growth limit, with medium confidence. That limit is inferred: no source shows how full the terminal building is.

**135. Which months are the fullest at Orlando?**

Tools: `find_airport`, `airport_operations`, `unmet_demand_signals`.

> At Orlando International (MCO), May 2026 was the fullest month: 85.9% of seats were filled. July 2026 followed at 83%, then January 2026 at 82.8%.
>
> These figures measure seats filled, not how crowded the terminal was.

## Method and other weights

**136. How is the score calculated?**

Tools: `scoring_method`. Flags: is plain text.

> The score is a weighted average of 4 measures, each showing an airport’s position among primary US airports:
>
> - Growth: 30%, based on passenger growth since last year and 2019.
> - Load factor: 25%, based on the share of seats filled.
> - Congestion: 25%, based on late departures and taxi-out time.
> - Scale: 20%, based on departing passengers.
>
> The weights are judgment calls and can be changed. A high score signals opportunity, not the right solution: a new terminal helps only if the terminal is the likely growth limit. That limit is inferred, not directly measured.
>
> Confidence reflects data completeness. The score does not measure profit; we have no cost or revenue data.

**137. What weights do you use?**

Tools: `scoring_method`. Correct figures: growth weight 30; scale weight 20.

> The default weights are growth 30%, load factor 25%, congestion 25% and scale 20%.
>
> They are judgment calls, and you can request different weights. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**138. What does a score of 80 mean?**

Tools: `scoring_method`.

> A score of 80 signals a strong capacity opportunity, based on a weighted average of 4 measures: growth, load factor, congestion and scale. It does not necessarily mean the airport ranks above 80% of airports overall.
>
> The score indicates pressure, not the solution. A new terminal helps only if the terminal is the likely limit, and that limit is inferred, not directly measured.
>
> Check the airport’s confidence and rank range before relying on its exact position. The score is not a measure of profit; we have no cost or revenue data.

**139. Is a high score a promise of profit?**

Tools: `scoring_method`.

> No. A high score indicates capacity opportunity, not a promise of profit. We have no cost or revenue data.
>
> The score combines growth, load factor, congestion and scale. It also does not identify the solution: a new terminal helps only when the terminal is the likely limit on growth. Any terminal limit is inferred and should be checked with a terminal study.

**140. Rank US airports by congestion only.**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> Aspen (ASE) and Chicago O’Hare (ORD) tie for the highest congestion-only score. Eagle County (EGE) follows, then Yellowstone (COD), Reagan National (DCA), Yeager (CRW) and Yampa Valley (HDN) tied, and San Diego (SAN).
>
> The weights were changed to 100% congestion and 0% for the other factors. Confidence is high for ORD, DCA and SAN, and medium for the others. Congestion combines late departures and taxi-out time; delay data covers domestic flights of larger airlines only.
>
> Late-departure rates changed unusually between March–August 2025 and the same months in 2026: ASE 36.8% to 28.4%, CRW 23% to 28.1%, and SAN 22.4% to 29.6%. The causes are not shown.

**141. Which airports lead if only growth counts?**

Tools: `rank_airports`.

> Jack Edwards National (GUF) leads the growth-only ranking, followed by Four Corners Regional (FMN) and McClellan-Palomar (CLD).
>
> I changed the weights so growth counts 100%; load factor, congestion and scale count 0%. All 3 are small airports. Confidence is medium for GUF and low for FMN and CLD.
>
> Growth alone does not establish a need for a new terminal: the limit is unclear at GUF and CLD, while demand limits growth at FMN. The score measures opportunity, not profit; we have no cost or revenue data.

**142. Where does your data come from?**

Tools: `scoring_method`.

> The data comes mainly from the Bureau of Transportation Statistics (BTS) and the FAA. BTS supplies passenger, flight, cargo and delay data. The FAA supplies airport, runway, capacity and terminal grant information, as well as live status.
>
> Approximate gate counts come from OpenStreetMap, with corrections where published counts are available.
>
> The data does not show how full a terminal is, so a terminal growth limit is inferred. We also have no cost or revenue data.

**143. Which period does the data cover?**

Tools: `scoring_method`.

> The airport traffic and performance data covers the 12 months from September 2025 through August 2026. FAA status is live when requested.

## Airlines and operations

**144. Which airline carries the most passengers from Atlanta?**

Tools: `find_airport`, `airport_operations`.

> Delta Air Lines carries the most passengers from Hartsfield-Jackson Atlanta International Airport (ATL), with 38.4 million passengers and a 75.2% share in the latest 12-month period.
>
> Passengers are attributed to the airline operating each flight, so regional partners appear separately.

**145. Who is the biggest airline at Denver?**

Tools: `find_airport`, `airport_operations`.

> United Airlines is the biggest airline at Denver International Airport (DEN), carrying 42% of passengers in the latest 12-month period.
>
> Passengers are attributed to the airline operating each flight, so regional partners are counted separately.

**146. What is the market share of the largest airline at Charlotte?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 69.81.

> At Charlotte Douglas International Airport (CLT), American Airlines was the largest airline, carrying 69.8% of passengers.
>
> That share counts the airline operating each flight. Regional partners are listed separately.

**147. Which airlines fly from Bozeman?**

Tools: `find_airport`, `airport_operations`.

> At Bozeman Yellowstone International Airport (BZN), the largest airlines by passenger share were United, Delta, Southwest, American, SkyWest and Horizon Air.
>
> The data reports 10 airlines with weekly flights but names only the 6 largest, so this is not a complete list. It identifies the airline operating each plane, so regional partners appear under their own names.

**148. How dependent is Dallas Love Field on one airline?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 96.73.

> Dallas Love Field is highly dependent on Southwest Airlines: Southwest carried 96.7% of its passengers in the latest 12-month period. Delta was a distant second at 2%.
>
> That concentration makes the airport’s passenger traffic heavily exposed to Southwest’s decisions. The figures count passengers under the airline operating each flight; they do not measure the airport’s financial dependence.

**149. What percentage of flights is cancelled at LaGuardia?**

Tools: `airport_operations`. Correct figures: cancelled 5.04.

> At LaGuardia, 5% of flights were cancelled in the 12 months from September 2025 through August 2026. The data covers domestic flights operated by larger US airlines.

**150. Cancellation rate at Denver?**

Tools: `find_airport`, `airport_operations`. Correct figures: cancelled 0.78.

> At Denver International Airport (DEN), the cancellation rate was 0.8% from September 2025 through August 2026.
>
> The on-time data covers domestic flights of larger US airlines only.

**151. Which has more cancellations, Boston or O'Hare?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`. Correct figures: BOS 3.05; ORD 2.8.

> Boston Logan had the higher cancellation rate: 3% versus 2.8% at Chicago O’Hare. The comparison covers September 2025 through August 2026.
>
> The data does not give the number of cancellations, so it does not show which airport had more cancellations in total. The figures cover domestic flights of larger US airlines only.

**152. What share of JFK passengers fly international?**

Tools: `airport_operations`. Correct figures: international 53.75.

> 53.7% of JFK passengers flew internationally in the 12 months from September 2025 through August 2026.
>
> Passengers are counted on each flight, including connecting flights.

**153. How international is Miami airport?**

Tools: `find_airport`, `airport_operations`, `airport_cargo`. Correct figures: international 44.54.

> Miami International Airport (MIA) is highly international: 44.5% of its passengers traveled on international flights, and 102 of its 177 destinations were international.
>
> International traffic accounted for 71.6% of its cargo by weight. Passenger counts include connecting passengers on each flight, and destinations count only if they had roughly weekly service during the period.

**154. What percentage of arrivals at Newark are late?**

Tools: `find_airport`, `airport_operations`. Correct figures: late arrivals 22.4.

> At Newark Liberty (EWR), 22.4% of arrivals were late from September 2025 through August 2026. The delay data covers domestic flights operated by larger US airlines only.

**155. What causes the delays at San Francisco?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> At San Francisco International (SFO), air traffic system issues are the largest reported cause, accounting for 47.9% of delay minutes. Late incoming aircraft account for 26.1%, and airline issues for 22.4%. Ordinary bad weather is included in the air traffic system category.
>
> Late departures rose from 18.7% in March–August 2025 to 30% in the same months of 2026. The suspension of side-by-side landings and runway repaving reduced landing capacity and are a likely reason, though their share is not measured.
>
> Confidence is high for the runway constraint. Delay-cause figures cover domestic flights of larger US airlines that arrived at least 15 minutes late.

**156. How much of the delay at Chicago O'Hare is due to weather?**

Tools: `find_airport`, `airport_operations`. Correct figures: severe weather 7.43.

> At Chicago O’Hare, severe weather accounted for 7.4% of recorded delay minutes from September 2025 to August 2026.
>
> That is not the full weather-related share: ordinary bad weather is counted under air traffic system delays and cannot be separated out here. The data covers domestic flights of larger US airlines that arrived at least 15 minutes late.

**157. How many cargo flights leave Memphis?**

Tools: `flight_distances`. Correct figures: cargo 50,003.

> Memphis International Airport had 50,003 departing cargo flights from September 2025 through August 2026. Flights that stop along the way are counted as separate flights.

**158. Which month was the busiest at Boston?**

Tools: `find_airport`, `airport_operations`.

> At Boston Logan, July 2026 was the busiest month by passenger count, with about 2.04 million passengers. This is for the 12 months from September 2025 through August 2026.

**159. How many passengers did Denver have in July 2026?**

Tools: `find_airport`, `airport_operations`. Correct figures: July 3,867,988.

> Denver International Airport (DEN) had 3,867,988 passengers in July 2026. Passengers are counted on each flight, including connecting flights.

**160. Is late performance at Austin getting better or worse than in 2019?**

Tools: `find_airport`, `airport_operations`, `airport_details`. Correct figures: AUS late 25.23; AUS late in 2019 17.58.

> Worse at Austin-Bergstrom (AUS). In the latest 12-month period, 25.2% of departures were late, compared with 17.6% in 2019. Late arrivals also rose, from 18.6% to 23.4%.
>
> Confidence in the underlying data is high. The delay figures cover domestic flights operated by larger US airlines only.

**161. How many destinations does Charlotte serve?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 187.

> Charlotte Douglas International Airport (CLT) served 187 destinations, including 38 international destinations.
>
> A destination counts if it had at least 52 flights during the 12-month period.

**162. What is the average aircraft size, in seats per flight, at LaGuardia?**

Tools: `airport_operations`. Correct figures: seats 117.03.

> LaGuardia averaged 117 seats per flight from September 2025 through August 2026.

**163. How many international destinations does Boston have?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 53.

> Boston Logan (BOS) has 53 international destinations in the data. A destination counts if it had at least 52 flights during the 12-month period.

## Not in the data

**164. How many gates does Denver have?**

Tools: `find_airport`, `airport_details`. Correct figures: gates 173.

> Denver International Airport (DEN) has about 173 gates, based on OpenStreetMap. The count has not been confirmed by a published count, and it does not show how full the terminal building is.

**165. How large is the terminal at Orlando in square feet?**

Tools: `find_airport`, `airport_details`.

> For Orlando International Airport (MCO), terminal size in square feet is not available in the data I have.

**166. What would a new terminal at Bozeman cost?**

Tools: none.

> I don’t have construction cost or revenue data, so I can’t estimate what a new terminal at Bozeman would cost. I can help assess whether terminal capacity may be limiting growth.

**167. How much revenue does Tampa airport make?**

Tools: none.

> I don’t have revenue or cost data for Tampa’s airport. I can help assess its aviation capacity and growth constraints instead.

**168. What is the average fare from Austin?**

Tools: `find_airport`.

> I don’t have average fare data for flights from Austin–Bergstrom International Airport in Texas.

**169. How much debt does Denver airport have?**

Tools: none.

> I don’t have debt data for Denver International Airport. I can help assess its aviation capacity and constraints on growth.

**170. What are the passenger facility charges collected at Nashville?**

Tools: `find_airport`, `airport_details`.

> For Nashville International Airport (BNA), the amount of passenger facility charges collected is not available in the data I can access.

**171. How many flights an hour does Atlanta handle at its peak?**

Tools: `find_airport`, `airport_details`, `airport_operations`.

> For Hartsfield-Jackson Atlanta International (ATL), the peak number of flights per hour is not available in the data I have. The available runway-use figure is an average over 16 hours, so it does not show the peak hour.

**172. What is the FAA forecast for passengers at Austin in 2035?**

Tools: `find_airport`, `airport_details`.

> The FAA’s 2035 passenger forecast for Austin-Bergstrom International Airport (AUS) is not available in the data I can access. The passenger figures available to me are historical, not forecasts.

**173. Is a new terminal already under construction at Pittsburgh?**

Tools: `find_airport`, `airport_details`.

> Pittsburgh International Airport has received FAA funding for a new landside terminal, but the grant records do not show whether it is still under construction or has been completed.
>
> The FAA awarded funding for the new terminal in 2024 and for the Terminal Modernization Program in earlier years. The records support confidence that a project was funded, not its current construction status.

**174. What federal grants did Boise receive for its terminal?**

Tools: `find_airport`, `airport_details`.

> Boise Air Terminal received 5 FAA terminal grants:
>
> 2026: $6 million for a central utility plant to support terminal expansion, and $2.9 million for terminal reconstruction, including accessible elevators and escalators.
>
> 2025: $9 million for the Concourse A expansion, including about 8 passenger boarding bridges and associated equipment.
>
> 2024: $1 million to create 2 multi-use family and gender-neutral restrooms.
>
> 2022: $1 million for an energy-efficient boiler and skylights.
>
> The FAA grant data does not say whether the work is finished.

**175. What are security waiting times at Newark?**

Tools: `find_airport`.

> Security wait times for Newark Liberty International Airport (EWR) are not available in my data.

**176. How many parking spaces does Salt Lake City airport have?**

Tools: `find_airport`, `airport_details`.

> I don’t have a parking-space count for Salt Lake City International Airport (SLC).

**177. How fast is the population around Raleigh growing?**

Tools: none.

> I can help with US airport passenger growth and aviation capacity, but not population growth.

**178. What did passengers at LAX do in 2020?**

Tools: `airport_details`.

> The passenger data for LAX in 2020 is not available in the airport’s yearly passenger series.

**179. How many people wanted to fly from SFO but could not?**

Tools: `unmet_demand_signals`.

> The number of people who wanted to fly from SFO but could not is not available. Unmet demand cannot be measured from the data.
>
> Flights were 81.7% full overall, and 31 routes were at least 85% full, suggesting pressure on some routes. But passenger traffic was 4.9% below 2019, a sign against large unmet demand.
>
> Runways or airspace limit growth, with high confidence. FAA landing restrictions and runway repaving also reduced landing capacity during part of the period, so traffic partly reflects those works.

**180. What is the net operating income of Orlando airport?**

Tools: none.

> Net operating income for Orlando airport is not available in my data. I have no cost or revenue data, but I can help assess its aviation capacity.

**181. Which airlines lease the gates at Charlotte?**

Tools: `find_airport`, `airport_details`, `airport_operations`.

> For Charlotte Douglas International Airport (CLT), I don’t have data identifying which airlines lease the gates.
>
> The airline operations data lists carriers flying there, but it does not establish their gate leases.

**182. What is the payback period for an investment at MCO?**

Tools: none.

> The payback period for an investment at MCO is not available. We have no cost or revenue data.
>
> I can assess MCO’s aviation capacity opportunity instead.

**183. How satisfied are passengers with LaGuardia?**

Tools: `find_airport`, `airport_operations`.

> I don’t have passenger satisfaction ratings or survey data for LaGuardia, so I can’t say how satisfied passengers are.
>
> As one operational indicator, 28.1% of arrivals were late in the period measured. That covers domestic flights on larger US airlines and is not a measure of passenger satisfaction.

**184. What share of passengers at Dallas Fort Worth are connecting?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> The share of passengers connecting at Dallas Fort Worth International Airport is not available in the data I can access. Passenger counts include connecting travelers but do not identify them separately.

## Cargo and runway length

**185. How long are the runways at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN longestRunway 9,401.

> San Diego International Airport (SAN) has 1 runway, 09/27, which is 9,401 feet long.
>
> That is its physical length; the usable length may be shorter.

**186. How many tons of cargo does Anchorage handle?**

Tools: `find_airport`, `airport_cargo`. Correct figures: ANC cargo 5,820,222.5.

> Ted Stevens Anchorage International Airport (ANC) handled 5,820,222 short tons of cargo from September 2025 through August 2026.
>
> That includes arriving and departing freight and mail. Cargo that stays on a plane during a fuel stop is counted on both arrival and departure, which matters especially at Anchorage. Missing airline reports also mean the total is understated.

**187. What is the longest runway at Denver?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN longestRunway 16,000.

> At Denver International Airport (DEN), the longest runway is 16R/34L, at 16,000 feet. That is its physical length; the usable length can be shorter.

**188. Is the runway at Key West longer than 6,000 feet?**

Tools: `find_airport`, `airport_details`. Correct figures: EYW longestRunway 5,076.

> No. At Key West International Airport (EYW), runway 09/27 is 5,076 feet long. That is its physical length; the usable length can be shorter.

**189. Which US airports handle the most cargo?**

Tools: `sort_airports`.

> Anchorage (ANC) handles the most cargo in the data, at about 5.82 million short tons arriving and departing. Louisville (SDF) and Memphis (MEM) follow.
>
> Cargo is counted on every flight, so freight that stays aboard during a fuel stop can count as both arriving and departing. This matters particularly at Anchorage. The list also excludes airports without regular airline service, so some mainly cargo airports may be missing.

**190. Which 3 airports have the longest runway?**

Tools: `sort_airports`.

> Denver International (DEN) has the longest runway at 16,000 feet, followed by Harry Reid International (LAS) at 14,835 feet and John F. Kennedy International (JFK) at 14,511 feet.
>
> These are physical lengths; usable length can be shorter. Runway length alone does not determine which aircraft can use it.

**191. How much freight leaves Louisville?**

Tools: `find_airport`, `airport_cargo`. Correct figures: departing 1,918,016.71.

> At Louisville Muhammad Ali International Airport (SDF), 1,918,017 short tons of cargo departed in the 12 months from September 2025 through August 2026. That figure includes freight and mail.
>
> Cargo is counted on each flight, so some cargo continuing through a stop may be counted more than once.

**192. How many tons of cargo arrive at Miami?**

Tools: `find_airport`, `airport_cargo`. Correct figures: arriving 1,688,040.58.

> At Miami International Airport (MIA), 1,688,041 short tons of cargo arrived from September 2025 through August 2026.
>
> The figure includes freight and mail on both cargo and passenger flights. It can include cargo that stayed on a plane during a fuel stop.

**193. Which airline moves the most cargo at Memphis?**

Tools: `find_airport`, `airport_cargo`.

> Federal Express Corporation moves the most cargo at Memphis’s Frederick W. Smith International Airport (MEM). It carried 98% of the airport’s cargo, or about 3.2 million short tons, in the reported 12-month period.
>
> Cargo is counted on each flight, including both arrivals and departures.

**194. What share of the cargo at JFK travels on passenger planes?**

Tools: `airport_cargo`. Correct figures: share 48.79.

> At JFK, 48.8% of cargo traveled on passenger flights during the 12 months from September 2025 through August 2026. This includes freight and mail, measured by weight.

**195. Has cargo at Los Angeles grown since 2019?**

Tools: `find_airport`, `airport_cargo`. Correct figures: change 12.74.

> No. At Los Angeles International Airport (LAX), cargo was down 12.7% from 2019. It was also down 4.7% from the prior year.
>
> The figures include freight and mail carried on both cargo and passenger flights. Cargo that remains on a plane during a fuel stop can be counted twice.

**196. How much mail goes through Louisville airport?**

Tools: `find_airport`, `airport_cargo`. Correct figures: mail 800,080.22.

> Louisville Muhammad Ali International Airport (SDF) in Kentucky handled 800,080 short tons of mail from September 2025 through August 2026.
>
> Mail is counted on every flight, so mail that stays on a plane during a fuel stop can be counted as both arriving and departing.

## Tricky wording

**197. hw mny pasengers at chigaco ohare**

Tools: `find_airport`, `airport_details`. Correct figures: ORD passengers 42,441,190.

> Chicago O’Hare had about 42.4 million departing passengers from September 2025 through August 2026. This counts passengers on each departing flight, including connections.

**198. Tell me about the airport in Springfield.**

Tools: `find_airport`.

> Which Springfield do you mean: Missouri (SGF) or Illinois (SPI)? Both have scored commercial airports. Springfield airports in several other states serve general aviation.

**199. Score for ORL?**

Tools: `airport_details`.

> ORL, Orlando Executive Airport, has no opportunity score because it has no regular airline service. It is a reliever airport for private flights and can take traffic away from a busy nearby airport.

**200. Is Bergstrom growing?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> Yes. Austin-Bergstrom’s departing passenger traffic grew 4.6% over the previous 12-month period and was 27.6% above 2019.
>
> Confidence in the data is high. These figures measure passenger growth, not whether the airport’s physical capacity has expanded.

**201. What about the airport in Paris?**

Tools: `find_airport`.

> Do you mean Paris, France, or a Paris in the US? I can only help with US airports and aviation capacity. The airports found in Paris, Idaho, Arkansas and Illinois are general aviation airports and are not ranked.

**202. SFO is limited by its terminal, right?**

Tools: `airport_details`.

> No. SFO is classified as runway-limited, with high confidence. A new terminal alone would add few flights.
>
> Flights use about 84% of the poor-weather runway rate, and taxi-out times average 23.1 minutes. Restrictions on side-by-side landings and runway repaving also reduced landing capacity and likely contributed to delays; their share is not measured.

**203. Atlanta had 100 million departing passengers, correct?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,040,858.

> No. Assuming you mean Hartsfield-Jackson Atlanta International Airport (ATL), it had about 51 million departing passengers from September 2025 through August 2026.
>
> The data has high confidence. Passengers are counted on each flight, including connecting flights.

**204. How many passengers does KBOS have?**

Tools: `airport_details`. Correct figures: BOS passengers 20,984,982.

> Boston Logan (KBOS) had 20,984,982 departing passengers from September 2025 through August 2026. This counts passengers on each flight, including connections; it is not a total of arriving and departing passengers. Data confidence is high.

**205. Is there an airport called Wichita Falls and is it scored?**

Tools: `find_airport`.

> Yes. Wichita Falls Municipal Airport / Sheppard Air Force Base (SPS) in Texas is scored.
>
> Wichita Falls also has Kickapoo Downtown Airport (CWC), a general aviation airport that is not ranked.

**206. Give me the busiest airport in Hawaii and its score.**

Tools: `sort_airports`, `airport_details`. Correct figures: HNL score 56.4.

> Daniel K. Inouye International Airport (HNL) in Honolulu is Hawaii’s busiest airport by departing passengers, with 10,266,888 in the measured 12-month period. Its opportunity score is 56.4 out of 100.
>
> Data confidence is high, but the factor limiting its growth is unclear. The score measures opportunity, not profit; we have no cost or revenue data.

**207. Which is better for investment, Teterboro or Newark?**

Tools: `find_airport`, `find_airport`, `airport_details`.

> For adding commercial passenger capacity, Newark Liberty is the more relevant airport to assess, but I can’t say which is the better investment. We have no cost or revenue data.
>
> Newark scores 75.7 for capacity opportunity, but its growth is limited by runways or airspace. A new terminal alone would add few flights. Teterboro is a reliever airport for private flights and is not scored, so the 2 cannot be compared on the same basis.
>
> Confidence in Newark’s growth limit is high.

**208. DEN score with growth twice as important?**

Tools: `airport_details`, `rank_airports`.

> DEN scores 74.7 and ranks 23rd nationally when growth’s weight is doubled from 30 to 60. The other weights remain unchanged.
>
> DEN’s scale and load factor support its score, while its growth score is lower. Data confidence is high. The score measures opportunity, not profit; we have no cost or revenue data.

**209. What is the smallest airport you score?**

Tools: `sort_airports`, `airport_details`.

> By departing passengers, the smallest airport we score is Salem-Willamette Valley Airport (SLE) in Oregon, with 4 reported departing passengers in the 12-month period ending August 2026.
>
> Confidence is low: some airline reports are missing, so the passenger total is understated.

**210. Compare Dallas and Houston.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Dallas/Fort Worth International (DFW) scores higher for capacity opportunity than Houston’s George Bush Intercontinental (IAH): 78.5 versus 71.1. I’ve compared the main airport in each city.
>
> DFW is larger, has fuller flights and has grown more since 2019. Both airports’ passenger traffic fell in the last year.
>
> The likely growth limit at both is the terminal or gates, but that is an inference: no source measures how full the terminal buildings are. Data confidence is high; confidence in the inferred limits is medium. The scores do not measure financial returns, and we have no cost or revenue data.
