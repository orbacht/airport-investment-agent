/** Writes the survey answers to a readable file, next to the eval results. */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Reply } from './checks.ts';

export interface SurveyRecord {
  id: number;
  group: string;
  ask: string;
  answerable: 'yes' | 'no';
  figures: { name: string; value: number }[];
  failed: string[];
  reply: Reply;
}

export async function writeSurveyReport(records: readonly SurveyRecord[], model: string): Promise<string> {
  const sorted = [...records].sort((a, b) => a.id - b.id);
  const lines = [
    `# Survey of ${records.length} questions: ${model}`,
    '',
    `Written by \`npm run survey\` on ${new Date().toISOString().slice(0, 10)}. The answers are the model's own words. "Correct figures" were worked out from the raw data without the agent's tools. A flag means that a pattern did not match, so a person should read the answer.`,
    '',
    `${sorted.filter((r) => r.failed.length === 0).length} of ${sorted.length} answers have no flag.`,
    '',
  ];
  let group = '';
  for (const r of sorted) {
    if (r.group !== group) lines.push(`## ${(group = r.group)}`, '');
    lines.push(`**${r.id}. ${r.ask}**`, '');
    const tools = r.reply.calls.map((c) => `\`${c.name}\``).join(', ') || 'none';
    const figures = r.figures.map((f) => `${f.name} ${Number(f.value.toFixed(2)).toLocaleString('en-US')}`).join('; ');
    lines.push(`Tools: ${tools}.${figures ? ` Correct figures: ${figures}.` : ''}${r.failed.length > 0 ? ` Flags: ${r.failed.join('; ')}.` : ''}`, '');
    lines.push(...(r.reply.text || `(No answer: ${r.reply.error})`).split('\n').map((l) => `> ${l}`.trimEnd()), '');
  }
  const file = path.join(import.meta.dirname, 'results', `survey-${model.replace(/[^\w.-]/g, '_')}.md`);
  await writeFile(file, `${lines.join('\n').trimEnd()}\n`);
  return file;
}
