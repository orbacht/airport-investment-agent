# Design

## The problem

An investor in airport modernization wants to know where renovation would pay off most, through more flights and passengers. No public source we found has airport costs, revenue or terminal capacity for all airports. So this agent does not claim to predict profit. It answers two questions that public data can support:

1. **Where is the pressure?** A score from 0 to 100, computed by code.
2. **Would construction relieve it?** A diagnosis of what limits growth: terminal, runway, regulation or weak demand.

The second question matters most. San Francisco scores 77.2 and ranks 11th of 515, but its runways are the limit, so a new terminal alone would add few flights. A ranking alone would send the money to the wrong place.

## How it works

```
Public APIs and files ──> snapshot (DuckDB) ──> scoring code ──> tools ──> language model ──> answer
                                                     │             └────────────────────────> cards
                                                     └──> side panel: sliders, map, simulator
FAA live status ─────────────────────────────────────> one tool, never the score
```

One container holds the React page, the Node server and the read-only data. The scoring code is shared, so the side panel and the chat give the same result. A test checks this.

## Technologies

| Area | Technology | Why |
|---|---|---|
| Language | TypeScript in strict mode, Node.js 24 | One language, so server and browser share the scoring code |
| Data | DuckDB | Fast queries on one read-only file, with no database server |
| Agent | Vercel AI SDK, `gpt-6.1-terra` on Azure OpenAI | Streams answers and calls typed tools |
| Input checks | Zod | Rejects wrong tool inputs before any code runs |
| Page | React, Vite, Tailwind CSS | Small and quick to build |
| Map | MapLibre | Open source, no key needed |
| Voice | Speech functions of the browser | No extra service |
| Excel | write-excel-file | Creates the report on the server |
| Hosting | Docker, Azure Container Apps, managed identity | One container, and no model key to store |
| Deployment | Bicep, Azure Developer CLI | The Azure setup is code and can be repeated |
| Tests | Vitest, and our own evals against the real model | Checks both the code and the answers |

## Data

We use a public API wherever a suitable one exists, and files only where none does.

