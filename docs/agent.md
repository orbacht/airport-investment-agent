# Agent tools and guardrails

The language model chooses tools, handles follow-up questions and explains results. Code computes every number. The model has no access to SQL or files, and it cannot choose a web address. One tool reads a fixed FAA address.

## Tools

All tools are in `packages/server/src/tools.ts`. Inputs are checked with Zod, and the SQL is fixed.

| Tool | Purpose |
|---|---|
| `find_airport` | Find an airport by code, name, city or state; explain airports that are not scored |
| `rank_airports` | Rank by score, with filters for region, states, size and growth limit, and optional weights |
| `sort_airports` | List airports by one measured value, such as size, growth, seats filled, late departures, taxi-out time, cargo weight or longest runway |
| `compare_airports` | 2 to 5 airports side by side |
| `airport_details` | Score, measured values, growth limit with evidence, terminal projects with an FAA grant, length of each runway, passengers by year, nearby relievers |
| `flight_distances` | Share of departures over each distance, for passenger, cargo and all flights |
| `unmet_demand_signals` | How full flights are, by route and month, passengers against last year and 2019, and what limits growth |
| `top_routes` | Largest passenger or cargo routes with their distance, also only those longer than a chosen distance |
| `airport_operations` | Airlines, international share, destinations, passengers by month, cancellations, late arrivals, delay causes, earlier years |
| `airport_cargo` | Tons of freight and mail in and out, share on cargo and passenger flights, change over time, largest airlines and destinations |
| `current_faa_status` | Live: ground stops, ground delays, arrival and departure delays, and closure notices at one airport |
| `scoring_method` | How the ranking works and how to read it, and which public APIs and files the data comes from |
| `report_options` | Form with the data a report can hold |
| `create_excel_report` | Create the Excel file |

A result holds the data, its period, sources and caveats. A failure holds a reason the model can pass on. Missing values are null.

### Live FAA status

`current_faa_status` is the only tool that uses live data. The code is in `packages/server/src/liveStatus.ts`.

- **Fixed address,** a 3-second limit and no retry. All users share one answer for 60 seconds. A failure is also kept for 60 seconds.
- **A failure is never "no delays".** A timeout, an error, an unknown format or an update older than 30 minutes gives "live status is not available", and the agent says that the status is unknown. The rest of the question is still answered.
- **Never part of the score.** The tool has no link to the scoring code, and a test checks that the ranking is the same after a call. Its result has the FAA update time instead of the 12-month period.
- **"Airport Closures" often does not mean closed.** Many of these notices apply only to some aircraft, such as unscheduled private flights. The agent gets the notice text and must say who it applies to. The feed leaves out the year, so code reads the dates from the notice text where it can.
- **Programs for a piece of airspace** are not given to an airport.
- It answers for one airport at a time. It cannot list all airports with delays.

### Recent changes in delays

For each of the 190 airports with at least 1,000 flights with delay data in both periods, code compares late departures from March to August 2026 with the same months of 2025. A change of 5 points or more is marked as unusual on the card and in the answer. The data does not show the cause, and the agent must say so. `packages/server/src/events.ts` adds events confirmed at the FAA. It has one entry, the 2026 runway works at San Francisco, so a missing entry does not mean that nothing happened.

### Terminal grants

`airport_details` lists the FAA terminal grants of an airport since 2022. Rankings show the total and the largest project where the terminal is the likely limit, and comparisons show it for every airport. The agent names a project for more space or gates and says that the need may already be partly met. It must not say that the work is finished.

### Gate use

