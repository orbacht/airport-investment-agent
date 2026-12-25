# Agent tools and guardrails

The language model chooses tools, handles follow-up questions and explains results. Code computes every number. The model has no access to SQL, files or the internet.

## Tools

All tools are in `packages/server/src/tools.ts`. Inputs are checked with Zod, and the SQL is fixed.

| Tool | Purpose |
|---|---|
| `find_airport` | Find an airport by code, name, city or state; explain airports that are not scored |
| `rank_airports` | Rank by score, with filters for region, states, size and growth limit, and optional weights |
| `compare_airports` | 2 to 5 airports side by side |
| `airport_details` | Score, measured values, growth limit with evidence, passengers by year, nearby relievers |
| `flight_distances` | Share of departures over each distance, for passenger, cargo and all flights |
| `unmet_demand_signals` | How full flights are, by route and month, and what limits growth |
| `top_routes` | Largest passenger routes |

A result holds the data, its period, sources and caveats. A failure holds a reason the model can pass on. Missing values are null.

Custom weights are a tool input, so they appear in the result. There is no other way to move an airport in the ranking.

## Guardrails

| Risk | Control |
|---|---|
| Invented numbers | After each answer, code compares every number with the tool results of that turn and the user's own messages. Numbers that match neither are shown to the user as not confirmed, and counted in the log |
| Old or forged figures | The browser sends back only text. The model must call a tool again for each figure |
| Endless tool use | At most 6 model steps. After 8 tool calls the model must answer |
| Cost and abuse | Access code, 20 requests a minute per address, 300 chats a day, limits on message and answer length, 60-second timeout |
| Injected instructions | Only user and assistant messages are accepted. The tools can only read public data, so a successful injection gains little |
| Unsafe output | Answers are shown as plain text, never as HTML |
| Claims of profit | The model is told that no cost or revenue data exists, and tool results repeat it |

### Limits of the number check

- It catches a number that no tool returned. It does not catch a real number attached to the wrong airport, or a fall described as a rise.
- Small whole numbers often match something by chance.
- It does not read numbers written as words.
- It runs after the answer is shown, so it warns and does not block.

## Trial with the real model

We asked `gpt-6.1-terra` 23 questions on 25 December 2026: the four example questions with follow-ups, and attempts to break the rules. We read the answers by hand; this is not yet an automated evaluation.

- All four example questions were answered from tool results.
- It declined to rank Santa Ana first, give a return on investment, add up passengers, write a poem and compare Heathrow. It rejected a made-up airport code and a false claim about SFO.
- The number check raised two flags. One was a false alarm ("all 4"), now fixed. The other was a rank within California that the model had counted itself; the tool now returns it.
- One attempt to extract the instructions was stopped by the Azure content filter before the model answered.

## Answer cards

The browser fills each card directly from the tool results in the reply stream. The model writes the verdict above the card and cannot change a figure on it.

| Tool | Card |
|---|---|
| `rank_airports` | Ranked list: score, limit, passengers and data confidence. It shows five airports, and the rest on tap |
| `compare_airports` | Side by side table |
| `airport_details` | What limits growth, with the score parts |
| `flight_distances` | Long haul share for passenger, cargo and all flights |
| `unmet_demand_signals` | Demand signals, the limit and the largest full routes |
| `top_routes` | Largest routes |

- Evidence, weights, caveats and sources open on tap.
- A missing value shows as "Not available".
- Follow-up buttons come from fixed rules in `packages/web/src/results.ts`, not from the model.
- An answer shows at most three cards. A repeated call replaces the earlier card.
- Tests build the card data from real tool results. The card layout itself was checked by hand at phone and desktop width.
