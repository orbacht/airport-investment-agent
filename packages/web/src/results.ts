import type { AgentTools } from '@airport-agent/server/tools';
import type { InferUITools, UIMessage } from 'ai';

type Tools = InferUITools<AgentTools>;
export type AgentMessage = UIMessage<unknown, { check: { unverifiedNumbers: string[] } }, Tools>;

type CardTool = Exclude<keyof Tools, 'find_airport'>;
/** A successful result of one tool. */
export type Result<N extends keyof Tools> = Extract<Tools[N]['output'], { ok: true }>;
export type Card = { [N in CardTool]: { tool: N; result: Result<N> } }[CardTool];
export type Limit = Result<'airport_details'>['data']['limitedBy'];

const MAX_CARDS = 3;

export const textOf = (m: AgentMessage): string =>
  m.parts.flatMap((p) => (p.type === 'text' && p.text ? [p.text] : [])).join('\n\n');

export const unverifiedOf = (m: AgentMessage): string[] =>
  m.parts.flatMap((p) => (p.type === 'data-check' ? p.data.unverifiedNumbers : []));

/**
 * The cards for one answer, filled only from tool results. When a tool ran twice for the same
 * airport, or the ranking was repeated, only the last result is shown.
 */
export function cardsOf(m: AgentMessage): Card[] {
  const cards = new Map<string, Card>();
  for (const part of m.parts) {
    if (!part.type.startsWith('tool-') || part.type === 'tool-find_airport') continue;
    if (!('state' in part) || part.state !== 'output-available') continue;
    const result = part.output as { ok: boolean; data?: unknown };
    if (!result.ok) continue;
    const card = { tool: part.type.slice('tool-'.length), result } as Card;
    const key = 'code' in card.result.data ? `${card.tool} ${card.result.data.code}` : card.tool;
    cards.delete(key);
    cards.set(key, card);
  }
  // The form has done its job once the file exists.
  if ([...cards.values()].some((c) => c.tool === 'create_excel_report')) cards.delete('report_options');
  // The demand card already shows what limits the airport, so a details card would repeat it.
  for (const card of [...cards.values()]) {
    if (card.tool === 'unmet_demand_signals') cards.delete(`airport_details ${card.result.data.code}`);
  }
  return [...cards.values()].slice(-MAX_CARDS);
}

/** Recent messages sent with each question. The server accepts at most 40, so a long chat must be cut. */
export const HISTORY_MESSAGES = 20;

/**
 * The airports the user saw, in card order. Only text goes back to the server, and the text often
 * leaves some of them out, so without this "the third one" could mean the wrong airport.
 */
export function cardNote(m: AgentMessage): string | null {
  const lists = cardsOf(m).flatMap(({ result: { data } }) =>
    'airports' in data && Array.isArray(data.airports) ? [data.airports.map((a, i) => `${i + 1}. ${a.code}`).join(', ')] : 'code' in data ? [data.code] : [],
  );
  return lists.length > 0 ? `[Card shown: ${lists.join('; ')}]` : null;
}

/** What the server needs for the next answer: recent text, starting with a question. */
export function historyOf(messages: readonly AgentMessage[]) {
  const recent = messages
    .map((m) => {
      const texts = m.parts.flatMap((p) => (p.type === 'text' && p.text ? [p.text] : []));
      const note = m.role === 'assistant' && texts.length > 0 ? cardNote(m) : null;
      return { role: m.role, parts: [...texts, ...(note ? [note] : [])].map((text) => ({ type: 'text' as const, text })) };
    })
    .filter((m) => m.parts.length > 0)
    .slice(-HISTORY_MESSAGES);
  return recent.slice(Math.max(0, recent.findIndex((m) => m.role === 'user')));
}

/** Next questions, built by fixed rules from the last card. */
export function followUps(cards: readonly Card[]): string[] {
  const card = cards.at(-1);
  if (!card) return [];
  switch (card.tool) {
    case 'rank_airports': {
      const [first, second] = card.result.data.airports;
      if (!first) return [];
      return [
        `Why does ${first.code} rank first here, and what limits its growth?`,
        ...(second ? [`Compare ${first.code} and ${second.code}.`] : []),
        'Show the same ranking without airports under 1 million departing passengers.',
        'Create an Excel report of this ranking.',
      ];
    }
    case 'compare_airports': {
      const [first, second] = card.result.data.airports;
      return first && second
        ? [`Would a new terminal help at ${second.code}?`, `What limits growth at ${first.code}?`, `What are the largest routes from ${first.code}?`]
        : [];
    }
    case 'airport_details': {
      const { code, state } = card.result.data;
      return [
        `Are there signs of unmet demand at ${code}?`,
        `What are the largest routes from ${code}?`,
        ...(state ? [`How does ${code} rank among airports in ${state}?`] : []),
      ];
    }
    case 'scoring_method':
      return ['Which 10 US airports rank highest?', 'Which airports have no clear limit on growth?'];
    case 'report_options':
    case 'create_excel_report':
      return [];
    case 'flight_distances': {
      const { code } = card.result.data;
      return [`What are the largest passenger routes from ${code}?`, `What limits growth at ${code}?`];
    }
    case 'sort_airports': {
      const [first] = card.result.data.airports;
      return first ? [`What limits growth at ${first.code}?`, 'Which airports have the highest opportunity score?'] : [];
    }
    case 'airport_operations': {
      const { code } = card.result.data;
      return [`What are the largest routes from ${code}?`, `What limits growth at ${code}?`];
    }
    case 'current_faa_status': {
      const { code } = card.result.data;
      return [`How often are departures from ${code} late?`, `What limits growth at ${code}?`];
    }
    case 'airport_cargo': {
      const { code } = card.result.data;
      return [`What share of cargo flights from ${code} is long haul?`, 'Which airports handle the most cargo?', `What limits growth at ${code}?`];
    }
    case 'unmet_demand_signals':
    case 'top_routes': {
      const { code } = card.result.data;
      return [`Would a new terminal help at ${code}?`, `What share of flights from ${code} is long haul?`];
    }
  }
}
