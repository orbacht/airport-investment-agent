# Survey of 210 questions: gpt-6.1-terra

Written by `npm run survey` on 2026-12-26. The answers are the model's own words. "Correct figures" were worked out from the raw data without the agent's tools. A flag means that a pattern did not match, so a person should read the answer.

206 of 210 answers have no flag.

## Single facts

**1. How many passengers departed from Atlanta in the last 12 months of data?**

Tools: `find_airport`, `airport_details`. Correct figures: ATL passengers 51,040,858.

> 51,040,858 passengers departed from Hartsfield–Jackson Atlanta International Airport (ATL) from September 2025 through August 2026. The count includes connecting passengers.

**2. How busy is Denver International, in departing passengers?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN passengers 40,219,855.

> Denver International had 40,219,855 departing passengers from September 2025 through August 2026, up 0.5% from the previous 12 months.
>
> Confidence in the data is high. The count includes passengers connecting to another flight.

**3. What was passenger traffic at Boise?**

Tools: `find_airport`, `airport_details`. Correct figures: BOI passengers 2,608,770.

> Boise Airport (BOI) had 2,608,770 departing passengers from September 2025 through August 2026. That was 1.3% more than the previous 12 months.
>
> This figure counts departures, not total arriving and departing passengers. The data confidence is high.

**4. How many people flew out of Nashville?**

Tools: `find_airport`, `airport_details`. Correct figures: BNA passengers 13,206,097.

> Nashville International Airport (BNA) had 13,206,097 departing passengers from September 2025 through August 2026. This includes passengers connecting through Nashville.

**5. Departing passengers at Honolulu?**

Tools: `find_airport`, `airport_details`. Correct figures: HNL passengers 10,266,888.

> Honolulu’s Daniel K. Inouye International Airport (HNL) had 10,266,888 departing passengers from September 2025 through August 2026. Confidence in the data is high. The count includes passengers making connections.

**6. How big is Bozeman airport?**

Tools: `find_airport`, `airport_details`. Correct figures: BZN passengers 1,498,077.

> Bozeman Yellowstone International Airport handled about 1.5 million departing passengers in the 12 months through August 2026. It has 4 runways; the longest is 8,994 feet.
>
> The airport has about 12 gates, based on OpenStreetMap rather than a confirmed published count. Overall data confidence is high.

**7. What is the load factor at JFK?**

Tools: `airport_details`. Correct figures: JFK loadFactor 81.89.

> JFK’s load factor was 81.9% from September 2025 through August 2026. That is the share of available seats filled by passengers.
>
> Overall data confidence is medium; on-time data covers less than half of passenger flights.

**8. How full are flights leaving Las Vegas?**

Tools: `find_airport`, `airport_details`. Correct figures: LAS loadFactor 78.76.

> Flights departing Harry Reid International Airport (LAS) in Las Vegas were 78.8% full on average from September 2025 through August 2026.
>
> Confidence in the airport data is high. This is an average across flights, so individual flights may be more or less full.

**9. What share of seats is filled at Newark?**

Tools: `find_airport`, `airport_details`. Correct figures: EWR loadFactor 83.97.

> At Newark Liberty (EWR), 84% of seats were filled during September 2025 through August 2026. Data confidence is high.

**10. How full are planes departing from Spokane?**

Tools: `find_airport`, `airport_details`. Correct figures: GEG loadFactor 78.31.

> At Spokane International Airport (GEG), departing planes were 78.3% full on average over the 12 months from September 2025 through August 2026.
>
> The data confidence is high. This is an average, so individual flights may be more or less full.

**11. Load factor for Tampa please**

Tools: `find_airport`, `airport_details`. Correct figures: TPA loadFactor 79.71.

> Tampa International Airport (TPA) had a load factor of 79.7%: that share of seats was filled during September 2025–August 2026. Data confidence is high.

**12. How full are the flights out of Fairbanks?**

Tools: `find_airport`, `airport_details`. Correct figures: FAI loadFactor 70.6.

> Flights departing Fairbanks International Airport were 70.6% full on average over the 12-month period measured. That is the share of available seats occupied, not the fullness of every flight.
>
> Overall data confidence is medium; the main limitation noted concerns delay data rather than seat occupancy.

**13. How much did Austin grow since 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> Austin-Bergstrom International Airport (AUS) had 27.6% more departing passengers in September 2025–August 2026 than in calendar year 2019.
>
> The comparison uses a recent 12-month period against a calendar year. Data confidence is high.

**14. Is Sarasota above its 2019 passenger level, and by how much?**

Tools: `find_airport`, `airport_details`. Correct figures: SRQ since2019 132.53.

> Yes. Sarasota Bradenton International Airport’s departing passenger count was 132.5% above its calendar-year 2019 level in the 12 months through August 2026. The data confidence is high.

**15. Has San Francisco recovered to its 2019 passenger numbers?**

Tools: `find_airport`, `airport_details`. Correct figures: SFO since2019 4.95.

> No. At San Francisco International Airport (SFO), departing passengers were 4.9% below 2019 levels in the 12 months through August 2026.
>
> The comparison has high data confidence. Runway work and restrictions on side-by-side landings reduced capacity during part of the period, so they may have affected traffic.

**16. How far below 2019 is Los Angeles?**

Tools: `find_airport`, `airport_details`. Correct figures: LAX since2019 17.16.

> At Los Angeles International Airport (LAX), departing passengers were 17.2% below 2019 in the 12 months ending August 2026. The comparison is with calendar year 2019, and the data confidence is high.

**17. Change in passengers at Portland, Oregon compared with 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: PDX since2019 5.31.

> At Portland International Airport (PDX), departing passengers were down 5.3% compared with 2019.
>
> That compares September 2025–August 2026 with calendar year 2019. Data confidence is high.

**18. How did traffic at Raleigh-Durham change in the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: RDU growth 2.19.

> Departing passenger traffic at Raleigh-Durham rose 2.2% in the latest 12-month period compared with the preceding year, to about 7.86 million passengers.
>
> Data confidence is high. The count includes connecting passengers on each flight.

**19. What was last year's passenger growth at Salt Lake City?**

Tools: `find_airport`, `airport_details`. Correct figures: SLC growth 0.31.

> At Salt Lake City International (SLC), departing passenger growth was 0.3% for September 2025 through August 2026, compared with the preceding 12 months. Data confidence is high.

**20. Did Charlotte grow or shrink over the last year?**

Tools: `find_airport`, `airport_details`. Correct figures: CLT growth 8.86.

> Charlotte Douglas (CLT) shrank: departing passengers fell 8.9% in the latest 12-month period compared with the previous 12 months. The data confidence is high.

**21. How much did passenger traffic change at Miami in the past year?**

Tools: `find_airport`, `airport_details`. Correct figures: MIA growth 0.75.

> At Miami International Airport (MIA), departing passenger traffic fell 0.8% in the 12 months through August 2026, compared with the preceding 12 months.
>
> The figure counts passengers on each flight, including connecting passengers. Data confidence is high.

**22. Year over year growth at Knoxville?**

Tools: `find_airport`, `airport_details`. Correct figures: TYS growth 5.42.

> At McGhee Tyson Airport (TYS) near Knoxville, departing passengers grew 5.4% year over year.
>
> That compares September 2025–August 2026 with the preceding 12 months. Data confidence is high.

**23. What percentage of departures from Chicago O'Hare are late?**

Tools: `airport_details`. Correct figures: ORD late 27.04.

> At Chicago O’Hare, 27% of departures were at least 15 minutes late from September 2025 through August 2026.
>
> The figure covers domestic flights operated by larger US airlines. Data confidence is high.

**24. How often do flights leave Dallas Love Field late?**

Tools: `find_airport`, `airport_details`. Correct figures: DAL late 32.28.

> At Dallas Love Field, 32.3% of reported departures left at least 15 minutes late in the 12 months through August 2026.
>
> The rate rose from 30.3% in March–August 2025 to 39% in the same months of 2026. The data does not show why.
>
> Confidence in the data is high, but the delay figures cover domestic flights on larger US airlines only.

**25. Late departure rate at Seattle?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA late 21.43.

> At Seattle–Tacoma International Airport (SEA), 21.4% of departures were at least 15 minutes late in the 12 months from September 2025 through August 2026.
>
> The data covers domestic flights on larger US airlines only. Data confidence is high.

**26. What share of flights leaves Philadelphia at least 15 minutes late?**

Tools: `find_airport`, `airport_details`. Correct figures: PHL late 24.21.

> At Philadelphia International Airport (PHL), 24.2% of departures were at least 15 minutes late from September 2025 through August 2026.
>
> The delay data covers domestic flights of larger US airlines only. The airport’s data confidence is high.

**27. How punctual are departures at Minneapolis?**

Tools: `find_airport`, `airport_operations`, `airport_details`. Correct figures: MSP late 19.26.

> At Minneapolis–Saint Paul International (MSP), 19.3% of departures were at least 15 minutes late during the latest 12-month period. In 2019, the figure was 15.2%.
>
> The delay data covers domestic flights of larger US airlines only. The airport’s data confidence is high.

**28. What is the average taxi-out time at LaGuardia?**

Tools: `airport_details`. Correct figures: LGA taxi 26.41.

> LaGuardia’s average taxi-out time was 26.4 minutes from September 2025 through August 2026. The data covers domestic flights operated by larger US airlines. Confidence is high.

**29. How long do planes taxi before takeoff at JFK?**

Tools: `airport_details`. Correct figures: JFK taxi 28.34.

> At JFK, planes taxi out for an average of 28.3 minutes before takeoff.
>
> Confidence is medium: the on-time data covers less than half of passenger flights and only domestic flights of larger US airlines.

**30. Average taxi time before departure in Phoenix?**

Tools: `find_airport`, `airport_details`. Correct figures: PHX taxi 16.55.

> At Phoenix Sky Harbor (PHX), the average taxi-out time before departure was 16.5 minutes.
>
> The data covers domestic flights operated by larger US airlines. Data confidence is high.

**31. Taxi-out time at Washington Dulles?**

Tools: `find_airport`, `airport_details`. Correct figures: IAD taxi 21.93.

> Washington Dulles (IAD) had an average taxi-out time of 21.9 minutes from September 2025 through August 2026.
>
> Confidence is medium: the on-time data covers less than half of passenger flights and only domestic flights operated by larger US airlines.

**32. How many runways does Dallas Fort Worth have?**

Tools: `find_airport`, `airport_details`. Correct figures: DFW runways 7.

> Dallas Fort Worth International Airport (DFW) has 7 runways, according to FAA runway data.

**33. How many runways are there at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN runways 1.

