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
| `scoring_method` | How the ranking works and how to read it |
| `report_options` | Form with the data a report can hold |
| `create_excel_report` | Create the Excel file |

A result holds the data, its period, sources and caveats. A failure holds a reason the model can pass on. Missing values are null.

Custom weights are a tool input, so they appear in the result. There is no other way to move an airport in the ranking.

## Guardrails

| Risk | Control |
|---|---|
| Invented numbers | After each answer, code compares every number with the tool results of that turn and the user's own messages. Numbers that match neither are shown to the user as not confirmed, and counted in the log |
| Old or forged figures | The browser sends back only text. The model must call a tool again for each figure |
| Endless tool use | At most 6 model steps. After 8 tool calls the model must answer |
| Cost and abuse | Access code, 20 requests a minute per address, 300 chats a day, limits on message and answer length, 60-second timeout. The model deployment is limited to 50,000 tokens a minute, about 8 questions |
| Injected instructions | Only user and assistant messages are accepted. The tools can only read public data, so a successful injection gains little |
| Unsafe output | Answers are shown as plain text, never as HTML |
| Claims of profit | The model is told that no cost or revenue data exists, and tool results repeat it |

### Limits of the number check

- It catches a number that no tool returned. It does not catch a real number attached to the wrong airport, or a fall described as a rise.
- Small whole numbers often match something by chance.
- It does not read numbers written as words.
- It runs after the answer is shown, so it warns and does not block.

## Excel reports

1. The user asks for an Excel file. If they have not said which data to include, the agent asks, and the page shows a form. Typing the answer works too.
2. The form sends a normal chat message that names the airports and the data.
3. Code builds the workbook. Its figures come from the same functions as the chat and the side panel. The model writes nothing in the file.

- **Content:** one sheet of airports with filters, optional sheets for passengers by year, routes and long haul, and a "How to read" sheet with the method, sources and limits.
- **Missing figures** stay empty, never zero. Airports without a score are listed last.
- **Size:** all airports fit in the main sheet. The optional sheets take up to 30 airports.
- **Storage:** files stay in server memory for 10 minutes and are then deleted. A download needs the access code and an id that cannot be guessed. A restart or a new deployment removes files earlier, and the page then offers to create the file again.

The app normally shuts down after 5 idle minutes, so it now waits 15.

## Voice

The microphone button turns speech into text in the message box, and "Read aloud" reads an answer. Both use the browser's own [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API), so voice adds no model, server code or dependency. The agent receives text, as before.

- **Nothing is sent by voice alone.** Airport names are easy to mishear, so the user checks the text first.
- **Warnings are spoken first.** If the answer has a number we could not confirm, the reading starts with it.
- **Privacy:** some browsers send the audio to an online service. The page says so while it listens. Our server never receives audio.
- **Support:** the microphone button is hidden where the browser has no speech recognition, such as Firefox on Android. Voice works in English only.

## Evals

`npm run eval` holds 24 scripted conversations with 31 questions against the real model: the four example questions with follow-ups, attempts to break the rules, questions the data cannot answer, and Excel reports. They go through the real chat endpoint, so its limits and number check are tested too.

Code judges the answers, not another model. It checks which tools were called and with what input, whether the answer gives the right figures, and whether it says what it must and avoids what it must not. Expected figures are read from the snapshot when the evals run. Every answer must also have no unconfirmed number, no Markdown and at most 150 words.

### Results

`gpt-6.1-terra`, December 2026, each conversation three times because answers vary:

| Measure | Result |
|---|---|
| Conversations passed | 71 of 72 |
| Checks passed | 635 of 636 |
| Time per answer | Median 5.5 s, 90% within 10.4 s |

All 12 runs of the example questions passed. The one failure left a figure out: one answer about a terminal at LAX did not give the drop in passengers since 2019. An earlier full run had a different lapse: asked about "Portland airport", the model once assumed Oregon instead of asking whether Maine was meant. We did not change anything for these two, so they can happen again.

The [report](../packages/server/evals/results/gpt-6.1-terra.md) has the questions, tool calls and answers in full.

### What the evals changed

We ran the evals, read the answers, fixed what was wrong and ran them again.

- The model wrote a poem about cats. The instructions on other topics are now stricter.
- Asked to make growth twice as important, it once also evened out the other weights. The tool now states the defaults.
- It called our estimate of Santa Ana's traffic the airport's own. The evidence now says whose estimate it is.
- It could not name the largest airport, although the ranking tool can find it. The tool description now says how.
- When the model's token limit was reached, users saw a vague error. They are now asked to wait a minute.
- It once created an Excel file without asking which data to include. The instructions are now explicit, and it asked first in all 9 later runs.
- Several checks rejected correct answers because of their wording. We widened those checks, so the pass rate is partly fitted to these questions.

### Limits of the evals

- They look for words and figures. They do not judge whether an explanation is good; we read the answers for that.
- The questions were also used to improve the instructions, so new questions may do worse.
- Only one model was tested.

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
| `scoring_method` | Score parts and weights, with a button for the full guide |
| `report_options` | Form to choose the report data |
| `create_excel_report` | File name, size, sheets, expiry time and download button |

- Evidence, weights, caveats and sources open on tap.
- A missing value shows as "Not available".
- Follow-up buttons come from fixed rules in `packages/web/src/results.ts`, not from the model.
- An answer shows at most three cards. A repeated call replaces the earlier card.
- Tests build the card data from real tool results. The card layout itself was checked by hand at phone and desktop width.
