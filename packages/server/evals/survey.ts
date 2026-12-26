/**
 * Asks the real model 210 different questions and marks the answers against figures worked out
 * separately from the raw data (truth.ts).
 *
 *   npm run survey               all questions, about 15 minutes because of the model's token limit
 *   npm run survey -- 12 45 60   chosen questions only
 *
 * Every question is traced to a file: tool calls, tool results, answer and time. The marks are a first
 * pass. A person still has to read the answers, because a pattern cannot judge every sentence.
 */
import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { gives, GENERAL, type Reply } from './checks.ts';
import { message, startApp } from './client.ts';
import { type Question, questions } from './questions.ts';
import { type SurveyRecord, writeSurveyReport } from './surveyReport.ts';
import { TruthTable } from './truth.ts';

const AT_ONCE = 3;
/** Words the agent uses to say that it has no data for the question. */
const NOT_AVAILABLE =
  /not available|unavailable|(do not|don['’]t|does not|doesn['’]t) (have|include|provide|show|cover|track|contain|report|identify|return)|have no|no (data|figure|information)|cannot (provide|give|confirm|determine|tell|say)|can['’]t (provide|give|confirm|determine|tell|say)|not (included|covered|in our data|in the data)/i;

const ids = process.argv.slice(2).map(Number);
const { config, tokens, ask, close } = await startApp();
const all = (await questions(await TruthTable.open(config.SNAPSHOT_PATH))).filter((q) => ids.length === 0 || ids.includes(q.id));

const dir = path.join(import.meta.dirname, 'traces');
await mkdir(dir, { recursive: true });
const file = path.join(dir, `${new Date().toISOString().replace(/[:.]/g, '-')}.jsonl`);

/** Airports in the tool results, in the order the tool gave them. */
function airportsShown(reply: Reply): string[] {
  return [...JSON.stringify(reply.calls.map((c) => c.output)).matchAll(/"(?:code|destination)":"([A-Z0-9]{3,4})"/g)].map((m) => m[1] ?? '');
}

function faults(q: Question, reply: Reply): string[] {
  const failed = [...GENERAL, ...q.figures.map((f) => gives(f.name, f.value))].filter((c) => !c.test(reply)).map((c) => c.name);
  for (const m of q.mentions) if (!m.test(reply.text)) failed.push(`does not mention ${m}`);
  const shown = airportsShown(reply);
  const places = q.listed.map((code) => shown.indexOf(code));
  if (places.some((p, i) => p < 0 || p < (places[i - 1] ?? -1))) failed.push(`expected order ${q.listed.join(', ')}`);
  return failed;
}

const queue = [...all];
const records: SurveyRecord[] = [];
const results: { q: Question; failed: string[]; unavailable: boolean; ms: number }[] = [];
const started = Date.now();
await Promise.all(
  Array.from({ length: AT_ONCE }, async () => {
    for (let q = queue.shift(); q; q = queue.shift()) {
      const reply = await ask([message('user', q.ask)], `survey-${q.id}`);
      const failed = faults(q, reply);
      const unavailable = NOT_AVAILABLE.test(reply.text);
      records.push({ ...q, failed, reply });
      results.push({ q, failed, unavailable, ms: reply.ms });
      await appendFile(file, `${JSON.stringify({ ...q, mentions: q.mentions.map(String), failed, unavailable, reply })}\n`);
      console.log(`${results.length}/${all.length} ${failed.length === 0 ? 'ok  ' : 'LOOK'} #${q.id}${failed.length > 0 ? ` ${failed.join('; ')}` : ''}`);
    }
  }),
);
await close();

const count = (test: (r: (typeof results)[number]) => boolean) => results.filter(test).length;
console.log(`\n${config.MODEL_DEPLOYMENT}, ${Math.round((Date.now() - started) / 1000)} s, ${tokens.input} tokens in, ${tokens.output} out`);
for (const group of new Set(all.map((q) => q.group))) {
  console.log(`${group}: ${count((r) => r.q.group === group && r.failed.length === 0)} of ${count((r) => r.q.group === group)} without a flag, ${count((r) => r.q.group === group && r.unavailable)} with a "not available" phrase`);
}
// A partial run must not replace the full report.
if (ids.length === 0) console.log(`Report: ${path.relative(process.cwd(), await writeSurveyReport(records, config.MODEL_DEPLOYMENT))}`);
console.log(`Traces: ${path.relative(process.cwd(), file)}`);