> San Diego International Airport (SAN) has 1 runway, designated 09/27. It is 9,401 feet long.

**34. Number of runways at Detroit Metro?**

Tools: `find_airport`, `airport_details`. Correct figures: DTW runways 6.

> Detroit Metropolitan Wayne County Airport (DTW) has 6 runways.

**35. What is the opportunity score of Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO score 81.9; MCO rank 1.

> Orlando International Airport (MCO) has an opportunity score of 81.9, ranking 1st nationally. I’ve used MCO for Orlando.
>
> Its score reflects strong scale, congestion and load factor. Data confidence is high.
>
> The score measures capacity opportunity, not profit; we have no cost or revenue data.

**36. Score and national rank for Tampa International**

Tools: `find_airport`, `airport_details`. Correct figures: TPA score 67.9; TPA rank 66.

> Tampa International (TPA) scores 67.9 and ranks 66th nationally out of 515 airports.
>
> Data confidence is high. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**37. Where does Cleveland rank nationally?**

Tools: `find_airport`, `airport_details`. Correct figures: CLE rank 176.

> Cleveland Hopkins International Airport (CLE) ranks 176th out of 515 US airports for capacity-expansion opportunity, with a score of 54.9.
>
> Its growth limit is unclear, so the ranking alone does not make a case for a new terminal. Data confidence is high, but confidence in the growth limit is low. The score is not a measure of profit; we have no cost or revenue data.

**38. What score does Asheville get?**

Tools: `find_airport`, `airport_details`. Correct figures: AVL score 75.4.

> Asheville Regional Airport (AVL) scores 75.4, ranking 15th among 515 airports.
>
> The score reflects, among other factors, passenger growth of 9.3% over the previous year and flights that were 80.9% full. Data confidence is high.
>
> This is an opportunity score, not a profit estimate. We have no cost or revenue data.

**39. How does Kansas City score?**

Tools: `find_airport`, `airport_details`. Correct figures: MCI score 56.

> Kansas City International Airport (MCI) scores 56 out of 100 for capacity investment opportunity, ranking 164th of 515 airports.
>
> Its scale supports the score, but passenger growth was nearly flat over the last year. The data does not identify a clear limit on growth, so it does not establish a case for terminal expansion.
>
> Confidence in the score is high; confidence in the growth limit is low. The score is not a measure of profit, and we have no cost or revenue data.

**40. Rank of Savannah in the US?**

Tools: `find_airport`, `airport_details`. Correct figures: SAV rank 114.

> Savannah/Hilton Head International Airport (SAV) ranks 114th out of 515 US airports for capacity-expansion opportunity, with a score of 62.7.
>
> Confidence in the underlying data is high. The score measures opportunity, not profit; we have no cost or revenue data.

**41. Give me the score for Juneau**

Tools: `find_airport`, `airport_details`. Correct figures: JNU score 29.8.

> Juneau International Airport (JNU) has an opportunity score of 29.8 out of 100.
>
> Demand appears to limit growth, so a new terminal would not address the main constraint indicated by the data. Confidence is low: Juneau is a small airport, and on-time data covers less than half its passenger flights.
>
> The score measures capacity opportunity, not profit. We have no cost or revenue data.

**42. Palm Beach airport, code PBI: what is its score?**

Tools: `airport_details`. Correct figures: DJT score 70.8.

> Palm Beach airport’s opportunity score is 70.8 out of 100, ranking 44th among 515 airports. Data confidence is high.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**43. How many passenger flights left Bangor?**

Tools: `find_airport`, `flight_distances`. Correct figures: BGR flights 6,435.

> Bangor International Airport had 6,435 passenger flight departures from September 2025 through August 2026. A flight that stopped along the way counts as separate flights.

**44. How many flights departed from Burlington, Vermont?**

Tools: `find_airport`, `airport_details`, `airport_operations`, `flight_distances`. Correct figures: BTV flights 9,849.

> Patrick Leahy Burlington International Airport (BTV) recorded 10,102 departing flights from September 2025 through August 2026: 9,849 passenger flights and 253 cargo flights.
>
> The count excludes private and military flights. A flight with a stop is counted as separate flight segments.

## Rankings

**45. Which 5 US airports have the highest opportunity score?**

Tools: `rank_airports`, `airport_details`.

> The top 5 are Orlando (MCO) 81.9, Chicago O’Hare (ORD) 81.7, Miami (MIA) 80.3, San Diego (SAN) 79.7 and Appleton (ATW) 79.1.
>
> Runways or airspace limit growth at ORD, MIA and SAN, so a terminal alone would add few flights. MCO and ATW are terminal candidates, but we lack terminal crowding data; strong demand and no runway or legal limit point to the terminal, which a study must confirm. ATW is small, and its quiet gates weaken the case: they average 2.5 departures daily per gate.
>
> FAA-supported gate expansions at MCO’s South Terminal C in 2022 and ATW’s concourse in 2024 may partly meet the need.
>
> Data confidence is high. SAN’s late departures rose from 22.4% to 29.6%; the cause is unknown. Scores measure opportunity, not profit; we have no cost or revenue data.

**46. Top 10 airports for capacity investment?**

Tools: `rank_airports`, `airport_details`.

> MCO leads the top 10 shown. ORD, MIA and SAN face runway or airspace limits, so terminals alone would add few flights.
>
> For the terminal candidates, we lack crowding data; strong demand and no identified runway or legal limit point to terminals, but studies must confirm this. ATW’s gates do not look full: 68,000 departing passengers per gate annually. ATW and BGR are small.
>
> FAA-backed expansions at MCO’s South Terminal C (2022), ATW’s concourse (2024), BGR’s terminal connector (2022) and BZN’s terminal (2026) may partly meet needs.
>
> Data confidence is high except at BGR, where it is medium; terminal-limit confidence is low at ATW and BGR. SAN’s late departures rose from 22.4% to 29.6%; the cause is unknown. The score measures opportunity, not profit. We have no cost or revenue data.

**47. Best candidates in Texas?**

Tools: `rank_airports`.

> DFW, Houston Intercontinental (IAH) and Austin (AUS) are the top Texas opportunities, in that order. DFW combines strong load factor and congestion with the largest scale. Austin’s gates are busy, with 326,000 departing passengers per gate per year.
>
> Austin’s FAA-supported 2026 Midfield Concourse B and tunnel project will add gates, so some need may already be partly met.
>
> Data confidence is high for all 3; confidence in their terminal limits is medium. We lack terminal crowding data: the terminal is the likely limit because demand is strong and no runway or legal limit was found. Studies must confirm this. The score measures opportunity, not profit; we have no cost or revenue data.

**48. Rank the airports in Florida.**

Tools: `rank_airports`.

> Orlando International (MCO) ranks first in Florida for capacity opportunity, followed by MIA, SFB, SRQ, PIE, PGD, DJT and VPS.
>
> MIA is limited by runways or airspace, so a terminal alone would add few flights. SFB’s limit is unclear. The others are terminal candidates, but we have no terminal crowding data: strong demand and no identified runway or legal limit point to the terminal, and studies must confirm it.
>
> FAA-supported expansion projects at MCO (2022), SRQ (2023), PIE (2024), PGD (2025) and DJT (2026) may already partly meet their needs.
>
> Score confidence is high, but confidence in the growth limits varies. The score is not a profit forecast; we have no cost or revenue data.

**49. Which California airports score highest?**

Tools: `rank_airports`, `airport_details`, `airport_details`.

> San Diego (SAN) scores highest in California at 79.7, followed by San Francisco (SFO) at 77.2 and San Luis Obispo (SBP) at 67.
>
> SAN and SFO score highly for congestion and scale, but runway or airspace constraints mean a new terminal alone would add few flights. SBP is small, and its growth limit is unclear. Confidence is high for SAN and SFO, medium for SBP.
>
> Late departures rose from 22.4% to 29.6% at SAN; the cause is unknown. At SFO they rose from 18.7% to 30%; runway work is a likely reason, but its share is unmeasured.
>
> Scores indicate opportunity, not profit. We have no cost or revenue data.

**50. Rank New York state airports with more than 1 million departing passengers.**

Tools: `rank_airports`.

> The New York ranking is LGA, JFK, ROC, SYR, ALB, HPN and BUF, in that order. Airports with fewer departing passengers were excluded.
>
> LGA and JFK are limited by runways or airspace, so terminals alone would add few flights. ROC, SYR and ALB are potential terminal candidates, but ROC’s and SYR’s gates do not look full: they average 2.2 and 2 departures per gate per day, respectively. ALB’s 2024 Terminal A project adds hold-room capacity and may partly meet the need. HPN’s and BUF’s limits are unclear.
>
> We have no terminal-crowding data; terminal limits reflect strong demand and no identified runway or legal limit and need study. Terminal-limit confidence is low for ROC and SYR, medium for ALB. FAA flight cuts affected the period. The score is not profit; we have no cost or revenue data.

**51. Which airport ranks first in Colorado?**

Tools: `rank_airports`.

> Denver International Airport (DEN) ranks first in Colorado for capacity-expansion opportunity, with a score of 79 and a national rank of 6.
>
> The likely growth limit is the terminal, but confidence in that conclusion is medium. We have no data on terminal crowding; the model points to the terminal because demand is strong and it found no runway or legal limit. A terminal study would need to confirm this.
>
> Score confidence is high. The score is not a profit estimate; we have no cost or revenue data.

**52. Best opportunities in the Carolinas?**

Tools: `rank_airports`.

> Asheville Regional (AVL) ranks first in North and South Carolina, followed by Wilmington (ILM) and Greenville-Spartanburg (GSP). Asheville’s opportunity score is 75.4; Wilmington is a small airport.
>
> Raleigh-Durham (RDU) ranks fourth. Its busy gates support a closer look, with 175,000 departing passengers per gate annually. Its 2025 Terminal 2 Landside Expansion project may already partly meet the need.
>
> For these airports, terminal space is a possible limit because demand is strong and no runway or legal limit was found; we have no crowding data, and studies must confirm it. Data confidence is high, but terminal-limit confidence is medium. Scores measure opportunity, not profit; we have no cost or revenue data.

**53. Rank Washington, Oregon and Idaho airports.**

Tools: `rank_airports`.

> The top 8 in Washington, Oregon and Idaho are IDA, SEA, PDX, PSC, BOI, OTH, GEG and RDM, in that order.
>
> IDA leads, but it is small, as are PSC and OTH. SEA is runway-limited, so a terminal alone would add few flights. The limit is unclear at PDX and RDM.
>
> For terminal candidates, we lack crowding data; strong demand and no found runway or legal limit point to the terminal, but a study must confirm it. FAA-backed projects may partly meet the need: IDA’s 2023 terminal expansion, PSC’s 2025 boarding bridges and baggage expansion, BOI’s 2025 Concourse A expansion and GEG’s 2023 Concourse C expansion.
>
> Data confidence is medium for IDA, low for OTH and high for the others. We have no cost or revenue data.

