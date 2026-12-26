# Airport Investment Intelligence Agent

A chat agent that helps analysts find US airports where renovation would add the most flight and passenger capacity. It covers 516 commercial airports, ranks them, says what limits growth at each one, and explains the result in plain language.

Built as a take-home assignment. It is a screening tool, not investment advice.

**Code does all scoring and math. The language model only chooses tools, handles follow-up questions and explains results.**

## What it answers

- Which airports in New England are strong candidates for terminal expansion?
- Compare LA and Santa Ana airport congestion levels.
- What is the percentage of long haul flights out of Anchorage airport?
- What is the unmet flight demand in SFO airport and why?
- Which airports in the Midwest score highest, and what limits them?
- Why are flights from Chicago Midway so often late?
- Are there delays at Newark right now?

Each answer has a short verdict, a card filled directly from the data, and follow-up buttons. A side panel re-ranks airports with your own weights, shows them on a map, and tests what extra flights would mean. The panel needs no model call.

Ask for an Excel report and the agent asks which data you want, then creates the file. It can be downloaded for 10 minutes. "How to read the results" explains the ranking, with the top airport as a worked example. The page has a light and a dark mode.

You can also speak a question and have an answer read aloud, in browsers that support it.

## Read first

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
| `npm run eval` | Ask the real model the test questions and check the answers. Uses about 290,000 tokens |
| `npm run survey` | 210 questions checked against separately calculated figures. Uses about 2.1 million tokens and 20 minutes |

## Structure

| Folder | Content |
|---|---|
| `packages/data` | Download, cleaning, snapshot build and checks |
| `packages/scoring` | Score, growth limits and simulator, as pure functions used by both server and browser |
| `packages/server` | HTTP server, agent tools, guardrails and evals |
| `packages/web` | Chat, cards and side panel |
| `data/snapshot.duckdb` | The data, read-only |
| `infra` | Azure infrastructure in Bicep |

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
