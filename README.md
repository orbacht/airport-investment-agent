# Airport Investment Intelligence Agent

A chat agent that helps analysts find US airports where renovation would add the most flight and passenger capacity. It ranks 515 commercial airports in every US state and region, says what is likely to limit growth at each one, and explains the result in plain language.

Built as a take-home assignment. It is a screening tool, not investment advice.

**Code does all scoring and math. The language model only chooses tools, handles follow-up questions and explains results.**

## What it answers

The four example questions of the assignment:

- Which airports in New England are strong candidates for terminal expansion?
- Compare LA and Santa Ana airport congestion levels.
- What is the percentage of long haul flights out of Anchorage airport?
- What is the unmet flight demand in SFO airport and why?

Other questions it handles, for any US airport, state or region:

- Which airports in the Midwest score highest, and what limits them?
- Why are flights from Chicago Midway so often late?
- What are the long haul cargo routes from Memphis?
- Are there delays at Newark right now?

Each answer has a short verdict, a card filled directly from the data, and follow-up buttons. A side panel re-ranks airports with your own weights, shows them on a map, and tests what extra flights would mean. The panel needs no model call.

Ask for an Excel report and the agent asks which data you want, then creates the file. It can be downloaded for 10 minutes. "How to read the results" explains the ranking, with the top airport as a worked example. The page has a light and a dark mode.

You can also speak a question and have an answer read aloud, in browsers that support it.

## How it works

1. **Score.** Code gives each airport 0 to 100 points for growth (30%), filled seats (25%), congestion (25%) and size (20%). The weights are judgment calls, and you can change them.
2. **Limit.** Rules then say what holds growth back: a legal limit, runways or airspace, weak demand, or the terminal. This decides whether a new terminal would help.
3. **Answer.** The language model picks from fourteen fixed tools and explains what they return. Code checks the numbers in each answer against the tool results and marks those that do not match.

The five highest scores with the default weights, for September 2025 to August 2026:

| Rank | Airport | Score | Likely limit | Confidence in the limit |
|---|---|---|---|---|
| 1 | Orlando (MCO) | 81.9 | Terminal | Medium |
| 2 | Chicago O'Hare (ORD) | 81.7 | Runway | High |
| 3 | Miami (MIA) | 80.3 | Runway | Medium |
| 4 | San Diego (SAN) | 79.7 | Runway | High |
| 5 | Appleton (ATW) | 79.1 | Terminal | Low |

The rank alone would mislead: at three of these five, a new terminal alone would add few flights.

## Data

| Source | Used for | How |
|---|---|---|
| BTS T-100 airport summary | Passengers and seats | Public API, when the snapshot is built |
| FAA airport locations and runways (NTAD) | Map, number and length of runways | Two public APIs, when the snapshot is built |
| FAA airspace status | Delays and closures right now | Public API, live in the chat. It never changes a score |
| OpenStreetMap | Approximate gate counts | Public API, when the gate table is built |
| BTS and FAA files | Routes, airlines, delays, airport categories, runway rates, terminal grants | Downloaded, because we found no suitable API |

## Limits to know

- We found no public source for airport costs, revenue or terminal space. The score shows opportunity, not profit.
- Gate counts are approximate. They never change a score or a rank, and they change the confidence in a terminal limit only where a published count confirms them.
- Aircraft parked at the busiest time are shown for 81 hubs as context. Only reported domestic flights are counted, and nothing changes because of them.
- A terminal limit is an inference: demand is strong and nothing else explains the limit. Confidence in it is never high. Terminal projects with an FAA grant are shown as context.
- Unmet demand cannot be measured. The agent gives signals, such as full routes, and says so.
- Temporary problems raise the congestion score. The agent marks large recent changes in delays, but the data does not show their cause.

## More detail

| Document | Content |
|---|---|
| [Design](docs/design.md) | Method, tradeoffs, and where AI is used |
| [Scoring](docs/scoring.md) | Score, growth limits, thresholds and simulator in detail |
| [Data sources](docs/data-sources.md) | Sources, periods, cleaning, gaps and limits |
| [Agent](docs/agent.md) | Tools, guardrails, cards and evals |

## Run it

You need Node.js 24 or later. The data snapshot is in the repository, so nothing has to be downloaded.

```
npm ci
npm test              # no key needed
npm run score:report  # prints the rankings, no key needed
```

The chat needs an Azure OpenAI resource with a deployed model. Copy `.env.example` to `.env`, set the resource and deployment names, and either add a key or sign in with `az login`. Then:

```
npm run build
npm start             # http://localhost:8080
```

Without a working model, the page, ranking, map and simulator still work. Only the chat answers fail.

## Commands

| Command | Purpose |
|---|---|
| `npm test` | Unit and integration tests, with a simulated model |
| `npm run typecheck` | Strict TypeScript check |
| `npm run data:check` | 28 checks on the snapshot, and rows to review |
| `npm run data:build` | Rebuild the snapshot. The first run downloads about 2 GB and takes about an hour |
| `npm run data:parked` | Count the aircraft parked at the busiest time again. Needs the snapshot and the downloaded files |
| `npm run score:report` | Print the rankings and how firm each rank is |
| `npm run eval` | Ask the real model the test questions and check the answers. Uses about 500,000 tokens |
| `npm run survey` | 210 questions checked against separately calculated figures. Uses about 2.5 million tokens and 30 minutes |

## Structure

| Folder | Content |
|---|---|
| `packages/data` | Download, cleaning, snapshot build and checks |
| `packages/scoring` | Score, growth limits and simulator, as pure functions used by both server and browser |
| `packages/server` | HTTP server, agent tools, guardrails and evals |
| `packages/web` | Chat, cards and side panel |
| `data/snapshot.duckdb` | The data, read-only |
| `infra` | Azure infrastructure in Bicep |

## Licence of the gate table

`packages/scoring/src/gates.json` is derived from OpenStreetMap, © OpenStreetMap contributors, and is available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/).

## Deploy to Azure

The app runs as one container on Azure Container Apps and calls the model with a managed identity, so no model key is stored. It expects an existing Azure AI Foundry resource, and adds one model deployment and two role assignments to it.

```
azd env new <name>
azd env set FOUNDRY_RESOURCE_GROUP <resource group>
azd env set FOUNDRY_ACCOUNT <resource name>
azd env set ACCESS_CODE <at least 12 characters>   # optional
azd env set BUDGET_ALERT_EMAIL <address>   # optional
azd up
```

Without an access code, anyone with the link can use the app at your cost, up to 300 chats a day. To add or remove a code later, set `ACCESS_CODE` and run `azd provision`.

This creates billable resources. `azd down` removes them. Check the list it shows before you confirm, because the Foundry resource may hold other work.