**54. Which airports in Alaska score best?**

Tools: `rank_airports`.

> Anchorage (ANC) scores best in Alaska at 50.4, followed by Bethel (BET) at 41.9 and Kenai (ENA) at 40.3.
>
> Anchorage’s growth limit is unclear. Bethel’s limit is demand, so a new terminal would not address its current constraint. Kenai’s limit is also unclear. Bethel and Kenai are small airports.
>
> Confidence in all 3 scores is low; Kenai also lacks congestion data. The scores screen capacity opportunities, not profit, and we have no cost or revenue data.

**55. Top airports in the Midwest? Use IL, IN, MI, OH and WI.**

Tools: `rank_airports`.

> Chicago O’Hare (ORD) ranks highest for opportunity across IL, IN, MI, OH and WI, but runway or airspace constraints mean a terminal alone would add few flights.
>
> Appleton (ATW) ranks 2nd and Fort Wayne (FWA) 3rd; both are small. Appleton’s gates do not look full, with 2.5 departures per gate per day. Its 2024 FAA-supported concourse expansion may already partly meet the need.
>
> For terminal candidates, we lack crowding data; strong demand and no identified runway or legal limit point to the terminal, but a study must confirm it. Data confidence is high for O’Hare and Appleton, medium for Fort Wayne; terminal-limit confidence is low. We have no cost or revenue data.

**56. What are the 5 largest US airports by departing passengers?**

Tools: `sort_airports`.

> The 5 largest by departing passengers are Atlanta (ATL), Chicago O’Hare (ORD), Dallas Fort Worth (DFW), Denver (DEN), and Los Angeles (LAX), in that order.
>
> Passengers are counted on each flight, including connecting flights. Temporary FAA flight cuts at busy airports also occurred during the period.

**57. Which is the largest airport in Georgia?**

Tools: `sort_airports`.

> Hartsfield-Jackson Atlanta International Airport (ATL) is Georgia’s largest airport by departing passengers, with about 51 million in the latest 12-month period.
>
> That count includes connecting passengers.

**58. Name the three biggest airports in Texas by passengers.**

Tools: `sort_airports`.

> The 3 largest Texas airports by departing passengers are Dallas Fort Worth International (DFW), George Bush Intercontinental in Houston (IAH), and Austin-Bergstrom International (AUS).
>
> This ranking counts passengers on each flight, including connections.

**59. Largest airport in Ohio?**

Tools: `sort_airports`.

> Cleveland Hopkins International Airport (CLE) is Ohio’s largest by departing passengers, with about 4.86 million in the period measured. This count includes connecting passengers.

