import path from 'node:path';
import { AirportData } from '@airport-agent/server/airports';
import { createTools } from '@airport-agent/server/tools';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { type AgentMessage, cardsOf, followUps, HISTORY_MESSAGES, historyOf, textOf, unverifiedOf } from '../src/results.ts';

/** Uses real tool results, so a change in a tool that breaks a card is noticed. */
let data: AirportData;
let part: (tool: string, input: unknown) => Promise<unknown>;

beforeAll(async () => {
  data = await AirportData.open(path.resolve(import.meta.dirname, '..', '..', '..', 'data', 'snapshot.duckdb'));
  const tools = createTools(data) as unknown as Record<string, { inputSchema: { parse(v: unknown): unknown }; execute(v: unknown): Promise<unknown> }>;
  part = async (tool, input) => {
    const t = tools[tool];
    if (!t) throw new Error(tool);
    return { type: `tool-${tool}`, toolCallId: tool, state: 'output-available', input, output: await t.execute(t.inputSchema.parse(input)) };
  };
});
afterAll(() => data.close());

const message = (...parts: unknown[]) => ({ id: '1', role: 'assistant', parts }) as AgentMessage;
const names = (m: AgentMessage) => cardsOf(m).map((c) => c.tool);

describe('cardsOf', () => {
  it('shows no card for a search, a failed result or a call still running', async () => {
    const m = message(
      await part('find_airport', { query: 'Boston' }),
      await part('airport_details', { code: 'ZZZZ' }),
      { type: 'tool-top_routes', toolCallId: 'x', state: 'input-available', input: { code: 'BOS' } },
    );
    expect(cardsOf(m)).toEqual([]);
  });

  it('keeps the last ranking only, and one card per airport', async () => {
    const m = message(
      await part('rank_airports', { region: 'New England', limit: 3 }),
      await part('rank_airports', { region: 'New England', limit: 5 }),
      await part('airport_details', { code: 'BOS' }),
      await part('airport_details', { code: 'HVN' }),
    );
    const cards = cardsOf(m);
    expect(cards.map((c) => c.tool)).toEqual(['rank_airports', 'airport_details', 'airport_details']);
    expect(cards[0]?.tool === 'rank_airports' && cards[0].result.data.airports).toHaveLength(5);
  });

  it('drops the details card when the demand card covers the same airport', async () => {
    const m = message(await part('unmet_demand_signals', { code: 'SFO' }), await part('airport_details', { code: 'SFO' }));
    expect(names(m)).toEqual(['unmet_demand_signals']);
  });
});

describe('followUps', () => {
  it('offers next questions about the airports on the card', async () => {
    const ask = async (tool: string, input: unknown) => followUps(cardsOf(message(await part(tool, input))));
    expect((await ask('compare_airports', { codes: ['LAX', 'SNA'] }))[0]).toBe('Would a new terminal help at SNA?');
    expect(await ask('rank_airports', { region: 'New England' })).toContain('Compare BGR and BOS.');
    for (const [tool, input] of [
      ['airport_details', { code: 'ANC' }],
      ['flight_distances', { code: 'ANC' }],
      ['unmet_demand_signals', { code: 'ANC' }],
      ['top_routes', { code: 'ANC' }],
    ] as const) {
      const questions = await ask(tool, input);
      expect(questions.length).toBeGreaterThan(1);
      expect(questions.every((q) => q.includes('ANC'))).toBe(true);
    }
    expect(followUps([])).toEqual([]);
  });
});

describe('historyOf', () => {
  const said = (role: string, text: string, ...parts: unknown[]) => ({ id: text, role, parts: [{ type: 'text', text }, ...parts] }) as AgentMessage;

  it('names the airports on the card in the order shown, so "the third one" is clear', async () => {
    const [, answer] = historyOf([said('user', 'Q'), said('assistant', 'A', await part('rank_airports', { region: 'New England', limit: 3 }))]);
    expect(answer?.parts.map((p) => p.text)).toEqual(['A', '[Card shown: 1. BGR, 2. BOS, 3. HVN]']);
  });

  it('adds no note for a report, whose data only counts airports', async () => {
    const [, answer] = historyOf([said('user', 'Q'), said('assistant', 'A', await part('report_options', { region: 'New England' }))]);
    expect(answer?.parts).toHaveLength(1);
  });

  it('keeps a long chat short, starting with a question and ending with the newest', () => {
    const chat = Array.from({ length: 61 }, (_, i) => said(i % 2 === 0 ? 'user' : 'assistant', String(i)));
    const sent = historyOf(chat);
    expect(sent.length).toBeLessThanOrEqual(HISTORY_MESSAGES);
    expect(sent[0]?.role).toBe('user');
    expect(sent.at(-1)?.parts[0]?.text).toBe('60');
  });
});

it('reads the text and the unconfirmed numbers', () => {
  const m = message({ type: 'text', text: 'One.' }, { type: 'text', text: 'Two.' }, { type: 'data-check', data: { unverifiedNumbers: ['63.4'] } });
  expect(textOf(m)).toBe('One.\n\nTwo.');
  expect(unverifiedOf(m)).toEqual(['63.4']);
});

it('shows a live card without the 12-month period, and no card when the feed fails', async () => {
  const output = { ok: true, live: true, data: { code: 'SFO' }, caveats: [], sources: [] };
  const live = (o: unknown) => message({ type: 'tool-current_faa_status', toolCallId: 'l', state: 'output-available', input: { code: 'SFO' }, output: o });
  expect(names(live(output))).toEqual(['current_faa_status']);
  expect(followUps(cardsOf(live(output)))[0]).toContain('SFO');
  expect(cardsOf(live({ ok: false, reason: 'unknown' }))).toEqual([]);
});