| API | What we use it for | When it is called |
|---|---|---|
| [BTS T-100 airport summary](https://data.bts.gov/d/r495-tyji) | Passengers and seats, which drive growth, load factor and scale | When the snapshot is built |
| NTAD [Aviation Facilities](https://geodata.bts.gov/datasets/usdot::aviation-facilities/about) and [Runways](https://doi.org/10.21949/1529077) | FAA coordinates of airports, number and length of runways | When the snapshot is built |
| [Overpass API of OpenStreetMap](https://overpass-api.de/) | Approximate gate counts, because no official list covers all airports | When the gate table is built |
| [FAA airspace status](https://nasstatus.faa.gov/) | Current delays and notices. Never changes a score or a rank | Live, during the chat |
| Azure OpenAI | The language model that chooses tools and writes the answers | Live, during the chat |

BTS is the Bureau of Transportation Statistics. NTAD is its National Transportation Atlas Database.

**Files:** routes, airlines, delays, airport categories, runway rates and terminal grants, from BTS and the FAA. We found no suitable public API for them. One for international routes exists, but it ends in June 2026 and has no domestic routes.

Scores use a fixed snapshot because its sources change monthly or less often, and because it gives repeatable results. [Data sources](data-sources.md#public-apis-and-files) has every link, period and API we checked.

## Scoring

| Part | Weight | Why |
|---|---|---|
| Growth | 30 | Growing traffic needs room. Measured against last year and against 2019 |
| Load factor | 25 | Full flights suggest that more seats could be sold |
| Congestion | 25 | Late departures and long taxi times show strain |
| Scale | 20 | The same percentage helps more people at a larger airport |

Each value becomes a position among 402 primary airports, so one extreme cannot dominate. **The weights are judgment calls.** Users can change them with sliders or by asking. Every rank comes with the range it takes when the weights shift: Orlando stays between 1st and 4th, while Los Angeles moves between 44th and 141st and should not be read as a precise rank.

Small airports can rank high. Bangor leads New England with 477,626 departing passengers a year. We kept this, because growth there is real, but the agent says when an airport is small and can filter by size. Every US region and state can be ranked in the same way.

The page explains all this under "How to read the results". The guide, the Excel report and the agent use one shared text, so they cannot disagree.

## Diagnosis

Rules run from the limit that money cannot fix to the one it can: a legal passenger limit, then runways or airspace, then weak demand, then the terminal.

**"Terminal" is reached by elimination.** It means that demand is strong and nothing else explains the limit. It never has high confidence, and the agent says that it is inferred. Of 515 ranked airports, 106 get this result: 49 with medium and 57 with low confidence. FAA runway rates exist for only 34 airports, so elsewhere we rule out runways when the whole airport averages 10 flights an hour or fewer. One runway at San Diego handles 48 in poor weather.

**Gate use can change this confidence, never the score, the rank or the limit.** We compare passengers and departures per gate with the middle airport of the same size. If both are 10% or more higher, confidence is medium. If both are 10% or more lower, it is low. The map can be wrong, so this applies only where a published gate count gives the same result. It raised 6 airports, such as Austin, and lowered 9, such as Appleton.

Two more facts are context, never part of the score. For 81 hubs, the agent gives the most aircraft parked at once on a typical day, such as 23 for the 34 gates at Austin. It also lists terminal projects with an FAA grant since 2022: a need may be real, or already partly met.

Thresholds are judgment calls too. We moved each by 10%. Most changes affect at most three large or medium airports. The 75% load factor is the exception. [Scoring](scoring.md) has the details.

## Where and how AI is used

| Task | Done by |
|---|---|
| Understanding the question, choosing tools and their inputs | Language model |
| Explaining results and handling follow-ups | Language model |
| Data cleaning, scores, ranks, diagnosis, percentages, simulator | Code |
| Cards, follow-up buttons, sliders, map, Excel reports | Code |

The model is `gpt-6.1-terra` on Azure OpenAI. It has fourteen typed tools with checked inputs. It cannot run SQL or choose a web address. One tool reads the FAA status feed, whose address is fixed in the code. After each answer, code compares every number written in digits with the tool results, and the page marks those that match nothing. This catches most invented figures, not all: a small number can match an unrelated figure by chance.

We test it with scripted conversations against the real model: the four example questions with follow-ups, attempts to break the rules, questions the data cannot answer, questions about live status, and airports in other regions. Code checks the answers against figures read from the data. Results are in [Agent](agent.md#evals).

The code was written with an AI coding assistant, under the rules in `CLAUDE.md`.

## Key tradeoffs

| Decision | Gained | Given up |
|---|---|---|
| Scores from a snapshot, not from live API calls | Repeatable scores and fast answers | Data is fixed until rebuilt. BTS publishes two to three months late in any case |
| BTS API instead of the T-100 file for passengers and seats | An official total that anyone can check with one request | Our error rule cannot remove bad rows from it, and it counts passengers on cargo flights. The effect is small: the same top 50 |
| Live FAA status kept apart from the score | Answers about today | It cannot explain lasting congestion, and the feed can change without notice |
| Fixed tools instead of SQL written by the model | Every figure comes from tested code | Questions outside the tools get "not available", such as the average fare on a route |
| No document search (RAG) | Exact figures. The questions are numeric | The agent cannot discuss airport master plans or news |
| Rules instead of a trained model | Every result can be explained. We have no record of past projects to learn from | Weights and thresholds rest on judgment |
| Positions instead of raw values | Outliers cannot dominate | Distance is hidden: 2nd place may be far behind 1st |
| Number check after the answer | Text appears at once | A wrong number is marked, not blocked. The check cannot see a right number given to the wrong airport |
| Excel files in memory for 10 minutes | No storage account, and nothing to clean up | A restart removes files early |
| Voice through the browser, not a speech model | No extra cost, key or server code | Quality depends on the browser, and some send audio to an online service |
| One container, open to anyone with the link | Simple, cheap and easy to review | No user accounts or saved chats. One replica only. A stranger can use up the 300 chats of a day |

## What is uncertain

- **Terminals:** no source shows how full a terminal is. Gate counts and parked aircraft are approximate and leave out security and waiting areas. FAA grants show projects, not their status. Each candidate needs its own study.
- **Runways:** use is an average over 16 hours, without private and military flights. FAA rates date from 2014 to 2019.
- **Delays:** domestic flights of the larger US airlines only. 52 primary airports have no delay data.
- **Unmet demand:** nobody measures people who did not fly. The agent gives signals, such as full routes, and says so.
- **Period:** September 2025 to August 2026 includes temporary FAA flight cuts in November 2025. The data is not adjusted.
- **Temporary problems:** they raise the congestion score. Code compares recent delays with the year before at 190 airports and marks large changes, but the data does not show the cause. At San Francisco we confirmed one: FAA landing rules and runway works from March 2026.
- **Official limits:** we list only the seven we confirmed in official documents. Others may exist.
