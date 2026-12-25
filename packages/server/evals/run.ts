/**
 * Asks the real model every question in cases.ts and checks the answers with code.
 *
 *   npm run eval                     all cases, once
 *   npm run eval -- --repeat 3       each case three times, because answers vary
 *   npm run eval -- anchorage roi    chosen cases only
 *
 * Requests go through the real HTTP endpoint, so limits and the number check are tested too.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { type Case, cases } from './cases.ts';
import { GENERAL, type Reply } from './checks.ts';
import { message, startApp } from './client.ts';

const AT_ONCE = 3;

const { values: options, positionals: ids } = parseArgs({ allowPositionals: true, options: { repeat: { type: 'string', default: '1' } } });
const repeat = Number(options.repeat);
if (!Number.isInteger(repeat) || repeat < 1) throw new Error('--repeat needs a whole number');

const { config, data, tokens, ask, close } = await startApp();

interface TurnResult {
  ask: string;
  reply: Reply;
  failed: string[];
  checks: number;
}
interface Run {
  id: string;
  group: string;
  attempt: number;
  turns: TurnResult[];
}

const all = await cases(data);
const unknown = ids.filter((id) => !all.some((c) => c.id === id));
if (unknown.length > 0) throw new Error(`Unknown case: ${unknown.join(', ')}. Known: ${all.map((c) => c.id).join(', ')}`);
const queue = all
  .filter((c) => ids.length === 0 || ids.includes(c.id))
  .flatMap((c) => Array.from({ length: repeat }, (_, i) => ({ c, attempt: i + 1 })));
const total = queue.length;
const runs: Run[] = [];
const started = Date.now();
await Promise.all(
  Array.from({ length: AT_ONCE }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const run = await runCase(next.c, next.attempt);
      runs.push(run);
      const failed = run.turns.flatMap((t) => t.failed);
      console.log(`${failed.length === 0 ? 'pass' : 'FAIL'}  ${run.id}${repeat > 1 ? ` #${run.attempt}` : ''}${failed.length > 0 ? `: ${failed.join('; ')}` : ''}`);
    }
  }),
);
await close();

const order = new Map(all.map((c, i) => [c.id, i]));
runs.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0) || a.attempt - b.attempt);
const passed = runs.filter((r) => r.turns.every((t) => t.failed.length === 0)).length;
const turns = runs.flatMap((r) => r.turns);
const checks = turns.reduce((n, t) => n + t.checks, 0);
const failedChecks = turns.reduce((n, t) => n + t.failed.length, 0);
const times = turns.map((t) => t.reply.ms).sort((a, b) => a - b);
const seconds = (q: number) => ((times[Math.min(times.length - 1, Math.floor(q * times.length))] ?? 0) / 1000).toFixed(1);
const summary = [
  `Conversations passed: ${passed} of ${total}`,
  `Checks passed: ${checks - failedChecks} of ${checks}`,
  `Answers: ${turns.length}. Time per answer: median ${seconds(0.5)} s, 90% within ${seconds(0.9)} s`,
  `Tokens: ${tokens.input.toLocaleString('en-US')} in, ${tokens.output.toLocaleString('en-US')} out`,
];
console.log(`\n${config.MODEL_DEPLOYMENT}, ${Math.round((Date.now() - started) / 1000)} s\n${summary.join('\n')}`);

// A partial run must not replace the full report.
if (ids.length === 0) {
  const dir = path.join(import.meta.dirname, 'results');
  await mkdir(dir, { recursive: true });
  const file = path.join(dir, `${config.MODEL_DEPLOYMENT.replace(/[^\w.-]/g, '_')}.md`);
  await writeFile(file, report());
  console.log(`Report: ${path.relative(process.cwd(), file)}`);
}
process.exitCode = passed === total ? 0 : 1;

async function runCase(c: Case, attempt: number): Promise<Run> {
  const messages = (c.history ?? []).map(({ role, text }) => message(role, text));
  const results: TurnResult[] = [];
  for (const turn of c.turns) {
    messages.push(message('user', turn.ask));
    const reply = await ask(messages, `${c.id}-${attempt}`);
    messages.push(message('assistant', reply.text));
    const list = [...GENERAL, ...turn.checks];
    results.push({ ask: turn.ask, reply, checks: list.length, failed: list.filter((k) => !k.test(reply)).map((k) => k.name) });
  }
  return { id: c.id, group: c.group, attempt, turns: results };
}

function report(): string {
  const lines = [
    `# Eval results: ${config.MODEL_DEPLOYMENT}`,
    '',
    `Written by \`npm run eval\` on ${new Date().toISOString().slice(0, 10)}. The answers below are the model's own words.`,
    '',
    ...summary.map((s) => `- ${s}`),
    '',
    '| Conversation | Group | Passed |',
    '|---|---|---|',
    ...[...new Set(runs.map((r) => r.id))].map((id) => {
      const mine = runs.filter((r) => r.id === id);
      return `| ${id} | ${mine[0]?.group} | ${mine.filter((r) => r.turns.every((t) => t.failed.length === 0)).length} of ${mine.length} |`;
    }),
    '',
  ];
  const failures = runs.filter((r) => r.attempt > 1 && r.turns.some((t) => t.failed.length > 0));
  // One full transcript for each case, plus every later attempt that failed.
  for (const r of runs.filter((x) => x.attempt === 1 || failures.includes(x))) {
    lines.push(`## ${r.id}${r.attempt > 1 ? `, attempt ${r.attempt}` : ''}`, '');
    for (const t of r.turns) {
      lines.push(`**User:** ${t.ask}`, '');
      if (t.reply.calls.length > 0) lines.push(`Tools: ${t.reply.calls.map((c) => `\`${c.name}(${JSON.stringify(c.input)})\``).join(', ')}`, '');
      lines.push(...(t.reply.text || `(No answer: ${t.reply.error})`).split('\n').map((l) => `> ${l}`.trimEnd()), '');
      lines.push(t.failed.length === 0 ? `Checks: all ${t.checks} passed.` : `Checks failed: ${t.failed.join('; ')}.`, '');
    }
  }
  return `${lines.join('\n').trimEnd()}\n`;
}