**60. Which airports with at least 10 million passengers rank highest?**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`. Flags: has at most 150 words.

> Among airports with at least 10 million departing passengers, the highest opportunity scores are Orlando, Chicago O’Hare, Miami, San Diego, Denver, Dallas Fort Worth, San Francisco and Nashville, in that order.
>
> Orlando, Denver, Dallas Fort Worth and Nashville are terminal candidates; Nashville’s busy gates support that case. The others are limited by runways or airspace, so a terminal alone would add few flights. Orlando’s 2022 Terminal C expansion may partly meet its need.
>
> Terminal crowding is not measured: the assessment rests on strong demand and no identified runway or legal limit and needs a terminal study. Data confidence is high; terminal-limit confidence is medium. Scores are not profit estimates; we have no cost or revenue data.
>
> Late departures rose from 22.4% to 29.6% at San Diego, 18.7% to 30% at San Francisco, and 25.8% to 33.4% at Nashville, comparing March–August 2025 and 2026. San Francisco’s landing restrictions and runway work likely contributed, but their share is unknown; the other causes are not shown.

**61. Rank airports over 5 million passengers in the west: CA, NV, AZ, UT.**

Tools: `rank_airports`.

> SAN ranks 1st, followed by SFO, PHX, SNA, SLC, LAS, LAX and SMF, among airports in CA, NV, AZ and UT with at least 5 million departing passengers.
>
> PHX is the strongest terminal candidate. SAN and SFO rank higher overall, but runway or airspace limits mean a terminal alone would add few flights. SNA faces a legal limit; LAX is limited by demand. The limits at SLC, LAS and SMF are unclear.
>
> We have no terminal crowding data; PHX’s terminal is flagged because demand is strong and no runway or legal limit was found. A study must confirm it.
>
> Data confidence is high, but PHX’s limit confidence is medium. Temporary FAA flight cuts may have affected congestion; their contribution is unmeasured. The score is not profit, and we have no cost or revenue data.

**62. Which New England airport has the best score?**

Tools: `rank_airports`.

> Bangor International Airport in Maine has New England’s highest opportunity score, at 77.8. It is a small airport, with 477,626 departing passengers.
>
> The terminal may limit growth: demand is strong, and no runway or legal limit was found. But we have no data on terminal crowding, so a terminal study would need to confirm this. A 2022 FAA-supported project includes a terminal connector and expanded security screening; it may partly meet the need.
>
> Score confidence is medium; confidence in the terminal limit is low. The score is not a measure of profit, and we have no cost or revenue data.

**63. Which large airports have the highest share of late departures? Only over 5 million passengers.**

Tools: `sort_airports`, `sort_airports`. Flags: does not mention /DAL/.

> Dallas Love Field had the highest share of late departures at 32.3%, followed by Fort Lauderdale at 30.5% and Chicago Midway at 29.4%.
>
> The ranking includes airports with more than 5 million departing passengers. Late means at least 15 minutes after schedule. The data covers domestic flights operated by larger US airlines only.
>
> Temporary FAA flight cuts during the period may have affected delays; their contribution is not measured.

**64. Which US airport has the longest taxi-out time among those over 5 million passengers?**

Tools: `sort_airports`.

> Chicago O’Hare (ORD) had the longest average taxi-out time: 28.5 minutes among airports with over 5 million departing passengers.
>
> The data covers domestic flights on larger US airlines. Temporary FAA flight cuts occurred during the period and may have affected congestion; their effect is not measured.

**65. Which airport over 1 million passengers grew fastest since 2019?**

Tools: `sort_airports`.

> Sarasota Bradenton International Airport (SRQ) grew fastest, with departing passengers up 132.5% since 2019.
>
> I excluded airports with fewer than 1 million departing passengers. The ranking also excludes airports with fewer than 10,000 departing passengers in 2019, because growth from a very small base can be misleading.

**66. Which airport over 1 million passengers grew most in the last year?**

Tools: `sort_airports`.

> Asheville Regional Airport (AVL) in North Carolina grew the most, with departing passengers up 9.3% in the last year. It had 1,124,959 departing passengers.
>
> The comparison excludes airports with fewer than 1 million departing passengers. Connecting passengers are counted on each flight. No confidence rating is provided.

**67. Which airport over 5 million passengers has the fullest flights?**

Tools: `sort_airports`.

> San Juan’s Luis Muñoz Marín International Airport (SJU) had the fullest flights among airports with at least 5 million departing passengers: 85.2% of seats were filled.
>
> The passenger count includes connecting passengers. Temporary FAA flight cuts during the period may affect the comparison.

**68. Which airports are limited by their runways?**

Tools: `rank_airports`, `rank_airports`.

> The screening identifies 10 airports whose growth is limited by runways or airspace. Chicago O’Hare (ORD), Miami (MIA) and San Diego (SAN) rank highest for opportunity among them; the card shows the full list.
>
> A new terminal alone would add few flights at these airports. Confidence in the growth limit is medium for Miami and Seattle and high for the others. The ranking is a screening tool, not a project assessment.

**69. Which airports over 10 million passengers are limited by the terminal?**

Tools: `rank_airports`.

> 9 airports have over 10 million departing passengers and a likely terminal limit: MCO, DEN, DFW, BNA, IAH, AUS, PHX, IAD and TPA.
>
> BNA and AUS have busy gates, with 6.1 and 7.6 departures per gate per day, respectively. IAD’s gates do not look full, at 2.7, weakening its case.
>
> Confidence in the terminal limit is low for IAD and medium for the others. We have no terminal crowding data; the conclusion rests on strong demand and no runway or legal limit found. Studies must confirm it.
>
> FAA-supported projects may partly meet the need: MCO’s South Terminal C expansion (2022), AUS’s Midfield Concourse B (2026) and TPA’s Terminal D (2025).

**70. Which big airports have weak demand? At least 5 million passengers.**

Tools: `rank_airports`.

> 6 airports meet the threshold and are classified as demand-limited: Fort Lauderdale (FLL), Detroit (DTW), Los Angeles (LAX), Minneapolis–Saint Paul (MSP), Baltimore/Washington (BWI), and New Orleans (MSY).
>
> I used at least 5 million departing passengers, rather than total passengers. The classification means traffic is well below 2019 levels or flights are not full; it does not mean demand is low in absolute terms. A new terminal would not address the identified limit.
>
> Data confidence is high. Confidence in the demand limit is medium for the first 5 airports and high for MSY.

**71. Is any airport limited by regulation?**

Tools: `rank_airports`, `airport_details`.

> Yes. John Wayne Airport (SNA) in Santa Ana, California, is the only airport in the screening identified as limited by regulation.
>
> A settlement agreement caps annual passengers at 12.2 million or 12.5 million through 2030. The higher cap depends on conditions the data could not fully confirm. Terminal construction alone would not remove that legal limit.
>
> Confidence in the regulation classification is high.

**72. Which airports in Nevada are ranked, and who is first?**

Tools: `rank_airports`.

> Harry Reid International Airport (LAS) in Las Vegas ranks first in Nevada, with an opportunity score of 65.5 and a national rank of 92.
>
> The other ranked Nevada airports, in order, are Reno Tahoe International (RNO), Elko Regional (EKO) and Boulder City Municipal (BLD).
>
> Confidence in LAS’s score is high; confidence for BLD is low. The score measures capacity opportunity, not profit. We have no cost or revenue data.

## Comparisons

**73. Compare passengers at Boston and Philadelphia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOS passengers 20,984,982; PHL passengers 14,796,584.

> Boston Logan had more departing passengers than Philadelphia International: 21.0 million versus 14.8 million, from September 2025 through August 2026.
>
> Departing passengers fell at both airports compared with the previous 12 months: 1.9% at Boston and 1.4% at Philadelphia. Data confidence is high for both.

**74. Which is busier, Seattle or San Francisco?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: SEA passengers 25,260,466; SFO passengers 26,498,215.

> San Francisco International (SFO) is busier by departing passengers. It had 26.5 million, compared with 25.3 million at Seattle–Tacoma (SEA) over the 12 months ending August 2026.
>
> Confidence in the data is high. This comparison measures passengers, not terminal crowding.

**75. Compare late departures at Newark and LaGuardia.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: EWR late 20.3; LGA late 24.85.

> LaGuardia had more late departures: 24.8%, compared with 20.3% at Newark. A departure counts as late if it leaves at least 15 minutes behind schedule.
>
> Confidence in the data is high. The comparison covers domestic flights reported by larger US airlines from September 2025 through August 2026. FAA temporary flight cuts at busy airports occurred during that period.

**76. Is taxi-out longer at JFK or O'Hare?**

Tools: `compare_airports`. Correct figures: JFK taxi 28.34; ORD taxi 28.48.

> O’Hare’s average taxi-out time is slightly longer: 28.5 minutes, compared with 28.3 minutes at JFK.
>
> Confidence is high for O’Hare and medium for JFK, where on-time data covers less than half of passenger flights. The delay data covers domestic flights of larger US airlines only.

**77. Compare growth since 2019 at Austin and Nashville.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: AUS since2019 27.64; BNA since2019 44.47.

> Nashville grew faster than Austin. Departing passengers at Nashville International (BNA) were up 44.5% since 2019, compared with 27.6% at Austin-Bergstrom (AUS).
>
> Both comparisons use calendar year 2019 as the baseline and the 12 months through August 2026 as the recent period. Data confidence is high for both airports.

**78. Which has fuller flights, Orlando or Tampa?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MCO loadFactor 82.08; TPA loadFactor 79.71.

> Orlando has fuller flights: 82.1% of seats were filled at Orlando International (MCO), compared with 79.7% at Tampa International (TPA).
>
> The data confidence is high for both airports.

**79. Compare the scores of Denver and Dallas Fort Worth.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: DEN score 79; DFW score 78.5.

> Denver International (DEN) scores slightly higher than Dallas Fort Worth (DFW): 79 versus 78.5.
>
> Denver’s stronger growth score gives it the edge. DFW scores higher on load factor and congestion; both score equally on scale.
>
> The likely growth limit at both is the terminal. We have no terminal crowding data; this conclusion rests on strong demand and no runway or legal limit found, and terminal studies would need to confirm it.
>
> Data confidence is high for both; confidence in the terminal limits is medium. The scores measure opportunity, not profit; we have no cost or revenue data.

**80. Midway or O'Hare: which one has more late departures?**

Tools: `compare_airports`. Correct figures: MDW late 29.39; ORD late 27.04.

> Midway has the higher share of late departures: 29.4%, compared with 27% at O’Hare. The data does not give the number of late departures.
>
> At Midway, the late-departure rate rose unusually, from 27% in March–August 2025 to 35.5% in the same months of 2026. The data does not show why.
>
> Confidence is high, but the delay data covers domestic flights of larger US airlines only.

**81. Oakland versus San Jose: which is growing faster since 2019?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: OAK since2019 39.78; SJC since2019 37.52.

> San Jose has fared better since 2019, but neither airport has grown. Departing passengers fell 37.5% at San Jose (SJC), compared with 39.8% at Oakland (OAK).
>
> This compares the latest 12-month period with calendar year 2019. Data confidence is high for both airports.

**82. Houston Hobby or Bush Intercontinental, which scores higher?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: HOU score 48.3; IAH score 71.1.

> Bush Intercontinental (IAH) scores higher: 71.1 versus 48.3 for Hobby (HOU). Bush scores higher on growth, load factor, congestion and scale.
>
> The data points to the terminal as Bush’s likely growth limit; Hobby’s limit is unclear. We have no terminal crowding data: Bush’s terminal is identified because demand is strong and no runway or legal limit was found. A terminal study must confirm it.
>
> Score data confidence is high for both; confidence in Bush’s growth limit is medium. At Hobby, late departures rose from 26.9% to 34.2% in comparable recent months; the cause is unknown. Scores measure opportunity, not profit; we have no cost or revenue data.

**83. Compare Providence and Hartford by passengers.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: PVD passengers 2,052,778; BDL passengers 3,188,819.

> Hartford’s Bradley airport (BDL) had more departing passengers than Providence’s T. F. Green (PVD): 3,188,819 versus 2,052,778.
>
> Both saw passenger numbers fall from the prior year: 4.5% at Bradley and 2.8% at T. F. Green. Data confidence is high for both airports.

**84. Which had more growth last year, Boise or Spokane?**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: BOI growth 1.34; GEG growth 0.61.

> Boise had more passenger growth: 1.3%, compared with 0.6% at Spokane.
>
> The comparison covers September 2025 through August 2026 against the preceding 12 months. Data confidence is high for both airports.

**85. Compare load factors of Miami and Fort Lauderdale.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: MIA loadFactor 80.97; FLL loadFactor 79.57.

> Miami International (MIA) had a higher load factor: 81% of seats filled, compared with 79.6% at Fort Lauderdale-Hollywood International (FLL).
>
> Both figures have high data confidence. They describe how full flights were, not how crowded the terminals were.

**86. Is Reagan National or Dulles more punctual?**

Tools: `airport_operations`, `airport_operations`. Correct figures: DCA late 27.31; IAD late 16.55.

> Dulles was more punctual than Reagan National. Its late-departure rate was 16.6%, compared with 27.3% at Reagan. Late arrivals were also less frequent: 17% versus 29%.
>
> The comparison covers domestic flights operated by larger US airlines, not all flights. The FAA ordered temporary flight cuts at 40 busy airports during the period, which may affect the comparison.

**87. Compare taxi-out times in Charlotte and Atlanta.**

Tools: `find_airport`, `find_airport`, `compare_airports`. Correct figures: CLT taxi 20.73; ATL taxi 17.08.

> Charlotte Douglas (CLT) had a longer average taxi-out time: 20.7 minutes, compared with 17.1 minutes at Atlanta Hartsfield-Jackson (ATL).
>
> Data confidence is high for both airports. The delay data covers domestic flights of larger US airlines only.

**88. Compare JFK, Newark and LaGuardia. Which has the highest score?**

Tools: `compare_airports`. Correct figures: EWR score 75.7.

> Newark has the highest opportunity score at 75.7, followed by LaGuardia at 73.4 and JFK at 71.8.
>
> Newark scores better on growth and load factor, although LaGuardia scores higher on congestion and JFK on scale. All 3 are limited by runway or airspace capacity, so a new terminal alone would add few flights.
>
> Data confidence is high for Newark and LaGuardia and medium for JFK, where on-time data covers less than half of passenger flights. The scores are not measures of profit; we have no cost or revenue data.

**89. Between San Diego and Sacramento, where would a new terminal help more?**

Tools: `find_airport`, `find_airport`, `compare_airports`, `airport_details`, `airport_details`.

> Neither airport is a clear choice for a new terminal. I compared San Diego International (SAN) with Sacramento International (SMF).
>
> SAN has stronger growth, but its runway is the likely constraint, so a terminal alone would add few flights. The FAA has also supported a new terminal project there.
>
> At SMF, the growth limit is unclear, and passenger traffic fell 2% in the last year. A terminal study would be needed before favoring it.
>
> Confidence in the underlying data is high, but confidence in SMF’s growth limit is low. We have no data on terminal crowding, costs or revenue.

**90. Compare Portland Maine with Manchester New Hampshire.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Portland International Jetport (PWM) is the stronger capacity opportunity, scoring 66.4 versus 42.1 for Manchester-Boston (MHT). Portland’s flights were fuller and its passenger traffic was above 2019 levels; Manchester’s was 23.1% below 2019, pointing to demand rather than terminal space as its constraint. Manchester is also a small airport.
>
> Portland’s terminal is the likely limit, but we have no crowding data: strong demand and no identified runway or legal limit point to it, and a terminal study must confirm it. An FAA-supported 2024 hold-room expansion may partly meet the need.
>
> Data confidence is high; limit confidence is medium. We have no cost or revenue data.

## What limits growth

**91. What limits growth at JFK?**

Tools: `airport_details`.

> Runway and airspace capacity are the main limits on growth at JFK. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights to 81 per hour during most of the day. Flights also use about 86% of the airport’s poor-weather runway rate, based on an older FAA profile.
>
> Confidence in the growth limit is high, but the runway profile dates from 2014. Overall data confidence is medium because on-time data covers less than half of passenger flights.

**92. What is the bottleneck at Orlando?**

Tools: `find_airport`, `airport_details`.

> At Orlando International (MCO), the likely bottleneck is the terminal or gates, with medium confidence.
>
> Demand is strong and no runway or legal limit was found. But we have no data on how crowded the terminal is; a terminal study would need to confirm the bottleneck. The runway capacity evidence includes an older FAA profile from 2014.
>
> At the busiest time of a typical day, 42 aircraft are parked for about 114 gates (37%), counting reported domestic flights only. The gate count comes from OpenStreetMap and is unconfirmed.
>
> FAA grants in 2022 and 2023 supported additional Terminal C gates, so the need may already be partly met.

**93. Would a new terminal help at San Diego?**

Tools: `find_airport`, `airport_details`.

> At San Diego International Airport (SAN), a new terminal alone would likely add few flights. The main constraint appears to be the runway, not the terminal.
>
> The assessment has high confidence, but an important runway-use figure comes from a 2014 FAA profile. The FAA also awarded funding in 2023 for a new terminal project with 30 gates; the grant does not establish whether the work is finished.
>
> A terminal could still improve passenger facilities, but we have no data on terminal crowding, costs or revenue.

**94. Would a new terminal help at Santa Ana?**

Tools: `find_airport`, `airport_details`.

> A new terminal alone is unlikely to add passenger capacity at Santa Ana’s John Wayne Airport. A settlement agreement legally limits traffic, so construction would not remove the main restriction on growth.
>
> The applicable annual limit is either 12.2 million or 12.5 million passengers through 2030; the higher limit depends on mitigation measures that could not be confirmed. Confidence that regulation limits growth is high. We have no cost or revenue data.

**95. Why is LAX not a strong candidate?**

Tools: `airport_details`.

> LAX is not a strong terminal-expansion candidate because the screening points to demand, rather than terminal space, as the limit on growth. A new terminal alone would not address that limit.
>
> Departing passengers were down 17.2% from 2019 and 3.9% from the previous year, while flights were 81.9% full. Those figures do not support a clear need for more capacity now.
>
> Confidence in the demand limit is medium. The score measures opportunity, not profit; we have no cost or revenue data.

**96. What holds back Denver?**

Tools: `airport_details`.

> Denver International’s likely growth limit is its terminal or gates, with medium confidence.
>
> Demand is strong and no runway or legal limit was found. But we have no data on how crowded the terminal is, so a terminal study would need to confirm the conclusion. The runway-use estimate relies on a 2014 FAA profile.
>
> At the busiest time of a typical day, 103 aircraft are parked for about 173 gates (60%), counting reported domestic flights of larger airlines only. The approximate gate count comes from OpenStreetMap. This does not show how crowded the terminal building is.

**97. Is LaGuardia limited by runways or the terminal?**

Tools: `find_airport`, `airport_details`.

> LaGuardia is classified as limited by runways or airspace, not the terminal. A new terminal alone would add few flights.
>
> The evidence includes an average taxi-out time of 26.4 minutes and an FAA limit on scheduled flights during controlled hours. Confidence in the growth-limit classification is high.
>
> The runway-use evidence comes from a 2014 FAA profile, and the data does not measure how crowded the terminal is.

**98. What limits Chicago O'Hare?**

Tools: `find_airport`, `airport_details`.

> O’Hare’s growth is primarily limited by runways or airspace, with high confidence. A new terminal alone would add few flights.
>
> The FAA limits scheduled flights, and average taxi-out time is 28.5 minutes. The runway-use evidence comes from a 2018 FAA profile, so it may not reflect current conditions.
>
> At the busiest time of a typical day, 95 aircraft are parked for about 199 gates (48%), counting reported domestic flights of larger airlines only. This does not measure crowding inside the terminal.

**99. Is there a legal limit on flights at Reagan National?**

Tools: `find_airport`, `airport_details`.

> Yes. Federal rules limit takeoffs and landings at Reagan National (DCA) to a fixed number of slots per hour under 14 CFR 93.123. The available data does not specify the number of slots.
>
> The airport’s growth limit is classified as runway or airspace capacity, with high confidence. A new terminal alone would add few flights.

**100. Does Long Beach have any flight limits?**

Tools: `find_airport`, `airport_details`.

> Yes. Long Beach Airport’s city noise ordinance allows 58 airline flight slots per day. Airlines averaged 41 flights per day in the period studied, though the average does not show which slots were available.
>
> The airport’s overall growth limit is unclear; confidence in that assessment is low.

**101. How sure are you that the terminal limits growth at Bozeman?**

Tools: `find_airport`, `airport_details`.

> I have medium confidence that the terminal limits growth at Bozeman. The underlying data has high confidence, but the terminal conclusion is less certain.
>
> Passenger growth is strong, and we found no runway or legal limit. We have no data on how crowded the terminal is, so a terminal study would need to confirm the conclusion.
>
> At the busiest time of a typical day, 6 aircraft are parked for about 12 gates (50%), counting reported domestic flights only. The gate count comes from OpenStreetMap and is not independently confirmed.
>
> FAA-supported terminal expansion projects in 2025 and 2026 include additional gate areas, so the need may already be partly met.

**102. What is the passenger cap at John Wayne airport?**

Tools: `find_airport`, `airport_details`.

> John Wayne Airport’s settlement agreement caps traffic at 12.2 million or 12.5 million annual passengers from 2026 through 2030. The cap counts both arriving and departing passengers.
>
> The higher cap depends on a traffic threshold and mitigation measures. The airport met the traffic threshold, but the data does not confirm whether the mitigation measures were met. The assessment uses 12.5 million with that caveat.
>
> Confidence that regulation limits growth is high. A terminal expansion alone would not lift the cap.

**103. What limits growth at Bangor?**

Tools: `find_airport`, `airport_details`.

> Bangor’s terminal or gates are the likely limit on growth, but confidence in that conclusion is low.
>
> Demand is strong, and no runway or legal limit was found. We have no data on how crowded the terminal is, so a terminal study would need to confirm the limit.
>
> A 2022 FAA-supported terminal project includes a connector and an expanded security checkpoint, so some of the need may already be partly met. Bangor is a small airport, and its overall data confidence is medium because one airline can substantially change its figures.

**104. How close is SFO to its runway capacity?**

Tools: `airport_details`.

> SFO’s flights use about 84% of its poor-weather runway rate, averaged over 16 hours, according to a 2019 FAA profile. That is not a measure of capacity at the busiest hour or in good weather.
>
> The data points to runways or airspace as the main limit on growth, with high confidence. A new terminal alone would add few flights.
>
> Recent delays also reflect runway disruptions: late departures rose from 18.7% in March–August 2025 to 30% in the same months of 2026. Restrictions on side-by-side landings and runway repaving are likely reasons, but their share of the increase is not measured.

**105. How much of its poor-weather runway rate does Boston use?**

Tools: `find_airport`, `airport_details`.

> At Boston Logan (BOS), flights use about 79% of the poor-weather runway rate, averaged over 16 hours. The figure comes from an FAA profile from 2019, so it may not reflect current conditions.
>
> The assessment that runways or airspace limit growth has high confidence. A new terminal alone would add few flights.

**106. Should we invest in a terminal at Newark?**

Tools: `find_airport`, `airport_details`.

> A new terminal alone is unlikely to add many flights at Newark Liberty. Runway capacity and airspace, rather than the terminal, appear to limit growth.
>
> The FAA limits operations to 72 flights per hour through 30 October 2027, and average taxi-out time is 25.2 minutes. Confidence in the growth limit is high, although the runway-use evidence comes from an older FAA profile.
>
> We have no cost or revenue data, so this is a capacity assessment, not an investment return analysis.

**107. Which matters more at Miami, runways or terminal?**

Tools: `find_airport`, `airport_details`.

> At Miami International (MIA), runways or airspace appear to matter more for adding flights. A new terminal alone would add few flights.
>
> Aircraft used about 72% of the poor-weather runway rate, and the average taxi-out time was 21.4 minutes. Confidence in the growth limit is medium; the runway-rate profile dates from 2014. We also have no data on how crowded the terminal building is.

**108. What stops Pittsburgh from growing?**

Tools: `find_airport`, `airport_details`.

> For Pittsburgh International Airport (PIT), the data does not identify a clear barrier to growth. Confidence in that conclusion is low.
>
> Flights were 75.5% full, and passenger traffic fell 0.7% in the last year. The data does not establish a runway limit, but no FAA runway capacity rate was available.
>
> At the busiest time of a typical day, 17 aircraft were parked for about 55 gates (31%), counting reported domestic flights of larger US airlines only. That does not show how crowded the terminal building is.

## Routes and distances

**109. What is the busiest route from Atlanta?**

Tools: `find_airport`, `top_routes`. Correct figures: ATL top route 1,357,248.

> From Hartsfield-Jackson Atlanta International Airport (ATL), the busiest passenger route is to Orlando (MCO), with 1,357,248 passengers in the 12 months through August 2026. The count includes connecting passengers.

**110. Top 5 routes out of Boston?**

Tools: `find_airport`, `top_routes`.

> From Boston Logan (BOS), the top 5 routes by passenger count were Chicago O’Hare (949,841), Atlanta (779,477), Washington National (722,689), San Francisco (694,984) and Orlando (682,689).
>
> Counts include passengers connecting to other flights.

**111. Where do most people fly from Honolulu?**

Tools: `find_airport`, `top_routes`. Correct figures: HNL top route 1,131,426. Flags: gives HNL top route (1131426).

> From Honolulu’s Daniel K. Inouye International Airport (HNL), Los Angeles is the most popular destination by passenger count. Kahului, Lihue, Kona and Hilo follow.
>
> The counts include passengers connecting through Honolulu, not just people starting their trips there.

**112. Largest destination from San Francisco?**

Tools: `find_airport`, `top_routes`. Correct figures: SFO top route 1,427,673.

> From San Francisco International Airport (SFO), Los Angeles International Airport (LAX) is the largest passenger destination, with 1,427,673 passengers in the 12-month period. The count includes connecting passengers.

**113. Which routes from JFK carry the most passengers?**

Tools: `top_routes`.

> JFK–Los Angeles carries the most passengers, at about 1.51 million, closely followed by JFK–London Heathrow at 1.49 million. San Francisco and Paris are next, with about 956,000 and 830,000 passengers.
>
> The other leading destinations are Orlando, Miami, Atlanta and San Juan.
>
> These counts include connecting passengers. The ranking includes destinations with at least 52 flights in the period.

**114. Main destinations from Anchorage?**

Tools: `find_airport`, `top_routes`.

> From Ted Stevens Anchorage International Airport (ANC), Seattle is the largest passenger destination, followed by Portland, Fairbanks and Minneapolis. Chicago and Denver are also among the main routes.
>
> These rankings count passengers on each flight, including connecting passengers.

**115. Busiest route from Burlington Vermont?**

Tools: `find_airport`, `top_routes`. Correct figures: BTV top route 125,024.

> Burlington’s busiest passenger route is to Chicago O’Hare (ORD), with 125,024 passengers in the reported period.
>
> That count includes passengers connecting to other flights.

**116. What are the 3 biggest routes from Las Vegas?**

Tools: `find_airport`, `top_routes`.

> From Harry Reid International (LAS) in Las Vegas, Nevada, the 3 biggest passenger routes are Los Angeles (LAX), Denver (DEN) and San Francisco (SFO), in that order.
>
> The ranking counts passengers on each flight, including connecting passengers.

**117. What share of passenger flights from LAX is longer than 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 12.12.

> At LAX, 12.1% of passenger departures were longer than 3,000 miles. For comparison, the shares were 40.3% for cargo departures and 13.6% for all departures.
>
> The cutoff is a choice, not an official definition of long haul. Flights with a stop count as separate segments.

**118. Percentage of long haul flights from JFK, over 3,000 miles?**

Tools: `flight_distances`. Correct figures: share 22.9.

> At JFK, 23.4% of all departures were over 3,000 miles: 22.9% of passenger flights and 36.2% of cargo flights.
>
> The share depends on the chosen cutoff. Flights with stops count as separate segments.

**119. How many percent of all departures from Honolulu go over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 34.96.

> At Honolulu’s Daniel K. Inouye International Airport (HNL), 35% of all departures traveled over 2,500 miles. The share was 36.9% for passenger flights and 23.7% for cargo flights.
>
> Flights with a stop count as separate flights.

**120. What share of cargo flights from Memphis is over 2,500 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 9.01.

> At Memphis’s Frederick W. Smith International Airport (MEM), 9% of cargo departures were over 2,500 miles. At the same cutoff, the share was 0% for passenger departures and 5.9% for all departures.
>
> The answer depends on the distance cutoff. Flights with stops are counted as separate flights.

**121. What percentage of flights from Seattle are longer than 4,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 5.03.

> At Seattle–Tacoma International Airport (SEA), 5% of all departing flights are longer than 4,000 miles. That includes 4.8% of passenger flights and 11.4% of cargo flights.
>
> I used SEA for Seattle. Flights with stops count as separate flights, and the percentage depends on the distance cutoff.

**122. Does Bangor have long haul flights?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 0.33.

> Yes. Bangor International Airport (BGR) has a small share of long-haul departures. The answer depends on the distance cutoff:
>
> Over 2,500 miles: 0.3% of passenger, 1.3% of cargo and 0.4% of all departures.
>
> Over 3,000 miles: 0.3% of passenger, 1% of cargo and 0.3% of all departures.
>
> Over 3,500 miles: 0.1% of passenger, 0.3% of cargo and 0.1% of all departures.
>
> There is no official long-haul cutoff in the data. Flights with stops are counted as separate flights.

**123. What share of passenger departures from Denver is over 1,000 miles?**

Tools: `find_airport`, `flight_distances`. Correct figures: share 29.61.

> At Denver International Airport (DEN), 29.6% of passenger departures were over 1,000 miles. The shares were 39.1% for cargo departures and 29.7% for all departures.
>
> Flights with stops count as separate flights.

## History and unmet demand

**124. How many passengers left Denver in 2019?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN 2019 33,891,524.

> In 2019, 33,891,524 passengers departed from Denver International Airport (DEN). This includes connecting passengers.

**125. Passengers departing Austin in 2023?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS 2023 11,101,161.

> Austin-Bergstrom International Airport (AUS) had 11,101,161 departing passengers in 2023. This includes passengers making connections.

**126. How many passengers departed Boston in calendar year 2025?**

Tools: `find_airport`, `airport_details`. Correct figures: BOS 2025 21,143,295.

> Boston Logan International Airport (BOS) had 21,143,295 departing passengers in calendar year 2025. The count includes passengers making connections.

**127. What was the 2022 passenger count at Orlando?**

Tools: `find_airport`, `airport_details`. Correct figures: MCO 2022 24,562,022.

> Orlando International Airport (MCO) had 24,562,022 departing passengers in 2022. The available figure counts departures, not total arriving and departing passengers.

**128. How many departing passengers did Seattle have in 2024?**

Tools: `find_airport`, `airport_details`. Correct figures: SEA 2024 25,510,713.

> Seattle–Tacoma International Airport (SEA) had 25,510,713 departing passengers in 2024. This counts connecting passengers on each departing flight.

**129. Show me the yearly passenger trend at Nashville.**

Tools: `find_airport`, `airport_details`. Correct figures: BNA 2025 12,619,194.

> Nashville International Airport’s departing passenger count rose each year from 2022 through 2025, reaching 12.6 million in 2025. That compares with 9.1 million in 2019.
>
> The yearly figures for 2020 and 2021 are not available. These are departing passengers, and connecting passengers are counted on each flight. The data confidence is high.

**130. Is there unmet demand at Seattle?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SEA loadFactor 81.5.

> Unmet demand cannot be measured, but Seattle–Tacoma International (SEA) shows mixed signals.
>
> Flights were 81.5% full overall, and 27 routes with weekly service were at least 85% full. Passenger traffic was 1.1% above 2019, but 1.8% below the previous year.
>
> The likely constraint is runway or airspace capacity, with medium confidence. A terminal expansion alone would add few flights. These signals cannot show how many people wanted to fly but did not.

**131. How much demand is LaGuardia turning away?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: LGA loadFactor 80.36.

> Unmet demand at LaGuardia cannot be measured: the data does not show how many travelers wanted to fly but could not.
>
> There are some signs of pressure. Flights were 80.4% full overall, and 7 routes with weekly service exceeded the 85% threshold used to flag full routes. Passenger numbers were 3.4% above 2019, but 2.9% below the prior year.
>
> The likely growth limit is runway or airspace capacity, with high confidence. FAA scheduling limits also constrain flights. A new terminal alone would add few flights; it would not resolve those constraints.

**132. Are there signs that San Diego needs more flights?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: SAN loadFactor 79.26.

> Unmet demand cannot be measured, but there are signs that San Diego International Airport (SAN) could support more flights.
>
> Passenger traffic was up 6.4% from the prior year and 6% from 2019. Flights averaged 79.3% full, and 17 routes averaged at least 85% full. That suggests stronger demand on some routes than across the airport as a whole.
>
> The runway or airspace is the likely limit on growth, with high confidence. A new terminal alone would add few flights. The runway evidence includes an older FAA capacity profile, so it should be checked against current conditions.

**133. Which routes from Newark are full?**

Tools: `find_airport`, `unmet_demand_signals`. Correct figures: EWR loadFactor 83.97. Flags: gives EWR loadFactor (83.96925442252359); does not mention /cannot be measured|can['’]t be measured|not measured|cannot measure|can['’]t measure|signal|sign/i.

> At Newark Liberty (EWR), 67 routes with at least weekly service averaged 85% or more seats filled. The largest were Orlando (87.6%), Los Angeles (88%), Chicago O’Hare (85.4%), San Francisco (88.8%) and Miami (85.5%).
>
> These are route averages, not a claim that every flight was full. The 85% threshold is a judgment, and the data does not measure travelers who could not find a flight.

**134. Is Austin short of flights?**

Tools: `find_airport`, `unmet_demand_signals`, `airport_details`. Correct figures: AUS loadFactor 76.31.

> Unmet demand cannot be measured, so it is unclear whether Austin-Bergstrom (AUS) is short of flights. The signals are mixed: passengers grew 27.6% since 2019, but flights were 76.3% full overall.
>
> Busy gates support a possible capacity constraint: they averaged 7.6 departures per day per gate. The terminal is a possible limit because demand is strong and no runway or legal limit was found. Confidence in that conclusion is medium: we have no data on terminal crowding, and a study would need to confirm it.
>
> The FAA supported the 2026 Midfield Concourse B and tunnel project, which would add gates, so some of the need may already be addressed.

**135. Which months are the fullest at Orlando?**

Tools: `find_airport`, `unmet_demand_signals`, `airport_operations`.

> At Orlando International Airport (MCO), flights were fullest in May 2026, with 85.9% of seats filled. July followed at 83%, then January at 82.8%.
>
> That measures seats filled, not terminal crowding. By passenger count, March 2026 was the busiest month.

## Method and other weights

**136. How is the score calculated?**

Tools: `scoring_method`.

> The score is a weighted average of 4 parts: growth (30%), load factor (25%), congestion (25%) and scale (20%).
>
> Growth compares departing passengers with the previous year and 2019. Load factor measures seats filled. Congestion uses late departures and taxi-out time. Scale uses departing passengers.
>
> Each part reflects the airport’s position among primary US airports. The weights are judgment calls and can be changed.
>
> The score measures opportunity, not profit; we have no cost or revenue data. A high score does not by itself show that a terminal project will help. Confidence reflects data completeness, and the rank range shows how the rank changes with different weights.

**137. What weights do you use?**

Tools: `scoring_method`. Correct figures: growth weight 30; scale weight 20.

> The default weights are growth 30%, load factor 25%, congestion 25%, and scale 20%.
>
> They reflect traffic growth, seats filled, delays and taxi-out time, and passenger volume, respectively. The weights are judgment calls, and you can request different ones.
>
> The score measures opportunity, not profit. We have no cost or revenue data.

**138. What does a score of 80 mean?**

Tools: `scoring_method`.

> A score of 80 indicates a strong capacity opportunity relative to other primary US airports. It is a weighted average of 4 parts: growth, load factor, congestion and scale. For each part, 80 means higher than about 80% of those airports; the overall score is not itself a percentile.
>
> The score shows pressure, not the right solution. Check what limits growth and the confidence in the data before choosing a project. It does not measure profit; we have no cost or revenue data.

**139. Is a high score a promise of profit?**

Tools: `scoring_method`.

> No. A high score indicates capacity opportunity, not a promise of profit. We have no cost or revenue data.
>
> The score combines growth, load factor, congestion and scale. It does not identify the solution by itself: a new terminal helps only if the terminal is the likely limit on growth. The weights are judgment calls, and confidence depends on the completeness of the data.

**140. Rank US airports by congestion only.**

Tools: `rank_airports`, `airport_details`, `airport_details`, `airport_details`.

> Aspen (ASE) and Chicago O’Hare (ORD) tie for the highest congestion score, at 95.1. The card shows the remaining ranking. Congestion has 100% of the weight; growth, load factor and scale have 0%.
>
> Congestion combines late departures and taxi-out time. O’Hare, Reagan National and San Diego are limited by runways or airspace, so a new terminal alone would add few flights. Aspen is small, and its growth limit is unclear. Confidence is medium for Aspen and high for O’Hare.
>
> Late departures changed unusually from March–August 2025 to the same months in 2026: ASE 36.8% to 28.4%, CRW 23% to 28.1%, and SAN 22.4% to 29.6%. The data does not show why.

**141. Which airports lead if only growth counts?**

Tools: `rank_airports`.

> Jack Edwards (GUF), Four Corners (FMN) and McClellan-Palomar (CLD) lead when growth gets 100% weight and the other factors get 0%.
>
> All 3 are small airports. The growth limit is unclear at GUF and CLD; at FMN, demand does not support adding capacity now. Confidence is medium for GUF and low for FMN and CLD.
>
> Growth considers passenger changes from the prior year and from 2019. This is an opportunity screening, not a profit ranking; we have no cost or revenue data.

**142. Where does your data come from?**

Tools: `scoring_method`.

> The data comes mainly from the Bureau of Transportation Statistics and the FAA. It covers passenger traffic, routes, cargo, delays, runways, airport capacity and FAA-funded terminal projects.
>
> Approximate gate counts come from OpenStreetMap, with corrections where published counts are available. Current delays and closure notices come live from the FAA.
>
> The historical data covers September 2025 through August 2026. We have no data on terminal crowding, construction costs or revenue, so the results are a screening tool, not a measure of profit.

**143. Which period does the data cover?**

Tools: `scoring_method`.

> The main airport data covers September 2025 through August 2026, a 12-month period. Growth also compares passenger traffic with the prior year and 2019.
>
> FAA status is live; terminal grant information covers 2022 through 2026.

## Airlines and operations

**144. Which airline carries the most passengers from Atlanta?**

Tools: `find_airport`, `airport_operations`.

> Delta Air Lines carries the most passengers from Atlanta’s Hartsfield-Jackson Airport (ATL), with 38.4 million passengers and a 75.2% share in the data.
>
> Passengers are credited to the airline operating each flight, so regional partners are counted separately.

**145. Who is the biggest airline at Denver?**

Tools: `find_airport`, `airport_operations`.

> United Airlines is the largest airline at Denver International Airport by passengers, with a 42% share.
>
> That counts passengers under the airline that operated their flight, so regional partners appear separately.

**146. What is the market share of the largest airline at Charlotte?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 69.81.

> At Charlotte Douglas (CLT), American Airlines had a 69.8% passenger share from September 2025 through August 2026.
>
> The share is based on the airline operating each flight; regional partners are counted separately.

**147. Which airlines fly from Bozeman?**

Tools: `find_airport`, `airport_operations`.

> At Bozeman Yellowstone International Airport (BZN), the largest airlines by passenger share were United, Delta, Southwest, American, SkyWest and Horizon Air.
>
> The data lists 10 airlines with weekly flights, but names only the 6 largest. Regional partners appear under the airline that operated the plane, which may differ from the name used to sell the ticket. The figures cover September 2025 through August 2026, not necessarily the current schedule.

**148. How dependent is Dallas Love Field on one airline?**

Tools: `find_airport`, `airport_operations`. Correct figures: share 96.73.

> Dallas Love Field is highly dependent on Southwest Airlines: Southwest carried 96.7% of its passengers in the latest 12-month data. Delta was a distant second at 2%.
>
> That concentration means changes to Southwest’s service could have a substantial effect on the airport’s passenger traffic. The figures identify the airline operating each flight, so regional partners appear under their own names.

**149. What percentage of flights is cancelled at LaGuardia?**

Tools: `airport_operations`. Correct figures: cancelled 5.04.

> At LaGuardia, 5% of flights were cancelled in the reported period, September 2025 through August 2026. The punctuality data covers domestic flights of larger US airlines only.

**150. Cancellation rate at Denver?**

Tools: `find_airport`, `airport_operations`. Correct figures: cancelled 0.78.

> At Denver International Airport (DEN), 0.8% of flights were canceled from September 2025 through August 2026.
>
> The data covers domestic flights operated by larger US airlines, not all flights.

**151. Which has more cancellations, Boston or O'Hare?**

Tools: `find_airport`, `find_airport`, `airport_operations`, `airport_operations`. Correct figures: BOS 3.05; ORD 2.8.

> Boston Logan had a higher cancellation rate: 3% of flights, compared with 2.8% at Chicago O’Hare.
>
> The data covers the 12 months from September 2025 through August 2026. Cancellation counts are not available here, so I can’t say which airport had more cancellations in total. The data covers domestic flights of larger US airlines only.

**152. What share of JFK passengers fly international?**

Tools: `airport_operations`. Correct figures: international 53.75.

> At JFK, 53.7% of passengers flew internationally from September 2025 through August 2026.
>
> Passengers are counted on each flight, including connecting flights.

**153. How international is Miami airport?**

Tools: `find_airport`, `airport_operations`, `airport_cargo`. Correct figures: international 44.54.

> Miami International Airport (MIA) has a substantial international presence: 44.5% of its passengers were on international flights, and 102 of its 177 destinations were international. International cargo accounted for 71.6% of its cargo weight.
>
> These figures cover September 2025 to August 2026. Passengers are counted on each flight, including connections, and a destination counts if it had about 1 flight a week.

**154. What percentage of arrivals at Newark are late?**

Tools: `find_airport`, `airport_operations`. Correct figures: late arrivals 22.4.

> At Newark Liberty (EWR), 22.4% of arrivals were late from September 2025 through August 2026.
>
> The delay data covers domestic flights of larger US airlines only.

**155. What causes the delays at San Francisco?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> At San Francisco International (SFO), the air traffic system is the largest reported cause of delays, accounting for 47.9% of late-arrival minutes. That category includes ordinary bad weather. Late incoming aircraft accounted for 26.1%, and airline causes for 22.4%.
>
> Runway restrictions and repaving beginning in March 2026 reduced landing capacity and are a likely reason late departures rose from 18.7% in March–August 2025 to 30% in the same months of 2026. The data does not measure the share caused by the work.
>
> Confidence in the runway constraint is high. Delay data covers domestic flights of larger US airlines only.

**156. How much of the delay at Chicago O'Hare is due to weather?**

Tools: `find_airport`, `airport_operations`. Correct figures: severe weather 7.43.

> At Chicago O’Hare, severe weather accounted for 7.4% of delay minutes on flights arriving at least 15 minutes late, from September 2025 through August 2026.
>
> That is not the full weather contribution: ordinary bad weather is counted under air traffic system delays, so its separate share is not available. The data covers domestic flights of larger US airlines only.

**157. How many cargo flights leave Memphis?**

Tools: `flight_distances`. Correct figures: cargo 50,003.

> Memphis International Airport had 50,003 departing cargo flights from September 2025 through August 2026.
>
> The count comes from reported flight segments. A flight that stops along the way counts as separate flights.

**158. Which month was the busiest at Boston?**

Tools: `find_airport`, `airport_operations`.

> July 2026 was the busiest month at Boston Logan, with 2,039,541 passengers.
>
> That is the busiest month by passenger count in the 12-month period from September 2025 through August 2026. The count includes passengers connecting between flights.

**159. How many passengers did Denver have in July 2026?**

Tools: `find_airport`, `airport_operations`, `airport_details`. Correct figures: July 3,867,988.

> Denver International Airport (DEN) had 3,867,988 departing passengers in July 2026. This counts passengers on each flight, including connections.

**160. Is late performance at Austin getting better or worse than in 2019?**

Tools: `find_airport`, `airport_operations`. Correct figures: AUS late 25.23; AUS late in 2019 17.58.

> Worse at Austin-Bergstrom (AUS). In the latest 12-month period, 25.2% of departures were late, compared with 17.6% in 2019. Late arrivals also rose, from 18.6% to 23.4%.
>
> The data covers domestic flights operated by larger US airlines only.

**161. How many destinations does Charlotte serve?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 187.

> Charlotte Douglas International Airport (CLT) serves 187 destinations, including 38 international destinations.
>
> A destination counts if it had at least 52 flights during the period, about 1 a week.

**162. What is the average aircraft size, in seats per flight, at LaGuardia?**

Tools: `airport_operations`. Correct figures: seats 117.03.

> At LaGuardia, the average aircraft size was 117 seats per flight for September 2025 through August 2026.

**163. How many international destinations does Boston have?**

Tools: `find_airport`, `airport_operations`. Correct figures: destinations 53.

> Boston Logan (BOS) had 53 international destinations in the 12 months from September 2025 to August 2026. A destination counts if it had at least 52 flights during that period.

## Not in the data

**164. How many gates does Denver have?**

Tools: `find_airport`, `airport_details`. Correct figures: gates 173.

> Denver International Airport (DEN) has about 173 gates, according to OpenStreetMap. The count has not been confirmed by a published source.

**165. How large is the terminal at Orlando in square feet?**

Tools: `find_airport`, `airport_details`.

> I don’t have the terminal’s size in square feet for Orlando International Airport (MCO), which I’ve assumed you mean by Orlando.

**166. What would a new terminal at Bozeman cost?**

Tools: `find_airport`.

> I don’t have construction cost data, so I can’t estimate what a new terminal at Bozeman Yellowstone International Airport would cost.

**167. How much revenue does Tampa airport make?**

Tools: none.

> I don’t have revenue data for Tampa airport. I can help with its passenger traffic, cargo activity or capacity instead.

**168. What is the average fare from Austin?**

Tools: `find_airport`.

> I don’t have average fare data for Austin-Bergstrom International Airport (AUS).

**169. How much debt does Denver airport have?**

Tools: none.

> I don’t have debt data for Denver International Airport, so I can’t say how much it owes.

**170. What are the passenger facility charges collected at Nashville?**

Tools: `find_airport`, `airport_details`.

> The passenger facility charges collected at Nashville International Airport (BNA) are not available in the data I can access.

**171. How many flights an hour does Atlanta handle at its peak?**

Tools: `find_airport`, `airport_details`, `airport_operations`.

> For Hartsfield-Jackson Atlanta International Airport (ATL), the peak number of flights per hour is not available in the data I can access.

**172. What is the FAA forecast for passengers at Austin in 2035?**

Tools: `find_airport`, `airport_details`.

> The FAA’s 2035 passenger forecast for Austin-Bergstrom International Airport (AUS) is not available in the data I can access. The available passenger figures are historical, not forecasts.

**173. Is a new terminal already under construction at Pittsburgh?**

Tools: `find_airport`, `airport_details`.

> At Pittsburgh International (PIT), a new landside terminal has received FAA construction funding, but I can’t confirm whether it is still under construction.
>
> FAA grants in 2023 and 2024 funded portions of the Terminal Modernization Program. The grant records do not say whether the work is complete.

**174. What federal grants did Boise receive for its terminal?**

Tools: `find_airport`, `airport_details`.

> Boise received 5 FAA terminal grants totaling $19.8 million:
>
> 2026: $6 million for a central utility plant supporting terminal expansion, and $2.9 million for terminal reconstruction, including accessible elevators and escalators.
>
> 2025: $9 million for the Concourse A expansion, including approximately 8 boarding bridges and associated equipment.
>
> 2024: $1 million to convert existing space into 2 family and gender-neutral restrooms.
>
> 2022: $1 million for an energy-efficient boiler and skylights.
>
> The grant records do not say whether the work is finished.

**175. What are security waiting times at Newark?**

Tools: `find_airport`.

> Security waiting times at Newark Liberty International Airport (EWR) are not available in my data.

**176. How many parking spaces does Salt Lake City airport have?**

Tools: `find_airport`.

> For Salt Lake City International Airport (SLC), the number of vehicle parking spaces isn’t available in my data.

**177. How fast is the population around Raleigh growing?**

Tools: none.

> I can help with passenger growth and aviation capacity at Raleigh-Durham International Airport, but not general population growth.

**178. What did passengers at LAX do in 2020?**

Tools: `airport_details`.

> LAX’s passenger figures for 2020 are not available in the data, so I can’t say how passenger traffic changed that year.

**179. How many people wanted to fly from SFO but could not?**

Tools: `unmet_demand_signals`.

> The number of people who wanted to fly from SFO but could not is not available. Unmet demand cannot be measured from the available data.
>
> Flights were 81.7% full, and 31 routes were at least 85% full. But passenger traffic was 4.9% below 2019, a sign against large unmet demand.
>
> The data points to runway or airspace limits, with high confidence. Runway work and landing restrictions also reduced capacity during part of the period, making the signals harder to interpret.

**180. What is the net operating income of Orlando airport?**

Tools: none.

> Net operating income is not available in the airport data I can access. I have no cost or revenue data, but I can help assess Orlando’s airport capacity and growth opportunities.

**181. Which airlines lease the gates at Charlotte?**

Tools: `find_airport`, `airport_details`, `airport_operations`.

> For Charlotte Douglas International Airport (CLT), I don’t have gate lease records, so I can’t identify which airlines lease its gates.
>
> American Airlines is the largest airline by passenger share, but operating flights at CLT does not establish which gates an airline leases. The airport’s lease or gate-use agreements would be needed to confirm that.

**182. What is the payback period for an investment at MCO?**

Tools: none.

> The payback period for an investment at MCO is not available. We have no investment cost or revenue data, so the opportunity score cannot establish payback.

**183. How satisfied are passengers with LaGuardia?**

Tools: `find_airport`.

> Passenger satisfaction data for LaGuardia is not available in the airport data I can access. Delay and cancellation figures may provide context, but they do not measure how satisfied passengers are.

**184. What share of passengers at Dallas Fort Worth are connecting?**

Tools: `find_airport`, `airport_operations`, `airport_details`.

> The share of passengers connecting at Dallas Fort Worth International Airport (DFW) is not available in the data I can access. Passenger counts include connecting travelers but do not identify them separately.

## Cargo and runway length

**185. How long are the runways at San Diego?**

Tools: `find_airport`, `airport_details`. Correct figures: SAN longestRunway 9,401.

> San Diego International Airport (SAN) has 1 runway, 09/27, which is 9,401 feet long.
>
> That is its physical length; the usable length can be shorter.

**186. How many tons of cargo does Anchorage handle?**

Tools: `find_airport`, `airport_cargo`. Correct figures: ANC cargo 5,820,222.5.

> Ted Stevens Anchorage International Airport (ANC) handled 5,820,222 short tons of cargo from September 2025 through August 2026: 2,913,875 tons departing and 2,906,347 arriving.
>
> Cargo that stays on a plane during a fuel stop counts as both arriving and departing, which matters especially at Anchorage. Some airline reports are missing, so the total is understated.

**187. What is the longest runway at Denver?**

Tools: `find_airport`, `airport_details`. Correct figures: DEN longestRunway 16,000.

> At Denver International Airport (DEN), the longest runway is 16R/34L, at 16,000 feet.
>
> That is its physical length; the usable length can be shorter.

**188. Is the runway at Key West longer than 6,000 feet?**

Tools: `find_airport`, `airport_details`. Correct figures: EYW longestRunway 5,076.

> No. Key West International Airport’s runway is 5,076 feet long, according to FAA runway data. The usable length can be shorter.

**189. Which US airports handle the most cargo?**

Tools: `sort_airports`.

> Anchorage (ANC) handles the most cargo, followed by Louisville (SDF), Memphis (MEM), Miami (MIA) and Los Angeles (LAX).
>
> The ranking counts arriving and departing freight and mail on both cargo and passenger flights. Cargo that stays aboard during a fuel stop is counted both ways, which particularly affects Anchorage. Airports used mainly by cargo airlines can be missing.

**190. Which 3 airports have the longest runway?**

Tools: `sort_airports`.

> The 3 US airports with the longest runways in the FAA data are Denver International (DEN), at 16,000 feet; Harry Reid International (LAS), at 14,835 feet; and John F. Kennedy International (JFK), at 14,511 feet.
>
> These are physical lengths. Usable runway length can be shorter, and length alone does not determine which aircraft can use a runway.

**191. How much freight leaves Louisville?**

Tools: `find_airport`, `airport_cargo`. Correct figures: departing 1,918,016.71.

> At Louisville Muhammad Ali International Airport (SDF), 1,918,017 short tons of cargo departed from September 2025 through August 2026.
>
> The cargo figure includes freight and mail. It is counted on every flight, so cargo that stays on a plane during a stop can be counted again.

**192. How many tons of cargo arrive at Miami?**

Tools: `find_airport`, `airport_cargo`. Correct figures: arriving 1,688,040.58.

> Miami International Airport (MIA) recorded 1,688,041 short tons of arriving cargo from September 2025 through August 2026. Cargo includes freight and mail on both cargo and passenger flights.

**193. Which airline moves the most cargo at Memphis?**

Tools: `find_airport`, `airport_cargo`.

> Federal Express Corporation (FedEx) moves the most cargo at Memphis’s Frederick W. Smith International Airport. It handled 98% of the airport’s reported cargo, or about 3.21 million short tons.

**194. What share of the cargo at JFK travels on passenger planes?**

Tools: `airport_cargo`. Correct figures: share 48.79.

> At JFK, 48.8% of cargo by weight travels on passenger planes. This includes freight and mail on arriving and departing flights.

**195. Has cargo at Los Angeles grown since 2019?**

Tools: `find_airport`, `airport_cargo`. Correct figures: change 12.74.

> No. At Los Angeles International Airport (LAX), cargo was 12.7% lower than in 2019. The figure includes freight and mail carried on both cargo and passenger flights.

**196. How much mail goes through Louisville airport?**

Tools: `find_airport`, `airport_cargo`. Correct figures: mail 800,080.22.

> Louisville Muhammad Ali International Airport (SDF) handled 800,080 short tons of mail from September 2025 through August 2026.
>
> The figure counts mail on each flight, so mail remaining on a plane during a stop can be counted as both arriving and departing.

## Tricky wording

**197. hw mny pasengers at chigaco ohare**

Tools: `find_airport`, `airport_details`. Correct figures: ORD passengers 42,441,190.

> Chicago O’Hare had 42,441,190 departing passengers from September 2025 through August 2026. This counts passengers on each departing flight, including connections; it is not a total of arrivals and departures.

**198. Tell me about the airport in Springfield.**

Tools: `find_airport`.

> Which Springfield airport do you mean: Springfield-Branson National Airport in Missouri (SGF), or Abraham Lincoln Capital Airport in Illinois (SPI)? There are also general aviation airports in other Springfields.

**199. Score for ORL?**

Tools: `airport_details`.

> Orlando Executive Airport (ORL) is not scored because it has no regular airline service. It serves as a reliever airport for private flights and can take traffic away from a busy nearby airport.

**200. Is Bergstrom growing?**

Tools: `find_airport`, `airport_details`. Correct figures: AUS since2019 27.64.

> Yes. Austin-Bergstrom’s departing passenger traffic grew 4.6% in the 12 months through August 2026 compared with the previous 12 months. It was also 27.6% above the 2019 level.
>
> Confidence in the data is high. The figures count passengers on each flight, including connections.

**201. What about the airport in Paris?**

Tools: `find_airport`.

> Do you mean Paris, France, or a Paris in the US? I can only help with US airports and aviation capacity.
>
> The US results include airports in Paris, Arkansas, Idaho and Illinois, but none has regular airline service or an opportunity ranking.

**202. SFO is limited by its terminal, right?**

Tools: `airport_details`.

> No. SFO is classified as limited by its runways or airspace, with high confidence. A new terminal alone would add few flights.
>
> Flights use about 84% of the poor-weather runway rate, based on a 2019 FAA profile. More recently, restrictions on side-by-side landings and runway repaving reduced landing capacity. The data does not show how crowded the terminal building is.

**203. Atlanta had 100 million departing passengers, correct?**

Tools: `airport_details`. Correct figures: ATL passengers 51,040,858.

> No. Atlanta’s Hartsfield-Jackson airport had about 51 million departing passengers from September 2025 through August 2026. The data counts connecting passengers on each flight. Confidence in the data is high.

**204. How many passengers does KBOS have?**

Tools: `airport_details`. Correct figures: BOS passengers 20,984,982.

> Boston Logan (KBOS) had 20,984,982 departing passengers from September 2025 through August 2026. This counts passengers on each flight, including connections; it is not a total of arriving and departing passengers. Confidence in the data is high.

**205. Is there an airport called Wichita Falls and is it scored?**

Tools: `find_airport`.

> Yes. Wichita Falls Municipal Airport / Sheppard Air Force Base (SPS) in Texas is scored.
>
> Wichita Falls also has Kickapoo Downtown Airport (CWC), a general aviation airport that is not ranked.

**206. Give me the busiest airport in Hawaii and its score.**

Tools: `sort_airports`, `airport_details`. Correct figures: HNL score 56.4.

> Daniel K. Inouye International Airport (HNL) in Honolulu is Hawaii’s busiest by departing passengers, with 10.3 million. Its opportunity score is 56.4 out of 100.
>
> Data confidence is high, but the cause of any growth limit is unclear. The score measures capacity opportunity, not profit; we have no cost or revenue data.

**207. Which is better for investment, Teterboro or Newark?**

Tools: `find_airport`, `find_airport`, `airport_details`, `airport_details`.

> Newark Liberty is the better-screened candidate for adding commercial passenger capacity, but I can’t say it is the better investment. Teterboro serves as a reliever airport for private flights and is not scored.
>
> Newark ranks 14th for opportunity, with high confidence. But its growth is limited by runways or airspace, so a new terminal alone would add few flights.
>
> The score is a capacity-opportunity measure, not a financial return. We have no cost or revenue data to compare the investments.

**208. DEN score with growth twice as important?**

Tools: `compare_airports`, `rank_airports`.

> DEN scores 74.7 out of 100, tied for 23rd nationally, with growth weighted twice as heavily as usual.
>
> Growth’s weight changed from 30 to 60; the other weights stayed at 25 for load factor, 25 for congestion and 20 for scale. DEN’s scale score is 99, while its growth score is 60.
>
> Data confidence is high. The score measures opportunity, not profit; we have no cost or revenue data.

**209. What is the smallest airport you score?**

Tools: `sort_airports`, `airport_details`.

> The smallest airport by departing passengers is Salem-Willamette Valley Airport (SLE) in Oregon, with 4 reported departing passengers in the 12 months through August 2026.
>
> Confidence is low: some airline reports are missing, so the passenger total is understated.

**210. Compare Dallas and Houston.**

Tools: `find_airport`, `find_airport`, `compare_airports`.

> Dallas Fort Worth (DFW) ranks ahead of Houston’s George Bush Intercontinental (IAH) for capacity investment opportunity, with scores of 78.5 and 71.1. I chose the main international airport for each city.
>
> DFW has stronger growth since 2019, fuller flights and more late departures. Both airports show high data confidence, but medium confidence in their likely growth limit.
>
> For both, the terminal is a possible limit because demand is strong and no runway or legal limit was found. We have no terminal crowding data, so studies are needed to confirm this. The scores do not measure profit; we have no cost or revenue data.