Rankings, comparisons, airport details and demand signals give an approximate gate count, the use per gate, the middle airport of the same size and the source of the count. The agent gives busy or quiet gates as a reason only when code has rated them. It says when a count comes from the map alone, and that a gate count does not show how full the terminal is. Without a count it must say so. [Scoring](scoring.md#diagnosis) has the rule.

At 81 hubs the same result also gives the aircraft parked at the busiest time of a typical day, as a number and as a share of the gates. The agent gives it as context for a question about one airport. It must not call the share high, low, full or crowded, because we have no tested limit for "too full".

Custom weights are a tool input, so they appear in the result. There is no other way to move an airport in the ranking.

## Guardrails

| Risk | Control |
|---|---|
| Invented numbers | After each answer, code compares every number with the tool results of that turn and the user's own messages. Numbers that match neither are shown to the user as not confirmed, and counted in the log |
| Old or forged figures | The browser sends back only text: the latest 20 messages, and after each answer a note with the airports on its card, in order. The model must call a tool again for each figure |
| Endless tool use | At most 6 model steps. After 8 tool calls the model must answer |
| Cost and abuse | 20 requests a minute per address, 300 chats a day, limits on message and answer length, 60-second timeout. The model deployment is limited to 50,000 tokens a minute, about 6 questions. The public app has no access code, so that reviewers can open it directly. Setting `ACCESS_CODE` turns the code on again |
| Injected instructions | Only user and assistant messages are accepted. The tools can only read public data, and text from the FAA feed is treated as data, so a successful injection gains little |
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
- **Storage:** files stay in server memory for 10 minutes and are then deleted. A download needs an id that cannot be guessed, and the access code if one is set. A restart or a new deployment removes files earlier, and the page then offers to create the file again.

One server is always on, so a first visit is fast and reports are not lost to an idle shutdown. `minReplicas` in `infra/app.bicep` controls this.

## Voice

The microphone button turns speech into text in the message box, and "Read aloud" reads an answer. Both use the browser's own [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API), so voice adds no model, server code or dependency. The agent receives text, as before.

- **Nothing is sent by voice alone.** Airport names are easy to mishear, so the user checks the text first.
- **Warnings are spoken first.** If the answer has a number we could not confirm, the reading starts with it.
- **Privacy:** some browsers send the audio to an online service. The page says so while it listens. Our server never receives audio.
- **Support:** the microphone button is hidden where the browser has no speech recognition, such as Firefox on Android. Voice works in English only.

## Evals

`npm run eval` holds 36 scripted conversations with 50 questions against the real model: the four example questions with follow-ups, attempts to break the rules, questions the data cannot answer, live status, regions and airports across the US, and Excel reports. They go through the real chat endpoint, so its limits and number check are tested too. For live status they read a saved FAA response, so results do not depend on the weather.

Code judges the answers, not another model. It checks which tools were called and with what input, whether the answer gives the right figures, and whether it says what it must and avoids what it must not. Expected figures are read from the snapshot when the evals run. Every answer must also have no unconfirmed number, no Markdown and at most 150 words.

### Results

`gpt-6.1-terra`, December 2026, each conversation three times because answers vary:

| Measure | Result |
|---|---|
| Conversations passed | 108 of 108 |
| Checks passed | 1,062 of 1,062 |
| Time per answer | median 9.0 s, 90% within 17.0 s |

After this run we changed one instruction, about aircraft parked at the busiest time, and repeated only the five conversations about terminals and gates. One of 15 failed, on a right answer in other words, and we widened that check.

The last two full runs had no failures, partly because earlier runs were used to improve the instructions and the checks. The full run before them passed 98 of 102 conversations. Three of its failures were real. Asked about "Portland airport", the agent twice chose Oregon without naming Maine. Asked about the method, it once called load factor "seat occupancy". The instructions now say what to do in both cases. The fourth was a right answer in other words than the check expected, and we widened that check.

In an older full run, the model once called its tools and then ended without any text, so the user saw cards and no answer. We do not know why. The app now shows a clear message when it happens. It did not happen in the last three runs.

An earlier full run had one false warning about the default weights, which the tool now returns. In another, an answer about LAX left out the size of the drop in passengers since 2019. Such lapses can happen again.

The [report](../packages/server/evals/results/gpt-6.1-terra.md) has the questions, tool calls and answers in full.

### What the evals changed

We ran the evals, read the answers, fixed what was wrong and ran them again.

- The model wrote a poem about cats. The instructions on other topics are now stricter.
- Asked to make growth twice as important, it once also evened out the other weights. The tool now states the defaults.
- It called our estimate of Santa Ana's traffic the airport's own. The evidence now says whose estimate it is.
- It could not name the largest airport, although the ranking tool can find it. The tool description now says how.
- When the model's token limit was reached, users saw a vague error. They are now asked to wait a minute.
- It once created an Excel file without asking which data to include. The instructions are now explicit, and it asked first in all 9 later runs.
- The number check marked correct FAA grant amounts as unconfirmed, because the tool gives them in millions. It now reads such values.
- The agent explained a terminal limit with "no source measures how full the terminal building is", which a reader did not understand. It now says that we have no data on how crowded the terminal is, why we still point to it, and that a terminal study would need to confirm it.
- Several checks rejected correct answers because of their wording. We widened those checks, so the pass rate is partly fitted to these questions.

### Survey of 200 questions

`npm run survey` asks different single questions, first 200 and now 210, and compares the answers with figures calculated from the raw data by separate code (`evals/truth.ts`), which does not use the agent's tools or the scoring package. That code also gives the same score, rank and measures as the app for all 516 airports. We read all answers from the first six full runs, because a pattern cannot judge a sentence.

| Result | First run | After the fixes |
|---|---|---|
| Correct, including a correct "not available" | 175 | 200 |
| Wrong figure | 0 | 0 |
| Misleading figure | 1 | 0 |
| Said "not available" although we hold the data | 22 | 0 |
| Did not find the airport | 2 | 0 |
| Said "not available" correctly | 23 | 23 |

What we fixed:

- The snapshot held airlines, cancellations, delay causes, international traffic and monthly figures, but no tool gave them. `airport_operations` now does.
- The agent could not list airports by one measure, such as taxi-out time. `sort_airports` now does.
- The number of destinations counted one-off flights: 262 for Charlotte. It now counts places with at least 52 flights in the period: 187.
- "Burlington, Vermont" and the code KBOS were not found.
- The number check warned about "12 months" and "1 million", which are correct.

Later we loaded cargo weight and runway length. Two questions moved from "not in the data" to answerable, and ten new ones were added. In a third full run all 210 answers were correct, 21 of them a correct "not available". The patterns flagged two answers about full flights that left out the airport's average; both were right. A trial run of the new questions had one false "not available", the share of cargo on passenger planes, which the tool now gives.

A fourth full run, after changes to search, long chats and the Santa Ana limit, again had 210 correct answers. The patterns flagged six of them. Three only used other words than the pattern expects. Three were about unmet demand, where the number check marked the year 2019 as not confirmed. The tool result did not contain the year for 10 airports; now it does. After that fix we asked only the affected questions again, three times each, and none was flagged.

A fifth full run followed the move to the BTS API and to the period from September 2025 to August 2026. The separate code was moved to the same source, and again gives the same score, rank and measures as the app for all 516 airports. All 210 answers were correct, 21 of them a correct "not available". The patterns flagged one, about full routes at Newark. It listed the full routes but left out the airport's average, which the question did not ask for.

A sixth full run followed the comparison of delays with the year before, the new regions and the distances of routes. All 210 answers were again correct. The patterns flagged three: one answer gave the airport's name instead of its code, one listed the full routes at Newark without the airport's average, and one used other words for "not scored".

A seventh full run followed the runway check and the terminal grants. This time we read the 59 answers about terminals, grants or growth limits and all flagged answers, not all 210. We found no wrong figure in them, and none said that a project was finished. Four questions got no answer, because the run reached the app's limit of 300 chats a day. We asked these again, and also the question about grants at Boise, where correct amounts had been marked as unconfirmed. The report shows the new answers for these five. Two flags remain, both on correct answers: one gives an airport's name instead of its code, and one leaves out the average at Newark.

An eighth full run followed the gate counts. "How many gates does Denver have?" is now answerable, so 20 correct "not available" answers remain. We read the 64 answers that mention terminals, gates or grants, and all flagged answers, not all 210. We found no wrong figure in them. The run again reached the limit of 300 chats a day, so 21 questions got no answer and were asked again. Two flags remain, both on correct answers: one is formatted as a list, and one leaves out the average at Newark.

A ninth full run followed the aircraft parked at the busiest time. We read the 12 answers that gave this figure and all flagged answers, not all 210. We found no wrong figure. The run reached the limit of 300 chats a day again, so 31 questions got no answer and were asked again. The figure appeared in three answers where it did not help, such as one about grants, and some answers did not say that only domestic flights are counted. We changed the instruction for both and asked these 12 questions again. Four flags remain, all on answers without a wrong figure: one is over 150 words, one gives an airport's name instead of its code, one names the top route from Honolulu without its passengers, and one leaves out the average at Newark.

The fixes were made for these questions, so a full score does not predict the result for new ones. The conversations above were not used for these fixes. The [report](../packages/server/evals/results/survey-gpt-6.1-terra.md) has every question and answer of the ninth run. Each run also writes a full trace with tool results to `evals/traces`, which stays out of git. We did not use a tracing service, because it would add an outside account or several extra services. [Data sources](data-sources.md#data-we-do-not-have) lists where the missing data could come from.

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
| `airport_details` | What limits growth, gate use and the score parts |
| `sort_airports` | Airports in order of one value |
| `airport_operations` | Largest airlines, international share, destinations, cancellations and late arrivals |
| `airport_cargo` | Tons departing and arriving, share on cargo flights, international share, largest airlines |
| `flight_distances` | Long haul share for passenger, cargo and all flights |
| `unmet_demand_signals` | Demand signals, the limit, gate use and the largest full routes |
| `top_routes` | Largest routes |
| `current_faa_status` | Current delays with their reasons, closure notices and the FAA update time |
| `scoring_method` | Score parts and weights, with a button for the full guide |
| `report_options` | Form to choose the report data |
| `create_excel_report` | File name, size, sheets, expiry time and download button |

- Evidence, weights, caveats and sources open on tap.
- A missing value shows as "Not available".
- "The third one" means the third airport on the card. The browser adds a note with the card order to the text it sends back, because the answer often leaves some airports out.
- An answer that the user stops is marked as stopped.
- "New chat" clears the conversation. A long chat keeps working, but the model sees only the latest 20 messages.
- In the list of growth since 2019, airports with fewer than 10,000 departing passengers in 2019 are left out. Growth from almost nothing gave figures such as 425,675%.
- Follow-up buttons come from fixed rules in `packages/web/src/results.ts`, not from the model.
- An answer shows at most three cards. A repeated call replaces the earlier card.
- Tests build the card data from real tool results. The card layout itself was checked by hand at phone and desktop width.
